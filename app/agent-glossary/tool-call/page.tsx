import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { glossary } from "@/data/glossary";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const entry = glossary.find((item) => item.slug === "tool-call")!;
const TITLE = entry.term;
const SOCIAL_TITLE = `Agent Glossary - ${entry.term}`;
const DESCRIPTION = entry.definition;
const canonical = entry.href;
const thumbnailUrl = `${canonical}/thumbnail-og.png`;
const thumbnailAlt = `${entry.term}, from the Agent Glossary`;
const imageUrl = "/agent-glossary/tool-call/tool-call.png";
const imageAlt =
  "Diagram of a tool call: the client sends an inference request to the LLM, and the LLM returns a tool call directive to the client.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "tool call",
    "function call",
    "tool definitions",
    "tool call output",
    "function call output",
    "agent autonomy",
    "AI agents",
    "LLM",
    "agent glossary",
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
    title: SOCIAL_TITLE,
    description: DESCRIPTION,
    url: canonical,
    siteName: site.name,
    locale: "en_US",
    type: "article",
    images: [
      {
        url: thumbnailUrl,
        width: 2400,
        height: 1260,
        alt: thumbnailAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SOCIAL_TITLE,
    description: DESCRIPTION,
    creator: site.twitter,
    images: [
      {
        url: thumbnailUrl,
        alt: thumbnailAlt,
      },
    ],
  },
};

export default function ToolCallPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTerm",
          name: TITLE,
          description: DESCRIPTION,
          url: `${site.url}${canonical}`,
          image: `${site.url}${imageUrl}`,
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
            A tool call or function call is a directive issued by a large
            language model to execute a function with specific arguments, to
            obtain information or perform an action.
          </p>

          <figure className="my-10">
            <Image
              src={imageUrl}
              alt={imageAlt}
              width={1680}
              height={532}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mb-6">
            The developer tells the model which functions it can request by
            providing tool definitions. Each definition describes the
            function&apos;s name, purpose, and parameters, including what each
            parameter means.
          </p>

          <p className="mb-6">
            The model returns the function name, concrete arguments, and a call
            ID identifying the call.
          </p>

          <p className="mb-6">
            The client executes the tool locally or remotely. In the next
            inference request, the developer provides the tool call output item
            alongside the matching call ID, so the model can connect the result
            to the original call and continue reasoning, request more tools, or
            provide a final answer.
          </p>

          <p className="mb-6">
            The model may request multiple function calls in one response or
            across successive requests to complete a task.
          </p>

          <p>
            Tool calls are a key step toward{" "}
            <strong className="font-medium text-ink">agent autonomy</strong>,
            allowing agents to request actions such as using a computer,
            browsing the internet, or executing other available functions as
            needed to complete a task.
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
