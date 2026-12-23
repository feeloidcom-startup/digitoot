"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./backup-success.css";
import { trackMetaPurchase } from "@/lib/meta-pixel";

type VerifiedOrder = {
  orderId: string;
  paymentId: string;
  name: string;
  email: string;
  mobile: string;
  product: string;
  amount: number;
  status: "paid";
  downloadUrl: string;
  emailStatus?: "pending" | "sending" | "sent" | "failed";
  emailSent?: boolean;
};

const API_URL = (process.env.NEXT_PUBLIC_PAYMENT_API_URL || "http://localhost:4000").replace(/\/$/, "");

export default function PaymentSuccessBackupPage() {
  const [order, setOrder] = useState<VerifiedOrder | null>(null);
  const [checking, setChecking] = useState(true);
  const [message, setMessage] = useState("Rechecking your payment securelyâ€¦");
  const [error, setError] = useState("");
  const downloadStarted = useRef(false);

  useEffect(() => {
    let cancelled = false;
    const verify = async () => {
      try {
        const orderId = new URLSearchParams(window.location.search).get("orderId")?.trim();
        if (!orderId) throw new Error("Your order reference is missing. Please contact support@digitoot.com.");

        const pendingRaw = sessionStorage.getItem("digitoot_pending_order");
        const savedRaw = sessionStorage.getItem("digitoot_verified_order");
        const pending = pendingRaw ? JSON.parse(pendingRaw) as { orderId?: string; email?: string } : null;
        const saved = savedRaw ? JSON.parse(savedRaw) as Partial<VerifiedOrder> : null;
        const email = pending?.orderId === orderId ? pending.email : saved?.orderId === orderId ? saved.email : undefined;
        if (!email) throw new Error("We cannot match this order to the checkout details in this browser. Please check your purchase email or contact support.");

        // The backup page never trusts the URL or browser storage as proof of payment.
        // It only displays success after the payment API confirms a captured, paid order.
        for (let attempt = 0; attempt < 30; attempt++) {
          if (cancelled) return;
          setMessage(attempt === 0 ? "Rechecking your payment securelyâ€¦" : "Your payment is being confirmed. Please keep this page openâ€¦");
          const response = await fetch(`${API_URL}/api/orders/status`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId, email }),
            cache: "no-store",
          });
          const result = await response.json().catch(() => ({}));
          if (response.ok && result.verified === true && result.status === "paid" && result.downloadUrl && result.paymentId) {
            const verified: VerifiedOrder = {
              orderId: result.orderId,
              paymentId: result.paymentId,
              name: result.name,
              email: result.email,
              mobile: result.mobile,
              product: result.product,
              amount: result.amount,
              status: "paid",
              downloadUrl: result.downloadUrl,
              emailStatus: result.emailStatus || (result.emailSent ? "sent" : "pending"),
              emailSent: result.emailSent === true,
            };
            sessionStorage.setItem("digitoot_verified_order", JSON.stringify(verified));
            sessionStorage.removeItem("digitoot_pending_order");
            if (!cancelled) {
              trackMetaPurchase(verified);
              setOrder(verified);
            }
            return;
          }
          if (response.status !== 202 && !response.ok) {
            throw new Error(result.error || "We could not verify this order yet. Please contact support before trying another payment.");
          }
          await new Promise(resolve => window.setTimeout(resolve, 2000));
        }
        throw new Error("Your payment has not yet been confirmed by our server. Please check your purchase email and contact support@digitoot.com. Do not pay again.");
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "We could not confirm this order. Please contact support@digitoot.com.");
      } finally {
        if (!cancelled) setChecking(false);
      }
    };
    void verify();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!order || downloadStarted.current) return;
    downloadStarted.current = true;
    let objectUrl = "";
    let anchor: HTMLAnchorElement | null = null;
    const download = async () => {
      try {
        const response = await fetch(order.downloadUrl, { method: "GET", cache: "no-store", credentials: "omit" });
        if (!response.ok) throw new Error("Automatic download could not start.");
        const blob = await response.blob();
        objectUrl = URL.createObjectURL(blob);
        anchor = document.createElement("a");
        anchor.href = objectUrl;
        anchor.download = "Behind-the-Screen-The-Faceless-Creator-Playbook.pdf";
        anchor.style.display = "none";
        document.body.appendChild(anchor);
        anchor.click();
        setMessage("Your download has started. If it does not appear, use the button below.");
      } catch {
        setMessage("Your playbook is ready. Use the button below to download your PDF.");
      } finally {
        window.setTimeout(() => {
          if (anchor?.parentNode) anchor.parentNode.removeChild(anchor);
          if (objectUrl) URL.revokeObjectURL(objectUrl);
        }, 60_000);
      }
    };
    void download();
  }, [order]);

  if (checking) {
    return <main className="dt-backup-page"><section className="dt-backup-card dt-backup-centered"><span className="dt-backup-eyebrow">DIGITOOT Â· SECURE BACKUP</span><div className="dt-backup-spinner" /><h1>Confirming your purchase</h1><p>{message}</p><small>Please do not refresh or make another payment.</small></section></main>;
  }

  if (!order) {
    return <main className="dt-backup-page"><section className="dt-backup-card"><span className="dt-backup-eyebrow">DIGITOOT Â· PURCHASE UPDATE</span><div className="dt-backup-info">i</div><h1>Weâ€™re checking your order</h1><p>{error || "We could not confirm your payment in this browser."}</p><p>Please do not pay again. Check your inbox and spam folder for the confirmation email, or contact <a href="mailto:support@digitoot.com">support@digitoot.com</a> with your order reference.</p><a className="dt-backup-secondary" href="https://mail.google.com/mail/u/0/#inbox" target="_blank" rel="noreferrer">Open email inbox</a><Link className="dt-backup-secondary" href="/behind-the-screen">Back to Digitoot</Link></section></main>;
  }

  const firstName = order.name?.trim().split(/\s+/)[0] || "there";
  return <main className="dt-backup-page"><section className="dt-backup-card">
    <div className="dt-backup-top"><Image src="/brand/digitoot-logo.webp" alt="Digitoot" width={112} height={48} /><span>YOUR DIGITOOT ORDER</span></div>
    <div className="dt-backup-success-icon" aria-label="Payment successful">âœ“</div>
    <span className="dt-backup-eyebrow">PAYMENT CONFIRMED</span>
    <h1>Youâ€™re all set, {firstName}!</h1>
    <p className="dt-backup-intro">Your payment is confirmed. Your creator playbook is ready to download.</p>
    <div className="dt-backup-book"><Image src="/products/behind-the-screen-cover.png" alt="Behind the Screen â€” The Faceless Creator Playbook cover" width={112} height={148} /><div><strong>Behind the Screen</strong><span>The Faceless Creator Playbook</span><small>DIGITAL EDITION Â· READY TO DOWNLOAD</small></div></div>
    <div className="dt-backup-download-status" role="status">â†“ <span>{message}</span></div>
    <a className="dt-backup-download" href={order.downloadUrl}>Download my playbook <span>â†’</span></a>
    <dl className="dt-backup-details"><div><dt>Order ID</dt><dd>{order.orderId}</dd></div><div><dt>Payment ID</dt><dd>{order.paymentId}</dd></div><div><dt>Email</dt><dd>{order.email}</dd></div><div><dt>Amount paid</dt><dd>â‚¹{order.amount}</dd></div><div><dt>Payment status</dt><dd className="dt-backup-paid">Verified Â· Paid</dd></div></dl>
    <p className="dt-backup-email">{order.emailSent || order.emailStatus === "sent" ? `Confirmation email accepted for ${order.email}. Please check your inbox and spam folder.` : `Your payment is verified. Your download is available here and your confirmation email is being processed.`}</p>
    <p className="dt-backup-footnote">Your secure email download link is valid for 6 hours. Save the PDF to your device for future access.</p>
    <Link className="dt-backup-secondary" href="/behind-the-screen">Back to Digitoot</Link>
  </section><footer className="dt-backup-footer">DIGITOOT Â· Create privately. Grow confidently.</footer></main>;
}

