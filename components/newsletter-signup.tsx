import { NewsletterForm } from "@/components/newsletter-form";

export function NewsletterSignup() {
  return (
    <section
      className="mt-16 border-t border-line pt-10"
      aria-labelledby="newsletter-signup-heading"
    >
      <div className="max-w-xl">
        <h2
          id="newsletter-signup-heading"
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-white"
        >
          Newsletter
        </h2>
        <p className="mt-3 text-[13px] text-muted italic">
          Get new glossary entries and AI system patterns in your inbox.
        </p>
        <NewsletterForm />
      </div>
    </section>
  );
}
