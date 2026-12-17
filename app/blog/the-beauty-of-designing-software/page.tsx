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

const post = posts.find((item) => item.slug === "the-beauty-of-designing-software")!;
const TITLE = post.title;
const DESCRIPTION = post.description;
const canonical = post.href;
const imageUrl = post.image;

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

export default function TheBeautyOfDesigningSoftware() {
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
            Very few people realize that the Big Blue Book is also an ultimate
            guide to category design.
          </p>

          <p className="mt-4">
            Domain-Driven Design is about building a culture of thinking in
            domain concepts, discovering important domain insights, and creating
            a new language around them.
          </p>

          <p className="mt-4">And the word design matters.</p>

          <p className="mt-4">
            Design is not mechanical implementation. It is the creative process
            of deciding how a problem should be understood and expressed.
          </p>

          <p className="mt-4">
            Eric Evans compares software design to the creativity required to
            make a movie. Like a director, software designers intentionally
            choose which story to tell:
          </p>

          <p className="mt-4">Which concepts are important?</p>

          <p className="mt-4">Which ones should be ignored?</p>

          <p className="mt-4">What language best expresses the domain?</p>

          <p className="mt-4">What model makes the system coherent?</p>

          <p className="mt-4">
            Every domain can be represented in infinitely many ways. The model
            does not simply emerge from reality - it is an intentionally
            designed, artificial version of it.
          </p>

          <p className="mt-4">
            That is why writing code was never the real bottleneck.
          </p>

          <p className="mt-4">
            The bottleneck is discovering the right concepts, choosing the right
            abstractions, and composing them into a model that reveals something
            previously hidden.
          </p>

          <p className="mt-4">Even the book cover communicates this idea.</p>

          <p className="mt-4">
            It features Composition VIII by Wassily Kandinsky - a work filled
            with abstractions, colors, shapes, and new visual concepts, composed
            into one coherent piece of art.
          </p>
        </div>

        <figure className="my-8">
          <Image
            src="/blog/the-beauty-of-designing-software/composition-viii.png"
            alt="Composition VIII by Wassily Kandinsky — geometric abstractions, colors, and shapes composed into one coherent work"
            width={1024}
            height={709}
            className="h-auto w-full rounded-lg"
          />
          <figcaption className="mt-3 text-center text-[13px] italic text-muted">
            Composition VIII (1923) by Wassily Kandinsky — the artwork on the
            cover of Eric Evans&rsquo; Domain-Driven Design.
          </figcaption>
        </figure>

        <div className="text-[15px] leading-relaxed text-ink/80">
          <p className="mt-4">
            That is what software development can become when we truly apply
            Domain-Driven Design.
          </p>

          <p className="mt-4">
            Not task execution. Not mechanical decomposition. A creative act of
            discovering and designing a new language for the domain.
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
