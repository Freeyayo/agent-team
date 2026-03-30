# TypeScript Conventions

- Module resolution is `NodeNext` — all local imports must use `.js` extensions (e.g. `import { Post } from "./types.js"`)
- `strict: true` is enabled — no implicit `any`, no loose null checks
- Use SDK-provided types instead of redefining equivalents (e.g. use `Anthropic.MessageParam`, not a custom interface)
- Prefer `const` over `let`; never use `var`
- Use `type` imports where no runtime value is needed: `import type { Post } from "./types.js"`
- Do not use `as unknown as X` casts — fix the type properly instead
- Target is `ES2022` — `async/await`, `??`, `?.`, `structuredClone` are all fine
