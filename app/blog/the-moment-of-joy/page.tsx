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

const post = posts.find((item) => item.slug === "the-moment-of-joy")!;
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

export default function TheMomentOfJoy() {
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
            For a long time, my co-founder and I were struggling to answer one
            of the most important questions every startup faces: why are we
            building this company?
          </p>

          <p className="mt-4">
            We could easily look at other startups and sense what they were
            missing. We could analyze their tone, their messaging, their product
            launches — and detect the lack of a deeper emotional drive behind
            their work. This is what psychologists call cognitive empathy: the
            ability to understand someone else&apos;s experience, without
            necessarily feeling it yourself.
          </p>

          <p className="mt-4">
            But when it came to our own company, we weren&apos;t as clear. We
            always had the seed inside us, but we failed to put it into words.
          </p>

          <SectionHeading id="the-breakthrough">The Breakthrough</SectionHeading>

          <p className="mt-4">
            The turning point came not in a strategy session or pitch deck
            rehearsal, but in a spontaneous moment during our beta testing.
          </p>

          <p className="mt-4">
            My co-founder has always been obsessed with technology. He loves
            experimenting with new tools but never quite managed to master
            programming. When the &quot;vibe coding&quot; movement started—where
            software is created through natural language instead of traditional
            code—he was one of the early explorers.
          </p>

          <p className="mt-4">
            During one of our sessions, he gave our AI agents a particularly
            challenging prompt inside JigJoy. He leaned back, excited and
            curious, waiting to see what the agents would build.
          </p>

          <p className="mt-4">
            When the application was finally ready, he shouted:
          </p>

          <blockquote className="mt-4 border-l border-line pl-5 italic text-ink">
            &quot;Wow! Come look at this. Look at what they created. This is
            amazing—the possibilities are endless! I don&apos;t know what drives
            you, but for me, it&apos;s exactly this moment.&quot;
          </blockquote>

          <p className="mt-4">
            His joy was raw, authentic, and contagious. Watching him, I suddenly
            understood: <em>this joy is our why.</em>
          </p>

          <SectionHeading id="a-flashback-to-my-own-beginning">A Flashback to My Own Beginning</SectionHeading>
        </div>

        <figure className="my-8">
          <Image
            src="/blog/the-moment-of-joy/filesystem.png"
            alt="Tree of nested folders and files: Documents with Work and Personal, Media with Photos and Music"
            width={800}
            height={1232}
            className="mx-auto h-auto w-full max-w-md rounded-lg"
          />
        </figure>

        <div className="text-[15px] leading-relaxed text-ink/80">
          <p className="mt-4">
            His reaction pulled me back years earlier, to my own first
            breakthrough as a software creator.
          </p>

          <p className="mt-4">
            I was a student at the Faculty of Technical Sciences, working with a
            group of colleagues on an ambitious project: a file editor that
            could eventually handle text, video, and audio. We started with the
            simplest part—building a textual editor.
          </p>

          <p className="mt-4">
            My personal challenge was to display files and folders, no matter
            how deep they were nested. It&apos;s a problem that programmers
            solve with recursion—a powerful concept, but a difficult one for a
            beginner.
          </p>

          <p className="mt-4">
            I struggled for an hour, trying and failing repeatedly. And then,
            suddenly, it worked. The folders appeared, nested within each other,
            exactly as I had imagined.
          </p>

          <p className="mt-4">
            I jumped up from my laptop, ran to my roommate and colleague, and
            shouted:
          </p>

          <blockquote className="mt-4 border-l border-line pl-5 italic text-ink">
            &quot;Come here, hurry up, look at this! I made it! I finally made
            it!&quot;
          </blockquote>

          <p className="mt-4">
            He looked at the screen, saw the result, and immediately shared the
            same spark of joy.
          </p>

          <p className="mt-4">
            That was my first &quot;creator&apos;s high&quot;—the magical moment
            when an idea in your head transforms into something real on the
            screen.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/the-moment-of-joy/thumbnail-og.png"
              alt="Nested squares imagined in dash-dot outline become a solid built form, with a spark of joy"
              width={1200}
              height={630}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <SectionHeading id="the-universal-joy">The Universal Joy</SectionHeading>

          <p className="mt-4">And that&apos;s when it all clicked for me.</p>

          <p className="mt-4">
            This is the essence. This is what connects both the technical and
            the non-technical world. It doesn&apos;t matter if you can write
            code or not—what matters is the <em>joy of creation</em>, the
            moment when something imagined becomes real.
          </p>

          <p className="mt-4">
            That&apos;s what my co-founder felt. That&apos;s what I felt years
            ago. And that&apos;s what we want to enable for everyone.
          </p>

          <p className="mt-4">
            Our mission is not simply to &quot;democratize software
            development&quot; or to &quot;make coding accessible.&quot; Those
            are surface-level outcomes.
          </p>

          <p className="mt-4">
            At its core, our mission is to give everyone the chance to
            experience that unforgettable moment: when the code runs, the idea
            comes alive, and you feel the spark of joy.
          </p>

          <SectionHeading id="this-is-why-were-building-jigjoy">This is why we&apos;re building JigJoy!</SectionHeading>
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
