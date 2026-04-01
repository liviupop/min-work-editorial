import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import matter from "gray-matter";
import { marked } from "marked";

import { formatLongDate, formatShortDate, getExcerpt, getReadingTime } from "./format.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const postsDirectory = path.resolve(__dirname, "../../content/posts");

marked.use({
  gfm: true,
  breaks: false,
});

export async function loadAllPosts() {
  const entries = await fs.readdir(postsDirectory, { withFileTypes: true });
  const posts = await Promise.all(
    entries
      .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
      .map((entry) => readPostFile(path.join(postsDirectory, entry.name))),
  );

  return posts.sort((left, right) => right.timestamp - left.timestamp);
}

export async function loadPostBySlug(slug) {
  const posts = await loadAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);

  if (index === -1) {
    return { post: null, previousPost: null, nextPost: null };
  }

  return {
    post: posts[index],
    previousPost: posts[index + 1] ?? null,
    nextPost: posts[index - 1] ?? null,
  };
}

async function readPostFile(filePath) {
  const raw = await fs.readFile(filePath, "utf8");
  const { data, content } = matter(raw);
  const slug = String(data.slug ?? path.basename(filePath, ".md"));
  const date = new Date(String(data.date));

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? data.excerpt ?? ""),
    excerpt: String(data.excerpt ?? getExcerpt(content)),
    category: String(data.category ?? "Essay"),
    author: String(data.author ?? "min.work"),
    image: String(data.image ?? ""),
    thumbnail: String(data.thumbnail ?? data.image ?? ""),
    imageAlt: String(data.imageAlt ?? data.title ?? slug),
    date: date.toISOString(),
    timestamp: date.getTime(),
    formattedDateShort: formatShortDate(date),
    formattedDateLong: formatLongDate(date),
    readingTime: getReadingTime(content),
    html: marked.parse(content),
  };
}
