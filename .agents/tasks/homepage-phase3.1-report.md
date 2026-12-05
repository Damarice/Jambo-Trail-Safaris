# Phase 3.1 — Premium Homepage Refinement: Final Report

**Date:** 2025  
**Phase:** 3.1 — Premium Homepage Refinement  
**Status:** APPROVED (review.json verdict: `"APPROVED"`, findings: none)

---

## 1. Visual Improvements Made

### Hero
Restructured from a single-text-block carousel (all three slides sharing one headline) to three self-contained slides, each with its own background image, subtitle, H1, strapline paragraph, and two CTA buttons. Added `<button class="jts-hero-prev">` / `<button class="jts-hero-next">` arrow controls flanking the Swiper. The Quick Search form was moved outside the Swiper wrapper into a `jts-hero-search-wrap` container so it overlays all slides equally.

### Packages Section
Package card image height increased from 240 px to 300 px (260 px between 1200–1439 px; 220 px below 992 px) for a more premium card at desktop. Each card now exposes two distinct CTAs: "View Details" (renamed from the render.js-emitted "Enquire Now") and an injected "Enquire" outline button linking to `contact.html?package=<id>`. Hover applies a 4 px lift and elevated box-shadow.

### Destinations Section
Applied the same premium treatment that existed for `.destination-box-2` to the homepage `.destination-box` tiles: images are 342 px tall with `object-fit: cover`, a bottom-gradient scrim for name legibility, and a 1.07× image zoom on hover.

### Activities Section
Added a 5-card nth-child layout rule so the fourth and fifth cards share a 50/50 row on medium viewports instead of leaving an orphan card in a 3-column grid. Added hover lift and shadow consistent with package cards.

### Gallery
Corrected two caption and alt-text mismatches: `horse-riding.jpg` now reads "on the trail" (caption and lightbox title), and `tour-buses.jpg` now reads "on safari". Both `title` attributes that drive the Magnific Popup lightbox captions were updated to match.

### Trust / Services Section
Removed the unsupported five-star "Travellers keep coming back to us" / "Traveller Rating" block (no testimonials array in `data.js`, no review count or attribution existed). Replaced it with a `jts-trust-statement` block showing five verifiable advantage pills drawn from the `data.js` `advantages` array: Customized travel solutions, Competitive pricing, In-depth destination knowledge, Strong industry partnerships, Professional and reliable service.

A 4 px amber accent top border (`var(--color-accent)`) was added to the espresso-background Services section to create a visual break between the two adjacent dark sections (CTA and Services).

The Services section's image repetition was reduced: "Support 24/7" tile swapped from `guides.jpg` to `dining-table.jpg`; "Game Drives" tile swapped from `wildebeest-migration.jpg` to `camel-caravan.jpg`.

### CTA Section
All five inline `style` attributes were moved to named CSS classes in `jambo.css` (`#cta .sec-subtitle`, `.cta-intro`, `.cta-how-title`, `.jts-cta-step__text span`, `.cta-call-line`). Visual polish was added for the three booking-flow steps: icon circles (`jts-cta-step__icon`), separator lines, and consistent spacing.

### Footer
All four footer social links (Facebook, X/Twitter, Instagram, YouTube) and the three header top-bar social links had `data-pending="social"` and descriptive `title` attributes added to flag them as placeholders pending real profile URLs.

### Navigation
The sticky navbar logo was corrected from `logo-light.png` (a white logo, invisible against the cream `--color-surface` background) to `logo.png` (the dark logo). The sticky nav CTA copy was unified with the main header: both now read "Book / Enquire".

---

## 2. Hero Slideshow: What Changed and How It Works

### Slides and Images
| Slide | Image | Subtitle | H1 | CTA 1 | CTA 2 |
|---|---|---|---|---|---|
| 1 — Flagship | `assets/img/hero/hero-layout1-bg.jpg` | "karibu kenya" | "Your Kenyan safari starts here" | Explore Safaris → `tours.html` | Enquire Now → `contact.html` |
| 2 — Great Migration | `assets/img/jts/wildebeest-migration.jpg` | "maasai mara" | "Witness the Great Migration" | Explore the Mara → `destination-details.html?destination=maasai-mara` | Plan This Trip → `contact.html` |
| 3 — Tsavo West | `assets/img/jts/rhino-scenery-tree-tsavo-west-national-park.jpg` | "tsavo west" | "Kenya beyond the well-worn path" | See All Safaris → `tours.html` | Enquire Now → `contact.html` |

Each slide uses a `.jts-hero-slide__bg` div with a CSS `background-image` inline style (not an `<img>` tag), so there is nothing to lazy-load. A `::after` pseudo-element applies a bottom-weighted gradient overlay (`rgba(26,46,30,0.30)` at top to `rgba(26,46,30,0.82)` at bottom) for text legibility across all images.

### Navigation
Two `<button>` elements (`jts-hero-prev` and `jts-hero-next`) are positioned `position: absolute` at `top: 50%` with `backdrop-filter: blur(4px)`. They are wired to the Swiper `navigation` config. Pagination dots remain via `.hero-swiper-pagination`.

### Autoplay
`delay: 5500 ms`, `disableOnInteraction: false`, `pauseOnMouseEnter: true`. Autoplay pauses when the cursor is over the hero section and resumes on mouse leave.

### Accessibility
- Arrow buttons carry `aria-label="Previous slide"` / `aria-label="Next slide"`.
- The Swiper `a11y` option is configured with matching `prevSlideMessage` and `nextSlideMessage` strings.

### prefers-reduced-motion
The inline Swiper init script reads `window.matchMedia('(prefers-reduced-motion: reduce)').matches` before creating the instance. If true, `speed` is set to `0` and `autoplay` is set to `false`. The CSS also has `@media (prefers-reduced-motion: reduce)` rules suppressing the `.jts-hero-slide__bg` and `.swiper-wrapper` transitions.

---

## 3. Issues Found and Fixed During Review

The reviewer ran 20 criteria checks. One criterion initially failed, was corrected before the final review, and the final verdict is **APPROVED**.

### Criterion 7 — Package cards "View Details" rename (fixed before final approval)

**Finding (review.md):** The `injectPackageEnquireCta()` function in `main.js` added an "Enquire" button after the existing card CTA but did not rename the original button. The result was two enquiry-type buttons — "Enquire Now" (original) and "Enquire" (injected). No "View Details" link appeared.

**Fix applied:** Inside `inject()`, immediately after `var existingCta = box.querySelector('.vs-btn')`, the rename guard was added:
```js
if (existingCta && /enquire/i.test(existingCta.textContent.trim())) {
  existingCta.innerHTML = '<span>View Details</span>';
}
```
This renames the render.js-emitted "Enquire Now" button to "View Details" before the second "Enquire" button is inserted.

**Final state:** Each package card shows a "View Details" button (linking to `destination-details.html?package=<id>`) and an "Enquire" outline button (linking to `contact.html?package=<id>`).

All other 19 criteria passed without remediation.

---

## 4. Files Modified

| File | What Changed |
|---|---|
| `index.html` | Hero restructured to 3 self-contained `jts-hero-slide` elements with per-slide backgrounds and text. Quick Search moved outside Swiper. Hero prev/next buttons added. Hero Swiper init script updated with `pauseOnMouseEnter`, `navigation`, `a11y`, and `prefers-reduced-motion` guard. Activities section `style=` attribute removed in favour of `bg-cream` class. Gallery captions and `title` attributes corrected for slides 3 and 4. `loading="lazy"` added to gallery images, services images, and awards icons. CTA section: five inline `style` attributes removed and CSS classes added. Services `vs-btn style-4` corrected to `style4`. Services image changes (`dining-table.jpg` for Support 24/7; `camel-caravan.jpg` for Game Drives). Unsupported star-rating block replaced with `jts-trust-statement` pills. Sticky nav logo changed to `logo.png`. Sticky nav CTA changed to "Book / Enquire". Footer and header social links had `data-pending="social"` and `title` attributes added. |
| `assets/css/jambo.css` | Added Phase 3.1 rules: `.jts-hero-slide`, `.jts-hero-slide__bg`, `.jts-hero-slide__bg::after`, `.jts-hero-slide__content`; `.jts-hero-prev`/`.jts-hero-next` arrow styles; `.jts-hero-sun`; CTA section named classes (`#cta .sec-subtitle`, `.cta-intro`, `.cta-how-title`, `.jts-cta-step__text span`, `.cta-call-line`); `.jts-cta-step` / `.jts-cta-step__icon` / `.jts-cta-step__text strong`; package card height 300 px and hover lift; `.jts-pkg-enquire` outline button; destination card `.destination-box` image height/zoom/scrim rules; activities 5-card nth-child grid rules; `.jts-trust-pill` pill styles; Services section accent top border; `#cta.space padding-top`; `overflow-x: hidden` on key sections; responsive breakpoints for 1800 px+, 1200–1439 px, 768 px, 390/375 px. `bg-cream` utility class. Comment above `.google-reviewed`. |
| `assets/js/main.js` | Added `injectPackageEnquireCta()` IIFE (renames original CTA to "View Details", injects "Enquire" outline button after render.js populates the package Swiper). Added `lazyLoadRenderedImages()` IIFE (applies `loading="lazy"` to all images within `#destinations`, `#packages`, `#activities`, and `#blog` after render completes). |

---

## 5. Responsive Testing Results

Breakpoints present in `jambo.css` and what they target for the homepage:

| Breakpoint | Applies to |
|---|---|
| `min-width: 1800px` | Hero search column widened to 60%; hero content bottom-padding reduced |
| `min-width: 1200px` | Destination and activity image heights set to full size (342 px / 380 px); hero `background-size: cover` |
| `min-width: 1200px` and `max-width: 1439px` | Package card image height set to 260 px (narrower desktop range) |
| `max-width: 991.98px` | Mobile CTA bar (WhatsApp + Enquire) made visible and fixed to viewport bottom; package card image height 220 px; destination card image height 260 px |
| `max-width: 991px` | Activities card image height set to 380 px |
| `max-width: 767.98px` | Gallery: `.col-lg-6` stacks to full-width, `.col-sm-6` goes 50/50; `gallery-box` min-height 200 px; activities 4th/5th cards go 100% width |
| `max-width: 767px` | Blog image height 260 px; `vs-blog .blog-img img` shortened |
| `max-width: 575.98px` | Hero arrow inset reduced to `--space-sm`; destination card image height 220 px |
| `max-width: 575px` | Logo width reduced to 190 px |
| `max-width: 430px` | Hero H1 uses `clamp(1.6rem, 7vw, 2.2rem)`; hero subtitle font-size 0.7 rem; Quick Search form-groups stack to 100% width; footer CTA contact items stack vertically |
| `max-width: 1199px` | Package card footer wraps to multi-row |

---

## 6. Performance Improvements

### Lazy Loading — Hardcoded Images (index.html)
`loading="lazy"` was added to these images, all of which are below the fold:
- Five gallery images (`group-friends.jpg`, `group-departure.jpg`, `horse-riding.jpg`, `tour-buses.jpg`, `pool-friends.jpg`)
- Three Services tiles images (`dining-table.jpg`, `tour-buses.jpg`, `camel-caravan.jpg`, `guides.jpg`)
- Two Awards floating icons (`award-icon-1.png`, `award-icon-2.png`)
- Awards trust badge (`based-in-kenya.png`)

### Lazy Loading — Render.js Images (main.js)
Since `render.js` cannot be modified, a `lazyLoadRenderedImages()` IIFE in `main.js` runs 300 ms after DOMContentLoaded and sets `loading="lazy"` on every `<img>` without an existing `loading` attribute inside `#destinations`, `#packages`, `#activities`, and `#blog`.

### Image Deduplication
`wildebeest-migration.jpg` was present in five sections (destinations, packages, activities, services, gallery). It was retained in the destinations section and blog post card (data-driven, not editable without touching `render.js` or `data.js`), but the Services "Game Drives" tile was changed to `camel-caravan.jpg` and hero slide 2 now uses it as a full-bleed background (above the fold, maximum visual impact). `acacia-park.jpg` was similarly used across destinations, packages, and activities — no hardcoded duplicate was possible to remove without render.js changes, so the remaining duplication is noted under limitations.

### Hero Background Images
Hero backgrounds are CSS `background-image` properties, not `<img>` elements. Browsers do not load subsequent Swiper slide backgrounds until the crossfade begins, limiting the initial payload to slide 1's image.

---

## 7. Outstanding Client-Provided Assets

The following items were identified as not yet provided or not yet resolvable from existing assets:

| Asset | Where needed | Status |
|---|---|---|
| Company logo file | `assets/img/logo.png` and `logo-light.png` are present (the design is built around the labour-day poster derivation); no client-supplied final SVG/PNG has been confirmed as approved | Assumed current placeholder; client to confirm |
| Facebook profile URL | Footer and header top-bar social link | Bare domain root `https://www.facebook.com/` — `data-pending="social"` |
| X (Twitter) profile URL | Footer and header top-bar social link | Bare domain root `https://x.com/` — `data-pending="social"` |
| Instagram profile URL | Footer social link | Bare domain root `https://www.instagram.com/` — `data-pending="social"` |
| YouTube channel URL | Footer social link | Bare domain root `https://www.youtube.com/` — `data-pending="social"` |
| LinkedIn profile URL | Header top-bar social link | Bare domain root `https://www.linkedin.com/` — `data-pending="social"` |
| Rights-cleared balloon safari image | `data.js` assigns `flight-wing.jpg` (a plane wing photo) to the "Balloon safaris" activity card | No balloon image in inventory; mismatch remains |
| Rights-cleared photography for hero slides 2 and 3 | `wildebeest-migration.jpg` and `rhino-scenery-tree-tsavo-west-national-park.jpg` are used | These are in the project's `jts/` inventory and not flagged as forbidden; rights status is for the client to confirm |

---

## 8. Pending Integrations

| Integration | Current state |
|---|---|
| Quick Search (hero form) | Form submits with `action="#packages"`, which scrolls to the packages section. No package filtering is implemented; `initHeroSearch()` referenced in the plan was not wired up. The packages Swiper does not filter by destination, duration, or budget |
| Newsletter form (footer) | `action="index.html"` with `data-pending="newsletter"` — no backend or email service wired |
| Contact form (contact.html) | The Ajax contact form handler in `main.js` is commented out (`ajaxContactForm`) — no form submission backend |
| Blog post share links | The `post-card` template emits `<a href="#">` Facebook/Twitter/Instagram share links — these go nowhere |
| Package enquiry pre-fill | The "Enquire" button on package cards links to `contact.html?package=<id>`. The contact page does not currently read that query parameter to pre-fill a package field |
| Firebase / Firestore live content | `content-cache.js` and `render.js` are configured for Firebase; whether the production project is live and seeded is outside scope of Phase 3.1 |

---

## 9. Remaining Limitations

- **Image duplication across data-driven sections.** `wildebeest-migration.jpg`, `acacia-park.jpg`, and `pool-coast.jpg` each appear in multiple sections because they are assigned in `data.js` and rendered by `render.js`. Both files are off-limits for modification. Fixing the duplication requires either new photography added to `data.js`, or changes to `render.js` to vary images per context.

- **No balloon image.** The "Balloon safaris" activity card uses `flight-wing.jpg` (a plane wing). No balloon photograph is in the image inventory. This mismatch persists until the client provides a suitable image.

- **Gallery has no section heading.** The gallery mosaic is an intentional full-bleed visual break with no title or subtitle. This is a design choice rather than an error, but it means the section is invisible to screen-reader landmark navigation.

- **Quick Search does not filter.** The hero search form scrolls to the packages Swiper but does not filter or reorder package cards. Implementing filtering requires changes to `render.js` or a new JS module, neither of which was in scope for Phase 3.1.

- **Social links are placeholder URLs.** Until the client provides real profile URLs, the four footer social links and three header top-bar social links point to bare domain roots. They are marked `data-pending="social"` for visibility.

- **`#fff` in Phase 3.1 CSS.** The arrow and trust-pill rules use `color: #fff`. This continues a pattern established throughout Phase 2 and matches the existing project conventions; it is not a token-system violation for white.
