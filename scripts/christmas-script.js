const COOKIE_NAME = "fioremma_christmas";
const THEME_CLASS = "season-christmas";

//Tells the browser user preference for Christmas mode and stores it for 30 days (or clear ot if diabled)
function setCookie(enabled) {
  const days = enabled ? 30 : 0;
  const maxAge = days * 24 * 60 * 60;
  document.cookie = `${COOKIE_NAME}=${enabled ? "1" : "0"}; max-age=${maxAge}; path=/; SameSite=Lax`;
}

// Read the cookie and return true if it was "1", otherwise false
function getCookie() {
  const cookies = document.cookie.split("; ");
  for (const item of cookies) {
    const [key, value] = item.split("=");
    if (key === COOKIE_NAME) {
      return value === "1";
    }
  }
  return false;
}

// Activate or deactivate the class on the body and update the button text
function applyChristmasMode(enabled) {
  document.body.classList.toggle(THEME_CLASS, enabled);

  const btn = document.getElementById("christmasBtn");
  if (btn) {
    btn.setAttribute("aria-pressed", String(enabled));
    btn.textContent = enabled ? "Christmas Mode: ON" : "Christmas Mode: OFF";
  }
}

// When the page is ready, restore the choice and link the button click
document.addEventListener("DOMContentLoaded", () => {
  const isSavedOn = getCookie();
  applyChristmasMode(isSavedOn);

  const btn = document.getElementById("christmasBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      const nextState = !document.body.classList.contains(THEME_CLASS);
      applyChristmasMode(nextState);
      setCookie(nextState);

      // Scrolls smoothly to the beginning of the page on click
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  }
});