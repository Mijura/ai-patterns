export type GlossarySection = {
  slug: string;
  title: string;
};

export type GlossaryEntry = {
  slug: string;
  term: string;
  definition: string;
  href: string;
  section: string;
};

export const glossarySections: GlossarySection[] = [
  { slug: "inference", title: "Inference" },
];

export const glossary: GlossaryEntry[] = [
  {
    slug: "context",
    term: "Context",
    definition:
      "The information available to a model when generating a response.",
    href: "/agent-glossary/context",
    section: "inference",
  },
  {
    slug: "context-items",
    term: "Context Items",
    definition:
      "The individual pieces of information that make up a model's context.",
    href: "/agent-glossary/context-items",
    section: "inference",
  },
  {
    slug: "tool-call",
    term: "Tool Call",
    definition:
      "A directive issued by a model to execute a function with specific arguments.",
    href: "/agent-glossary/tool-call",
    section: "inference",
  },
];

export function getGlossaryEntry(slug: string) {
  return glossary.find((entry) => entry.slug === slug);
}
