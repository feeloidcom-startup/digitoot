import "../behind-the-screen/landing.css";
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="legal-page legal-privacy">
      <div className="legal-container">
        <Link href="/" className="legal-back">← Back to Digitoot</Link>
        <p className="legal-kicker">DIGITOOT · YOUR INFORMATION</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: December 21, 2026</p>

        <p>
          We respect your privacy. This policy explains what information
          Digitoot may collect when you browse our website or purchase a
          digital product, and how that information is used and protected.
        </p>

        <h2>1. Information we may collect</h2>
        <p>
          When you place an order, we may collect your name, email address,
          mobile number, order details and payment transaction reference.
          We may also receive limited technical information needed to operate
          and secure the website.
        </p>

        <h2>2. How we use your information</h2>
        <ul>
          <li>To confirm and process your order.</li>
          <li>To deliver the purchased digital product.</li>
          <li>To send order-related messages and provide customer support.</li>
          <li>To prevent fraud, protect the website and resolve disputes.</li>
          <li>To comply with applicable legal and accounting requirements.</li>
        </ul>

        <h2>3. Payment information</h2>
        <p>
          Payments may be handled by a third-party payment gateway.
          Your card, UPI or banking credentials are handled by the payment
          provider according to its security practices. Digitoot does not
          intend to collect or store your full card number, UPI PIN or banking
          password.
        </p>

        <h2>4. Sharing of information</h2>
        <p>
          We do not sell or rent your personal information. We may share only
          the information reasonably needed with trusted service providers
          that help us process payments, deliver products, operate the
          website or provide customer support. Information may also be
          disclosed where required by law or to protect legitimate rights
          and security.
        </p>

        <h2>5. Data security</h2>
        <p>
          We use reasonable technical and organisational safeguards designed
          to protect personal information against unauthorised access,
          alteration, disclosure or loss. No online system can be guaranteed
          to be completely secure.
        </p>

        <h2>6. Data retention</h2>
        <p>
          We retain order and transaction information for as long as
          reasonably necessary for delivery, customer support, dispute
          resolution, accounting and legal compliance. Information that is
          no longer needed will be deleted or anonymised where appropriate
          and legally permitted.
        </p>

        <h2>7. Your choices and requests</h2>
        <p>
          You may contact Digitoot to request access, correction or deletion
          of personal information, or to raise a privacy concern. Some
          information may need to be retained where required by law or
          necessary to complete an existing transaction.
        </p>

        <h2>8. Policy updates</h2>
        <p>
          We may update this policy as our services and legal requirements
          change. The latest version will be published on this page.
        </p>

        <h2>9. Contact</h2>
        <p>
          Digitoot will publish its designated privacy and customer support
          contact details before paid checkout is enabled.
        </p>

        <div className="legal-callout">
          Read our <Link href="/terms">Terms &amp; Conditions</Link> and
          <Link href="/refund-policy"> Refund Policy</Link>.
        </div>
      </div>
    </main>
  );
}