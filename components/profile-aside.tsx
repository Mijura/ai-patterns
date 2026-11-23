import Image from "next/image";
import { GitHubHeatmap } from "@/components/github-heatmap";
import { SocialIcons } from "@/components/social-icons";

export function ProfileAside({ className }: { className?: string }) {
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
      <h1
        id="intro-heading"
        className="mt-8 text-3xl leading-none tracking-tight sm:text-4xl"
      >
        Miodrag
        <br />
        Vilotijević
      </h1>
      <p className="mt-5 text-[15px] leading-relaxed text-muted">
        I&apos;m building an IDE for multi-agent systems at{" "}
        <a
          href="https://jigjoy.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
        >
          JigJoy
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
