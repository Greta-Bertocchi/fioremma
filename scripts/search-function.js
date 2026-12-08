// Runs once the initial HTML document has been completely shown
document.addEventListener("DOMContentLoaded", () => {
  // Keyword map: pairs of search stems/keywords and target sections or stub pages
  const keywordMap = {
    bouquet: "fioremma-index.html#collections",
    bouquets: "fioremma-index.html#collections",
    collection: "fioremma-index.html#collections",
    plant: "fioremma-index.html#collections",
    plants: "fioremma-index.html#collections",
    piant: "fioremma-index.html#collections",
    rose: "fioremma-index.html#collections",
    roses: "fioremma-index.html#collections",
    wreath: "fioremma-index.html#workshop",
    workshop: "fioremma-index.html#workshop",
    event: "fioremma-index.html#workshop",
    service: "services-stub.html",
    wedding: "services-stub.html",
    gallery: "gallery-stub.html",
  };

  // Grabs the search input and submit button; exits early if the input is missing
  const input = document.getElementById("siteSearchInput");
  const button = document.getElementById("siteSearchBtn");
  if (!input) return;

  function runSearch() {
    // Normalizes input text (trims leading/trailing spaces and lowercases)
    const query = input.value.trim().toLowerCase();
    if (!query) return; // Stops the function if query is empty

    // First matching key in query (partial substring match)
    const matchedKey = Object.keys(keywordMap).find((key) =>
      query.includes(key)
    );

    // Mapped target or fallback to #collections
    const targetUrl = matchedKey
      ? keywordMap[matchedKey]
      : "fioremma-index.html#collections";

    // True when already on homepage
    const isHome =
      window.location.pathname.endsWith("fioremma-index.html") ||
      window.location.pathname === "/";

    // Smooth scroll in-page if already on home and target is #collections
    if (targetUrl === "fioremma-index.html#collections" && isHome) {
      const collectionsSection = document.getElementById("collections");
      if (collectionsSection) {
        collectionsSection.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    // Navigate to target URL/anchor
    window.location.href = targetUrl;
  }

  // Run search on Enter key
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runSearch();
    }
  });

  // Run search on button click
  if (button) {
    button.addEventListener("click", runSearch);
  }
});