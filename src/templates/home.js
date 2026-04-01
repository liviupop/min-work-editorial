import { escapeHtml } from "../lib/html.js";
import { renderLayout } from "./layout.js";
import { renderHomePostPreview, renderNewsletterSection } from "./components.js";

export function renderHomePage({ posts, newsletterState }) {
  const content = `
    <div class="site-shell home-page">
      <section class="home-hero">
        <div>
          <h1 class="home-title">
            Do less.
            <span class="accent-italic">Do it better.</span>
          </h1>
        </div>
        <div class="home-hero-aside">
          <p>
            A curation of high-end editorial experiences designed to force a pause
            in a world of constant motion.
          </p>
          <span class="hero-thread"></span>
        </div>
      </section>

      <section id="about" class="principles-grid" aria-label="Editorial principles">
        <article class="principle-feature">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqBzfsh4kAa3Bd-nlsH8qIMqrduu-30F9m4labJP9u7D0NR0XSm3_P9DhaMU4Teao1LeQtFeVRAnJcwjez7xOiMBIayZ7HtzDwuwOlLQftUocjbiOzDOv6fd606g7uDRfrG-xO--hTMP7o7o_qO8cZViXHlgQfjzq_JdfFe_Vng2ReiaCyE7PMBY_d6z5U6jLRdEOgfdUu-g--LrzdyTgi3EEPp70hA3x8H_cTsnkQ2dKomVdlF9SeM7X8AnBCOqictb_swluJ1UU"
            alt="Minimal desk, book, and ceramic cup in soft light"
          />
          <div class="principle-copy">
            <p class="section-kicker">Principle I</p>
            <h2>Minimum viable effort</h2>
            <p>
              Optimization is often a distraction from the essential. Find the
              smallest action that creates the deepest impact.
            </p>
          </div>
        </article>
        <article class="principle-card">
          <p class="section-kicker">Principle II</p>
          <h2>Systems over willpower</h2>
          <p>
            Willpower is finite. Build conditions that make the right choice
            feel inevitable.
          </p>
        </article>
        <article class="principle-card principle-card--dim">
          <p class="section-kicker">Principle III</p>
          <h2>Rest is productive</h2>
          <p>
            The space between the notes is what makes the music. True
            productivity requires silence.
          </p>
        </article>
      </section>

      ${renderNewsletterSection({
        heading: "The Monday Monograph",
        copy: "Weekly reflections on essentialism, craft, and the art of slowing down. Delivered every Monday morning.",
        source: "home",
        buttonLabel: "Join",
        pathName: "/",
        newsletterState,
      })}

      <section class="archive-preview">
        <div class="section-heading-row">
          <div>
            <h2 class="section-heading">Archive</h2>
            <span class="section-underline"></span>
          </div>
          <a class="section-link" href="/blog">View all entries</a>
        </div>
        <div class="post-preview-list">
          ${posts.map(renderHomePostPreview).join("")}
        </div>
      </section>
    </div>
  `;

  return renderLayout({
    title: "",
    description:
      "min.work is an editorial home for systems, essays, and slower work.",
    pathName: "/",
    content,
  });
}
