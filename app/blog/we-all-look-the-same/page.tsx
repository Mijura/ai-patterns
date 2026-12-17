import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PostAuthor } from "@/components/post-author";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { posts } from "@/data/posts";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const post = posts.find((item) => item.slug === "we-all-look-the-same")!;
const TITLE = post.title;
const DESCRIPTION = post.description;
const canonical = post.href;
const imageUrl = post.image;

function SectionHeading({
  id,
  children,
  className = "mt-14",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`${className} font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white`}
    >
      {children}
    </h2>
  );
}

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: post.author.name, url: post.author.url }],
  creator: post.author.name,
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
    authors: [post.author.name],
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
    creator: post.author.twitter,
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
    <>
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
            name: post.author.name,
            url: post.author.url,
          },
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${site.url}${canonical}`,
          },
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <p className="mt-6 text-[13px] text-muted italic">{DESCRIPTION}</p>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <p className="mt-0">
            Vibe coding promises that anyone can turn an idea into software. In
            practice, it is also producing an endless stream of nearly identical
            products.
          </p>

          <p className="mt-4">
            The same interfaces. The same architecture. The same terminology.
            The same shallow abstractions wrapped around the same APIs.
          </p>

          <p className="mt-4">
            This is not surprising. LLMs are statistical systems trained to
            generate probable solutions. Give them similar ideas and similar
            prompts, and they will naturally converge on similar implementations.
            Vibe coding accelerates production, but it also accelerates sameness.
          </p>

          <SectionHeading id="the-distance-from-the-domain">The distance from the domain</SectionHeading>

          <p className="mt-4">
            The deeper problem is not the generated code. It is the distance it
            creates between developers and their domains.
          </p>

          <p className="mt-4">
            Building software in a complex domain is like building a car:
            thousands of decisions are hidden under the hood. In Mozaik, agent
            loops move through multiple states and transitions. Visitors observe
            them. Events connect participants. Situations determine how agents
            react. Interceptions alter execution. Shared state coordinates
            concurrency. Models, context structures, specifications, and memory
            add further dimensions.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/we-all-look-the-same/thumbnail-og.png"
              alt="A grid of identical products, with one opened under a lens to show the detailed systems under the hood"
              width={1200}
              height={630}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <SectionHeading id="these-details-are-the-product">These details are the product</SectionHeading>

          <p className="mt-4">
            These details are not implementation noise. They are the product.
          </p>

          <p className="mt-4">
            Use vibe coding without reading the code, and you do not get a
            solution. You get a simulation of one.
          </p>

          <p className="mt-4">
            Try to vibe-code a complex game with a ton of detail. You will not
            get the game. You will get a mimic of it &mdash; something that
            looks like the idea from a distance, but has none of the systems
            that would make those details real.
          </p>

          <p className="mt-4">
            When developers stop engaging with them, they stop discovering. They
            accept the abstractions, terminology, and boundaries suggested by
            the model. The application may function, but it rarely contains a
            genuinely original way of understanding the problem.
          </p>

          <p className="mt-4">
            The best ideas do not appear at the level of prompts and feature
            lists. They emerge while studying edge cases, questioning existing
            abstractions, resolving contradictions, and developing a precise
            language for the domain.
          </p>

          <SectionHeading id="that-requires-reading-the-code">That requires reading the code</SectionHeading>

          <p className="mt-4">That requires reading the code.</p>

          <p className="mt-4">
            AI is extremely valuable for research, learning, navigating
            unfamiliar systems, sketching implementations, and developing
            supporting domains. But outsourcing the core domain from beginning
            to end is not acceleration. It is surrendering the main source of
            differentiation.
          </p>

          <p className="mt-4">
            Vibe coding is appropriate for simple domains and valuable as an
            entry point into engineering. But in complex domains, it creates a
            dangerous illusion: the feeling of rapid progress without the
            understanding required to build anything defensible.
          </p>

          <p className="mt-4">Anyone can now ship an application.</p>

          <p className="mt-4">
            Very few are developing a new model of the domain, creating original
            concepts, or building technology that competitors cannot reproduce
            with the same prompts.
          </p>

          <p className="mt-4">
            Vibe coding makes software easier to create. It does not make the
            result different.
          </p>

          <p className="mt-4">
            To build something original, developers still need to go under the
            hood.
          </p>
        </div>

        <PostAuthor author={post.author} />

        <p className="mt-8 border-t border-line pt-8">
          <Link href="/" className={`text-[15px] ${textLink}`}>
            Back to homepage
          </Link>
        </p>

        <FavoriteQuote />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
