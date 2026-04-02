import { renderLayout } from "./layout.js";
import { renderDispatchItem, renderNewsletterSection } from "./components.js";

export function renderBlogIndexPage({ posts, newsletterState }) {
  const visiblePostCount = 4;
  const content = `
    <div class="max-w-6xl mx-auto px-6 py-12">

      <!-- Archive header -->
      <header class="mb-16 border-b border-[#1d1c10] pb-8">
        <div class="font-label text-[10px] uppercase tracking-[0.3em] text-secondary mb-4">Archive Ledger</div>
        <h1 class="font-masthead text-5xl md:text-6xl font-black text-on-surface leading-tight mb-4">The Dispatch Ledger</h1>
        <p class="font-body italic text-on-surface/70 text-lg max-w-xl">
          Field reports, marginalia, and broadsheets from the productively idle.
          Read them slowly, and linger wherever the ink looks freshest.
        </p>
      </header>

      <!-- Post list -->
      <section class="border-t border-on-background mb-12" aria-label="Gazette archive">
        ${posts.map((post, index) => renderDispatchItem(post, { hidden: index >= visiblePostCount })).join("")}
      </section>

      ${posts.length > visiblePostCount
        ? `<div class="text-center mb-16">
            <button class="font-label text-xs tracking-widest uppercase border border-on-background px-8 py-3 hover:bg-surface-container transition-colors" type="button" data-load-more>
              Load more entries
            </button>
          </div>`
        : ""}

      ${renderNewsletterSection({
        heading: "Notice to Readers",
        copy: "Receive the weekly broadsheet on the art of productive non-doing, delivered with no urgency and less sincerity than your average newsletter popup.",
        source: "archive",
        buttonLabel: "Subscribe",
        pathName: "/blog",
        newsletterState,
        eyebrow: "Telegraph Address",
      })}

    </div>
  `;

  return renderLayout({
    title: "THE IDLE GAZETTE — Dispatches & Essays",
    description: "Browse the Gazette archive of dispatches, marginalia, and idling essays.",
    pathName: "/blog",
    content,
  });
}
