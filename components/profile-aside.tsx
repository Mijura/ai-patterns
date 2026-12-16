import Image from "next/image";
import { GitHubHeatmap } from "@/components/github-heatmap";
import { SocialIcons } from "@/components/social-icons";

export function ProfileAside({
  className,
  isHome = false,
}: {
  className?: string;
  isHome?: boolean;
}) {
  // Only the home page uses the name as its main heading; other pages have their own h1.
  const NameTag = isHome ? "h1" : "p";

  return (
    <aside className={`lg:sticky lg:top-10 lg:self-start ${className ?? ""}`}>
      <Image
        src="/miodrag.png"
        alt="Miodrag Vilotijević"
        width={112}
        height={112}
        priority
        className="size-20 rounded-full object-cover ring-1 ring-line sm:size-24"
      />
      <NameTag
        id="intro-heading"
        className="mt-8 text-3xl leading-none tracking-tight sm:text-4xl"
      >
        Miodrag
        <br />
        Vilotijević
      </NameTag>
      <p className="mt-5 text-[15px] leading-relaxed text-muted">
        Bringing Supple Design to agent harnesses.{" "}
        <a
          href="https://hronika.io"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
        >
          @hronika
        </a>{" "}
        <a
          href="https://github.com/jigjoy-ai/mozaik-agent"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
        >
          @mozaik_agent
        </a>{" "}
        <a
          href="https://github.com/jigjoy-ai/mozaik-network"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
        >
          @mozaik_network
        </a>.
      </p>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">
        For the last three years, my co-founder{" "}
        <a
          href="https://github.com/Lotus015"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
        >
          Miodrag Todorović
        </a>{" "}
        and I have been building open-source AI projects at JigJoy: a vibe
        coding platform, a TypeScript framework for concurrent agents, a
        software factory on top of it, and{" "}
        <a
          href="https://hronika.io"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
        >
          Hronika
        </a>
        , version control for AI agents. Along the way, we noticed established patterns and
        introduced our own to solve the problems we ran into.
      </p>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">
        Contact me at{" "}
        <a href="mailto:miodrag.vilotijevic@jigjoy.ai" className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
          miodrag.vilotijevic@jigjoy.ai
        </a>{" "}
        or on{" "}
        <a
          href="https://x.com/Mijuraaa"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
        >
          X
        </a>
        .
      </p>
      <div className="mt-8">
        <SocialIcons />
      </div>
      <GitHubHeatmap />
    </aside>
  );
}
