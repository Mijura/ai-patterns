export type PatternEntry = {
  slug: string;
  name: string;
  seoTitle: string;
  summary: string;
  href: string;
};

export const patterns: PatternEntry[] = [
  {
    slug: "multi-provider-llm-gateway",
    name: "Multi-provider LLM Gateway",
    seoTitle: "Patterns - Multi-provider LLM Gateway",
    summary:
      "Provide a uniform interface for invoking language models from different providers, while isolating provider-specific protocols and preserving explicit differences in model capabilities.",
    href: "/patterns/multi-provider-llm-gateway",
  },
];
