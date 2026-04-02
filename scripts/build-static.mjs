import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { renderAboutPage } from "../src/templates/about.js";
import { loadAllPosts } from "../src/lib/posts.js";
import { renderBlogIndexPage } from "../src/templates/blog-index.js";
import { renderHomePage } from "../src/templates/home.js";
import { renderNotFoundPage } from "../src/templates/not-found.js";
import { renderPostPage } from "../src/templates/post.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const publicDir = path.join(rootDir, "public");

await fs.rm(distDir, { recursive: true, force: true });
await fs.mkdir(distDir, { recursive: true });
await fs.cp(publicDir, distDir, { recursive: true });

const posts = await loadAllPosts();

await writeHtml("index.html", renderHomePage({ posts, newsletterState: "" }));
await writeHtml("about/index.html", renderAboutPage());
await writeHtml("404.html", renderNotFoundPage());
await writeHtml("blog/index.html", renderBlogIndexPage({ posts, newsletterState: "" }));

for (const [index, post] of posts.entries()) {
  const previousPost = posts[index + 1] ?? null;
  const nextPost = posts[index - 1] ?? null;

  await writeHtml(
    `blog/${post.slug}/index.html`,
    renderPostPage({
      post,
      previousPost,
      nextPost,
      newsletterState: "",
    }),
  );
}

console.log(`Built ${posts.length + 4} HTML files into ${distDir}`);

async function writeHtml(relativePath, html) {
  const filePath = path.join(distDir, relativePath);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, html, "utf8");
}
