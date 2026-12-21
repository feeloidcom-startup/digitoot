import "../behind-the-screen/landing.css";
import Link from "next/link";

export default function RefundPolicyPage() {
  return (
    <main className="legal-page legal-refund">
      <div className="legal-container">
        <Link href="/" className="legal-back">← Back to Digitoot</Link>
        <p className="legal-kicker">DIGITOOT · PURCHASE INFORMATION</p>
        <h1>Refund Policy</h1>
        <p className="legal-updated">Last updated: December 21, 2026</p>

        <h2>1. Digital product purchases</h2>
        <p>
          Digitoot sells digital products, including downloadable PDF
          e-books. Once a digital product has been successfully delivered
          or made available for download, the purchase is generally
          non-refundable because the content can be accessed and retained.
        </p>

        <h2>2. When you may contact us for a refund or resolution</h2>
        <p>Please contact us if:</p>
        <ul>
          <li>You were charged more than once for the same order.</li>
          <li>Payment was deducted but the order or download was not delivered.</li>
          <li>The delivered file is corrupted or inaccessible and we cannot resolve the issue.</li>
          <li>The product is materially different from the description presented at purchase.</li>
          <li>A refund or other remedy is required under applicable consumer law.</li>
        </ul>

        <h2>3. How to raise a request</h2>
        <p>
          Provide your order reference, payment transaction reference and
          the email or mobile number used for the purchase. We may request
          reasonable information needed to verify the transaction and
          investigate the issue.
        </p>

        <h2>4. Review and resolution</h2>
        <p>
          We will review eligible requests and, where a refund is accepted
          or legally required, process it through the original payment
          method or another lawful method. Processing time may depend on
          the payment provider and banking system.
        </p>

        <h2>5. Your legal rights</h2>
        <p>
          Nothing in this policy limits any consumer right or remedy that
          cannot legally be excluded under applicable Indian law.
        </p>

        <div className="legal-callout">
          For purchase rules, see <Link href="/terms">Terms &amp; Conditions</Link>.
          For information handling, see <Link href="/privacy">Privacy Policy</Link>.
        </div>
      </div>
    </main>
  );
}