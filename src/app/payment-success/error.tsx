"use client";

import { useEffect } from "react";

export default function PaymentSuccessError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Route-level rendering failures are handed to the independent backup page.
    window.location.replace(`/payment-success-backup${window.location.search}`);
  }, []);

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, fontFamily: "Arial, sans-serif" }}>
      <section style={{ maxWidth: 480, textAlign: "center" }}>
        <h1>Opening secure backup confirmation…</h1>
        <p>We’re recovering your purchase confirmation. Please do not make another payment.</p>
        <a href={`/payment-success-backup${typeof window !== "undefined" ? window.location.search : ""}`}>Continue to backup confirmation</a>
        <button onClick={reset} style={{ display: "block", margin: "18px auto", padding: "10px 16px" }}>Try the main page again</button>
      </section>
    </main>
  );
}
