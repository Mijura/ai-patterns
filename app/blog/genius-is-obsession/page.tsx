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

const post = posts.find((item) => item.slug === "genius-is-obsession")!;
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
        width: 1024,
        height: 576,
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

export default function GeniusIsObsession() {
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
            The guy with name Miodrag opened a book on a quiet evening.{" "}
            <em>The Evolution of New Markets</em> by Paul Geroski. Cars.
            Television. The internet. How categories are born before customers
            know how to ask for them.
          </p>

          <p className="mt-4">
            The television was on in the background. Chris Eubank Sr — the
            flamboyant boxer, the man who spoke like every sentence was a
            proclamation — appeared on screen. He was talking about the night he
            fought Nigel Benn for the world title: how obsession had carried him
            into that ring, and what it had cost him to stay there.
          </p>
        </div>

        <figure className="my-8">
          <Image
            src="/blog/genius-is-obsession/chris-eubank.png"
            alt="Chris Eubank Sr mid-speech, hand raised, declaring with intensity"
            width={1024}
            height={576}
            className="h-auto w-full rounded-lg"
          />
          <figcaption className="mt-3 text-center text-[13px] italic text-muted">
            Chris Eubank Sr. - <em>&quot;Genius is obsession.&quot;</em>
          </figcaption>
        </figure>

        <div className="text-[15px] leading-relaxed text-ink/80">
          <p className="mt-4">
            <em>Genius is obsession!</em>
          </p>

          <p className="mt-4">
            He did not leave it there. Anyone can become a champion, Eubank said
            — the belt is not reserved for a chosen few. But talent alone is not
            enough. You have to <em>activate your brilliance.</em>
          </p>
        </div>

        <figure className="my-8">
          <Image
            src="/blog/genius-is-obsession/chris-eubank-win.png"
            alt="Chris Eubank in the ring on the night he fought Nigel Benn"
            width={639}
            height={639}
            className="h-auto w-full rounded-lg"
          />
          <figcaption className="mt-3 text-center text-[13px] italic text-muted">
            Chris Eubank Sr in the ring against Nigel Benn —{" "}
            <em>&quot;Activate your brilliance.&quot;</em>
          </figcaption>
        </figure>

        <div className="text-[15px] leading-relaxed text-ink/80">
          <p className="mt-4">
            Miodrag looked back at the page. Geroski was writing about something
            called the dominant design — the moment a market stops wandering and
            converges. A shared shape. A shared understanding. The thing that
            wins not because it is perfect, but because everything else begins
            to orbit it.
          </p>

          <p className="mt-4">That night, something locked into place.</p>

          <SectionHeading id="the-obsession">The obsession</SectionHeading>

          <p className="mt-4">
            He did not simply finish the book. He began to live inside it.
          </p>

          <p className="mt-4">
            Everywhere he looked, he saw technological trajectories — the
            competing paths Geroski described, the experiments that would mostly
            die, the few that might survive long enough to define a category. He
            watched AI the way Geroski watched cars and television: not as a
            product, but as a field still searching for its form.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/genius-is-obsession/thumbnail-og.png"
              alt="Technological trajectories: many experimental paths die out while a few converge on a dominant design"
              width={1200}
              height={630}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            LLMs had already become a dominant technological design. That much
            was clear. But the dominant design for how autonomous systems would
            be built, organized, and composed into something larger — that had
            not arrived yet.
          </p>

          <p className="mt-4">
            And that was the gap he could not stop staring at.
          </p>

          <SectionHeading id="raising-the-bar">Raising the bar</SectionHeading>

          <p className="mt-4">
            So he started building. A TypeScript runtime for autonomous agents.
            Not another wrapper. Not another chat interface. An environment —
            something that could hold abstraction the way a runtime holds
            programs.
          </p>

          <p className="mt-4">
            Every time the system felt almost right, he raised the bar. Agents
            that could coordinate. Context that could persist. Architecture that
            did not collapse when the problem grew. Abstraction after
            abstraction — each one a little higher, a little cleaner, a little
            closer to the shape he believed the market would one day recognize.
          </p>

          <p className="mt-4">
            He talked about it constantly. Dominant design. Trajectories.
            Convergence. To friends. To collaborators. To anyone who would
            listen and to people who would not. The bar was never high enough.
            The next level was always waiting.
          </p>

          <SectionHeading id="the-thin-line">The thin line</SectionHeading>

          <p className="mt-4">The world began to tell him to stop.</p>

          <p className="mt-4">
            Too abstract. Too early. Too obsessed with a framework from a book
            most people had never heard of. Ship something simpler. Chase what
            the market is already asking for. Stop going deeper.
          </p>

          <p className="mt-4">
            But Eubank&rsquo;s words would not leave him. Genius is obsession.
            And Geroski had been clear: when demand is still inchoate, the
            people who wait for the market to speak clearly are the ones who
            arrive after the shape has already been decided.
          </p>

          <p className="mt-4">So he went deeper.</p>

          <p className="mt-4">
            Another layer of the runtime. Another trajectory to observe. Another
            night spent chasing the outline of a design that might not exist yet
            — or might already be forming under his hands, invisible until
            later.
          </p>

          <p className="mt-4">
            Some nights he was sure he was close. Some mornings he wondered if
            the whole thing was a story he told himself to justify never
            stopping.
          </p>

          <p className="mt-4">
            From the outside, it is hard to tell the difference.
          </p>

          <p className="mt-4">
            Is he building the dominant design — or only becoming more fluent in
            his own obsession?
          </p>

          <p className="mt-4">
            The book is still open. The television is quiet now. The runtime
            keeps growing.
          </p>

          <p className="mt-4">And he has not stopped.</p>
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
