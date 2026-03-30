import type { Post, SiteConfig } from "./types.js";

const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    font-size: 17px;
    line-height: 1.7;
    color: #1a1a1a;
    background: #fafafa;
    padding: 2rem 1rem;
  }
  .container { max-width: 720px; margin: 0 auto; }
  header { margin-bottom: 3rem; border-bottom: 2px solid #e5e5e5; padding-bottom: 1.5rem; }
  header h1 a { text-decoration: none; color: inherit; font-size: 1.8rem; font-weight: 700; }
  header p { color: #666; margin-top: 0.3rem; font-size: 0.95rem; }
  nav { margin-top: 0.75rem; }
  nav a { margin-right: 1.2rem; color: #555; text-decoration: none; font-size: 0.9rem; }
  nav a:hover { color: #000; }
  h1, h2, h3 { line-height: 1.3; }
  .post-list { list-style: none; }
  .post-list li { margin-bottom: 2.5rem; padding-bottom: 2.5rem; border-bottom: 1px solid #e5e5e5; }
  .post-list li:last-child { border-bottom: none; }
  .post-list h2 a { color: #1a1a1a; text-decoration: none; font-size: 1.3rem; }
  .post-list h2 a:hover { color: #0070f3; }
  .meta { font-size: 0.85rem; color: #888; margin: 0.3rem 0 0.6rem; }
  .description { color: #444; font-size: 0.97rem; }
  .tags { margin-top: 0.5rem; }
  .tag {
    display: inline-block;
    background: #eef2ff;
    color: #4f46e5;
    border-radius: 4px;
    padding: 0.1rem 0.55rem;
    font-size: 0.78rem;
    margin-right: 0.35rem;
    text-decoration: none;
  }
  .tag:hover { background: #e0e7ff; }
  article { background: #fff; border-radius: 8px; padding: 2.5rem; box-shadow: 0 1px 4px rgba(0,0,0,.06); }
  article h1 { font-size: 2rem; margin-bottom: 0.5rem; }
  article .meta { margin-bottom: 1.5rem; }
  article .body h2 { font-size: 1.4rem; margin: 2rem 0 0.75rem; }
  article .body h3 { font-size: 1.15rem; margin: 1.5rem 0 0.5rem; }
  article .body p { margin-bottom: 1rem; }
  article .body pre {
    background: #f4f4f5;
    border-radius: 6px;
    padding: 1rem 1.2rem;
    overflow-x: auto;
    margin-bottom: 1rem;
    font-size: 0.88rem;
    line-height: 1.5;
  }
  article .body code { font-family: "JetBrains Mono", "Fira Code", Menlo, monospace; }
  article .body :not(pre) > code {
    background: #f4f4f5;
    padding: 0.1rem 0.35rem;
    border-radius: 3px;
    font-size: 0.88em;
  }
  article .body ul, article .body ol { margin: 0 0 1rem 1.5rem; }
  article .body li { margin-bottom: 0.25rem; }
  article .body blockquote {
    border-left: 4px solid #e5e5e5;
    padding-left: 1rem;
    color: #555;
    margin: 1rem 0;
  }
  article .body a { color: #0070f3; }
  .back { display: inline-block; margin-bottom: 1.5rem; color: #555; text-decoration: none; font-size: 0.9rem; }
  .back:hover { color: #000; }
  .page-title { font-size: 1.6rem; font-weight: 700; margin-bottom: 2rem; }
  footer { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid #e5e5e5; color: #888; font-size: 0.85rem; text-align: center; }
`;

function layout(title: string, body: string, config: SiteConfig): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(config.description)}" />
  <style>${css}</style>
</head>
<body>
  <div class="container">
    <header>
      <h1><a href="/">${escHtml(config.title)}</a></h1>
      <p>${escHtml(config.description)}</p>
      <nav>
        <a href="/">Home</a>
        <a href="/rss.xml">RSS</a>
      </nav>
    </header>
    ${body}
    <footer>
      <p>&copy; ${new Date().getFullYear()} ${escHtml(config.author)}</p>
    </footer>
  </div>
</body>
</html>`;
}

function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

function renderTagLinks(tags: string[]): string {
  return tags.map(t => `<a class="tag" href="/tags/${encodeURIComponent(t)}/">${escHtml(t)}</a>`).join("");
}

export function renderIndex(posts: Post[], config: SiteConfig): string {
  const items = posts.map(p => `
    <li>
      <h2><a href="/posts/${escHtml(p.slug)}/">${escHtml(p.title)}</a></h2>
      <div class="meta">${formatDate(p.date)} · ${p.readingTime} min read</div>
      ${p.description ? `<p class="description">${escHtml(p.description)}</p>` : ""}
      <div class="tags">${renderTagLinks(p.tags)}</div>
    </li>`).join("\n");

  const body = `<ul class="post-list">${items}</ul>`;
  return layout(config.title, body, config);
}

export function renderPost(post: Post, config: SiteConfig): string {
  const body = `
    <a class="back" href="/">← All posts</a>
    <article>
      <h1>${escHtml(post.title)}</h1>
      <div class="meta">${formatDate(post.date)} · ${post.readingTime} min read</div>
      <div class="tags" style="margin-bottom:1.5rem">${renderTagLinks(post.tags)}</div>
      <div class="body">${post.content}</div>
    </article>`;
  return layout(`${post.title} — ${config.title}`, body, config);
}

export function renderTag(tag: string, posts: Post[], config: SiteConfig): string {
  const items = posts.map(p => `
    <li>
      <h2><a href="/posts/${escHtml(p.slug)}/">${escHtml(p.title)}</a></h2>
      <div class="meta">${formatDate(p.date)} · ${p.readingTime} min read</div>
      ${p.description ? `<p class="description">${escHtml(p.description)}</p>` : ""}
    </li>`).join("\n");

  const body = `
    <a class="back" href="/">← All posts</a>
    <div class="page-title">Posts tagged: <span class="tag" style="font-size:1rem">${escHtml(tag)}</span></div>
    <ul class="post-list">${items}</ul>`;
  return layout(`Tag: ${tag} — ${config.title}`, body, config);
}

export function renderRss(posts: Post[], config: SiteConfig): string {
  const items = posts.slice(0, 20).map(p => `
  <item>
    <title>${escHtml(p.title)}</title>
    <link>${config.baseUrl}/posts/${p.slug}/</link>
    <guid>${config.baseUrl}/posts/${p.slug}/</guid>
    <pubDate>${new Date(p.date).toUTCString()}</pubDate>
    <description>${escHtml(p.description)}</description>
  </item>`).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escHtml(config.title)}</title>
    <link>${config.baseUrl}</link>
    <description>${escHtml(config.description)}</description>
    <atom:link href="${config.baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;
}
