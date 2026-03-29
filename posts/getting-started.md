---
title: Getting Started with the Agent Team
date: 2026-01-15
tags: [agents, ai, typescript]
description: How to use the agent team to autonomously evolve this blog with AI-powered subagents.
---

# Getting Started with the Agent Team

This blog comes with an agent team that can implement new features autonomously. Here's how
to use it.

## How It Works

The agent team uses an orchestrator + subagent pattern:

1. **Planner** — reads the codebase and produces a step-by-step plan
2. **Developer** — implements the plan by editing files
3. **Reviewer** — checks for correctness and issues
4. **Tester** — runs the build to verify everything works

## Running a Task

```bash
npm run agent "Add a reading time estimate to each post"
```

The orchestrator coordinates all four subagents and reports the result.

## Example Tasks

- `"Add dark mode support"`
- `"Add pagination to the index page"`
- `"Add a post count badge to each tag"`
- `"Generate an Open Graph image meta tag for each post"`

## Tips

- Make sure `ANTHROPIC_API_KEY` is set in your environment.
- Subagents run with `permissionMode: "acceptEdits"` so they can write files without prompts.
- Check the `dist/` folder after the agent finishes to see the updated output.
