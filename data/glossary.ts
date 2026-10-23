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
  { slug: "agent-fundamentals", title: "Agent Fundamentals" },
  { slug: "inference", title: "LLM Fundamentals" },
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
    slug: "model",
    term: "Model",
    seoTitle: "Agent Glossary - Model",
    definition:
      "A trained AI system that generates content from the context it receives.",
    href: "/agent-glossary/model",
    section: "inference",
  },
  {
    slug: "assistant-message",
    term: "Assistant Message",
    seoTitle: "Agent Glossary - Assistant Message",
    definition:
      "A context item containing the model's final response to the user.",
    href: "/agent-glossary/assistant-message",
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
    slug: "system-prompt",
    term: "System Prompt",
    seoTitle: "Agent Glossary - System Prompt",
    definition:
      "Additional context that describes how the agent should behave.",
    href: "/agent-glossary/system-prompt",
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
    slug: "user-prompt",
    term: "User Prompt",
    seoTitle: "Agent Glossary - User Prompt",
    definition:
      "Input provided to a model by a user or an application.",
    href: "/agent-glossary/user-prompt",
    section: "inference",
  },
  {
    slug: "agent",
    term: "Agent",
    seoTitle: "Agent Glossary - Agent",
    definition:
      "An artificial intelligence system that can understand a goal, make decisions, use tools, and take actions to accomplish a task with minimal human intervention.",
    href: "/agent-glossary/agent",
    section: "agent-fundamentals",
  },
  {
    slug: "agent-loop",
    term: "Agent Loop",
    seoTitle: "Agent Glossary - Agent Loop",
    definition:
      "A repeated cycle of inference, tool execution, and feedback through which an agent works toward a goal.",
    href: "/agent-glossary/agent-loop",
    section: "agent-fundamentals",
  },
];
