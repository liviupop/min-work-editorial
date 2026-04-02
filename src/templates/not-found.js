import { renderLayout } from "./layout.js";

export function renderNotFoundPage() {
  const content = `
    <div class="max-w-2xl mx-auto px-6 py-24 text-center">
      <span class="font-label text-xs tracking-[0.3em] uppercase text-secondary block mb-6">404</span>
      <h1 class="font-masthead text-5xl font-black text-on-surface mb-6">This dispatch has slipped into the margins.</h1>
      <p class="font-body italic text-on-surface/70 text-lg mb-12">
        The compositor may have misplaced the plate. Start again from the archive and proceed without alarm.
      </p>
      <a href="/blog" class="ink-bleed text-on-primary font-label px-10 py-4 text-sm uppercase tracking-[0.2em] inline-block hover:opacity-90 transition-all">
        Return to the archive
      </a>
    </div>
  `;

  return renderLayout({
    title: "THE IDLE GAZETTE — Lost Dispatch",
    description: "The requested dispatch could not be found.",
    pathName: "/404",
    content,
  });
}
