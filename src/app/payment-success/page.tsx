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
  emailStatus?: "pending" | "sending" | "sent" | "failed";
  emailAttempts?: number;
};

export default function PaymentSuccessPage() {
  const [order, setOrder] = useState<VerifiedOrder | null>(null);
  const [checked, setChecked] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState("Preparing your book downloadâ€¦");
  const downloadStarted = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const confirmOrder = async () => {
      const API_URL = (process.env.NEXT_PUBLIC_PAYMENT_API_URL || "http://localhost:4000").replace(/\/$/, "");

      try {
        const requestedOrderId = new URLSearchParams(window.location.search).get("orderId");
        if (!requestedOrderId) throw new Error("Order reference is missing.");

        const savedRaw = sessionStorage.getItem("digitoot_verified_order");
        const saved = savedRaw ? JSON.parse(savedRaw) as VerifiedOrder : null;

        const pendingRaw = sessionStorage.getItem("digitoot_pending_order");
        const pending = pendingRaw
          ? JSON.parse(pendingRaw) as { orderId?: string; email?: string }
          : null;

        const email =
          pending?.orderId === requestedOrderId ? pending.email :
          saved?.orderId === requestedOrderId ? saved.email : undefined;

        if (!email) {
          throw new Error("Purchase details are unavailable. Please contact support with your order reference.");
        }

        for (let attempt = 0; attempt < 30; attempt++) {
          if (cancelled) return;

          const response = await fetch(`${API_URL}/api/orders/status`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ orderId: requestedOrderId, email }),
            cache: "no-store",
          });

          const result = await response.json();

          if (response.ok && result.verified === true && result.status === "paid" && result.downloadUrl) {
            const verifiedOrder: VerifiedOrder = {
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
              emailAttempts: result.emailAttempts || 0,
            };

            sessionStorage.setItem("digitoot_verified_order", JSON.stringify(verifiedOrder));
            sessionStorage.removeItem("digitoot_pending_order");

            if (!cancelled) setOrder(verifiedOrder);
            return;
          }

          if (response.status !== 202 && !response.ok) {
            throw new Error(result.error || "Unable to verify this purchase.");
          }

          await new Promise(resolve => window.setTimeout(resolve, 2000));
        }

        throw new Error("Payment is still being confirmed. Please check your purchase email before trying again.");
      } catch (error) {
        console.error("Purchase confirmation:", error);
        if (!cancelled) setOrder(null);
      } finally {
        if (!cancelled) setChecked(true);
      }
    };

    void confirmOrder();
    return () => { cancelled = true; };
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

  if (!checked) return <main className="dt-success"><p className="dt-success-loading">Confirming your verified purchaseâ€¦</p></main>;

  if (!order) {
    return (
      <main className="dt-success">
        <div className="dt-success-wrap">
          <div className="dt-success-card dt-success-error-card">
            <span className="dt-success-label">DIGITOOT · PURCHASE UPDATE</span>
            <div className="dt-success-info-mark">i</div>
            <h1>A Technical Issue Occurred</h1>
            <p>
              We’re experiencing a technical issue displaying your payment confirmation.
            </p>
            <p>
              We could not confirm your purchase status in this browser. Please do not pay again. Contact support@digitoot.com with your order reference so we can check your payment.
            </p>
            <p>
              Please check your inbox and spam folder.
            </p>
            <a
              href="https://mail.google.com/mail/u/0/#inbox"
              target="_blank"
              rel="noopener noreferrer"
              className="dt-success-email-link"
            >
              Open Email Inbox
            </a>
            <p className="dt-success-no-repayment">
              There is no need to make another payment while checking your email.
            </p>
            <Link href="/behind-the-screen" className="dt-success-secondary">
              Back to Digitoot
            </Link>
          </div>
        </div>
      </main>
    );
  }
  const firstName = order.firstName || order.name.split(" ")[0];

  return (
    <main className="dt-success">
      <div className="dt-success-wrap">
        <Link href="/behind-the-screen" className="dt-success-back">â† Back to Digitoot</Link>
        <section className="dt-success-card">
          <div className="dt-success-topline"><span>DIGITOOT</span><span>SECURE ORDER CONFIRMATION</span></div>
          <div className="dt-success-mark" aria-label="Payment successful">âœ“</div>
          <span className="dt-success-label">PAYMENT VERIFIED</span>
          <h1>Congratulations, {firstName}<span>!</span></h1>
          <p className="dt-success-intro">Your purchase is confirmed. Your next chapter starts now.</p>

          <div className="dt-success-book">
            <div className="dt-success-cover"><Image src="/products/behind-the-screen-cover.png" alt="Behind the Screen â€” The Faceless Creator Playbook cover" width={420} height={560} priority /></div>
            <div className="dt-success-book-copy">
              <span className="dt-success-kicker">YOUR DIGITAL EDITION</span>
              <h2>Behind the Screen</h2>
              <p>The Faceless Creator Playbook</p>
              <span className="dt-success-ready">PDF · Ready to download</span>
            </div>
          </div>

          <div className="dt-success-download-state" role="status"><span className="dt-success-download-icon">â†“</span><p>{downloadStatus}</p></div>
          <a href={order.downloadUrl} className="dt-success-button">Download your playbook <span aria-hidden="true">â†’</span></a>

          <div className="dt-success-details">
            <div><span>Order ID</span><strong>{order.orderId}</strong></div>
            <div><span>Payment ID</span><strong>{order.paymentId}</strong></div>
            <div><span>Email</span><strong>{order.email}</strong></div>
            <div><span>Mobile</span><strong>{order.mobile}</strong></div>
            <div><span>Amount paid</span><strong>â‚¹{order.amount}</strong></div>
            <div><span>Payment status</span><strong className="dt-payment-verified">Verified · Paid</strong></div>
          </div>

           <div className="dt-success-email">
            <span className="dt-success-email-check">OK</span>
            <p>
              <strong>
                {order.emailStatus === "sent"
                  ? "Confirmation email accepted by our email provider"
                  : order.emailStatus === "failed"
                  ? "Your payment is verified, but the confirmation email could not be sent yet"
                  : order.emailStatus === "sending"
                  ? "Your confirmation email is being processed"
                  : "Your payment is verified; email confirmation is pending"}
              </strong>
              <br />
              {order.emailStatus === "sent"
                ? <>The confirmation was accepted for <b>{order.email}</b>. Please check your inbox and spam folder.</>
                : order.emailStatus === "failed"
                ? <>Your book is available to download below. If you need help with your confirmation email, contact support@digitoot.com.</>
                : <>Your verified purchase is saved for <b>{order.email}</b>. Your download is available below.</>}
            </p>
          </div>

          <p className="dt-success-footnote">Your secure email download link is valid for 6 hours. Save the PDF to your device for future access.</p>
          <Link href="/behind-the-screen" className="dt-success-secondary">Return to product page</Link>
        </section>
        <p className="dt-success-footer">DIGITOOT · Digital products. Knowledge that moves you forward.</p>
      </div>
    </main>
  );
}

