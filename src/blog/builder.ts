import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import matter from "gray-matter";
import { marked } from "marked";
import type { Post, SiteConfig } from "./types.js";
import { renderIndex, renderPost, renderTag, renderRss } from "./templates.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../../");

const config: SiteConfig = {
  title: "My Blog",
  description: "A personal blog about technology, code, and ideas.",
  baseUrl: "https://example.com",
  author: "Blog Author",
};

function ensureDir(dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
}

function writeFile(filePath: string, content: string): void {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, "utf-8");
  console.log(`  wrote ${path.relative(ROOT, filePath)}`);
}

function calculateReadingTime(rawContent: string): number {
  const words = rawContent.trim().split(/\s+/).filter(w => w.length > 0);
  const minutes = Math.ceil(words.length / 200);
  return Math.max(1, minutes);
}

function loadPosts(): Post[] {
  const postsDir = path.join(ROOT, "posts");
  if (!fs.existsSync(postsDir)) {
    console.warn("posts/ directory not found — no posts to build.");
    return [];
  }

  const files = fs.readdirSync(postsDir).filter(f => f.endsWith(".md"));

  return files
    .map(file => {
      const raw = fs.readFileSync(path.join(postsDir, file), "utf-8");
      const { data, content: rawContent } = matter(raw);
      const slug = path.basename(file, ".md");

      const title = String(data.title ?? slug);
      const date = data.date
        ? new Date(data.date).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0];
      const tags: string[] = Array.isArray(data.tags) ? data.tags.map(String) : [];
      const description = String(data.description ?? "");
      const content = marked(rawContent) as string;

      return { slug, title, date, tags, description, content, rawContent, readingTime: calculateReadingTime(rawContent) };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function buildSite(): void {
  const dist = path.join(ROOT, "dist");
  console.log("Building site...");

  const posts = loadPosts();
  console.log(`Found ${posts.length} post(s).`);

  // index
  writeFile(path.join(dist, "index.html"), renderIndex(posts, config));

  // individual posts
  for (const post of posts) {
    writeFile(path.join(dist, "posts", post.slug, "index.html"), renderPost(post, config));
  }

  // tag pages
  const tagMap = new Map<string, Post[]>();
  for (const post of posts) {
    for (const tag of post.tags) {
      if (!tagMap.has(tag)) tagMap.set(tag, []);
      tagMap.get(tag)!.push(post);
    }
  }
  for (const [tag, tagPosts] of tagMap) {
    writeFile(path.join(dist, "tags", tag, "index.html"), renderTag(tag, tagPosts, config));
  }

  // RSS
  writeFile(path.join(dist, "rss.xml"), renderRss(posts, config));

  console.log("Done.");
}

buildSite();
