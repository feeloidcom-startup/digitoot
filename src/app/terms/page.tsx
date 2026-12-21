import "../behind-the-screen/landing.css";
import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="legal-page legal-terms">
      <div className="legal-container">
        <Link href="/" className="legal-back">← Back to Digitoot</Link>
        <p className="legal-kicker">DIGITOOT · LEGAL</p>
        <h1>Terms &amp; Conditions</h1>
        <p className="legal-updated">Last updated: December 21, 2026</p>

        <p>
          These Terms &amp; Conditions govern your use of Digitoot and your
          purchase of digital products offered through our website.
          By placing an order, you agree to these terms.
        </p>

        <h2>1. Digital products</h2>
        <p>
          Digitoot offers digital products such as e-books, PDF guides and
          other downloadable learning materials. Product descriptions,
          format, contents and price will be displayed before purchase.
        </p>

        <h2>2. Orders and payments</h2>
        <p>
          An order is subject to successful payment confirmation.
          Payments may be processed by a third-party payment service provider.
          You must provide accurate information needed to process and deliver
          your order.
        </p>

        <h2>3. Digital delivery</h2>
        <p>
          Where a product is offered for instant delivery, access or download
          instructions will be provided after payment confirmation.
          If you do not receive your product, contact our support team.
        </p>

        <h2>4. Refunds</h2>
        <p>
          Because digital products can be accessed or copied after delivery,
          purchases are generally non-refundable once the product has been
          successfully delivered or made available for download.
          This policy does not exclude remedies required by applicable law,
          including eligible cases involving duplicate payments, failed
          delivery, defective or inaccessible files, or a product materially
          different from its description. See our Refund Policy for details.
        </p>

        <h2>5. Personal information</h2>
        <p>
          Information submitted during an order is handled according to our
          Privacy Policy. We use relevant information to process orders,
          provide digital delivery, offer customer support and meet legal
          obligations. We do not sell customer personal information.
        </p>

        <h2>6. Personal-use licence</h2>
        <p>
          Unless a product listing expressly states otherwise, purchased
          digital materials are licensed for your personal use. You may not
          resell, redistribute, publicly upload, reproduce for commercial
          distribution or claim ownership of the materials.
        </p>

        <h2>7. Educational information</h2>
        <p>
          Our guides provide educational information and practical learning
          material. We do not guarantee followers, views, income, business
          results, platform approval or monetisation outcomes.
        </p>

        <h2>8. Changes and availability</h2>
        <p>
          Product descriptions, prices and website features may be updated.
          Changes will not remove rights that consumers have under applicable
          law.
        </p>

        <h2>9. Contact and applicable law</h2>
        <p>
          These terms are subject to applicable laws of India. Before checkout
          is enabled, Digitoot will publish its legal business identity,
          address and customer grievance contact details on this website.
        </p>

        <div className="legal-callout">
          Please also read our <Link href="/privacy">Privacy Policy</Link> and
          <Link href="/refund-policy"> Refund Policy</Link>.
        </div>
      </div>
    </main>
  );
}