import type { Metadata } from "next";
import Image from "next/image";
import { NewsletterForm } from "@/components/newsletter-form";
import { PostCard } from "@/components/post-card";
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
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col px-6 py-16 sm:px-8 sm:py-24 lg:max-w-5xl">
      <SiteHeader />

      <main
        id="top"
        className="mt-16 flex flex-1 flex-col gap-20 sm:mt-24 sm:gap-24"
      >
        <section
          className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-12"
          aria-labelledby="intro-heading"
        >
          <div className="max-w-xl">
            <h1
              id="intro-heading"
              className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl"
            >
              Miodrag Vilotijević
            </h1>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink/90">
              <p>
                I&apos;m building a protocol and network for AI agents - so
                agents on remote machines can connect and act intelligently
                together. I&apos;m the co-founder of{" "}
                <a
                  href="https://jigjoy.ai"
                  className="underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  JigJoy
                </a>
                , where this work lives as{" "}
                <a
                  href="https://mozaik.jigjoy.ai"
                  className="underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  Mozaik
                </a>
                .
              </p>
            </div>
            <SocialIcons />
          </div>
          <Image
            src="/miodrag.png"
            alt="Miodrag Vilotijević"
            width={320}
            height={320}
            priority
            className="size-32 shrink-0 rounded-full object-cover sm:size-44 lg:size-80"
          />
        </section>

        <section
          id="community"
          className="scroll-mt-10 border-t border-line pt-12"
          aria-labelledby="community-heading"
        >
          <h2
            id="community-heading"
            className="font-serif text-2xl tracking-tight"
          >
            Under the Hood
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            I&apos;m building a developer community and organizing meetups and
            hackathons around AI agents — both online and offline.
          </p>
          <div className="mt-8 max-w-2xl">
            <a
              href="https://jigjoy.ai/under-the-hood"
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-md bg-paper ring-1 ring-black/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(26,25,22,0.45)] hover:ring-black/20"
            >
              <div className="relative aspect-[1200/630] overflow-hidden bg-ink">
                <Image
                  src="/under-the-hood.png"
                  alt="Under the Hood — a community of AI engineers"
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <p className="px-5 py-4 text-xs tracking-wide text-muted transition group-hover:text-ink sm:px-6">
                Visit →
              </p>
            </a>
          </div>
        </section>

        <section
          id="books"
          className="scroll-mt-10 border-t border-line pt-12"
          aria-labelledby="books-heading"
        >
          <h2 id="books-heading" className="font-serif text-2xl tracking-tight">
            My top three favorite books
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            The books that most influence who I am as a startup founder.
          </p>
          <ul className="mt-10 grid grid-cols-1 items-stretch gap-x-8 gap-y-10 lg:grid-cols-3">
            {books.map((book) => (
              <li key={book.title} className="h-full">
                <a
                  href={book.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start gap-5 lg:flex-col lg:gap-4"
                >
                  <div className="relative aspect-[2/3] w-28 shrink-0 overflow-hidden rounded-sm shadow-sm ring-1 ring-black/10 sm:w-32 lg:w-36">
                    <Image
                      src={book.cover}
                      alt=""
                      fill
                      sizes="144px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col pt-1 lg:pt-0">
                    <h3 className="font-serif text-lg leading-snug group-hover:underline group-hover:decoration-line group-hover:underline-offset-4">
                      {book.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted">{book.author}</p>
                    <p className="mt-auto pt-4 text-xs tracking-wide text-muted">
                      Amazon ↗
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="writing"
          className="scroll-mt-10 border-t border-line pt-12"
          aria-labelledby="writing-heading"
        >
          <h2
            id="writing-heading"
            className="font-serif text-2xl tracking-tight"
          >
            Writing
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            Notes on my startup journey.
          </p>
          <ul className="mt-8 max-w-2xl">
            {posts.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        </section>

        <section
          id="newsletter"
          className="scroll-mt-10 max-w-xl border-t border-line pt-12"
          aria-labelledby="newsletter-heading"
        >
          <h2
            id="newsletter-heading"
            className="font-serif text-2xl tracking-tight"
          >
            Newsletter
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Occasional notes on my startup journey.
          </p>
          <NewsletterForm />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
