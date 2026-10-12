import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";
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
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s · Miodrag Vilotijević",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "Miodrag Vilotijević",
    "AI agents",
    "agent protocol",
    "JigJoy",
    "Mozaik",
    "Under the Hood",
    "developer community",
    "AI hackathons",
    "startup",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    creator: site.twitter,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${newsreader.variable}`}>
      <body className="min-h-dvh antialiased">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                name: site.name,
                url: site.url,
              },
              {
                "@type": "Person",
                name: site.name,
                url: site.url,
                jobTitle: "Co-founder",
                worksFor: {
                  "@type": "Organization",
                  name: "JigJoy",
                  url: "https://jigjoy.ai",
                },
                sameAs: site.sameAs,
              },
            ],
          }}
        />
        {children}
      </body>
    </html>
  );
}
