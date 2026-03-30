Deploy the built site in `dist/` to GitHub Pages.

Steps:
1. Run `npm run build` and confirm it succeeds before deploying
2. Check that a `gh-pages` branch exists locally or on the remote:
   - If not, create it: `git worktree add /tmp/gh-pages gh-pages` (or init a new orphan branch)
3. Copy the contents of `dist/` into the `gh-pages` branch root
4. Commit with message: `deploy: $(date +%Y-%m-%d)`
5. Push the `gh-pages` branch to origin: `git push origin gh-pages`
6. Tell the user the site is being deployed and will be live shortly at:
   `https://{github-username}.github.io/{repo-name}/`
   (derive from `git remote get-url origin`)
7. If any step fails, show the error and stop — do not push partial output
