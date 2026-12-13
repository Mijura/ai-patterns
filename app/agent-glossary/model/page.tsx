import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { glossary } from "@/data/glossary";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const entry = glossary.find((item) => item.slug === "model")!;
const TITLE = entry.term;
const DESCRIPTION = entry.definition;
const canonical = entry.href;

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "model",
    "transformer",
    "tool calling",
    "reasoning",
    "reasoning effort",
    "streaming",
    "structured output",
    "input tokens",
    "output tokens",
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

export default function ModelPage() {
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
            A <strong className="font-medium text-ink">model</strong> is a
            trained AI system that generates content from the context it
            receives. In agent systems, it consumes{" "}
            <strong className="font-medium text-ink">context items</strong>,
            such as instructions, user messages, and tool outputs, and produces
            new items, such as model answers and tool calls.
          </p>

          <p className="mb-6">
            Most modern language models use the{" "}
            <strong className="font-medium text-ink">
              Transformer architecture
            </strong>
            . Their capabilities determine which context items they can consume
            and produce, and how those items are delivered:
          </p>

          <ul className="mb-6 list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-ink">Tool calling</strong>{" "}
              enables the model to produce tool call items containing a
              function name and arguments.
            </li>
            <li>
              <strong className="font-medium text-ink">Reasoning</strong>{" "}
              enables the model to work through a problem before producing an
              answer or tool call. Providers may expose reasoning items or
              summaries. Some models offer{" "}
              <strong className="font-medium text-ink">reasoning effort</strong>{" "}
              settings to control how much computation they spend reasoning.
            </li>
            <li>
              <strong className="font-medium text-ink">Streaming</strong>{" "}
              delivers generated context items incrementally, before the entire
              response is complete.
            </li>
            <li>
              <strong className="font-medium text-ink">Structured output</strong>{" "}
              constrains the content of a model answer to a defined schema,
              such as a JSON structure.
            </li>
          </ul>

          <p>
            Model usage distinguishes{" "}
            <strong className="font-medium text-ink">input tokens</strong>,
            representing the context processed, from{" "}
            <strong className="font-medium text-ink">output tokens</strong>,
            representing the content generated, including reasoning tokens where
            applicable. Provider API pricing is mainly based on the number of
            input and output tokens used, usually with separate rates for each.
          </p>
        </div>

        <FavoriteQuote />

        <p className="mt-10">
          <Link
            href="/agent-glossary"
            className="text-[15px] text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
          >
            Back to the glossary
          </Link>
        </p>
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
