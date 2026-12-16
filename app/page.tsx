import type { Metadata } from "next";
import Link from "next/link";
import { BookCard } from "@/components/book-card";
import { DiscordCommunity } from "@/components/discord-community";
import { NewsletterForm } from "@/components/newsletter-form";
import { PinnedPostCard } from "@/components/pinned-post-card";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { WritingList } from "@/components/writing-list";
import { books } from "@/data/books";
import { getPinnedPosts } from "@/data/posts";
import { defaultOgImage, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: site.title,
  },
  description: site.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    type: "website",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [defaultOgImage],
  },
};

export default function Home() {
  return (
    <div className="flex flex-col gap-16 lg:gap-20">
      <section
        aria-label="Introduction"
        className="max-w-xl text-[15px] leading-relaxed text-ink/80"
      >
        <p className="mb-6">
          Welcome to A Pattern Language for AI Agents. Each pattern describes
          a recurring problem engineers face when building agent harnesses,
          and a solution others can reuse.
        </p>
        <p className="mb-6">
          Patterns take several iterations and revisions to reach the right
          abstraction and to uncover new possibilities. Every discussion,
          proposal, or suggestion is valid and contributes to that.
        </p>
        <p>
          I&apos;d like this to grow into a community where engineers
          contribute patterns, discuss when they work, and share what happened
          when they tried them. If you notice an established pattern I&apos;ve
          missed, or you&apos;ve introduced one of your own to solve a
          problem,{" "}
          <a
            href="https://discord.gg/xuH9DwWQqx"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          >
            let&apos;s connect
          </a>{" "}
          and add it to the catalog.
        </p>
      </section>

      <div className="flex flex-col gap-8">
        <section
          id="glossary"
          className="scroll-mt-10"
          aria-labelledby="glossary-heading"
        >
          <SectionLabel id="glossary-heading" index="01">
            Agent Glossary
          </SectionLabel>
          <p className="mt-3 max-w-xl text-[13px] text-muted italic">
            I&apos;m collecting terms for AI systems, and sharing them{" "}
            <Link
              href="/agent-glossary"
              className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              here
            </Link>
            .
          </p>
        </section>

        <section
          id="patterns"
          className="scroll-mt-10 border-t border-line pt-8"
          aria-labelledby="patterns-heading"
        >
          <SectionLabel id="patterns-heading" index="02">
            A Pattern Language for AI Agents
          </SectionLabel>
          <p className="mt-3 max-w-xl text-[13px] text-muted italic">
            I&apos;m collecting design patterns for AI systems, and sharing them{" "}
            <Link
              href="/a-pattern-language-for-ai-agents"
              className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
            >
              here
            </Link>
            .
          </p>
        </section>

        {getPinnedPosts().map((post) => (
          <section
            key={post.slug}
            id={post.slug}
            className="scroll-mt-10 border-t border-line pt-8"
            aria-label={post.title}
          >
            <PinnedPostCard post={post} />
          </section>
        ))}
      </div>

      <DiscordCommunity />

      <section
        id="newsletter"
        className="scroll-mt-10 border-t border-line pt-10"
        aria-labelledby="newsletter-heading"
      >
        <SectionLabel id="newsletter-heading" index="03">
          Newsletter
        </SectionLabel>
        <p className="mt-3 text-[13px] text-muted italic">
          Get new glossary entries and AI system patterns in your inbox.
        </p>
        <NewsletterForm />
      </section>

      <section
        id="blog"
        className="scroll-mt-10 border-t border-line pt-10"
        aria-labelledby="blog-heading"
      >
        <SectionLabel id="blog-heading" index="04">
          Blog
        </SectionLabel>
        <p className="mt-3 text-[13px] text-muted italic">
          Notes on my startup journey.
        </p>
        <WritingList />
      </section>

      <section
        id="books"
        className="scroll-mt-10 border-t border-line pt-10"
        aria-labelledby="books-heading"
      >
        <SectionLabel id="books-heading" index="05">
          Books
        </SectionLabel>
        <p className="mt-3 text-[13px] text-muted italic">
          The books that most influence who I am as a startup founder.
        </p>
        <ul className="mt-6 flex flex-col gap-3">
          {books.map((book) => (
            <li key={book.title}>
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      </section>

      <SiteFooter />
    </div>
  );
}
