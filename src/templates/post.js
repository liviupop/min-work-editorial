import { escapeHtml } from "../lib/html.js";
import { renderLayout } from "./layout.js";
import { renderNewsletterSection } from "./components.js";

export function renderPostPage({ post, previousPost, nextPost, newsletterState }) {
  const content = `
    <article class="site-shell essay-page">
      <div class="essay-shell">
        <header class="essay-header">
          <p class="essay-label">${escapeHtml(post.category)}</p>
          <h1 class="essay-title">${escapeHtml(post.title)}</h1>
          <p class="essay-summary">${escapeHtml(post.description)}</p>
          <div class="essay-meta">
            <span>${escapeHtml(post.formattedDateLong)}</span>
            <span>${escapeHtml(post.readingTime)}</span>
            <span>${escapeHtml(post.author)}</span>
          </div>
        </header>

        <figure class="essay-figure">
          <img class="essay-hero" src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt)}" />
          <figcaption class="essay-caption">Fig. 1 — A frame for quiet attention.</figcaption>
        </figure>

        <div class="prose">${post.html}</div>

        ${renderNewsletterSection({
          heading: "Enjoyed this?",
          copy: "Subscribe for more essays on intentional work, design philosophy, and the texture of modern craft.",
          source: `post:${post.slug}`,
          buttonLabel: "Join",
          pathName: `/blog/${post.slug}`,
          newsletterState,
          compact: true,
        })}

        <nav class="essay-pager" aria-label="Essay pagination">
          ${
            previousPost
              ? `<a class="pager-link" href="/blog/${escapeHtml(previousPost.slug)}">
                  <span>Previous essay</span>
                  <strong>${escapeHtml(previousPost.title)}</strong>
                </a>`
              : '<span class="pager-link pager-link--empty"></span>'
          }
          ${
            nextPost
              ? `<a class="pager-link pager-link--align-end" href="/blog/${escapeHtml(nextPost.slug)}">
                  <span>Newer essay</span>
                  <strong>${escapeHtml(nextPost.title)}</strong>
                </a>`
              : '<span class="pager-link pager-link--empty"></span>'
          }
        </nav>
      </div>
    </article>
  `;

  return renderLayout({
    title: post.title,
    description: post.description,
    pathName: `/blog/${post.slug}`,
    content,
  });
}
