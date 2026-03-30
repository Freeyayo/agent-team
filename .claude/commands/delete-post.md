Delete a blog post by slug and rebuild the site.

The post to delete is: $ARGUMENTS

Steps:
1. Confirm the slug was provided — if not, list available slugs from `posts/` and ask which to delete
2. Check that `posts/{slug}.md` exists — if not, say so and stop
3. Ask the user to confirm deletion before proceeding (show the post title from its frontmatter)
4. Delete the file `posts/{slug}.md`
5. Run `npm run build` and confirm it succeeded
6. Tell the user the post was deleted and the site was rebuilt
