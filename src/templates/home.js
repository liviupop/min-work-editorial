import { renderLayout } from "./layout.js";
import { renderDispatchItem, renderNewsletterSection } from "./components.js";

export function renderHomePage({ posts, newsletterState }) {
  const featuredPosts = posts
    .filter((post) => post.homeFeatured)
    .sort((left, right) => left.homeOrder - right.homeOrder);

  const dispatches = featuredPosts.length > 0 ? featuredPosts : posts.slice(0, 3);

  const content = `
    <div class="max-w-6xl mx-auto px-6 py-12">

      <!-- Proclamation header -->
      <header class="text-center mb-20 relative">
        <div class="border-[1px] border-on-background p-1 inline-block mb-6">
          <div class="border-[3px] border-double border-on-background px-12 py-8">
            <h2 class="text-lg md:text-xl font-masthead tracking-[0.3em] mb-2">min.work THE IDLE GAZETTE · est. 2026</h2>
            <p class="font-body italic text-on-surface/80 max-w-md mx-auto">"For those who suspect that doing less might be the whole point."</p>
          </div>
        </div>
        <div class="mt-4 absolute -right-4 top-1/2 -rotate-3 hidden lg:block max-w-[200px]">
          <p class="font-handwriting text-secondary leading-tight">Dedicated to the memory of Zacharias Lichter, who did nothing, brilliantly.</p>
        </div>
      </header>

      <!-- Lead article -->
      <article class="mb-24">
        <div class="border-y-4 border-double border-on-background py-10 mb-8">
          <h1 class="text-4xl md:text-7xl font-masthead text-center leading-tight mb-4 px-4">
            <span class="text-primary block text-2xl mb-2 font-label tracking-widest opacity-80">LEAD STORY</span>
            ON THE VIRTUES OF THE THREE-TASK CEILING
          </h1>
          <p class="text-center font-body italic text-xl text-on-surface/70">A system for those who believe forty-seven items is a cry for help.</p>
        </div>
        <div class="newspaper-cols font-body text-lg leading-relaxed text-on-surface">
          <p class="mb-6 drop-cap">The modern cult of the hustle assumes that value is a linear function of kinetic energy. We are told that a day well spent is a day exhausted, a ledger filled with tasks crossed out in a fever of productivity. But we at the Gazette propose a different metric: the density of the meaningful. The three-task ceiling is not a limitation; it is an architectural necessity. By capping our commitments, we invite the possibility of depth.</p>
          <p class="mb-6">When the list is infinite, each item becomes a ghost. We touch them lightly, afraid that lingering too long on a single problem will leave the others cold. The result is a life of frantic skimming. ❧ But when we commit to only three, we can afford the luxury of the pause. We can look at a problem until it yields, rather than moving on because the clock demands it. It is the difference between a brisk walk through a museum and sitting for an hour before a single Caravaggio.</p>
          <div class="my-8 flex justify-center py-4 bg-surface-container">
            <img
              alt="An idle figure resting on a bench beneath a generous tree"
              class="mix-blend-multiply opacity-80 max-w-sm w-full grayscale"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdHFwVJ4qmbBgidY4697fZQPzTc5KD1S1XoLMRw59YzX0zamYTCheMC4Li5CQso6r60muF1_C0cGwlcY24YvXtBCDOIPhtZd-VYFSjWZqlUv1khBiyimuAY9kXdvzmzg7_LBEJZV1lCOui4t8saABXVxPYfHh57H6a8pfTCVt3w2vzhXaXrBoCemuxg5CbexyaHpBm3GVLvKwknXEeNwhtpOGf15o8L35vwQ6d8sLD_CdzmmG7nAlswytZtaQ3tpBZWmZssY7-JHo"
            />
          </div>
          <p class="mb-6">Critics will call this laziness. We call it stewardship. A resource is not infinite simply because it is intangible. Our attention is the only true currency we possess, and yet we spend it as if we were heirs to an inexhaustible fortune. ❧ To limit one's tasks is to acknowledge one's mortality. It is a radical act of honesty in an age of digital delusion. By choosing three, we choose what matters.</p>
          <p class="mb-6">The remaining forty-four items that haunt your planner are likely not tasks at all, but anxieties disguised as obligations. Let them wait. Or better yet, let them wither. The world will not stop spinning because you failed to answer an email that could have been a sentence, or a meeting that should have been a silence. ❧</p>
        </div>
      </article>

      <!-- Three Principles -->
      <section class="mb-24 grid grid-cols-1 md:grid-cols-3 gap-12 relative">
        <div class="col-span-full border-t border-on-background mb-8 flex justify-center">
          <span class="bg-background px-4 -mt-3 font-label text-xs tracking-widest uppercase">The Three Principles of Idleness</span>
        </div>
        <div class="text-center">
          <span class="font-masthead text-4xl block mb-4 text-on-surface/30">I.</span>
          <h3 class="font-headline text-xl font-bold mb-4 uppercase tracking-wider">Minimum Viable Effort</h3>
          <p class="font-body text-on-surface/80">Perform only what is necessary to sustain the structure. Perfectionism is a form of procrastination for the soul.</p>
        </div>
        <div class="text-center">
          <span class="font-masthead text-4xl block mb-4 text-on-surface/30">II.</span>
          <h3 class="font-headline text-xl font-bold mb-4 uppercase tracking-wider">Systems Over Willpower</h3>
          <p class="font-body text-on-surface/80">Design your life so that doing nothing is the path of least resistance. Friction is the enemy of the idle.</p>
        </div>
        <div class="text-center">
          <span class="font-masthead text-4xl block mb-4 text-on-surface/30">III.</span>
          <h3 class="font-headline text-xl font-bold mb-4 uppercase tracking-wider">Rest is Productive</h3>
          <p class="font-body text-on-surface/80">The soil needs to lie fallow to be fertile. The mind requires the void to generate the spark.</p>
        </div>
        <div class="absolute -bottom-16 left-1/2 -translate-x-1/2 w-full max-w-lg">
          <p class="font-handwriting text-secondary text-2xl text-center">
            "To do nothing at all is the most difficult thing in the world"
            <span class="block text-sm mt-1">— Oscar Wilde</span>
          </p>
        </div>
      </section>

      <!-- Dispatches -->
      <section class="mt-32 mb-24">
        <h2 class="font-masthead text-3xl mb-12 tracking-widest border-b border-on-background pb-4 text-center">DISPATCHES FROM THE IDLE</h2>
        <div class="border-t border-on-background">
          ${dispatches.map((post) => renderDispatchItem(post)).join("")}
        </div>
        <div class="text-center mt-8">
          <a class="font-label text-xs tracking-widest uppercase border-b border-primary text-primary hover:opacity-70 transition-opacity" href="/blog">Visit the full archive</a>
        </div>
      </section>

      ${renderNewsletterSection({
        heading: "Notice to the Productively Idle",
        copy: "A gazette arrives each Friday at the hour of two. No charge. No obligation. No hustle. Delivered directly to your digital letterbox for quiet contemplation.",
        source: "home",
        buttonLabel: "Subscribe",
        pathName: "/",
        newsletterState,
        eyebrow: "Electronic Post",
      })}

    </div>
  `;

  return renderLayout({
    title: "THE IDLE GAZETTE — min.work",
    description: "A digital broadsheet for the productively idle.",
    pathName: "/",
    content,
  });
}
