# FiorEmma - Botanical Artisanry in Bareggio

### Technical Presentation
A modular, seasonal website for **FiorEmma**, an independent floral boutique founded in 2025 by **Emma** and **Raffaella** in Bareggio (Milan).

---

## From Instagram to Digital Boutique: The FiorEmma identity

- **Context:** Active Instagram community built around seasonal blooms, stabilized arrangements, and shop life.
- **Limit:** Social grids lack structured info on **workshops, custom bouquets, and bookings**.
- **Goal:** Translate the boutique's calm, tactile identity into an interactive web hub.

<img src="pitch%20deck/fioremma-moodboard.png" alt="FiorEmma Moodboard" width="48%" />
<img src="pitch%20deck/fioremma-instagram.jpeg" alt="FiorEmma Instagram profile" width="48%" />

---

## Visual Identity: Palette & Typography

- **Primary / Base:** Warm ivory (`#FAF8F5`) and deep botanical green (`#3C4A43`) for calm legibility and structure
- **Secondary / Supporting:** Sage green (`#96BEA0`) and soft floral tones (`#D9A2A9`) to echo natural arrangements
- **Accent:** Terracotta (`#C85A32`) for highlights, tags, pullquotes, and key visual cues
- **Typography:** Editorial and tactile pairing of **Playfair Display**, **Cormorant Garamond**, **Special Elite**, and **IBM Plex Mono**

<img src="pitch%20deck/color-palette.png" alt="FiorEmma Color Palette" width="48%" />
<img src="pitch%20deck/typography.png" alt="FiorEmma Typography" width="48%" />

---

## Brand Context: Mission, Vision & Values

- **Mission:** Turn flower arrangements into lasting everyday memories with artisanal care.
- **Vision:** Become a recognizable botanical hub in the Milan area without losing local warmth.
- **Values:** Craft over mass production, clear and accessible interaction.

---

## Website Architecture & User Flow

Modular structure combining section anchors (`fioremma-index.html`) and connected stub views (`services-stub.html`, `gallery-stub.html`, `booking-stub.html`).

**Objective:** Expand FiorEmma's Instagram presence into a cohesive, interactive website.

- **Shared Foundation:** Common header, footer, scripts, WhatsApp API, three-color palette, Flexbox shell, and unified `#thank-you-banner`
- **1. Atmosphere (`Hero` + `Philosophy`):** Full-viewport desktop video + gradient overlay
- **2. Craft (`Workshop` + `Collections`):** Hover image-swap cards + hybrid collections (Bootstrap 5 carousel on desktop, `scroll-snap` track on mobile)
- **3. Action (`Reviews` + `Contacts` + `Stubs`):** Social proof, direct contacts, and dedicated expansion pages

*Home · Collections · Services · Events & Workshop · Gallery · Our philosophy · Contacts*

---

## Header & Navigation

**Navigation connects sections and dedicated views**

- **Desktop:** Flexbox single-row bar (`display: flex`)
- **Compact (`≤ 1024px`):** 3-column CSS Grid & collapsible drawer
- **Scroll Feedback:** `position: sticky` + `.scrolled` state toggled via JS

---

## Hero section

**The hero sets mood and immediate clarity.**

- **Desktop:** Full visual impact with full-viewport video
- **Mobile:** Legibility and vertical rhythm
- **Fix applied:** `min-height: auto` + gradient overlay

---

## Cards & Sections: Interactivity

**Concise information on the very same home page**

- **Carousels:** Restyled Bootstrap 5 `#collectionsCarousel` and `#reviewsCarousel` on desktop; horizontal `scroll-snap` track on mobile
- **Visual Hierarchy:** CSS Grid cards with hover image swap across philosophy, collections, and workshops
- **Mobile Flow:** Single-column stacking and tuned spacing

---

## Stub pages

Curated placeholders for sections in expansion.

- `booking-stub.html`, `gallery-stub.html`, `services-stub.html`
- Shared header, footer, scripts, and WhatsApp API
- Consistent visual identity with `fioremma-index.html`

---

## Design & Responsiveness

Tested through DevTools; the layout adapts cleanly across screen sizes.

- **≤ 1024px:** 3-column header grid and menu
- **≤ 760px:** Stacked sections and mobile tuning
- **≤ 576px:** Compact contacts and spacing

Same content, adapted layout across devices.

<img src="pitch%20deck/desktop-view.png" alt="Desktop layout view" width="48%" />
<img src="pitch%20deck/mobile-view.png" alt="Mobile layout view" width="48%" />

<img src="screen%20code/media-query-screen.png" alt="Media query 1024px" width="80%" />

<img src="screen%20code/media-query-screen-760.png" alt="Media query 760px" width="48%" />
<img src="screen%20code/media-query-screen-576.png" alt="Media query 576px" width="48%" />

---

## JavaScript for User Interactivity

Lightweight scripts handle feedback, state, and navigation.

- **Newsletter & Booking:** Form validation, `preventDefault()`, and timed alerts
- **Seasonal Theme:** `body.season-christmas` toggle with 30-day cookie persistence
- **Dynamic UI:** Scroll-triggered header (`.scrolled`) and instant site search

### Scroll State & Booking Validation

<img src="screen%20code/header-scrolled-screen.png" alt="Header scrolled JavaScript code" width="85%" />

<img src="screen%20code/booking-submit-screen.png" alt="Booking form validation and confirmation code" width="85%" />

---

## User Testing: Real Feedback

Testing navigation with real users to uncover fixing opportunities

- **Goal:** Evaluate clarity, affordance, and intuitive flow
- **Method:** Observed tasks with family and friends across devices
- **Outcome:** Targeted CSS and JavaScript refinements

---

## UX Fix 1: Christmas Mode Scroll

Switching theme from the footer felt disconnected from the hero change.

- **Problem:** Users did not see the updated hero after clicking in the footer but needed to scroll manually up
- **Solution:** Smooth automatic scroll back to top (`prefers-reduced-motion` aware)

![Scroll behaviour](screen%20code/scrolling-code.png)

---

## UX Fix 2: Gallery Carousel Arrows

Controls overlapped images and lacked visual contrast.

- **Problem:** Low affordance and obstructed floral photos
- **Solution:** Moved arrows outside frame (`.fioremma-carousel`) with dark high-contrast

<img src="screen%20code/before-code-arrows.png" alt="Gallery carousel before styling the external controls" width="48%" />
<img src="screen%20code/after-code-arrows.png" alt="Gallery carousel after moving arrows outside and updating contrast" width="48%" />

**Results:**

<img src="screen%20code/before-arrows.png" alt="Before transformation" width="48%" />
<img src="screen%20code/after-arrows.png" alt="After transformation" width="48%" />

---

## Omnichannel Ecosystem

Connecting social discovery with direct boutique interaction.

- **Instagram:** Already established and continuously growing presence (reels, posts, stories) monitored through Meta Business Suite
- **WhatsApp API & Newsletter:** Direct inquiries, bookings, and seasonal updates
- **Local Collaborations:** Community initiatives in Bareggio (*Nuove Energie*, *Gelateria della Lety*)

<img src="images/social/whatsapp.png" alt="WhatsApp API" width="18%" />
<img src="pitch%20deck/fioremma-instagram.jpeg" alt="Instagram profile screenshot" width="48%" />

---

## Future Improvements

Next steps to evolve the website into a fully functioning and active one

- **Full Multi-Page & Catalogue:** Complete *Services*, *Gallery*, and live floral catalogue
- **Dynamic Workshop Booking:** Real-time calendar availability and full validation
- **Multi-Season & Bilingual (IT/EN):** Extend `body.season-christmas` into a CSS custom-architecture to support additional botanical seasons (e.g., Spring Blooms, Autumn Foliage) through CSS custom properties

---

## Lessons Learned

- What feels intuitive to the developer can confuse a real user
- CSS specificity and mobile breakpoints require section-by-section care
- Interactivity needs to be implemented to show product quality

---

## THANK YOU!