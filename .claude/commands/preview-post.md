Build the blog and open a specific post directly in the browser.

The post to preview is: $ARGUMENTS

Steps:
1. If no slug is provided, list available slugs from `posts/` and ask which to preview
2. Confirm `posts/{slug}.md` exists
3. Run `npm run build` and confirm it succeeds
4. Serve the `dist/` folder using Python's built-in HTTP server on port 8080 (run in background)
5. Tell the user to open http://localhost:8080/posts/{slug}/ in their browser
6. List all available post URLs for convenience
7. Remind them to stop the server with `taskkill /F /IM python.exe` when done
