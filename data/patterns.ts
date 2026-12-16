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
    seoTitle: "Loop Checkpoints",
    summary:
      "A behavioral design pattern that gives AI agents version control over their execution.",
    href: "/a-pattern-language-for-ai-agents/loop-checkpoints",
    byAuthor: true,
  },
  {
    slug: "behavior-policy",
    name: "Behavior Policy",
    seoTitle: "Behavior Policy",
    summary:
      "A behavioral design pattern that lets an AI agent switch between behaviors at runtime as its context changes.",
    href: "/a-pattern-language-for-ai-agents/behavior-policy",
    byAuthor: true,
  },
  {
    slug: "loop-breakpoint",
    name: "Loop Breakpoint",
    seoTitle: "Loop Breakpoint",
    summary:
      "A behavioral design pattern for evaluating each instruction before an agent loop advances.",
    href: "/a-pattern-language-for-ai-agents/loop-breakpoint",
    byAuthor: true,
  },
  {
    slug: "multi-provider-llm-gateway",
    name: "Multi-provider LLM Gateway",
    seoTitle: "Multi-provider LLM Gateway",
    summary:
      "An integration pattern that provides a uniform interface for invoking language models from different providers.",
    href: "/a-pattern-language-for-ai-agents/multi-provider-llm-gateway",
  },
];
