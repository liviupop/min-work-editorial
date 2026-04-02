const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.hidden = expanded;
  });
}

document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
  const feedback = form.querySelector("[data-newsletter-feedback]");
  const submitButton = form.querySelector("button[type='submit']");
  const originalLabel = submitButton?.textContent ?? "Join";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!submitButton || !feedback) {
      form.submit();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Posting...";
    feedback.className = "newsletter-feedback";
    feedback.textContent = "Preparing your dispatch...";

    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      feedback.className = `newsletter-feedback is-${result.ok ? "success" : "error"}`;
      feedback.textContent = result.message;

      if (response.ok) {
        form.reset();
      }
    } catch (error) {
      feedback.className = "newsletter-feedback is-error";
      feedback.textContent = "Network trouble. Please try again in a moment.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalLabel;
    }
  });
});

const loadMoreButton = document.querySelector("[data-load-more]");

if (loadMoreButton) {
  loadMoreButton.addEventListener("click", () => {
    document.querySelectorAll("[data-archive-hidden]").forEach((item) => {
      item.hidden = false;
      item.removeAttribute("data-archive-hidden");
    });

    loadMoreButton.remove();
  });
}
