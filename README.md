# A Pattern Language for Agentic Systems

In 1977, the architect Christopher Alexander published _A Pattern Language_: 253 patterns describing recurring problems in building towns, houses and rooms, and how to solve them. His ideas went on to shape the way we design software, from the Gang of Four to Domain-Driven Design and microservices.

I tell that story in [**The Brief History of Software Architecture**](https://www.miodragvilotijevic.com/blog/the-brief-history-of-software-architecture). It ends with a question: are we entering a new era of software architecture?

I believe we are. For decades we built software for people. Now we are increasingly building software for AI agents. We are still working out the fundamental problems:

- How should an agent loop be modeled?
- How should agents communicate and coordinate their work?
- How should agents persist and recover their state?
- How should agents remember things across sessions?
- How should agents become aware of changes in their environment?

Engineers and companies are solving these problems in different ways, and a **dominant design** has not emerged yet. This repository is my attempt to help it emerge.

## The idea

A pattern describes a solution to a recurring problem in a particular context. A **pattern language** is a collection of interconnected patterns that guide us through the process of creation. A single pattern helps with one problem. A pattern language helps us build a coherent whole.

Agents are powerful at writing code because programming languages give them a coherent set of abstractions to compose. I believe the same is true for the systems we build around them: the better our abstractions, and the more coherent their language, the more powerful agents become.

So this project has two parts:

1. **Agent Glossary**: a shared vocabulary. Before we can agree on patterns, we need to agree on what our words mean. This is the ubiquitous language of agentic systems.
2. **Pattern Language for Agentic Systems**: recurring problems in agentic systems and the solutions to them. Some are new. Others adapt well-known software design patterns to agents.

Both live on [miodragvilotijevic.com](https://www.miodragvilotijevic.com), and this repository holds the site's source.

## Agent Glossary

[Browse the full glossary →](https://www.miodragvilotijevic.com/agent-glossary)

### Agent Fundamentals

| Term | Definition |
| --- | --- |
| [Agent](https://www.miodragvilotijevic.com/agent-glossary/agent) | An artificial intelligence system that can understand a goal, make decisions, use tools, and take actions to accomplish a task with minimal human intervention. |
| [Agent Loop](https://www.miodragvilotijevic.com/agent-glossary/agent-loop) | A repeated cycle of inference, tool execution, and feedback through which an agent works toward a goal. |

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

## Pattern Language for Agentic Systems

[Browse all patterns →](https://www.miodragvilotijevic.com/patterns)

| Pattern | Type | Summary |
| --- | --- | --- |
| [Loop Checkpoints](https://www.miodragvilotijevic.com/patterns/loop-checkpoints) | Behavioral | Gives AI agents version control over their execution, so they can recover their state. |
| [Behavior Rules](https://www.miodragvilotijevic.com/patterns/behavior-rules) | Behavioral | Lets an AI agent switch between behaviors at runtime as its context changes. |
| [Loop Breakpoint](https://www.miodragvilotijevic.com/patterns/loop-breakpoint) | Behavioral | Evaluates each instruction before an agent loop advances. |
| [Multi-provider LLM Gateway](https://www.miodragvilotijevic.com/patterns/multi-provider-llm-gateway) | Integration | Provides a uniform interface for invoking language models from different providers. |

## Join the movement

Alexander believed that the people who live in a building must take part in designing it. Eric Evans taught us to listen to domain experts. A pattern language for agentic systems can't be written by one person either. It has to come from the people building these systems every day.

If you build agents, harnesses, MCP servers or the infrastructure around them, I'd love your help:

- **Propose a pattern.** Seen the same problem solved the same way more than once? [Open an issue](https://github.com/Mijura/miodragvilotijevic.com/issues/new) describing the problem, its context and the solution.
- **Challenge a pattern.** Solved it differently, or seen a pattern fail? Tell me. Competing designs are how a dominant design emerges.
- **Sharpen the glossary.** Suggest a term we are missing, or a better definition.
- **Send a pull request.** Patterns live in [`data/patterns.ts`](data/patterns.ts) and [`app/patterns/`](app/patterns), and glossary terms in [`data/glossary.ts`](data/glossary.ts) and [`app/agent-glossary/`](app/agent-glossary).

Almost fifty years after _A Pattern Language_, let's write the next one together.

## Running the site locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).
