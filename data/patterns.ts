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
    seoTitle: "Pattern Language for Agentic Systems - Loop Checkpoints",
    summary:
      "A behavioral design pattern that gives AI agents version control over their execution.",
    href: "/patterns/loop-checkpoints",
    byAuthor: true,
  },
  {
    slug: "behavior-policy",
    name: "Behavior Policy",
    seoTitle: "Pattern Language for Agentic Systems - Behavior Policy",
    summary:
      "A behavioral design pattern that lets an AI agent switch between behaviors at runtime as its context changes.",
    href: "/patterns/behavior-policy",
    byAuthor: true,
  },
  {
    slug: "loop-breakpoint",
    name: "Loop Breakpoint",
    seoTitle: "Pattern Language for Agentic Systems - Loop Breakpoint",
    summary:
      "A behavioral design pattern for evaluating each instruction before an agent loop advances.",
    href: "/patterns/loop-breakpoint",
    byAuthor: true,
  },
  {
    slug: "multi-provider-llm-gateway",
    name: "Multi-provider LLM Gateway",
    seoTitle: "Pattern Language for Agentic Systems - Multi-provider LLM Gateway",
    summary:
      "An integration pattern that provides a uniform interface for invoking language models from different providers.",
    href: "/patterns/multi-provider-llm-gateway",
  },
];
