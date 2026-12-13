# FiorEmma — Botanical Artisanry in Bareggio
### Web Communication Exam — Project & Technical Presentation

**Author:** Greta Bertocchi

---

## Project Overview

A modular, seasonal website for **FiorEmma**, an independent floral boutique founded in 2025 by **Emma** and **Raffaella** in Bareggio (Milan).

<p align="center">
  <img src="pitch-deck/images/shop.jpeg" alt="FiorEmma shop" width="55%" />
</p>

---

## From Instagram to Digital Boutique

- **Context:** Active Instagram community around seasonal blooms and shop life.
- **Limit:** Social grids lack structured info on **workshops, bouquets, and bookings**.
- **Goal:** Build an interactive web hub matching the boutique's calm identity.

<p align="center">
  <img src="pitch-deck/images/fioremma-instagram.jpeg" alt="FiorEmma Instagram profile" width="32%" />
</p>

---

## Visual Identity: Palette & Typography

- **Base:** Warm ivory (`#FAF8F5`) and deep botanical green (`#3C4A43`)
- **Supporting:** Sage green (`#96BEA0`) and soft floral tones (`#D9A2A9`)
- **Accent:** Terracotta (`#C85A32`) for highlights, tags, and pullquotes
- **Fonts:** **Playfair Display**, **Cormorant Garamond**, **Special Elite**, and **IBM Plex Mono**

| Color Palette | Typography |
| :---: | :---: |
| <img src="pitch-deck/images/color-palette.png" alt="FiorEmma Color Palette" width="100%" /> | <img src="pitch-deck/images/typography.png" alt="FiorEmma Typography" width="100%" /> |

---

## Brand Context: Mission, Vision & Values

- **Mission:** Turn flower arrangements into lasting everyday memories with artisanal care.
- **Vision:** Become a recognizable botanical hub near Milan while keeping local warmth.
- **Values:** Craft over mass production; clear, accessible interaction.

<p align="center">
  <img src="pitch-deck/images/fioremma-moodboard.png" alt="FiorEmma Moodboard" width="55%" />
</p>

---

## Website Architecture & User Flow

Modular structure:

`index.html` anchors and stub views (`services-stub.html`, `gallery-stub.html`, `booking-stub.html`).

- **Shared Foundation:** Header, footer, scripts, WhatsApp API, palette, Flexbox & CSS Grid layout, newsletter confirmation
- **1. Atmosphere (`Hero` + `Philosophy`):** Full-viewport desktop video + gradient overlay
- **2. Craft (`Workshop` + `Collections`):** Hover image-swap cards + desktop carousel / mobile `scroll-snap`
- **3. Action (`Reviews` + `Contacts` + `Stubs`):** Social proof, contacts, and dedicated sub-views

<div align="center">
**High affordance for an elevated user experience**
</div>
---

## Header, Hero & Navigation

- **Header:** Single-row Flexbox on desktop; 3-column CSS Grid & drawer at `≤ 1024px`; `sticky` + `.scrolled` on scroll via JS
- **Hero:** Full-viewport video on desktop; `min-height: auto` + gradient overlay for mobile legibility
- **Sections & Stubs:** Bootstrap 5 carousels (`#collectionsCarousel`, `#reviewsCarousel`), hover image swaps, and consistent stub pages

---

## Design & Responsiveness

- **≤ 1024px:** 3-column header grid and collapsible menu
- **≤ 768px:** Stacked sections and mobile spacing
- **≤ 576px:** Compact contact layout

| Desktop Layout (`> 1024px`) | Mobile Layout (`≤ 768px`) |
| :---: | :---: |
| <img src="pitch-deck/images/desktop-view.png" alt="Desktop layout view" width="100%" /> | <img src="pitch-deck/images/mobile-view.png" alt="Mobile layout view" width="62%" /> |

---

## Responsive Breakpoints: Tablet (`≤ 1024px`)

<p align="center">
  <img src="pitch-deck/images/media-query-screen.png" alt="Media query 1024px" width="75%" /><br />
  <em>Media query <code>≤ 1024px</code>: 3-column header grid and collapsible navigation drawer</em>
</p>

---

## Responsive Breakpoints: Mobile (`≤ 768px` & `≤ 576px`)

| Breakpoint `≤ 768px` | Breakpoint `≤ 576px` |
| :---: | :---: |
| <img src="pitch-deck/images/media-query-screen-768.png" alt="Media query 768px" width="100%" /> | <img src="pitch-deck/images/media-query-screen-576.png" alt="Media query 576px" width="100%" /> |
| *Stacked layout and adjusted spacing* | *Compact contact and footer layout* |

---

## JavaScript for User Interactivity

- **Forms:** Validation, `preventDefault()`, and timed alerts for newsletter & booking
- **Seasonal Theme:** `body.season-christmas` toggle persisted for 30 days via cookie
- **Dynamic UI:** Scroll-triggered `.scrolled` header and instant site search

| Scroll-Triggered Header (`.scrolled`) | Booking Validation & Confirmation |
| :---: | :---: |
| <img src="pitch-deck/images/header-scrolled-screen.png" alt="Header scrolled JavaScript code" width="100%" /> | <img src="pitch-deck/images/booking-submit-screen.png" alt="Booking form validation and confirmation code" width="100%" /> |

---

## User Testing & UX Fix 1: Christmas Scroll

- **Testing:** Observed tasks with family and friends across devices.
- **Problem:** Switching theme from the footer left the updated hero out of view.
- **Fix:** Smooth automatic scroll to top (`prefers-reduced-motion` aware).

<p align="center">
  <img src="pitch-deck/images/scrolling-code.png" alt="Scroll behaviour" width="65%" />
</p>

---

## UX Fix 2: Gallery Carousel Arrows

- **Problem:** in (`.gallery-stub`) controls overlapped floral photos with low contrast
- **Solution:** Moved arrows outside frame (`.fioremma-carousel`) with dark high-contrast styling

| Before (CSS Controls) | After (External High-Contrast Controls) |
| :---: | :---: |
| <img src="pitch-deck/images/before-code-arrows.png" alt="Gallery carousel before styling the external controls" width="100%" /> | <img src="pitch-deck/images/after-code-arrows.png" alt="Gallery carousel after moving arrows outside and updating contrast" width="100%" /> |

---

## UX Fix 2: Visual Results

| Before Transformation | After Transformation |
| :---: | :---: |
| <img src="pitch-deck/images/before-arrows.png" alt="Before transformation" width="80%" /> | <img src="pitch-deck/images/after-arrows.png" alt="After transformation" width="100%" /> |

---

## Omnichannel Ecosystem

- **Instagram:** Reels, posts, and stories tracked via Meta Business Suite.
- **Direct Contact:** WhatsApp API and newsletter for bookings and updates.
- **Local Ties:** Bareggio initiatives (*Nuove Energie*, *Gelateria della Lety*).

<p align="center">
  <img src="images/social/whatsapp.png" alt="WhatsApp API" width="18%" />
</p>

---

## Future Improvements

- **Full Catalogue & Multi-Page:** Complete *Services*, *Gallery*, and live floral catalogue
- **Dynamic Booking:** Real-time workshop availability and full validation
- **Seasons & Languages:** Extend `body.season-christmas` with CSS custom properties for more seasons and IT/EN support

---

## Lessons Learnt

- **Users don't think like the developer:** intuitive to build doesn't always mean intuitive to navigate
- **Test early and incrementally:** section-by-section checks catch layout, specificity, and breakpoint bugs early
- **Clarity keeps users:** simple navigation, readable type, and strong hierarchy keep visitors engaged and coming back
- **Structure before styling:** clean HTML semantics and tidy folder paths make maintenance and debugging easier

---

## Reference Sources & Adapted Patterns

- **Lectures:** Course examples adapted to FiorEmma
- **UI & Footer:** [Vasofashion](https://vasofashion.it/) (carousels & footer layout)
- **CSS Marquee:** [JavaScript in Plain English](https://javascript.plainenglish.io/how-to-do-a-marquee-animation-in-html-and-css-200221fb6d0e)
- **Scroll container & Scroll-snap-type:** [Scroll](https://developer.mozilla.org/en-US/docs/Glossary/Scroll_container)
- **JS Events & Search:** [W3Schools](https://www.w3schools.com/js/js_htmldom_eventlistener.asp) & [Google AI Mode](https://share.google/aimode/5jYLkuquTtnRfAzMK)
- **Menu & Forms:** [Mobile menu](https://share.google/aimode/6zKIq2wUQw2QJ0xSn) & [Form handlers](https://share.google/aimode/NX8EIqR56l5oPMr1G)
- **Stack:** [Bootstrap](https://getbootstrap.com/docs/4.1/getting-started/introduction/), [Quarto](https://quarto.org/docs/reference/formats/html.html)
- **Media & Fonts:** [SVG Repo](https://www.svgrepo.com/), Google Fonts, videos from [Pexels](https://www.pexels.com/it-it/), photos by **Daniela Reina**

*All external patterns were reviewed, tested, and adapted to FiorEmma.*

---

## AI Fair Use & Active Learning

- **AI Role:** Error debugging, reasoning support, and Markdown proofreading
- **Hands-on Testing:** Multiple solutions tested directly to pick the best fit
- **Authorship:** Design choices, adaptations, and final code owned and verified by me

---

<h2 align="center">THANK YOU!</h2>