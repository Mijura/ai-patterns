export type PatternEntry = {
  slug: string;
  name: string;
  seoTitle: string;
  summary: string;
  href: string;
  byAuthor?: boolean;
};

export const patterns: PatternEntry[] = [
  {
    slug: "loop-checkpoints",
    name: "Loop Checkpoints",
    seoTitle: "Loop Checkpoints - Pattern Language for Agentic Systems",
    summary:
      "A behavioral design pattern that gives AI agents version control over their execution.",
    href: "/patterns/loop-checkpoints",
    byAuthor: true,
  },
  {
    slug: "behavior-policy",
    name: "Behavior Policy",
    seoTitle: "Behavior Policy - Pattern Language for Agentic Systems",
    summary:
      "A behavioral design pattern that lets an AI agent switch between behaviors at runtime as its context changes.",
    href: "/patterns/behavior-policy",
    byAuthor: true,
  },
  {
    slug: "loop-breakpoint",
    name: "Loop Breakpoint",
    seoTitle: "Loop Breakpoint - Pattern Language for Agentic Systems",
    summary:
      "A behavioral design pattern for evaluating each instruction before an agent loop advances.",
    href: "/patterns/loop-breakpoint",
    byAuthor: true,
  },
  {
    slug: "multi-provider-llm-gateway",
    name: "Multi-provider LLM Gateway",
    seoTitle: "Multi-provider LLM Gateway - Pattern Language for Agentic Systems",
    summary:
      "An integration pattern that provides a uniform interface for invoking language models from different providers.",
    href: "/patterns/multi-provider-llm-gateway",
  },
];
