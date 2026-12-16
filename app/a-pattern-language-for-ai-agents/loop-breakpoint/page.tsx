import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AuthorTag } from "@/components/author-tag";
import { Breadcrumb } from "@/components/breadcrumb";
import { CodeBlock } from "@/components/code-block";
import { JsonLd } from "@/components/json-ld";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { SiteFooter } from "@/components/site-footer";
import { patterns } from "@/data/patterns";
import { site } from "@/lib/site";
import { FavoriteQuote } from "@/components/favorite-quote";

const entry = patterns.find((item) => item.slug === "loop-breakpoint")!;
const TITLE = entry.name;
const DESCRIPTION = entry.summary;
const canonical = entry.href;

const textLink =
  "text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink";
const thumbnailUrl = "/a-pattern-language-for-ai-agents/loop-breakpoint/thumbnail.png";
const thumbnailAlt =
  "An agent sets a breakpoint on a pending instruction, which can then resolve as inference or a tool call.";
const classDiagramUrl = "/a-pattern-language-for-ai-agents/loop-breakpoint/class-diagram.png";
const classDiagramAlt =
  "Class diagram of the Loop Breakpoint pattern. Agent controls Loop and uses InstructionRegistry. Loop contains InstructionRecord, specialized by InferenceRecord and ToolCallRecord. InstructionRegistry contains Instruction, specialized by Inference and ToolCall.";
const sequenceDiagramUrl = "/a-pattern-language-for-ai-agents/loop-breakpoint/sequence-diagram.png";
const sequenceDiagramAlt =
  "Sequence diagram of one loop iteration. The agent reads the latest instruction, sets a breakpoint, evaluates it, runs the instruction from the registry, resolves the breakpoint, and reads the completed record.";

export const metadata: Metadata = {
  title: { absolute: entry.seoTitle },
  description: DESCRIPTION,
  keywords: [
    "loop breakpoint",
    "agent loop",
    "instruction evaluation",
    "AI agents",
    "Mozaik Agent",
    "behavioral design pattern",
  ],
  authors: [{ name: site.author.name, url: site.author.url }],
  creator: site.author.name,
  alternates: {
    canonical,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: entry.seoTitle,
    description: DESCRIPTION,
    url: canonical,
    siteName: site.name,
    locale: "en_US",
    type: "article",
    images: [
      {
        url: thumbnailUrl,
        width: 1680,
        height: 420,
        alt: thumbnailAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: entry.seoTitle,
    description: DESCRIPTION,
    creator: site.twitter,
    images: [
      {
        url: thumbnailUrl,
        alt: thumbnailAlt,
      },
    ],
  },
};

function SectionHeading({
  id,
  children,
  className = "mt-14",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`${className} font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white`}
    >
      {children}
    </h2>
  );
}

function InlineCode({ children }: { children: React.ReactNode }) {
  return <code className="font-mono text-[13px] text-ink">{children}</code>;
}

export default function LoopBreakpointPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: TITLE,
          description: DESCRIPTION,
          url: `${site.url}${canonical}`,
          author: {
            "@type": "Person",
            name: site.author.name,
            url: site.author.url,
          },
          image: `${site.url}${thumbnailUrl}`,
          isPartOf: `${site.url}/a-pattern-language-for-ai-agents`,
        }}
      />
      <article>
        <Breadcrumb
          items={[
            { label: "Homepage", href: "/" },
            { label: "A Pattern Language for AI Agents", href: "/a-pattern-language-for-ai-agents" },
            { label: TITLE, href: canonical },
          ]}
        />
        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {TITLE}
        </h1>
        <AuthorTag className="mt-4" />
        <p className="mt-6 text-[13px] text-muted italic">
          A behavioral design pattern for evaluating each instruction before an
          agent loop advances.
        </p>

        <figure className="mt-10">
          <Image
            src={thumbnailUrl}
            alt={thumbnailAlt}
            width={1680}
            height={420}
            priority
            className="h-auto w-full rounded-lg"
          />
        </figure>

        <div className="mt-10 text-[15px] leading-relaxed text-ink/80">
          <SectionHeading id="intent" className="mt-0">
            Intent
          </SectionHeading>
          <p className="mt-4">
            Introduce explicit execution boundaries into an AI agent loop,
            allowing the agent to evaluate each instruction before execution
            and determine how the loop should advance.
          </p>

          <SectionHeading id="problem">Problem</SectionHeading>
          <p className="mt-4">
            AI agents typically operate through an iterative process. A
            language model performs inference, produces a response, requests
            tool execution, receives results, and continues reasoning until a
            goal is achieved.
          </p>
          <p className="mt-4">
            This process is commonly implemented as a continuous execution loop
            in which inference and tool calls are executed automatically.
          </p>
          <p className="mt-4">
            While this approach works for simple agents, it introduces
            limitations when execution must be controlled dynamically.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              Execution is tightly coupled to the loop.
            </span>{" "}
            The loop decides which instruction to execute and immediately
            invokes it. Applications have limited opportunities to intervene
            between instructions.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              Execution decisions are difficult to change at runtime.
            </span>{" "}
            Instructions may need to be approved, deferred, modified, or
            executed in a different environment. Such decisions often require
            additional conditional logic inside the loop.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              Agents cannot easily coordinate execution.
            </span>{" "}
            In multi-agent systems, one agent may need to wait for another
            agent, exchange information, or obtain approval before proceeding.
            A continuously running loop makes these interactions difficult to
            coordinate.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              Interruptions may lose execution continuity.
            </span>{" "}
            Stopping an agent can require restarting its execution or
            reconstructing the context necessary to continue from the previous
            instruction.
          </p>
          <p className="mt-4">
            Consider a coding agent working on a software project. During
            inference, the language model decides to modify several files.
          </p>
          <p className="mt-4">
            Before the corresponding tool call executes, the agent may need to
            determine whether another agent is modifying the same files,
            whether the requested operation is permitted, or whether the task
            should be delegated to another agent.
          </p>
          <p className="mt-4">
            If the loop immediately executes every instruction, these decisions
            must be embedded directly into its execution logic.
          </p>
          <p className="mt-4">
            The fundamental problem is that{" "}
            <span className="text-ink">
              instruction evaluation and instruction execution are treated as a
              single operation.
            </span>
          </p>
          <p className="mt-4">
            How can an agent evaluate every instruction before execution,
            preserve execution progress, and dynamically decide when and how
            the loop should advance?
          </p>

          <SectionHeading id="solution">Solution</SectionHeading>
          <p className="mt-4">
            The Loop Breakpoint Pattern separates instruction evaluation from
            instruction execution by introducing a breakpoint at every
            instruction boundary.
          </p>
          <p className="mt-4">
            Instead of executing instructions immediately, the agent explicitly
            establishes a breakpoint representing the next instruction to be
            executed.
          </p>
          <p className="mt-4">
            A breakpoint contains the instruction type and parameters required
            for execution. Once the instruction executes, its result is
            recorded, allowing the agent to evaluate the outcome before
            selecting the next instruction.
          </p>
          <p className="mt-4">
            The pattern introduces three fundamental operations:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Set Breakpoint.</span> Register the
              next instruction without executing it.
            </li>
            <li>
              <span className="text-ink">Evaluate Breakpoint.</span> Inspect
              the instruction and decide whether execution should proceed.
            </li>
            <li>
              <span className="text-ink">Resolve Breakpoint.</span> Record the
              instruction&apos;s result and complete the current execution
              boundary.
            </li>
          </ul>
          <p className="mt-4">
            Every instruction passes through this lifecycle before the loop
            advances.
          </p>
          <p className="mt-4">
            The agent is responsible for deciding which instruction should
            execute next, while the loop maintains the state of pending and
            completed instructions.
          </p>
          <p className="mt-4">
            An instruction is represented independently from its execution
            implementation. This allows inference, tool calls, and other
            instruction types to participate in the same execution model.
          </p>
          <p className="mt-4">
            The central principle is:{" "}
            <span className="text-ink">
              every instruction is an execution boundary at which the agent can
              evaluate and control progression.
            </span>
          </p>
          <p className="mt-4">
            A breakpoint does not necessarily mean that execution must pause.
            It means the instruction is available for evaluation before
            execution proceeds.
          </p>

          <SectionHeading id="structure">Structure</SectionHeading>
          <p className="mt-4">
            The pattern consists of an Agent, Loop, Instruction Records,
            Instruction Registry, and concrete Instruction implementations.
          </p>
          <figure className="my-8">
            <Image
              src={classDiagramUrl}
              alt={classDiagramAlt}
              width={1680}
              height={1800}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            The diagram represents the conceptual structure of the pattern. In
            the Mozaik Agent implementation,{" "}
            <InlineCode>InstructionRecord</InlineCode> is a TypeScript
            discriminated union rather than a class hierarchy, and the
            application-layer <InlineCode>AdvanceLoopUseCase</InlineCode>{" "}
            coordinates instruction execution.
          </p>

          <SectionHeading id="participants">Participants</SectionHeading>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-line font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  <th scope="col" className="py-3 pr-4 font-normal">
                    Participant
                  </th>
                  <th scope="col" className="py-3 font-normal">
                    Responsibility
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Agent
                  </th>
                  <td className="py-3">
                    Evaluates the latest instruction and determines how the
                    loop should advance. The Agent decides which instruction
                    should execute next, whether execution should be deferred,
                    and whether the loop should continue or terminate.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Loop
                  </th>
                  <td className="py-3">
                    Maintains the execution state of the agent. The Loop stores
                    the current pending instruction and previously completed
                    instructions. It establishes and resolves breakpoints while
                    preserving execution continuity.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Instruction record
                    <span className="mt-1 block font-mono text-[12px] font-normal text-muted">
                      InstructionRecord
                    </span>
                  </th>
                  <td className="py-3">
                    Represents an individual instruction execution. Each record
                    contains the instruction type, execution parameters, and an
                    optional result. The result becomes available after
                    successful resolution of the instruction. Concrete records
                    include <InlineCode>InferenceRecord</InlineCode> and{" "}
                    <InlineCode>ToolCallRecord</InlineCode>.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Instruction registry
                    <span className="mt-1 block font-mono text-[12px] font-normal text-muted">
                      InstructionRegistry
                    </span>
                  </th>
                  <td className="py-3">
                    Maintains the available instruction implementations and
                    resolves the appropriate implementation based on the
                    instruction type.
                  </td>
                </tr>
                <tr className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-bold text-ink">
                    Instruction
                    <span className="mt-1 block font-mono text-[12px] font-normal text-muted">
                      Instruction
                    </span>
                  </th>
                  <td className="py-3">
                    Defines the execution contract for an instruction through{" "}
                    <InlineCode>run(parameters)</InlineCode>. Concrete
                    implementations such as <InlineCode>Inference</InlineCode>{" "}
                    and <InlineCode>ToolCall</InlineCode> encapsulate their
                    respective execution behavior.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <SectionHeading id="collaborations">Collaborations</SectionHeading>
          <p className="mt-4">
            The Agent and Loop collaborate through an iterative execution
            process.
          </p>
          <p className="mt-4">
            At the beginning of an iteration, the Agent retrieves the latest
            instruction record and evaluates its result.
          </p>
          <p className="mt-4">
            Based on that evaluation, the Agent determines the next instruction
            and establishes a breakpoint.
          </p>
          <p className="mt-4">
            The Loop stores the instruction as pending without executing it.
          </p>
          <p className="mt-4">
            Before advancing the loop, the Agent has an opportunity to inspect
            the breakpoint, apply execution policies, pause execution, or
            coordinate with other agents.
          </p>
          <p className="mt-4">
            When the Agent decides to proceed, the application resolves the
            corresponding instruction implementation and invokes its{" "}
            <InlineCode>run</InlineCode> method.
          </p>
          <p className="mt-4">
            The resulting output is recorded through{" "}
            <InlineCode>resolveBreakpoint</InlineCode>, and the instruction
            moves into the completed-instruction collection.
          </p>
          <p className="mt-4">
            The Agent can then evaluate the result and determine the next
            instruction.
          </p>
          <figure className="my-8">
            <Image
              src={sequenceDiagramUrl}
              alt={sequenceDiagramAlt}
              width={1680}
              height={1775}
              className="h-auto w-full rounded-lg"
            />
          </figure>
          <p className="mt-4">
            The execution sequence illustrates the conceptual responsibilities.
            In Mozaik Agent, an application use case coordinates instruction
            lookup and execution rather than placing these operations directly
            inside the <InlineCode>Loop</InlineCode> entity.
          </p>
          <p className="mt-4">
            The important distinction is that the Loop does not automatically
            choose or execute the following instruction. Progression is
            determined through a separate evaluation.
          </p>

          <SectionHeading id="implementation">Implementation</SectionHeading>
          <p className="mt-4">
            The following implementation is based on the domain model used in{" "}
            <a
              href="https://github.com/jigjoy-ai/mozaik-agent"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Mozaik Agent
            </a>
            , a TypeScript agent harness that provides debugger-like execution
            control.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            1. Model instructions as records
          </h3>
          <p className="mt-4">
            Instructions are represented by records containing their type,
            parameters, and eventual result.
          </p>
          <CodeBlock>
            {`export type InstructionType =
  | "inference"
  | "tool_call"

export type InferenceRecord = {
  readonly type: "inference"
  readonly parameters: InferenceParams
  result?: InferenceResult
}

export type ToolCallRecord = {
  readonly type: "tool_call"
  readonly parameters: ToolCallParams
  result?: ToolCallResult
}

export type InstructionRecord =
  | InferenceRecord
  | ToolCallRecord`}
          </CodeBlock>
          <p className="mt-4">
            An instruction record has two conceptual phases.
          </p>
          <p className="mt-4">
            <span className="text-ink">Pending.</span> The record contains the
            instruction type and parameters, but no execution result.
          </p>
          <p className="mt-4">
            <span className="text-ink">Completed.</span> The record contains
            the result of instruction execution.
          </p>
          <p className="mt-4">
            The same record type represents both phases, allowing the Loop to
            retain the information required for execution and subsequent
            evaluation.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            2. Model the Loop as a stateful entity
          </h3>
          <p className="mt-4">
            The Loop maintains execution progress independently of the
            instruction implementations.
          </p>
          <CodeBlock>
            {`export class Loop {
  id: string
  goal: string
  assignee: string
  state: LoopStateId

  pendingInstruction?: InstructionRecord
  completedInstructions: InstructionRecord[]

  // ...
}`}
          </CodeBlock>
          <p className="mt-4">
            The <InlineCode>pendingInstruction</InlineCode> property represents
            the current execution boundary.
          </p>
          <p className="mt-4">
            The <InlineCode>completedInstructions</InlineCode> collection
            preserves previous instructions and their results.
          </p>
          <p className="mt-4">
            This distinction allows the Agent to evaluate the most recent
            outcome while preparing the next instruction.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            3. Establish a breakpoint
          </h3>
          <p className="mt-4">
            The Loop exposes <InlineCode>setBreakpoint</InlineCode> to register
            the next instruction.
          </p>
          <CodeBlock>
            {`setBreakpoint(instruction: InstructionRecord): void {
  if (this.pendingInstruction) {
    throw new Error("An instruction is already pending")
  }

  this.pendingInstruction = instruction
}`}
          </CodeBlock>
          <p className="mt-4">
            The method enforces an important invariant: only one instruction
            can be pending within a Loop at a time.
          </p>
          <p className="mt-4">
            Setting a breakpoint does not invoke inference or execute a tool.
            It only establishes the next execution boundary.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            4. Execute instructions through a common abstraction
          </h3>
          <p className="mt-4">
            Each instruction implements a common execution contract.
          </p>
          <CodeBlock>
            {`export abstract class Instruction {
  abstract run(
    params: InstructionParams
  ): Promise<InstructionResult>
}`}
          </CodeBlock>
          <p className="mt-4">
            Concrete instruction implementations encapsulate their own
            execution behavior.
          </p>
          <CodeBlock>
            {`export class Inference extends Instruction {
  async run(
    params: InferenceParams
  ): Promise<InferenceResult> {
    // Execute model inference
  }
}

export class ToolCall extends Instruction {
  async run(
    params: ToolCallParams
  ): Promise<ToolCallResult> {
    // Execute the requested tool
  }
}`}
          </CodeBlock>
          <p className="mt-4">
            These examples are simplified to illustrate the shared instruction
            contract.
          </p>
          <p className="mt-4">
            The Loop itself does not need to know whether an instruction
            invokes a language model, executes a tool, or interacts with an
            external system.
          </p>
          <p className="mt-4">
            An <InlineCode>InstructionRegistry</InlineCode> resolves the
            appropriate instruction implementation for the pending record.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            5. Resolve the breakpoint
          </h3>
          <p className="mt-4">
            After execution, the instruction result is associated with the
            pending record and the breakpoint is resolved.
          </p>
          <CodeBlock>
            {`const pending = loop.getBreakpoint()

if (!pending) {
  throw new Error("No pending instruction")
}

const instruction = instructionRegistry.getInstruction(
  pending.type
)

const result = await instruction.run(pending.parameters)

pending.result = result

loop.resolveBreakpoint(pending)`}
          </CodeBlock>
          <p className="mt-4">
            The <InlineCode>resolveBreakpoint</InlineCode> method ensures the
            pending instruction is completed before the Loop can accept another
            instruction.
          </p>
          <p className="mt-4">
            The completed instruction becomes part of the Loop&apos;s execution
            history.
          </p>
          <p className="mt-4">
            In the current Mozaik Agent implementation, the instruction is
            moved into <InlineCode>completedInstructions</InlineCode> and{" "}
            <InlineCode>pendingInstruction</InlineCode> is cleared when the
            breakpoint is resolved.
          </p>

          <h3 className="mt-8 text-[15px] text-ink">
            6. Evaluate the result before advancing
          </h3>
          <p className="mt-4">
            After resolving a breakpoint, the Agent retrieves the latest
            instruction record.
          </p>
          <CodeBlock>{`const latestInstruction = loop.getLatestInstruction()`}</CodeBlock>
          <p className="mt-4">
            The Agent can inspect the instruction type, parameters, and result
            to determine what should happen next.
          </p>
          <p className="mt-4">
            For example, after an inference instruction, the Agent may decide
            to execute a requested tool, perform another inference, wait for
            another agent, or complete the goal.
          </p>
          <p className="mt-4">
            After a tool call, the Agent may decide to provide the tool result
            to the language model or perform another operation.
          </p>
          <p className="mt-4">
            This evaluation is deliberately separated from the execution of the
            previous instruction.
          </p>
          <p className="mt-4">
            As a result, the Agent is not restricted to a predefined sequence
            of operations.
          </p>

          <SectionHeading id="example">Example</SectionHeading>
          <p className="mt-4">
            Consider an AI coding agent assigned to modify a software project.
          </p>
          <p className="mt-4">
            The agent begins by evaluating the state of its Loop and
            determining that model inference is required.
          </p>
          <p className="mt-4">
            It establishes an inference breakpoint containing the model request
            parameters.
          </p>
          <p className="mt-4">
            The application evaluates the breakpoint and permits inference to
            execute.
          </p>
          <p className="mt-4">
            The resulting model response requests a tool call to modify a
            source file.
          </p>
          <p className="mt-4">
            Before executing the tool, the agent establishes a new breakpoint:
          </p>
          <CodeBlock>
            {`const record: ToolCallRecord = {
  type: "tool_call",
  parameters: {
    toolName: "edit_file",
    toolArguments: JSON.stringify({
      path: "src/index.ts",
      content: "..."
    })
  }
}`}
          </CodeBlock>
          <p className="mt-4">
            The example assumes an <InlineCode>edit_file</InlineCode> tool has
            been registered.
          </p>
          <p className="mt-4">At this point, the tool has not executed.</p>
          <p className="mt-4">
            The Agent evaluates the breakpoint and determines that another
            agent is currently working on the same file.
          </p>
          <p className="mt-4">
            Instead of immediately executing the tool, the Agent can defer
            progression until the other agent completes its work.
          </p>
          <p className="mt-4">
            Once the conflict is resolved, execution can continue using the
            pending instruction.
          </p>
          <p className="mt-4">
            The tool executes, and its result is recorded in the completed
            instruction.
          </p>
          <p className="mt-4">
            The Agent evaluates the result and decides whether another
            inference is necessary.
          </p>
          <p className="mt-4">
            This illustrates a fundamental property of the pattern:{" "}
            <span className="text-ink">
              execution can be controlled dynamically without losing the
              current instruction or restarting the loop.
            </span>
          </p>
          <p className="mt-4">
            The same mechanism can support human approvals, debugging,
            instruction routing, and coordination between multiple agents.
          </p>

          <SectionHeading id="consequences">Consequences</SectionHeading>
          <h3 className="mt-6 text-[15px] text-ink">Benefits</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Explicit execution boundaries.</span>{" "}
              Every instruction becomes observable before execution. The
              application gains an opportunity to evaluate and control
              progression without modifying individual instruction
              implementations.
            </li>
            <li>
              <span className="text-ink">
                Separation of evaluation and execution.
              </span>{" "}
              The Agent determines what should happen next, while instruction
              implementations define how operations are performed. This
              separates decision-making from execution mechanics.
            </li>
            <li>
              <span className="text-ink">Runtime adaptability.</span> Execution
              behavior can change while the agent is running. An instruction
              can be deferred, approved, or routed according to the current
              state of the system rather than following a strictly predefined
              workflow.
            </li>
            <li>
              <span className="text-ink">Execution continuity.</span> The Loop
              preserves pending and completed instruction records. This makes
              it possible to interrupt execution and subsequently continue from
              the current instruction boundary.
            </li>
            <li>
              <span className="text-ink">Extensibility.</span> New instruction
              types can be introduced without fundamentally changing the
              Loop&apos;s execution model. As long as an instruction follows
              the execution contract, it can participate in the breakpoint
              lifecycle.
            </li>
            <li>
              <span className="text-ink">Multi-agent coordination.</span> Agents
              can coordinate at explicit instruction boundaries. One agent may
              wait for another agent, request approval, or transfer
              responsibility for the Loop before execution continues.
            </li>
          </ul>
          <h3 className="mt-6 text-[15px] text-ink">Liabilities</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">
                Additional orchestration complexity.
              </span>{" "}
              Instruction execution requires explicit breakpoint establishment
              and resolution. Compared with a simple continuous loop, the
              application must manage additional execution transitions.
            </li>
            <li>
              <span className="text-ink">State consistency.</span> The Loop
              must preserve consistency between pending and completed
              instructions. Invalid transitions, such as establishing a second
              breakpoint while another remains pending, must be prevented.
            </li>
            <li>
              <span className="text-ink">Concurrency.</span> When multiple
              actors can advance a Loop, synchronization is required to prevent
              duplicate execution or conflicting updates.
            </li>
            <li>
              <span className="text-ink">Failure recovery.</span> Instruction
              execution may fail or terminate before its result is recorded.
              The application must define how to recover from unresolved
              instructions, particularly when operations produce external side
              effects.
            </li>
            <li>
              <span className="text-ink">Execution overhead.</span> Evaluation
              and persistence at every instruction boundary can introduce
              additional computational or storage overhead. The architecture
              trades some execution simplicity for greater control and
              flexibility.
            </li>
          </ul>

          <SectionHeading id="applicability">Applicability</SectionHeading>
          <p className="mt-4">
            The Loop Breakpoint Pattern is particularly useful in systems where
            instruction execution cannot be treated as a continuous,
            uninterrupted process.
          </p>
          <p className="mt-4">Typical applications include:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Autonomous agents.</span> Evaluate
              each inference or tool call before progressing.
            </li>
            <li>
              <span className="text-ink">Multi-agent systems.</span> Coordinate
              instructions across agents with independent execution loops.
            </li>
            <li>
              <span className="text-ink">Human-in-the-loop workflows.</span>{" "}
              Require human approval before executing consequential operations.
            </li>
            <li>
              <span className="text-ink">Agent debugging.</span> Inspect
              instruction parameters and results at explicit execution
              boundaries.
            </li>
            <li>
              <span className="text-ink">Long-running tasks.</span> Suspend and
              resume execution without reconstructing the entire process.
            </li>
            <li>
              <span className="text-ink">Distributed agent systems.</span>{" "}
              Coordinate execution across separate machines or services.
            </li>
            <li>
              <span className="text-ink">Policy-driven execution.</span> Apply
              authorization, resource, or safety policies before executing
              instructions.
            </li>
          </ul>
          <p className="mt-4">
            The pattern is less useful for simple agents where execution always
            follows a fixed sequence and no external intervention or
            preservation of intermediate execution state is required.
          </p>

          <SectionHeading id="related-patterns">Related patterns</SectionHeading>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
            <li>
              <span className="text-ink">Interpreter.</span> The Interpreter
              Pattern defines representations for instructions and mechanisms
              for interpreting them. The Loop Breakpoint Pattern similarly
              models executable instructions explicitly, but introduces an
              evaluation boundary before execution. The Interpreter Pattern
              focuses on how instructions are interpreted and executed. The
              Loop Breakpoint Pattern focuses on how their execution is
              controlled and coordinated.
            </li>
            <li>
              <span className="text-ink">Command.</span> The Command Pattern
              encapsulates a request as an object, separating the requester
              from the executor. An <InlineCode>InstructionRecord</InlineCode>{" "}
              similarly encapsulates the information required for execution.
              The Loop Breakpoint Pattern also records execution outcomes and
              uses explicit boundaries to govern progression between
              instructions.
            </li>
            <li>
              <span className="text-ink">State.</span> The State Pattern
              encapsulates state-dependent behavior and transitions. The Loop
              Breakpoint Pattern depends on explicit execution state but does
              not require the State Pattern for its implementation. A Loop may
              use State objects to formalize transitions between idle, paused,
              waiting, stopped, and completed states.
            </li>
            <li>
              <span className="text-ink">Strategy.</span> The Strategy Pattern
              allows interchangeable algorithms or policies to be selected
              dynamically. It can complement the Loop Breakpoint Pattern by
              defining alternative strategies for evaluating pending
              instructions. For example, execution policies may vary depending
              on the instruction type, system load, permissions, or the state
              of other agents.
            </li>
            <li>
              <span className="text-ink">Chain of Responsibility.</span> The
              Chain of Responsibility Pattern allows multiple handlers to
              evaluate a request in sequence. It can complement breakpoint
              evaluation by passing an instruction through multiple checks
              before execution. For example, a tool call may be evaluated by
              authorization, resource allocation, conflict detection, and human
              approval handlers.
            </li>
            <li>
              <span className="text-ink">
                <Link href="/a-pattern-language-for-ai-agents/loop-checkpoints" className={textLink}>
                  Loop Checkpoints
                </Link>.
              </span>{" "}
              Records each inference and tool call on an agent, and keeps a
              cursor so execution can undo or redo. A breakpoint is the
              boundary before an instruction runs. A checkpoint is the request
              or the result that was recorded.
            </li>
          </ul>

          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="mt-4">
            The Loop Breakpoint Pattern introduces explicit evaluation
            boundaries into an AI agent&apos;s execution loop.
          </p>
          <p className="mt-4">
            By representing instructions as records and separating instruction
            evaluation from execution, the pattern allows agents to control how
            and when their loops advance.
          </p>
          <p className="mt-4">
            This approach makes it possible to pause, inspect, resume, and
            coordinate execution while preserving instruction state and
            previous results.
          </p>
          <p className="mt-4">
            The central idea is that an agent loop should not automatically
            advance simply because an instruction is available.
          </p>
          <p className="mt-4">
            <span className="text-ink">
              Every instruction should be evaluated before execution, and every
              execution result should inform the next decision.
            </span>
          </p>
          <p className="mt-4">
            This transforms the agent loop from a continuously running sequence
            of operations into a controllable, stateful execution process.
          </p>

          <SectionHeading id="sources">References</SectionHeading>
          <p className="mt-4">
            Implementation:{" "}
            <a
              href="https://github.com/jigjoy-ai/mozaik-agent"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              Mozaik Agent — An Interruptible Agent Harness
            </a>
          </p>
          <p className="mt-4">
            The Loop Breakpoint Pattern is a proposed behavioral design pattern
            based on the execution model developed for Mozaik Agent. It is not
            one of the original Gang of Four design patterns.
          </p>
        </div>

        <p className="mt-16">
          <Link href="/a-pattern-language-for-ai-agents" className={`text-[15px] ${textLink}`}>
            Back to patterns
          </Link>
        </p>

        <FavoriteQuote />
      </article>

      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
