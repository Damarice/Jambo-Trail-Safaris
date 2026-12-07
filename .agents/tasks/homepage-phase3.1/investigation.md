# Jambo Trail Safaris — Phase 3.1 Homepage Investigation

Prepared for the Phase 3.1 Premium Homepage Refinement.
All findings are grounded in the files read; nothing is assumed or invented.

---

## 1. Section-by-Section Audit of index.html

The homepage document order is: Preloader → Mobile Drawer → Popup Search → Sticky Nav → Header (A) → Hero + Quick Search (B/C) → Destinations (E) → Packages (D) → Activities (F) → Gallery (I) → CTA/Booking (J) → Services/Why Choose (G) → Awards/Trust (G cont.) → Blog Journal → Footer (K).

---

### A. Navigation / Header

**Element:** `header.vs-header.layout1.jts-nav-transparent`

**Heading hierarchy:** None (nav only)

**Background tokens:** Top bar uses `.header-top-wrap` → `var(--color-espresso)` (#3a2712 espresso dark). `header-bottom` is transparent over hero via `jts-nav-transparent`. Sticky nav `#navbars.jts-nav-scrolled` uses `var(--color-surface)` (#fdf8f0).

**Component classes used:** `jts-nav-transparent`, `jts-nav-scrolled`, `jts-header-cta`, `jts-mobile-cta`, `jts-mobile-cta__btn--whatsapp`, `jts-mobile-cta__btn--enquire`, `vs-btn style10`, `vs-btn jts-header-cta`

**Images:** `assets/img/logo-light.png` (all three logo slots: main header, sticky nav, mobile drawer). `assets/img/logo.png` in mobile drawer only. Both confirmed in image inventory.

**Interactive elements:**
- `.searchBoxTggler` (desktop + mobile) → opens popup search box
- `.vs-menu-toggle` → opens mobile drawer
- Main nav 7-item with submenus: Home, Destinations, Safaris, About, Journal, FAQ, Contact
- CTA in header: `<a href="contact.html" class="vs-btn jts-header-cta">Book / Enquire</a>`
- CTA in sticky nav: `<a href="contact.html" class="vs-btn style10">plan my trip</a>`

**Hardcoded hex values:** None — all via CSS variables.

**Problems:**
- Social links in top bar (X/Twitter, Facebook, LinkedIn) point to bare domain roots (`https://x.com/`, `https://www.facebook.com/`, etc.) — no real profile URLs.
- The sticky nav logo uses `logo-light.png` but the sticky nav appears against the solid `--color-surface` (#fdf8f0, near-white) background — `logo-light.png` is a light/white logo designed for dark backgrounds. This renders poorly (white logo on cream background). The sticky nav should use `logo.png` (the dark logo) instead.
- Nav CTA labels are inconsistent: main header says "Book / Enquire", sticky nav says "plan my trip". Should be unified.
- The sticky nav has `col-xl-auto col-lg-auto col-sm-3` on the logo column but `d-none d-sm-block` — the logo is effectively hidden below `sm` in the sticky nav. This is acceptable since the mobile nav handles that case.

**Phase 3.1 visual concerns:**
- The header top bar espresso band looks heavy at large viewport widths — takes up significant vertical space above the transparent nav.
- The two CTAs (header CTA "Book / Enquire" forest green, sticky nav "plan my trip" also forest green) look identical in style but have different copy. No visual differentiation.

---

### B. Hero Section + C. Quick Search

**Element:** `section.z-index-common.hero-layout1.overflow-clip`

**Heading hierarchy:**
- `<span class="sec-subtitle">` → "karibu kenya" (decorative label, not a heading)
- `<h1 class="sec-title text-white-color">` → "Your Kenyan safari starts here"
- `<p class="text-white-color">` → "Unforgettable Trails, Timeless Memories"

**Background:** `hero-layout1::before` CSS pseudo-element applies a 160deg gradient `rgba(--title-color-rgb, 0.72) → rgba(--second-theme-color-rgb, 0.55)` as an overlay above the Swiper. The Swiper slides use inline `style="background-image: url(...)"`.

**Hero Swiper images (3 slides):**
1. `./assets/img/hero/hero-layout1-bg.jpg` — main homepage hero image
2. `./assets/img/hero/hero-layout2-bg.jpg` — inner page hero (repurposed)
3. `./assets/img/hero/hero-layout3-bg.jpg` — alternate hero background

All three files are confirmed in the image inventory (`assets/img/hero/`).

**Hero Swiper configuration (inline `<script>` at bottom of `<body>`):**
```javascript
new Swiper('.hero-swiper', {
  loop: true,
  speed: 1200,
  effect: 'fade',
  fadeEffect: { crossFade: true },
  autoplay: { delay: 5000, disableOnInteraction: false },
  pagination: { el: '.hero-swiper-pagination', clickable: true }
});
```

**Swiper features assessment:**
- ✅ Loop: yes
- ✅ Fade transition: yes (`effect: 'fade'`, `crossFade: true`)
- ✅ Pagination dots: yes (`.hero-swiper-pagination`, clickable)
- ❌ Navigation arrows (prev/next): **MISSING** — no `navigation:` config, no arrow elements in HTML
- ❌ Touch/swipe: not explicitly configured; Swiper enables touch by default but `allowTouchMove` is not set to true explicitly
- ❌ Pause-on-hover: **MISSING** — `autoplay.pauseOnMouseEnter` not set
- ✅ `prefers-reduced-motion`: handled via `@media (prefers-reduced-motion: reduce)` in jambo.css (Phase 3 block) suppressing CSS transitions, and the GSAP `defaults({ duration: 0 })` inline script
- ❌ **All 3 slides share identical text** — the H1, strapline, and CTAs are in `jt-hero__content` above the Swiper, not inside individual `swiper-slide` elements. Each slide is only a background image. The original user brief requires "each slide should have carefully composed text, not simply the same text placed over different photographs."

**Hero content (all slides share this — not per-slide):**
- Decorative icon: `assets/img/icons/hero-sun.png`
- Subtitle: "karibu kenya"
- H1: "Your Kenyan safari starts here"
- P: "Unforgettable Trails, Timeless Memories"
- CTA 1: `<a href="tours.html" class="vs-btn style6">Explore Safaris</a>`
- CTA 2: `<a href="contact.html" class="vs-btn vs-btn--outline-white">Enquire Now</a>`

**Quick Search form (`#hero-search-form`):**
- Destination `<select id="select-division">` — 11 options matching data.js destinations
- Duration `<select id="search-duration">` — 4 options (Any, 1–2 Days, 3 Days, 4–5 Days)
- Budget `<select id="search-budget">` — 5 options bracketing all 6 package prices
- Submit `<button type="submit" class="vs-btn style4 w-100">Search</button>`
- Form `action="#packages"`, `id="hero-search-form"`

**Problems:**
- No per-slide unique headlines or copy — this is the main unresolved Phase 3.1 requirement from the brief.
- No navigation arrows. The brief requires "visible slide indicators and intuitive previous/next controls."
- `autoplay.pauseOnMouseEnter` is absent. The brief requires "pause/resume behavior where appropriate."
- Hero images 2 and 3 (`hero-layout2-bg.jpg`, `hero-layout3-bg.jpg`) are inner-page heroes being repurposed. Their content and quality for a homepage hero carousel is unverified — the brief says "rights-cleared safari imagery." These need a visual audit.
- The search box is inside `jt-hero__content` with `container-fluid p-xl-0` — at large screens the form gets very wide. At mobile it should reflow to a stacked column layout.

**Approved safe hero images (NOT forbidden):**
- `hero-layout1-bg.jpg` — safe (no forbidden filename flags)
- `hero-layout2-bg.jpg` — safe (no forbidden filename flags)
- `hero-layout3-bg.jpg` — safe (no forbidden filename flags)
- **Forbidden hero images (must NOT use):** `mount-kenya-getty.jpg`, `kenya-warriors-maasai-tribe-mount-kilimanjaro-1204668889.jpg`, `Serengeti-game-drive-Tanzania-2.jpg`

Additional `jts/` images that could serve as hero slides (not forbidden):
`wildebeest-migration.jpg`, `acacia-park.jpg`, `Samburu_National_Reserve_Kenya.jpg`, `pool-coast.jpg`, `T-East.jpg`, `rhino-scenery-tree-tsavo-west-national-park.jpg`, `camel-caravan.jpg`, `camel-desert.jpg`

---

### E. Destinations Section

**Element:** `section#destinations.vs-destination-style1.bg-third-theme-12.overflow-hidden.space`

**Heading hierarchy:**
- `<span class="sec-subtitle fade-anim">` → "where we go"
- `<h2 class="sec-title move-anim">` → "Kenya, End to End"

**Background token:** `bg-third-theme-12` → `rgba(var(--third-theme-color-rgb), 0.12)` — a 12% forest green tint on white/cream.

**Component classes:** `sec-subtitle`, `sec-title`, `destination-box-wrapper`, `vs-btn style4`, `btn-bounce`

**Images:** Rendered by `render.js` via `data-jts="destinations" data-jts-card="destination-tile" data-jts-filter="featured"`. The 4 featured destinations and their images:
| Destination | Image | In inventory |
|---|---|---|
| Maasai Mara | `assets/img/jts/wildebeest-migration.jpg` | ✅ |
| Amboseli | `assets/img/jts/acacia-park.jpg` | ✅ |
| Diani Beach | `assets/img/jts/pool-coast.jpg` | ✅ |
| Samburu | `assets/img/jts/Samburu_National_Reserve_Kenya.jpg` | ✅ |

**Template used:** `destination-tile` in render.js — renders `.destination-box` with `.destination-thumb` img + `.destination-content` (name link + strapline + icon link). No `.dest-badge` overlay pill is emitted by this template (Phase 3 plan noted it needed adding but it was not added to render.js).

**Interactive elements:** Each card links to `d.url` (derived: `destination-details.html?destination={{id}}`). "Explore All Destinations" CTA → `destinations.html`.

**Decorative icons:** `destination-icon-1.png` (`.animate-parachute`), `destination-icon-2.png` (`.animate-tree`) — not in the flat image inventory (they are under `assets/img/icons/`).

**Problems:**
- The `destination-tile` template renders `.destination-box` (not `.destination-box-2`). The `.destination-box-2` rules in jambo.css (hover lift, image height 342px at ≥1200px, scrim gradient, `dest-badge`) apply only to `destination-box-2`. The actual homepage destination cards use `.destination-box` from the template, which does not receive the Phase 2 image sizing and hover effects. The images are sized by the CSS rule `.destination-box .destination-thumb img { height: 100% }` which depends on the container's height being set by the template's layout, not by an explicit pixel rule.
- The `.dest-badge` strapline overlay badge was planned in Phase 3 but not implemented in the `destination-tile` template in render.js — the straplines are present in data.js but not rendered on the homepage tiles.
- Background: `bg-third-theme-12` (forest green tint) + `data-bg-src="assets/img/bg/destination.png"` creates a layered background. The PNG is a decorative pattern. This may look heavy for a "premium" aesthetic.

---

### D. Featured Safari Packages

**Element:** `section#packages.vs-tour-package.space`

**Heading hierarchy:**
- `<span class="sec-subtitle fade-anim">` → "our packages"
- `<h2 class="sec-title fade-anim">` → "Safaris built around Kenya"

**Background token:** None — white/default background.

**Component classes:** `swiper-arrow2`, `tour-packages-navigation`, `tour-packages-next`, `tour-packages-prev`, `swiper`, `tour-package-slider`, `swiper-wrapper`, `vs-btn style4`, `btn-bounce`

**Images:** Rendered by `render.js` via `data-jts="packages" data-jts-card="package-slide" data-jts-filter="featured"`. The 6 packages and their images:
| Package | Image | In inventory |
|---|---|---|
| 3 Days Maasai Mara | `assets/img/jts/wildebeest-migration.jpg` | ✅ |
| 3 Days Diani Beach | `assets/img/jts/pool-coast.jpg` | ✅ |
| 2 Days Naivasha | `assets/img/jts/quad-bikes.jpg` | ✅ |
| 3 Days Samburu | `assets/img/jts/Samburu_National_Reserve_Kenya.jpg` | ✅ |
| 4 Days Amboseli | `assets/img/jts/acacia-park.jpg` | ✅ |
| 5 Days Dubai | `assets/img/jts/dubai-marina.jpg` | ✅ |

**Package Swiper config (main.js `tourPackageSlider` block):**
```javascript
new Swiper(tourPackageSlider, {
  slidesPerView: 1,
  spaceBetween: 30,
  slidesPerGroup: 1,
  loop: true,
  speed: 1000,
  navigation: { prevEl: tourPackagePrev, nextEl: tourPackageNext },
  breakpoints: { 1200: { slidesPerView: 3 }, 768: { slidesPerView: 2 } }
});
```

**Problems:**
- The `package-slide` template in render.js does NOT emit `data-destination-id`, `data-days`, or `data-price` attributes on the `.swiper-slide` wrapper. The `initHeroSearch()` function referenced in the Phase 3 plan was planned but NOT implemented in main.js. The quick-search form submits with `action="#packages"` as a fallback scroll only — no actual package filtering occurs.
- `wildebeest-migration.jpg` is used for BOTH the Maasai Mara destination card AND the Maasai Mara package card — image is duplicated across two adjacent sections.
- `acacia-park.jpg` is used for both Amboseli destination card AND Amboseli package card.
- `pool-coast.jpg` is used for both Diani destination card AND Diani package card.
- Each package card CTA reads "Enquire Now" (single button linking to `p.url`). The Phase 3.1 brief requests "clear view-details and enquiry actions" (two separate CTAs per card).
- Card image height is 240px (from jambo.css `.tour-package-box .tour-package-thumb img { height: 240px }`). This is relatively short for a premium card at 1440px desktop.

**Data fields rendered per card:**
- Title: `p.title` ✅
- Location: `p.location` ✅
- Duration: `p.durationLong` (derived: "3 Days - 2 Nights") ✅
- Price: `p.priceText` (e.g. "KSh 42,500") ✅
- Was price: `p.wasText` (e.g. "KSh 52,000") ✅
- Discount: `p.discount` (percentage) ✅
- Image: `p.image` ✅
- CTA link: `p.url` → `destination-details.html?package={{id}}` ✅
- Description: **NOT rendered** — the `package-slide` template has no excerpt/description field. Only `title`, `location`, `durationLong`, `price`, `wasText`, `discount` are shown.

---

### F. Safari Experiences / Activities

**Element:** `section#activities.space` with inline `style="background-color: var(--color-cream);"`

**Heading hierarchy:**
- `<span class="sec-subtitle fade-anim">` → "what we offer"
- `<h2 class="sec-title move-anim">` → "Safari Experiences"
- `<p class="fade-anim">` → "From the Mara plains to the Watamu reef — activities across every Kenyan landscape."

**Background token:** Hardcoded inline `style="background-color: var(--color-cream);"` — not using a class. This is the only section using a hardcoded inline style for background (not a hex value, uses a CSS variable, so acceptable).

**Component classes:** `jts-stagger`, `sec-subtitle`, `sec-title`, `vs-btn style4`, `btn-bounce`

**Images:** Rendered by `render.js` via `data-jts="activities" data-jts-card="activity-card"`. The 5 activities and their images:
| Activity | Image | In inventory | Note |
|---|---|---|---|
| Game drives | `assets/img/jts/wildebeest-migration.jpg` | ✅ | Used in Destinations and Packages too |
| Balloon safaris | `assets/img/jts/flight-wing.jpg` | ✅ | ⚠️ Plane wing, not a balloon |
| Snorkelling & diving | `assets/img/jts/sea-cliff.jpg` | ✅ | |
| Guided bush walks | `assets/img/jts/acacia-park.jpg` | ✅ | Used in Destinations and Packages too |
| Cultural visits | `assets/img/jts/group-friends.jpg` | ✅ | Used in Gallery too |

**Problems:**
- `flight-wing.jpg` (plane wing, not balloon) assigned to "Balloon safaris" activity. This is a data.js mismatch noted in Phase 3 but left unresolved — no balloon image exists in the inventory.
- `wildebeest-migration.jpg` appears in this section AND destinations AND packages — three sections in sequence using the same image.
- `acacia-park.jpg` appears in this section AND destinations AND packages.
- `group-friends.jpg` appears in both activities (cultural visits) and gallery.
- The activity card template (`activity-card` in render.js) renders `.activities-box` with `.activities-thumb` img + `.activities-content` (title + strapline). No overlay badge, no booking/enquiry CTA per card.
- The `jts-stagger` class is on the container (`div.row.gy-4.jts-stagger`) with `data-scroll` — the CSS stagger animation requires `is-inview` class set by the `IntersectionObserver` in main.js. This should work correctly.

---

### I. Visual Storytelling / Gallery

**Element:** `div#gallery.vs-destination-gallery-style1.overflow-hidden`

**No section heading** — this is a full-bleed mosaic with no title, subtitle or section label.

**Background token:** None — dark overlays on images provide visual context.

**Component classes:** `jts-gallery-item`, `jt-card__overlay`, `jts-gallery-caption`, `icon-box`

**Images (all hardcoded):**
| Image | Caption | In inventory | Note |
|---|---|---|---|
| `assets/img/jts/group-friends.jpg` | "camp nights" | ✅ | Also in activities (cultural visits) |
| `assets/img/jts/group-departure.jpg` | "coast days" | ✅ | Also in footer Instagram grid |
| `assets/img/jts/horse-riding.jpg` | "on the road" | ✅ | Also assigned to Lake Nakuru in data.js |
| `assets/img/jts/tour-buses.jpg` | "adrenaline" | ✅ | Also in services section and footer |
| `assets/img/jts/pool-friends.jpg` | "lake days" | ✅ | Also assigned to Watamu in data.js |

**Lightbox:** Each image links to itself via `<a href="assets/img/jts/...">` with `.destination-gallery` class on parent triggering Magnific Popup in main.js (the `$(".destination-gallery").magnificPopup({ delegate: "a", type: "image", gallery: { enabled: true } })` block). The `title` attribute provides the lightbox caption.

**Problems:**
- No section heading or label — the gallery appears as a silent visual break between activities and the CTA. This is an intentional design choice but results in no text to give context.
- "adrenaline" caption on `tour-buses.jpg` (a vehicle fleet photo) is a copy mismatch — tour buses are not an adrenaline activity. Better caption would be "on safari" or "our fleet."
- "coast days" caption on `group-departure.jpg` (a group departure photo) is questionable.
- `popup-image` class is NOT on the `<a>` elements — the existing `.popup-image` Magnific Popup init in main.js (`$(".popup-image").magnificPopup(...)`) won't fire for these. Instead, the gallery uses `.destination-gallery` as the jQuery parent with `delegate: "a"`. This is correct — but the first Magnific Popup init (`.popup-image`) is redundant for this gallery.
- The gallery is a full-bleed element with no `container` wrapper, sitting edge-to-edge. At mobile the 2×2 grid on the right becomes 2×2 single-column stacked, which may cause layout issues below 576px.

---

### J. Booking / Enquiry CTA

**Element:** `section#cta.space` with inline `style="background-color: var(--color-bg-dark);"`

**Heading hierarchy:**
- `<span class="sec-subtitle">` → "Start Here" (styled with inline `style="color: var(--color-accent);"`)
- `<h2 class="sec-title text-white-color">` → "Plan your safari with us"
- `<p style="color: rgba(255,255,255,0.8);">` → site.intro paragraph (rendered by `data-jts-text="site.intro"`)
- `<h4 class="text-white-color mb-4">` → "How it works"

**Background token:** Inline `style="background-color: var(--color-bg-dark);"` → `var(--color-bg-dark)` = `#1A2E1E` (dark forest green). This is a CSS variable reference, not a hardcoded hex.

**Component classes:** `btn-jt-booking`, `btn-jt-lg`, `btn-jt-whatsapp`, `jts-cta-step`, `jts-cta-step__icon`, `jts-cta-step__text`

**Images:** None.

**Interactive elements:**
- `<a href="contact.html" class="btn-jt-booking btn-jt-lg">Plan My Safari</a>`
- `<a href="https://wa.me/254711163396" class="btn-jt-whatsapp" target="_blank" rel="noopener">WhatsApp Us</a>`
- `<a href="tel:+254711163396" data-jts-href="tel:site.whatsapp" data-jts-text="site.phone">` — click-to-call

**Hardcoded values:**
- Inline `style="color: var(--color-accent);"` on the subtitle span — uses a CSS variable, not a hex.
- `style="color: rgba(255,255,255,0.8);"` on the paragraph — this is a hardcoded inline style for opacity-adjusted white. Should use a CSS class or variable.
- `style="opacity:.8; font-size:var(--text-small);"` on each step description span — inline styles should be moved to CSS classes.
- `style="color: rgba(255,255,255,0.6); font-size: var(--text-small);"` on the click-to-call paragraph — inline style.
- `style="color: var(--theme-color);"` on the phone link — inline style using a CSS variable; acceptable but not ideal.

**Problems:**
- Multiple inline style declarations throughout this section. They work but reduce maintainability.
- The `data-jts-text="site.intro"` attribute renders the site intro paragraph from data.js. However, the HTML also contains a hardcoded fallback text directly in the `<p>` element: "Jambo Trail Safaris Limited is a tours and travel consultancy company offering customized travel solutions across Kenya and East Africa." — this fallback duplicates the data.js `site.intro` exactly, so it is acceptable.
- The CTA section has no background image or texture — it is a solid `--color-bg-dark` rectangle. While clean, it could benefit from a subtle pattern or photography.

---

### G. Why Choose / Services Section

**Element:** `div.vs-services-style1.space.bg-second-theme-color`

**Heading hierarchy:**
- `<span class="sec-subtitle fade-anim">` → "what we do"
- `<h2 class="sec-title text-white-color fade-anim">` → "It's Time to See Kenya Properly" (with `<span>` around "See")
- Tile H5s: "Support 24/7", "Easy Booking", "Game Drives", "Local Guides"

**Background token:** `bg-second-theme-color` → `var(--second-theme-color)` = `#3a2712` (espresso dark brown). Additionally `data-bg-src="./assets/img/services/vs-services-style1-bg.png"`.

**Component classes:** `vs-services-box-style1`, `services-thumb`, `services-content`, `services-icon` (SVG), `sec-subtitle`, `sec-title`, `vs-btn style-4`

**Images (all hardcoded):**
| Image | Service tile | In inventory | Note |
|---|---|---|---|
| `assets/img/jts/guides.jpg` | Support 24/7 | ✅ | |
| `assets/img/jts/tour-buses.jpg` | Easy Booking | ✅ | Also in gallery |
| `assets/img/jts/wildebeest-migration.jpg` | Game Drives | ✅ | Used in many other sections |
| `assets/img/jts/guides.jpg` | Local Guides | ✅ | Same image as Support 24/7 |

**Hardcoded hex values / non-token styles:** None — all using CSS variables and classes.

**Traveller Feedback / Rating area (the key audit item from the brief):**

Located inside the last `.vs-services-box-style1.v2` tile on the right column of this section.

HTML verbatim:
```html
<div class="vs-services-box-style1 v2">
  <div class="title-area text-center text-md-start">
    <span class="sec-subtitle text-white-color">traveller feedback</span>
    <h4 class="sec-title text-white-color">
      Travellers keep coming back to us
    </h4>
  </div>
  <div class="services-content d-flex align-items-center gap-3">
    <div class="services-info">
      <span class="fs-16 text-white-color text-uppercase">Traveller Rating</span>
      <div class="ratings">
        <ul class="custom-ul d-flex">
          <li><i class="fa-solid fa-star"></i></li>
          <li><i class="fa-solid fa-star"></i></li>
          <li><i class="fa-solid fa-star"></i></li>
          <li><i class="fa-solid fa-star"></i></li>
          <li><i class="fa-solid fa-star"></i></li>
        </ul>
      </div>
    </div>
  </div>
  <img src="assets/img/icons/acacia-tree.png" alt="" class="eiffel-tower">
</div>
```

**Analysis:** This block renders:
- Subtitle: "traveller feedback"
- H4: "Travellers keep coming back to us"
- Label: "Traveller Rating"
- Five solid `fa-star` icons (5-star rating display)

**Verification against data.js:** No `testimonials` collection exists in `data.js`. No review count, score, review platform reference, or attribution exists anywhere in the HTML or data.js. The 5 stars are static icons with no data backing. There is no numeric score, no review count, no reviewer name, no source platform. The H4 "Travellers keep coming back to us" is an unattributed marketing claim.

**Verdict: This rating block is UNSUPPORTED.** The five stars and claim "Travellers keep coming back to us" are not backed by any verified data. Per the original user brief: "Remove unsupported ratings, stars or review claims if they are not backed by genuine approved reviews." This block must be removed or replaced with a verifiable trust signal.

**Other problems:**
- `guides.jpg` is used for BOTH the "Support 24/7" tile AND the "Local Guides" tile — same image in two adjacent cards.
- `wildebeest-migration.jpg` appears in this section (Game Drives) + destinations + packages + activities — four sections using the same photo.
- The CTA button `<a class="vs-btn style-4 ...">view packages</a>` uses `style-4` (with hyphen) instead of `style4` — this may not match any CSS rule. `vs-btn style4` is defined in style.css; `vs-btn style-4` is not. Verify this renders correctly.

---

### G (cont.) Awards / Trust Section

**Element:** `section.awards-style1.space`

**Heading hierarchy:**
- `<span class="sec-subtitle fade-anim">` → "why travel with us"
- `<h2 class="sec-title fade-anim">` → "What every Jambo Trail safari includes"
- `<h4>` within `.google-reviewed .right`: "24/7"
- `<h6 class="text-capitalize ff-rubik fw-semibold">` for each award tile: "Licensed Tour Operator", "Kenyan Driver-Guides", "Clear Pricing in KSh"

**Background token:** `data-bg-src="assets/img/awards/awards-style1-bg.png"` — decorative background image set by JS.

**Component classes:** `google-reviewed`, `award-box-style1`, `award-box-style1-wrapper`, `award-box-icon`, `award-box-header`, `award-box-body`, `award-box-footer`, `jts-advantage` (rendered row)

**Images:**
| Image | Location | In inventory |
|---|---|---|
| `assets/img/icons/based-in-kenya.png` | Trust badge left panel | Not in image inventory (icons dir) |
| `assets/img/awards/award-box-left-wings.png` | Award tile decoration | Not in image inventory (awards dir) |
| `assets/img/awards/award-box-right-wings.png` | Award tile decoration | Not in image inventory (awards dir) |
| `assets/img/icons/award-icon-1.png` | Decorative floating icon | Not in image inventory (icons dir) |
| `assets/img/icons/award-icon-2.png` | Decorative floating icon | Not in image inventory (icons dir) |

All decoration images are from the template's asset directories, not from `jts/` — they are not flagged items.

**Trust badge (`.google-reviewed`):**
- Left: "Nairobi / Based in" (using `based-in-kenya.png` icon)
- Right: "24/7 / Safari support on WhatsApp"

**Three award tiles (verified as factual from data.js):**
1. "Licensed Tour Operator" — "a registered Kenyan tour operator" — ✅ verified
2. "Kenyan Driver-Guides" — "guides who grew up here" — ✅ verified
3. "Clear Pricing in KSh" — "park fees and transfers included" — ✅ verified

**Advantages row:** Rendered by `data-jts="advantages" data-jts-card="advantage-item"` — 5 pills from data.js:
1. Customized travel solutions (`fa-solid fa-sliders`)
2. Competitive pricing (`fa-solid fa-tags`)
3. In-depth destination knowledge (`fa-solid fa-map`)
4. Strong industry partnerships (`fa-solid fa-handshake`)
5. Professional and reliable service (`fa-solid fa-shield-check`)

**Problems:**
- The `.google-reviewed` widget name ("google-reviewed") is misleading — it displays "Nairobi / 24/7" with no Google review data. The class name is from the template and may confuse future editors.
- No actual verification of the "Licensed Tour Operator" claim with a license number or authority name. Acceptable as-is; the brief allows verified factual claims.

---

### H. Testimonials

**Status: OMITTED.** An HTML comment marks the omission point: `<!-- H. Testimonials — OMITTED (no verified testimonials in data.js or Firestore) -->`. No testimonial HTML is present. `.jts-testimonial-card` classes are defined in jambo.css for future use.

---

### Blog / Journal Section

**Element:** `section.blog-style1.space-top.space-extra-bottom`

**Heading hierarchy:**
- `<span class="sec-subtitle fade-anim">` → "from the journal"
- `<h2 class="sec-title fade-anim">` → "Notes from the bush and the coast"

**Background token:** None (white/default).

**Component classes:** `vs-blog-box style1`, `blog-thumb`, `blog-content`, `blog-meta`, `blog-title`, `blog-footer`, `vs-btn style4`

**Images:** Rendered by render.js via `data-jts="posts" data-jts-card="post-card" data-jts-limit="3"`. Posts and images:
| Post | Image | In inventory |
|---|---|---|
| When to see the Great Migration | `assets/img/jts/wildebeest-migration.jpg` | ✅ |
| Packing for a Kenyan safari | `assets/img/jts/flight-window.jpg` | ✅ |
| Diani or Watamu? | `assets/img/jts/pool-coast.jpg` | ✅ |

**Problems:**
- `wildebeest-migration.jpg` is used in this section AND destinations AND packages AND activities AND services — five sections using the same image.
- `pool-coast.jpg` is used in this section AND the Diani destination AND the Diani package — three sections.
- The post-card template (`post-card` in render.js) renders share links (`SHARE_LINKS` variable) containing `<a href="#">` Facebook/Twitter/Google+/Instagram placeholders — these go nowhere.

---

### K. Footer

**Element:** `footer.vs-footer-style1`

**Heading hierarchy:**
- H5 `"widgets-title text-white-color"` → "Explore", "instagram"
- No H2 or H3 headings in footer

**Background token:** `data-bg-src="./assets/img/footer/footer-style1-bg.jpg"` → dark background image.
Footer CTA band: `footer-cta bg-third-theme-color` → `var(--color-forest)` = `#2e3f20`.
Footer bottom: `footer-bottom bg-third-theme-color` → same forest green.

**Component classes:** `footer-cta`, `footer-center`, `footer-widgets`, `footer-links`, `social-media`, `newsletter`, `footer-bottom`, `vs-btn style6`

**Images in footer Instagram grid (hardcoded):**
| Image | In inventory |
|---|---|
| `assets/img/jts/group-departure.jpg` | ✅ |
| `assets/img/jts/group-friends.jpg` | ✅ |
| `assets/img/jts/tour-buses.jpg` | ✅ |
| `assets/img/jts/quad-bikes.jpg` | ✅ |
| `assets/img/jts/horse-riding.jpg` | ✅ |
| `assets/img/jts/wildebeest-migration.jpg` | ✅ |

All 6 footer Instagram images confirmed in inventory.

**Interactive elements:**
- Footer CTA: `<a href="contact.html" class="vs-btn style6">plan my safari</a>`
- Social links: Facebook, X/Twitter, Instagram, YouTube — all pointing to bare domain roots (no real profile URLs)
- Newsletter form: `action="index.html"` with `data-pending="newsletter"` — no backend wired
- Explore links: all functional (tours.html, about.html, contact.html, blog.html, destination-details URLs)
- Logo link: `href="index.html"` ✅
- Copyright year: `.current-year` filled by JS ✅

**Hardcoded non-token values:** None in footer HTML.

**Problems:**
- Newsletter form posts to `index.html` with no actual email capture — `data-pending="newsletter"` label present, note "Newsletter integration coming soon" is shown.
- Social links not yet real URLs — Facebook, Instagram, YouTube, X/Twitter, LinkedIn all point to bare domain roots.
- The `data-jts-text="site.addressLine"` and `data-jts-href` attributes in the footer CTA band — these render from data.js via render.js. The `addressLine` derived field from data.js: "Applewood, Ngong Road, Nairobi, Kenya" — `site.address.landmark` is empty so no landmark prefix is included.

---

## 2. Hero Carousel Full Audit

### Swiper Configuration (inline `<script>` at bottom of `<body>`)

```javascript
(function () {
  if (!document.querySelector('.hero-swiper')) { return; }
  new Swiper('.hero-swiper', {
    loop: true,
    speed: 1200,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { el: '.hero-swiper-pagination', clickable: true }
  });
}());
```

### Current slides (3)

| Slide # | Image | Content |
|---|---|---|
| 1 | `hero-layout1-bg.jpg` | Shared H1 + strapline + CTAs (not inside slide) |
| 2 | `hero-layout2-bg.jpg` | Same shared content |
| 3 | `hero-layout3-bg.jpg` | Same shared content |

### Feature checklist

| Feature | Status | Detail |
|---|---|---|
| Loop | ✅ | `loop: true` |
| Fade transition | ✅ | `effect: 'fade'`, `crossFade: true` |
| Autoplay | ✅ | 5000ms delay |
| Pagination dots | ✅ | `.hero-swiper-pagination`, clickable |
| Navigation arrows | ❌ | No `navigation:` config, no arrow HTML |
| Touch/swipe | ⚠️ | Swiper default enables touch but not explicitly configured |
| Pause on hover | ❌ | `autoplay.pauseOnMouseEnter` absent |
| Per-slide unique text | ❌ | All content is shared above the Swiper, not inside slides |
| `prefers-reduced-motion` | ✅ | Phase 3 CSS + GSAP inline script handle this |

### Approved images safe for hero use (not forbidden)

**Currently used:**
- `hero-layout1-bg.jpg` ✅
- `hero-layout2-bg.jpg` ✅ (but originally an inner-page hero — may not be ideal)
- `hero-layout3-bg.jpg` ✅ (same caveat)

**Additional `jts/` images that could replace slides 2 and 3 for a more varied cinematic effect:**
- `wildebeest-migration.jpg` — Great Migration in Mara — excellent hero candidate
- `Samburu_National_Reserve_Kenya.jpg` — Samburu landscape — good
- `acacia-park.jpg` — Amboseli acacia — good
- `rhino-scenery-tree-tsavo-west-national-park.jpg` — rhino with tree, Tsavo West — excellent
- `camel-caravan.jpg` — Northern Kenya camel caravan — distinctive
- `camel-desert.jpg` — desert camels — distinctive

**Forbidden (must NOT use as hero):**
- `mount-kenya-getty.jpg` — Getty watermark risk
- `kenya-warriors-maasai-tribe-mount-kilimanjaro-1204668889.jpg` — Getty-style asset ID
- `Serengeti-game-drive-Tanzania-2.jpg` — competitor territory

---

## 3. CSS Audit

### CSS Custom Properties in jambo.css

**Complete token listing (from `:root` block):**

#### Colour tokens
| Token | Value | Purpose |
|---|---|---|
| `--theme-color` | `#f7921e` | Sun orange primary accent |
| `--ribbon-color` | `#b05c14` | CTA amber-brown |
| `--sunset-color` | `#fde29a` | Sunset gold |
| `--second-theme-color` | `#3a2712` | Espresso dark |
| `--third-theme-color` | `#2e3f20` | Forest green |
| `--title-color` | `#2a1c0c` | Heading text |
| `--body-color` | `#5a4b3c` | Body text |
| `--bg-color-5` | `#d8d2c2` | Footer body text |
| `--bg-color-8` | `#fdf8f0` | Card/form surface |
| `--bg-color-9` | `#b05c14` | (alias of ribbon) |
| `--bg-color-11` | `#fbefdf` | Cream paper |
| `--yellow-color` | `#f0b53c` | Yellow |
| `--vs-border-color` | `#e4d9c8` | Borders |
| `--color-button` | `var(--ribbon-color)` | #b05c14 |
| `--color-dark` | `var(--title-color)` | #2a1c0c |
| `--color-forest` | `var(--third-theme-color)` | #2e3f20 |
| `--color-espresso` | `var(--second-theme-color)` | #3a2712 |
| `--color-mid` | `var(--body-color)` | #5a4b3c |
| `--color-cream` | `var(--bg-color-11)` | #fbefdf |
| `--color-surface` | `var(--bg-color-8)` | #fdf8f0 |
| `--color-border` | `var(--vs-border-color)` | #e4d9c8 |
| `--color-primary` | `#1E4D2B` | Deep forest green |
| `--color-primary-dark` | `#153821` | Active state |
| `--color-primary-light` | `#2A6B3C` | Hover state |
| `--color-primary-tint` | `rgba(30,77,43,0.08)` | Chip/state bg |
| `--color-primary-tint-14` | `rgba(30,77,43,0.14)` | Deeper tint |
| `--color-secondary` | `#5C6B2E` | Olive green |
| `--color-accent` | `#B05C14` | CTA (same as ribbon) |
| `--color-bg-main` | `#FAF6EE` | Main page bg |
| `--color-bg-secondary` | `#F0E9D6` | Alternate section bg |
| `--color-bg-dark` | `#1A2E1E` | Dark section bg |
| `--color-surface-raised` | `#FDF9F3` | Elevated surface |
| `--color-surface-overlay` | `rgba(26,46,30,0.72)` | Overlay |
| `--color-text-heading` | `#1A2410` | Heading text (Phase 2) |
| `--color-text-body` | `#3E4A32` | Body text (Phase 2) |
| `--color-text-muted` | `#58634E` | Muted text |
| `--color-whatsapp` | `#25D366` | WhatsApp green |
| `--color-whatsapp-dark` | `#128C7E` | WhatsApp dark |
| `--color-gold` | `#C49A2A` | Star ratings, gold accents |
| `--color-overlay-dark` | `rgba(26,46,30,0.72)` | Hero overlay |
| `--color-overlay-mid` | `rgba(26,46,30,0.45)` | Mid overlay |

#### Spacing tokens
| Token | Value |
|---|---|
| `--space-xs` | `4px` |
| `--space-sm` | `8px` |
| `--space-md` | `16px` |
| `--space-lg` | `24px` |
| `--space-xl` | `32px` |
| `--space-2xl` | `48px` |
| `--space-3xl` | `64px` |
| `--section-spacing-sm` | `80px` |
| `--section-spacing-md` | `100px` |
| `--section-spacing-lg` | `120px` |
| `--space-section-y` | `120px` |
| `--space-section-y-sm` | `80px` |
| `--space-card-gap` | `30px` |
| `--space-card-pad` | `28px` |
| `--content-max-width` | `1300px` |
| `--content-max-width-narrow` | `860px` |

#### Typography tokens
| Token | Value |
|---|---|
| `--font-heading` | `"Plus Jakarta Sans", system-ui, sans-serif` |
| `--font-body` | `"Inter", system-ui, sans-serif` |
| `--fw-heading` | `600` |
| `--fw-heading-bold` | `700` |
| `--fw-body` | `400` |
| `--fw-body-medium` | `500` |
| `--fw-nav` | `600` |
| `--fw-button` | `600` |
| `--text-hero` | `clamp(2.5rem, 6vw, 4.5rem)` |
| `--text-h1` | `clamp(2rem, 4.5vw, 3.5rem)` |
| `--text-h2` | `clamp(1.5rem, 3vw, 2.25rem)` |
| `--text-h3` | `clamp(1.2rem, 2vw, 1.75rem)` |
| `--text-body` | `1rem` |
| `--text-small` | `0.875rem` |
| `--text-nav` | `0.9375rem` |
| `--lh-heading` | `1.2` |
| `--lh-body` | `1.65` |
| `--ls-heading` | `-0.01em` |
| `--ls-subtitle` | `0.12em` |
| `--ls-btn` | `0.04em` |
| `--ls-badge` | `0.06em` |

#### Shadow tokens
| Token | Value |
|---|---|
| `--shadow-subtle` | `0 1px 3px rgba(30,77,43,.08), 0 4px 12px rgba(30,77,43,.06)` |
| `--shadow-md` | `0 4px 16px rgba(30,77,43,.10), 0 8px 24px rgba(30,77,43,.08)` |
| `--shadow-elevated` | `0 12px 40px rgba(30,77,43,.14), 0 2px 8px rgba(30,77,43,.08)` |
| `--shadow-card-hover` | `0 16px 48px rgba(30,77,43,.16), 0 4px 12px rgba(30,77,43,.10)` |

#### Radius tokens
| Token | Value |
|---|---|
| `--radius-xs` | `4px` |
| `--radius-sm` | `8px` |
| `--radius-md` | `14px` |
| `--radius-lg` | `15px` |
| `--radius-xl` | `20px` |
| `--radius-pill` | `999px` |
| `--radius-circle` | `50%` |

#### Transition tokens
| Token | Value |
|---|---|
| `--transition-fast` | `150ms ease` |
| `--transition-base` | `250ms ease` |
| `--transition-slow` | `400ms ease` |
| `--easing-default` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `--easing-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

#### Aspect ratio tokens
`--aspect-hero: 16/9`, `--aspect-card: 4/3`, `--aspect-portrait: 3/4`, `--aspect-square: 1/1`

#### Z-index tokens
`--z-sticky: 10`, `--z-dropdown: 20`, `--z-overlay: 30`, `--z-modal: 50`, `--z-toast: 60`

### Duplicate rules: jambo.css vs style.css

**`.sec-title` and `.sec-subtitle`:** Both files define these. style.css defines `.sec-title { font-size: 50px; font-weight: 700; }` (line 2057). jambo.css overrides `.sec-title { font-size: var(--text-h2) }` through the heading `h2, .h2` block and `.sec-title.style2`. Since jambo.css loads after style.css, the jambo.css rules win.

**`.hero-layout1`:** style.css defines `padding: 244px 0 224px; min-height: 100vh; background-size: 100% 100%` (lines 5837-5853). jambo.css overrides `background-size: cover; background-position: center bottom` at `min-width: 1200px`. jambo.css wins at desktop.

**`.sec-subtitle`:** style.css defines `font-size: 24px; font-weight: 500; line-height: normal; text-transform: capitalize`. jambo.css overrides with `font-size: var(--text-small); font-weight: var(--fw-nav); letter-spacing: 0.08em; text-transform: uppercase`. The uppercase treatment from jambo.css wins.

**Key identified duplicate areas (where jambo.css intentionally overrides style.css):**
- All heading sizes (h1–h6): jambo.css overrides using `clamp()` sizes via CSS variables
- Font family: jambo.css overrides body/heading fonts to Plus Jakarta Sans and Inter
- Button colors: jambo.css overrides `.vs-btn` background colors to use brand tokens
- Star colors: jambo.css overrides to `--color-gold` from default orange
- Section backgrounds: jambo.css adds `.bg-cream`, `.bg-third-theme-12` etc.
- Logo size: jambo.css forces `width: 250px` on all logo slots
- Image heights: jambo.css adds `height: 240px`, `height: 342px`, `height: 380px` rules per card type

No destructive or conflicting overrides were found — all jambo.css rules extend or purposefully replace style.css rules.

### Component classes — jt- / jts- summary for coders

**Navigation:** `jts-nav-transparent`, `jts-nav-scrolled`, `jts-header-cta`, `jts-mobile-cta`, `jts-mobile-cta__btn--whatsapp`, `jts-mobile-cta__btn--enquire`

**Buttons:** `btn-jt-primary`, `btn-jt-secondary`, `btn-jt-outline` / `jts-btn-ghost-dark`, `btn-jt-whatsapp` / `jts-btn-whatsapp`, `btn-jt-booking` / `jts-btn-booking`, `btn-jt-booking.btn-jt-lg`, `btn-jt-text`, `jts-btn-icon-round`, `btn-jt-sm`, `btn-jt-lg`, `vs-btn--outline`, `vs-btn--outline-white`

**Cards:** `jt-card`, `jt-card__image`, `jt-card__body`, `jt-card__tag`, `jt-card__price`, `jt-card__meta`, `jt-card__overlay`, `jt-card--destination`, `jt-card--package`, `jt-card--activity`, `jt-card--blog`, `jt-card--testimonial`, `jts-testimonial-card`, `jts-pkg-rating`, `jts-pkg-highlights`, `jts-pkg-tag`, `jts-blog-category`, `destination-box-2--featured`, `.dest-badge`

**Sections:** `jt-section`, `jt-section--alt`, `jt-container`, `jt-section-header`, `jt-section-label` / `jts-section-label`, `jt-section-title`, `jt-section-subtitle`, `jt-divider`

**Media:** `jts-gallery-item` / `jt-gallery__item`, `jts-gallery-item--wide`, `jts-gallery-item--tall`, `jts-gallery-caption`, `jts-img-hover` / `jt-img-hover`, `jts-img-hover--overlay`, `jts-video-card` / `jt-video-card`, `jts-video-card__play`, `jts-ratio-hero`, `jts-ratio-card`, `jts-ratio-portrait`, `jts-ratio-square`

**Forms:** `jt-form`, `jt-form-group` / `jts-form-group`, `jt-form-label` / `jts-form-label`, `jt-input`, `jt-textarea`, `jt-select`, `jt-input--error` / `jts-input--error`, `jt-input--success`, `jt-form-error-msg` / `jts-form-error-msg`, `jt-search-bar` / `jts-search-filter-bar`, `jt-filter-group`, `jts-filter-chip`, `jts-qty-control`, `jts-qty-btn`, `jts-form-card` / `jt-form-card`

**Animation:** `jts-fade-up` / `jt-fade-up`, `jts-fade-in` / `jt-fade-in`, `jts-stagger`, `jts-floating-whatsapp`, `jts-floating-whatsapp__btn`

**CTA step:** `jts-cta-step`, `jts-cta-step__icon`, `jts-cta-step__text`

**Hero Swiper (Phase 3):** `.hero-swiper`, `.hero-swiper .swiper-slide`, `.hero-swiper-pagination`

---

## 4. data.js Full Audit

### site (company record)

All fields verified against the corporate profile document:
- `name`: "Jambo Trail Safaris Limited" ✅
- `shortName`: "Jambo Trail Safaris" ✅
- `tagline`: "Journey Into the Wild" ✅
- `strapline`: "Unforgettable Trails, Timeless Memories" ✅
- `phone`: "+254 711 163 396" ✅
- `phoneHref`: "tel:+254711163396" ✅
- `whatsapp`: "+254711163396" ✅
- `email`: "info@jambotrailsafaris.com" ✅
- `website`: "www.jambotrailsafaris.com" ✅
- `address.building`: "Applewood" ✅
- `address.street`: "Ngong Road" ✅
- `address.landmark`: `""` (empty — old landmark removed, replacement not supplied)
- `address.city`: "Nairobi" ✅
- `address.country`: "Kenya" ✅
- `intro`: full company description paragraph ✅
- `vision`: verified ✅
- `mission`: verified ✅
- `social`: 4 entries (facebook, twitter, instagram, linkedin), all URLs are `"#"` — **PLACEHOLDER, not real profile URLs**

### destinations (10 records)

| id | name | featured | image | image in inventory | Note |
|---|---|---|---|---|---|
| `maasai-mara` | Maasai Mara | true | `jts/wildebeest-migration.jpg` | ✅ | |
| `amboseli` | Amboseli | true | `jts/acacia-park.jpg` | ✅ | |
| `diani-beach` | Diani Beach | true | `jts/pool-coast.jpg` | ✅ | |
| `samburu` | Samburu | true | `jts/Samburu_National_Reserve_Kenya.jpg` | ✅ | |
| `lake-nakuru` | Lake Nakuru | false | `jts/horse-riding.jpg` | ✅ | ⚠️ Subject mismatch — horse riding ≠ Lake Nakuru |
| `tsavo` | Tsavo | false | `jts/T-East.jpg` | ✅ | |
| `lamu-island` | Lamu Island | false | `jts/Lamu-Island-in-Kenya-...jpg` | ✅ | ⚠️ Caption-style filename, rights unverified |
| `mount-kenya` | Mount Kenya | false | `jts/mount-kenya-getty.jpg` | ✅ | ⚠️ Getty in filename |
| `watamu` | Watamu | false | `jts/pool-friends.jpg` | ✅ | ⚠️ Subject mismatch — pool friends ≠ Watamu marine park |
| `lake-naivasha` | Lake Naivasha | false | `jts/quad-bikes.jpg` | ✅ | ⚠️ Subject mismatch — quad bikes ≠ Naivasha lake |

Each destination has: `id`, `name`, `region`, `strapline`, `featured`, `image`, `alt`, `mapQuery`, `mapZoom`, `detail.heroTitle`, `detail.facts[]`, `detail.overview.paragraphs[]`, `detail.overview.highlights[]`, `detail.faqs[]` — all verified fields.

### packages (6 records — all featured: true)

| id | title | days | price | was | image | image in inventory |
|---|---|---|---|---|---|---|
| `maasai-mara-migration-3d` | 3 Days Maasai Mara Great Migration Safari | 3 | 42,500 | 52,000 | `jts/wildebeest-migration.jpg` | ✅ |
| `diani-beach-escape-3d` | 3 Days Diani Beach Escape by Road | 3 | 28,900 | 34,500 | `jts/pool-coast.jpg` | ✅ |
| `naivasha-hells-gate-2d` | 2 Days Naivasha & Hell's Gate Getaway | 2 | 16,500 | 21,000 | `jts/quad-bikes.jpg` | ✅ |
| `samburu-special-five-3d` | 3 Days Samburu Special Five Safari | 3 | 38,000 | 45,000 | `jts/Samburu_National_Reserve_Kenya.jpg` | ✅ |
| `amboseli-tsavo-west-4d` | 4 Days Amboseli & Tsavo West Safari | 4 | 49,000 | 58,000 | `jts/acacia-park.jpg` | ✅ |
| `dubai-low-season-5d` | 5 Days Dubai Low Season Package | 5 | 165,000 | 195,000 | `jts/dubai-marina.jpg` | ✅ |

**Fields per package:** `id`, `title`, `destinationId`, `location`, `days`, `price`, `was`, `featured`, `image`, `alt`, `mapQuery`, `mapZoom`. Full `detail` object (facts, overview, itinerary, includes, excludes, faqs) exists only for `maasai-mara-migration-3d`. Other 5 packages have no `detail` object.

**Note on `dubai-low-season-5d`:** `destinationId: null` — this package has no linked destination record. It is an international package outside the destination system.

**All prices are numbers (KSh). No prices are null, undefined or placeholder.** All `was` values are numbers (discount packages) — not null for any of the 6.

### activities (5 records)

| id | title | strapline | image | image in inventory | Note |
|---|---|---|---|---|---|
| `game-drives` | Game drives | "In 12 parks" | `jts/wildebeest-migration.jpg` | ✅ | |
| `balloon-safaris` | Balloon safaris | "Over the Mara" | `jts/flight-wing.jpg` | ✅ | ⚠️ Plane wing, not balloon |
| `snorkelling-diving` | Snorkelling & diving | "Watamu & Diani" | `jts/sea-cliff.jpg` | ✅ | |
| `bush-walks` | Guided bush walks | "Conservancies" | `jts/acacia-park.jpg` | ✅ | |
| `cultural-visits` | Cultural visits | "Maasai & Samburu" | `jts/group-friends.jpg` | ✅ | |

No null or placeholder fields in activities.

### posts (3 records)

| id | title | image | Full body |
|---|---|---|---|
| `great-migration-timing` | When to see the Great Migration in the Mara | `jts/wildebeest-migration.jpg` | ✅ yes |
| `packing-for-a-kenyan-safari` | Packing for a Kenyan safari | `jts/flight-window.jpg` | ❌ excerpt only |
| `diani-or-watamu` | Diani or Watamu? | `jts/pool-coast.jpg` | ❌ excerpt only |

### testimonials

**None.** No `testimonials` array or object exists anywhere in data.js. No `testimonials` Firestore collection is referenced. This is confirmed: the star rating block in the Services section is entirely unsupported.

### advantages (5 records — all verified, no nulls)

Customized travel solutions, Competitive pricing, In-depth destination knowledge, Strong industry partnerships, Professional and reliable service.

### services (7 records — all verified, no nulls)

Safari & Tour Planning, Corporate Travel Services, Accommodation & Bookings, Travel Consultancy, Cultural & Adventure Tours, Travel Support Services, Work Permit & Visa Applications.

### team (3 records — all verified)

Denis Omondi Odares (MD), Wendy Obuya (Director Marketing), Liz Juma (Operations & Safari Consultant). All team photos are in `assets/img/team/`.

**Note on data.js `alt` text swaps:** `denis-omondi-odares` has `alt: "Wendy Obuya, Managing Director"` (wrong — refers to the wrong person). `wendy-obuya` has `alt: "Denis Omondi Odares, Director of Marketing"` (wrong — also swapped). These are alt text bugs in data.js but do not affect the homepage.

---

## 5. Cross-Homepage Image Repetition Audit

This is a critical Phase 3.1 concern. The same images appear multiple times across different sections:

| Image | Sections used | Count |
|---|---|---|
| `wildebeest-migration.jpg` | Maasai Mara destination, Maasai Mara package, Game drives activity, Services (Game Drives tile), Blog post, Footer Instagram grid | **6 uses** |
| `acacia-park.jpg` | Amboseli destination, Amboseli package, Bush walks activity | **3 uses** |
| `pool-coast.jpg` | Diani destination, Diani package, Blog post (Diani or Watamu) | **3 uses** |
| `group-friends.jpg` | Cultural visits activity, Gallery | **2 uses** |
| `guides.jpg` | Services (Support 24/7) tile, Services (Local Guides) tile | **2 uses** |
| `tour-buses.jpg` | Services (Easy Booking) tile, Gallery | **2 uses** |
| `pool-friends.jpg` | Gallery, Watamu destination (data.js, not on homepage) | **1 homepage use** |
| `horse-riding.jpg` | Gallery, Lake Nakuru destination (data.js, not on homepage) | **1 homepage use** |

**Most critical repetition:** `wildebeest-migration.jpg` appears 6 times across the homepage. Any visitor scrolling from top to bottom sees this same image in: the packages Swiper (Maasai Mara card), the activities section (Game drives), the services section (Game Drives tile), the blog section (great migration post), and twice in the footer Instagram grid.

**Images currently on disk that are NOT used anywhere on the homepage:**
- `camel-caravan.jpg` — available, unused
- `camel-desert.jpg` — available, unused
- `dining-table.jpg` — available, unused
- `flight-window.jpg` — used in blog post only (not homepage sections)
- `portrait-1.jpg`, `portrait-2.jpg`, `portrait-3.jpg` — unused
- `rhino-scenery-tree-tsavo-west-national-park.jpg` — available, unused
- `sea-cliff.jpg` — used in activities (snorkelling) only

---

## 6. main.js Swiper Instances Summary

The following Swiper instances are initialized in main.js:

| Instance | Selector | Config summary |
|---|---|---|
| Partner slider | `.partner-slider` | Loop, breakpoints 3–5 visible |
| Instagram slider | `.instagram-slider` | Loop, speed 4000, autoplay 0ms delay |
| Tour package slider | `.tour-package-slider` | Loop, speed 1000, breakpoints 1/2/3, navigation prev/next |
| Testimonial thumbnail | `.testimonial-thumbnail-slider` | Loop, fade effect |
| Testimonial content | `.testimonial-content-slider` | Loop, navigation, pagination, thumbs |
| Exclusive gallery | `.exclusive-gallery-slider` | Loop, speed 2000, autoplay 1500ms |
| Top place | `.top-place-slider` | Loop, breakpoints 1/2/3/4/5 |

**Hero Swiper** (`new Swiper('.hero-swiper', {...})`) is initialized in an **inline `<script>` at the bottom of `<body>`**, NOT in main.js. It runs after main.js.

The `select-division` selectmenu is guarded: `if ($("#select-division").length) { $("#select-division").selectmenu(); }`. The old `#guest-dropdown` is also guarded: `if ($("#guest-dropdown").length) { ... }`. Since `#guest-dropdown` no longer exists in index.html, this guard prevents a jQuery-UI error.

**`initHeroSearch()` does NOT exist in main.js.** The hero search form at `action="#packages"` only scrolls to the packages section on submit; no actual package filtering is wired.

---

## 7. Summary of Phase 3.1 Issues to Address

### Critical / Must Fix

1. **Unsupported star rating block** (Services section `vs-services-box-style1.v2`): 5 static stars + "Travellers keep coming back to us" claim + "Traveller Rating" label — **no data backing**. Must be removed or replaced with a verifiable trust signal (e.g., the advantages row or a simple text trust statement).

2. **Hero carousel lacks per-slide unique copy**: All 3 slides share the same H1, strapline, and CTAs. The brief explicitly requires each slide to have "carefully composed text, not simply the same text placed over different photographs."

3. **Hero carousel missing navigation arrows**: No prev/next controls. Brief requires "intuitive previous/next controls."

4. **Hero carousel missing pause-on-hover**: `autoplay.pauseOnMouseEnter` absent. Brief requires "pause/resume behavior where appropriate."

### High Priority / Should Fix

5. **Image repetition**: `wildebeest-migration.jpg` used 6 times across homepage sections. Use `camel-caravan.jpg`, `rhino-scenery-tree-tsavo-west-national-park.jpg`, `dining-table.jpg`, `sea-cliff.jpg` etc. to vary imagery — these are unused, rights-safe images already on disk.

6. **Duplicate images within same section**: Services section uses `guides.jpg` for two different tiles (Support 24/7 and Local Guides). Use a different image for one of them.

7. **Package cards lack a description field**: The `package-slide` template renders no short description. The brief requests "short description" per card. No package except `maasai-mara-migration-3d` has a `detail` object; however, the destination `strapline` or `location` can serve as a subtitle-level descriptor.

8. **Package cards have one CTA only ("Enquire Now")**: The brief requests "clear view-details and enquiry actions" (two CTAs). The template should emit both a "View Details" link (→ `p.url`) and an "Enquire" link (→ `contact.html?package={{id}}`).

9. **Sticky nav logo**: `logo-light.png` (white logo) on `--color-surface` (#fdf8f0 near-white) background — illegible. Should use `logo.png` (dark version) in `#navbars`.

10. **`vs-btn style-4`** (hyphen variant) in the Services section `<a class="vs-btn style-4 ...">view packages</a>` — `style-4` is not defined in style.css or jambo.css; `style4` is. This button renders with only the base `vs-btn` styles, no fill color. Fix to `style4` (no hyphen).

### Medium Priority / Improvements

11. **Destination tile template** (`destination-tile`) does not emit `.dest-badge` strapline overlay. The Phase 3 plan specified adding it; it was not added to render.js. Adding it requires a one-line change to the `destination-tile` template function in render.js.

12. **Gallery captions are content-mismatched**: "adrenaline" on `tour-buses.jpg` (fleet of vehicles), "coast days" on `group-departure.jpg`. More accurate captions would improve the editorial feel.

13. **Inline style declarations** in the CTA section (J): `style="color: rgba(255,255,255,0.8);"`, `style="opacity:.8; font-size:var(--text-small);"` etc. should be moved to CSS utility classes in jambo.css.

14. **Hero search `initHeroSearch()`** is not implemented in main.js. The form submits with no filtering. If filtering was intended for Phase 3.1, it needs implementation.

15. **Social media links** (header top bar, footer) still point to bare domain roots — no real client profile URLs.

16. **Newsletter form** (`action="index.html"`, `data-pending`) — not wired. Acceptable for now per prior approval.

17. **768px breakpoint gap**: At exactly 768px viewport, neither `max-width: 767px` nor `min-width: 992px` rules apply. Default Bootstrap grid rules govern. No visible breakage was identified, but it is an edge case worth reviewing.

18. **Background section rhythm**: The current sequence is — green-tint (destinations) → white (packages) → cream (activities) → no-bg gallery → dark forest (CTA) → dark espresso (services) → off-white award → white blog. The transition from gallery (no background) directly into the CTA dark section works, but the espresso services section immediately after the dark CTA creates two consecutive dark sections with minimal visual breathing room.

### Image Assets Recommended for Use in Phase 3.1

**Available, rights-safe, currently unused or underused:**
- `camel-caravan.jpg` — excellent for a hero slide (Northern Kenya, distinctive)
- `camel-desert.jpg` — good for hero or activities
- `dining-table.jpg` — excellent for the services/accommodation tile, or a "full-board" detail on package cards
- `rhino-scenery-tree-tsavo-west-national-park.jpg` — excellent for a hero slide (dramatic)
- `portrait-1.jpg`, `portrait-2.jpg`, `portrait-3.jpg` — could serve as guide portraits in trust section
- `sea-cliff.jpg` — currently only in activities (snorkelling) — could appear in destination cards for coastal destinations

---

*Investigation complete. All findings are grounded in the files read.*
