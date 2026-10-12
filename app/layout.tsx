import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://miodragvilotijevic.com"),
  title: {
    default: "Miodrag Vilotijević",
    template: "%s · Miodrag Vilotijević",
  },
  description:
    "Building a protocol and network for AI agents. Books and writing on high tech and software development.",
  openGraph: {
    title: "Miodrag Vilotijević",
    description:
      "Building a protocol and network for AI agents. Books and writing on high tech and software development.",
    url: "https://miodragvilotijevic.com",
    siteName: "Miodrag Vilotijević",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${newsreader.variable}`}>
      <body className="min-h-dvh antialiased">{children}</body>
    </html>
  );
}
