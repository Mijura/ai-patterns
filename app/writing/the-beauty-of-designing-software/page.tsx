import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { posts } from "@/data/posts";
import { site } from "@/lib/site";

const post = posts.find((item) => item.slug === "the-beauty-of-designing-software")!;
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

export default function TheBeautyOfDesigningSoftware() {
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
            Very few people realize that the Big Blue Book is also an ultimate
            guide to category design.
          </p>

          <p className="mb-6">
            Domain-Driven Design is about building a culture of thinking in
            domain concepts, discovering important domain insights, and creating
            a new language around them.
          </p>

          <p className="mb-6">And the word design matters.</p>

          <p className="mb-6">
            Design is not mechanical implementation. It is the creative process
            of deciding how a problem should be understood and expressed.
          </p>

          <p className="mb-6">
            Eric Evans compares software design to the creativity required to
            make a movie. Like a director, software designers intentionally
            choose which story to tell:
          </p>

          <p className="mb-6">Which concepts are important?</p>

          <p className="mb-6">Which ones should be ignored?</p>

          <p className="mb-6">What language best expresses the domain?</p>

          <p className="mb-6">What model makes the system coherent?</p>

          <p className="mb-6">
            Every domain can be represented in infinitely many ways. The model
            does not simply emerge from reality - it is an intentionally
            designed, artificial version of it.
          </p>

          <p className="mb-6">
            That is why writing code was never the real bottleneck.
          </p>

          <p className="mb-6">
            The bottleneck is discovering the right concepts, choosing the right
            abstractions, and composing them into a model that reveals something
            previously hidden.
          </p>

          <p className="mb-6">Even the book cover communicates this idea.</p>

          <p className="mb-6">
            It features Composition VIII by Wassily Kandinsky - a work filled
            with abstractions, colors, shapes, and new visual concepts, composed
            into one coherent piece of art.
          </p>
        </div>

        <figure className="my-10">
          <Image
            src="/writing/the-beauty-of-designing-software/composition-viii.png"
            alt="Composition VIII by Wassily Kandinsky — geometric abstractions, colors, and shapes composed into one coherent work"
            width={1024}
            height={709}
            className="h-auto w-full rounded-sm"
          />
          <figcaption className="mt-3 text-center text-sm italic text-muted">
            Composition VIII (1923) by Wassily Kandinsky — the artwork on the
            cover of Eric Evans&rsquo; Domain-Driven Design.
          </figcaption>
        </figure>

        <div className="text-[17px] leading-relaxed text-ink/80">
          <p className="mb-6">
            That is what software development can become when we truly apply
            Domain-Driven Design.
          </p>

          <p className="mb-6">
            Not task execution. Not mechanical decomposition. A creative act of
            discovering and designing a new language for the domain.
          </p>
        </div>
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </div>
  );
}
