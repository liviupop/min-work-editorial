import { escapeHtml } from "../lib/html.js";
import { getNewsletterMessage } from "../lib/subscribers.js";

export function renderNewsletterSection({
  heading,
  copy,
  source,
  buttonLabel,
  pathName,
  newsletterState,
  eyebrow = "",
  compact = false,
}) {
  const message = getNewsletterMessage(newsletterState);

  return `
    <section id="newsletter" class="newsletter-section${compact ? " newsletter-section--compact" : ""}">
      <div>
        ${eyebrow ? `<p class="section-kicker">${escapeHtml(eyebrow)}</p>` : ""}
        <h2 class="newsletter-title">${escapeHtml(heading)}</h2>
        <p class="newsletter-copy">${escapeHtml(copy)}</p>
      </div>
      <form class="newsletter-form" action="/subscribe" method="post" data-newsletter-form>
        <input type="hidden" name="source" value="${escapeHtml(source)}" />
        <input type="hidden" name="redirectTo" value="${escapeHtml(pathName)}" />
        <div class="newsletter-row">
          <label class="sr-only" for="newsletter-email-${escapeHtml(source)}">Email address</label>
          <input
            id="newsletter-email-${escapeHtml(source)}"
            class="newsletter-input"
            name="email"
            type="email"
            placeholder="email@address.com"
            autocomplete="email"
            required
          />
          <button class="newsletter-button" type="submit">${escapeHtml(buttonLabel)}</button>
        </div>
        <p
          class="newsletter-feedback${message ? ` is-${message.tone}` : ""}"
          data-newsletter-feedback
        >${message ? escapeHtml(message.text) : ""}</p>
      </form>
    </section>
  `;
}

export function renderHomePostPreview(post, index) {
  const reverseClass = index % 2 === 1 ? " post-preview--reverse" : "";
  const number = String(index + 1).padStart(2, "0");

  return `
    <article class="post-preview${reverseClass}">
      <div class="post-preview-number">${number}</div>
      <a class="post-preview-media" href="/blog/${escapeHtml(post.slug)}">
        <img src="${escapeHtml(post.thumbnail)}" alt="${escapeHtml(post.imageAlt)}" />
      </a>
      <div class="post-preview-copy">
        <p class="post-meta">
          <span>${escapeHtml(post.formattedDateLong)}</span>
          <span>${escapeHtml(post.category)}</span>
        </p>
        <h3 class="post-preview-title">
          <a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a>
        </h3>
        <p class="post-preview-excerpt">${escapeHtml(post.excerpt)}</p>
        <a class="read-link" href="/blog/${escapeHtml(post.slug)}">Read entry</a>
      </div>
    </article>
  `;
}

export function renderArchiveListItem(post, hidden = false) {
  return `
    <article class="archive-item${hidden ? " archive-item--hidden" : ""}"${hidden ? ' data-archive-hidden hidden' : ""}>
      <div class="archive-item-meta">
        <span>${escapeHtml(post.formattedDateShort)}</span>
        <span>${escapeHtml(post.readingTime)}</span>
      </div>
      <div class="archive-item-copy">
        <h2 class="archive-item-title">
          <a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a>
        </h2>
        <p class="archive-item-excerpt">${escapeHtml(post.excerpt)}</p>
        <a class="read-link" href="/blog/${escapeHtml(post.slug)}">Read essay</a>
      </div>
    </article>
  `;
}
