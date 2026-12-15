# FiorEmma — Botanical Artisanry in Bareggio
### Web Communication Exam — Project & Technical Presentation

**Author:** Greta Bertocchi

---

## A Project in Bloom

- **Live Website (GitHub Pages):** [gretabertocchi.github.io/fioremma](https://greta-bertocchi.github.io/fioremma/)
- **Source Code (GitHub Repository):** [github.com/gretabertocchi/fioremma](https://github.com/Greta-Bertocchi/fioremma.git)
- **Local Preview:** Clone the repository and open index.html in any modern browser.

---

## Project Overview

A modular, seasonal website for **FiorEmma**, an independent floral boutique founded in 2025 by **Emma** and **Raffaella** in Bareggio (Milan), designed to translate its artisanal identity into a clear digital experience.

<p align="center">
  <img src="pitch-deck/images/shop.jpeg" alt="FiorEmma shop" width="55%" />
</p>

---

## From Instagram to Digital Boutique

- **Context:** Active Instagram community around seasonal blooms and daily shop life
- **Limit:** Social grids lack structured info on **workshops, collections, and bookings**
- **Goal:** Create a dedicated digital hub that preserves the boutique's calm atmosphere while guiding visitors to action

<p align="center">
  <img src="pitch-deck/images/fioremma-instagram.jpeg" alt="FiorEmma Instagram profile" width="32%" />
</p>

---

## Visual Identity: Palette & Typography

- **Base:** Warm ivory (`#FAF8F5`) and deep botanical green (`#3C4A43`)
- **Supporting:** Sage green (`#96BEA0`) and soft floral tones (`#D9A2A9`)
- **Accent:** Terracotta (`#C85A32`) for highlights, tags, and pullquotes
- **Fonts:** Editorial serifs (**Playfair Display**, **Cormorant Garamond**), **Special Elite**, and **IBM Plex Mono**

| Color Palette | Typography |
| :---: | :---: |
| <img src="pitch-deck/images/color-palette.png" alt="FiorEmma Color Palette" width="100%" /> | <img src="pitch-deck/images/typography.png" alt="FiorEmma Typography" width="100%" /> |

---

## Brand Context: Mission, Vision & Values

- **Mission:** Turn flower arrangements into lasting everyday memories with artisanal care
- **Vision:** Grow as a recognizable botanical studio near Milan while keeping local warmth
- **Values:** Craft over mass production; clear, welcoming and accessible interaction

<p align="center">
  <img src="pitch-deck/images/fioremma-moodboard.png" alt="FiorEmma Moodboard" width="55%" />
</p>

---

## Website Architecture & User Flow

Modular structure:

`index.html` section anchors with stub pages (`services-stub.html`, `gallery-stub.html`, `booking-stub.html`).

- **Shared Foundation:** Header, footer, scripts, WhatsApp API, palette, Flexbox & Grid layout, newsletter confirmation
- **1. Atmosphere (`Hero` + `Philosophy`):** Full-viewport desktop video + gradient overlay
- **2. Craft (`Workshop` + `Collections`):** Hover image-swap cards, desktop carousel and mobile `scroll-snap`
- **3. Action (`Reviews` + `Contacts` + `Stubs`):** Social proof, local opening hours/map, and focused stub-pages

<div align="center">
**High affordance for an elevated user experience**
</div>
---

## Header, Hero & Navigation

- **Header:** Single-row Flexbox on desktop; 3-column CSS Grid and collapsible menu at `≤ 1024px`; `sticky` + `.scrolled` state on scroll
- **Hero:** Full-viewport video on desktop; `calc(100svh - 7.5rem)` framing and directional gradient overlay on mobile for readability
- **Sections & Stubs:** Bootstrap 5 carousels (`#collectionsCarousel`, `#reviewsCarousel`), hover image swaps, and consistent stub pages

---

## Design & Responsiveness

- **≤ 1024px:** 3-column header grid and collapsible navigation drawer
- **≤ 768px:** Stacked sections, mobile `scroll-snap` track, and adapted spacing
- **≤ 576px:** Compact contact layout and opening-hours list

| Desktop Layout (`> 1024px`) | Mobile Layout (`≤ 768px`) |
| :---: | :---: |
| <img src="pitch-deck/images/desktop.png" alt="Desktop layout view" width="100%" /> | <img src="pitch-deck/images/smartphone.png" alt="Mobile layout view" width="42%" /> |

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

- **Forms:** Client-side validation, `preventDefault()`, and feedback banners for newsletter & workshop booking
- **Seasonal Theme:** `body.season-christmas` toggle persisted for 30 days via cookie
- **Dynamic UI:** Scroll-triggered `.scrolled` header and instant site search

| Scroll-Triggered Header (`.scrolled`) | Booking Validation & Confirmation |
| :---: | :---: |
| <img src="pitch-deck/images/header-scrolled-screen.png" alt="Header scrolled JavaScript code" width="100%" /> | <img src="pitch-deck/images/booking-submit-screen.png" alt="Booking form validation and confirmation code" width="100%" /> |

---

## User Testing & UX Fix 1: Christmas Scroll

- **Testing:** Observed real tasks with family and friends across devices
- **Problem:** Activating Christmas mode from the footer left the updated hero out of view
- **Fix:** Smooth automatic scroll to top (`prefers-reduced-motion` aware) so the seasonal change is immediately visible

<p align="center">
  <img src="pitch-deck/images/scrolling-code.png" alt="Scroll behaviour" width="65%" />
</p>

---

## UX Fix 2: Gallery Carousel Arrows

- **Problem:** in (`.gallery-stub`) controls overlapped floral photos with low contrast
- **Solution:** Moved arrows outside the frame (`.fioremma-carousel`) with high-contrast dark badges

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

- **Instagram:** Reels, posts, and stories analyzed via Meta Business Suite to connect social content with the site
- **Direct Contact:** WhatsApp API and seasonal newsletter for quick inquiries and workshop updates
- **Local Ties:** Collaborations and local context in Bareggio (*Nuove Energie*, *Gelateria della Lety*)

<p align="center">
  <img src="images/social/whatsapp.png" alt="WhatsApp API" width="18%" />
</p>

---

## Future Improvements

- **Full Catalogue & Multi-Page:** Expand *Services*, *Gallery*, and live seasonal floral catalogue
- **Dynamic Booking:** Real-time workshop availability and full validation
- **Seasons & Languages:** Extend `body.season-christmas` with CSS custom properties for multiple seasons and IT/EN support

---

## Lessons Learnt

- **Users don't think like the developer:** what feels obvious while building still needs clear signifiers in navigation
- **Test early and incrementally:** checking section by section catches layout, specificity, and breakpoint issues early
- **Clarity sustains engagement:** readable typography, clear hierarchy, and simple paths keep visitors oriented
- **Structure before styling:** semantic HTML and clean file paths make debugging and maintenance much smoother

---

## Reference Sources & Adapted Patterns

- **Lectures:** Course examples adapted to FiorEmma project
- **UI & Footer:** [Vasofashion](https://vasofashion.it/) (carousels & footer layout)
- **CSS Marquee:** [JavaScript in Plain English](https://javascript.plainenglish.io/how-to-do-a-marquee-animation-in-html-and-css-200221fb6d0e)
- **Scroll container & Scroll-snap-type:** [MDN Scroll Container](https://developer.mozilla.org/en-US/docs/Glossary/Scroll_container)
- **JS Events & Search:** [W3Schools](https://www.w3schools.com/js/js_htmldom_eventlistener.asp) & [Google AI Mode](https://share.google/aimode/5jYLkuquTtnRfAzMK)
- **Menu & Forms:** [Mobile menu](https://share.google/aimode/6zKIq2wUQw2QJ0xSn) & [Form handlers](https://share.google/aimode/NX8EIqR56l5oPMr1G)
- **Stack:** [Bootstrap](https://getbootstrap.com/docs/4.1/getting-started/introduction/), [Quarto](https://quarto.org/docs/reference/formats/html.html)
- **Media & Fonts:** [SVG Repo](https://www.svgrepo.com/), Google Fonts, videos from [Pexels](https://www.pexels.com/it-it/), photos by **Daniela Reina**

*All external patterns were reviewed, tested, and adapted to FiorEmma.*

---

## AI Fair Use & Active Learning

- **AI Role:** Debugging support, reasoning check, and copy/Markdown proofreading
- **Hands-on Testing:** Multiple solutions tested directly in code and browser to select the best fit
- **Authorship:** Design choices, adaptations, and final code owned and verified by me

---

<h2 align="center">THANK YOU!</h2>