import { renderLayout } from "./layout.js";

export function renderAboutPage() {
  const content = `
    <main class="max-w-6xl mx-auto px-6 md:px-12 py-16 relative">

      <!-- Hero heading -->
      <div class="mb-16 border-b border-[#1d1c10] pb-8 text-center md:text-left">
        <div class="font-label text-[10px] uppercase tracking-[0.3em] text-secondary mb-4">Established MMXXVI — Volume I, Issue 0</div>
        <h1 class="font-headline text-5xl md:text-7xl font-bold text-on-surface leading-tight mb-6">On the Founding of This Gazette.</h1>
        <p class="font-handwriting text-secondary text-2xl -rotate-1 inline-block opacity-80">— A manifesto for the unhurried soul.</p>
      </div>

      <!-- Two-column layout -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">

        <!-- Essay column -->
        <article class="md:col-span-7 lg:col-span-8 space-y-8">
          <div class="text-lg leading-relaxed text-on-surface/90 drop-cap justified-text">
            Dear Reader, this Gazette was founded in the spring of 2026, not out of a desire for industry, but out of a profound exhaustion with it. We looked upon a world vibrating with the frantic energy of "productivity hacks" and "optimised workflows," and we found ourselves yearning for the silence of a dusty library or the aimless wandering of a city street at dawn. We founded this paper to demonstrate that the most productive thing one can do is, frequently, nothing at all.
          </div>
          <div class="text-lg leading-relaxed text-on-surface/90 justified-text">
            The Intellectual Vagrant does not lack for thought; rather, they possess an abundance of it that refuses to be harnessed for profit. We celebrate the tangential, the parenthetical, and the purely decorative. Our mission is to provide a digital sanctuary for those who still value the weight of a sentence over the speed of its delivery. Here, ink is digital but its soul remains heavy and wet. ❧
          </div>

          <!-- Illustration -->
          <div class="py-12 flex justify-center relative">
            <div class="absolute -top-4 left-1/2 -translate-x-1/2 font-handwriting text-secondary text-sm opacity-60 whitespace-nowrap">"The Editor in his Natural State"</div>
            <img
              class="w-full max-w-md grayscale opacity-90 border-b-2 border-outline-variant pb-4"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG4ppS0sJHCVRUg5IEr6Pql-i8KTj3w2jq0aeLnBukwgslSN9qw80_M-UsQw2dLUCO6ZT5mM1Kbji1YgDjCqalmhBN8mcQCDHrjXuuOh6TwI1BpiCMXquiaKpQayDhmVr8Uv6OE6PK_h5arLG3Bt6kEJhg98fiv6_RTcs79-VgyzovGNVofZXonn4MSVq9FQQJseZTL-FvwLeXNvzhpw_DtzdXpYHGvvGNtHFYNBfH4eF3BsisNLkw06pTXqwSC0qt8Se3Rap0m0A"
              alt="A Victorian editor resting on a park bench with a newspaper across his face"
            />
          </div>

          <div class="text-lg leading-relaxed text-on-surface/90 justified-text">
            To be idle is not to be empty. It is to be a vessel for the observations that others are too hurried to notice. It is the study of the way light hits a peeling brick wall, or the rhythm of a distant train. We invite you to sit with us. Put down your watch. Forget your deadlines. There is nothing to be gained here but the quiet dignity of a well-spent afternoon of total insignificance.
          </div>
        </article>

        <!-- Marginalia sidebar -->
        <aside class="md:col-span-5 lg:col-span-4 space-y-12" id="marginalia">

          <!-- Pull quote 1 -->
          <div class="bg-surface-container p-8 relative border-l-4 border-primary">
            <span class="material-symbols-outlined absolute -top-4 -left-4 text-primary text-4xl">format_quote</span>
            <blockquote class="font-headline italic text-xl text-on-surface-variant leading-snug">
              "I have spent most of the day putting in order a drawer full of silk stockings."
            </blockquote>
            <cite class="block mt-4 font-label text-xs uppercase tracking-widest text-on-surface">— Oscar Wilde</cite>
            <div class="font-handwriting text-secondary text-lg mt-4 border-t border-secondary/20 pt-2 rotate-1">
              *A full day's work, by any reasonable standard. — ed.*
            </div>
          </div>

          <!-- Hobo Code Legend -->
          <div class="border-2 border-dashed border-outline-variant p-6">
            <h4 class="font-label text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
              <span class="material-symbols-outlined text-sm">pentagon</span>
              Hobo Code Legend
            </h4>
            <ul class="space-y-4 font-body text-sm italic">
              <li class="flex items-start gap-3">
                <span class="font-label not-italic border border-on-surface px-1 flex-shrink-0">△</span>
                <span>Danger: Industry ahead. Turn back for the nearest park bench.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="font-label not-italic border border-on-surface px-1 flex-shrink-0">○</span>
                <span>All Clear: This establishment accepts philosophical currency.</span>
              </li>
            </ul>
          </div>

          <!-- Pull quote 2 -->
          <div class="p-8 border-t-2 border-b-2 border-double border-outline">
            <blockquote class="font-headline italic text-lg text-on-surface leading-snug">
              "The poet enjoys the incomparable privilege of being able to be himself or some one else, as he chooses."
            </blockquote>
            <cite class="block mt-2 font-label text-xs uppercase tracking-widest text-secondary">— Baudelaire</cite>
          </div>

          <!-- Marginalia note -->
          <div class="relative py-8">
            <div class="font-handwriting text-secondary text-xl -rotate-3 bg-[#e2beba]/10 p-4 border border-secondary/10">
              Note to the Reader: If you find yourself reading this too quickly, please close the window and stare at a wall for ten minutes before returning.
            </div>
          </div>

        </aside>
      </div>

      <!-- CTA -->
      <section class="mt-24 pt-16 border-t-4 border-double border-[#1d1c10] text-center">
        <h3 class="font-headline text-3xl font-bold mb-8">Shall we begin?</h3>
        <a href="/blog" class="ink-bleed text-on-primary font-label px-12 py-5 text-sm uppercase tracking-[0.2em] inline-block hover:opacity-90 transition-all active:scale-95">
          Enter the Archive
        </a>
        <div class="mt-8 font-handwriting text-on-surface/60 text-xl">No haste required. The ink is still drying.</div>
      </section>

    </main>
  `;

  return renderLayout({
    title: "The Idle Gazette — About",
    description: "A manifesto for the productively idle.",
    pathName: "/about",
    content,
  });
}
