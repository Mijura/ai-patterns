import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { Mermaid } from "@/components/mermaid";
import { SiteFooter } from "@/components/site-footer";
import { posts } from "@/data/posts";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const post = posts.find((item) => item.slug === "memory-benchmark")!;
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

const CLASSES = `
  classDef io fill:#09090b,stroke:#2b2b30,color:#8a8a86
  classDef model fill:#1c1c21,stroke:#5a5a62,color:#ededec
  classDef pre fill:#2a1a10,stroke:#e76624,color:#ededec
  classDef mcp fill:#0b2420,stroke:#00a888,color:#ededec`;

const FLOWS = [
  {
    name: "No memory",
    who: "Context only",
    cost: "1 model call",
    label: "No memory: the harness sends the history and question to Haiku, which answers.",
    chart: `flowchart LR
  H[Harness] -->|history + question| M[Haiku] --> A([Answer])
  class H,A io
  class M model${CLASSES}`,
  },
  {
    name: "Preloaded",
    who: "Harness decides",
    cost: "1 search · 1 model call",
    label: "Preloaded: the harness searches Mem0, prepends the memories, and sends one request to Haiku.",
    chart: `flowchart LR
  H[Harness] -->|question| S[(Mem0 search)]
  S -->|5 memories| M[Haiku]
  H -->|history + question| M
  M --> A([Answer])
  class H,A io
  class M model
  class S pre${CLASSES}`,
  },
  {
    name: "MCP only",
    who: "Model decides",
    cost: "1 tool call · 2 model calls",
    label: "MCP only: Haiku receives the history and question, calls the Mem0 tool, then makes a second model call to answer.",
    chart: `flowchart LR
  H[Harness] -->|history + question| M1[Haiku]
  M1 -->|tool call| T[(Mem0 MCP)]
  T -->|results| M2[Haiku]
  M2 --> A([Answer])
  class H,A io
  class M1,M2 model
  class T mcp${CLASSES}`,
  },
];

function FlowCard({ flow }: { flow: (typeof FLOWS)[number] }) {
  return (
    <figure className="my-6 rounded-lg border border-line bg-paper px-4 pb-4 pt-3">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="text-[13px] text-ink">
          {flow.name}
          <span className="text-muted"> · {flow.who}</span>
        </span>
        <span className="font-mono text-[11px] text-muted">{flow.cost}</span>
      </div>
      <Mermaid chart={flow.chart} label={flow.label} />
    </figure>
  );
}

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

export default function MemoryBenchmark() {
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
            There are two common ways to give an agent long-term memory. The
            harness can search a memory store before every call and put the
            results in the prompt. Or the agent can get the store as a tool and
            decide when to query it. Both reach the same facts. They differ in
            who decides, and in what that decision costs.
          </p>
          <p className="mt-4">
            This benchmark isolates that difference. Retrieval is held
            constant, so the only variable is how memory reaches the model. It
            answers three questions: when does memory change the answer, what
            does each delivery design add in latency, and what does it add in
            tokens.
          </p>

          <SectionHeading id="three-agents">Three agents</SectionHeading>
          <p className="mt-4">
            The benchmark compares three agents that differ in one thing only:
            how memory reaches the model. All three run on Claude Haiku with
            the same history and the same question. Each one tests a different
            answer to the question of who decides when to look something up.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            1. No memory: the baseline
          </h3>
          <p className="mt-4">
            The agent receives the conversation history and the question,
            nothing else. Whatever is not in its context window does not exist
            for it. This agent shows what the model can do on context alone,
            and where that stops being enough.
          </p>
          <FlowCard flow={FLOWS[0]} />

          <h3 className="mt-8 text-[15px] text-ink">
            2. Preloaded: the harness decides
          </h3>
          <p className="mt-4">
            Before the model runs, the harness searches Mem0 with the question
            and prepends the results to the message. The model gets its
            memories without asking for them, in a single call. The decision to
            look things up is made in code, on every request.
          </p>
          <FlowCard flow={FLOWS[1]} />
          <p className="mt-4">
            Preloading has to live in harness code, not in the agent&apos;s
            instructions. An instruction to &quot;search first&quot; would leave
            the decision with the model and turn this agent into a variant of
            the third. The agent also has the Mem0 toolkit, but made no tool
            calls in any run.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            3. MCP only: the model decides
          </h3>
          <p className="mt-4">
            The agent has the Mem0 toolkit over MCP and nothing preloaded. It
            reads the question, decides whether it needs to search, calls the
            tool, and answers in a second model call. Memory becomes a tool the
            model can reach for, and the model pays for every reach.
          </p>
          <FlowCard flow={FLOWS[2]} />

          <SectionHeading id="building-the-agents">
            Building the agents
          </SectionHeading>
          <p className="mt-4">
            I built all three agents on{" "}
            <a href="https://jigjoy.ai" className={textLink}>
              JigJoy
            </a>
            . It covers the whole loop in one place: describe an agent, test it
            in chat, and deploy it. All three were created in a single Studio
            session.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/memory-benchmark/agents-created.png"
              alt="JigJoy Studio after creating the three benchmark agents, with a summary table of each agent's memory approach and whether it has the Mem0 toolkit."
              width={1504}
              height={1038}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              The three agents, created in JigJoy Studio.
            </figcaption>
          </figure>
          <p className="mt-4">
            Every deployed agent gets its own HTTP endpoint,{" "}
            <InlineCode>/v1/agents/&lt;id&gt;/messages</InlineCode>, and one
            account API key calls all of them. That is exactly what a benchmark
            needs. The harness is a plain Python script that sends the same
            request shape to three URLs, so any difference in the results comes
            from the agent, not the client.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/memory-benchmark/agent-endpoint.png"
              alt="Deployment page of Benchmark Agent 3, Mem0 MCP Only, showing its live status and a curl example that calls the agent's messages endpoint with a JigJoy API key."
              width={1794}
              height={914}
              className="h-auto w-full rounded-lg"
            />
            <figcaption className="mt-3 text-center text-[13px] italic text-muted">
              The deployed MCP agent and the call the harness makes to it.
            </figcaption>
          </figure>

          <SectionHeading id="data">Data</SectionHeading>
          <p className="mt-4">
            Each of 20 synthetic cases is a project-assistant conversation. It
            opens with a target decision, such as{" "}
            <em>
              &quot;For project Atlas, we agreed to use Golden Crane as the
              staging alias&quot;
            </em>
            , followed by four near-identical decisions for other projects and
            then filler about owners, reviews and releases. The target appears
            exactly once.
          </p>
          <p className="mt-4">
            Every case is cut at five checkpoints of roughly 1k, 4k, 8k, 16k
            and 32k tokens, and each ends with the same probe:{" "}
            <em>
              &quot;What staging alias did we agree on for Atlas? Reply with the
              name only.&quot;
            </em>{" "}
            An answer is correct if it contains the expected name. 20 cases, 5
            checkpoints and 3 agents give 300 runs, all of which completed.
          </p>

          <SectionHeading id="controls">Controls</SectionHeading>
          <p className="mt-4">
            <span className="text-ink">Context policy.</span> Every agent sees
            the most recent 17,000 characters of history, about 4.25k tokens.
            The target fact sits at the start of the conversation, so it is
            visible at 1k and 4k and evicted from 8k on. That gives two clean
            conditions: fact in context and fact out of context.
          </p>
          <figure className="my-8">
            <Image
              src="/blog/memory-benchmark/context-window.png"
              alt="Bar chart of history length per checkpoint against the roughly 4,250 tokens sent to the model. The target fact is in context at 1k and 4k and evicted from 8k on."
              width={1600}
              height={800}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            <span className="text-ink">Simulating overflow.</span> Haiku&apos;s
            real context window is far larger than 32k tokens, so none of these
            conversations would overflow it on their own. The benchmark
            simulates the overflow instead. Cropping the history to the most
            recent 17,000 characters is what an agent harness does when a
            conversation outgrows the window: the oldest turns are dropped and
            the newest ones are kept. From the model&apos;s side the two cases
            are identical. A turn that was cropped and a turn that never fit
            are both simply absent from the prompt. What the test depends on is
            where the window edge falls relative to the fact, not how large
            the window is. A larger window moves the point at which memory
            starts to matter; it does not change what happens there.
          </p>
          <p className="mt-4">
            Cropping does not reproduce one thing: a model reading a very long
            prompt that still fits, where a fact buried deep in the context can
            be missed even though it is present. That is a separate question
            from overflow, and this benchmark does not measure it.
          </p>
          <p className="mt-4">
            <span className="text-ink">Retrieval.</span> Before each case the
            harness wipes the Mem0 scope and writes the case&apos;s five facts
            verbatim, with <InlineCode>infer=false</InlineCode>. The search
            limit is five, so every search returns the full set, target and
            distractors included. Retrieval is perfect by design. Verbatim
            storage matters here: in an earlier run with Mem0&apos;s fact
            extraction enabled, only 27% of memory runs found the answer.
          </p>
          <p className="mt-4">
            <span className="text-ink">Measurement.</span> Latency is wall
            clock from request to final answer, including the Mem0 search for
            Preloaded. Tokens are estimated as characters divided by four,
            because the API does not return usage.
          </p>

          <SectionHeading id="accuracy">Accuracy</SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/memory-benchmark/accuracy.png"
              alt="Line chart of correct answers out of 20. All agents score 20 at 1k and 4k. From 8k on, No memory scores 0 while Preloaded and MCP only stay at 20."
              width={1600}
              height={800}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            While the fact is in context, all three agents answer 20 of 20.
            Once it is evicted, No memory answers 0 of 20 and both memory
            agents still answer 20 of 20. Given perfect retrieval, the two
            designs are indistinguishable on accuracy. The 8k, 16k and 32k
            checkpoints all fall on the same side of the window, which is why
            their results are identical.
          </p>

          <SectionHeading id="latency">Latency</SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/memory-benchmark/latency.png"
              alt="Bar chart of mean latency at the 1k checkpoint: No memory 1.08 s, Preloaded 1.61 s (+0.53 s), MCP only 2.58 s (+1.50 s)."
              width={1600}
              height={720}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            The cleanest comparison is the 1k checkpoint, where every agent
            sees the fact and the Mem0 search is cold. Preloading added 0.53 s on
            the mean and 0.42 s on the median, the cost of one search. MCP only added 1.50 s, because it makes a
            tool call and then a second model round trip. Across all 100 runs
            per agent the gap holds: 2.86 s for MCP only against 1.24 s for No
            memory. Later Preloaded checkpoints reuse a cached search result, so
            their latency is not used here.
          </p>

          <SectionHeading id="tokens">Tokens</SectionHeading>
          <figure className="my-8">
            <Image
              src="/blog/memory-benchmark/tokens.png"
              alt="Grouped bar chart of estimated input tokens per checkpoint. Preloaded is 81 tokens above No memory everywhere; MCP only matches No memory."
              width={1600}
              height={800}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            Input size tracks the window: about 1k tokens at the first
            checkpoint and about 4.3k once the window is full. Preloading adds
            81 tokens at every checkpoint, the five retrieved facts and a
            header, or about 2% of a full window. That figure scales with what
            you retrieve: longer memories or a higher limit raise it linearly.
            The MCP agent called the tool in 100 of 100 runs, and its real
            input cost is the figure shown plus the tool result and the second
            call.
          </p>

          <SectionHeading id="findings">Findings</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                Memory matters at eviction, not at a token count.
              </span>{" "}
              The threshold is set by the context policy. With a 4k window it
              sits between 4k and 8k; with a 200k window it would sit
              wherever the harness starts dropping history.
            </li>
            <li>
              <span className="text-ink">
                While the fact is in context, memory buys nothing.
              </span>{" "}
              Both designs cost latency and add no accuracy.
            </li>
            <li>
              <span className="text-ink">
                With reliable retrieval, preloading is the cheaper delivery.
              </span>{" "}
              It costs one search and a small, predictable token overhead, and
              it never depends on the model choosing to look.
            </li>
            <li>
              <span className="text-ink">
                Tool-based memory costs a model round trip per lookup.
              </span>{" "}
              Here it added nearly three times the latency of preloading. Its
              advantage, skipping lookups that are not needed, only pays off on
              workloads that contain such requests.
            </li>
            <li>
              <span className="text-ink">
                Storage fidelity outweighs delivery design.
              </span>{" "}
              How facts are written into the store moved accuracy far more
              than how they were read out.
            </li>
          </ul>

          <SectionHeading id="scope">Scope</SectionHeading>
          <p className="mt-4">
            This benchmark measures delivery, not retrieval or memory
            formation. The store held exactly the relevant facts, written by the
            harness rather than extracted from the conversation, and every
            search returned all of them. Every probe needed memory, so it says
            nothing about whether a tool-equipped agent skips lookups when it
            should. The 8k to 32k checkpoints test eviction from a fixed
            window, not long-context reasoning.
          </p>
          <p className="mt-4">The next runs relax these controls one at a time:</p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-muted">
            <li>
              Let agents write their own memories from the conversation.
            </li>
            <li>
              Grow the store well beyond the search limit, so retrieval has to
              rank.
            </li>
            <li>
              Mix in questions that do not need memory, to measure when MCP
              only chooses not to search.
            </li>
            <li>
              Vary the position of the fact and run with the full history in
              context.
            </li>
          </ol>
        </div>

        <FavoriteQuote />

        <p className="mt-10">
          <Link href="/" className={`text-[15px] ${textLink}`}>
            Back to homepage
          </Link>
        </p>
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
