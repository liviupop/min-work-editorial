import { renderLayout } from "./layout.js";
import { renderArchiveListItem, renderNewsletterSection } from "./components.js";

export function renderBlogIndexPage({ posts, newsletterState }) {
  const visiblePostCount = 4;
  const content = `
    <div class="site-shell archive-page">
      <section class="archive-hero">
        <div>
          <p class="archive-hero-label">Archive</p>
        </div>
        <div class="archive-hero-copy">
          <h1>Writing</h1>
          <p>
            Essays on minimalism, purposeful work, and the digital monograph.
            Curated thoughts for the intentional professional.
          </p>
        </div>
      </section>

      <section class="archive-list" aria-label="Blog archive">
        ${posts
          .map((post, index) => renderArchiveListItem(post, index >= visiblePostCount))
          .join("")}
      </section>

      ${
        posts.length > visiblePostCount
          ? `<div class="catalogue-note">
              <button class="archive-load-more" type="button" data-load-more>
                Load more entries
              </button>
            </div>`
          : ""
      }

      ${renderNewsletterSection({
        heading: "Stay informed",
        copy: "Get our monthly digest on minimalism and digital craft delivered to your inbox. No spam, just substance.",
        source: "archive",
        buttonLabel: "Join the fold",
        pathName: "/blog",
        newsletterState,
        compact: true,
      })}
    </div>
  `;

  return renderLayout({
    title: "Writing",
    description:
      "Browse the min.work archive: essays on quieter systems, better work, and editorial product design.",
    pathName: "/blog",
    content,
  });
}
