import Image from "next/image";
import { GitHubHeatmap } from "@/components/github-heatmap";
import { SocialIcons } from "@/components/social-icons";
import type { Author } from "@/lib/authors";

export function FounderProfile({ author }: { author: Author }) {
  const [first, ...rest] = author.name.split(" ");

  return (
    <section aria-label={author.name} className="min-w-0">
      {author.photo ? (
        <Image
          src={author.photo}
          alt={author.name}
          width={320}
          height={320}
          className="size-32 rounded-full object-cover ring-1 ring-line sm:size-40"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex size-32 items-center justify-center rounded-full bg-paper font-mono text-xl tracking-[0.1em] text-muted ring-1 ring-line sm:size-40"
        >
          {author.initials}
        </div>
      )}
      <p className="mt-8 text-3xl leading-none tracking-tight sm:text-4xl">
        {first}
        <br />
        {rest.join(" ")}
      </p>
      <div className="mt-8">
        <SocialIcons author={author} />
      </div>
      <GitHubHeatmap username={author.github} />
    </section>
  );
}
