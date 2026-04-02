import { escapeHtml } from "../lib/html.js";
import { renderLayout } from "./layout.js";
import { getPostHref, renderNewsletterSection } from "./components.js";

export function renderPostPage({ post, previousPost, nextPost, newsletterState }) {
  const previousLink = getNavigationLink({
    title: post.previousTitle,
    slug: post.previousSlug,
    fallback: previousPost,
  });

  const nextLink = getNavigationLink({
    title: post.nextTitle,
    slug: post.nextSlug,
    fallback: nextPost,
  });

  const archiveLinks = post.archiveLinks.length
    ? post.archiveLinks
    : [
        { title: "On the Elegance of the Typo", slug: "on-the-elegance-of-the-typo" },
        { title: "A Defense of the Long Lunch", slug: "a-defense-of-the-long-lunch" },
      ];

  const content = `
    <div class="max-w-[1200px] mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">

      <!-- Left sidebar -->
      <aside class="hidden lg:block lg:col-span-3 pt-48">
        <div class="sticky top-24 space-y-12">
          <div class="-rotate-2 bg-surface-container p-6 border-l-2 border-secondary/30 relative">
            <span class="ornament absolute -top-4 -left-2 text-4xl text-secondary/20">❧</span>
            <span class="font-handwriting text-secondary text-xl leading-tight block">
              ${escapeHtml(post.editorialNote || "This is the sentence that made me close my laptop for the day. — ed.")}
            </span>
          </div>
          <div class="font-label text-[10px] tracking-widest text-on-surface-variant/60 uppercase space-y-4">
            ${post.fieldNotes.map((note) => `<p class="border-b border-outline-variant/30 pb-2">${escapeHtml(note)}</p>`).join("")}
          </div>
        </div>
      </aside>

      <!-- Main article -->
      <article class="lg:col-span-6 max-w-[660px] mx-auto w-full">

        <!-- Header meta bar -->
        <header class="mb-12">
          <div class="flex justify-between items-center mb-8 border-y border-[#8B8370] py-2">
            <span class="font-label text-[11px] tracking-tighter">min.work</span>
            <span class="font-label text-[11px] tracking-widest uppercase">${escapeHtml(post.formattedDate)}</span>
            <span class="font-label text-[11px] flex items-center gap-1">
              <span class="material-symbols-outlined text-[14px]">${escapeHtml(post.icon)}</span>
              ${escapeHtml(post.readingTime)}
            </span>
          </div>
          <h1 class="text-5xl lg:text-6xl font-black text-on-surface leading-[1.1] mb-6 font-masthead uppercase">
            ${escapeHtml(post.title)}.
          </h1>
          <p class="text-2xl font-headline italic text-on-surface-variant mb-8 leading-relaxed">
            ${escapeHtml(post.subtitle || post.description)}
          </p>
          ${post.image ? `
          <div class="w-full h-[400px] bg-surface-container flex items-center justify-center mb-12 overflow-hidden border-double border-4 border-[#1d1c10]">
            <img
              class="mix-blend-multiply opacity-80 grayscale contrast-125 w-full h-full object-cover"
              src="${escapeHtml(post.image)}"
              alt="${escapeHtml(post.imageAlt)}"
            />
          </div>` : ""}
        </header>

        <!-- Body -->
        <section class="prose-gazette text-lg leading-relaxed text-on-surface">
          ${post.html}
        </section>

        ${post.pullQuote ? `
        <blockquote class="my-16 px-8 relative">
          <div class="absolute left-0 top-0 text-6xl text-secondary/20 font-serif">"</div>
          <p class="font-handwriting text-3xl text-secondary leading-tight py-4">
            ${escapeHtml(post.pullQuote)}${post.pullQuoteAuthor ? ` — ${escapeHtml(post.pullQuoteAuthor)}.` : ""}
          </p>
        </blockquote>` : ""}

        <div class="flex justify-center py-12 text-3xl text-primary opacity-50">❧ ❧ ❧</div>

        <!-- Newsletter CTA -->
        <section class="bg-surface-container-high p-8 border-4 border-double border-[#1d1c10] my-12">
          <h4 class="font-label text-xs tracking-[0.2em] uppercase mb-4 text-center">Join the Idle Ranks</h4>
          <p class="text-center italic font-headline mb-6 text-on-surface-variant">
            Receive our weekly broadsheet on the art of productive non-doing.
          </p>
          <form class="flex flex-col md:flex-row gap-0" action="/subscribe" method="post" data-newsletter-form>
            <input type="hidden" name="source" value="post:${escapeHtml(post.slug)}" />
            <input type="hidden" name="redirectTo" value="/blog/${escapeHtml(post.slug)}" />
            <input
              class="flex-grow bg-transparent border-0 border-b border-[#8B8370] focus:ring-0 focus:border-primary font-label text-xs px-0 py-2"
              name="email"
              type="email"
              placeholder="YOUR TELEGRAPH ADDRESS"
              autocomplete="email"
              required
            />
            <button class="bg-primary text-on-primary font-label text-xs tracking-widest px-8 py-3 uppercase hover:bg-surface-tint transition-colors" type="submit">
              SUBSCRIBE
            </button>
            <p class="newsletter-feedback w-full mt-2" data-newsletter-feedback></p>
          </form>
        </section>

        <!-- Prev / Next navigation -->
        <nav class="flex justify-between items-center py-8 border-t-4 border-double border-[#1d1c10]" aria-label="Dispatch navigation">
          ${previousLink
            ? `<a class="group" href="${escapeHtml(previousLink.href)}">
                <span class="font-label text-[10px] block opacity-50 uppercase mb-1">Previous Dispatch</span>
                <span class="font-headline italic text-lg group-hover:text-primary transition-colors">← ${escapeHtml(previousLink.title)}</span>
              </a>`
            : `<span></span>`}
          ${nextLink
            ? `<a class="group text-right" href="${escapeHtml(nextLink.href)}">
                <span class="font-label text-[10px] block opacity-50 uppercase mb-1">Next Dispatch</span>
                <span class="font-headline italic text-lg group-hover:text-primary transition-colors">${escapeHtml(nextLink.title)} →</span>
              </a>`
            : `<span></span>`}
        </nav>

      </article>

      <!-- Right sidebar -->
      <aside class="hidden lg:block lg:col-span-3 pt-12">
        <div class="space-y-12">

          <!-- Classification -->
          <div>
            <h5 class="font-label text-xs tracking-[0.2em] border-b-2 border-primary pb-2 mb-4 uppercase">Classification</h5>
            <div class="flex flex-wrap gap-2">
              ${post.classification.map((tag) => `<span class="bg-surface-container-highest px-3 py-1 text-[10px] font-label uppercase tracking-wider">${escapeHtml(tag)}</span>`).join("")}
            </div>
          </div>

          <!-- From the Archives -->
          <div class="bg-[#f3eeda] p-6 border border-outline-variant/50">
            <h5 class="font-label text-xs tracking-[0.2em] mb-4 uppercase">From the Archives</h5>
            <ul class="space-y-4">
              ${archiveLinks.map((link) => `
              <li class="border-b border-outline-variant/20 pb-2">
                <a class="font-headline italic text-sm hover:text-primary transition-colors" href="${getPostHref(link.slug)}">${escapeHtml(link.title)}</a>
              </li>`).join("")}
            </ul>
          </div>

          <!-- Marginalia -->
          ${post.marginalia ? `
          <div class="relative py-4">
            <div class="font-handwriting text-secondary text-xl -rotate-2 bg-[#e2beba]/10 p-4 border border-secondary/10 leading-tight">
              ${escapeHtml(post.marginalia)}
            </div>
          </div>` : ""}

        </div>
      </aside>

    </div>
  `;

  return renderLayout({
    title: `THE IDLE GAZETTE — ${post.title.toUpperCase()}`,
    description: post.subtitle || post.description,
    pathName: `/blog/${post.slug}`,
    content,
  });
}

function getNavigationLink({ title, slug, fallback }) {
  if (title) {
    return { title, href: slug ? `/blog/${slug}` : "#" };
  }

  if (!fallback) {
    return null;
  }

  return { title: fallback.title, href: `/blog/${fallback.slug}` };
}
