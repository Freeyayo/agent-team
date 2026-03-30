---
paths:
  - "src/agents/**/*.ts"
---

# Agent Team Rules

## Model
- Do NOT hardcode a model name in `query()` options — let the CLI default handle it (CodeMie SSO uses its own model aliases that differ from Anthropic's public IDs)

## Permissions
- Orchestrator: `allowedTools: ["Read", "Glob", "Grep", "Agent"]` — must include `"Agent"` to spawn subagents
- `permissionMode: "acceptEdits"` allows the developer subagent to write files without prompts
- Never use `permissionMode: "bypassPermissions"` unless explicitly requested

## Subagent responsibilities (do not mix)
| Subagent | Can modify files? | Can run shell? |
|----------|-------------------|----------------|
| planner  | No                | No             |
| developer| Yes               | Yes            |
| reviewer | No                | No             |
| tester   | No                | Yes (build only)|

## Orchestrator prompt
- Always pass `PROJECT_ROOT` so subagents know where the codebase is
- Instruct subagents to read files before editing them
- The pipeline order is fixed: plan → implement → review → (fix?) → test → report

## Safety
- Set `maxTurns: 50` to prevent runaway loops
- The tester subagent should only run `npm run build` — not arbitrary shell commands
