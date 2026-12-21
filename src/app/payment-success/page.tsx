"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./success.css";

type DemoOrder = {
  orderId: string;
  name: string;
  email: string;
  product: string;
  amount: number;
  status: string;
};

export default function PaymentSuccessPage() {
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("digitoot_demo_order");
      if (saved) setOrder(JSON.parse(saved) as DemoOrder);
    } catch {
      setOrder(null);
    }
    setChecked(true);
  }, []);

  if (!checked) {
    return <main className="dt-success"><p>Loading order details...</p></main>;
  }

  if (!order || order.status !== "DEMO_SUCCESS") {
    return (
      <main className="dt-success">
        <div className="dt-success-card">
          <h1>No demo order found</h1>
          <p>Please return to the product page and start checkout again.</p>
          <Link href="/behind-the-screen" className="dt-success-button">Back to product</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="dt-success">
      <div className="dt-success-card">
        <div className="dt-success-mark">✓</div>
        <span className="dt-success-label">DEMO ORDER COMPLETED</span>
        <h1>Thank you, {order.name}!</h1>
        <p className="dt-success-intro">
          Your checkout demo has completed successfully.
        </p>

        <div className="dt-success-demo-notice">
          DEMO ONLY — No payment was collected. This is not a real purchase.
        </div>

        <div className="dt-success-details">
          <div><span>Demo order ID</span><strong>{order.orderId}</strong></div>
          <div><span>Product</span><strong>{order.product}</strong></div>
          <div><span>Email entered</span><strong>{order.email}</strong></div>
          <div><span>Displayed amount</span><strong>₹{order.amount}</strong></div>
          <div><span>Payment status</span><strong>Demo only</strong></div>
        </div>

        <p className="dt-success-delivery">
          Real payment confirmation, email delivery and secure PDF download are not active yet.
        </p>

        <Link href="/behind-the-screen" className="dt-success-button">
          Return to product page
        </Link>
      </div>
    </main>
  );
}