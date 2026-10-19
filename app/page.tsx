import type { Metadata } from "next";
import Link from "next/link";
import { BookCard } from "@/components/book-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { WritingList } from "@/components/writing-list";
import { books } from "@/data/books";
import { site } from "@/lib/site";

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
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export default function Home() {
  return (
    <div className="flex flex-col gap-16 lg:gap-20">
      <section
        id="glossary"
        className="scroll-mt-10"
        aria-labelledby="glossary-heading"
      >
        <SectionLabel id="glossary-heading" index="01">
          Agent Glossary
        </SectionLabel>
        <p className="mt-3 max-w-xl text-[13px] text-muted italic">
          I&apos;m collecting patterns and terms for AI systems, and sharing
          them{" "}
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
        id="newsletter"
        className="scroll-mt-10 border-t border-line pt-10"
        aria-labelledby="newsletter-heading"
      >
        <SectionLabel id="newsletter-heading" index="02">
          Newsletter
        </SectionLabel>
        <p className="mt-3 text-[13px] text-muted italic">
          Get new glossary entries and AI system patterns in your inbox.
        </p>
        <NewsletterForm />
      </section>

      <section
        id="writing"
        className="scroll-mt-10 border-t border-line pt-10"
        aria-labelledby="writing-heading"
      >
        <SectionLabel id="writing-heading" index="03">
          Writing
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
        <SectionLabel id="books-heading" index="04">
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
