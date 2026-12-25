"use client";

import { FormEvent, useState } from "react";
import OfferCountdown from "../OfferCountdown";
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

const API = (process.env.NEXT_PUBLIC_PAYMENT_API_URL || "http://localhost:4000").replace(/\/$/, "");

async function readApiResponse(response: Response) {
  const raw = await response.text();

  try {
    return JSON.parse(raw);
  } catch {
    console.error("Payment API returned non-JSON response:", raw.slice(0, 500));
    throw new Error(
      `Payment server returned an invalid response (HTTP ${response.status}). Check that payment-api is running on port 4000 and NEXT_PUBLIC_PAYMENT_API_URL points to it.`
    );
  }
}

function loadRazorpay(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Checkout is unavailable."));
  }

  if (window.Razorpay) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-razorpay-checkout="true"]'
    );

    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Unable to load Razorpay.")), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.dataset.razorpayCheckout = "true";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Unable to load Razorpay. Check your internet connection."));
    document.body.appendChild(script);
  });
}

export default function AiPlaybookCheckoutPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [busy, setBusy] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const first = firstName.trim();
    const last = lastName.trim();
    const cleanEmail = email.trim().toLowerCase();
    const phone = mobile.replace(/\D/g, "");

    if (
      first.length < 2 ||
      last.length < 1 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
      !/^\d{10}$/.test(phone)
    ) {
      setError("Please check your name, email address and mobile number.");
      return;
    }

    setBusy(true);

    try {
      await loadRazorpay();

      const response = await fetch(`${API}/api/ai-playbook/checkout/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: first,
          lastName: last,
          email: cleanEmail,
          mobile: phone
        })
      });

      const data = await readApiResponse(response);

      if (!response.ok) {
        throw new Error(data.error || "Unable to create your payment order.");
      }

      if (!data.keyId || !data.orderId || data.amount !== 5900) {
        throw new Error("Payment order details are incomplete. Please contact support.");
      }

      sessionStorage.setItem("digitoot_ai_playbook_pending_order", JSON.stringify({
        orderId: data.orderId,
        email: cleanEmail
      }));

      if (!window.Razorpay) {
        throw new Error("Razorpay Checkout did not initialize.");
      }

      const checkout = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "Digitoot",
        description: "The AI Playbook for Students",
        order_id: data.orderId,
        prefill: {
          name: `${first} ${last}`,
          email: cleanEmail,
          contact: data.mobile
        },
        notes: { product: "ai-playbook-for-students" },
        theme: { color: "#101d38" },

        handler: async (payment) => {
          setVerifying(true);
          try {
            const verifyResponse = await fetch(`${API}/api/ai-playbook/checkout/verify`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payment)
            });

            const verified = await readApiResponse(verifyResponse);

            if (!verifyResponse.ok || verified.verified !== true) {
              throw new Error(verified.error || "Payment verification is pending.");
            }

            sessionStorage.setItem(
              "digitoot_ai_playbook_verified_order",
              JSON.stringify(verified)
            );
          } catch (verificationError) {
            console.warn("Payment will be checked on the success page:", verificationError);
          }

          window.location.assign(
            `/ai-playbook-for-students/payment-success?orderId=${encodeURIComponent(data.orderId)}`
          );
        },

        modal: {
          ondismiss: () => setBusy(false)
        }
      });

      checkout.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to start checkout.");
      setBusy(false);
    }
  }

  return (
    <main className="ap-order-page">
      <div className="ap-order-wrap">
        <a href="/ai-playbook-for-students" className="ap-back-link">← <span>Back to product</span></a>

        <header className="ap-order-heading">
          <span>DIGITOOT <i /> SECURE CHECKOUT</span>
          <h1>Complete your order<span>.</span></h1>
          <p>You’re one step away from studying smarter with AI.</p>
        </header>

        <section className="ap-order-offer" aria-label="Special offer">
          <div>
            <span className="ap-order-kicker">A LITTLE SOMETHING EXTRA</span>
            <strong>Get The AI Playbook for Students for <b>₹59</b></strong>
            <small><del>₹599 regular price</del><i /> You save ₹540 today</small>
          </div>
          <div className="ap-order-timer"><OfferCountdown /></div>
        </section>

        <div className="ap-order-grid">
          <section className="ap-order-card ap-product-card">
            <div className="ap-order-section-title">
              <span className="ap-order-kicker">YOUR DIGITAL EDITION</span>
              <h2>The AI Playbook for Students</h2>
              <p>Study smarter with AI. Learn it for real.</p>
            </div>
            <div className="ap-book-showcase">
              <div className="ap-book-cover-wrap">
                <img src="/products/ai-playbook/ai-playbook-cover.png" alt="The AI Playbook for Students cover" />
              </div>
              <div className="ap-book-info">
                <span>STUDENT PLAYBOOK <i /> PDF</span>
                <h3>Study smarter with AI. Learn it for real.</h3>
                <p>A practical 10-chapter guide to help students understand difficult topics, solve problems, revise effectively and study with more focus.</p>
                <small>280 pages <i /> 10 chapters <i /> Instant access</small>
              </div>
            </div>
            <div className="ap-order-highlights">
              <span className="ap-order-kicker">WHAT YOU’LL LEARN</span>
              <ul>
                <li><b>✓</b> Understand difficult topics with guided AI explanations</li>
                <li><b>✓</b> Create better notes, summaries and revision plans</li>
                <li><b>✓</b> Solve problems step by step without cheating</li>
                <li><b>✓</b> Use practical prompts for school and coaching</li>
              </ul>
            </div>
          </section>

          <aside className="ap-order-card ap-summary-card">
            <span className="ap-order-kicker">A CLEAR, SIMPLE CHECKOUT</span>
            <h2>Your order</h2>
            <p className="ap-summary-intro">Everything you need to get started.</p>
            <div className="ap-inline-details-heading">
              <span className="ap-order-kicker">YOUR DETAILS</span>
              <p>Enter your details below. Razorpay will open securely when you check out.</p>
            </div>
            <form id="ai-playbook-customer-details" className="ap-inline-form" onSubmit={handleCheckout}>
              <div className="ap-inline-name-row">
                <label>First name<input value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="First name" autoComplete="given-name" required minLength={2} /></label>
                <label>Last name<input value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last name" autoComplete="family-name" required /></label>
              </div>
              <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required /></label>
              <label>Mobile number<div className="ap-inline-phone"><span>+91</span><input type="tel" inputMode="numeric" value={mobile} onChange={e => setMobile(e.target.value.replace(/\\D/g, "").slice(0, 10))} placeholder="10-digit mobile number" autoComplete="tel-national" required /></div></label>
              {error && <p className="ap-inline-error" role="alert">{error}</p>}
            </form>
            <div className="ap-price-list">
              <div><span>Regular price</span><del>₹599</del></div>
              <div><span>Special offer</span><strong>−₹540</strong></div>
            </div>
            <div className="ap-order-total">
              <div><b>Total payable</b><small>One-time payment · No subscription</small></div>
              <strong>₹59</strong>
            </div>
            <div className="ap-order-note">✓ <span>Pay once. No recurring charges.</span></div>
            <button className="ap-order-continue" type="submit" form="ai-playbook-customer-details" disabled={busy}>
              {busy ? "Connecting to Razorpay..." : "Checkout · Pay ₹59"} <span aria-hidden="true">→</span>
            </button>
            <p className="ap-order-razorpay"><img src="/brand/razorpay-mark.webp" alt="" /> <span>Secure payment powered by</span> <b>Razorpay</b></p>
            <p className="ap-order-delivery">Your PDF download link and purchase confirmation will be emailed after your payment is verified.</p>
          </aside>
        </div>
        <footer className="ai-footer">
          <div className="ai-footer-main">
            <div className="ai-footer-brand-group">
              <a className="ai-footer-logo-box" href="https://digitoot.com" aria-label="Digitoot official website">
                <img src="/brand/digitoot-footer-logo.png" alt="Digitoot official logo" />
              </a>
              <div className="ai-footer-brand-copy">
                <p className="ai-footer-tagline">Digital knowledge. Delivered simply.</p>
                <a className="ai-footer-domain" href="https://digitoot.com">digitoot.com</a>
                <p className="ai-footer-author">Written &amp; Created by <strong>Ashutosh Gupta</strong></p>
              </div>
            </div>
            <div className="ai-footer-right">
              <span>© {new Date().getFullYear()} Digitoot. All rights reserved.</span>
              <span>Digital products · E-books · Learning resources</span>
            </div>
          </div>
          <div className="ai-footer-bottom">
            <div className="ai-footer-policy-links">
              <a href="/terms">Terms &amp; Conditions</a>
              <a href="/privacy">Privacy Policy</a>
              <a href="/refund-policy">Refund Policy</a>
              <a href="mailto:support@digitoot.com">Support: support@digitoot.com</a>
            </div>
            <span className="ai-footer-bottom-note">Secure digital shopping · Customer information handled responsibly</span>
          </div>
        </footer>
      </div>
      {verifying && (
        <div className="ap-payment-verifying" role="status" aria-live="polite">
          <div className="ap-payment-verifying-card">
            <span className="ap-payment-verifying-spinner" aria-hidden="true" />
            <span className="ap-payment-verifying-kicker">DIGITOOT · SECURE PAYMENT</span>
            <h2>Please wait...</h2>
            <p>Your payment is being verified.</p>
            <small>We’re securely confirming your payment. This usually takes just a few moments.</small>
            <span className="ap-payment-verifying-note">Please don’t refresh or close this page.</span>
          </div>
        </div>
      )}
    </main>
  );
}
