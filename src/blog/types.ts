export interface Post {
  slug: string;
  title: string;
  date: string; // ISO date string, e.g. "2026-01-01"
  tags: string[];
  description: string;
  content: string; // rendered HTML
  rawContent: string; // raw markdown body
  readingTime: number;
}

export interface SiteConfig {
  title: string;
  description: string;
  baseUrl: string;
  author: string;
}
