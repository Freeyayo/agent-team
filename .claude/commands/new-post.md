Create a new blog post in the `posts/` directory.

The post details are: $ARGUMENTS

Steps:
1. Derive a lowercase kebab-case slug from the title (e.g. "My First Post" → `my-first-post`)
2. Create `posts/{slug}.md` with this frontmatter format:
   ```
   ---
   title: <title>
   date: <today's date in YYYY-MM-DD>
   tags: [<relevant tags>]
   description: <one sentence summary>
   ---
   ```
3. Write a short but meaningful post body in Markdown (3–5 paragraphs or sections) that matches the title and description
4. Confirm the file was created and show its full path
