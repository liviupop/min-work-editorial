import { escapeHtml } from "../lib/html.js";

export function renderLayout({ title, description, pathName, content }) {
  const pageTitle = title ? `${title} | min.work` : "min.work";

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(pageTitle)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body>
    <header class="site-header">
      <div class="site-shell nav-row">
        <a class="brand" href="/">min.work</a>
        <button
          class="menu-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="mobile-menu"
          data-menu-toggle
        >
          Menu
        </button>
        <nav class="site-nav" aria-label="Primary">
          <a class="${navLinkClass(pathName, "/")} nav-link" href="/#about">About</a>
          <a class="${navLinkClass(pathName, "/blog")} nav-link" href="/blog">Blog</a>
          <a class="nav-cta" href="#newsletter">Subscribe</a>
        </nav>
      </div>
      <div class="mobile-menu" id="mobile-menu" hidden data-mobile-menu>
        <div class="site-shell mobile-menu-inner">
          <a class="${navLinkClass(pathName, "/")} nav-link" href="/#about">About</a>
          <a class="${navLinkClass(pathName, "/blog")} nav-link" href="/blog">Blog</a>
          <a class="nav-cta" href="#newsletter">Subscribe</a>
        </div>
      </div>
    </header>
    <main>${content}</main>
    <footer class="site-footer">
      <div class="site-shell footer-inner">
        <div>
          <p class="footer-brand">min.work</p>
          <p class="footer-note">&copy; 2026 min.work. All rights reserved.</p>
        </div>
        <div class="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="/blog">Archive</a>
        </div>
      </div>
    </footer>
    <script type="module" src="/app.js"></script>
  </body>
</html>`;
}

function navLinkClass(pathName, target) {
  if (target === "/") {
    return pathName === "/" ? "is-active" : "";
  }

  return pathName.startsWith(target) ? "is-active" : "";
}
