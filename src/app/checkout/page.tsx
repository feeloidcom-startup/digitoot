"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import OfferCountdown from "../behind-the-screen/OfferCountdown";
import "./checkout.css";

type RazorpaySuccess = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  notes: { product: string };
  theme: { color: string };
  handler: (response: RazorpaySuccess) => void | Promise<void>;
  modal: { ondismiss: () => void };
};

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

const API_URL = (process.env.NEXT_PUBLIC_PAYMENT_API_URL || "http://localhost:4000").replace(/\/$/, "");
const PRODUCT_NAME = "Behind the Screen — The Faceless Creator Playbook";

function loadRazorpay(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("Checkout is unavailable."));
  if (window.Razorpay) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-razorpay-checkout="true"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Unable to load Razorpay. Please try again.")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.dataset.razorpayCheckout = "true";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Unable to load Razorpay. Check your connection and try again."));
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(true);

  useEffect(() => {
    document.body.classList.toggle("dt-modal-active", modalOpen);
    return () => document.body.classList.remove("dt-modal-active");
  }, [modalOpen]);

  async function handleCheckout(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const cleanFirst = firstName.trim();
    const cleanLast = lastName.trim();
    const cleanName = `${cleanFirst} ${cleanLast}`.trim();
    const cleanEmail = email.trim().toLowerCase();
    const nationalMobile = mobile.replace(/\D/g, "");
    const cleanMobile = `+91${nationalMobile}`;

    if (cleanFirst.length < 2 || cleanLast.length < 1 || !/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(cleanEmail) || !/^\d{10}$/.test(nationalMobile)) {
      setError("Please check your name, email address and mobile number.");
      return;
    }

    setLoading(true);
    try {
      await loadRazorpay();
      const orderResponse = await fetch(`${API_URL}/api/orders/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cleanName, email: cleanEmail, mobile: cleanMobile }),
      });
      const orderData = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(orderData.error || "Unable to create your order. Please try again.");

      sessionStorage.setItem("digitoot_pending_order", JSON.stringify({
        orderId: orderData.orderId,
        email: cleanEmail,
      }));

      if (!window.Razorpay) throw new Error("Razorpay Checkout did not load. Please refresh and try again.");

      const checkout = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Digitoot",
        description: PRODUCT_NAME,
        order_id: orderData.orderId,
        prefill: { name: cleanName, email: cleanEmail, contact: cleanMobile },
        notes: { product: "behind-the-screen" },
        theme: { color: "#2463eb" },
        handler: async (paymentResponse) => {
          try {
            const verifyResponse = await fetch(`${API_URL}/api/payments/verify`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(paymentResponse),
            });
            const verification = await verifyResponse.json();
            if (!verifyResponse.ok || verification.verified !== true) {
              throw new Error(verification.error || "Payment verification failed. Please contact support before trying to pay again.");
            }
            const verifiedOrder = {
              orderId: verification.orderId,
              paymentId: verification.paymentId,
              name: verification.name,
              email: verification.email,
              mobile: verification.mobile,
              product: verification.product,
              amount: verification.amount,
              status: "paid",
              downloadUrl: verification.downloadUrl,
              verifiedAt: new Date().toISOString(),
            };
            sessionStorage.setItem("digitoot_verified_order", JSON.stringify(verifiedOrder));
            window.location.assign(`/payment-success?orderId=${encodeURIComponent(verification.orderId)}`);
          } catch (verificationError) {
            console.error("Browser verification did not complete. Checking payment status through the server.");
            window.location.assign(`/payment-success?orderId=${encodeURIComponent(orderData.orderId)}`);
          }
        },
        modal: { ondismiss: () => setLoading(false) },
      });
      checkout.open();
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : "Unable to start checkout. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="dt-checkout">
      <div className="dt-checkout-wrap">
        <a href="/behind-the-screen" className="dt-back-link"><span aria-hidden="true">←</span> Back to product</a>

        <header className="dt-checkout-heading">
          <span className="dt-checkout-eyebrow">DIGITOOT <i /> SECURE CHECKOUT</span>
          <h1>Complete your order<span>.</span></h1>
          <p>You’re one step away from getting your creator playbook.</p>
        </header>

        <section className="dt-checkout-offer" aria-label="Limited-time offer">
          <div className="dt-offer-copy">
            <span className="dt-offer-tag">A LITTLE SOMETHING EXTRA</span>
            <strong>Get the complete playbook for <b>₹199</b></strong>
            <span>₹599 regular price <i /> You save ₹400 today</span>
          </div>
          <div className="dt-checkout-timer"><OfferCountdown /></div>
        </section>

        <div className="dt-checkout-grid">
          <section className="dt-order-card dt-product-card">
            <div className="dt-section-heading">
              <span className="dt-section-kicker">YOUR DIGITAL EDITION</span>
              <h2>Behind the Screen</h2>
              <p>The Faceless Creator Playbook</p>
            </div>
            <div className="dt-book-showcase">
              <div className="dt-cover-wrap dt-cover-wrap-large">
                <Image src="/products/behind-the-screen-cover.png" alt="Behind the Screen — The Faceless Creator Playbook book cover" width={420} height={560} priority className="dt-order-cover" />
              </div>
              <div className="dt-product-info dt-product-info-large">
                <span className="dt-product-category">DIGITAL PLAYBOOK <i /> PDF</span>
                <h3>Build your presence. Keep your privacy.</h3>
                <p>A practical guide to creating, shaping and growing a faceless creator brand.</p>
                <span className="dt-product-specs">180 pages <i /> 10 chapters <i /> Instant access</span>
              </div>
            </div>
            <div className="dt-highlights">
              <span className="dt-highlights-label">WHAT YOU’LL EXPLORE</span>
              <ul>
                <li><span>✓</span> Build a faceless creator identity while protecting your privacy</li>
                <li><span>✓</span> Plan a consistent content workflow before publishing</li>
                <li><span>✓</span> Understand platform growth strategies for YouTube, Instagram and Facebook</li>
                <li><span>✓</span> Avoid common early mistakes that slow down new channels</li>
              </ul>
            </div>
          </section>

          <aside className="dt-order-card dt-summary-card">
            <span className="dt-section-kicker">A CLEAR, SIMPLE CHECKOUT</span>
            <h2>Your order</h2>
            <p className="dt-summary-intro">Everything you need to get started.</p>
            <div className="dt-price-list">
              <div><span>Regular price</span><del>₹599</del></div>
              <div><span>Special offer</span><strong className="dt-discount-value">−₹400</strong></div>
            </div>
            <div className="dt-order-total">
              <div><span>Total payable</span><small>One-time payment · No subscription</small></div>
              <div className="dt-final-price">₹199</div>
            </div>
            <div className="dt-order-note"><span className="dt-note-check">✓</span><p>Pay once. No recurring charges.</p></div>
            <button className="dt-open-details" type="button" onClick={() => { setError(""); setModalOpen(true); }}>Continue to secure payment <span aria-hidden="true">→</span></button>
            <p className="dt-razorpay-note"><Image src="/brand/razorpay-mark.webp" alt="Razorpay" width={18} height={18} className="dt-razorpay-mark" /> <span>Secure payment powered by</span> <strong>Razorpay</strong></p>
            <p className="dt-order-delivery">Your PDF download link and purchase confirmation will be emailed after your payment is verified.</p>
          </aside>
        </div>

        <footer className="dt-checkout-footer"><span>DIGITOOT</span><p>Digital products. Knowledge that moves you forward.</p></footer>
      </div>

      {modalOpen && (
        <div className="dt-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget && !loading) setModalOpen(false); }}>
          <section className="dt-details-modal" role="dialog" aria-modal="true" aria-labelledby="dt-modal-title">
            <button className="dt-modal-close" type="button" aria-label="Close checkout details" onClick={() => !loading && setModalOpen(false)}>×</button>
            <div className="dt-modal-brand"><Image src="/brand/digitoot-logo.webp" alt="Digitoot" width={118} height={52} priority /></div>
            <span className="dt-modal-eyebrow">YOUR CREATOR JOURNEY STARTS HERE</span>
            <h2 id="dt-modal-title">A few details, then you’re in<span>.</span></h2>
            <p className="dt-modal-subtitle">Enter your details to continue to secure payment.</p>
            <div className="dt-modal-countdown"><OfferCountdown /></div>
            <form className="dt-customer-form" onSubmit={handleCheckout}>
              <div className="dt-name-fields">
                <label>First name<input type="text" name="given-name" autoComplete="given-name" placeholder="First name" value={firstName} onChange={(event) => setFirstName(event.target.value)} maxLength={60} required /></label>
                <label>Last name<input type="text" name="family-name" autoComplete="family-name" placeholder="Last name" value={lastName} onChange={(event) => setLastName(event.target.value)} maxLength={60} required /></label>
              </div>
              <label>Email address<input type="email" name="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
              <label>Mobile number
                <span className="dt-phone-input">
                  <span className="dt-phone-prefix">+91</span>
                  <input type="tel" name="tel" autoComplete="tel-national" inputMode="numeric" placeholder="10-digit mobile number" value={mobile} onChange={(event) => {
                    const digits = event.target.value.replace(/\D/g, "").slice(0, 10);
                    setMobile(digits);
                  }} maxLength={10} required />
                </span>
              </label>
              {error && <p className="dt-checkout-error" role="alert">{error}</p>}
              <button className="dt-modal-submit" type="submit" disabled={loading}>
                <span>{loading ? <><i className="dt-loading-dot" /><i className="dt-loading-dot" /><i className="dt-loading-dot" /> Preparing secure payment</> : "Proceed to payment · ₹199"}</span>
                {!loading && <span aria-hidden="true">→</span>}
              </button>
            </form>
            <p className="dt-modal-security"><Image src="/brand/razorpay-mark.webp" alt="Razorpay" width={16} height={16} className="dt-razorpay-mark" /> <span>Secure payment powered by</span> <strong>Razorpay</strong></p>
          </section>
        </div>
      )}
    </main>
  );
}
