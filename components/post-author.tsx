import type { Author } from "@/lib/authors";

export function PostAuthor({ author }: { author: Author }) {
  return (
    <p className="mt-16 text-[16px] text-muted">
      Written by{" "}
      <a
        href={author.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
      >
        {author.name}
      </a>
    </p>
  );
}
