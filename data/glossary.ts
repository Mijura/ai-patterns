export type GlossarySection = {
  slug: string;
  title: string;
};

export type GlossaryEntry = {
  slug: string;
  term: string;
  seoTitle: string;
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
    seoTitle: "Agent Glossary - Context",
    definition:
      "The information available to a model when generating a response.",
    href: "/agent-glossary/context",
    section: "inference",
  },
  {
    slug: "context-items",
    term: "Context Items",
    seoTitle: "Agent Glossary - Context Items",
    definition:
      "The individual pieces of information that make up a model's context.",
    href: "/agent-glossary/context-items",
    section: "inference",
  },
  {
    slug: "context-window",
    term: "Context Window",
    seoTitle: "Agent Glossary - Context Window",
    definition:
      "The maximum number of tokens a model can process during generation, including input and output.",
    href: "/agent-glossary/context-window",
    section: "inference",
  },
  {
    slug: "model-answer",
    term: "Model Answer",
    seoTitle: "Agent Glossary - Model Answer",
    definition:
      "A context item containing the model's final response to the user.",
    href: "/agent-glossary/model-answer",
    section: "inference",
  },
  {
    slug: "reasoning",
    term: "Reasoning",
    seoTitle: "Agent Glossary - Reasoning",
    definition:
      "A capability of reasoning models to work through a problem before producing an answer or requesting a tool call.",
    href: "/agent-glossary/reasoning",
    section: "inference",
  },
  {
    slug: "tool-call",
    term: "Tool Call",
    seoTitle: "Agent Glossary - Tool Call",
    definition:
      "A directive issued by a model to execute a function with specific arguments.",
    href: "/agent-glossary/tool-call",
    section: "inference",
  },
  {
    slug: "user-message",
    term: "User Message",
    seoTitle: "Agent Glossary - User Message",
    definition:
      "Input provided to a model by a user or an application.",
    href: "/agent-glossary/user-message",
    section: "inference",
  },
];
