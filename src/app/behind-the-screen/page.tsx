import OfferCountdown from "./OfferCountdown";
import Image from "next/image";
import "./landing.css";

const PRICE = "₹199";

const chapters = [
  ["01", "The Zero-Face Income Blueprint", "Build a recognizable faceless identity and a repeatable creator workflow."],
  ["02", "YouTube 50K Vault", "Explore niche selection, channel packaging, competitor research and video validation."],
  ["03", "Scripts, Voiceovers & Visuals", "Plan original content and create videos with a clear production process."],
  ["04", "YouTube Growth System", "Understand content formats, packaging, analytics and monetization basics."],
  ["05", "Instagram Growth", "Build a faceless profile, publish Reels and create educational carousels."],
  ["06", "Facebook Growth", "Develop a page, share useful content and understand community-led reach."],
  ["07", "Audience & Engagement", "Turn attention into meaningful conversations and build audience trust."],
  ["08", "Content Systems", "Create a practical workflow that supports consistent publishing."],
  ["09", "Monetization Foundations", "Explore advertising, affiliate marketing and your own digital products."],
  ["10", "The 90-Day Execution Roadmap", "Bring the strategy together with repurposing, batching and account protection."]
];

const learningBenefits = [
  { number: "01", category: "YOUR FACELESS BRAND", title: "Build a brand without putting yourself in front of the camera.", description: "Develop a recognisable creator identity while keeping your personal life private.", outcomes: ["Choose a niche and understand your audience.", "Develop your visual identity and content style.", "Create a repeatable content workflow."] },
  { number: "02", category: "YOUTUBE CONTENT", title: "Know what to create and how to make people watch.", description: "Understand research, planning and presentation for a more organised YouTube channel.", outcomes: ["Research niches, competitors and video ideas.", "Create stronger titles, thumbnails and hooks.", "Understand Shorts, long-form videos and analytics."] },
  { number: "03", category: "VIDEO PRODUCTION", title: "Turn simple ideas into engaging videos.", description: "Learn the production process behind faceless videos, from scripts to narration and visuals.", outcomes: ["Write original scripts and engaging openings.", "Understand AI voiceovers and natural narration.", "Select suitable visuals while considering copyright and licensing."] },
  { number: "04", category: "YOUTUBE GROWTH", title: "Understand how to improve your channel.", description: "Evaluate content performance and explore YouTube growth and monetisation approaches.", outcomes: ["Understand audience retention and click-through rates.", "Review video performance and identify improvements.", "Explore advertising and monetisation opportunities."] },
  { number: "05", category: "INSTAGRAM GROWTH", title: "Create an Instagram profile people want to follow.", description: "Build a consistent faceless presence through useful and well-presented content.", outcomes: ["Organise your profile and presentation.", "Create educational carousels and Reels.", "Plan captions and a publishing schedule."] },
  { number: "06", category: "AUDIENCE AND SALES", title: "Turn audience interest into meaningful conversations.", description: "Understand how engagement, direct messages and helpful resources introduce your offers.", outcomes: ["Create relevant comment and DM prompts.", "Use Stories to introduce digital products.", "Build trust through useful information."] },
  { number: "07", category: "FACEBOOK GROWTH", title: "Build a Facebook presence with original content.", description: "Learn to organise a Page, publish useful material and understand growth opportunities.", outcomes: ["Set up a professional Facebook Page.", "Create shareable posts and engaging content.", "Understand originality and monetisation eligibility."] },
  { number: "08", category: "MULTI-PLATFORM INCOME", title: "Build a content system that creates more opportunities.", description: "Bring your learning together through repurposing, productivity systems and income options.", outcomes: ["Adapt ideas across three social platforms.", "Use batch production and weekly planning.", "Explore affiliate marketing, partnerships and digital products.", "Follow a practical 90-day execution roadmap."] }
];
const faqs = [
  ["What will I receive after purchasing?", "You will receive digital access to the Behind the Screen: The Faceless Creator Playbook PDF. The download flow will be activated after the payment gateway is connected."],
  ["Do I need to show my face?", "No. The book focuses on building a recognizable creator brand through content, storytelling, visuals and a consistent workflow without making your face the centre of the brand."],
  ["Is this suitable for beginners?", "The material is structured as a practical learning path, beginning with creator foundations and moving through platform strategies and execution systems."],
  ["Will this guarantee followers or income?", "No. The book presents growth targets and strategies, not guaranteed results. Outcomes depend on your content, consistency, audience, platform rules and many other factors."],
  ["How will payment work?", "Online payment and automated delivery will be enabled after Razorpay is approved and securely integrated. Until then, this page is a local preview and does not accept payments."]
];

export default function BehindTheScreenPage() {
  return (
    <main className="ebook-site">
      <div className="announcement">SPECIAL OFFER <del>₹599</del> <span>NOW ONLY ₹199</span> — GET YOUR PLAYBOOK TODAY</div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Digitoot home">
          <Image src="/brand/digitoot-logo.webp" alt="Digitoot" width={176} height={176} priority />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#inside">Inside the book</a>
          <a href="#who-its-for">Who it’s for</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="header-cta" href="#buy">Get the playbook <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><span /> THE FACELESS CREATOR PLAYBOOK</div>
          <h1>Build your creator brand.<br /><em>Keep your privacy.</em></h1>
          <p className="hero-lede">A 180-page practical guide to building a faceless content presence across YouTube, Instagram and Facebook — from your first idea to a repeatable 90-day action plan.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#buy">Get instant access <span>→</span></a>
            <a className="text-link" href="#inside">Explore the book <span>↓</span></a>
          </div>
          <OfferCountdown />
          <div className="hero-proof">
            <div><strong>180</strong><span>pages of guidance</span></div>
            <i />
            <div><strong>10</strong><span>structured chapters</span></div>
            <i />
            <div><strong>3</strong><span>major social platforms</span></div>
          </div>
          <p className="small-note">Digital PDF · Read at your own pace · Beginner-friendly structure</p>
        </div>
        <div className="hero-art">
          <div className="cover-backdrop" />
          <a className="cover-frame cover-frame-link" href="#buy" aria-label="Go to purchase Behind the Screen Playbook">
  <Image src="/products/behind-the-screen-cover.png" alt="Behind the Screen: The Faceless Creator Playbook ebook cover" width={900} height={900} priority />
</a>
          <div className="floating-tag tag-top">
  <span className="tag-accent" aria-hidden="true"></span>
  <span className="tag-copy">YOUR CREATOR JOURNEY, REIMAGINED</span>
</div>
          <div className="floating-tag tag-bottom"><b>10</b><span>CHAPTER<br />BLUEPRINT</span></div>
        </div>
      </section>

      <section className="trust-strip problem-section">
  <div className="problem-wrap">
    <div className="problem-heading">
      <span className="problem-kicker">THE FACELESS CREATOR CHALLENGE</span>
      <h2>You want to create content.<br /><em>But what's stopping you?</em></h2>
      <p>Starting a faceless channel sounds simple — until you face the real challenges.</p>
    </div>

    <div className="problem-grid">
      <a href="#buy" className="problem-card problem-card-link" aria-label="Go to purchase section">
        <span className="problem-number">01</span>
        <h3>No camera confidence</h3>
        <p>You have ideas to share, but you don't feel comfortable showing your face.</p>
      </a>

      <a href="#buy" className="problem-card problem-card-link" aria-label="Go to purchase section">
        <span className="problem-number">02</span>
        <h3>Don't know what to create</h3>
        <p>You struggle to find content ideas, choose a niche and plan your next video.</p>
      </a>

      <a href="#buy" className="problem-card problem-card-link" aria-label="Go to purchase section">
        <span className="problem-number">03</span>
        <h3>Creating videos feels difficult</h3>
        <p>Scripts, voiceovers, visuals and editing make the process feel overwhelming.</p>
      </a>

      <a href="#buy" className="problem-card problem-card-link" aria-label="Go to purchase section">
        <span className="problem-number">04</span>
        <h3>Not sure how to grow</h3>
        <p>You publish content, but don't know how to improve it or build an audience.</p>
      </a>
    </div>

    <div className="problem-solution">
      <span className="problem-solution-kicker">HERE'S WHERE YOUR PLAYBOOK COMES IN</span>
      <h3>Meet <em>Behind the Screen.</em></h3>
<p className="playbook-author">Written &amp; Created by <strong>Ashutosh Gupta</strong></p>
      <p>A practical 180-page guide to help you understand faceless branding, content creation, platform growth and a repeatable 90-day workflow.</p>
      <a href="#buy" className="problem-solution-link">EXPLORE THE PLAYBOOK <span>→</span></a>
    </div>
  </div>
</section>

      <section className="intro section-wrap">
        <div className="section-kicker">A DIFFERENT WAY TO CREATE</div>
        <div className="intro-grid">
          <h2>Your ideas deserve<br />the spotlight. <em>Not your face.</em></h2>
          <div><p>Not everyone wants to become an internet personality. This playbook is for people who want to share useful ideas, build a recognizable online presence and explore the creator economy while keeping their personal identity private.</p><p>Learn how to shape a faceless brand through storytelling, typography, visuals, narration and a consistent publishing process.</p></div>
        </div>
        <div className="intro-learning-highlight">
          <div className="intro-learning-number">
            <strong>180</strong>
            <span>PAGE E-BOOK</span>
          </div>
          <div className="intro-learning-copy">
            <span className="intro-learning-kicker">YOUR PRACTICAL CREATOR LEARNING GUIDE</span>
            <h3>Build the skills to create content with confidence.</h3>
            <p>Learn to discover content ideas, write engaging scripts, produce faceless videos, develop your creator brand and build a consistent publishing workflow across three major platforms.</p>
            <div className="intro-learning-meta">
              <span>10 Structured Chapters</span>
              <span>3 Major Platforms</span>
              <span>90-Day Action Plan</span>
            </div>
          </div>
        </div>
      </section>

      <section className="inside-section learning-showcase" id="inside">
  <div className="section-wrap">
    <div className="section-kicker">INSIDE YOUR 180-PAGE PLAYBOOK</div>
    <div className="learning-heading">
      <div><h2>Everything you need to learn.<br /><em>One practical playbook.</em></h2></div>
      <div className="learning-intro-copy">
  <p>Starting your creator journey can feel overwhelming. Choosing a niche, planning content and deciding what to publish next isn't always easy.</p>
  <p>This 180-page playbook guides you through building a faceless creator brand. Learn to research ideas, write engaging scripts and create videos with voiceovers and visuals for YouTube, Instagram and Facebook.</p>
  <p>You'll also explore audience growth, content planning and performance improvement, along with a practical 90-day action plan.</p>
</div>
    </div>
    <div className="learning-summary">
      <div><strong>180</strong><span>Pages of guidance</span></div>
      <div><strong>10</strong><span>Structured chapters</span></div>
      <div><strong>3</strong><span>Major platforms</span></div>
    </div>
    <div className="learning-grid">
      {learningBenefits.map((item) => (
        <a href="#buy" className="learning-card learning-card-link" key={item.number} aria-label="Go to purchase section">
          <div className="learning-card-top"><span className="learning-number">{item.number}</span><span className="learning-category">{item.category}</span></div>
          <h3>{item.title}</h3>
          <p className="learning-description">{item.description}</p>
          <div className="learning-divider" />
          <p className="learning-label">WHAT YOU WILL LEARN</p>
          <ul>{item.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>
          {item.number === "08" && (
            <div className="learning-featured-badge">
              FEATURED PLAYBOOK <span>·</span> BEHIND THE SCREEN
            </div>
          )}
        </a>
      ))}
    </div>
    <a href="#buy" className="learning-closing learning-closing-link" aria-label="Get the Behind the Screen Master Playbook">
      <div><span className="learning-category">PUT YOUR LEARNING INTO ACTION</span><h3>A practical 90-day creator roadmap.</h3><p>Bring together content planning, repurposing, batch production, income opportunities, account protection and consistent execution.</p><span className="learning-closing-cta">GET THE MASTER PLAYBOOK <span aria-hidden="true">→</span></span></div>
      <div className="learning-closing-mark">90<span>DAYS</span></div>
    </a>
    <p className="inside-footnote">Growth targets discussed in the book are learning goals, not guaranteed follower counts, income or monetisation approval.</p>
  </div>
</section>

      <section className="platform-section creator-platform-section">
  <div className="platform-inner">
    <div className="section-kicker">THE CHALLENGES BEHIND CONTENT CREATION</div>
    <h2>Creating content is one thing.<br /><em>Growing it is another.</em></h2>
    <p className="platform-lede">
      You have ideas. But turning them into consistent content, attracting the right audience and building a recognisable brand without showing your face can be challenging. This playbook helps you understand the process, step by step.
    </p>

    <div className="platform-grid">

      <a href="#buy" className="platform-card platform-card-link" aria-label="Explore the playbook and purchase">
        <div className="platform-brand youtube-brand" aria-label="YouTube">
          <svg viewBox="0 0 48 34" role="img" aria-hidden="true">
            <path fill="currentColor" d="M46.9 5.3a6 6 0 0 0-4.2-4.2C39 .1 24 .1 24 .1S9 .1 5.3 1.1a6 6 0 0 0-4.2 4.2C0 9 .0 17 .0 17s0 8 1.1 11.7a6 6 0 0 0 4.2 4.2C9 34 24 34 24 34s15 0 18.7-1.1a6 6 0 0 0 4.2-4.2C48 25 48 17 48 17s0-8-1.1-11.7Z"/>
            <path fill="#fff" d="m19 24.5 13-7.5-13-7.5v15Z"/>
          </svg>
        </div>
        <span className="platform-problem-label">THE CHALLENGE</span>
        <h3>YouTube</h3>
        <p className="platform-problem">
          Your ideas are ready. But do you know how to turn them into videos people want to watch? Choosing a niche, finding video ideas, writing scripts, creating thumbnails and understanding audience retention can feel confusing when you are starting out.
        </p>
        <div className="platform-card-divider"></div>
        <span className="platform-solution-label">WHAT THE BOOK COVERS</span>
        <p className="platform-solution">
          Learn niche research, competitor analysis, video planning, hooks, titles, thumbnails, scripting, Shorts and YouTube analytics.
        </p>
      </a>

      <a href="#buy" className="platform-card platform-card-link" aria-label="Explore the playbook and purchase">
        <div className="platform-brand instagram-brand" aria-label="Instagram">
          <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
            <rect x="4" y="4" width="40" height="40" rx="12" fill="none" stroke="currentColor" strokeWidth="4"/>
            <circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" strokeWidth="4"/>
            <circle cx="36" cy="12" r="2.7" fill="currentColor"/>
          </svg>
        </div>
        <span className="platform-problem-label">THE CHALLENGE</span>
        <h3>Instagram</h3>
        <p className="platform-problem">
          Posting regularly but struggling to build an audience without showing your face? Learn how to plan Reels, create useful posts and build a consistent visual identity.
        </p>
        <div className="platform-card-divider"></div>
        <span className="platform-solution-label">WHAT THE BOOK COVERS</span>
        <p className="platform-solution">
          Learn faceless branding, Reels, educational carousels, captions, content planning and audience engagement.
        </p>
      </a>

      <a href="#buy" className="platform-card platform-card-link" aria-label="Explore the playbook and purchase">
        <div className="platform-brand facebook-brand" aria-label="Facebook">
          <svg viewBox="0 0 48 48" role="img" aria-hidden="true">
            <path fill="currentColor" d="M27.5 44V26.2h6l.9-7h-6.9v-4.5c0-2 .6-3.4 3.5-3.4h3.7V5a48 48 0 0 0-5.4-.3c-5.4 0-9.1 3.3-9.1 9.4v5.1h-6.1v7h6.1V44h7.3Z"/>
          </svg>
        </div>
        <span className="platform-problem-label">THE CHALLENGE</span>
        <h3>Facebook</h3>
        <p className="platform-problem">
          Want to build a Facebook presence but do not know what content to create? Starting a Page is easy. Creating original content, building engagement and understanding growth opportunities takes a plan.
        </p>
        <div className="platform-card-divider"></div>
        <span className="platform-solution-label">WHAT THE BOOK COVERS</span>
        <p className="platform-solution">
          Learn Page foundations, shareable content formats, audience engagement, originality and monetisation basics.
        </p>
      </a>

    </div>

    <div className="platform-final-cta">
      <div>
        <span className="section-kicker">YOUR NEXT STEP</span>
        <h3>You do not need to show your face to start creating.</h3>
        <p>Get a practical 180-page guide to faceless branding, video creation and content planning across YouTube, Instagram and Facebook.</p>
      </div>
      <a href="#buy">EXPLORE THE 180-PAGE PLAYBOOK <span>→</span></a>
    </div>

    <small className="platform-disclaimer">
      The book provides learning material and practical strategies. Audience growth and monetisation are not guaranteed.
    </small>
  </div>
</section>

      <section className="audience-section" id="who-its-for">
        <div className="section-wrap audience-grid">
          <div><div className="section-kicker">IS THIS FOR YOU?</div><h2>Made for creators who want to start <em>without the spotlight.</em></h2></div>
          <div className="audience-list">
            {["Beginners exploring content creation","Camera-shy creators who value privacy","Students and professionals building a side project","Creators who want a more organised workflow","People interested in YouTube, Instagram and Facebook content"].map(item => <div key={item}><span>✓</span>{item}</div>)}
          </div>
        </div>
      </section>

      <section className="buy-section" id="buy">
        <div className="buy-card">
          <div className="buy-cover"><Image src="/products/behind-the-screen-cover.png" alt="Behind the Screen ebook cover" width={900} height={900} /></div>
          <div className="buy-details">
            <div className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</div>
            <h2>Behind the Screen</h2>
            <p className="buy-subtitle">The Faceless Creator Playbook</p>
            <div className="buy-meta"><span>PDF E-BOOK</span><span>180 PAGES</span><span>10 CHAPTERS</span></div>
            <p className="buy-description">A structured guide to developing a faceless creator brand, planning content across three platforms and building a repeatable publishing workflow.</p>
            <div className="price-row"><del>₹599</del><strong>{PRICE}</strong><span>One-time purchase · Digital product</span></div>
            <div className="purchase-countdown"><OfferCountdown /></div>
            <a className="button button-primary buy-button" href="/checkout">Continue to checkout <span aria-hidden="true">→</span></a>
            <p className="secure-note">Secure online checkout and automated PDF delivery will be enabled after Razorpay integration.</p>
          </div>
        </div>
      </section>

      <section className="faq-section section-wrap" id="faq">
        <div className="section-kicker">GOOD TO KNOW</div><h2>Questions, <em>answered.</em></h2>
        <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
      </section>

      <footer className="site-footer">
  <div className="footer-main">

    <div className="footer-brand">
      <a className="footer-logo-box" href="https://digitoot.com" aria-label="Digitoot official website">
        <Image
          src="/brand/digitoot-footer-logo.png"
          alt="Digitoot official logo"
          width={180}
          height={180}
        />
      </a>

      <div className="footer-brand-copy">
        <p className="footer-tagline">Digital knowledge. Delivered simply.</p>
        <a className="footer-domain" href="https://digitoot.com">
          digitoot.com
        </a>
        <p className="footer-author-credit">
          Written &amp; Created by <strong>Ashutosh Gupta</strong>
        </p>
      </div>
    </div>

    <div className="footer-right">
      <span>© {new Date().getFullYear()} Digitoot. All rights reserved.</span>
      <span>Digital products · E-books · Learning resources</span>
    </div>

  </div>

  <div className="footer-bottom">
    <div className="footer-policy-links">
      <a href="/terms">Terms &amp; Conditions</a>
      <a href="/privacy">Privacy Policy</a>
      <a href="/refund-policy">Refund Policy</a>
      <a href="mailto:support@digitoot.com">Support: support@digitoot.com</a>
    </div>

    <span className="footer-bottom-note">
      Secure digital shopping · Customer information handled responsibly
    </span>
  </div>
</footer>
    </main>
  );
}

