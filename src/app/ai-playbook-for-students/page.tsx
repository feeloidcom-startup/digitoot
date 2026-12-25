import type { Metadata } from "next";
import Image from "next/image";
import OfferCountdown from "./OfferCountdown";
import "./landing.css";

export const metadata: Metadata = {
  title: "The AI Playbook for Students | Digitoot",
  description:
    "A practical student guide to using AI for clearer understanding, smarter revision, problem-solving and focused study — without cheating.",
  alternates: { canonical: "https://digitoot.com/ai-playbook-for-students" },
};

const chapters = [
  ["01", "Coaching + School Overload", "Bring school assignments, coaching DPPs, tests and revision into one realistic study plan."],
  ["02", "Heavy Textbooks & Reference Books", "Decode NCERT, filter extra resources, extract useful points and make focused study notes."],
  ["03", "Understand in Your Language", "Use Hinglish and familiar explanations to understand concepts, then express them in examination language."],
  ["04", "Problem-Solving with AI", "Work through hints, given data, units, derivations and formula practice instead of blindly copying answers."],
  ["05", "Lecture Backlog & Catch-Up", "Triage pending lectures, decide what needs attention first and build a realistic recovery sprint."],
  ["06", "Memory & Active Recall", "Create memory aids, confusion-pair tables, flashcards and quick pre-test revision routines."],
  ["07", "Better Examination Answers", "Structure answers, use headings and diagrams, self-check against rubrics and manage paper time."],
  ["08", "Mock Test Analysis", "Identify concept gaps, silly errors, time traps and weak topics from your mock-test performance."],
  ["09", "Stay Calm and Perform with a Clear Mind", "Use practical prompts and routines for comparison pressure, pre-exam nerves and post-test recovery."],
  ["10", "Build a Focus-Friendly Study Routine", "Handle shared-room noise, phone distractions, household duties and low-energy study days."],
] as const;

const faqs = [
  ["What will I receive?", "A digital PDF copy of The AI Playbook for Students. The book contains 10 chapters and practical, copy-ready prompts."],
  ["Is this a guide to cheating?", "No. The book is framed around real learning, understanding concepts, practice, revision and using AI as a study assistant — not submitting AI work as your own."],
  ["Do I need to be good at AI already?", "No. The prompts are written with fill-in sections so you can add your class, subject, chapter and study situation."],
  ["Will AI always give correct answers?", "No. AI can make mistakes. The book repeatedly encourages checking explanations, calculations and suggestions against your textbook, syllabus, teachers and official exam instructions."],
  ["How will I receive the PDF after payment?", "Secure automatic delivery will be enabled after the Razorpay payment page and verified payment-delivery flow are connected."],
  ["Is ₹59 a subscription?", "No. The listed price is a one-time payment, not a recurring subscription."],
] as const;

export default function AiPlaybookForStudentsPage() {
  return (
    <main className="ai-book-site" id="top">
      <div className="ai-announcement"><span className="ai-offer-label">SPECIAL OFFER</span><del>₹699</del><strong className="ai-offer-price">NOW ONLY ₹59</strong><span className="ai-offer-tail">— GET YOUR PLAYBOOK TODAY</span></div>

      <header className="ai-header">
        <a className="ai-brand" href="/" aria-label="Digitoot home">
          <Image src="/brand/digitoot-logo.webp" alt="Digitoot" width={150} height={150} priority />
        </a>
        <nav className="ai-nav" aria-label="Main navigation">
          <a href="/ai-playbook-for-students/checkout">Inside the book</a>
          <a href="/ai-playbook-for-students/checkout">Who it's for</a>
          <a href="/ai-playbook-for-students/checkout">FAQs</a>
        </nav>
        <a className="ai-header-cta" href="/ai-playbook-for-students/checkout">Explore the book <span>↗</span></a>
      </header>

      <section className="ai-hero">
        <div className="ai-hero-copy">
          <div className="ai-eyebrow"><span /> THE AI PLAYBOOK FOR STUDENTS</div>
          <h1>Study smarter with AI.<br /><em>Learn it for real.</em></h1>
          <p className="ai-hero-lede">A practical 10-chapter guide to help students understand difficult topics, manage school and coaching, solve problems, revise effectively and study with more focus.</p>
          <div className="ai-hero-actions">
            <a className="ai-button ai-button-primary" href="/ai-playbook-for-students/checkout">Get the student playbook <span>→</span></a>
            <a className="ai-text-link" href="/ai-playbook-for-students/checkout">See what's inside <span>↓</span></a>
          </div>
          <OfferCountdown />
          <div className="ai-proof-row">
            <div><strong>280</strong><span>PDF pages</span></div>
            <i />
            <div><strong>10</strong><span>chapters</span></div>
            <i />
            <div><strong>₹59</strong><span>one-time price</span></div>
          </div>
          <p className="ai-small-note">Digital PDF <b>·</b> Practical prompts <b>·</b> Learn without cheating</p>
        </div>
        <a className="ai-hero-art ai-product-explore-link" href="/ai-playbook-for-students/checkout" aria-label="Explore and buy The AI Playbook for Students">
          <div className="ai-cover-orbit" />
          <div className="ai-cover-frame">
            <Image src="/products/ai-playbook/ai-playbook-cover.png" alt="The AI Playbook for Students book cover" width={1024} height={1536} priority />
          </div>
          <div className="ai-float-tag ai-float-top"><span>✦</span> LEARN WITH PURPOSE</div>
          <div className="ai-float-tag ai-float-bottom"><strong>10</strong><span>CHAPTER<br />PLAYBOOK</span></div>
        </a>
      </section>

      <section className="ai-trust-strip">
        <span>NO CHEATING</span><b>·</b><span>REAL LEARNING</span><b>·</b><span>STEP-BY-STEP PROMPTS</span><b>·</b><span>STUDENT-FOCUSED</span>
      </section>

      <section className="ai-problem-section ai-section-wrap">
        <div className="ai-section-kicker">THE EVERYDAY STUDENT CHALLENGE</div>
        <div className="ai-section-heading">
          <h2>Too much to study.<br /><em>Not enough clarity.</em></h2>
          <p>Between classes, coaching, textbooks, tests and distractions, it can be difficult to know what to do next. AI can help — when you use it thoughtfully.</p>
        </div>
        <div className="ai-problem-grid">
          <article><span>01</span><h3>School + coaching overload</h3><p>Assignments, DPPs and tests compete for the same limited hours.</p></article>
          <article><span>02</span><h3>Heavy books and PDFs</h3><p>You read more pages, but still struggle to identify what matters and why.</p></article>
          <article><span>03</span><h3>Concepts feel confusing</h3><p>Sometimes you need a simpler explanation before you can solve a question yourself.</p></article>
          <article><span>04</span><h3>Revision keeps slipping</h3><p>Backlogs, mock-test mistakes and phone distractions make consistency harder.</p></article>
        </div>
        <div className="ai-solution-note"><span>THE PURPOSE OF THIS PLAYBOOK</span><h3>Use AI as a study assistant — <em>not a shortcut around learning.</em></h3><p>Learn how to ask better questions, check what AI tells you and turn explanations into your own understanding and practice.</p></div>
      </section>

      <section className="ai-inside-section" id="inside">
        <div className="ai-section-wrap">
          <div className="ai-section-kicker">INSIDE YOUR 280-PAGE GUIDE</div>
          <div className="ai-section-heading ai-inside-heading"><h2>10 chapters.<br /><em>One smarter study system.</em></h2><p>Each chapter focuses on a real student situation and includes practical methods, prompts and action challenges you can adapt to your own studies.</p></div>
          <div className="ai-chapter-grid">
            {chapters.map(([number, title, description]) => (
              <article className="ai-chapter-card" key={number}>
                <div className="ai-chapter-top"><span>{number}</span><small>CHAPTER {number}</small></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="ai-card-rule" />
                <span className="ai-card-foot">PRACTICAL METHODS <b>·</b> COPY-READY PROMPTS</span>
              </article>
            ))}
          </div>
          <p className="ai-content-note">Use the prompts as starting points. Replace the bracketed details with your own context and verify important information with trusted academic sources.</p>
        </div>
      </section>

      <section className="ai-method-section">
        <div className="ai-section-wrap ai-method-grid">
          <div><div className="ai-section-kicker">A BETTER WAY TO USE AI</div><h2>Ask better questions.<br /><em>Build real understanding.</em></h2><p className="ai-method-lede">The goal is not to make AI do your studying. It is to make difficult parts easier to approach — while you remain the learner.</p></div>
          <div className="ai-method-list">
            <div><b>01</b><section><h3>Explain</h3><p>Ask for a concept in simpler language, with examples that make sense to you.</p></section></div>
            <div><b>02</b><section><h3>Practise</h3><p>Work through hints, questions and step-by-step reasoning instead of copying an answer.</p></section></div>
            <div><b>03</b><section><h3>Recall</h3><p>Turn what you have learned into flashcards, short tests and revision prompts.</p></section></div>
            <div><b>04</b><section><h3>Verify</h3><p>Check AI output against your textbook, syllabus, teachers and official instructions.</p></section></div>
          </div>
        </div>
      </section>

      <section className="ai-audience-section" id="who-its-for">
        <div className="ai-section-wrap ai-audience-grid">
          <div><div className="ai-section-kicker">MADE FOR REAL STUDENT ROUTINES</div><h2>For students who want to learn with more <em>clarity and control.</em></h2><p>This playbook uses examples and workflows grounded in familiar Indian student contexts, including school study, coaching workloads, board preparation and competitive-exam practice.</p></div>
          <div className="ai-audience-list">
            <div><span>✓</span> Students balancing school and coaching</div>
            <div><span>✓</span> Learners working through NCERT and reference material</div>
            <div><span>✓</span> Students who want clearer explanations and practice</div>
            <div><span>✓</span> Learners building revision and mock-test routines</div>
            <div><span>✓</span> Students looking for practical, responsible AI use</div>
          </div>
        </div>
      </section>

      <section className="ai-buy-section" id="buy">
        <div className="ai-buy-card">
          <a className="ai-buy-cover ai-product-explore-link" href="/ai-playbook-for-students/checkout" aria-label="Continue to checkout for The AI Playbook for Students"><Image src="/products/ai-playbook/ai-playbook-cover.png" alt="The AI Playbook for Students cover" width={1024} height={1536} /></a>
          <div className="ai-buy-details">
            <span className="ai-section-kicker">YOUR NEXT STEP STARTS HERE</span>
            <h2>The AI Playbook<br />for Students</h2>
            <p className="ai-buy-subtitle">Study smarter with AI. Learn it for real.</p>
            <div className="ai-buy-meta"><span>280-PAGE PDF</span><span>10 CHAPTERS</span><span>ONE-TIME ACCESS</span></div>
            <p className="ai-buy-description">A practical guide to understanding concepts, organising study time, solving problems, revising and using AI responsibly.</p>
            <div className="ai-price-row"><del>₹699</del><strong>₹59</strong><span>One-time payment · No subscription</span></div>
            <OfferCountdown />
            <a className="ai-buy-button" href="/ai-playbook-for-students/checkout">Buy Now - Pay &#8377;59</a>
            <p className="ai-secure-note">Secure Razorpay checkout - One-time payment - Verified PDF delivery</p>
          </div>
        </div>
      </section>

      <section className="ai-faq-section ai-section-wrap" id="faq">
        <div className="ai-section-kicker">A FEW THINGS YOU MAY WANT TO KNOW</div>
        <h2>Frequently asked <em>questions.</em></h2>
        <div className="ai-faq-list">
          {faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}
        </div>
      </section>

      <footer className="ai-footer">
        <div className="ai-footer-main">
          <div className="ai-footer-brand-group">
            <a className="ai-footer-logo-box" href="https://digitoot.com" aria-label="Digitoot official website">
              <Image src="/brand/digitoot-footer-logo.png" alt="Digitoot official logo" width={180} height={180} />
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
    </main>
  );
}
