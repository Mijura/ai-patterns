import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { GlossaryList } from "@/components/glossary-list";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { defaultOgImage, site } from "@/lib/site";

const TITLE = "Agent Glossary";
const DESCRIPTION =
  "A growing collection of concise explanations for the concepts behind AI agents.";
const canonical = "/agent-glossary";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "AI agents",
    "agent glossary",
    "LLM context",
    "AI system patterns",
    "Miodrag Vilotijević",
  ],
  authors: [{ name: site.author.name, url: site.author.url }],
  creator: site.author.name,
  alternates: {
    canonical,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonical,
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: site.twitter,
    images: [defaultOgImage],
  },
};

export default function GlossaryPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTermSet",
          name: TITLE,
          description: DESCRIPTION,
          url: `${site.url}${canonical}`,
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: "Agent Glossary", href: "/agent-glossary" },
          ]}
        />
        <h1 className="text-4xl leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <p className="mt-6 text-[13px] text-muted italic">{DESCRIPTION}</p>
        <GlossaryList />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
