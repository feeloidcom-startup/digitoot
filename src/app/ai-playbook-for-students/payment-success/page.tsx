"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./success.css";

type VerifiedOrder = {
  verified: true;
  orderId: string;
  paymentId: string;
  name: string;
  email: string;
  amount: number;
  status: "paid";
  downloadUrl: string;
  expiresAt: number;
  emailStatus?: string;
};

const API_URL = (process.env.NEXT_PUBLIC_PAYMENT_API_URL || "http://localhost:4000").replace(/\/$/, "");

export default function AiPlaybookPaymentSuccessPage() {
  const [order, setOrder] = useState<VerifiedOrder | null>(null);
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");
  const [downloadStatus, setDownloadStatus] = useState("Preparing your book download...");
  const downloadStarted = useRef(false);

  const verify = useCallback(async () => {
    setChecked(false);
    setError("");
    try {
      const orderId = new URLSearchParams(window.location.search).get("orderId") || "";
      const raw = sessionStorage.getItem("digitoot_ai_playbook_pending_order");
      let email = "";
      if (raw) {
        try {
          const pending = JSON.parse(raw) as { orderId?: string; email?: string };
          if (pending.orderId === orderId) email = String(pending.email || "").trim().toLowerCase();
        } catch { /* invalid local session; backup page can request the checkout email */ }
      }
      if (!orderId || !email) throw new Error("Purchase details are unavailable in this browser. Opening secure order recovery.");

      for (let attempt = 0; attempt < 30; attempt++) {
        const response = await fetch(`${API_URL}/api/ai-playbook/checkout/status`, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId, email }), cache: "no-store"
        });
        const result = await response.json().catch(() => ({}));
        if (response.ok && result.verified === true && result.status === "paid" && result.downloadUrl) {
          setOrder(result as VerifiedOrder);
          sessionStorage.removeItem("digitoot_ai_playbook_pending_order");
          return;
        }
        if (response.status !== 202 && !response.ok) throw new Error(result.error || "Unable to verify this purchase.");
        await new Promise(resolve => window.setTimeout(resolve, 2000));
      }
      throw new Error("Payment is still being confirmed. Please check your email or use secure order recovery. Do not pay again.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to verify this purchase.");
    } finally {
      setChecked(true);
    }
  }, []);

  useEffect(() => { void verify(); }, [verify]);

  useEffect(() => {
    if (!checked || order) return;
    const timer = window.setTimeout(() => {
      window.location.replace(`/ai-playbook-for-students/payment-success-backup${window.location.search}`);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [checked, order]);

  useEffect(() => {
    if (!order || downloadStarted.current) return;
    downloadStarted.current = true;
    let objectUrl = "";
    let anchor: HTMLAnchorElement | null = null;
    const startDownload = async () => {
      try {
        const response = await fetch(order.downloadUrl, { method: "GET", cache: "no-store", credentials: "omit" });
        if (!response.ok) throw new Error("Automatic download could not start.");
        const blob = await response.blob();
        objectUrl = URL.createObjectURL(blob);
        anchor = document.createElement("a");
        anchor.href = objectUrl;
        anchor.download = "The-AI-Playbook-for-Students.pdf";
        anchor.style.display = "none";
        document.body.appendChild(anchor);
        anchor.click();
        setDownloadStatus("Your download has started. If it did not appear, use the download button below.");
      } catch {
        setDownloadStatus("Your AI Playbook is ready. Use the download button below to save your PDF.");
      } finally {
        window.setTimeout(() => {
          if (anchor?.parentNode) anchor.parentNode.removeChild(anchor);
          if (objectUrl) URL.revokeObjectURL(objectUrl);
        }, 60000);
      }
    };
    void startDownload();
  }, [order]);

  if (!checked) return <main className="dt-success"><div className="dt-success-wrap dt-verifying-wrap"><section className="dt-verifying-card" role="status" aria-live="polite"><span className="dt-verifying-spinner" aria-hidden="true" /><span className="dt-success-label">DIGITOOT · SECURE PAYMENT</span><h1>Please wait...</h1><p className="dt-success-intro">Your payment is being verified.</p><p className="dt-verifying-copy">We’re securely confirming your payment. This usually takes just a few moments.</p><small>Please don’t refresh or close this page.</small></section></div></main>;
  if (!order) return <main className="dt-success"><div className="dt-success-wrap"><section className="dt-success-card dt-success-error-card"><span className="dt-success-label">DIGITOOT · SECURE CONFIRMATION</span><div className="dt-success-info-mark">!</div><h1>Opening secure order recovery…</h1><p>{error || "We are checking your payment and opening the backup confirmation page."}</p><p className="dt-success-no-repayment">Please do not make another payment while we check your order.</p><Link className="dt-success-email-link" href={`/ai-playbook-for-students/payment-success-backup${typeof window !== "undefined" ? window.location.search : ""}`}>Open backup confirmation</Link></section></div></main>;

  const firstName = order.name?.trim().split(/\s+/)[0] || "there";
  const emailSent = order.emailStatus === "sent";
  return <main className="dt-success"><div className="dt-success-wrap">
    <Link href="/ai-playbook-for-students" className="dt-success-back">Back to Digitoot</Link>
    <section className="dt-success-card">
      <div className="dt-success-topline"><span>DIGITOOT</span><span>SECURE ORDER CONFIRMATION</span></div>
      <div className="dt-success-mark" aria-label="Payment successful">&#10003;</div>
      <span className="dt-success-label">PAYMENT VERIFIED</span>
      <h1>Congratulations, {firstName}<span>!</span></h1>
      <p className="dt-success-intro">Your purchase is confirmed. Your next chapter starts now.</p>
      <div className="dt-success-book">
        <div className="dt-success-cover"><Image src="/products/ai-playbook/ai-playbook-cover.png" alt="The AI Playbook for Students cover" width={420} height={560} priority /></div>
        <div className="dt-success-book-copy"><span className="dt-success-kicker">YOUR DIGITAL EDITION</span><h2>The AI Playbook for Students</h2><p>Study smarter with AI · 10 chapters</p><span className="dt-success-ready">PDF · Ready to download</span></div>
      </div>
      <div className="dt-success-download-state" role="status"><span className="dt-success-download-icon">&#8595;</span><p>{downloadStatus}</p></div>
      <a href={order.downloadUrl} className="dt-success-button" download="The-AI-Playbook-for-Students.pdf">Download your playbook <span aria-hidden="true">&#8594;</span></a>
      <div className="dt-success-details">
        <div><span>Order ID</span><strong>{order.orderId}</strong></div>
        <div><span>Payment ID</span><strong>{order.paymentId}</strong></div>
        <div><span>Email</span><strong>{order.email}</strong></div>
        <div><span>Amount paid</span><strong>&#8377;{order.amount}</strong></div>
        <div><span>Payment status</span><strong className="dt-payment-verified">Verified · Paid</strong></div>
      </div>
      <div className="dt-success-email"><span className="dt-success-email-check">OK</span><p><strong>{emailSent ? "Confirmation email accepted by our email provider" : "Your payment is verified; email confirmation is processing"}</strong><br />{emailSent ? <>The confirmation was accepted for <b>{order.email}</b>. Please check your inbox and spam folder.</> : <>Your verified purchase is saved for <b>{order.email}</b>. Your download is available above.</>}</p></div>
      <p className="dt-success-footnote">Your secure email download link is valid for 8 hours. Save the PDF to your device for future access.</p>
      <Link href="/ai-playbook-for-students" className="dt-success-secondary">Return to product page</Link>
    </section>
    <p className="dt-success-footer">DIGITOOT · Digital products. Knowledge that moves you forward.</p>
  </div></main>;
}
