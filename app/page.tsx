import Image from "next/image";
import { books } from "@/data/books";

const links = [
  { href: "https://jigjoy.ai", label: "JigJoy" },
  { href: "https://github.com/Mijura", label: "GitHub" },
  { href: "https://www.linkedin.com/in/miodrag-vilotijevic", label: "LinkedIn" },
];

export default function Home() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-xl flex-col px-6 py-16 sm:px-8 sm:py-24 lg:max-w-5xl">
      <header className="flex items-baseline justify-between gap-6">
        <a href="#top" className="text-sm tracking-wide text-muted">
          MV
        </a>
        <nav className="flex gap-6 text-sm text-muted">
          <a href="#books" className="hover:text-ink">
            Books
          </a>
          <a href="#writing" className="hover:text-ink">
            Writing
          </a>
        </nav>
      </header>

      <main id="top" className="mt-16 flex flex-1 flex-col gap-20 sm:mt-24 sm:gap-24">
        <section className="max-w-xl" aria-labelledby="intro-heading">
          <h1
            id="intro-heading"
            className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl"
          >
            Miodrag Vilotijević
          </h1>
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink/90">
            <p>
              I&apos;m building a protocol and network for AI agents — so
              agents on different devices can connect and act intelligently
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
          className="scroll-mt-10 max-w-xl"
          aria-labelledby="writing-heading"
        >
          <h2 id="writing-heading" className="font-serif text-2xl tracking-tight">
            Writing
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Notes on high tech and software development. First posts coming
            soon.
          </p>
        </section>
      </main>

      <footer className="mt-24 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6 text-sm text-muted">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            {link.label}
          </a>
        ))}
      </footer>
    </div>
  );
}
