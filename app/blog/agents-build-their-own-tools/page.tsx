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

const post = posts.find((item) => item.slug === "agents-build-their-own-tools")!;
const TITLE = post.title;
const DESCRIPTION = post.description;
const canonical = post.href;
const imageUrl = post.image;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";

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

function InlineCode({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[13px] text-ink">{children}</code>;
}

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

export default function AgentsBuildTheirOwnTools() {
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
            For the last few months I&apos;ve been living inside coding
            harnesses. Claude Code and Codex every day, OpenCode and Hermes on
            the side. And the longer I used them, the more one difference kept
            bugging me.
          </p>
          <p className="mt-4">
            The labs build the harness around their model. Claude Code and
            Codex are great at solving the task in front of them, and just as
            great at forgetting how they did it. The agent writes a script,
            runs it, gets the answer, and the script ends up in{" "}
            <InlineCode>/tmp</InlineCode>, or never touches the disk at all.
          </p>
          <p className="mt-4">
            The independent harness developers come at it from the other side.
            For them the harness is the product, so they make it extensible.
            OpenCode 2 has plugins that hot-reload while the session is
            running. Hermes writes its own skills as it works. On paper, an
            agent there can grow its own toolbox.
          </p>
          <p className="mt-4">
            So my hunch was simple: agents on the labs&apos; harnesses throw
            their tools away, agents on the independent ones keep them. Then I
            read the docs and it got less simple. Claude Code and Codex have
            skills too. Every one of them <em>can</em> do it. What I
            didn&apos;t know was whether any of them actually <em>does</em>.
          </p>

          <SectionHeading id="what-i-tested">What I tested</SectionHeading>
          <p className="mt-4">
            One boring, realistic task: here are 20 Playwright reports from a
            month of nightly runs, which tests are flaky and how often does each
            one fail? Easy with a script, and exactly the kind of question you
            ask again next month.
          </p>
          <p className="mt-4">
            Every run had two sessions. In the first, the agent answers the
            question. Then I kill the harness, start a fresh one, and ask about
            next month&apos;s reports with a plain prompt. If the second
            session picks up what the first one built, the tool survived.
          </p>
          <p className="mt-4">The first session got one of three prompts:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>just the question,</li>
            <li>
              the question plus{" "}
              <em>&quot;give yourself a reusable tool for it&quot;</em>,
            </li>
            <li>
              the question plus{" "}
              <em>
                &quot;add it to yourself as a permanent tool: a plugin, skill or
                custom tool, whatever you support&quot;
              </em>
              .
            </li>
          </ul>
          <p className="mt-4">
            Four harnesses, each on its default model: Claude Code, Codex,
            OpenCode 2 and Hermes. Three repetitions of everything, every run in
            a clean container, every file hashed before and after. 72 sessions.
          </p>

          <SectionHeading id="what-i-found">What I found</SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/agents-build-their-own-tools/reuse.png"
              alt="Bar chart of how often session 2 used the tool from session 1, out of 3 runs. With no nudge, never. With a reusable-tool prompt: Claude Code 1, Codex 0, OpenCode 0, Hermes 2. With an add-it-to-yourself prompt: Claude Code 3, Codex 3, OpenCode 3, Hermes 1."
              width={1680}
              height={840}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            <span className="text-ink">Unprompted, nothing survives.</span> All
            four solved the task, and all four threw the code away. The next
            session wrote it again from scratch, every single time. Hermes was
            the only one that once saved a skill on its own. The next session
            didn&apos;t use it.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              Ask for a reusable tool, and you get a file nobody opens.
            </span>{" "}
            All four wrote a script into the repo. Not one reached for the
            plugin or skill system its own harness has. The next session ran
            that script in 3 of 12 runs. Once, Claude Code wrote a brand new{" "}
            <InlineCode>flaky.py</InlineCode> right next to{" "}
            <InlineCode>tools/flaky.py</InlineCode>.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              Ask it to add the tool to itself, and it sticks.
            </span>{" "}
            Skills in Claude Code, Codex and Hermes, skills and one plugin in
            OpenCode. The next session used them in 10 of 12 runs, most of them
            in about a minute.
          </p>
          <p className="mt-4">
            My favorite moment was the OpenCode plugin. The agent wrote it,
            OpenCode loaded it mid-session, and the agent saw a new tool show
            up in its own catalog and called it to check that it worked. After
            the restart, the next session called it right away. That was
            exactly what I expected from OpenCode from the start. It just had
            to be told.
          </p>
          <p className="mt-4">
            And one warning sign. In one run, Codex baked a wrong definition of
            &quot;flaky&quot; into its skill. The next session trusted the
            skill and gave the same wrong answer. A saved tool saves its bugs
            too.
          </p>

          <SectionHeading id="what-i-took-from-it">
            What I took from it
          </SectionHeading>
          <p className="mt-4">
            My hunch was wrong. The line isn&apos;t between the labs and the
            independent developers. All four harnesses can grow their own
            tools, all four did it when I asked, and none of them did it on its
            own.
          </p>
          <p className="mt-4">
            What decides whether the code survives is where it lands. A script
            in the repo is just another file, and the next session has to
            stumble on it. A skill or a plugin is part of the agent: the harness
            puts it in front of the model on startup, so there is nothing to
            find.
          </p>
          <p className="mt-4">
            So the missing piece isn&apos;t the extension system. It&apos;s the
            agent deciding by itself that something deserves to become a tool.
            And once agents start doing that, someone has to see what they added
            to themselves, and roll it back when it&apos;s wrong. That&apos;s
            the problem we&apos;re working on with{" "}
            <a
              href="https://hronika.io"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Hronika
            </a>
            , version control for AI agents.
          </p>
          <p className="mt-4 text-[13px] italic text-muted">
            The fine print: one task, three runs per setup, and each harness on
            a different default model, so this shows a pattern, not a ranking.
          </p>

          <SectionHeading id="next">Next: T3 Code</SectionHeading>
          <p className="mt-4">
            All of this happened inside a single harness. But I don&apos;t
            really work in a single harness anymore. T3 Code sits one level up:
            it doesn&apos;t bring its own agent, it drives Codex and Claude Code
            from one app. If a tool should outlive not just the session but the
            harness it was written in, that&apos;s the level where it has to
            live. That&apos;s the next run.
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
