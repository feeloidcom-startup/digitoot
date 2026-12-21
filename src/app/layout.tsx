import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digitoot — Digital Products Marketplace",
  description: "Discover e-books, guides, templates and digital products at Digitoot.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
