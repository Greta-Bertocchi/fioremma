document.addEventListener("DOMContentLoaded", () => {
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

        const input = document.getElementById("siteSearchInput");
        const button = document.getElementById("siteSearchBtn");
        if (!input) return;

        function runSearch() {
          const query = input.value.trim().toLowerCase();
          if (!query) return;

          const matchedKey = Object.keys(keywordMap).find((key) =>
            query.includes(key)
          );

          const targetUrl = matchedKey
            ? keywordMap[matchedKey]
            : "fioremma-index.html#collections";

          const isHome =
            window.location.pathname.endsWith("fioremma-index.html") ||
            window.location.pathname === "/";

          if (targetUrl === "fioremma-index.html#collections" && isHome) {
            const collectionsSection = document.getElementById("collections");
            if (collectionsSection) {
              collectionsSection.scrollIntoView({ behavior: "smooth" });
              return;
            }
          }

          window.location.href = targetUrl;
        }

        input.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            runSearch();
          }
        });

        if (button) {
          button.addEventListener("click", runSearch);
        }
      });
