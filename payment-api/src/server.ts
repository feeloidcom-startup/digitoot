import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import Razorpay from "razorpay";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import admin from "firebase-admin";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 4000);
const PRODUCT_NAME = "Behind the Screen â€” The Faceless Creator Playbook";
const PRODUCT_AMOUNT = 19900;

const frontendUrl = process.env.FRONTEND_URL;
const downloadSecret = process.env.DOWNLOAD_TOKEN_SECRET;

if (!frontendUrl || !downloadSecret || downloadSecret.length < 32) {
  throw new Error("FRONTEND_URL and a DOWNLOAD_TOKEN_SECRET of at least 32 characters are required.");
}

app.use(helmet());
const allowedOrigins = new Set([
  frontendUrl,
  "https://digitoot.com",
  "https://www.digitoot.com",
]);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    if (
      process.env.NODE_ENV !== "production" &&
      origin === "http://localhost:3000"
    ) {
      return callback(null, true);
    }

    return callback(new Error("Origin not allowed by CORS"));
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api", limiter);

function getFirebase() {
  if (admin.apps.length) return admin.firestore();

  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;

  let serviceAccount: admin.ServiceAccount;

  if (json) {
    serviceAccount = JSON.parse(json);
  } else if (serviceAccountPath) {
    serviceAccount = JSON.parse(
      fs.readFileSync(serviceAccountPath, "utf8")
    );
  } else {
    throw new Error("Firebase service account configuration is missing.");
  }

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: process.env.FIREBASE_PROJECT_ID,
  });

  return admin.firestore();
}

function getRazorpay() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error("Razorpay credentials are not configured.");
  }

  return {
    client: new Razorpay({ key_id: keyId, key_secret: keySecret }),
    keySecret,
  };
}

async function verifyCapturedPayment(orderId: string, paymentId: string) {
  const { client } = getRazorpay();
  const payment = await client.payments.fetch(paymentId);

  if (
    payment.status !== "captured" ||
    payment.order_id !== orderId ||
    payment.amount !== PRODUCT_AMOUNT ||
    payment.currency !== "INR"
  ) {
    throw new Error("Razorpay payment is not captured or does not match this order.");
  }

  return payment;
}

function createDownloadToken(orderId: string, email: string) {
  const payload = Buffer.from(JSON.stringify({
    orderId,
    email,
    expiresAt: Date.now() + 6 * 60 * 60 * 1000,
  })).toString("base64url");

  const signature = crypto
    .createHmac("sha256", downloadSecret!)
    .update(payload)
    .digest("hex");

  return `${payload}.${signature}`;
}

function readDownloadToken(token: string) {
  if (typeof token !== "string" || token.length === 0 || token.length > 4096) {
    throw new Error("Invalid download token.");
  }

  const parts = token.split(".");
  if (parts.length !== 2) throw new Error("Invalid download token.");

  const [payload, signature] = parts;

  if (
    !/^[A-Za-z0-9_-]+$/.test(payload) ||
    !/^[a-f0-9]{64}$/i.test(signature)
  ) {
    throw new Error("Invalid download token.");
  }

  const expected = crypto
    .createHmac("sha256", downloadSecret!)
    .update(payload)
    .digest("hex");

  const a = Buffer.from(signature, "hex");
  const b = Buffer.from(expected, "hex");

  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    throw new Error("Invalid download token.");
  }

  let data: unknown;
  try {
    data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    throw new Error("Invalid download token.");
  }

  if (
    !data ||
    typeof data !== "object" ||
    typeof (data as any).orderId !== "string" ||
    (data as any).orderId.length === 0 ||
    (data as any).orderId.length > 100 ||
    typeof (data as any).email !== "string" ||
    (data as any).email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((data as any).email) ||
    typeof (data as any).expiresAt !== "number" ||
    !Number.isSafeInteger((data as any).expiresAt)
  ) {
    throw new Error("Invalid download token.");
  }

  if (Date.now() >= (data as any).expiresAt) {
    throw new Error("Download link expired.");
  }

  return data as { orderId: string; email: string; expiresAt: number };
}

async function sendConfirmation(
  email: string,
  name: string,
  orderId: string,
  downloadUrl: string
) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("Resend is not configured; confirmation email skipped.");
    return { sent: false };

  }

  const safe = (value: string) =>
    value.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;",
    })[c]!);

  const customerName = safe(name);
  const safeOrderId = safe(orderId);
  const safeDownloadUrl = safe(downloadUrl);
  const safeProductName = safe(PRODUCT_NAME);

  const logoUrl = "https://digitoot.com/brand/digitoot-email-logo.png";
  const coverUrl = "https://digitoot.com/products/behind-the-screen-cover.png";

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light">
  <title>Your Digitoot Purchase is Confirmed</title>
</head>
<body style="margin:0;padding:0;background-color:#f3f6fc;font-family:Arial,Helvetica,sans-serif;color:#14213d;">
  <div style="display:none;font-size:1px;color:#f3f6fc;max-height:0;overflow:hidden;">
    Your payment is verified. Your Behind the Screen playbook is ready.
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f3f6fc;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;">

          <tr>
            <td align="center" style="background:#101d38;padding:30px 20px 26px;">
              <img src="${logoUrl}" width="132" alt="Digitoot" style="display:block;width:132px;max-width:100%;height:auto;border:0;">
              <p style="margin:20px 0 0;color:#a9c5ff;font-size:11px;font-weight:bold;letter-spacing:3px;text-transform:uppercase;">
                Digital knowledge. Delivered simply.
              </p>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:36px 28px 16px;">
              <div style="display:inline-block;background:#e9f8ef;color:#18834c;border-radius:30px;padding:9px 16px;font-size:12px;font-weight:bold;">
                &#10003;&nbsp; PAYMENT VERIFIED
              </div>
              <h1 style="margin:22px 0 10px;color:#101d38;font-size:29px;line-height:1.25;">
                Your purchase is confirmed!
              </h1>
              <p style="margin:0;color:#65738a;font-size:15px;line-height:1.7;">
                Thank you, <strong style="color:#14213d;">${customerName}</strong>.<br>
                Your creator journey starts here.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 22px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;background:#f1f6ff;border-radius:16px;">
                <tr>
                  <td align="center" style="padding:24px 18px 12px;">
                    <img src="${coverUrl}" width="180" alt="Behind the Screen ebook cover" style="display:block;width:180px;max-width:100%;height:auto;border:0;border-radius:8px;background:#ffffff;">
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding:12px 22px 25px;">
                    <p style="margin:0 0 10px;color:#2463eb;font-size:10px;font-weight:bold;letter-spacing:2px;">
                      YOUR DIGITAL EDITION
                    </p>
                    <h2 style="margin:0 0 8px;color:#101d38;font-size:23px;line-height:1.3;font-weight:bold;">
                      Behind the Screen
                    </h2>
                    <p style="margin:0;color:#65738a;font-size:14px;line-height:1.6;">
                      The Faceless Creator Playbook
                    </p>
                    <p style="margin:14px 0 0;color:#087fbd;font-size:12px;font-weight:bold;">
                      PDF &bull; Ready to download
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:8px 28px 20px;">
              <p style="margin:0 0 20px;color:#65738a;font-size:14px;line-height:1.7;">
                Your secure digital book is ready. Use the button below to download and save your copy.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;">
                <tr>
                  <td align="center" bgcolor="#2463eb" style="border-radius:12px;background:#2463eb;">
                    <a href="${safeDownloadUrl}" target="_blank" style="display:block;padding:19px 12px;color:#ffffff;font-size:16px;line-height:22px;font-weight:bold;text-decoration:none;border-radius:12px;text-align:center;">
                      Download Your E-book &nbsp; &#8594;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:0 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr><td style="border-top:1px solid #e8edf5;font-size:1px;">&nbsp;</td></tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 32px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding:10px 0;color:#78869b;font-size:13px;">Order ID</td>
                  <td align="right" style="padding:10px 0;color:#14213d;font-size:13px;font-weight:bold;word-break:break-all;">${safeOrderId}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#78869b;font-size:13px;">Product</td>
                  <td align="right" style="padding:10px 0;color:#14213d;font-size:13px;">Behind the Screen</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#78869b;font-size:13px;">Amount paid</td>
                  <td align="right" style="padding:10px 0;color:#14213d;font-size:16px;font-weight:bold;">&#8377;199</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#78869b;font-size:13px;">Payment status</td>
                  <td align="right" style="padding:10px 0;color:#18834c;font-size:13px;font-weight:bold;">Verified &bull; Paid</td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:0 28px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#fff8e9;border-radius:9px;">
                <tr>
                  <td style="padding:15px 17px;color:#80612a;font-size:12px;line-height:1.7;">
                    <strong>Important:</strong> This secure download link expires in 6 hours. Please download your ebook and save it to your device after purchase.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td align="center" style="background:#101d38;padding:27px 20px;">
              <p style="margin:0 0 8px;color:#ffffff;font-size:15px;font-weight:bold;">
                Thank you for choosing Digitoot.
              </p>
              <p style="margin:0 0 14px;color:#b7c6df;font-size:12px;line-height:1.7;">
                Digital knowledge. Delivered simply.
              </p>
              <a href="https://digitoot.com" style="color:#9dbdff;font-size:12px;text-decoration:none;">digitoot.com</a>
              <p style="margin:16px 0 0;color:#91a1bb;font-size:11px;">
                Need help? Contact support@digitoot.com
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "Your Digitoot Purchase is Confirmed!",
      html,
      text: [
        `Thank you, ${name}!`,
        "Your payment has been verified.",
        `Product: ${PRODUCT_NAME}`,
        `Order ID: ${orderId}`,
        "Amount paid: INR 199",
        `Download your ebook: ${downloadUrl}`,
        "This secure download link expires in 6 hours.",
        "Digitoot - https://digitoot.com",
      ].join("\n\n"),
    }),
  });

  if (!response.ok) {
    console.error("Resend delivery failed:", await response.text());
    return { sent: false };
  }

  const result = await response.json().catch(() => ({}));
  return { sent: true, messageId: result.id || null };
}


async function sendOrderConfirmation(orderId: string) {
  const db = getFirebase();
  const ref = db.collection("digitoot_orders").doc(orderId);
  const now = Date.now();

  const claim: any = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) return { claimed: false };

    const order = snap.data()!;
    if (order.status !== "paid" || order.emailStatus === "sent") {
      return { claimed: false };
    }

    const attempts = Number(order.emailAttempts || 0);
    const lastAttempt = Number(order.emailLastAttemptAt || 0);
    const lockAt = Number(order.emailLockAt || 0);

    if (order.emailStatus === "sending" && now - lockAt < 5 * 60 * 1000) {
      return { claimed: false };
    }

    if (attempts >= 5) return { claimed: false };

    if (attempts > 0 && now - lastAttempt < 60 * 1000) {
      return { claimed: false };
    }

    tx.update(ref, {
      emailStatus: "sending",
      emailAttempts: attempts + 1,
      emailLastAttemptAt: now,
      emailLockAt: now,
      emailLastError: admin.firestore.FieldValue.delete(),
    });

    return { claimed: true, order };
  });

  if (!claim.claimed) return;

  let result: any = { sent: false };

  try {
    const token = createDownloadToken(orderId, claim.order.email);
    const baseUrl = process.env.API_PUBLIC_URL || `http://localhost:${PORT}`;
    const downloadUrl = `${baseUrl}/api/download/${token}`;

    result = await sendConfirmation(
      claim.order.email,
      claim.order.name,
      orderId,
      downloadUrl
    );
  } catch (error) {
    console.error("Confirmation email error:", error);
  }

  await ref.update({
    emailStatus: result?.sent ? "sent" : "failed",
    emailSent: Boolean(result?.sent),
    emailMessageId: result?.messageId || null,
    emailLastError: result?.sent ? null : "Email provider did not accept the message.",
    emailUpdatedAt: admin.firestore.FieldValue.serverTimestamp(),
    emailLockAt: admin.firestore.FieldValue.delete(),
  });
}

async function markPaymentVerified(
  orderId: string,
  paymentId: string,
  emailFromRequest?: string
) {
  const db = getFirebase();
  const ref = db.collection("digitoot_orders").doc(orderId);

  const result = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) throw new Error("Order not found.");

    const order = snap.data()!;

    if (order.amount !== PRODUCT_AMOUNT ||
        order.currency !== "INR") {
      throw new Error("Order amount mismatch.");
    }

    if (order.status === "paid") {
      if (order.paymentId !== paymentId) {
        throw new Error("Order already paid with a different payment.");
      }
      return { order, alreadyPaid: true };
    }

    if (order.status !== "created") {
      throw new Error("Order is not payable.");
    }

    if (emailFromRequest && order.email !== emailFromRequest) {
      throw new Error("Customer details do not match.");
    }

    tx.update(ref, {
      status: "paid",
      paymentId,
      paidAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    return { order, alreadyPaid: false };
  });

  const token = createDownloadToken(orderId, result.order.email);
  const baseUrl = process.env.API_PUBLIC_URL || `http://localhost:${PORT}`;
  const downloadUrl = `${baseUrl}/api/download/${token}`;

  try {
    await sendOrderConfirmation(orderId);
  } catch (emailError) {
    console.error("Email processing failed; verified payment remains valid:", emailError);
  }

  return {
    downloadUrl,
    order: result.order,
    paymentId,
  };
}



// Separate hosted Payment Link delivery for The AI Playbook for Students.
// The existing Behind the Screen ₹199 flow above remains unchanged.
const AI_PLAYBOOK_AMOUNT = 5900;
const AI_PLAYBOOK_NAME = "The AI Playbook for Students";
const AI_PLAYBOOK_SHORT_URL = (process.env.AI_PLAYBOOK_RAZORPAY_SHORT_URL || "https://rzp.io/rzp/Digitoot").replace(/\/$/, "");
const AI_PLAYBOOK_LINK_TTL_MS = 8 * 60 * 60 * 1000;

function createAiPlaybookDownloadToken(paymentId: string, email: string, expiresAt: number) {
  const payload = Buffer.from(JSON.stringify({
    product: "ai-playbook-for-students",
    paymentId,
    email,
    expiresAt,
  })).toString("base64url");
  const signature = crypto.createHmac("sha256", downloadSecret!).update(payload).digest("hex");
  return `${payload}.${signature}`;
}

function readAiPlaybookDownloadToken(token: string) {
  if (typeof token !== "string" || token.length > 4096) throw new Error("Invalid download token.");
  const parts = token.split(".");
  if (parts.length !== 2) throw new Error("Invalid download token.");
  const [payload, signature] = parts;
  if (!/^[A-Za-z0-9_-]+$/.test(payload) || !/^[a-f0-9]{64}$/i.test(signature)) throw new Error("Invalid download token.");
  const expected = crypto.createHmac("sha256", downloadSecret!).update(payload).digest("hex");
  const a = Buffer.from(signature, "hex");
  const b = Buffer.from(expected, "hex");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) throw new Error("Invalid download token.");
  const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  if (data?.product !== "ai-playbook-for-students" || typeof data.paymentId !== "string" ||
      typeof data.email !== "string" || typeof data.expiresAt !== "number" || !Number.isSafeInteger(data.expiresAt)) {
    throw new Error("Invalid download token.");
  }
  if (Date.now() >= data.expiresAt) throw new Error("Download link expired.");
  return data as { product: string; paymentId: string; email: string; expiresAt: number };
}

async function razorpayGet(pathname: string) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) throw new Error("Razorpay credentials are not configured.");
  const response = await fetch(`https://api.razorpay.com/v1/${pathname}`, {
    headers: { Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}` },
    cache: "no-store",
  });
  const body: any = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body?.error?.description || "Unable to verify Razorpay transaction.");
  return body;
}

function verifyPaymentLinkCallbackSignature(input: {
  paymentLinkId: string; referenceId: string; status: string; paymentId: string; signature: string;
}) {
  const { keySecret } = getRazorpay();
  const expected = crypto.createHmac("sha256", keySecret)
    .update(`${input.paymentLinkId}|${input.referenceId}|${input.status}|${input.paymentId}`)
    .digest("hex");
  const a = Buffer.from(input.signature, "hex");
  const b = Buffer.from(expected, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function sendAiPlaybookConfirmation(paymentId: string) {
  const db = getFirebase();
  const ref = db.collection("digitoot_ai_playbook_orders").doc(paymentId);
  const now = Date.now();
  const claim: any = await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (!snap.exists) return { claimed: false };
    const order = snap.data()!;
    if (order.status !== "paid" || order.emailStatus === "sent") return { claimed: false };
    const attempts = Number(order.emailAttempts || 0);
    const lockAt = Number(order.emailLockAt || 0);
    const lastAttempt = Number(order.emailLastAttemptAt || 0);
    if (order.emailStatus === "sending" && now - lockAt < 5 * 60 * 1000) return { claimed: false };
    if (attempts >= 5 || (attempts > 0 && now - lastAttempt < 60 * 1000)) return { claimed: false };
    tx.update(ref, { emailStatus: "sending", emailAttempts: attempts + 1, emailLastAttemptAt: now, emailLockAt: now });
    return { claimed: true, order };
  });
  if (!claim.claimed) return;

  let sent = false;
  let messageId: string | null = null;
  let errorText: string | null = null;
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !from) throw new Error("Resend is not configured.");
    const order = claim.order;
    const expiresAt = Number(order.downloadExpiresAt);
    const token = createAiPlaybookDownloadToken(paymentId, order.email, expiresAt);
    const baseUrl = (process.env.API_PUBLIC_URL || `http://localhost:${PORT}`).replace(/\/$/, "");
    const downloadUrl = `${baseUrl}/api/ai-playbook/download/${token}`;
    const safe = (value: string) => String(value || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
    const name = safe(order.name || "Student");
    const orderRef = safe(paymentId);
    const url = safe(downloadUrl);
    const html = `<!doctype html><html><body style="margin:0;background:#f3f6fc;font-family:Arial,sans-serif;color:#14213d;padding:24px 10px"><table role="presentation" width="600" style="max-width:600px;width:100%;margin:auto;background:#fff;border-radius:14px;overflow:hidden"><tr><td style="background:#101d38;text-align:center;padding:28px"><img src="https://digitoot.com/brand/digitoot-email-logo.png" width="132" alt="Digitoot"><p style="color:#a9c5ff;font-size:11px;letter-spacing:2px">Digital knowledge. Delivered simply.</p></td></tr><tr><td style="padding:32px;text-align:center"><p style="color:#18834c;font-weight:bold">✓ PAYMENT VERIFIED</p><h1 style="color:#101d38">Your purchase is confirmed!</h1><p>Thank you, <strong>${name}</strong>.</p><img src="https://digitoot.com/products/ai-playbook/ai-playbook-cover.png" width="170" alt="The AI Playbook for Students cover" style="max-width:100%;height:auto;border-radius:8px"><h2>The AI Playbook for Students</h2><p style="color:#65738a">10 chapters · Digital PDF · ₹59</p><p>Your secure download link is valid for 8 hours after purchase.</p><p style="margin:28px 0"><a href="${url}" style="display:inline-block;background:#c21855;color:#fff;text-decoration:none;padding:16px 28px;border-radius:8px;font-weight:bold">Download Your Playbook →</a></p><p style="font-size:12px;color:#65738a">Order / Payment ID: ${orderRef}</p></td></tr><tr><td style="background:#101d38;color:#dbe5f5;text-align:center;padding:24px;font-size:12px">Thank you for choosing Digitoot.<br><a href="https://digitoot.com" style="color:#a9c5ff">digitoot.com</a><br>Support: support@digitoot.com</td></tr></table></body></html>`;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [order.email], subject: "Your AI Playbook for Students is ready | Digitoot", html,
        text: `Thank you ${order.name || "Student"}. Your ₹59 payment is verified. Download your AI Playbook: ${downloadUrl}\nThis secure link expires 8 hours after purchase.`,
      }),
    });
    const result: any = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result?.message || "Email provider rejected the message.");
    sent = true;
    messageId = result.id || null;
  } catch (error: any) {
    errorText = String(error?.message || "Email delivery failed.").slice(0, 500);
    console.error("AI Playbook confirmation email failed:", errorText);
  }
  await ref.update({
    emailStatus: sent ? "sent" : "failed", emailSent: sent, emailMessageId: messageId,
    emailLastError: errorText, emailUpdatedAt: admin.firestore.FieldValue.serverTimestamp(),
    emailLockAt: admin.firestore.FieldValue.delete(),
  });
}

async function recordAiPlaybookPayment(input: {
  paymentLink: any; payment: any; source: "callback" | "webhook";
}) {
  const { paymentLink, payment } = input;
  const configuredUrl = AI_PLAYBOOK_SHORT_URL.toLowerCase();
  const receivedUrl = String(paymentLink?.short_url || "").replace(/\/$/, "").toLowerCase();
  if (receivedUrl !== configuredUrl || paymentLink?.status !== "paid" ||
      paymentLink?.amount !== AI_PLAYBOOK_AMOUNT || paymentLink?.amount_paid !== AI_PLAYBOOK_AMOUNT ||
      paymentLink?.currency !== "INR" || payment?.status !== "captured" ||
      payment?.amount !== AI_PLAYBOOK_AMOUNT || payment?.currency !== "INR" ||
      !paymentLink?.order_id || payment?.order_id !== paymentLink.order_id ||
      (payment?.payment_link_id && payment.payment_link_id !== paymentLink?.id) || !payment?.id) {
    throw new Error("AI Playbook payment does not match the configured ₹59 payment link.");
  }
  const email = String(payment?.email || paymentLink?.customer?.email || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("A valid customer email is required on the Razorpay payment.");
  const name = String(paymentLink?.customer?.name || payment?.notes?.customer_name || "Student").trim().slice(0, 100) || "Student";
  const paymentId = String(payment.id);
  const db = getFirebase();
  const ref = db.collection("digitoot_ai_playbook_orders").doc(paymentId);
  await db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    if (snap.exists) {
      const old = snap.data()!;
      if (old.status !== "paid" || old.amount !== AI_PLAYBOOK_AMOUNT || old.email !== email) throw new Error("Conflicting payment record.");
      return;
    }
    const paidAtMs = Date.now();
    tx.set(ref, {
      orderId: paymentLink.order_id || paymentLink.id,
      paymentLinkId: paymentLink.id,
      paymentId,
      product: "ai-playbook-for-students",
      productName: AI_PLAYBOOK_NAME,
      name, email, mobile: payment?.contact || paymentLink?.customer?.contact || null,
      amount: AI_PLAYBOOK_AMOUNT, currency: "INR", status: "paid", source: input.source,
      paidAtMs, downloadExpiresAt: paidAtMs + AI_PLAYBOOK_LINK_TTL_MS,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      emailStatus: "pending", emailAttempts: 0,
    });
  });
  await sendAiPlaybookConfirmation(paymentId);
  const expiresAt = Date.now() + AI_PLAYBOOK_LINK_TTL_MS;
  const snap = await ref.get();
  const order = snap.data()!;
  const token = createAiPlaybookDownloadToken(paymentId, email, Number(order.downloadExpiresAt || expiresAt));
  const baseUrl = (process.env.API_PUBLIC_URL || `http://localhost:${PORT}`).replace(/\/$/, "");
  return { paymentId, orderId: String(order.orderId), name: order.name, email, amount: 59,
    status: "paid", verified: true, downloadUrl: `${baseUrl}/api/ai-playbook/download/${token}`,
    expiresAt: Number(order.downloadExpiresAt), emailStatus: order.emailStatus || "pending" };
}

app.post("/api/ai-playbook/payments/verify-link", express.json(), async (req: Request, res: Response) => {
  try {
    const paymentLinkId = String(req.body.razorpay_payment_link_id || "");
    const paymentId = String(req.body.razorpay_payment_id || "");
    const referenceId = String(req.body.razorpay_payment_link_reference_id || "");
    const status = String(req.body.razorpay_payment_link_status || "");
    const signature = String(req.body.razorpay_signature || "");
    if (!/^plink_[A-Za-z0-9]+$/.test(paymentLinkId) || !/^pay_[A-Za-z0-9]+$/.test(paymentId) || status !== "paid" || !/^[a-f0-9]{64}$/i.test(signature)) {
      return res.status(400).json({ verified: false, error: "Payment confirmation details are incomplete." });
    }
    if (!verifyPaymentLinkCallbackSignature({ paymentLinkId, referenceId, status, paymentId, signature })) {
      return res.status(400).json({ verified: false, error: "Razorpay payment signature verification failed." });
    }
    const [paymentLink, payment] = await Promise.all([
      razorpayGet(`payment_links/${encodeURIComponent(paymentLinkId)}`),
      razorpayGet(`payments/${encodeURIComponent(paymentId)}`),
    ]);
    if (paymentLink.reference_id && String(paymentLink.reference_id) !== referenceId) {
      return res.status(400).json({ verified: false, error: "Payment reference does not match." });
    }
    const result = await recordAiPlaybookPayment({ paymentLink, payment, source: "callback" });
    return res.json(result);
  } catch (error: any) {
    console.error("AI Playbook payment-link verification failed:", error);
    return res.status(400).json({ verified: false, error: error?.message || "Payment is not verified yet." });
  }
});

app.post("/api/ai-playbook/orders/status", express.json(), async (req: Request, res: Response) => {
  try {
    const paymentId = String(req.body.paymentId || "").trim();
    if (!/^pay_[A-Za-z0-9]+$/.test(paymentId)) return res.status(400).json({ verified: false, error: "Valid payment reference required." });
    const snap = await getFirebase().collection("digitoot_ai_playbook_orders").doc(paymentId).get();
    if (!snap.exists) return res.status(202).json({ verified: false, status: "pending" });
    const order = snap.data()!;
    if (order.status !== "paid" || order.amount !== AI_PLAYBOOK_AMOUNT || order.currency !== "INR") return res.status(202).json({ verified: false, status: "pending" });
    const token = createAiPlaybookDownloadToken(paymentId, order.email, Number(order.downloadExpiresAt));
    const baseUrl = (process.env.API_PUBLIC_URL || `http://localhost:${PORT}`).replace(/\/$/, "");
    return res.json({ verified: true, paymentId, orderId: order.orderId, name: order.name, email: order.email,
      amount: 59, status: "paid", downloadUrl: `${baseUrl}/api/ai-playbook/download/${token}`,
      expiresAt: order.downloadExpiresAt, emailStatus: order.emailStatus || "pending" });
  } catch (error) {
    console.error("AI Playbook order status failed:", error);
    return res.status(500).json({ verified: false, error: "Unable to check payment status." });
  }
});

app.get("/api/ai-playbook/download/:token", async (req: Request, res: Response) => {
  try {
    const token = readAiPlaybookDownloadToken(String(req.params.token));
    const snap = await getFirebase().collection("digitoot_ai_playbook_orders").doc(token.paymentId).get();
    if (!snap.exists) return res.status(404).send("Purchase not found.");
    const order = snap.data()!;
    if (order.status !== "paid" || order.product !== "ai-playbook-for-students" ||
        order.email !== token.email || order.amount !== AI_PLAYBOOK_AMOUNT || order.currency !== "INR" ||
        Number(order.downloadExpiresAt) !== token.expiresAt || Date.now() >= Number(order.downloadExpiresAt)) {
      return res.status(403).send("Verified purchase required or download link expired.");
    }
    const filePath = path.resolve(process.env.AI_PLAYBOOK_PRIVATE_EBOOK_PATH || "private/ebooks/AI-Playbook-for-Students.pdf");
    if (!fs.existsSync(filePath)) return res.status(404).send("The AI Playbook PDF is not installed in private storage yet.");
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("X-Content-Type-Options", "nosniff");
    return res.download(filePath, "The-AI-Playbook-for-Students.pdf");
  } catch (error: any) {
    return res.status(403).send(error?.message || "Download link is invalid or expired.");
  }
});

app.post("/api/orders/create", express.json(), async (req: Request, res: Response) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const mobileInput = String(req.body.mobile || "").replace(/[\s()-]/g, "");
    const mobileDigits = mobileInput.replace(/\D/g, "");
    const nationalMobile = mobileDigits.startsWith("91") && mobileDigits.length === 12 ? mobileDigits.slice(2) : mobileDigits;
    const mobile = `+91${nationalMobile}`;

    if (name.length < 2 || name.length > 100 ||
        !/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email) ||
        !/^\d{10}$/.test(nationalMobile)) {
      return res.status(400).json({ error: "Enter valid name, email and mobile number." });
    }

    const { client } = getRazorpay();
    const db = getFirebase();

    const razorpayOrder = await client.orders.create({
      amount: PRODUCT_AMOUNT,
      currency: "INR",
      receipt: `dt_${Date.now()}`,
      notes: { product: "behind-the-screen" },
    });

    await db.collection("digitoot_orders").doc(razorpayOrder.id).set({
      orderId: razorpayOrder.id,
      name,
      email,
      mobile,
      product: PRODUCT_NAME,
      amount: PRODUCT_AMOUNT,
      currency: "INR",
      status: "created",
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    return res.json({
      keyId: process.env.RAZORPAY_KEY_ID,
      orderId: razorpayOrder.id,
      amount: PRODUCT_AMOUNT,
      currency: "INR",
      name,
      email,
      mobile,
      product: PRODUCT_NAME,
    });
  } catch (error) {
    console.error("Create order error:", error);
    return res.status(500).json({ error: "Unable to create payment order." });
  }
});

app.post("/api/payments/verify", express.json(), async (req: Request, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: "Payment verification details are incomplete." });
    }

    const { keySecret } = getRazorpay();
    const expected = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const a = Buffer.from(String(razorpay_signature), "hex");
    const b = Buffer.from(expected, "hex");

    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return res.status(400).json({ error: "Payment signature verification failed." });
    }

    await verifyCapturedPayment(String(razorpay_order_id), String(razorpay_payment_id));

    const result = await markPaymentVerified(
      String(razorpay_order_id),
      String(razorpay_payment_id)
    );

    return res.json({
      verified: true,
      orderId: String(razorpay_order_id),
      paymentId: result.paymentId,
      name: result.order.name,
      email: result.order.email,
      mobile: result.order.mobile,
      product: result.order.product,
      amount: result.order.amount / 100,
      status: "paid",
      downloadUrl: result.downloadUrl,
    });
  } catch (error) {
    console.error("Payment verification error:", error);
    return res.status(400).json({ error: "Payment could not be verified." });
  }
});

app.post("/api/orders/status", express.json(), async (req: Request, res: Response) => {
  try {
    const orderId = String(req.body.orderId || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();

    if (!orderId || orderId.length > 100 ||
        !/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)) {
      return res.status(400).json({ error: "Valid order details are required." });
    }

    const db = getFirebase();
    const snap = await db.collection("digitoot_orders").doc(orderId).get();

    if (!snap.exists) {
      return res.status(404).json({ error: "Order not found." });
    }

    const order = snap.data()!;

    if (order.email !== email) {
      return res.status(404).json({ error: "Order not found." });
    }

    if (order.status !== "paid" ||
        order.amount !== PRODUCT_AMOUNT ||
        order.currency !== "INR" ||
        !order.paymentId) {
      return res.status(202).json({ verified: false, status: order.status || "pending" });
    }

    try {
    await sendOrderConfirmation(orderId);
  } catch (emailError) {
    console.error("Email processing failed; verified payment remains valid:", emailError);
  }

    const latestSnap = await db.collection("digitoot_orders").doc(orderId).get();
    const latestOrder = latestSnap.data()!;
    const token = createDownloadToken(orderId, email);
    const baseUrl = process.env.API_PUBLIC_URL || `http://localhost:${PORT}`;
    const downloadUrl = `${baseUrl}/api/download/${token}`;

    return res.json({
      verified: true,
      orderId,
      paymentId: latestOrder.paymentId,
      name: latestOrder.name,
      email: latestOrder.email,
      mobile: latestOrder.mobile,
      product: latestOrder.product,
      amount: latestOrder.amount / 100,
      status: "paid",
      downloadUrl,
      emailStatus: latestOrder.emailStatus || "pending",
      emailSent: latestOrder.emailStatus === "sent",
      emailAttempts: latestOrder.emailAttempts || 0,
    });
  } catch (error) {
    console.error("Order status error:", error);
    return res.status(500).json({ error: "Unable to check order status." });
  }
});
app.post(
  "/api/webhooks/razorpay",
  express.raw({ type: "application/json" }),
  async (req: Request, res: Response) => {
    try {
      const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
      const signature = req.headers["x-razorpay-signature"];

      if (!secret || typeof signature !== "string" || !Buffer.isBuffer(req.body)) {
        return res.status(400).send("Invalid webhook configuration.");
      }

      const expected = crypto
        .createHmac("sha256", secret)
        .update(req.body)
        .digest("hex");

      const a = Buffer.from(signature, "hex");
      const b = Buffer.from(expected, "hex");

      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return res.status(400).send("Invalid webhook signature.");
      }

      const event = JSON.parse(req.body.toString("utf8"));

      if (event.event === "payment.captured") {
        const payment = event.payload?.payment?.entity;
        const orderId = payment?.order_id;
        const paymentId = payment?.id;

        // Payment Link captures are handled by payment_link.paid below; do not
        // route them through the legacy ₹199 order verifier.
        if (orderId && paymentId) {
          const legacyOrder = await getFirebase().collection("digitoot_orders").doc(String(orderId)).get();
          if (legacyOrder.exists) {
            await verifyCapturedPayment(String(orderId), String(paymentId));
            await markPaymentVerified(String(orderId), String(paymentId));
          }
        }
      }
      if (event.event === "payment_link.paid") {
        const paymentLink = event.payload?.payment_link?.entity;
        const payment = event.payload?.payment?.entity;
        if (!paymentLink || !payment) throw new Error("Payment Link webhook payload is incomplete.");
        await recordAiPlaybookPayment({ paymentLink, payment, source: "webhook" });
      }

      return res.json({ received: true });
    } catch (error) {
      console.error("Webhook error:", error);
      return res.status(500).send("Webhook processing failed.");
    }
  }
);

app.get("/api/download/:token", async (req: Request, res: Response) => {
  try {
    const token = readDownloadToken(String(req.params.token));
    const db = getFirebase();
    const snap = await db.collection("digitoot_orders").doc(token.orderId).get();

    if (!snap.exists) return res.status(404).send("Order not found.");

    const order = snap.data()!;

    if (
      order.status !== "paid" ||
      order.email !== token.email ||
      order.amount !== PRODUCT_AMOUNT ||
      order.currency !== "INR" ||
      typeof order.paymentId !== "string" ||
      order.paymentId.length === 0
    ) {
      return res.status(403).send("Verified purchase required.");
    }

    const filePath = path.resolve(
      process.env.PRIVATE_EBOOK_PATH ||
      "private/ebooks/Behind-the-Screen-The-Faceless-Creator-Playbook.pdf"
    );

    if (!fs.existsSync(filePath)) {
      return res.status(404).send("E-book file is unavailable.");
    }

    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("X-Content-Type-Options", "nosniff");

    return res.download(
      filePath,
      "Behind-the-Screen-The-Faceless-Creator-Playbook.pdf"
    );
  } catch {
    return res.status(403).send("Download link is invalid or expired.");
  }
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", service: "Digitoot Payment API" });
});

app.listen(PORT, () => {
  console.log(`Digitoot Payment API listening on port ${PORT}`);
});




