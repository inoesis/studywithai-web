import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  html: string;
}

const DIR = path.join(process.cwd(), "content/blog");
const REQUIRED = ["title", "description", "date"] as const;

/** A post is `---\nkey: value\n---\n<markdown>`. Throws (failing the build) on a bad file. */
export function parsePost(slug: string, raw: string): Post {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(
    raw.replace(/\r\n/g, "\n"),
  );
  if (!m)
    throw new Error(`content/blog/${slug}.md: missing --- front matter ---`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  for (const key of REQUIRED) {
    if (!meta[key]) throw new Error(`content/blog/${slug}.md: missing ${key}`);
  }
  return {
    slug,
    title: meta.title,
    description: meta.description,
    date: meta.date,
    // No sanitizing: posts are files in this repo, written by us, never user input.
    html: marked(m[2], { async: false }) as string,
  };
}

/** Every post, newest first. Read at build time (the blog pages are static). */
export function getPosts(): Post[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) =>
      parsePost(f.slice(0, -3), fs.readFileSync(path.join(DIR, f), "utf8")),
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
