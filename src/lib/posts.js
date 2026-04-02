import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import matter from "gray-matter";
import { marked } from "marked";

import { formatGazetteDate, formatIssueDate, getExcerpt, getReadingTime } from "./format.js";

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
    subtitle: String(data.subtitle ?? ""),
    description: String(data.description ?? data.excerpt ?? ""),
    excerpt: String(data.excerpt ?? getExcerpt(content)),
    category: String(data.category ?? data.section ?? "Dispatches"),
    section: String(data.section ?? data.category ?? "Dispatches"),
    author: String(data.author ?? "min.work"),
    image: String(data.image ?? ""),
    thumbnail: String(data.thumbnail ?? data.image ?? ""),
    imageAlt: String(data.imageAlt ?? data.title ?? slug),
    date: date.toISOString(),
    timestamp: date.getTime(),
    formattedDate: formatGazetteDate(date),
    issueDate: formatIssueDate(date),
    readingTime: String(data.readingTime ?? getReadingTime(content)),
    icon: String(data.icon ?? "article"),
    homeFeatured: Boolean(data.homeFeatured ?? false),
    homeOrder: Number(data.homeOrder ?? Number.MAX_SAFE_INTEGER),
    classification: normalizeStringArray(data.classification),
    fieldNotes: normalizeStringArray(data.fieldNotes),
    editorialNote: String(data.editorialNote ?? ""),
    marginalia: String(data.marginalia ?? ""),
    pullQuote: String(data.pullQuote ?? ""),
    pullQuoteAuthor: String(data.pullQuoteAuthor ?? ""),
    previousTitle: String(data.previousTitle ?? ""),
    previousSlug: String(data.previousSlug ?? ""),
    nextTitle: String(data.nextTitle ?? ""),
    nextSlug: String(data.nextSlug ?? ""),
    archiveLinks: normalizeLinkArray(data.archiveLinks),
    html: marked.parse(content),
  };
}

function normalizeStringArray(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((entry) => String(entry)).filter(Boolean);
}

function normalizeLinkArray(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((entry) => {
      if (typeof entry === "string") {
        return { title: entry, slug: "" };
      }

      if (!entry || typeof entry !== "object") {
        return null;
      }

      return {
        title: String(entry.title ?? ""),
        slug: String(entry.slug ?? ""),
      };
    })
    .filter((entry) => entry && entry.title);
}
