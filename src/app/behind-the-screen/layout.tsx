import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Behind the Screen | Digitoot",
  description:
    "Discover the world behind faceless creators. Explore the strategies, systems and insights behind building a digital creator presence.",
  openGraph: {
    type: "website",
    title: "Behind the Screen | Digitoot",
    description:
      "Go behind the scenes of faceless creators. Discover the strategies, systems and ideas behind digital content creation.",
    url: "https://digitoot.com/behind-the-screen",
    siteName: "Digitoot",
    images: [{ url: "/behind-the-screen/opengraph-image", width: 1200, height: 630, alt: "Behind the Screen digital book cover" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Behind the Screen | Digitoot",
    description:
      "Discover the strategies and systems behind faceless creators.",
    images: ["/behind-the-screen/opengraph-image"],
  },
};

export default function BehindTheScreenLayout({ children }: { children: React.ReactNode }) {
  return children;
}
