import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { posts } from "@/data/posts";
import { site } from "@/lib/site";

const post = posts.find(
  (item) => item.slug === "visualizing-software-architecture-with-eventcatalog",
)!;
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

export default function VisualizingSoftwareArchitectureWithEventCatalog() {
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
          <p>
            If you follow me, you probably know that Domain-Driven Design is
            how I like to build software for AI agents. In{" "}
            <Link
              href="/blog/applying-domain-driven-design-to-agent-collaboration"
              className={textLink}
            >
              the previous post
            </Link>{" "}
            I wrote about how we listened to the language of this space, and
            how that changed what we decided to build. This post is the next
            step. I put{" "}
            <a
              href="https://hronika.io"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Hronika
            </a>{" "}
            into{" "}
            <a
              href="https://www.eventcatalog.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              EventCatalog
            </a>
            , and I want to show you what I noticed.
          </p>

          <p className="mt-4">
            Hronika is version control for AI agents. The catalog opens on a
            dashboard. On it you have domains, services, messages, flows,
            schemas, and teams.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/visualizing-software-architecture-with-eventcatalog/home.png"
              alt="The EventCatalog dashboard for the JigJoy catalog, with domains, services, messages, flows, schemas, and teams."
              width={1024}
              height={609}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            I opened Domains, and I saw that the name I was using for the core
            domain was not the best one.
          </p>

          <SectionHeading id="the-name">A better name</SectionHeading>

          <p className="mt-4">
            I had been calling our core domain Agent Checkpoints. In the
            catalog it showed up as Agent History.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/visualizing-software-architecture-with-eventcatalog/domains.png"
              alt="Domains in the catalog: Agent History as the core domain, Identity as a supporting domain, and Platform as a generic domain."
              width={1024}
              height={388}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            Agent History is a better name. A checkpoint is one step. The
            history is the whole record of those steps, and the place an agent
            returns to when it needs to continue. So the domain is the history,
            and the checkpoint is something inside it. I will use Agent History
            from now on.
          </p>

          <p className="mt-4">
            Next to it, Identity is a supporting domain. It answers who is
            calling: the user, the organization, the magic link, the API key.
            Platform is a generic domain. It is how a developer or an agent
            reaches Hronika: the API gateway, the console, and the SDK.
          </p>

          <SectionHeading id="separating-the-core">
            Why the core has to stay separate
          </SectionHeading>

          <p className="mt-4">
            Finding the core domain matters because that is where we should
            spend most of our design time. Hronika wins or loses on Agent
            History. Sign-in and the API gateway have to work, but they are not
            the reason someone chooses the product.
          </p>

          <p className="mt-4">
            There is another reason to keep them apart. Each domain should have
            its own language. If Agent History, accounts, and HTTP all live in
            one place, the same word starts to mean different things, and the
            code gets confusing. I wrote about that in the previous post. When
            contexts mix, you get confusion. So we keep Agent History on its
            own, and we try to protect its language.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/visualizing-software-architecture-with-eventcatalog/services.png"
              alt="Hronika services in the catalog. The checkpoints service belongs to Agent History. Accounts, the API gateway, the console, and the SDK belong to the other domains."
              width={1024}
              height={661}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            The same split shows up in the services. The checkpoints service is
            Agent History. Accounts is Identity. The API gateway, the console,
            and the SDK are Platform.
          </p>

          <SectionHeading id="memento">The Memento pattern</SectionHeading>

          <p className="mt-4">
            Agent History is built around the Memento pattern.
          </p>

          <p className="mt-4">
            The idea of Memento is simple. You save a small piece of state so
            you can return to it later. The part of the system that stores
            those pieces does not need to understand what is inside them. It
            only keeps them, and gives one back when you ask.
          </p>

          <p className="mt-4">
            In Hronika, a checkpoint is that saved piece. It is one step of an
            agent. Agent History keeps the checkpoints, and it keeps a cursor.
            The cursor says which step the agent should continue from. The
            history does not need to understand the step. The agent, or the
            harness around it, does.
          </p>

          <p className="mt-4">
            So the pattern and the domain fit each other. We are keeping the
            history of how an agent ran, so we can continue later, or go back
            when something went wrong. In the previous post I said that later
            we want to capture the agent’s memory and its sandbox too. For now,
            the core is the history of the loop.
          </p>

          <SectionHeading id="ubiquitous-language">
            Ubiquitous Language
          </SectionHeading>

          <p className="mt-4">
            In Domain-Driven Design, ubiquitous language means that we use the
            same words when we talk, when we write code, and when we describe
            the product. And each word should mean one thing.
          </p>

          <p className="mt-4">
            For Hronika, the words are simple, and they belong together.
          </p>

          <p className="mt-4">
            <span className="text-ink">Loop.</span> This is the process an
            agent is in. People who build agents already say agent loop,
            human-in-the-loop, and loop handoff. So we treated the Loop as a
            real part of the model. You can stop it, give it to a person, and
            continue it later.
          </p>

          <p className="mt-4">
            <span className="text-ink">Checkpoint.</span> One finished step of
            that loop. In the previous post I showed that the loop turns around
            two steps: the inference request, and the tool call. If a person
            needs to review a tool call, that happens at a checkpoint. If we
            want to undo a bad step, we go back to a checkpoint. If we want to
            save the work and continue tomorrow, we continue from a checkpoint.
          </p>

          <p className="mt-4">
            <span className="text-ink">Agent History.</span> The checkpoints of
            one agent, together with the cursor. The cursor is the place in
            that history where the loop continues.
          </p>

          <p className="mt-4">
            This is why I call the language coherent. The words explain each
            other. The Loop produces checkpoints. A checkpoint is one step, and
            that step is an inference request or a tool call. Agent History is
            where those checkpoints are kept. When I say undo, I mean moving
            the cursor back through that history.
          </p>

          <p className="mt-4">
            And this is also why Agent History is a better name than Agent
            Checkpoints. A checkpoint is a single step. The domain is the
            history of those steps. If I use Agent Checkpoints for the domain, I
            use one word for two things, and the language stops being clear.
          </p>

          <p className="mt-4">
            We already used these words while building Hronika. Seeing the
            domains next to each other just made it clear that my name for the
            core was a bit off.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/visualizing-software-architecture-with-eventcatalog/ubiquitous-language.png"
              alt="Ubiquitous language of the Agent History domain: Agent, Checkpoint, Cursor, Project, Save, Undo, and Redo."
              width={1024}
              height={621}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            The domain page in the catalog lists these words. An agent is a
            list of checkpoints and a cursor. A checkpoint is one step, an
            inference or a tool call. Undo moves the cursor back. Redo moves it
            forward. Nothing is deleted.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/visualizing-software-architecture-with-eventcatalog/checkpoints-overview.png"
              alt="The checkpoints service in EventCatalog. The rest of Hronika calls into it, and the agent history stays in this one service."
              width={1024}
              height={886}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            This is the checkpoints service. The rest of Hronika calls it, and
            the history stays here.
          </p>

          <SectionHeading id="use-cases">Use cases</SectionHeading>

          <p className="mt-4">
            In EventCatalog, use cases are called Flows. A flow is more
            interactive than a diagram. It walks you through the whole path
            from the user&apos;s point of view.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/visualizing-software-architecture-with-eventcatalog/flows.png"
              alt="Flows in the Hronika catalog: Get started, Save a checkpoint from the SDK, Sign in with a magic link, and Undo and redo an agent."
              width={1024}
              height={614}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            One of them is getting started. A new user opens the welcome email,
            gets a default project and an API key, and saves the first
            checkpoint with the SDK. Another is signing in with a magic link.
            Another is an agent calling <span className="font-mono text-[13px] text-ink">hronika.save()</span>.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/visualizing-software-architecture-with-eventcatalog/undo-and-redo.png"
              alt="The Undo and redo an agent flow. The console steps through Undo and Redo until it reaches the chosen checkpoint."
              width={1024}
              height={616}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            Undo and redo is the one I open when I want to see the product.
            A developer moves an agent&apos;s cursor in the console. The flow
            shows each step, which service it touches, and where it stops.
          </p>

          <SectionHeading id="the-infrastructure">The infrastructure</SectionHeading>

          <p className="mt-4">
            Hronika is a layered architecture. A use case goes through the
            application layer, the domain, and the infrastructure. EventCatalog
            shows that path, so you can see which part of a use case lives in
            which layer.
          </p>

          <p className="mt-4">
            Both microservices use DynamoDB, and both use a single-table
            design. DynamoDB does not support joins. A single table lets us
            keep related records together. In Agent History, projects, agents,
            and checkpoints are all in one table, so the checkpoints service
            can read them without a join.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/visualizing-software-architecture-with-eventcatalog/checkpoints-table.png"
              alt="The checkpoints table in EventCatalog. The checkpoints service reads and writes one DynamoDB table."
              width={1024}
              height={627}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            Identity has its own infrastructure. Sign-in goes through Amazon
            Cognito. In the catalog I can open the user pool and see every hook
            we use for the magic link. One hook creates the challenge, another
            checks the token, and the last one marks the email as verified on
            the first sign-in.
          </p>

          <figure className="my-8">
            <Image
              src="/blog/visualizing-software-architecture-with-eventcatalog/cognito.png"
              alt="The Cognito user pool in EventCatalog, with the Lambda hooks the accounts service uses for magic-link sign-in."
              width={1024}
              height={612}
              className="h-auto w-full rounded-lg"
            />
          </figure>

          <p className="mt-4">
            This is why I keep coming back to EventCatalog. It is a powerful
            tool for visualizing every corner of the architecture. The domain
            language, the use cases, the services, the database, and Cognito
            are all in one place.
          </p>

          <p className="mt-4">
            I would end this article with the last sentence of Eric Evans’
            book:
          </p>

          <blockquote className="mt-4 border-l border-line pl-5 italic text-ink">
            “With tools and technology we already have, we can build much more
            valuable systems than most projects today. We can write software
            that is a pleasure to use and a pleasure to work on; software that
            doesn’t box us in as it grows, but creates new opportunities and
            continues to add value for its owners.”
          </blockquote>
        </div>

        <p className="mt-16">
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
