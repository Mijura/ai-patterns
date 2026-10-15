import type { Metadata } from "next";
import Image from "next/image";
import { CardLink } from "@/components/card-link";
import { NewsletterForm } from "@/components/newsletter-form";
import { PostCard } from "@/components/post-card";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SocialIcons } from "@/components/social-icons";
import { books } from "@/data/books";
import { posts } from "@/data/posts";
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
        <aside className="lg:sticky lg:top-10 lg:self-start">
          <Image
            src="/miodrag.png"
            alt="Miodrag Vilotijević"
            width={112}
            height={112}
            priority
            className="size-20 rounded-full object-cover ring-1 ring-line sm:size-24"
          />
          <h1
            id="intro-heading"
            className="mt-8 text-3xl leading-none tracking-tight sm:text-4xl"
          >
            Miodrag
            <br />
            Vilotijević
          </h1>
          <div className="mt-8 hidden lg:block">
            <SocialIcons />
          </div>
        </aside>

        <div className="mt-10 flex flex-col gap-16 lg:mt-0 lg:gap-20">
          <section aria-labelledby="intro-heading">
            <p className="max-w-xl text-[16px] leading-relaxed text-muted">
              I&apos;m building a protocol and network for AI agents — so
              agents on remote machines can connect and act intelligently
              together. I&apos;m the co-founder of{" "}
              <a
                href="https://jigjoy.ai"
                className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
              >
                JigJoy
              </a>
              , where this work lives as{" "}
              <a
                href="https://mozaik.jigjoy.ai"
                className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
              >
                Mozaik
              </a>
              .
            </p>
            <div className="mt-8 lg:hidden">
              <SocialIcons />
            </div>
          </section>

          <section
            id="community"
            className="scroll-mt-10 border-t border-line pt-10"
            aria-labelledby="community-heading"
          >
            <SectionLabel id="community-heading" index="01">
              Community
            </SectionLabel>
            <div className="mt-6">
              <CardLink
                href="https://jigjoy.ai/under-the-hood"
                title="Under the Hood"
                external
              >
                A developer community for AI agents. Meetups and hackathons,
                online and offline.
              </CardLink>
            </div>
          </section>

          <section
            id="books"
            className="scroll-mt-10 border-t border-line pt-10"
            aria-labelledby="books-heading"
          >
            <SectionLabel id="books-heading" index="02">
              Books
            </SectionLabel>
            <p className="mt-3 text-[13px] text-muted">
              The books that most influence who I am as a startup founder.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {books.map((book) => (
                <li key={book.title}>
                  <CardLink href={book.url} title={book.title} meta={book.author} external />
                </li>
              ))}
            </ul>
          </section>

          <section
            id="writing"
            className="scroll-mt-10 border-t border-line pt-10"
            aria-labelledby="writing-heading"
          >
            <SectionLabel id="writing-heading" index="03">
              Writing
            </SectionLabel>
            <p className="mt-3 text-[13px] text-muted">
              Notes on my startup journey.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {posts.map((post) => (
                <li key={post.slug}>
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          </section>

          <section
            id="newsletter"
            className="scroll-mt-10 border-t border-line pt-10"
            aria-labelledby="newsletter-heading"
          >
            <SectionLabel id="newsletter-heading" index="04">
              Newsletter
            </SectionLabel>
            <p className="mt-3 text-[13px] text-muted">
              Occasional notes on my startup journey.
            </p>
            <NewsletterForm />
          </section>

          <SiteFooter />
        </div>
      </main>
    </div>
  );
}
