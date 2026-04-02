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
}) {
  const message = getNewsletterMessage(newsletterState);

  return `
    <section id="newsletter" class="max-w-xl mx-auto mb-24 px-6">
      <div class="border-[4px] border-double border-on-background p-10 bg-surface-container relative overflow-hidden">
        <div class="absolute -top-4 -right-4 w-12 h-12 border-b border-l border-on-background bg-background rotate-45"></div>
        <h2 class="font-label text-sm tracking-widest text-center uppercase mb-6 border-b border-on-background/20 pb-2">${escapeHtml(heading)}</h2>
        <div class="font-body mb-8 italic text-center">"${escapeHtml(copy)}"</div>
        <form class="flex flex-col gap-6" action="/subscribe" method="post" data-newsletter-form>
          <input type="hidden" name="source" value="${escapeHtml(source)}" />
          <input type="hidden" name="redirectTo" value="${escapeHtml(pathName)}" />
          <div class="flex flex-col">
            <label class="font-label text-[10px] uppercase tracking-[0.2em] mb-1" for="nl-email-${escapeHtml(source)}">${escapeHtml(eyebrow || "Electronic Post")}</label>
            <input
              id="nl-email-${escapeHtml(source)}"
              class="bg-transparent border-0 border-b border-on-surface/40 focus:ring-0 focus:border-primary px-0 font-body text-lg italic w-full"
              name="email"
              type="email"
              placeholder="your@stationary.com"
              autocomplete="email"
              required
            />
          </div>
          <button class="w-full ink-bleed text-on-primary font-label py-4 tracking-[0.3em] uppercase hover:opacity-90 transition-opacity" type="submit">${escapeHtml(buttonLabel)}</button>
          <p class="newsletter-feedback${message ? ` is-${message.tone}` : ""}" data-newsletter-feedback>${message ? escapeHtml(message.text) : ""}</p>
        </form>
        <p class="text-[9px] font-label text-center mt-6 opacity-40 tracking-widest">MDCCCLXXXIV — POST PAID IN THE CITY OF LONDON</p>
      </div>
    </section>
  `;
}

export function renderDispatchItem(post, { hidden = false } = {}) {
  const hiddenAttributes = hidden ? " data-archive-hidden hidden" : "";

  return `
    <article class="group flex flex-col md:flex-row justify-between items-start md:items-center py-8 border-b border-on-background hover:bg-surface-container transition-all px-2"${hiddenAttributes}>
      <div class="mb-4 md:mb-0 max-w-xl">
        <span class="font-label text-xs uppercase tracking-widest text-primary mb-2 block">${escapeHtml(post.formattedDate)}</span>
        <h3 class="text-2xl font-headline font-bold mb-2">
          <a href="/blog/${escapeHtml(post.slug)}">${escapeHtml(post.title)}</a>
        </h3>
        <p class="font-body italic text-on-surface/70 text-base">${escapeHtml(post.excerpt)}</p>
      </div>
      <div class="flex items-center gap-6 flex-shrink-0">
        <span class="material-symbols-outlined text-on-surface/40">${escapeHtml(post.icon)}</span>
        <span class="font-label text-sm tracking-widest uppercase">${escapeHtml(post.readingTime)}</span>
        <a href="/blog/${escapeHtml(post.slug)}" aria-label="Read ${escapeHtml(post.title)}">
          <span class="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_right_alt</span>
        </a>
      </div>
    </article>
  `;
}

export function getPostHref(slug) {
  return slug ? `/blog/${escapeHtml(slug)}` : "#";
}
