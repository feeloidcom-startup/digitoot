"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import "../payment-success/success.css";

type VerifiedOrder = { verified: true; orderId: string; paymentId: string; name: string; email: string; amount: number; status: "paid"; downloadUrl: string; expiresAt: number; emailStatus?: string };
const API_URL = (process.env.NEXT_PUBLIC_PAYMENT_API_URL || "http://localhost:4000").replace(/\/$/, "");

export default function AiPlaybookBackupSuccessPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState<VerifiedOrder | null>(null);
  const [downloadStatus, setDownloadStatus] = useState("Your secure PDF is ready.");
  const [autoTried, setAutoTried] = useState(false);
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("orderId") || "";
    setOrderId(id);
    const raw = sessionStorage.getItem("digitoot_ai_playbook_pending_order");
    if (raw) { try { const p = JSON.parse(raw); if (p.orderId === id && p.email) setEmail(String(p.email)); } catch {} }
  }, []);

  async function check(e?: FormEvent) {
    e?.preventDefault();
    if (!orderId || !email.trim()) return;
    setBusy(true); setError("");
    try {
      const response = await fetch(`${API_URL}/api/ai-playbook/checkout/status`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ orderId, email: email.trim().toLowerCase() }), cache: "no-store" });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.verified !== true || result.status !== "paid" || !result.downloadUrl) throw new Error(result.error || "Payment is not confirmed yet. Please try again shortly.");
      setOrder(result as VerifiedOrder);
      sessionStorage.removeItem("digitoot_ai_playbook_pending_order");
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to verify this order."); }
    finally { setBusy(false); }
  }

  useEffect(() => {
    if (!order || autoTried) return;
    setAutoTried(true);
    let url = "";
    let anchor: HTMLAnchorElement | null = null;
    const run = async () => {
      try {
        const response = await fetch(order.downloadUrl, { cache: "no-store", credentials: "omit" });
        if (!response.ok) throw new Error();
        url = URL.createObjectURL(await response.blob());
        anchor = document.createElement("a"); anchor.href = url; anchor.download = "The-AI-Playbook-for-Students.pdf"; anchor.style.display = "none"; document.body.appendChild(anchor); anchor.click();
        setDownloadStatus("Your download has started. If it did not appear, use the button below.");
      } catch { setDownloadStatus("Your payment is verified. Use the button below to download your PDF."); }
      finally { window.setTimeout(() => { anchor?.remove(); if (url) URL.revokeObjectURL(url); }, 60000); }
    };
    void run();
  }, [order, autoTried]);

  const firstName = order?.name?.trim().split(/\s+/)[0] || "there";
  return <main className="dt-success"><div className="dt-success-wrap">
    <Link href="/ai-playbook-for-students" className="dt-success-back">Back to Digitoot</Link>
    <section className="dt-success-card">
      <div className="dt-success-topline"><span>DIGITOOT</span><span>SECURE ORDER RECOVERY</span></div>
      {order ? <>
        <div className="dt-success-mark" aria-label="Payment successful">&#10003;</div><span className="dt-success-label">PAYMENT VERIFIED</span>
        <h1>Congratulations, {firstName}<span>!</span></h1><p className="dt-success-intro">Your purchase is confirmed. Your next chapter starts now.</p>
        <div className="dt-success-book"><div className="dt-success-cover"><Image src="/products/ai-playbook/ai-playbook-cover.png" alt="The AI Playbook for Students cover" width={420} height={560} priority /></div><div className="dt-success-book-copy"><span className="dt-success-kicker">YOUR DIGITAL EDITION</span><h2>The AI Playbook for Students</h2><p>Study smarter with AI Â· 10 chapters</p><span className="dt-success-ready">PDF Â· Ready to download</span></div></div>
        <div className="dt-success-download-state" role="status"><span className="dt-success-download-icon">&#8595;</span><p>{downloadStatus}</p></div>
        <a href={order.downloadUrl} className="dt-success-button" download="The-AI-Playbook-for-Students.pdf">Download your playbook <span aria-hidden="true">&#8594;</span></a>
        <div className="dt-success-details"><div><span>Order ID</span><strong>{order.orderId}</strong></div><div><span>Payment ID</span><strong>{order.paymentId}</strong></div><div><span>Email</span><strong>{order.email}</strong></div><div><span>Amount paid</span><strong>&#8377;{order.amount}</strong></div><div><span>Payment status</span><strong className="dt-payment-verified">Verified Â· Paid</strong></div></div>
        <div className="dt-success-email"><span className="dt-success-email-check">OK</span><p><strong>{order.emailStatus === "sent" ? "Confirmation email accepted by our email provider" : "Your payment is verified; email confirmation is processing"}</strong><br />{order.emailStatus === "sent" ? <>The confirmation email was accepted for <b>{order.email}</b>. Please check your inbox and spam folder.</> : <>Your verified purchase is saved for <b>{order.email}</b>. Your PDF is available above. If the email does not arrive, contact <a href="mailto:support@digitoot.com">support@digitoot.com</a>.</>}</p></div>
        <p className="dt-success-footnote">Your secure email download link is valid for 8 hours. Save the PDF to your device for future access.</p>
      </> : <>
        <div className="dt-success-info-mark">!</div><span className="dt-success-label">PAYMENT RECOVERY</span><h1>Recover your purchase</h1>
        <p className="dt-success-intro">Enter the email address used at checkout. We will verify your â‚¹59 payment with our server before enabling your download.</p>
        <form onSubmit={check} style={{ maxWidth: 510, margin: "24px auto", textAlign: "left" }}>
          <label htmlFor="ai-recovery-email" style={{ display: "block", marginBottom: 8, color: "#657184", fontSize: 12, fontWeight: 700 }}>Checkout email address</label>
          <input id="ai-recovery-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required style={{ width: "100%", minHeight: 48, padding: "0 13px", border: "1px solid #dce4ef", borderRadius: 7, font: "14px 'DM Sans',sans-serif" }} />
          <button type="submit" disabled={busy || !orderId} className="dt-success-button" style={{ border: 0, cursor: "pointer", width: "100%", marginTop: 14 }}>{busy ? "VERIFYING PAYMENTâ€¦" : "VERIFY MY PAYMENT"}</button>
        </form>
        {error && <p role="alert" style={{ color: "#b42335", fontSize: 12 }}>{error}</p>}
        {!orderId && <p>Order reference is missing. Contact support@digitoot.com with your Razorpay receipt.</p>}
        <p className="dt-success-no-repayment">Please do not make another payment while we check your order.</p>
      </>}
      <Link href="/ai-playbook-for-students" className="dt-success-secondary">Return to product page</Link>
      <p className="dt-success-footnote">Need help? <a href="mailto:support@digitoot.com">support@digitoot.com</a></p>
    </section>
    <p className="dt-success-footer">DIGITOOT Â· Digital products. Knowledge that moves you forward.</p>
  </div></main>;
}

