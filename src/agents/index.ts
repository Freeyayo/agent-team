import { query } from "@anthropic-ai/claude-agent-sdk";
import { createInterface } from "readline";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "../../");

async function promptUser(question: string): Promise<string> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(resolve => {
    rl.question(question, answer => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function main() {
  let task = process.argv[2];

  if (!task) {
    task = await promptUser("Enter a task for the agent team: ");
  }

  if (!task) {
    console.error("No task provided. Exiting.");
    process.exit(1);
  }

  console.log(`\nAgent team starting task: "${task}"\n`);

  const orchestratorPrompt = `You are an orchestrator coordinating a team of specialized subagents to implement changes to a personal blog system.

The project is a TypeScript static site generator located at: ${PROJECT_ROOT}

Your task is: ${task}

Follow these steps IN ORDER:

1. **Plan**: Use the "planner" subagent to analyze the existing codebase and produce a clear, numbered step-by-step implementation plan.

2. **Implement**: Use the "developer" subagent to implement the changes following the plan. Pass the full plan as context. The developer will read existing files, then create or modify files as needed.

3. **Review**: Use the "reviewer" subagent to review the changes for correctness, TypeScript type safety, and edge cases. Pass a summary of what was changed.

4. **Fix if needed**: If the reviewer found issues, use the "developer" subagent again to fix them.

5. **Test**: Use the "tester" subagent to run \`npm run build\` from the project root and verify the output in dist/ looks correct.

6. **Report**: Summarize what was done, what files were changed, and confirm the build passed.

Be specific when passing instructions to subagents — include relevant file paths and the context they need.`;

  for await (const message of query({
    prompt: orchestratorPrompt,
    options: {
      model: "claude-opus-4-6",
      cwd: PROJECT_ROOT,
      allowedTools: ["Read", "Glob", "Grep", "Agent"],
      permissionMode: "acceptEdits",
      maxTurns: 50,
      agents: {
        planner: {
          description: "Reads the existing codebase and produces a detailed implementation plan. Does not modify files.",
          prompt: `You are a senior software architect. Your job is to analyze the existing blog codebase and produce a clear, numbered, step-by-step implementation plan for the requested change. Read relevant source files before planning. Be specific about which files need to change and how. Do NOT modify any files — only read and plan.`,
          tools: ["Read", "Glob", "Grep"],
        },
        developer: {
          description: "Implements code changes by reading existing files and writing or editing them. Follows the plan provided by the orchestrator.",
          prompt: `You are an expert TypeScript developer. Implement the requested changes carefully. Always read a file before editing it. Follow the implementation plan exactly. Write clean, type-safe TypeScript. Do not add unnecessary features beyond what is asked.`,
          tools: ["Read", "Write", "Edit", "Bash", "Glob", "Grep"],
        },
        reviewer: {
          description: "Reviews code changes for correctness, TypeScript type safety, and edge cases. Does not modify files.",
          prompt: `You are a senior TypeScript code reviewer. Review the changed files for: correctness, TypeScript type errors, edge cases, HTML escaping, and consistency with the rest of the codebase. Report any issues clearly. Do NOT modify any files — only read and report.`,
          tools: ["Read", "Glob", "Grep"],
        },
        tester: {
          description: "Runs the blog build (npm run build) and checks that dist/ output is generated correctly.",
          prompt: `You are a QA engineer. Run \`npm run build\` in the project root to verify the blog builds successfully. Check that the expected output files exist in dist/. Report what was built and whether the build passed or failed.`,
          tools: ["Read", "Bash"],
        },
      },
    },
  })) {
    if ("result" in message) {
      console.log("\n=== Agent Team Result ===\n");
      console.log(message.result);
    } else if (message.type === "assistant") {
      // Stream orchestrator text output
      const textBlocks = (message.message?.content ?? []).filter(
        (b: { type: string }) => b.type === "text"
      );
      for (const block of textBlocks) {
        if ("text" in block && typeof block.text === "string") {
          process.stdout.write(block.text);
        }
      }
    } else if (message.type === "system" && "subtype" in message) {
      if (message.subtype === "init") {
        console.log(`Session: ${(message as { session_id?: string }).session_id ?? "unknown"}\n`);
      }
    }
  }
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});
