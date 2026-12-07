// Runs once the initial HTML document has been completely shown
document.addEventListener("DOMContentLoaded", () => {
  // Maps search keywords/stems to target sections or subpages
  const keywordMap = {
          bouquet: "fioremma-index.html#collections",
          bouquets: "fioremma-index.html#collections",
          collection: "fioremma-index.html#collections",
          plant: "fioremma-index.html#collections",
          plants: "fioremma-index.html#collections",
          piant: "fioremma-index.html#collections",
          rose: "fioremma-index.html#collections",
          roses: "fioremma-index.html#collections",
          wreath: "fioremma-index.html#events",
          workshop: "fioremma-index.html#events",
          event: "fioremma-index.html#events",
          service: "services.html",
          wedding: "services.html",
          gallery: "gallery.html",
        };

        // Grabs the search input and submit button; exits early if the input is missing
        const input = document.getElementById("siteSearchInput");
        const button = document.getElementById("siteSearchBtn");
        if (!input) return;

  /*
   * Reads the user's query, finds the first matching keyword in `keywordMap`
   * (falling back to `#collections`), and either smooth-scrolls in place or navigates.
   */
        function runSearch() {
        // Normalizes input text and aborts if empty
    const query = input.value.trim().toLowerCase();
    if (!query) return;

    // Finds the first mapped keyword contained inside the user's query
    const matchedKey = Object.keys(keywordMap).find((key) =>
      query.includes(key)
    );

    // Resolves destination URL; defaults to the Collections section on unmatched queries
    const targetUrl = matchedKey
      ? keywordMap[matchedKey]
      : "fioremma-index.html#collections";

    // Checks whether the user is already on the home page
    const isHome =
      window.location.pathname.endsWith("fioremma-index.html") ||
      window.location.pathname === "/";

    // Smooth-scrolls directly to #collections instead of reloading when already on home
    if (targetUrl === "fioremma-index.html#collections" && isHome) {
      const collectionsSection = document.getElementById("collections");
      if (collectionsSection) {
        collectionsSection.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    // Navigates to the matched page or anchor
    window.location.href = targetUrl;
  }

  // Triggers search on Enter key and prevents default form/key behavior
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runSearch();
    }
  });

  // Triggers search when clicking the search button
  if (button) {
    button.addEventListener("click", runSearch);
  }
});