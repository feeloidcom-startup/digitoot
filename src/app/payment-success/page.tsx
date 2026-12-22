"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./success.css";

type VerifiedOrder = {
  orderId: string;
  paymentId: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  mobile: string;
  product: string;
  amount: number;
  status: "paid";
  downloadUrl: string;
  emailSent?: boolean;
};

export default function PaymentSuccessPage() {
  const [order, setOrder] = useState<VerifiedOrder | null>(null);
  const [checked, setChecked] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState("Preparing your book download…");
  const downloadStarted = useRef(false);

  useEffect(() => {
    try {
      const requestedOrderId = new URLSearchParams(window.location.search).get("orderId");
      const saved = sessionStorage.getItem("digitoot_verified_order");
      if (saved) {
        const parsed = JSON.parse(saved) as VerifiedOrder;
        if (parsed.status === "paid" && parsed.orderId && parsed.downloadUrl && parsed.orderId === requestedOrderId) {
          setOrder(parsed);
        }
      }
    } catch {
      setOrder(null);
    }
    setChecked(true);
  }, []);

  useEffect(() => {
    if (!order || downloadStarted.current) return;
    downloadStarted.current = true;
    let objectUrl = "";
    let anchor: HTMLAnchorElement | null = null;

    const startDownload = async () => {
      try {
        const response = await fetch(order.downloadUrl, { method: "GET", cache: "no-store", credentials: "omit" });
        if (!response.ok) throw new Error("The download could not start automatically.");
        const blob = await response.blob();
        objectUrl = URL.createObjectURL(blob);
        anchor = document.createElement("a");
        anchor.href = objectUrl;
        anchor.download = "Behind-the-Screen-The-Faceless-Creator-Playbook.pdf";
        anchor.style.display = "none";
        document.body.appendChild(anchor);
        anchor.click();
        setDownloadStatus("Your download has started. If it did not appear, use the download button below.");
      } catch {
        setDownloadStatus("Your book is ready. Use the download button below to save your PDF.");
      } finally {
        window.setTimeout(() => {
          if (anchor?.parentNode) anchor.parentNode.removeChild(anchor);
          if (objectUrl) URL.revokeObjectURL(objectUrl);
        }, 60_000);
      }
    };

    void startDownload();
  }, [order]);

  if (!checked) return <main className="dt-success"><p className="dt-success-loading">Confirming your verified purchase…</p></main>;

  if (!order) {
    return (
      <main className="dt-success">
        <div className="dt-success-card dt-success-error-card">
          <span className="dt-success-label">DIGITOOT · ORDER SUPPORT</span>
          <h1>We couldn’t confirm this order in this browser.</h1>
          <p>Please check your purchase confirmation email. If money was deducted but you did not receive confirmation, contact support before attempting another payment.</p>
          <Link href="/behind-the-screen" className="dt-success-secondary">Back to product</Link>
        </div>
      </main>
    );
  }

  const firstName = order.firstName || order.name.split(" ")[0];

  return (
    <main className="dt-success">
      <div className="dt-success-wrap">
        <Link href="/behind-the-screen" className="dt-success-back">← Back to Digitoot</Link>
        <section className="dt-success-card">
          <div className="dt-success-topline"><span>DIGITOOT</span><span>SECURE ORDER CONFIRMATION</span></div>
          <div className="dt-success-mark" aria-label="Payment successful">✓</div>
          <span className="dt-success-label">PAYMENT VERIFIED</span>
          <h1>Congratulations, {firstName}<span>!</span></h1>
          <p className="dt-success-intro">Your purchase is confirmed. Your next chapter starts now.</p>

          <div className="dt-success-book">
            <div className="dt-success-cover"><Image src="/products/behind-the-screen-cover.png" alt="Behind the Screen — The Faceless Creator Playbook cover" width={420} height={560} priority /></div>
            <div className="dt-success-book-copy">
              <span className="dt-success-kicker">YOUR DIGITAL EDITION</span>
              <h2>Behind the Screen</h2>
              <p>The Faceless Creator Playbook</p>
              <span className="dt-success-ready">PDF · Ready to download</span>
            </div>
          </div>

          <div className="dt-success-download-state" role="status"><span className="dt-success-download-icon">↓</span><p>{downloadStatus}</p></div>
          <a href={order.downloadUrl} className="dt-success-button">Download your playbook <span aria-hidden="true">→</span></a>

          <div className="dt-success-details">
            <div><span>Order ID</span><strong>{order.orderId}</strong></div>
            <div><span>Payment ID</span><strong>{order.paymentId}</strong></div>
            <div><span>Email</span><strong>{order.email}</strong></div>
            <div><span>Mobile</span><strong>{order.mobile}</strong></div>
            <div><span>Amount paid</span><strong>₹{order.amount}</strong></div>
            <div><span>Payment status</span><strong className="dt-payment-verified">Verified · Paid</strong></div>
          </div>

          <div className="dt-success-email"><span className="dt-success-email-check">✓</span><p><strong>{order.emailSent ? "Purchase confirmation sent to your inbox" : "Your purchase email is being prepared"}</strong><br />{order.emailSent ? <>The download link and order details were sent to <b>{order.email}</b>. Please check your inbox and spam folder.</> : <>Your verified order is saved. The confirmation email is being processed for <b>{order.email}</b>. If it does not arrive, check your spam folder.</>}</p></div>
          <p className="dt-success-footnote">Your secure email download link is valid for 7 days. Save the PDF to your device for future access.</p>
          <Link href="/behind-the-screen" className="dt-success-secondary">Return to product page</Link>
        </section>
        <p className="dt-success-footer">DIGITOOT · Digital products. Knowledge that moves you forward.</p>
      </div>
    </main>
  );
}
