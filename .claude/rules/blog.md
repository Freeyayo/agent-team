---
paths:
  - "src/blog/**/*.ts"
  - "posts/**/*.md"
---

# Blog Module Rules

## Templates (`templates.ts`)
- Always escape user-facing strings with `escHtml()` before inserting into HTML
- Templates return plain `string` — no framework, no JSX
- Inline CSS only — no external stylesheet files
- All href values for tag pages must use `encodeURIComponent(tag)` to handle special characters

## Builder (`builder.ts`)
- Post slug is derived from the filename (minus `.md`) — never from frontmatter
- `dist/` is gitignored — never commit generated output
- Always call `ensureDir()` before writing a file
- `loadPosts()` must return posts sorted by date descending
- `buildSite()` is the single entry point — keep side effects out of module scope (except the final `buildSite()` call)

## Types (`types.ts`)
- `Post.date` is always a `YYYY-MM-DD` ISO string — normalise it in `loadPosts()`, never trust raw frontmatter
- `Post.tags` is always `string[]` — default to `[]` if missing from frontmatter
- `Post.content` is rendered HTML; `Post.rawContent` is the original Markdown body

## Posts (Markdown)
- Frontmatter must include: `title`, `date`, `tags`, `description`
- `date` format: `YYYY-MM-DD`
- `tags` format: YAML array, e.g. `[typescript, blog]`
- Slug (filename) must be lowercase kebab-case with no spaces
