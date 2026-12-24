"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./success.css";

type Verified = { verified: true; paymentId: string; orderId: string; name: string; email: string; amount: number; status: "paid"; downloadUrl: string; expiresAt: number; emailStatus?: string };

export default function AiPlaybookPaymentSuccessPage() {
  const [order, setOrder] = useState<Verified | null>(null);
  const [message, setMessage] = useState("Verifying your payment securely with Razorpay…");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);
  const downloadStarted = useRef(false);

  const verify = useCallback(async () => {
    setBusy(true); setError(""); setMessage("Verifying your payment securely with Razorpay…");
    const params = new URLSearchParams(window.location.search);
    const callback = {
      razorpay_payment_id: params.get("razorpay_payment_id") || "",
      razorpay_payment_link_id: params.get("razorpay_payment_link_id") || "",
      razorpay_payment_link_reference_id: params.get("razorpay_payment_link_reference_id") || "",
      razorpay_payment_link_status: params.get("razorpay_payment_link_status") || "",
      razorpay_signature: params.get("razorpay_signature") || "",
    };
    const api = (process.env.NEXT_PUBLIC_PAYMENT_API_URL || "http://localhost:4000").replace(/\/$/, "");
    try {
      if (!callback.razorpay_payment_id || !callback.razorpay_payment_link_id || !callback.razorpay_signature) {
        throw new Error("Razorpay did not return the payment verification details. Please contact support with your payment receipt; do not pay again.");
      }
      const response = await fetch(`${api}/api/ai-playbook/payments/verify-link`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(callback), cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.verified !== true) throw new Error(result.error || "We could not verify this payment yet. Please retry in a moment.");
      setOrder(result as Verified);
      setMessage("Payment verified. Your PDF download is ready.");
    } catch (e: any) {
      setError(e?.message || "Payment verification is temporarily unavailable.");
    } finally { setBusy(false); }
  }, []);

  useEffect(() => { void verify(); }, [verify]);

  useEffect(() => {
    if (!order || downloadStarted.current) return;
    downloadStarted.current = true;
    let objectUrl = "";
    let anchor: HTMLAnchorElement | null = null;
    const start = async () => {
      try {
        const response = await fetch(order.downloadUrl, { cache: "no-store", credentials: "omit" });
        if (!response.ok) throw new Error("Download could not start automatically.");
        const blob = await response.blob();
        objectUrl = URL.createObjectURL(blob);
        anchor = document.createElement("a"); anchor.href = objectUrl; anchor.download = "The-AI-Playbook-for-Students.pdf";
        anchor.style.display = "none"; document.body.appendChild(anchor); anchor.click();
        setMessage("Your PDF download has started. If it did not appear, use the download button below.");
      } catch { setMessage("Your payment is verified. Use the download button below to save your PDF."); }
      finally { window.setTimeout(() => { anchor?.remove(); if (objectUrl) URL.revokeObjectURL(objectUrl); }, 60000); }
    };
    void start();
  }, [order]);

  const expiresText = order ? new Date(order.expiresAt).toLocaleString() : "8 hours after purchase";

  return <main className="ap-success-page"><section className="ap-success-card">
    <div className="ap-success-mark">✓</div>
    <span className="ap-success-kicker">DIGITOOT · ORDER CONFIRMATION</span>
    <h1>{order ? "Thank You!" : "Thank You!"}</h1>
    <h2>{order ? "Payment Verified Successfully" : "Confirming Your Payment"}</h2>
    <p className="ap-success-intro">{order ? "Your purchase is confirmed. Your AI Playbook is ready." : "We are checking your payment securely before enabling your digital book delivery."}</p>
    <div className="ap-success-product">
      <Image src="/products/ai-playbook/ai-playbook-cover.png" alt="The AI Playbook for Students" width={92} height={138} />
      <div><span>YOUR PURCHASE</span><strong>The AI Playbook for Students</strong><small>10 chapters · Digital PDF</small></div>
      <b>₹59</b>
    </div>
    <div className={order ? "ap-success-status verified" : "ap-success-status"} role="status"><i />
      <div><strong>{order ? "Payment verified" : busy ? "Payment verification in progress" : "Verification needs attention"}</strong><p>{order ? message : error || message}</p></div>
    </div>
    {order ? <>
      <a className="ap-download-button" href={order.downloadUrl}>↓ &nbsp; DOWNLOAD YOUR PDF</a>
      <p className="ap-expiry">Your secure download link expires: <strong>{expiresText}</strong></p>
      <div className="ap-email-note"><strong>{order.emailStatus === "sent" ? "Confirmation email sent" : "Email confirmation processing"}</strong><p>Your purchase details and another secure download link have been sent or are being processed for <b>{order.email}</b>. Please check Inbox and Spam.</p></div>
      <p className="ap-reference">Payment ID: {order.paymentId}</p>
    </> : <>
      <button className="ap-retry-button" onClick={() => void verify()} disabled={busy}>{busy ? "VERIFYING…" : "RETRY PAYMENT VERIFICATION"}</button>
      <p className="ap-expiry">Please do not make another payment while verification is in progress.</p>
    </>}
    <Link className="ap-back-link" href="/ai-playbook-for-students">Back to The AI Playbook</Link>
    <p className="ap-support">Need help? <a href="mailto:support@digitoot.com">support@digitoot.com</a></p>
  </section><footer>© {new Date().getFullYear()} Digitoot. All rights reserved.</footer></main>;
}
