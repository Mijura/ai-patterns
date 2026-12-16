# A Pattern Language for AI Agents

In 1977, the architect Christopher Alexander published _A Pattern Language_, and his ideas went on to shape how we design software. I tell that story in [**The Legacy of A Pattern Language**](https://www.miodragvilotijevic.com/blog/the-legacy-of-a-pattern-language).

Today we are building software for AI agents, and its dominant design has not emerged yet. This project collects the recurring problems in agentic systems and their solutions, connected into one **pattern language**, together with a shared vocabulary: the **Agent Glossary**.

## Join the movement

This project brings together engineers who build AI agents and harnesses, to discuss what works and to discover new patterns and abstractions together. A pattern language can't be written by one person: if you build agents, propose or challenge a pattern, or suggest a glossary term.

Patterns take several iterations and revisions to reach the right abstraction and to uncover new possibilities. Every discussion, proposal, or suggestion is valid and contributes to that.

**Connect and discuss before you open a pull request.** Reach out on [Discord](https://discord.gg/xuH9DwWQqx) or [open an issue](https://github.com/jigjoy-ai/ai-patterns/issues/new) first, so we can agree on the idea before any work starts. Pull requests that weren't discussed first will be closed.

## Agent Glossary

[Browse the full glossary →](https://www.miodragvilotijevic.com/agent-glossary)

### Agent Terms

| Term | Definition |
| --- | --- |
| [Agent](https://www.miodragvilotijevic.com/agent-glossary/agent) | An artificial intelligence system that can understand a goal, make decisions, use tools, and take actions to accomplish a task with minimal human intervention. |
| [Agent Loop](https://www.miodragvilotijevic.com/agent-glossary/agent-loop) | A repeated cycle of inference, tool execution, and feedback through which an agent works toward a goal. |
| [Agent Harness](https://www.miodragvilotijevic.com/agent-glossary/agent-harness) | The software that runs and manages an agent, including its loop, state, memory, and access to tools and skills. |
| [Agent Skills](https://www.miodragvilotijevic.com/agent-glossary/agent-skills) | An open format for giving agents specialized knowledge and steps to follow for specific tasks. |
| [Model Context Protocol (MCP)](https://www.miodragvilotijevic.com/agent-glossary/model-context-protocol) | An open protocol that lets an agent discover tools, call them, and retrieve additional context from a server. |

### LLM Fundamentals

| Term | Definition |
| --- | --- |
| [Context](https://www.miodragvilotijevic.com/agent-glossary/context) | The information available to a model when generating a response. |
| [Context Items](https://www.miodragvilotijevic.com/agent-glossary/context-items) | The individual pieces of information that make up a model's context. |
| [Context Window](https://www.miodragvilotijevic.com/agent-glossary/context-window) | The maximum number of tokens a model can process during generation, including input and output. |
| [Model](https://www.miodragvilotijevic.com/agent-glossary/model) | A trained AI system that generates content from the context it receives. |
| [Assistant Message](https://www.miodragvilotijevic.com/agent-glossary/assistant-message) | A context item containing the model's final response to the user. |
| [Reasoning](https://www.miodragvilotijevic.com/agent-glossary/reasoning) | A capability of reasoning models to work through a problem before producing an answer or requesting a tool call. |
| [System Prompt](https://www.miodragvilotijevic.com/agent-glossary/system-prompt) | Additional context that describes how the agent should behave. |
| [Tool Call](https://www.miodragvilotijevic.com/agent-glossary/tool-call) | A directive issued by a model to execute a function with specific arguments. |
| [User Prompt](https://www.miodragvilotijevic.com/agent-glossary/user-prompt) | Input provided to a model by a user or an application. |

## A Pattern Language for AI Agents

[Browse all patterns →](https://www.miodragvilotijevic.com/a-pattern-language-for-ai-agents)

| Pattern | Type | Summary |
| --- | --- | --- |
| [Loop Checkpoints](https://www.miodragvilotijevic.com/a-pattern-language-for-ai-agents/loop-checkpoints) | Behavioral | Gives AI agents version control over their execution, so they can recover their state. |
| [Behavior Policy](https://www.miodragvilotijevic.com/a-pattern-language-for-ai-agents/behavior-policy) | Behavioral | Lets an AI agent switch between behaviors at runtime as its context changes. |
| [Loop Breakpoint](https://www.miodragvilotijevic.com/a-pattern-language-for-ai-agents/loop-breakpoint) | Behavioral | Evaluates each instruction before an agent loop advances. |
| [Multi-provider LLM Gateway](https://www.miodragvilotijevic.com/a-pattern-language-for-ai-agents/multi-provider-llm-gateway) | Integration | Provides a uniform interface for invoking language models from different providers. |

## About us

We're [Miodrag Vilotijević](https://github.com/Mijura) and [Miodrag Todorović](https://github.com/Lotus015), co-founders of JigJoy. For the last three years, we have been building open-source AI projects: a vibe coding platform, a TypeScript framework for concurrent agents, a software factory on top of it, and [Hronika](https://hronika.io), version control for AI agents. Along the way, we noticed established patterns and introduced our own to solve the problems we ran into. This project collects them.

Contact me at [miodrag.vilotijevic@jigjoy.ai](mailto:miodrag.vilotijevic@jigjoy.ai) or on [X](https://x.com/Mijuraaa).
