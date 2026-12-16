import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { PatternList } from "@/components/pattern-list";
import { SiteFooter } from "@/components/site-footer";
import { patterns } from "@/data/patterns";
import { defaultOgImage, site } from "@/lib/site";

const TITLE = "A Pattern Language for AI Agents";
const DESCRIPTION = "A growing collection of design patterns for AI systems.";
const canonical = "/a-pattern-language-for-ai-agents";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "a pattern language for ai agents",
    "agentic systems",
    "AI system patterns",
    "design patterns",
    "LLM gateway",
    "behavior policy",
    "rule engine",
    "loop breakpoint",
    "loop checkpoints",
    "version control",
    "agent loop",
    "AI agents",
    "Miodrag Vilotijević",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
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

export default function PatternsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: `${site.url}${canonical}`,
          hasPart: patterns.map((entry) => ({
            "@type": "TechArticle",
            name: entry.name,
            description: entry.summary,
            url: `${site.url}${entry.href}`,
          })),
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            {
              label: "A Pattern Language for AI Agents",
              href: "/a-pattern-language-for-ai-agents",
            },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <p className="mb-6">
            Welcome to A Pattern Language for AI Agents. Each pattern
            describes a recurring problem engineers face when building agent
            harnesses, and a solution others can reuse.
          </p>
          <p>
            I&apos;d like this to grow into a community where engineers
            contribute patterns, discuss when they work, and share what
            happened when they tried them. If you notice an established
            pattern I&apos;ve missed, or you&apos;ve introduced one of your own
            to solve a problem,{" "}
            <a
              href="https://discord.gg/xuH9DwWQqx"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
            >
              let&apos;s connect
            </a>{" "}
            and add it to the catalog.
          </p>
        </div>
        <PatternList />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
