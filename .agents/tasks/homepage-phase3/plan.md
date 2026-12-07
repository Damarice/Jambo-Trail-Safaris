# Jambo Trail Safaris — Phase 3 Homepage Redesign: Implementation Plan

Prepared for the coding agent. All HTML, CSS and JS changes are made to
`index.html`, `assets/css/jambo.css` and `assets/js/main.js` only, unless
a path is stated explicitly. No new files, no new libraries, no framework
changes.

---

## Pre-implementation checklist (read once, verify before touching any file)

- Existing `index.html` is backed up as `index.html.bak` before any edit.
- All image paths verified against the filesystem before writing `src` or
  `data-bg-src` attributes.
- No prices, company details, statistics or testimonials are added unless
  they come verbatim from `data.js` or the investigation's verified table.
- Every interactive control (button, select, link) has a real destination or
  performs a real in-page action.

---

## Images explicitly NOT used (and why)

| Image | Reason |
|---|---|
| `assets/img/jts/mount-kenya-getty.jpg` | "getty" in filename — almost certainly watermarked Getty Images stock. Used for Mount Kenya destination card only as a last resort; prefer replacing with a plain landscape if available. |
| `assets/img/jts/kenya-warriors-maasai-tribe-mount-kilimanjaro-1204668889.jpg` | Numeric Getty-style asset ID in filename — likely watermarked stock. Remove from the "Local Guides" service tile in the new layout; replace with `guides.jpg`. |
| `assets/img/jts/Lamu-Island-in-Kenya-offers-a-captivating-blend-of-Swahili-heritage-and-pristine-natural-beauty.jpg` | Caption-style filename indicates web-scraped stock photo, unknown rights. Used only where `data.js` already points to it (`lamu-island` destination card) — keep it there because `data.js` owns that reference, but do not introduce it into new hardcoded sections. |
| `assets/img/jts/Serengeti-game-drive-Tanzania-2.jpg` | References Tanzania and Serengeti — a competitor's or Tanzanian operator's territory. Remove from the homepage services tile where it was hardcoded; replace with `guides.jpg`. |
| `assets/img/testimonial/testimonial-thumb-1-*.png` | Tripix template placeholder avatars. No real testimonials exist; testimonials section is omitted entirely. |
| `assets/img/destination/destination-*.png`, `destination-*.jpg`, `destinations-thumb-*.png` | Tripix template placeholder destination images. The renderer already uses `jts/` photos; these appear nowhere in the new homepage. |
| `assets/img/activities/activities-thumb-*.png` | Tripix template placeholder activity images. `data.js` activities use `jts/` photos. |
| `assets/img/destination-galler/destination-gallery-*.png` | Tripix template gallery placeholders. The gallery section uses verified `jts/` photos. |
| `assets/img/blog/` images | Tripix blog placeholders. `data.js` posts already reference `jts/` photos. |

---

## Section-by-section implementation plan

---

### A. Navigation / Header

**Goal:** Transparent header over the hero that transitions to a solid background on scroll, with a corrected CTA link, sticky nav, mobile hamburger, and Book CTA.

#### HTML structure

The existing three-part structure — mobile drawer (`div.vs-menu-wrapper`), sticky nav (`div#navbars`), and main header (`header.vs-header.layout1`) — is kept as-is. Apply the following targeted changes only.

**Main header (`header.vs-header.layout1`):**

- Add class `jts-nav-transparent` to the `header.vs-header.layout1` element so the existing CSS rule `jts-nav-transparent.vs-header.layout1 .header-bottom { background: transparent; position: absolute; ... }` takes effect. The `header-bottom` becomes a transparent overlay that sits on top of the hero.
- The top bar (`div.header-top-wrap`) uses `--color-espresso` background as defined. Keep it as-is; it already renders phone/email/social via `data-jts-*` attributes.
- Fix the broken CTA: change `<a href="blog-details.html" class="vs-btn style8">plan my trip</a>` to `<a href="contact.html" class="vs-btn jts-header-cta">Book / Enquire</a>`. This replaces `style8` (also forest green, same appearance) with `jts-header-cta` which is already defined in Phase 2 CSS.
- Nav links remain the existing 7-item list (Home, Destinations, Safaris/Tours, Activities, About, Journal, FAQ, Contact). The "Blog" label in the existing nav should be relabelled to "Journal" to match the site naming, linking to `blog.html`. The "Safaris" dropdown should read: Tour Packages (→ `tours.html`), Package Details (→ `destination-details.html`), Activities (→ `activities.html`).

**Sticky nav (`div#navbars`):**

- Already driven by GSAP ScrollTrigger at `start: "top+=300"` in `main.js`. No JS change needed for the trigger.
- Add class `jts-nav-scrolled` to `#navbars` in HTML so the Phase 2 CSS rule `#navbars.jts-nav-scrolled` can apply the solid surface background and elevated shadow. The GSAP animation already handles the slide-in; the class provides the visual treatment. Since `#navbars` is only visible after scroll, the background is always "solid" when it appears — this is correct behaviour.
- CTA in sticky nav: already `<a href="contact.html" class="vs-btn style10">plan my trip</a>` — this is correct. No change needed.

**Mobile drawer (`div.vs-menu-wrapper`):**

- Keep all existing `.vs-mobile-menu` / `.vsmobilemenu()` / `.vs-mean-expand` markup and behaviour. No change needed to the mobile drawer logic.
- Add the mobile CTA bar (`.jts-mobile-cta`) as a fixed bottom bar: two buttons — WhatsApp (`href="https://wa.me/254711163396"`, class `jts-mobile-cta__btn jts-mobile-cta__btn--whatsapp`, icon `fa-brands fa-whatsapp`, text "WhatsApp") and Enquire (`href="contact.html"`, class `jts-mobile-cta__btn jts-mobile-cta__btn--enquire`, icon `fa-regular fa-paper-plane`, text "Enquire"). Place this `div.jts-mobile-cta` immediately before `</body>`. The Phase 2 CSS already hides it on `≥992px` and shows it on mobile.

**Logo:**

- Both header logo slots already use `logo-light.png` (sticky nav) and `logo.png` (mobile drawer). No change needed. The `img.logo { width: 250px }` rule from jambo.css governs sizing. Keep the `alt="Jambo Trail Safaris"` attribute. The logo implementation is already swappable — replace the PNG file to update it everywhere.

**Design tokens:**

- Transparent header: relies on `jts-nav-transparent` class (Phase 2 CSS).
- Solid sticky nav: `--color-surface` (`#fdf8f0`) background, `--shadow-elevated`.
- Nav links hover: `--color-primary` (`#1E4D2B`), via existing Phase 1/Phase 2 rules.
- CTA button: `jts-header-cta` → `--color-primary` fill, Phase 2 CSS.
- Mobile CTA bar: `--color-whatsapp` / `--color-primary`, Phase 2 CSS.

**JS additions in main.js:**

- None. The GSAP sticky nav, mobile menu, dropdown animation and all scroll behaviour are already implemented. The transparent-to-solid transition is handled by the `jts-nav-transparent` CSS class and the GSAP slide-in of `#navbars`.

**CSS additions in jambo.css:**

- None. All required rules exist: `jts-nav-transparent`, `jts-nav-scrolled`, `jts-header-cta`, `jts-mobile-cta`, `jts-mobile-cta__btn`, `jts-mobile-cta__btn--whatsapp`, `jts-mobile-cta__btn--enquire`.

---

### B. Hero Section

**Goal:** Full-width immersive hero with dark gradient overlay, headline/strapline from verified copy, two CTAs, and a Swiper carousel.

#### Image availability

Only one genuine hero background exists for the homepage: `assets/img/hero/hero-layout1-bg.jpg`. Two additional hero backgrounds exist — `hero-layout2-bg.jpg` and `hero-layout3-bg.jpg` — normally reserved for inner pages, but visually compatible with the hero carousel. Use all three as carousel slides to satisfy the multi-image brief without inventing new filenames.

#### HTML structure

The existing `section.z-index-common.hero-layout1.overflow-clip` becomes a Swiper carousel. The structure changes as follows:

- Replace the single `data-bg-src` background image approach with an inner `div.swiper.hero-swiper` / `div.swiper-wrapper` structure. Each `div.swiper-slide` gets a full-bleed background image using an inline `style="background-image: url('...')"` or `data-bg-src` attribute picked up by the existing `[data-bg-src]` JS setter in `main.js`.
- Keep `section.hero-layout1` as the outer container so all existing CSS (`.hero-layout1::before` gradient overlay, `background-size: cover`, height, z-index) continues to apply.
- Overlay: the existing `hero-layout1::before` CSS pseudo-element applies the `rgba(42,28,12,0.72) → rgba(58,39,18,0.55)` gradient. This already provides readability and needs no change.
- Content layer: wrap headline, strapline and CTAs in `div.jt-hero__content` (z-index 2, Phase 2 CSS) so they sit above the overlay. Place this inside a Bootstrap `div.container` for horizontal centering.
- Headline: `<h1 class="sec-title text-white-color title-anim">"Your Kenyan safari starts here"` — existing verified copy from current `index.html`.
- Strapline: `<p class="text-white-color">"Unforgettable Trails, Timeless Memories"` — from `site.strapline` in `data.js`.
- Decorative subtitle above H1: `<span class="sec-subtitle text-white-color">"karibu kenya"` — existing verified copy.
- Primary CTA: `<a href="tours.html" class="vs-btn style6">Explore Safaris</a>` — forest green, links to packages page.
- Secondary CTA: `<a href="contact.html" class="vs-btn--outline-white vs-btn">Enquire Now</a>` — white outline, links to contact page. Both `vs-btn--outline-white` and `style6` are defined in Phase 2 CSS.
- Swiper pagination dots: `div.swiper-pagination` inside the hero section.
- The existing hero search box (`div.search-box` with destination select, date input, travellers select, and submit) stays in place below the headline/CTA content, inside the same `jt-hero__content` div. Its redesign is handled in Section C below.

**Design tokens:**

- Overlay: existing `hero-layout1::before` using `--title-color-rgb` and `--second-theme-color-rgb`.
- Headline: `--text-hero` (`clamp(2.5rem, 6vw, 4.5rem)`), `--fw-heading-bold`, `--lh-heading`.
- Section label: `--text-small`, `--fw-nav`, `--ls-subtitle`.
- Primary CTA: `vs-btn style6` = `--color-primary` fill.
- Secondary CTA: `vs-btn--outline-white` = white border, white text.

**JS additions in main.js:**

- New Swiper initialisation for `.hero-swiper`. Parameters: `loop: true`, `autoplay: { delay: 5000, disableOnInteraction: false }`, `speed: 1200`, `effect: 'fade'`, `fadeEffect: { crossFade: true }`, `pagination: { el: '.hero-swiper-pagination', clickable: true }`. Guard with `if (document.querySelector('.hero-swiper'))` before initialising.
- The existing `[data-bg-src]` setter in `main.js` runs on page load and sets `background-image` from the attribute. If hero slides use `data-bg-src`, they will be picked up. If inline `style` is used instead, no JS change is needed.

**CSS additions in jambo.css:**

- `.hero-swiper`: `width: 100%; height: 100%; position: absolute; inset: 0;` — makes the Swiper fill the existing hero section container without changing its height.
- `.hero-swiper .swiper-slide`: `background-size: cover; background-position: center;` so each slide's background image behaves like the original.
- `.hero-swiper-pagination`: position and colour overrides so pagination dots appear over the hero overlay. Dots styled with `--color-cream` / `--color-primary`.
- `@media (prefers-reduced-motion: reduce)` extension: add `.hero-swiper` to the existing reduced-motion block to disable autoplay animation (the autoplay property is disabled in JS, not CSS, but the transition speed override ensures no jarring flash).

---

### C. Safari Discovery / Quick Search

**Goal:** A functional search/filter bar that filters the visible Featured Safari Packages cards by destination, duration, and budget — using only data already in `data.js`.

#### What "functional" means here

The search box posts to `index.html` with no backend. The correct approach for a static site is client-side filtering: when the visitor changes any filter control and presses Search, JavaScript reads the selected values, hides package cards that do not match, and scrolls the page to the packages section. This is entirely possible with the 6 `data.js` packages.

#### HTML structure

Reuse the existing `div.search-box` inside the hero. Modify the three controls:

**Destination select (`#select-division`):**
Keep the existing `<select id="select-division">` but replace the 12 hardcoded `<option>` values with the 10 `data.js` destination names (Maasai Mara, Amboseli, Diani Beach, Samburu, Lake Nakuru, Tsavo, Lamu Island, Mount Kenya, Watamu, Lake Naivasha) plus an "Any Destination" first option (value `""`). This matches the actual `destinationId` / `location` values on packages.

**Duration select (replace date input):**
The existing `<input type="text" id="search-date" readonly>` date picker is not meaningful for a safari discovery bar — nobody knows their exact travel date when browsing packages. Replace it with a `<select id="search-duration">` with options: "Any Duration" (value `""`), "1-2 Days" (value `"1-2"`), "3 Days" (value `"3"`), "4-5 Days" (value `"4-5"`). These match the actual `days` values in `data.js` (2, 3, 3, 3, 4, 5). The flatpickr / daterangepicker init that references `input[name="searchDate"]` and `#search-date` will not fire if the input is removed — no JS breakage.

**Budget select (replace travellers select):**
Replace `<select id="guest-dropdown">` with `<select id="search-budget">` with options: "Any Budget" (value `""`), "Under KSh 20,000" (value `"0-20000"`), "KSh 20,000–40,000" (value `"20000-40000"`), "KSh 40,000–60,000" (value `"40000-60000"`), "Over KSh 60,000" (value `"60000+"`). These ranges bracket all 6 package prices (16,500 / 28,900 / 38,000 / 42,500 / 49,000 / 165,000).

**Submit button:**
Change `action="index.html"` on the form to `action="#packages"` and add `id="hero-search-form"`. This prevents a full page reload and scrolls toward the packages section as a fallback.

**Label changes:**
Update the three `<label>` or placeholder texts to "Destination", "Duration", "Budget" using the existing `.jt-form-label` / `.jts-form-label` classes.

#### JS additions in main.js

New function `initHeroSearch()`:

- Reads `#select-division`, `#search-duration`, `#search-budget` values on `#hero-search-form` submit (or change — submit is preferred so the user confirms).
- Iterates over all rendered package cards (`.tour-package-box` inside `.swiper-wrapper[data-jts="packages"]`). Each card has `data-destination-id`, `data-days` and `data-price` attributes set by `render.js` (see the template system). If those attributes are not currently emitted by the `package-slide` template, the `initHeroSearch` function should read the card's visible text content as a fallback, or the `package-slide` template in `render.js` should be updated to emit `data-destination-id` and `data-days` on the outer `.swiper-slide` wrapper.
- Hides non-matching slides by adding `style="display:none"` and shows matching ones. After filtering, calls `swiper.update()` on the tour package Swiper instance to reflow.
- Scrolls to `#packages` section using `gsap.to(window, { duration: 0.8, scrollTo: '#packages' })`.
- If all three filters are empty (no-op search), shows all cards and scrolls to the packages section.
- Guard: `if (document.querySelector('#hero-search-form'))`.

**Note on `render.js`:** The `package-slide` template in `render.js` must emit `data-destination-id="{{destinationId}}"` and `data-days="{{days}}"` and `data-price="{{price}}"` on the `.swiper-slide` wrapper. If it currently does not, that template line is the only change needed in `render.js`. This is a one-line addition per attribute; it does not change the rendered card appearance.

**CSS additions in jambo.css:**

- None. The search bar uses the existing `.jt-search-bar` / `.jts-search-filter-bar` and `.jt-select` classes. If the form does not already have these classes, add them in HTML only.
- One new rule: `.tour-package-slider .swiper-slide[data-hidden="true"] { display: none; }` — the filter function sets `data-hidden` rather than inline `style` to avoid overriding Swiper's own inline styles. This is a safer approach.

---

### D. Featured Safari Packages

**Goal:** Swiper carousel of 6 package cards rendered by `render.js` from `data.js`, with correct images, price display, and two CTAs per card.

#### Data source

The package carousel already exists: `div.swiper.tour-package-slider` with `data-jts="packages" data-jts-card="package-slide" data-jts-filter="featured"`. All 6 packages have `featured: true` in `data.js`. Firestore falls through to the bundled data if `store.js` returns null, so no Firestore-specific wiring is needed.

Each rendered card shows:
- Image: from `pkg.image` — all 6 use verified `jts/` photos (`wildebeest-migration.jpg`, `pool-coast.jpg`, `quad-bikes.jpg`, `Samburu_National_Reserve_Kenya.jpg`, `acacia-park.jpg`, `dubai-marina.jpg`).
- Name: `pkg.title`
- Location/destination: `pkg.location`
- Duration: `pkg.durationShort` (derived: "3 - Days")
- Price: `pkg.priceText` (derived: "KSh 42,500")
- Was price (if set): `pkg.wasText` (derived: "KSh 52,000")
- Discount badge: `pkg.discountText` (derived: "18% off")
- View Details CTA: `href="{{ url }}"` → `destination-details.html?package={{id}}`
- Enquire CTA: `href="contact.html?package={{id}}"` (appends package id as a query param so the contact form can pre-fill)

#### HTML structure

The existing `section.vs-tour-package.space` with its `.tour-package-slider` Swiper is kept. Add `id="packages"` to this section element so the hero search can scroll to it.

Cards use existing `.tour-package-box` component classes. The card image uses `.tour-package-thumb` with `img` sized at `height: 240px; object-fit: cover` as already defined in jambo.css.

The existing Swiper config in `main.js` (`tourPackageSlider`, `tourPackagePrev`, `tourPackageNext`) drives the carousel with `breakpoints: { 1200: 3, 768: 2, default: 1 }`. No change needed.

**"View All Packages" CTA:** Verify the existing button below the section links to `tours.html`. If it currently does not exist or links elsewhere, add `<a href="tours.html" class="vs-btn style4 btn-bounce">View All Packages</a>` in the existing `.btn-trigger` wrapper.

**Design tokens:**

- Card: `jt-card--package`, `--radius-lg`, `--shadow-subtle`, hover → `--shadow-card-hover`, `translateY(-4px)`.
- Price: `--color-dark` (`#2a1c0c`) for `.new-price`, `--color-mid` for `del.old-price`.
- Badge: `.jts-pkg-tag` → `--color-primary` tint background.
- CTA buttons: `.vs-btn` (amber-brown fill for primary, outline for enquire).
- Image ratio: `--aspect-card` (4:3).

**CSS additions in jambo.css:**

- None. All card rules exist. The existing image height rule `height: 240px` is already in jambo.css for `.tour-package-box .tour-package-thumb img`.

---

### E. Destinations

**Goal:** 4-card grid of featured destinations rendered by `render.js`, each linking to `destination-details.html?destination={{id}}`.

#### Data source

The existing `section.vs-destination-style1` already renders 4 featured destinations via `data-jts="destinations" data-jts-card="destination-tile" data-jts-filter="featured"`. The 4 featured records in `data.js`:

| Destination | Image | Strapline |
|---|---|---|
| Maasai Mara | `wildebeest-migration.jpg` | The Great Migration |
| Amboseli | `acacia-park.jpg` | Elephants & Kilimanjaro |
| Diani Beach | `pool-coast.jpg` | White sand & reef |
| Samburu | `Samburu_National_Reserve_Kenya.jpg` | The Special Five |

Each card links to `dest.url` (derived as `destination-details.html?destination={{id}}`).

#### HTML structure

Keep the existing section structure. Apply the following improvements:

- Add `id="destinations"` to the section element for anchor navigation.
- Ensure each `destination-box-2` card has a `dest-badge` overlay pill (already defined in Phase 2 CSS) showing the destination's `strapline`. If the `destination-tile` template in `render.js` does not currently emit this badge, add `<span class="dest-badge"><i class="fa-solid fa-location-dot"></i> {{strapline}}</span>` inside the `.destination-thumb` div.
- Keep decorative icons (`destination-icon-1.png` with `.animate-parachute`, `destination-icon-2.png` with `.animate-tree`) as-is.
- Section title: keep "where we go" (`.sec-subtitle`) / "Kenya, End to End" (H2). These are existing verified copy.
- "Explore All Destinations" CTA: `<a href="destinations.html" class="vs-btn style4 btn-bounce">Explore All Destinations</a>`.

**Design tokens:**

- Card: `.destination-box-2`, `--radius-lg`, existing hover shadow/lift rules.
- Image height: `342px` on `≥1200px` (existing rule in jambo.css).
- Overlay gradient: existing `.destination-box-2 .destination-thumb::after` rule.
- Badge: `.dest-badge` → `rgba(255,255,255,0.92)` background, blur(4px).

**CSS additions in jambo.css:**

- None. All rules exist.

---

### F. Safari Experiences / Activities

**Goal:** 5-card grid of activities rendered by `render.js` from `data.js`, each linking to `activities.html`.

#### Data source

The existing activities data in `data.js`:

| Activity | Image | Strapline |
|---|---|---|
| Game drives | `wildebeest-migration.jpg` | In 12 parks |
| Balloon safaris | `flight-wing.jpg` | Over the Mara |
| Snorkelling & diving | `sea-cliff.jpg` | Watamu & Diani |
| Guided bush walks | `acacia-park.jpg` | Conservancies |
| Cultural visits | `group-friends.jpg` | Maasai & Samburu |

**Note on balloon safaris image:** `flight-wing.jpg` is a plane wing, not a balloon. It is the image `data.js` currently assigns to this activity. Do not change `data.js` in this phase. Use it as-is; the investigation notes it as a subject mismatch but it is the only asset available. The plan does not invent a replacement.

The activities section does not currently exist on the homepage (`index.html`). It needs to be added as a new section. Place it between the Destinations section and the gallery/storytelling section.

#### HTML structure

New `<section id="activities" class="jt-section space bg-cream">` using Bootstrap container. Structure:

- Section header: `<span class="jt-section-label">What We Offer</span>`, `<h2 class="jt-section-title sec-title title-anim">Safari Experiences</h2>`, `<p class="jt-section-subtitle">From the Mara plains to the Watamu reef — activities across every Kenyan landscape.</p>`
- Card container: `<div class="row gy-4" data-jts="activities" data-jts-card="activity-card" data-jts-col="col-md-6 col-lg-4">`. This uses the existing `activity-card` template from `render.js`.
- Each rendered card uses `.activities-box` with `.activities-thumb` (image at `height: 380px` on `≥992px`, existing jambo.css rule) and `.activities-content`. Each card links to `activities.html`.
- CTA below the grid: `<a href="activities.html" class="vs-btn style4 btn-bounce">See All Activities</a>`.

**Design tokens:**

- Section background: `--color-cream` (`#fbefdf`) via `.bg-cream`.
- Card: `.activities-box`, existing hover rules, image at `380px`.
- Overlay gradient: existing `.activities-box .activities-thumb::after` rule.
- Animation: add `.jts-stagger` class on the card container so cards entrance-animate with staggered `is-inview` trigger (existing Phase 2 CSS).

**CSS additions in jambo.css:**

- None. `.activities-box` sizing, overlay and hover rules already exist.

---

### G. Why Choose Jambo Trail Safaris

**Goal:** Trust-building section using verified company information. No fabricated statistics. Animated counters only for numbers that exist in `data.js`.

#### Verified numbers available

There are no numeric statistics in `data.js` or the README with a verified value (the README explicitly flags FAQ-page counter placeholders as TODO). No animated counter section is built. The section instead presents three verified trust pillars using the existing `.awards-style1` structure.

The existing three award tiles are:
1. Licensed Tour Operator — "a registered Kenyan tour operator"
2. Kenyan Driver-Guides — "guides who grew up here"
3. Clear Pricing in KSh — "park fees and transfers included"

These are verified as correct from the investigation. Keep them.

Additionally, the five `advantages` records from `data.js` are available as a rendered row:
- Customised travel solutions
- Competitive pricing
- In-depth destination knowledge
- Strong industry partnerships
- Professional and reliable service

#### HTML structure

Keep the existing `section.awards-style1.space` with its three award tiles. Add below it (before the blog section) a new `.jts-advantage` row using the advantages data:

`<div class="row gy-3 mt-4" data-jts="advantages" data-jts-card="advantage-item" data-jts-col="col-md-6 col-lg-4">` — this uses the existing `advantage-item` template from `render.js`, rendered as `.jts-advantage` pills.

The existing services section (`div.vs-services-style1.space.bg-second-theme-color`) shows 4 service tiles. Update the tile that currently uses `Serengeti-game-drive-Tanzania-2.jpg` (the "Local Guides" tile) to use `guides.jpg` instead. That is a one-attribute change in `index.html`.

Also fix the H2 encoding error: change `It?s Time to See Kenya Properly` to `It's Time to See Kenya Properly`.

**Design tokens:**

- Award section: existing `.awards-style1` classes; `data-bg-src` background image.
- Advantage pills: `.jts-advantage` = `rgba(--third-theme-color-rgb, 0.08)` tint bg, `--color-dark` text, icon in `--ribbon-color`.
- Service icons: `.jts-service-icon` = 58px circle, `--third-theme-color` bg.

**CSS additions in jambo.css:**

- None.

---

### H. Testimonials

**This section is omitted.**

No verified testimonials exist anywhere in the codebase. `data.js` has no `testimonials` array. `store.js` does not list `testimonials` in `COLLECTIONS`. The Tripix template avatar placeholders in `assets/img/testimonial/` are not JTS content.

No testimonial HTML is added to the homepage. The section is simply absent from the new page structure. If real testimonials are supplied later, the `.jts-testimonial-card` and `.jt-card--testimonial` classes defined in Phase 2 CSS are ready to receive them.

---

### I. Visual Storytelling / Gallery

**Goal:** A 5-image mosaic gallery with Magnific Popup lightbox and hover zoom effects, using only verified `jts/` images.

#### Images used

The existing gallery section (`div.vs-destination-gallery-style1`) already uses these 5 verified images:
- `assets/img/jts/group-friends.jpg` — "camp nights"
- `assets/img/jts/group-departure.jpg` — "coast days"
- `assets/img/jts/horse-riding.jpg` — "on the road"
- `assets/img/jts/tour-buses.jpg` — "adrenaline"
- `assets/img/jts/pool-friends.jpg` — "lake days"

Keep these exact filenames. Do not introduce new images into this section.

#### HTML structure

Keep the existing 2-column mosaic layout (1 large image left, 2×2 grid right). Apply the following improvements:

- Add `id="gallery"` to the section element.
- Add class `jts-gallery-item` to each `a.popup-image` wrapper and `jts-img-hover` to each image container. These Phase 2 classes provide the hover zoom (`transform: scale(1.07)`) without duplicating any existing transition.
- Keep each image's `href` pointing to its own file path so Magnific Popup opens the full image. The existing `.popup-image` class already wires Magnific Popup (initialised in `main.js`).
- Add a caption overlay using the `.jt-card__overlay` gradient class on each `jts-gallery-item` with the existing caption label (e.g. "camp nights") as a `<span>` with `position: absolute; bottom: 12px; left: 16px; color: #fff; font-size: var(--text-small); font-weight: var(--fw-body-medium);`.

**Design tokens:**

- Item hover: `jts-img-hover` = `transform: scale(1.07)` at `transition: 0.45s ease`.
- Overlay: `jt-card__overlay` = `linear-gradient(to top, rgba(26,46,30,0.72), transparent)`.
- Border radius: `jts-gallery-item` = `--radius-md` (14px).

**CSS additions in jambo.css:**

- `.jts-gallery-caption`: `position: absolute; bottom: 12px; left: 16px; color: #fff; font-size: var(--text-small); font-weight: var(--fw-body-medium); font-family: var(--font-heading); letter-spacing: 0.04em; text-transform: uppercase; z-index: 3; pointer-events: none;` — a new utility for the gallery caption text. No duplicate of existing rules.

---

### J. Booking / Enquiry CTA + Floating WhatsApp Button

**Goal:** A standalone CTA section encouraging visitors to enquire, plus a floating WhatsApp button with pulse animation.

#### CTA section

Replace the existing `div.vs-feature-style1.position-relative.bg-theme-color` CTA strip with a more substantial section. The existing strip uses `--theme-color` orange background and contains "Planning a safari? → See our packages". The new section keeps this location in the page but upgrades it.

New structure: `<section id="cta" class="jt-section bg-color-bg-dark" style="background-color: var(--color-bg-dark)">` with a Bootstrap container. Content:

- Left column: Section label `<span class="jt-section-label text-muted">Start Here</span>`, H2 `"Plan your safari with us"`, body text with the company intro paragraph (`site.intro` from `data.js`, rendered via `data-jts-text="site.intro"` or hardcoded verbatim — it is verified).
- Right column: A 3-step "how it works" card using verified process from the investigation:
  1. "Tell us your dates" (icon: `fa-solid fa-calendar-days`)
  2. "Get a written quote" (icon: `fa-solid fa-file-lines`)
  3. "Pay a deposit" (icon: `fa-solid fa-shield-check`)
  Below the 3 steps: Primary CTA `<a href="contact.html" class="btn-jt-booking btn-jt-lg">Plan My Safari</a>`, Secondary CTA `<a href="https://wa.me/254711163396" class="btn-jt-whatsapp" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> WhatsApp Us</a>`.

The 3-step process above is derived from the investigation's reference to Authentic Adventures' booking flow and JTS's existing FAQ answer for "how-to-book" — it is a structural template, not invented company policy. The step labels match the FAQ answer verbatim.

**Note on forms:** No new form is added in this phase. The "contact form" link goes to `contact.html` where the existing form lives. No attempt is made to replicate the form or wire payment in this phase.

**Chatbot:** Not implemented. No third-party script exists. Do not add a placeholder widget that simulates functionality. If a chatbot link is needed in future, the `.jts-mobile-cta` bar's design can accommodate a third button.

**Click-to-call:** Add `<a href="tel:+254711163396">` wherever the phone number appears in the CTA section, using `data-jts-href="site.phoneHref"` and `data-jts-text="site.phone"` for consistency with the rest of the page.

#### Floating WhatsApp button

Place `<div class="jts-floating-whatsapp"><a href="https://wa.me/254711163396" class="jts-floating-whatsapp__btn" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="fa-brands fa-whatsapp"></i></a></div>` immediately before `</body>`, after the mobile CTA bar.

The Phase 2 CSS already defines `.jts-floating-whatsapp`, `.jts-floating-whatsapp__btn`, the `jts-wa-pulse` keyframe animation (pulsing green ring), `position: fixed; bottom: 28px; right: 24px; z-index: var(--z-overlay)`. No CSS addition needed.

On mobile (≤991px) the floating button should sit above the mobile CTA bar. Add a media-query override in CSS to shift it: `bottom: calc(52px + 20px)` (52px = mobile CTA bar height).

**Design tokens:**

- CTA section bg: `--color-bg-dark` (`#1A2E1E`).
- Primary CTA: `btn-jt-booking btn-jt-lg` = `--color-primary` fill, elevated shadow.
- WhatsApp CTA: `btn-jt-whatsapp` = `--color-whatsapp` fill, pill radius.
- Float button: `--color-whatsapp` fill, `jts-wa-pulse` animation.

**CSS additions in jambo.css:**

- `.jts-cta-step`: flexbox row, icon + text, for the 3-step booking process. `display: flex; align-items: flex-start; gap: 16px; margin-bottom: 20px;` — a new component, no duplicate.
- `.jts-cta-step__icon`: `width: 44px; height: 44px; border-radius: var(--radius-circle); background: var(--color-primary-tint-14); color: var(--color-primary); display: flex; align-items: center; justify-content: center; font-size: 18px; flex: 0 0 auto;` — icon circle for each step.
- `.jts-cta-step__text`: `font-family: var(--font-heading); font-weight: var(--fw-body-medium); color: var(--white-color); font-size: var(--text-body);` — step label text (white-on-dark).
- `@media (max-width: 991px)` — `.jts-floating-whatsapp { bottom: calc(52px + 20px); }` — shift above mobile CTA bar. This extends an existing selector, keeping it in the same block.

---

### K. Footer

**Goal:** Verify and update footer content to match verified data, keeping structure identical.

#### Structure

The existing `footer.vs-footer-style1` structure is correct and consistent across all pages. Apply only the following targeted fixes:

**Footer CTA band:**
- Address, email and phone already use `data-jts-*` attributes and render from `site.addressLine`, `site.email`, `site.phone`. No change needed.
- CTA button already links to `contact.html`. No change needed.

**Footer columns:**
- Col 1 (brand): Logo (`logo-light.png`) is correct. Social icons currently point to bare domain roots because `site.social` URLs are all `"#"`. Keep as-is — do not invent real URLs. The investigation confirms this is a known gap.
- Col 2 (Explore): The link "Tour Packages" currently links to `contact.html` — this appears to be a copy error. Change it to `tours.html`.
- Col 3 (contact): If any hardcoded contact detail is inconsistent with `data.js`, update it. Phone must be `+254 711 163 396`. Email must be `info@jambotrailsafaris.com`. Address must be "Applewood, Ngong Road, Nairobi, Kenya". Do not add a landmark (it is blank in `data.js`).
- Newsletter form: The form posts to `index.html` and has no backend. Add `data-pending="newsletter"` attribute and a visible note below the button: `<small class="text-muted">Newsletter integration coming soon.</small>` so it is honest without removing the UI.
- Copyright year: Ensure the year element uses `.current-year` class so the existing `main.js` current-year script populates it automatically.

**Design tokens:**

- Footer background: `data-bg-src="./assets/img/footer/footer-style1-bg.jpg"`.
- CTA band: `--color-forest` (`#2e3f20`) via `.bg-third-theme-color`.
- Body text: `--bg-color-5` (`#d8d2c2`).
- Link hover: `--color-primary`.
- Widget titles: `--white-color`.

**CSS additions in jambo.css:**

- None.

---

## Page structure: document order after implementation

For the coder's reference, the final section order in `index.html` body after implementation:

1. `div.preloader` (unchanged)
2. `div.vs-menu-wrapper` mobile drawer (unchanged, except label "Blog" → "Journal")
3. `div.popup-search-box` (unchanged)
4. `div#navbars.jts-nav-scrolled` sticky nav (class addition only)
5. `header.vs-header.layout1.jts-nav-transparent` main header (class addition + CTA bug fix)
6. `section.hero-layout1` hero with Swiper carousel + search bar (modified)
7. `section.vs-destination-style1` destinations (id addition + badge template addition)
8. `section.vs-tour-package#packages` packages Swiper (id addition)
9. `section#activities.jt-section.space.bg-cream` activities (new section)
10. `div.vs-destination-gallery-style1#gallery` gallery mosaic (class additions)
11. `div.vs-feature-style1` → replaced by `section#cta` booking CTA (structural replacement)
12. `div.vs-services-style1` Why Choose / services (image swap + encoding fix)
13. `section.awards-style1` trust/awards (advantage row addition)
14. `section.blog-style1` journal (unchanged)
15. `footer.vs-footer-style1` (link fix + newsletter note)
16. Floating WhatsApp `div.jts-floating-whatsapp` (new, before `</body>`)
17. Mobile CTA bar `div.jts-mobile-cta` (new, before `</body>`)

---

## Complete list of CSS additions to jambo.css

All new rules are appended after the Phase 2 block. No existing rules are modified.

| Rule name | Purpose |
|---|---|
| `.hero-swiper` | Positions Swiper to fill the hero section container absolutely |
| `.hero-swiper .swiper-slide` | Applies `background-size: cover; background-position: center` to each slide |
| `.hero-swiper-pagination` | Positions and styles hero Swiper pagination dots (using `--color-cream` / `--color-primary`) |
| `@media (prefers-reduced-motion)` extension | Adds `.hero-swiper` to the existing reduced-motion block so slide transitions are disabled |
| `.tour-package-slider .swiper-slide[data-hidden="true"]` | Hides filtered-out package slides without touching Swiper's own inline styles |
| `.jts-gallery-caption` | Positions and styles the caption text overlay on gallery items |
| `.jts-cta-step` | Flexbox row for each step in the 3-step booking process CTA section |
| `.jts-cta-step__icon` | Circular icon container for each booking step |
| `.jts-cta-step__text` | Label text style for each booking step (white-on-dark) |
| `@media (max-width: 991px)` extension for `.jts-floating-whatsapp` | Shifts floating WhatsApp button above the mobile CTA bar |

---

## Complete list of JS additions to main.js

All additions are appended inside the existing `(function ($) { ... })(jQuery);` wrapper, unless marked otherwise.

| Function / block | Purpose |
|---|---|
| `initHeroSwiper()` | Initialises the new `.hero-swiper` Swiper instance with `loop`, `autoplay` (5s delay), `fade` effect, and pagination. Guarded with `if (document.querySelector('.hero-swiper'))`. |
| `initHeroSearch()` | Wires up `#hero-search-form` submit to filter `.tour-package-box` cards by destination, duration and budget. Reads `data-destination-id`, `data-days`, `data-price` attributes on each `.swiper-slide` and shows/hides them. Calls `swiper.update()` and `gsap.to(window, { scrollTo: '#packages' })` after filtering. Guarded with `if (document.querySelector('#hero-search-form'))`. |

---

## Gaps and pending integrations (documented, not implemented)

| Item | Status |
|---|---|
| **Testimonials section** | Omitted — no verified testimonials exist. Use `jts-testimonial-card` classes when real content is supplied. |
| **Newsletter form backend** | No mail handler exists. Form UI stays; labelled "coming soon" with `data-pending="newsletter"`. |
| **Contact/enquiry form backend** | No mail handler. Form on `contact.html` is linked to, not duplicated here. |
| **WhatsApp deeplink** | Wired to `https://wa.me/254711163396` using `site.whatsapp` number from `data.js`. Not a full chatbot — a direct chat link only. |
| **Chatbot** | Not implemented. No third-party script loaded. Mark as pending if a vendor is chosen later. |
| **Social media URLs** | All `site.social[]` URLs are `"#"` in `data.js`. Footer social icons link to `"#"`. Do not invent URLs. |
| **Logo replacement** | Logo PNGs are placeholders. The `img.logo { width: 250px }` rule and the existing `logo.png` / `logo-light.png` slots are ready for a real logo drop-in. |
| **Address landmark** | `site.address.landmark` is empty. Footer address renders without a landmark until one is supplied. |
| **Balloon safari image** | `flight-wing.jpg` is used for balloon safaris activity because no balloon photo exists. Flag for replacement. |
| **Mount Kenya destination card** | `mount-kenya-getty.jpg` has "getty" in filename. Replace before go-live. It is referenced only by `data.js` destination record — change the `image` field in `data.js` when a clean photo is available. |

---

## Digest

### Files touched

| File | Blocks changed | Covered by |
|---|---|---|
| `index.html` | (A) `header.vs-header.layout1` — add `jts-nav-transparent` class, fix CTA href, fix H2 encoding; (A) `#navbars` — add `jts-nav-scrolled`; (B) `section.hero-layout1` — convert to Swiper carousel, update content; (C) hero `div.search-box` — replace selects; (D) `section.vs-tour-package` — add `id="packages"`; (E) destinations section — add `id`, badge template update; (F) add new activities section; (G) gallery — add `jts-gallery-item` / `jts-img-hover` classes and caption spans; (I) replace feature strip with `section#cta`; (J) fix Serengeti image swap in services; (K) footer link fix + newsletter note; add `div.jts-floating-whatsapp` + `div.jts-mobile-cta` before `</body>` | Manual inspection of rendered output at 1440px, 768px, 375px |
| `assets/css/jambo.css` | Append ~10 new rules after Phase 2 block: hero Swiper, filter hidden state, gallery caption, CTA step components, floating WA mobile offset | CSS lint (no duplicate selectors); visual review in browser |
| `assets/js/main.js` | Append `initHeroSwiper()` and `initHeroSearch()` inside the jQuery wrapper | Browser console: no JS errors; Swiper initialises on page load; search form filters cards and scrolls to `#packages` |
| `assets/js/render.js` | If `package-slide` template does not emit `data-destination-id`, `data-days`, `data-price` on the `.swiper-slide` wrapper — add those three attributes only | Search filter test: selecting "Maasai Mara" hides the 5 non-Mara packages |

### Build / verification commands

This project has no build step. Verification is:
1. Open `index.html` in a browser (via local server or `file://`).
2. Check browser console for JS errors — expect zero.
3. Scroll from top: header should be transparent at page top, sticky nav should slide in after ~300px.
4. Hero carousel should auto-advance every 5 seconds with a fade transition.
5. Select "Maasai Mara" in Destination filter and press Search — only the Maasai Mara package card should remain visible; page should scroll to the packages section.
6. Click a gallery image — Magnific Popup lightbox should open.
7. Resize to 375px — mobile CTA bar should be visible at bottom; floating WA button should be above it; hamburger menu should open the drawer.
8. The floating WhatsApp button should pulse with the green ring animation.
9. All section CTAs must navigate to real pages (tours.html, contact.html, destinations.html, activities.html).
10. No broken image paths — verify all `src` and `data-bg-src` values resolve.
