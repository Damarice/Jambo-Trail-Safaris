# Homepage Colour Consistency & Section Redundancy Audit
**File:** `index.html`  
**Live site:** https://jambotrailsafaris.vercel.app/  
**Date:** 2026-12-07

---

## 1. Section Inventory

Every section in document order, with its HTML anchor, background colour, heading colour and other notable colours.

| # | Label in HTML comment | HTML id / class | Background colour | Section heading colour | Other colours noted |
|---|---|---|---|---|---|
| A | **Top bar** | `.jts-top-bar` | `var(--color-primary)` → **#1E4D2B** (forest green) | — | Link text `rgba(255,255,255,0.90)`; hover accent `var(--color-accent)` → #b05c14 |
| B | **Transparent nav / header** | `header.vs-header.layout1.jts-nav-transparent` | `#ffffff` (white, always-on; Phase 4 jambo.css forces `background:#ffffff !important`) | Nav links: `var(--title-color)` → **#2a1c0c** | Hover: `var(--color-primary)` → #1E4D2B; CTA button: `var(--color-accent)` → **#b05c14** |
| C | **Hero carousel + Quick Search** | `section.hero-layout1` | Photographic slides via `background-image`; per-slide overlay gradient `rgba(0,0,0,0.65)→rgba(0,0,0,0)` (Phase 4). Outer section itself has no background colour property. | `h1.sec-title.text-white-color` → **#ffffff** | `span.sec-subtitle` → `var(--color-primary)` #1E4D2B; search box white surface; submit button `.vs-btn.style4` |
| D | **Destinations** | `section#destinations.bg-third-theme-12` | `rgba(46,63,32,0.12)` ≈ **#edf0ea** (12% tint of `--third-theme-color` #2e3f20 on white) | `h2.sec-title` → `var(--title-color)` **#2a1c0c** | `span.sec-subtitle` → `var(--color-primary)` #1E4D2B; card text white on photo gradient; "Explore All" button `.vs-btn.style4` |
| E | **Packages** | `section#packages.vs-tour-package` (no bg class) | Inherits `body` background — **#FAF6EE** (`--color-bg-main` from Phase 2 tokens, used as page default) | `h2.sec-title` → **#2a1c0c** | `span.sec-subtitle` #1E4D2B; card bg `var(--white-color)` #ffffff; price text `var(--color-dark)` #2a1c0c; "View All" button `.vs-btn.style4` |
| F | **Activities** | `section#activities.bg-cream` | `var(--color-cream)` → `var(--bg-color-11)` → **#fbefdf** | `h2.sec-title` → **#2a1c0c** | `span.sec-subtitle` #1E4D2B; body para `var(--body-color)` #5a4b3c; "See All" button `.vs-btn.style4` |
| G | **Gallery** | `div#gallery.vs-destination-gallery-style1` | No CSS background — **transparent / none** (photos fill every cell, no section bg) | No heading in this block | Caption text white; overlay gradient `rgba(26,46,30,0.72→0)` via `.jt-card__overlay` |
| H | **Booking CTA** | `section#cta.space` | `var(--color-bg-dark)` → **#1A2E1E** (inline `style="background-color: var(--color-bg-dark);"`) | `h2.sec-title.text-white-color` → **#ffffff** | `span.sec-subtitle` → `var(--color-accent)` #b05c14; body text `rgba(255,255,255,0.80)`; "Plan My Safari" button `.btn-jt-booking` #1E4D2B; WhatsApp button #25D366 |
| I | **Why Choose / Services** | `div.vs-services-style1.bg-second-theme-color` | `var(--second-theme-color)` → **#3a2712** (espresso) | `h2.sec-title.text-white-color` → **#ffffff** | `span.sec-subtitle` #f7921e; service card titles white; trust pills `rgba(255,255,255,0.08)` border; `border-top: 4px solid var(--color-accent)` #b05c14 |
| J | **Awards / Trust pillars** | `section.awards-style1` | Photographic background `data-bg-src` + no CSS colour override → effectively **#FAF6EE** / white | `h2.sec-title` → **#2a1c0c** | `span.sec-subtitle` #1E4D2B; badge panels: left `bg-white-color` #ffffff, right `bg-second-theme-color` #3a2712; `text-third-theme-color` #2e3f20; advantage row `rgba(46,63,32,0.08)` |
| K | **Blog / Journal** | `section.blog-style1.space-top.space-extra-bottom` | Inherits body → **#FAF6EE** | `h2.sec-title` → **#2a1c0c** | `span.sec-subtitle` #1E4D2B; card bg `var(--white-color)` #ffffff; "Read More" button `.vs-btn.style4` |
| L | **Footer CTA band** | `div.footer-cta.bg-third-theme-color` (inside `footer.vs-footer-style1`) | `var(--third-theme-color)` → **#2e3f20** (forest green) | `h5.info-title.text-white-color` → **#ffffff** | "Plan my safari" button `.vs-btn.style6` → `var(--color-primary)` #1E4D2B |
| M | **Footer body** | `div.footer-center` (inside footer) | Photographic background `data-bg-src="footer-style1-bg.jpg"` — no solid colour | Widget titles `text-white-color` → **#ffffff** | Footer text `var(--bg-color-5)` → **#d8d2c2**; links same; hover `var(--color-primary)` #1E4D2B |
| N | **Footer bottom bar** | `div.footer-bottom.bg-third-theme-color` | `var(--third-theme-color)` → **#2e3f20** | — | Copyright text `var(--bg-color-5)` #d8d2c2; site name link `text-theme-color` → **#f7921e** |
| O | **Sticky navbar** | `div#navbars.jts-nav-scrolled` | `#ffffff !important` | Nav links `var(--title-color)` **#2a1c0c** | Hover/active: #1E4D2B; CTA button `var(--color-accent)` #b05c14 |
| — | **Floating elements** | `.jts-floating-whatsapp`, `.jts-mobile-cta`, `.jts-fab-cluster` | WA button #25D366; call/enquire buttons #1E4D2B | — | Mobile CTA enquire: #1E4D2B |

---

## 2. Colour Violations

The approved palette:

| Token | Hex |
|---|---|
| Forest green (primary) | `#1E4D2B` |
| Amber/orange (theme) | `#f7921e` |
| Button | `#b05c14` |
| Ivory (main bg) | `#FAF6EE` |
| Alt section bg | `#F0E9D6` |
| Heading text | `#2a1c0c` |
| Body text | `#5a4b3c` |
| White | `#ffffff` |

### Violations found

1. **`--color-bg-dark` → `#1A2E1E`** (CTA section H and `--color-bg-dark` token)  
   Used as the CTA section background (`section#cta`). This near-black dark green is **not in the approved palette**. The closest approved dark is forest green `#1E4D2B`. The delta is small visually but the value is distinct. Should be replaced with `#1E4D2B`.

2. **`--second-theme-color` → `#3a2712`** (Why Choose / Services section I background)  
   The `.vs-services-style1` section uses `bg-second-theme-color` → `#3a2712`. This espresso brown is **not in the approved palette**. The approved dark browns are heading text `#2a1c0c` (very close, but different) and button `#b05c14`. Used as a large section background it creates a noticeably different dark band. Should be replaced with either `#1E4D2B` (forest green) or `#2a1c0c` (heading-dark, nearest match).

3. **`--third-theme-color` → `#2e3f20`** (footer bands and destination tint)  
   The `bg-third-theme-color` class (footer CTA band, footer bottom bar) and `bg-third-theme-12` (destinations section) use `#2e3f20`. This is **not in the approved palette**; the approved green is `#1E4D2B`. They are both forest greens but different values. The footer bands and section tint should use `#1E4D2B`.

4. **`--bg-color-11` / `--color-cream` → `#fbefdf`** (Activities section bg-cream, Phase 1 token)  
   `.bg-cream` → `var(--bg-color-11)` → `#fbefdf`. The approved alt-section background is `#F0E9D6`. `#fbefdf` is a warmer, lighter cream — **not the approved value**. The Activities section and any other `.bg-cream` section should use `#F0E9D6`.

5. **`--bg-color-8` / `--color-surface` → `#fdf8f0`** (card surfaces)  
   Card and form field surfaces use `var(--color-surface)` → `#fdf8f0`. The approved ivory is `#FAF6EE`. Visually very similar but technically a different value. Low priority violation — only surfaces, not section backgrounds.

6. **`--destinations section tint` → `rgba(46,63,32,0.12)` ≈ `#edf0ea`**  
   This tint is derived from `--third-theme-color` `#2e3f20` at 12% opacity. Using `--color-primary` `#1E4D2B` at the same opacity would yield `rgba(30,77,43,0.12)` — a slightly different shade. Minor violation tied to violation #3.

7. **`--second-theme-color` right badge in Awards section → `#3a2712`**  
   The `.google-reviewed .right.bg-second-theme-color` uses `#3a2712` as a badge background. Same as violation #2 root cause.

8. **`--color-bg-secondary` → `#F0E9D6`** (defined in Phase 2 tokens)  
   This token *is* the approved alt section bg. It is **correctly defined** but is not yet used as the section background for sections D, E or J; those sections inherit the body `#FAF6EE` or the wrong tint. This is a usage gap, not a definition violation.

9. **Footer copyright link `text-theme-color` → `#f7921e`**  
   The copyright "Jambo Trail Safaris" link uses `.text-theme-color` which resolves via `style.css` to `#f7921e`. This is the approved amber, so **this is acceptable** — however the same token is `--theme-color` which style.css defines as `#f7921e1f` (note trailing `1f` in original — the actual effective value comes from jambo.css override which sets `--theme-color: #f7921e`). The final rendered value is `#f7921e`, which is in the approved palette.

10. **`#1A2E1E` and `#1A2410` text colour tokens (Phase 2)**  
    `--color-text-heading: #1A2410` and `--color-bg-dark: #1A2E1E` are both off-palette. `#1A2410` is used in many `.jt-*` component classes as heading text colour; the approved heading text is `#2a1c0c`. These differ: `#1A2410` is dark olive-green, `#2a1c0c` is dark warm-brown.

11. **`--color-text-body: #3E4A32` and `--color-text-muted: #58634E` (Phase 2)**  
    Used in `.jt-*` component classes. Approved body text is `#5a4b3c`. These Phase 2 tokens are greenish-grey, not warm-brown. Any component using `var(--color-text-body)` or `var(--color-text-muted)` will render different body text colour from sections using `var(--body-color)` (#5a4b3c).

12. **WhatsApp green `#25D366` / `#128C7E`**  
    Used for WhatsApp FABs and mobile CTA. These are brand-mandated colours for WhatsApp buttons and are acceptable as functional exceptions to the palette.

---

## 3. Duplicate / Redundant Sections

1. **Services section (I) + Awards section (J) — both cover "why choose us"**  
   Section I ("It's Time to See Kenya Properly") contains: 4 service photo-cards (Support 24/7, Easy Booking, Game Drives, Local Guides) + trust pills (5 competitive advantages).  
   Section J ("What every Jambo Trail safari includes") contains: 3 award medallions (Licensed Operator, Kenyan Driver-Guides, Clear Pricing) + an advantages row (same 5 advantages from `data.js` via render.js).  
   Both sections address the same question — "why book with Jambo Trail". The 5 advantages from `data.js` appear **twice**: once as trust pills in section I and once as advantage-item cards in section J. These two sections should be merged into one unified trust/why-choose section.

2. **CTA section (H) + Footer CTA band (L) — both are booking calls to action**  
   Section H is a full `space`-padded section with "Plan your safari with us", a 3-step booking process, and two CTA buttons.  
   Section L (footer CTA band) repeats the contact-and-book prompt with address, phone/email and a "plan my safari" button.  
   These serve the same conversion goal. Section H is content-rich and should be kept. Section L (footer band) is the standard template footer CTA — it can remain as a compact footer-level CTA because it carries contact details the footer needs, but content in H should not duplicate L's headline verbatim.

---

## 4. Thin / Decorative Sections with Low Content Value

1. **Gallery section (G)** — `div#gallery` has no heading, no text, no CTA. It is a pure photographic mosaic of 5 images. While visually appealing, it adds zero informational content. It is explicitly listed as a "must keep" section (see §5 below), so this is noted for context only: the gallery should gain at minimum a heading and/or a link to the destinations page.

2. **Awards section (J)** — the three "award medallions" (Licensed Operator, Kenyan Driver-Guides, Clear Pricing) reuse the template's award component markup but carry no actual awards or external credentials. They are self-asserted trust claims rendered in an ornate component designed for real trophies. Combined with the duplicate advantage row (see §3 above), this section has weak content density for its visual weight.

3. **Top bar (A)** — single-line contact bar with phone, email and three social icons (all pointing to `#` placeholder URLs). Thin by design, appropriate for a utility bar. Social links marked `data-pending="social"` — these will be dead links until real URLs are supplied.

4. **Blog/Journal section (K)** — currently renders 3 blog cards via render.js. The section is substantive but the blog posts in `data.js` are placeholder/template posts, not real Jambo Trail content. No real content violation — the section template is correct — but the content itself is thin until real posts are written.

---

## 5. Sections That Must NOT Be Removed

Per brief:

| Section | HTML location | Reason |
|---|---|---|
| **Hero** | `section.hero-layout1` (Swiper carousel, sections B+C) | First impression, all three slides |
| **Destinations** | `section#destinations` (section D) | Core product |
| **Packages** | `section#packages` (section E) | Core product |
| **Activities** | `section#activities` (section F) | Core product |
| **Gallery** | `div#gallery` (section G) | Visual storytelling |
| **Booking CTA** | `section#cta` (section H) | Conversion |
| **Footer** | `footer.vs-footer-style1` (sections L–N) | Navigation, contacts, copyright |

---

## 6. Sections That Dynamically Load render.js / data.js Content

All content below is populated client-side by `render.js` reading from `JTS.data` in `data.js`. There is no Firestore live connection — data.js comments describe the shape as "standing in for the database until the admin panel lands" with a stub showing how to wire `firebase.firestore()`.

| Section | Container selector | `data-jts` collection | Template used | Filter / limit |
|---|---|---|---|---|
| **Top bar contact** | `a[data-jts-href], a[data-jts-text]` in `.jts-top-bar` | `site.phone`, `site.email`, `site.whatsapp` | Value binding (`renderValues`) | — |
| **Destinations** | `div.destination-box-wrapper` | `destinations` | `destination-tile` | `data-jts-filter="featured"` (4 records) |
| **Packages** | `div.swiper-wrapper` inside `.tour-package-slider` | `packages` | `package-slide` | `data-jts-filter="featured"` |
| **Activities** | `div.row.jts-stagger` in `section#activities` | `activities` | `activity-card` | `data-jts-col="col-md-6 col-lg-4"` |
| **Why Choose — advantages row** | `div.row.gy-3` in `section.awards-style1` | `advantages` | `advantage-item` | `data-jts-col="col-md-6 col-lg-4"` |
| **Blog / Journal** | `div.row.g-4` in `section.blog-style1` | `posts` | `post-card` | `data-jts-limit="3"` |
| **Footer — address** | `p[data-jts-text="site.addressLine"]` | `site.addressLine` (derived) | Value binding | — |
| **Footer — email / phone** | `a[data-jts-href], a[data-jts-text]` in footer | `site.email`, `site.phone`, `site.whatsapp` | Value binding | — |
| **CTA section — intro text** | `p[data-jts-text="site.intro"]` | `site.intro` | Value binding | — |
| **CTA section — phone** | `a[data-jts-href][data-jts-text]` | `site.phone`, `site.whatsapp` | Value binding | — |

> **Note:** No live Firestore calls exist in the current codebase. The comment in `data.js` reads: *"This stands in for the database until the admin panel lands."* All data is static JavaScript. The `JTS.source` Firestore hook is documented but not implemented.

---

## Summary of Key Findings

The homepage has **three primary colour consistency problems**:

1. **Three different "dark forest green" values** are in use: `#1E4D2B` (approved), `#2e3f20` (third-theme, footer/destinations), and `#1A2E1E` (CTA bg-dark). All should converge on `#1E4D2B`.
2. **Two different cream/ivory backgrounds**: `#fbefdf` (`.bg-cream`, activities) and `#FAF6EE` (body/approved). The approved value `#F0E9D6` for alternate sections is defined but not used for any section background. These three near-identical values should collapse to two: `#FAF6EE` (main) and `#F0E9D6` (alternate).
3. **Phase 2 component tokens** (`--color-text-heading: #1A2410`, `--color-text-body: #3E4A32`) diverge from the approved heading `#2a1c0c` and body `#5a4b3c` text colours, creating visual inconsistency between older template sections and newer `.jt-*` components.

The homepage has **one clear section redundancy**: the Services section (I) and Awards section (J) both answer "why choose us" and both render the same 5 advantages from `data.js`. They should be merged.
