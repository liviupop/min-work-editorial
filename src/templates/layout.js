import { escapeHtml } from "../lib/html.js";

const TAILWIND_CONFIG = `tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "outline": "#8e706d",
        "primary-fixed-dim": "#ffb4ac",
        "surface-bright": "#fff9e5",
        "secondary": "#395f94",
        "secondary-fixed": "#d5e3ff",
        "surface-container-lowest": "#ffffff",
        "error-container": "#ffdad6",
        "on-secondary-fixed": "#001c3b",
        "tertiary-fixed-dim": "#cfc6b0",
        "outline-variant": "#e2beba",
        "inverse-on-surface": "#f6f1dd",
        "on-primary-container": "#ffc8c2",
        "error": "#ba1a1a",
        "inverse-surface": "#323123",
        "secondary-container": "#9ec2fe",
        "surface-dim": "#dfdac7",
        "on-tertiary-container": "#dfd5bf",
        "surface-variant": "#e7e3cf",
        "secondary-fixed-dim": "#a7c8ff",
        "surface": "#fff9e5",
        "on-error": "#ffffff",
        "primary-container": "#b22222",
        "primary-fixed": "#ffdad6",
        "surface-container-high": "#ede8d5",
        "on-secondary-container": "#284f83",
        "on-background": "#1d1c10",
        "surface-container-highest": "#e7e3cf",
        "tertiary-fixed": "#ece2cb",
        "on-error-container": "#93000a",
        "on-tertiary": "#ffffff",
        "inverse-primary": "#ffb4ac",
        "on-primary": "#ffffff",
        "on-surface-variant": "#5a403e",
        "on-primary-fixed-variant": "#92030f",
        "on-primary-fixed": "#410003",
        "on-secondary": "#ffffff",
        "tertiary-container": "#635c4b",
        "on-secondary-fixed-variant": "#1e477b",
        "on-tertiary-fixed-variant": "#4c4636",
        "primary": "#8f000d",
        "surface-tint": "#b52424",
        "on-tertiary-fixed": "#201b0e",
        "background": "#fff9e5",
        "surface-container": "#f3eeda",
        "surface-container-low": "#f9f4e0",
        "tertiary": "#4b4534",
        "on-surface": "#1d1c10"
      },
      fontFamily: {
        "headline": ["Libre Baskerville", "serif"],
        "body": ["Newsreader", "serif"],
        "label": ["Space Grotesk", "sans-serif"],
        "masthead": ["Playfair Display SC", "serif"],
        "handwriting": ["Caveat", "cursive"]
      },
      borderRadius: {"DEFAULT": "0px", "lg": "0px", "xl": "0px", "full": "9999px"},
    },
  },
}`;

export function renderLayout({ title, description, pathName, content }) {
  const pageTitle = title || "THE IDLE GAZETTE — min.work";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display+SC:wght@400;700;900&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,700;1,6..72,400&family=Space+Grotesk:wght@700&family=Caveat&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <script id="tailwind-config">${TAILWIND_CONFIG}</script>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body class="bg-background text-on-surface font-body">
  <header class="flex flex-col items-center w-full pt-6 pb-2 px-8 bg-[#fff9e5] border-b-4 border-double border-[#1d1c10] sticky top-0 z-50">
    <div class="w-full flex justify-between items-center mb-4">
      <button class="flex items-center" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle>
        <span class="material-symbols-outlined text-primary">menu</span>
      </button>
      <a href="/">
        <h1 class="text-4xl font-black text-[#B22222] tracking-[0.15em] font-masthead uppercase">THE IDLE GAZETTE</h1>
      </a>
      <span class="material-symbols-outlined text-primary">search</span>
    </div>
    <nav class="w-full flex justify-center gap-8 py-2 border-t border-[#1d1c10]/10" aria-label="Primary">
      <a class="font-label text-xs tracking-widest uppercase transition-colors duration-300 px-3 py-1 ${navActive(pathName, "/blog")}" href="/blog">Dispatches</a>
      <a class="font-label text-xs tracking-widest uppercase transition-colors duration-300 px-3 py-1 ${navActive(pathName, "/about")}" href="/about">Essays</a>
      <a class="font-label text-xs tracking-widest uppercase opacity-80 hover:bg-[#f3eeda] transition-colors duration-300 px-3 py-1" href="/about#marginalia">Marginalia</a>
      <a class="font-label text-xs tracking-widest uppercase opacity-80 hover:bg-[#f3eeda] transition-colors duration-300 px-3 py-1" href="/#newsletter">Chronicle</a>
    </nav>
    <div id="mobile-menu" hidden data-mobile-menu class="w-full flex flex-col gap-4 py-4 border-t border-[#1d1c10]/10 mt-2">
      <a class="font-label text-xs tracking-widest uppercase opacity-80" href="/blog">Dispatches</a>
      <a class="font-label text-xs tracking-widest uppercase opacity-80" href="/about">Essays</a>
      <a class="font-label text-xs tracking-widest uppercase opacity-80" href="/about#marginalia">Marginalia</a>
      <a class="font-label text-xs tracking-widest uppercase opacity-80" href="/#newsletter">Chronicle</a>
    </div>
  </header>
  <main>${content}</main>
  <footer class="flex flex-col md:flex-row justify-between items-center py-12 px-12 w-full gap-8 bg-[#dfdac7] border-t-2 border-[#8B8370]">
    <div class="flex flex-col gap-2">
      <span class="text-lg font-bold text-[#1A1A1A] font-masthead tracking-widest uppercase">THE IDLE GAZETTE</span>
      <p class="font-body italic text-sm opacity-70">MDCCCLXXXIV — All Rights Reserved for the Productively Idle</p>
    </div>
    <div class="flex gap-8 flex-wrap justify-center">
      <a class="font-label uppercase tracking-widest text-[11px] font-bold text-[#1A1A1A] hover:text-[#B22222] transition-all" href="/about">Hobo Code Legend</a>
      <a class="font-label uppercase tracking-widest text-[11px] font-bold text-[#1A1A1A] hover:text-[#B22222] transition-all" href="/about#marginalia">Notice to Readers</a>
      <a class="font-label uppercase tracking-widest text-[11px] font-bold text-[#1A1A1A] hover:text-[#B22222] transition-all" href="/blog">The Classifieds</a>
      <a class="font-label uppercase tracking-widest text-[11px] font-bold text-[#1A1A1A] hover:text-[#B22222] transition-all" href="/blog">Archives</a>
    </div>
    <div class="flex items-center gap-4 opacity-50">
      <span class="material-symbols-outlined">coffee</span>
      <span class="material-symbols-outlined">edit_note</span>
    </div>
  </footer>
  <script type="module" src="/app.js"></script>
</body>
</html>`;
}

function navActive(pathName, target) {
  return pathName.startsWith(target)
    ? "text-[#B22222] border-b-2 border-[#B22222] font-bold"
    : "text-[#1A1A1A] opacity-80 hover:bg-[#f3eeda]";
}
