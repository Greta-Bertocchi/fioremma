document.addEventListener("DOMContentLoaded", function () {
  const carousel = document.getElementById("collectionsCarousel");
  if (!carousel) return;

  const carouselInner = carousel.querySelector(".carousel-inner");
  if (!carouselInner) return;

  // Salviamo le card nell'ordine originale del tuo HTML
  const allCards = Array.from(carouselInner.querySelectorAll(".collection-card"));
  let currentMode = null;

  function buildCarousel() {
    const isMobile = window.innerWidth <= 768;
    const mode = isMobile ? "mobile" : "desktop";

    if (mode === currentMode) return;
    currentMode = mode;

    const bsInstance = bootstrap.Carousel.getInstance(carousel);
    if (bsInstance) {
      bsInstance.dispose();
    }

    carouselInner.innerHTML = "";
    const cardsPerSlide = isMobile ? 1 : 4;

    for (let i = 0; i < allCards.length; i += cardsPerSlide) {
      const slide = document.createElement("div");
      slide.className = "carousel-item" + (i === 0 ? " active" : "");

      const container = document.createElement("div");
      container.className = "collections-container";

      // Mantiene la classe usata nella seconda slide su desktop
      if (!isMobile && i >= 4) {
        container.classList.add("collections-container--four");
      }

      allCards.slice(i, i + cardsPerSlide).forEach((card) => {
        container.appendChild(card);
      });

      slide.appendChild(container);
      carouselInner.appendChild(slide);
    }

    new bootstrap.Carousel(carousel, {
      interval: false,
      ride: false,
      touch: true
    });
  }

  buildCarousel();
  window.addEventListener("resize", buildCarousel);
});