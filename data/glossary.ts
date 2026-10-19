export type GlossaryEntry = {
  slug: string;
  term: string;
  definition: string;
  href: string;
};

export const glossary: GlossaryEntry[] = [
  {
    slug: "context",
    term: "Context",
    definition:
      "The information available to a model when generating a response.",
    href: "/glossary/context",
  },
];

export function getGlossaryEntry(slug: string) {
  return glossary.find((entry) => entry.slug === slug);
}
