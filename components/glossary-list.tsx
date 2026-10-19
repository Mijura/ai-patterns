import Link from "next/link";
import { glossary } from "@/data/glossary";

export function GlossaryList() {
  if (glossary.length === 0) {
    return null;
  }

  return (
    <dl className="mt-6 flex flex-col gap-3">
      {glossary.map((entry) => (
        <div key={entry.slug} className="text-[15px] leading-relaxed">
          <dt className="inline">
            <Link
              href={entry.href}
              className="text-muted underline decoration-muted/40 underline-offset-4 hover:text-ink hover:decoration-ink"
            >
              {entry.term}
            </Link>
          </dt>
          <dd className="inline text-muted"> — {entry.definition}</dd>
        </div>
      ))}
    </dl>
  );
}
