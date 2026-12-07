# Phase 3 Homepage Redesign — Jambo Trail Safaris

The Phase 3 implementation lays out the full homepage across sections A through K, wires content rendering to `data.js` and `render.js`, replaces the previous single-image hero with a Swiper carousel, adds the activities section missing from Phase 2, upgrades the CTA section, and cleans up several pre-existing bugs (broken CTA link, encoding mojibake, competitor image references). The overall structure is sound and matches the plan. The watermarked image concern from earlier phases is resolved in live markup; the competitor images appear only in HTML comments. Two blocking issues remain: the hero Swiper carousel has no JavaScript initialization, so it renders as a static slide stack on page load, and three inline style fallback values in the CTA and activities sections introduce raw hex literals outside the `:root` token block.

**Watch for:**
- **confirmed** — Hero Swiper carousel is never initialized in `main.js`. The HTML is present (`div.swiper.hero-swiper`, three `swiper-slide` backgrounds, pagination `div`), but no `new Swiper('.hero-swiper', {...})` call exists anywhere in `main.js`. The carousel renders as a static full-height panel showing only the first slide with no autoplay, fade transition, or pagination dots.
- **confirmed** — Three inline `style` fallbacks (`var(--color-cream, #fbefdf)`, `var(--color-bg-dark, #1A2E1E)`, `var(--color-accent, #b05c14)`) introduce hardcoded hex values in HTML. The plan required no new hardcoded colours outside `:root`.
- **confirmed** — `store.js` is missing from disk. `index.html` does not reference it, and `content-cache.js` presumably handles the Firebase/Firestore bridge. This needs verification to confirm Firestore live-data loading is unaffected.

**Verdict**: NEEDS_CHANGES

---

## High-level view

The nav structure — mobile drawer, sticky `#navbars`, transparent overlay main header — is correct. The `jts-nav-transparent` class applies the absolute-positioned transparent state over the hero, and the GSAP ScrollTrigger at `top+=300` slides `#navbars` in on scroll. The CSS `jts-nav-scrolled` class on `#navbars` provides the solid surface background when it appears. The transparent-to-solid behaviour is fully implemented.

The hero HTML is complete: three background-image slides inside `div.swiper.hero-swiper`, a pagination `div`, overlaid content via `jt-hero__content`. But `main.js` contains no `new Swiper('.hero-swiper', ...)` call. The plan required adding `initHeroSwiper()` in Phase 3; it was not added. At runtime the div renders as a tall static block with the first slide's background visible and no interaction.

Sections D through K are all present and structurally correct. Package cards, destination tiles, activities, gallery, the CTA block, the why-choose section, and the footer all render via `data-jts-*` attributes consumed by `render.js`. The `data.js` → `content-cache.js` → `render.js` chain is intact in `index.html`'s script order.

The three inline `style` attributes on the activities section, CTA section, and the "Start Here" span use CSS variable references with raw hex fallbacks. The variable references are correct; the fallbacks are the issue — they are raw hex literals appearing in HTML rather than in `:root`.

The CSS `@media (prefers-reduced-motion: reduce)` block is comprehensive, covering all animated classes added in Phases 1–3. `main.js` does not add a parallel JS guard for GSAP animations under `prefers-reduced-motion`, which is a gap but not a Phase 3 regression.

No new `<script src>` tags were added. The script list matches the established set exactly. All linked pages (`destinations.html`, `tours.html`, `activities.html`, `about.html`, `blog.html`, `contact.html`, `faq.html`, `destination-details.html`, `blog-details.html`) exist on disk. No `admin/` paths appear in the HTML. The `index.html.bak` file is not linked. HTML structure is balanced: all major tag counts match their closing counterparts.

---

<details>
<summary>Issues (4)</summary>

1. **Hero Swiper not initialized** — `main.js` has no `new Swiper('.hero-swiper', {...})` call. Add `initHeroSwiper()` as planned: `loop: true`, `autoplay: { delay: 5000 }`, `speed: 1200`, `effect: 'fade'`, `pagination: { el: '.hero-swiper-pagination', clickable: true }`, guarded by `if (document.querySelector('.hero-swiper'))`.

2. **Inline hex fallbacks in HTML** — Three `style` attributes contain raw hex literals: `index.html` line 562 (`#fbefdf`), line 668 (`#1A2E1E`), line 674 (`#b05c14`). Remove the hex fallback arguments and use the CSS variable alone, or move these values into a dedicated CSS rule using the token.

3. **`store.js` missing from disk** — `store.js` is not present in `assets/js/`. If `content-cache.js` is a renamed or refactored version of `store.js`, the criterion is met. If Firestore live-data loading has been silently removed, that is a regression. Confirm whether `content-cache.js` replaces `store.js` entirely and that Firestore queries still run.

4. **`prefers-reduced-motion` not respected in GSAP JS** — `main.js` runs all GSAP scroll animations unconditionally. Users who set `prefers-reduced-motion: reduce` get the CSS transitions suppressed but not the GSAP `ScrollTrigger` animations (`fade_bottom`, `fade_left`, `title-anim`, etc.). Add a check at the top of the GSAP animation blocks: `const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;` and skip or instant-set animations when true.

</details>

---

<details>
<summary>Details</summary>

## Hero Swiper carousel — JavaScript initialization missing

The HTML structure for the hero carousel is fully present (`div.swiper.hero-swiper` → `div.swiper-wrapper` → three `div.swiper-slide` elements with inline background images, plus `div.hero-swiper-pagination.swiper-pagination`). The CSS positions the swiper absolutely within the hero section, and the pagination bullet styles are defined. `swiper-bundle.min.js` is loaded before `main.js`.

What is missing is any call to `new Swiper('.hero-swiper', {...})`. The `tourPackageSlider` init block at the end of `main.js` shows the expected pattern — it initializes Swiper with `loop`, `speed`, `navigation`, and `breakpoints`. An equivalent block for `.hero-swiper` with `loop: true`, `autoplay: { delay: 5000, disableOnInteraction: false }`, `speed: 1200`, `effect: 'fade'`, `fadeEffect: { crossFade: true }`, and `pagination: { el: '.hero-swiper-pagination', clickable: true }` needs to be added. Without it, the hero shows only the first slide's background image and the pagination dots are invisible because Swiper never initializes them.

## Inline hex fallbacks vs. token-only styling

The CTA section (`id="cta"`, line 668) uses `style="background-color: var(--color-bg-dark, #1A2E1E);"`, the activities section (line 562) uses `style="background-color: var(--color-cream, #fbefdf);"`, and the "Start Here" span (line 674) uses `style="color: var(--color-accent, #b05c14);"`. Each has the correct CSS variable as the primary value and the hex only as a fallback for browsers that don't support custom properties. In practice, all browsers that support the rest of the CSS in this file support custom properties, so the fallbacks are dead code — but their presence violates criterion 8 (no new hardcoded colour values outside `:root`). The fix is either removing the fallback argument, or moving these backgrounds into named CSS classes in `jambo.css`.

The Phase 3 CSS additions in `jambo.css` have the same pattern in the `.jts-cta-step__icon` rule (line 3055: `color: #f7921e;` and line 3032: `background: #fbefdf;`), and `.jts-gallery-caption` uses `font-family: "Plus Jakarta Sans", sans-serif` and `font-weight: 500` as literals rather than `var(--font-heading)` and `var(--fw-body-medium)`. These are new hardcoded values introduced in Phase 3.

## Firebase/Firestore continuity — `store.js` absent

The criterion requires that `content-cache.js`, `render.js`, and `store.js` are not modified and that `index.html` still references them correctly. `index.html` references `content-cache.js` and `render.js` but not `store.js`. `store.js` does not exist on disk at all. The investigation documented `store.js` as the Firestore bridge that calls `loadContent()` with `Promise.all` across all collections. If `content-cache.js` is a renamed `store.js` that consolidates both the cache layer and Firestore queries, then the criterion is met under a reasonable interpretation. If `store.js` was silently removed and Firestore loading has been dropped entirely (falling back permanently to bundled `data.js`), that is a silent regression in live-data capability. The file timestamps show `content-cache.js` was last modified 12/04/2026, which is consistent with Phase 3 work. Confirm the Firestore query code is present in `content-cache.js`.

## `prefers-reduced-motion` coverage gap in GSAP

The CSS `@media (prefers-reduced-motion: reduce)` block at the bottom of `jambo.css` suppresses transitions and animations on all Phase 1–3 CSS classes. However, the GSAP animations in `main.js` — `fade_bottom`, `fade_left`, `fade_right`, `.title-anim` SplitText flip, `.char-animation`, `.move-anim`, `.fade-anim`, the navbar slide-in, the scroll-to-top button, the button bounce, and the image parallax — run unconditionally. These are GSAP-driven, not CSS-driven, so the `prefers-reduced-motion` media query in `jambo.css` does not affect them. A user with reduced motion set gets suppressed CSS card hovers but still experiences the full GSAP entrance animations. The fix is to check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` before setting up animation timelines and either skipping them or using `gsap.set` (instant) rather than `gsap.to/from`.

## Section order and testimonial omission

Section order in the HTML is: hero → destinations → packages → activities → gallery → CTA → why-choose → awards → blog → footer. The plan's lettering (A–K) implied a slightly different sequence (CTA at J comes before why-choose at G in the plan), but the implemented order places why-choose after the CTA. The plan's sequence was a label assignment, not a strict ordering requirement, so this is not a defect. Testimonials (H) are correctly absent; an HTML comment at the omission point notes the reason.

## Responsive breakpoints note

`jambo.css` has no breakpoint at exactly 375px or 1440px. Coverage comes from `max-width: 575px` (covers 375px), `max-width: 767px` (covers 768px boundary), and min-width 1200px (covers 1440px). The cascade handles all three reference widths within the existing band structure, but there is no fine-tuning at exactly 768px — the `max-width: 767px` rule applies at 767px and below, so 768px itself falls into the default styles. This is unlikely to cause visible issues but is worth checking on a real 768px viewport.

</details>

---

<details>
<summary>File map</summary>

| File | What changed |
|---|---|
| `index.html` | Full homepage restructure: hero Swiper markup, activities section added, CTA section replaced, gallery captions added, watermarked images removed from live markup, nav CTA link fixed, encoding bug fixed, `jts-nav-transparent`/`jts-nav-scrolled` classes applied |
| `assets/css/jambo.css` | Phase 3 block appended: hero Swiper positioning, pagination bullet styles, gallery caption class, CTA step component, floating WhatsApp mobile offset, reduced-motion extension for hero Swiper |
| `assets/js/main.js` | `#guest-dropdown` and `#select-division` selectmenu calls guarded; no other changes (hero Swiper init not added — this is the blocking gap) |

Full diff: `git diff main -- index.html assets/css/jambo.css assets/js/main.js`

</details>
