export function FavoriteQuote() {
  return (
    <figure className="mt-16 border-t border-line pt-8">
      <blockquote className="border-l border-line pl-5 text-[15px] leading-relaxed italic text-ink">
        “With tools and technology we already have, we can build much more
        valuable systems than most projects today. We can write software that
        is a pleasure to use and a pleasure to work on; software that doesn’t
        box us in as it grows, but creates new opportunities and continues to
        add value for its owners.”
      </blockquote>
      <figcaption className="mt-3 pl-5 font-mono text-[11px] text-muted">
        — Eric Evans, Domain-Driven Design
      </figcaption>
    </figure>
  );
}
