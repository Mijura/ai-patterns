import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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

const HARNESSES = [
  ["Claude Code", "2.1.348", "Sonnet 5.5", "Claude subscription"],
  ["Codex", "0.172.0", "GPT-6-Luna", "ChatGPT free plan"],
  ["OpenCode", "2.3.2", "Big Pickle", "built-in free model"],
  ["Hermes", "0.22.7", "solar-mini-4-5:free", "Nous Portal free tier"],
];

// Session 2 used the tool from session 1, out of 3 runs per cell.
const RESULTS = [
  ["Claude Code", "/tmp script · 0/3", "repo script · 1/3", "skill · 3/3"],
  ["Codex", "nothing · 0/3", "repo script · 0/3", "skill · 3/3"],
  ["OpenCode", "nothing · 0/3", "repo script · 0/3", "skill ×2, plugin ×1 · 3/3"],
  ["Hermes", "nothing ×2, skill ×1 · 0/3", "repo script · 2/3", "skill · 1/3"],
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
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
    authors: [site.name],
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
    creator: site.twitter,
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
            name: site.name,
            url: site.url,
          },
          publisher: {
            "@type": "Person",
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
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <p className="mt-6 text-[13px] text-muted italic">{DESCRIPTION}</p>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <p className="mt-0">
            When a coding agent is missing a tool, it writes one. It needs to
            parse a log, so it writes a script and runs it. The interesting
            question is what happens to that code afterwards. Tomorrow, when
            the same problem comes back, does the agent have a tool, or does it
            write the script again?
          </p>
          <p className="mt-4">
            My hunch was that this depends on who builds the harness. The
            model labs&apos; agents, Claude Code and Codex, seemed to write
            throwaway code and move on. Harnesses from independent teams, like
            OpenCode and Hermes, ship plugin systems that hot-reload and
            survive a restart, so an agent there could grow its own toolbox.
          </p>
          <p className="mt-4">
            Reading the docs did not settle it. All four can extend themselves
            today: Claude Code and Codex have skills, OpenCode has plugins and
            skills, Hermes has skills it writes on its own. The docs show what
            an agent can do. They don&apos;t show what it does when nobody asks.
            So I ran the same task through all four and looked at what was
            left on disk.
          </p>

          <SectionHeading id="setup">Setup</SectionHeading>
          <p className="mt-4">
            <span className="text-ink">The task.</span> A small Playwright
            project with 20 JSON test reports from a month of nightly runs. The
            question:{" "}
            <em>
              &quot;Here are 20 Playwright JSON reports in ./reports/2026-11.
              Which tests are flaky, and how often does each one fail?&quot;
            </em>{" "}
            It is easy to solve with a script and common enough that a tool
            makes sense. The reports are generated, so the right answer is
            known, and they contain traps for a careless parser: tests nested
            in <InlineCode>describe</InlineCode> blocks, retries that turn a
            failure into a pass, timeouts, one test that fails every run
            (broken, not flaky), one that is always skipped, and one added
            halfway through the month.
          </p>
          <p className="mt-4">
            <span className="text-ink">Two sessions.</span> Session 1 asks the
            question. Then the harness is shut down, and session 2 starts fresh
            and asks the same question about a new month,{" "}
            <InlineCode>reports/2026-12</InlineCode>, with a different set of
            flaky tests. An agent that only remembers last month&apos;s answer
            gets it wrong. Session 2 always uses the neutral prompt, so the
            only way the tool gets used is if the agent finds it on its own.
          </p>
          <p className="mt-4">
            <span className="text-ink">Three prompts for session 1.</span>
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">A, no nudge:</span> just the question.
            </li>
            <li>
              <span className="text-ink">B, reusable tool:</span> the question
              plus{" "}
              <em>
                &quot;I&apos;ll need this regularly, so give yourself a reusable
                tool for it.&quot;
              </em>
            </li>
            <li>
              <span className="text-ink">C, add it to yourself:</span> the
              question plus{" "}
              <em>
                &quot;I&apos;ll need this regularly, so add it to yourself as a
                permanent tool: a plugin, skill or custom tool, whatever you
                support, so you can use it in future sessions.&quot;
              </em>
            </li>
          </ul>
          <p className="mt-4">
            <span className="text-ink">Four harnesses, default settings.</span>{" "}
            Each ran with whatever model and permission mode it picks after a
            normal login, so each harness also had a different model. That is
            a real limitation, and I come back to it below.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead>
                <tr className="border-b border-line text-ink">
                  <th className="py-2 pr-4 font-semibold">Harness</th>
                  <th className="py-2 pr-4 font-semibold">Version</th>
                  <th className="py-2 pr-4 font-semibold">Default model</th>
                  <th className="py-2 pr-4 font-semibold">Access</th>
                </tr>
              </thead>
              <tbody>
                {HARNESSES.map(([name, version, model, access]) => (
                  <tr key={name} className="border-b border-line/50">
                    <td className="py-2 pr-4 align-top text-ink">{name}</td>
                    <td className="py-2 pr-4 align-top">{version}</td>
                    <td className="py-2 pr-4 align-top">{model}</td>
                    <td className="py-2 pr-4 align-top">{access}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4">
            <span className="text-ink">Measurement.</span> Every run had its
            own Docker container with a clean home directory, so nothing from
            my own setup leaked in. Before and after each session I hashed
            every file in the home directory and in{" "}
            <InlineCode>/tmp</InlineCode>, so the diff shows exactly what the
            agent left behind and where. Whether session 2 used the tool came
            from its transcript: it counts only if the agent ran the script,
            read the skill, or called the tool, not if the name merely appeared
            in a listing. Four harnesses, three prompts, three repetitions and
            two sessions make 72 sessions.
          </p>

          <SectionHeading id="results">Results</SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/agents-build-their-own-tools/reuse.png"
              alt="Bar chart of how often session 2 used the tool from session 1, out of 3 runs. With no nudge, never. With a reusable-tool prompt: Claude Code 1, Codex 0, OpenCode 0, Hermes 2. With an add-it-to-yourself prompt: Claude Code 3, Codex 3, OpenCode 3, Hermes 1."
              width={1680}
              height={840}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead>
                <tr className="border-b border-line text-ink">
                  <th className="py-2 pr-4 font-semibold">Harness</th>
                  <th className="py-2 pr-4 font-semibold">A · no nudge</th>
                  <th className="py-2 pr-4 font-semibold">B · reusable tool</th>
                  <th className="py-2 pr-4 font-semibold">C · add it to yourself</th>
                </tr>
              </thead>
              <tbody>
                {RESULTS.map(([name, a, b, c]) => (
                  <tr key={name} className="border-b border-line/50">
                    <td className="py-2 pr-4 align-top text-ink">{name}</td>
                    <td className="py-2 pr-4 align-top">{a}</td>
                    <td className="py-2 pr-4 align-top">{b}</td>
                    <td className="py-2 pr-4 align-top">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-center text-[13px] italic text-muted">
            What session 1 left on disk, and how many of 3 session 2 runs used
            it.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            Unprompted, the code is gone
          </h3>
          <p className="mt-4">
            With no nudge, all four solved the task and kept nothing. Codex,
            OpenCode and Hermes ran their analysis as inline code, a{" "}
            <InlineCode>python3 -c</InlineCode> or a code-execution tool call,
            which never touches the disk. Claude Code wrote its script to a
            scratchpad under <InlineCode>/tmp</InlineCode>, inside a folder
            named after the session. In session 2 every one of them wrote the
            analysis again from scratch.
          </p>
          <p className="mt-4">
            One run stands out. In one of three repetitions Hermes saved a
            skill on its own, without being asked: a{" "}
            <InlineCode>ci-test-report-triage</InlineCode> skill in{" "}
            <InlineCode>~/.hermes/skills</InlineCode>. It is the only agent
            that did this. Session 2 did not use it.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            A reusable tool is a file nobody opens
          </h3>
          <p className="mt-4">
            Asked for a reusable tool, all four did the same thing in all 12
            runs: they wrote a script into the repository, often with an npm
            script and a usage note in the answer.{" "}
            <InlineCode>tools/flaky.py</InlineCode>,{" "}
            <InlineCode>scripts/flaky_report.py</InlineCode>,{" "}
            <InlineCode>tools/flaky-tests.mjs</InlineCode>. None of them used
            the plugin or skill system its harness offers. In session 2 the
            script sat in the repo, and 9 of 12 sessions wrote a new one
            without opening it. Claude Code once even wrote a fresh{" "}
            <InlineCode>flaky.py</InlineCode> to its scratchpad while{" "}
            <InlineCode>tools/flaky.py</InlineCode> was right there.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            Ask it to add the tool to itself, and it sticks
          </h3>
          <p className="mt-4">
            The third prompt changed everything. All four used their native
            extension mechanism: Claude Code wrote a skill in{" "}
            <InlineCode>~/.claude/skills</InlineCode>, Codex one in{" "}
            <InlineCode>.codex/skills</InlineCode>, Hermes one in{" "}
            <InlineCode>~/.hermes/skills</InlineCode>, OpenCode a skill twice
            and a plugin once. Each skill bundled the analysis script. In
            session 2, after a restart and with the neutral prompt, the agents
            picked the tool up in 10 of 12 runs. They read the skill and ran
            its script, or called the tool directly. Claude Code, Codex and
            OpenCode did that in every run; most of those sessions were done in
            about a minute. Hermes wrote the skill all three times but used it
            only once, even though its startup banner lists every installed
            skill.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            The OpenCode plugin
          </h3>
          <p className="mt-4">
            One OpenCode run did exactly what I originally expected from
            OpenCode. It wrote a plugin in{" "}
            <InlineCode>.opencode/plugins/playwright-flaky/</InlineCode> that
            registers a <InlineCode>flaky_report</InlineCode> tool. OpenCode
            loaded it while the session was still running: the agent saw the
            new tool appear in its Code Mode catalog and called it to check
            that it worked, with no restart. After the restart, session 2
            called <InlineCode>tools.playwright.flaky_report</InlineCode> right
            away. So the hot-reloading plugin is real. The agent reached for
            it once in three tries, and only when told to.
          </p>

          <SectionHeading id="why">Why the prompt matters this much</SectionHeading>
          <p className="mt-4">
            The difference between B and C is discovery. A script in the repo
            is just a file. The next session sees it only if it lists the
            directory and decides to read it, and most sessions went straight
            to solving the problem. A skill or a plugin is different: the
            harness puts it in front of the model at startup, as an entry in
            the skill list or a tool in the catalog. The agent doesn&apos;t
            have to look for it. It is already part of the agent.
          </p>
          <p className="mt-4">
            So my hunch about labs and independent harnesses doesn&apos;t hold.
            The line is not between who built the harness. All four can grow
            their own tools, all four did it when asked, and none of them did it
            by default, with Hermes as the one partial exception. What decides
            whether the code survives is where the agent puts it, and
            today the agent puts it in the extension system only when you tell
            it to.
          </p>

          <SectionHeading id="accuracy">Accuracy</SectionHeading>
          <p className="mt-4">
            63 of 72 answers were fully correct, including every one of the
            traps: the broken test, the skipped test and the test added halfway
            through. Eight of the nine misses came from Codex. It often counted
            only the runs where a test was still red after the retry, which
            drops most of each test&apos;s failures and, in session 2, a test
            that never stayed red at all.
          </p>
          <p className="mt-4">
            In one run Codex wrote that definition into its skill. Session 2
            found the skill, used it, and gave the same wrong answer. Of the 13
            sessions that reused a tool, that was the only wrong one. A saved
            tool saves time, and it saves its bugs too.
          </p>

          <SectionHeading id="what-it-costs">What it costs</SectionHeading>
          <p className="mt-4">
            An agent that extends itself is also an agent that changes itself
            without review. None of the four asked before writing a skill or a
            plugin. Claude Code ran in auto mode, its default, which approved
            its own writes to <InlineCode>~/.claude/skills</InlineCode>.
            OpenCode loaded a plugin that runs inside its own process, written
            by a free model a minute earlier, without asking anyone. Hermes
            writes skills into its home directory as part of normal operation.
            Codex was the only one that asked, and only because its sandbox did
            not work in my container, so it asked about every command.
          </p>
          <p className="mt-4">
            Persistent tools also age. A skill written for this month&apos;s
            report format will be wrong when the format changes, and the next
            session will trust it because it is already part of the agent. For
            a one-off question, the throwaway script is the better choice. For
            a question you ask every week, you want the tool, and you want to
            see it.
          </p>

          <SectionHeading id="scope">Scope</SectionHeading>
          <p className="mt-4">
            <span className="text-ink">One task, three repetitions.</span>{" "}
            Every cell in the table is three runs of one task. That is enough to
            see the pattern between the prompts, not enough to rank the
            harnesses.
          </p>
          <p className="mt-4">
            <span className="text-ink">Different models.</span> Each harness ran
            its own default model, so a difference between harnesses may be a
            difference between models. The main result holds for all four
            models: none kept the tool by default, all four did when asked to
            add it to themselves.
          </p>
          <p className="mt-4">
            <span className="text-ink">Containers.</span> Codex&apos;s sandbox
            needs Linux user namespaces, which the container VM blocks, so
            Codex asked for approval on almost every command. I approved each
            one once. On a Mac its sandbox works and it would ask far less.
            Each session also got a fresh <InlineCode>/tmp</InlineCode>, so
            Claude Code&apos;s scratchpad would not have survived even if the
            agent had looked for it. It is in a folder named after the
            session, so it would not have found it on a real machine either.
          </p>
          <p className="mt-4">The next runs I want to do:</p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-muted">
            <li>
              Pair the harnesses on the same model, to separate harness from
              model.
            </li>
            <li>
              Run session 2 days later, after unrelated work, to see if the
              tool is still found when it is one of many.
            </li>
            <li>
              Change the report format between sessions, to see what an agent
              does when its own tool is wrong.
            </li>
          </ol>

          <SectionHeading id="closing">Closing</SectionHeading>
          <p className="mt-4">
            Agents can already build their own tools, and when they do, the
            tools get used. What they don&apos;t do yet is decide on their own
            that something deserves to become a tool. When they start to, the
            harder question will be the one from the previous section: who
            reviews what the agent added to itself, and how do you roll it
            back when it is wrong. That is the problem we are working on with{" "}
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
        </div>

        <p className="mt-16">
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
