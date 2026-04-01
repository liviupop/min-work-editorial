const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const newsletterMessages = {
  joined: "You are on the list. The next essay will land in your inbox.",
  exists: "You are already subscribed. Thanks for staying close to the work.",
  invalid: "Please enter a valid email address.",
  error: "Something slipped. Please try the form again in a moment.",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (
      request.method === "POST" &&
      (url.pathname === "/subscribe" || url.pathname === "/api/subscribe")
    ) {
      return handleSubscribe(request, env, url);
    }

    return env.ASSETS.fetch(request);
  },
};

async function handleSubscribe(request, env, url) {
  const expectsJson =
    url.pathname.startsWith("/api/") ||
    request.headers.get("accept")?.includes("application/json");

  try {
    const payload = await parsePayload(request);
    const normalizedEmail = String(payload.email ?? "").trim().toLowerCase();

    if (!emailPattern.test(normalizedEmail)) {
      return buildFailureResponse({
        expectsJson,
        state: "invalid",
        message: newsletterMessages.invalid,
        redirectTo: payload.redirectTo,
      });
    }

    const key = `subscriber:${normalizedEmail}`;
    const existing = await env.SUBSCRIBERS.get(key);

    if (existing) {
      return buildSuccessResponse({
        expectsJson,
        state: "exists",
        message: newsletterMessages.exists,
        redirectTo: payload.redirectTo,
      });
    }

    await env.SUBSCRIBERS.put(
      key,
      JSON.stringify({
        email: normalizedEmail,
        source: String(payload.source ?? "site").trim() || "site",
        createdAt: new Date().toISOString(),
      }),
    );

    return buildSuccessResponse({
      expectsJson,
      state: "joined",
      message: newsletterMessages.joined,
      redirectTo: payload.redirectTo,
    });
  } catch (error) {
    return buildFailureResponse({
      expectsJson,
      state: "error",
      message: newsletterMessages.error,
      redirectTo: "/",
      status: 500,
    });
  }
}

async function parsePayload(request) {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return request.json();
  }

  const formData = await request.formData();
  return Object.fromEntries(formData.entries());
}

function buildSuccessResponse({ expectsJson, state, message, redirectTo }) {
  if (expectsJson) {
    return jsonResponse({ ok: true, state, message });
  }

  return Response.redirect(withNewsletterState(redirectTo, state), 303);
}

function buildFailureResponse({
  expectsJson,
  state,
  message,
  redirectTo,
  status = 400,
}) {
  if (expectsJson) {
    return jsonResponse({ ok: false, state, message }, status);
  }

  return Response.redirect(withNewsletterState(redirectTo, state), 303);
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
    },
  });
}

function withNewsletterState(target, state) {
  const safeTarget = typeof target === "string" && target.startsWith("/") ? target : "/";
  const url = new URL(safeTarget, "https://min.work");
  url.searchParams.set("newsletter", state);
  return `${url.pathname}${url.search}`;
}
