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
const PRODUCT_NAME = "Behind the Screen — The Faceless Creator Playbook";
const PRODUCT_AMOUNT = 19900;

const frontendUrl = process.env.FRONTEND_URL;
const downloadSecret = process.env.DOWNLOAD_TOKEN_SECRET;

if (!frontendUrl || !downloadSecret || downloadSecret.length < 32) {
  throw new Error("FRONTEND_URL and a DOWNLOAD_TOKEN_SECRET of at least 32 characters are required.");
}

app.use(helmet());
app.use(cors({
  origin: frontendUrl,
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
    expiresAt: Date.now() + 15 * 60 * 1000,
  })).toString("base64url");

  const signature = crypto
    .createHmac("sha256", downloadSecret!)
    .update(payload)
    .digest("hex");

  return `${payload}.${signature}`;
}

function readDownloadToken(token: string) {
  const parts = token.split(".");
  if (parts.length !== 2) throw new Error("Invalid download token.");

  const [payload, signature] = parts;
  const expected = crypto
    .createHmac("sha256", downloadSecret!)
    .update(payload)
    .digest("hex");

  const a = Buffer.from(signature, "hex");
  const b = Buffer.from(expected, "hex");

  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    throw new Error("Invalid download token.");
  }

  const data = JSON.parse(
    Buffer.from(payload, "base64url").toString("utf8")
  );

  if (Date.now() > data.expiresAt) {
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
    return;
  }

  const safe = (value: string) =>
    value.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;",
    })[c]!);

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
      html: `<h1>Digitoot</h1><h2>Thank you, ${safe(name)}!</h2><p>Your payment has been verified.</p><p>Product: ${safe(PRODUCT_NAME)}</p><p>Order ID: ${safe(orderId)}</p><p>Amount paid: ₹199</p><p><a href="${downloadUrl}">Download Your E-book</a></p><p>This secure download link expires in 15 minutes. Please download and save your file after purchase.</p>`,
    }),
  });

  if (!response.ok) {
    console.error("Resend delivery failed:", await response.text());
  }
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

  if (!result.alreadyPaid) {
    await sendConfirmation(
      result.order.email,
      result.order.name,
      orderId,
      downloadUrl
    );
  }

  return {
    downloadUrl,
    order: result.order,
    paymentId,
  };
}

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

        if (orderId && paymentId) {
          await verifyCapturedPayment(String(orderId), String(paymentId));
          await markPaymentVerified(String(orderId), String(paymentId));
        }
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

    if (order.status !== "paid" || order.email !== token.email) {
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

