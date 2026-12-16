import Link from "next/link";
import { AuthorTag } from "@/components/author-tag";
import { patterns } from "@/data/patterns";

export function PatternList() {
  const entries = [...patterns].sort((a, b) => a.name.localeCompare(b.name));

  if (entries.length === 0) {
    return null;
  }

  return (
    <dl className="mt-10 flex flex-col gap-3">
      {entries.map((entry) => (
        <div key={entry.slug} className="text-[15px] leading-relaxed">
          <dt className="inline">
            <Link
              href={entry.href}
              className="font-bold text-white underline decoration-white/25 underline-offset-4 hover:decoration-white"
            >
              {entry.name}
            </Link>
            {entry.byAuthor ? <AuthorTag className="ml-2" /> : null}
          </dt>
          <dd className="inline text-muted"> — {entry.summary}</dd>
        </div>
      ))}
    </dl>
  );
}
