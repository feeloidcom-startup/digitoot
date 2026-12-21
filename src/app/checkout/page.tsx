"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import OfferCountdown from "../behind-the-screen/OfferCountdown";
import "./checkout.css";

export default function CheckoutPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  function handleDemoCheckout(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert("Please enter your name and email.");
      return;
    }

    setLoading(true);

    const order = {
      orderId: `DT-DEMO-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      product: "Behind the Screen — The Faceless Creator Playbook",
      amount: 199,
      status: "DEMO_SUCCESS",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("digitoot_demo_order", JSON.stringify(order));
    router.push("/payment-success");
  }

  return (
    <main className="dt-checkout">
      <div className="dt-checkout-wrap">

        <a href="/behind-the-screen" className="dt-back-link">
          <span aria-hidden="true">←</span> Back to product
        </a>

        <header className="dt-checkout-heading">
          <span className="dt-checkout-eyebrow">DIGITOOT · SECURE CHECKOUT</span>
          <h1>Complete your order.</h1>
          <p>You’re one step away from getting your creator playbook.</p>
        </header>

        <div className="dt-checkout-offer">
          <div className="dt-offer-copy">
            <span className="dt-offer-tag">LIMITED-TIME OFFER</span>
            <strong>Get the complete playbook at ₹199</strong>
            <span>Regular price ₹599 · Save ₹400 today</span>
          </div>
          <div className="dt-checkout-timer">
            <OfferCountdown />
          </div>
        </div>

        <div className="dt-checkout-grid">

          <section className="dt-checkout-form-card">
            <div className="dt-section-heading">
              <span className="dt-section-number">01</span>
              <div>
                <h2>Your details</h2>
                <p>Where should we send your order updates?</p>
              </div>
            </div>

            <form onSubmit={handleDemoCheckout}>
              <label htmlFor="customer-name">Full name</label>
              <input
                id="customer-name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label htmlFor="customer-email">Email address</label>
              <input
                id="customer-email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <div className="dt-checkout-assurance">
                <span className="dt-assurance-icon">✓</span>
                <p>Your details are used only for this checkout demonstration.</p>
              </div>

              <button type="submit" disabled={loading}>
                <span>{loading ? "Please wait..." : "Continue to demo checkout"}</span>
                <span className="dt-button-arrow" aria-hidden="true">→</span>
              </button>

              <p className="dt-demo-warning">
                DEMO MODE — This is not a real payment. No money will be charged.
              </p>
            </form>
          </section>

          <aside className="dt-order-card">
            <div className="dt-section-heading">
              <span className="dt-section-number">02</span>
              <div>
                <h2>Your order</h2>
                <p>Review your digital product.</p>
              </div>
            </div>

            <div className="dt-order-product">
              <div className="dt-cover-wrap">
                <Image
                  src="/products/behind-the-screen-cover.png"
                  alt="Behind the Screen e-book cover"
                  width={180}
                  height={240}
                  className="dt-order-cover"
                />
              </div>

              <div className="dt-product-info">
                <span className="dt-product-category">DIGITAL PLAYBOOK</span>
                <h3>Behind the Screen</h3>
                <p>The Faceless Creator Playbook</p>
                <span className="dt-product-specs">180 pages · 10 chapters · PDF</span>
              </div>
            </div>

            <div className="dt-discount-strip">
              <span>✓ Special offer applied</span>
              <strong>Save ₹400</strong>
            </div>

            <div className="dt-price-list">
              <div>
                <span>Regular price</span>
                <del>₹599</del>
              </div>
              <div>
                <span>Discount</span>
                <strong className="dt-discount-value">−₹400</strong>
              </div>
            </div>

            <div className="dt-order-total">
              <div>
                <span>Total payable</span>
                <small>One-time purchase</small>
              </div>
              <div className="dt-final-price">₹199</div>
            </div>

            <div className="dt-order-note">
              <span className="dt-note-check">✓</span>
              <p>One-time purchase. No recurring subscription.</p>
            </div>

            <div className="dt-order-delivery">
              Real payment confirmation and automated PDF delivery will be enabled after payment integration.
            </div>
          </aside>

        </div>

        <footer className="dt-checkout-footer">
          <span>DIGITOOT</span>
          <p>Digital products. Knowledge that moves you forward.</p>
        </footer>

      </div>
    </main>
  );
}