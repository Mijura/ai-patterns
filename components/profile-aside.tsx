import Image from "next/image";
import { GitHubHeatmap } from "@/components/github-heatmap";
import { SocialIcons } from "@/components/social-icons";

export function ProfileAside() {
  return (
    <aside className="lg:sticky lg:top-10 lg:self-start">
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
      <div className="mt-8">
        <SocialIcons />
      </div>
      <GitHubHeatmap />
    </aside>
  );
}
