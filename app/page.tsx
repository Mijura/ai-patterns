import type { Metadata } from "next";
import { BookCard } from "@/components/book-card";
import { GlossaryList } from "@/components/glossary-list";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProfileAside } from "@/components/profile-aside";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
    <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
      <SiteHeader />

      <main
        id="top"
        className="mt-16 flex flex-col lg:mt-20 lg:grid lg:grid-cols-[minmax(220px,280px)_minmax(0,40rem)] lg:justify-between lg:gap-20"
      >
        <ProfileAside />

        <div className="mt-10 flex flex-col gap-16 lg:mt-0 lg:gap-20">
          <section
            id="glossary"
            className="scroll-mt-10"
            aria-labelledby="glossary-heading"
          >
            <SectionLabel id="glossary-heading" index="01">
              Agent Glossary
            </SectionLabel>
            <p className="mt-3 max-w-xl text-[13px] text-muted italic">
              A growing collection of concise explanations for the concepts
              behind AI agents.
            </p>
            <GlossaryList />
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
      </main>
    </div>
  );
}
