import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { posts } from "@/data/posts";
import { site } from "@/lib/site";

const post = posts.find((item) => item.slug === "we-all-look-the-same")!;
const TITLE = post.title;
const DESCRIPTION = post.description;
const canonical = post.href;
const imageUrl = post.image;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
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
    publishedTime: post.publishedAt,
    authors: [site.name],
    images: [
      {
        url: imageUrl,
        width: 1200,
        height: 630,
        alt: post.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: site.twitter,
    images: [
      {
        url: imageUrl,
        alt: post.imageAlt,
      },
    ],
  },
};

export default function WeAllLookTheSame() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-6 py-8 sm:px-8 lg:py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: TITLE,
          description: DESCRIPTION,
          image: `${site.url}${imageUrl}`,
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          author: {
            "@type": "Person",
            name: site.name,
            url: site.url,
          },
          publisher: {
            "@type": "Person",
            name: site.name,
            url: site.url,
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${site.url}${canonical}`,
          },
        }}
      />
      <SiteHeader />

      <article className="mt-16 sm:mt-20">
        <h1 className="text-4xl leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>

        <div className="mt-10 text-[17px] leading-relaxed text-ink/80">
          <p className="mb-6">
            Vibe coding promises that anyone can turn an idea into software. In
            practice, it is also producing an endless stream of nearly identical
            products.
          </p>

          <p className="mb-6">
            The same interfaces. The same architecture. The same terminology.
            The same shallow abstractions wrapped around the same APIs.
          </p>

          <p className="mb-6">
            This is not surprising. LLMs are statistical systems trained to
            generate probable solutions. Give them similar ideas and similar
            prompts, and they will naturally converge on similar implementations.
            Vibe coding accelerates production, but it also accelerates sameness.
          </p>

          <h2 className="mt-16 mb-6 text-2xl tracking-tight text-ink">
            The distance from the domain
          </h2>

          <p className="mb-6">
            The deeper problem is not the generated code. It is the distance it
            creates between developers and their domains.
          </p>

          <p className="mb-6">
            Building software in a complex domain is like building a car:
            thousands of decisions are hidden under the hood. In Mozaik, agent
            loops move through multiple states and transitions. Visitors observe
            them. Events connect participants. Situations determine how agents
            react. Interceptions alter execution. Shared state coordinates
            concurrency. Models, context structures, specifications, and memory
            add further dimensions.
          </p>

          <h2 className="mt-16 mb-6 text-2xl tracking-tight text-ink">
            These details are the product
          </h2>

          <p className="mb-6">
            These details are not implementation noise. They are the product.
          </p>

          <p className="mb-6">
            Use vibe coding without reading the code, and you do not get a
            solution. You get a simulation of one.
          </p>

          <p className="mb-6">
            Try to vibe-code a complex game with a ton of detail. You will not
            get the game. You will get a mimic of it &mdash; something that
            looks like the idea from a distance, but has none of the systems
            that would make those details real.
          </p>

          <p className="mb-6">
            When developers stop engaging with them, they stop discovering. They
            accept the abstractions, terminology, and boundaries suggested by
            the model. The application may function, but it rarely contains a
            genuinely original way of understanding the problem.
          </p>

          <p className="mb-6">
            The best ideas do not appear at the level of prompts and feature
            lists. They emerge while studying edge cases, questioning existing
            abstractions, resolving contradictions, and developing a precise
            language for the domain.
          </p>

          <h2 className="mt-16 mb-6 text-2xl tracking-tight text-ink">
            That requires reading the code
          </h2>

          <p className="mb-6">That requires reading the code.</p>

          <p className="mb-6">
            AI is extremely valuable for research, learning, navigating
            unfamiliar systems, sketching implementations, and developing
            supporting domains. But outsourcing the core domain from beginning
            to end is not acceleration. It is surrendering the main source of
            differentiation.
          </p>

          <p className="mb-6">
            Vibe coding is appropriate for simple domains and valuable as an
            entry point into engineering. But in complex domains, it creates a
            dangerous illusion: the feeling of rapid progress without the
            understanding required to build anything defensible.
          </p>

          <p className="mb-6">Anyone can now ship an application.</p>

          <p className="mb-6">
            Very few are developing a new model of the domain, creating original
            concepts, or building technology that competitors cannot reproduce
            with the same prompts.
          </p>

          <p className="mb-6">
            Vibe coding makes software easier to create. It does not make the
            result different.
          </p>

          <p className="mb-6">
            To build something original, developers still need to go under the
            hood.
          </p>
        </div>
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </div>
  );
}
