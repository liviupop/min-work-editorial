import { renderLayout } from "./layout.js";

export function renderNotFoundPage() {
  const content = `
    <section class="site-shell not-found">
      <p class="section-kicker">404</p>
      <h1>The page drifted out of the archive.</h1>
      <p>
        The link may be old, or the piece may not have been published yet.
        Start again from the archive.
      </p>
      <a class="nav-cta" href="/blog">Back to writing</a>
    </section>
  `;

  return renderLayout({
    title: "Not found",
    description: "The requested page could not be found.",
    pathName: "/404",
    content,
  });
}
