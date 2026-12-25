import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The AI Playbook for Students | Digitoot",
  description:
    "Study smarter with AI. Discover practical prompts, research techniques, study workflows and step-by-step guidance. No cheating. Real learning.",
  openGraph: {
    type: "website",
    title: "The AI Playbook for Students | Digitoot",
    description:
      "Study smarter with AI. Explore practical prompts, research techniques and step-by-step learning workflows. No cheating. Real learning.",
    url: "https://digitoot.com/ai-playbook-for-students",
    siteName: "Digitoot",
    images: [{ url: "/ai-playbook-for-students/opengraph-image", width: 1200, height: 630, alt: "The AI Playbook for Students book cover" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The AI Playbook for Students | Digitoot",
    description:
      "Study smarter with AI. No cheating. Real learning. Step-by-step prompts and practical study workflows.",
    images: ["/ai-playbook-for-students/opengraph-image"],
  },
};

export default function AiPlaybookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
