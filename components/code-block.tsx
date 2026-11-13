import { cacheLife } from "next/cache";
import { codeToHtml } from "shiki";

export async function CodeBlock({ children }: { children: string }) {
  "use cache";
  cacheLife("max");

  const html = await codeToHtml(children.trim(), {
    lang: "typescript",
    theme: "tokyo-night",
    colorReplacements: {
      "#1a1b26": "#111113",
    },
  });

  return (
    <div
      className="my-8 [&_pre]:m-0 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-line [&_pre]:p-4 [&_pre]:font-mono [&_pre]:text-[13px] [&_pre]:leading-relaxed"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
