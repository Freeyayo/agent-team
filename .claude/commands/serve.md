Build the blog and serve it locally so the user can preview it in a browser.

Steps:
1. Run `npm run build` and confirm it succeeds
2. Serve the `dist/` folder using Python's built-in HTTP server: `python -m http.server 8080` (run in background)
3. Tell the user the site is live at http://localhost:8080 and list the pages available:
   - `/` — index
   - `/posts/{slug}/` — individual posts
   - `/tags/{tag}/` — tag pages
   - `/rss.xml` — RSS feed
4. Remind them to stop the server with `taskkill /F /IM python.exe` when done
