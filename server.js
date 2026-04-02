import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { loadAllPosts, loadPostBySlug } from "./src/lib/posts.js";
import { addSubscriber } from "./src/lib/subscribers.js";
import { renderAboutPage } from "./src/templates/about.js";
import { renderBlogIndexPage } from "./src/templates/blog-index.js";
import { renderHomePage } from "./src/templates/home.js";
import { renderNotFoundPage } from "./src/templates/not-found.js";
import { renderPostPage } from "./src/templates/post.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", async (req, res, next) => {
  try {
    const posts = await loadAllPosts();
    res.type("html").send(
      renderHomePage({
        posts,
        newsletterState: getNewsletterState(req),
      }),
    );
  } catch (error) {
    next(error);
  }
});

app.get("/about", (req, res) => {
  res.type("html").send(renderAboutPage());
});

app.get("/blog", async (req, res, next) => {
  try {
    const posts = await loadAllPosts();
    res.type("html").send(
      renderBlogIndexPage({
        posts,
        newsletterState: getNewsletterState(req),
      }),
    );
  } catch (error) {
    next(error);
  }
});

app.get("/blog/:slug", async (req, res, next) => {
  try {
    const { post, previousPost, nextPost } = await loadPostBySlug(req.params.slug);

    if (!post) {
      res.status(404).type("html").send(renderNotFoundPage());
      return;
    }

    res.type("html").send(
      renderPostPage({
        post,
        previousPost,
        nextPost,
        newsletterState: getNewsletterState(req),
      }),
    );
  } catch (error) {
    next(error);
  }
});

app.post("/subscribe", handleSubscribe);
app.post("/api/subscribe", handleSubscribe);

app.use((req, res) => {
  res.status(404).type("html").send(renderNotFoundPage());
});

app.use((error, req, res, next) => {
  console.error(error);

  if (res.headersSent) {
    next(error);
    return;
  }

  const state = error.newsletterState ?? "error";

  if (expectsJson(req)) {
    res.status(error.statusCode ?? 500).json({
      ok: false,
      state,
      message: error.message ?? "Unexpected server error.",
    });
    return;
  }

  res.redirect(withNewsletterState("/", state));
});

app.listen(port, () => {
  console.log(`min.work is available at http://localhost:${port}`);
});

async function handleSubscribe(req, res, next) {
  const redirectTo = normalizeRedirectTarget(req.body.redirectTo);

  try {
    const result = await addSubscriber({
      email: req.body.email,
      source: req.body.source,
    });

    if (expectsJson(req)) {
      res.json({
        ok: true,
        state: result.newsletterState,
        message: result.message,
      });
      return;
    }

    res.redirect(withNewsletterState(redirectTo, result.newsletterState));
  } catch (error) {
    if (expectsJson(req)) {
      res.status(error.statusCode ?? 500).json({
        ok: false,
        state: error.newsletterState ?? "error",
        message: error.message ?? "Something went wrong.",
      });
      return;
    }

    res.redirect(withNewsletterState(redirectTo, error.newsletterState ?? "error"));
  }
}

function expectsJson(req) {
  return req.path.startsWith("/api/") || req.get("accept")?.includes("application/json");
}

function getNewsletterState(req) {
  if (typeof req.query.newsletter !== "string") {
    return "";
  }

  return req.query.newsletter;
}

function normalizeRedirectTarget(target) {
  if (typeof target !== "string" || !target.startsWith("/")) {
    return "/";
  }

  return target;
}

function withNewsletterState(target, state) {
  const url = new URL(target, "http://localhost");
  url.searchParams.set("newsletter", state);
  return `${url.pathname}${url.search}`;
}
