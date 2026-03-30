Check all posts in `posts/` for frontmatter and content issues.

Steps:
1. Read every `.md` file in `posts/`
2. For each post, check:
   - Required frontmatter fields are present: `title`, `date`, `tags`, `description`
   - `date` is a valid YYYY-MM-DD date and not in the future
   - `tags` is a non-empty array
   - `title` and `description` are non-empty strings
   - The post body (below frontmatter) is not empty
   - No broken markdown image references (![...](...) where the path doesn't exist locally)
3. Report results:
   - List each issue as: `posts/{filename}.md: <issue description>`
   - If no issues found, confirm all posts are valid
4. Print a summary: X posts checked, Y issues found
