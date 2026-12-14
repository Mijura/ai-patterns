import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { glossary } from "@/data/glossary";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const entry = glossary.find((item) => item.slug === "assistant-message")!;
const TITLE = entry.term;
const DESCRIPTION = entry.definition;
const canonical = entry.href;

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "assistant message",
    "model answer",
    "context item",
    "tool call",
    "conversation context",
    "LLM",
    "AI agents",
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
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: site.twitter,
  },
};

export default function AssistantMessagePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTerm",
          name: TITLE,
          description: DESCRIPTION,
          url: `${site.url}${canonical}`,
          inDefinedTermSet: `${site.url}/agent-glossary`,
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: "Agent Glossary", href: "/agent-glossary" },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <p className="mb-6">
            An assistant message or{" "}
            <strong className="font-medium text-ink">model answer</strong> is a
            context item containing the model&apos;s final response to the
            user. It may provide a result, explain something, or ask for
            clarification.
          </p>

          <p className="mb-6">
            The model can produce an answer directly or after requesting tool
            calls and processing their results. Depending on the model, the
            answer may contain text, images, audio, or other supported content.
          </p>

          <p>
            The answer becomes part of the conversation context and can be
            included in future requests so the model knows what it previously
            communicated.
          </p>
        </div>

        <p className="mt-16">
          <Link
            href="/agent-glossary"
            className="text-[15px] text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
          >
            Back to the glossary
          </Link>
        </p>

        <FavoriteQuote />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
