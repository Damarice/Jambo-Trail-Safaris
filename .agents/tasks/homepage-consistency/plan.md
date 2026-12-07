# Homepage Colour Consistency & Section Cleanup — Implementation Plan

> **Do not make any file changes while reading this document.**  
> Every item below is a planning directive for a coding agent to execute in order.

---

## 1. Final Section Order

After cleanup the homepage will contain exactly these sections, in this order:

| # | Section name | HTML anchor / id | Background colour | Status |
|---|---|---|---|---|
| 1 | Top bar (contact strip) | `.jts-top-bar` | `#1E4D2B` (forest green — keep as-is) | Keep as-is |
| 2 | Transparent nav / sticky nav | `header.vs-header` / `#navbars` | White `#ffffff` | Keep as-is |
| 3 | Hero carousel + Quick Search | `section.hero-layout1` | Photographic slides (no section bg) | Keep as-is |
| 4 | Destinations | `section#destinations` | `#FAF6EE` (Section 1 — primary ivory) | Colour fix only |
| 5 | Packages | `section#packages` | `#F0E9D6` (Section 2 — alternate ivory) | Colour fix only |
| 6 | Activities | `section#activities` | `#FAF6EE` (Section 3 — primary ivory) | Colour fix only |
| 7 | Gallery | `div#gallery` | Transparent / photographic (keep as-is) | Add heading |
| 8 | Why Choose Us (merged) | `section#why-choose` | `#1E4D2B` (dark band — approved) | Merge I + J |
| 9 | Booking CTA | `section#cta` | `#1E4D2B` (approved forest green) | Colour fix only |
| 10 | Blog / Journal | `section.blog-style1` | `#F0E9D6` (alternate ivory) | Colour fix + bg add |
| 11 | Footer CTA band | `div.footer-cta` | `#1E4D2B` (approved forest green) | Colour fix only |
| 12 | Footer body | `div.footer-center` | Photographic bg (keep as-is) | Keep as-is |
| 13 | Footer bottom bar | `div.footer-bottom` | `#1E4D2B` (approved forest green) | Colour fix only |

**Alternating rhythm for content sections (4–10):**
- Section 4 Destinations: `#FAF6EE`
- Section 5 Packages: `#F0E9D6`
- Section 6 Activities: `#FAF6EE`
- Section 7 Gallery: none (photos fill it)
- Section 8 Why Choose (dark band): `#1E4D2B`
- Section 9 Booking CTA (dark band): `#1E4D2B`
- Section 10 Blog: `#F0E9D6`

The two consecutive dark bands (8 and 9) are intentional: the merged Why Choose section is a visual anchor before the CTA, and both use the same `#1E4D2B`. They will be visually differentiated by content and spacing — not by colour.

---

## 2. Sections to Remove

| Section | Current HTML | Reason |
|---|---|---|
| **Awards / Trust section (J)** | `section.awards-style1` | Fully merged into the new `section#why-choose`. Its content (3 award medallions + advantages row from render.js) moves into the merged section. The `section.awards-style1` element is deleted from index.html after the merge. |

No other sections are removed. The Services section (I) is not removed — it is renamed and restructured as the merged `section#why-choose`.

---

## 3. Sections to Merge

### Services (I) + Awards (J) → `section#why-choose`

**What comes from Services (I):**
- Section heading: "It's Time to See Kenya Properly" → rewritten to **"Why Travel with Jambo Trail"** (removes the ambiguous phrasing, unifies both sections' "why choose" topic under one heading)
- Sub-label: `span.sec-subtitle` → keep "what we do" text, change to **"why choose us"**
- 4 service photo-cards: Support 24/7, Easy Booking, Game Drives, Local Guides — keep all four
- Trust pills block (`.jts-trust-statement` with `.jts-trust-pills`) — keep as the bottom row of the left column

**What comes from Awards (J):**
- 3 award medallion cards (Licensed Tour Operator, Kenyan Driver-Guides, Clear Pricing in KSh) — keep all three, move them above the advantages row
- The `google-reviewed` badge (Nairobi / 24/7 WhatsApp) — keep
- The advantages render.js row (`data-jts="advantages"`) — keep; this is the only place it will appear (remove duplicate from trust pills if they overlap)
- The `data-bg-src="assets/img/awards/awards-style1-bg.png"` background texture — keep on the merged section

**Resulting merged layout:**
```
section#why-choose.space  (bg: #1E4D2B, same as CTA section)
  ├── Title area: "Why Travel with Jambo Trail" + sec-subtitle "why choose us"
  ├── Row 1: 4 service photo-cards (from section I) — 2 columns on tablet, 4 on desktop
  ├── Row 2: 3 award medallion cards (from section J) — 3 columns
  └── Row 3: advantages from render.js (data-jts="advantages") — 3 columns
```

The `.jts-trust-pills` block inside the old services section is removed because the advantages row (render.js) covers the same 5 points with richer markup. The `google-reviewed` badge moves to beside the section title.

**What is discarded:**
- The duplicate advantages listing in trust pills (`.jts-trust-pills` ul) — the render.js advantages row is the canonical copy.
- The `data-bg-src` cloud/balloon icons from services section — they look out of place on a dark green background; remove the two `<img>` for `cloud.png` and `ballon.png`.
- The `pt-120` padding on the left column's bottom row (a Services-section-specific spacer that will not make sense in the merged layout).

---

## 4. Colour Fixes Required

### 4a. CSS variable corrections in jambo.css `:root`

| Variable | Current value | Replace with | Sections affected |
|---|---|---|---|
| `--second-theme-color` | `#3a2712` | `#1E4D2B` | Services section bg, Awards right badge bg |
| `--third-theme-color` | `#2e3f20` | `#1E4D2B` | Footer CTA band, footer bottom bar, destinations tint |
| `--color-bg-dark` | `#1A2E1E` | `#1E4D2B` | CTA section `section#cta` inline style |
| `--bg-color-11` / `--color-cream` | `#fbefdf` | `#F0E9D6` | Activities section `.bg-cream`, any other `.bg-cream` use |
| `--color-text-heading` | `#1A2410` | `#2a1c0c` | All `.jt-*` component heading text |
| `--color-text-body` | `#3E4A32` | `#5a4b3c` | All `.jt-*` component body text |
| `--color-text-muted` | `#58634E` | `#5a4b3c` | Muted text in `.jt-*` components |

**Also update the alias that points to these:**
- `--bg-color-2` and `--bg-color-3` are set to `#3a2712` and `#2e3f20` respectively. Update `--bg-color-2` to `#1E4D2B` and `--bg-color-3` to `#1E4D2B` (both converge to the single approved green).
- `--color-forest` aliases `--third-theme-color` — no extra change needed once `--third-theme-color` is corrected.
- `--color-espresso` aliases `--second-theme-color` — no extra change needed once `--second-theme-color` is corrected.

### 4b. Section background application in index.html

| Section | Current class / style | Change to |
|---|---|---|
| Destinations `section#destinations` | `class="... bg-third-theme-12"` | Remove `bg-third-theme-12`; add inline `style="background-color:#FAF6EE;"` OR add a new CSS rule `.section-bg-main { background-color: #FAF6EE; }` and apply that class. Use the CSS rule approach (see §6). |
| Packages `section#packages` | No bg class (inherits body `#FAF6EE`) | Add class `section-bg-alt` → `#F0E9D6` |
| Activities `section#activities` | `class="... bg-cream"` → resolves to `#fbefdf` | Remove `bg-cream`; add class `section-bg-main` → `#FAF6EE` |
| Blog `section.blog-style1` | No bg class (inherits body) | Add class `section-bg-alt` → `#F0E9D6` |
| Merged Why Choose `section#why-choose` | `bg-second-theme-color` → `#3a2712` | Change to `section-bg-dark` → `#1E4D2B` |
| CTA `section#cta` | `style="background-color: var(--color-bg-dark);"` | Change inline style to `style="background-color:#1E4D2B;"` (remove reliance on the off-palette `--color-bg-dark` token) |
| Footer CTA `div.footer-cta` | `class="... bg-third-theme-color"` | Will be corrected automatically once `--third-theme-color` is fixed to `#1E4D2B` |
| Footer bottom `div.footer-bottom` | `class="... bg-third-theme-color"` | Corrected by token fix above |
| Awards right badge `div.right.bg-second-theme-color` | `bg-second-theme-color` → `#3a2712` | Corrected by token fix above (this element moves into the merged section) |

### 4c. New utility classes to add in jambo.css

```css
/* Section background utilities — approved palette only */
.section-bg-main  { background-color: #FAF6EE; }
.section-bg-alt   { background-color: #F0E9D6; }
.section-bg-dark  { background-color: #1E4D2B; }
```

These three classes are used throughout index.html to replace ad-hoc bg classes and inline styles.

---

## 5. Spacing and Typography Fixes

### 5a. Section padding consistency

All content sections must use the `.space` class from style.css (110px top/bottom on desktop). Currently:
- `section.blog-style1` uses `space-top space-extra-bottom` — change to just `.space` for consistent rhythm.
- The merged `section#why-choose` must have `.space` class (it comes from the Services section which already has `.space`; confirm it is not lost during merge).

### 5b. Gallery heading addition

`div#gallery` currently has no heading or CTA. Add a small overlay title bar above the grid:
```html
<div class="jts-gallery-header text-center py-4" style="background-color:#FAF6EE;">
  <span class="sec-subtitle">moments in the wild</span>
  <h2 class="sec-title">Life on Safari</h2>
  <a href="destinations.html" class="vs-btn style4 btn-bounce mt-3"><span>Explore Destinations</span></a>
</div>
```
This gives the gallery section a content entry point, satisfying the investigation's note about its "zero informational content".

### 5c. Section subtitle (`span.sec-subtitle`) colour

The `span.sec-subtitle` in every section must resolve to `#1E4D2B`. Check that the CSS rule for `.sec-subtitle` in jambo.css points to `var(--color-primary)` and that `--color-primary` is `#1E4D2B`. This is already correct — no change needed.

### 5d. Merged section heading style

The merged `section#why-choose` heading must be white (white text on dark `#1E4D2B` background). The current Services section already uses `h2.sec-title.text-white-color` — keep that class. Update the text to "Why Travel with Jambo Trail".

### 5e. Body text colour on dark sections

On `section#why-choose` and `section#cta` (both `#1E4D2B` background), all `<p>` tags must use `color: rgba(255,255,255,0.80)`. Add a scoped rule in jambo.css:
```css
section#why-choose p,
section#cta p {
  color: rgba(255,255,255,0.80);
}
```

---

## 6. CSS Rules to Add / Change in jambo.css

Add the following block at the end of jambo.css under a clearly labelled comment. Do not modify any existing rules — add only.

```css
/* ==========================================================================
   Phase 5 — Section colour consistency fixes
   Approved palette: #FAF6EE (main), #F0E9D6 (alt), #1E4D2B (dark)
   ========================================================================== */

/* --- 6.1 Section background utility classes --- */
.section-bg-main { background-color: #FAF6EE; }
.section-bg-alt  { background-color: #F0E9D6; }
.section-bg-dark { background-color: #1E4D2B; }

/* --- 6.2 Kill the off-palette bg-cream → now maps to approved alt bg --- */
.bg-cream {
  background-color: #F0E9D6 !important;
}

/* --- 6.3 Kill the off-palette bg-third-theme-12 destinations tint ---
   The 12% tint of the old #2e3f20 is replaced with the approved primary tint */
.bg-third-theme-12 {
  background-color: rgba(30,77,43,0.08) !important;
}
/* Destinations section gets full ivory bg instead of the tint */
section#destinations {
  background-color: #FAF6EE !important;
}

/* --- 6.4 Correct the CTA section dark background --- */
section#cta {
  background-color: #1E4D2B !important;
}

/* --- 6.5 Correct the merged why-choose section background --- */
section#why-choose {
  background-color: #1E4D2B !important;
}

/* --- 6.6 Body text on dark-bg sections --- */
section#why-choose p,
section#cta p {
  color: rgba(255,255,255,0.80);
}

/* --- 6.7 Blog section alternate bg --- */
section.blog-style1 {
  background-color: #F0E9D6;
}

/* --- 6.8 Packages section alternate bg --- */
section#packages {
  background-color: #F0E9D6;
}

/* --- 6.9 Activities section main bg (overrides .bg-cream) --- */
section#activities {
  background-color: #FAF6EE !important;
}

/* --- 6.10 Gallery header strip --- */
.jts-gallery-header {
  background-color: #FAF6EE;
  padding: 40px 20px;
}

/* --- 6.11 Consistent section padding for blog --- */
section.blog-style1 {
  padding-top: var(--section-spacing-md, 100px);
  padding-bottom: var(--section-spacing-md, 100px);
}

/* --- 6.12 Phase 2 token corrections ---
   Override the Phase 2 tokens that diverge from approved palette.
   These declarations sit after the :root block so they win specificity. */
:root {
  --second-theme-color:   #1E4D2B;
  --third-theme-color:    #1E4D2B;
  --color-bg-dark:        #1E4D2B;
  --bg-color-11:          #F0E9D6;
  --color-cream:          #F0E9D6;
  --color-text-heading:   #2a1c0c;
  --color-text-body:      #5a4b3c;
  --color-text-muted:     #5a4b3c;
  --bg-color-2:           #1E4D2B;
  --bg-color-3:           #1E4D2B;
}
```

> **Note on rule 6.3 / 6.4 priority:** The `!important` flags are intentional overrides on template utility classes. They are scoped to the specific classes being corrected and do not affect any other rules.

---

## 7. HTML Changes in index.html

Changes are listed in document order.

### 7.1 Destinations section — remove off-palette bg class

**Element:** `<section id="destinations" class="vs-destination-style1 bg-third-theme-12 overflow-hidden space" ...>`

**Change:** Remove `bg-third-theme-12` from the class list. The `section#destinations` CSS rule (§6.3) will apply `#FAF6EE` via the stylesheet.

**Result:** `<section id="destinations" class="vs-destination-style1 overflow-hidden space" ...>`

### 7.2 Packages section — add alternate bg class

**Element:** `<section id="packages" class="vs-tour-package space">`

**Change:** Add `section-bg-alt` class.

**Result:** `<section id="packages" class="vs-tour-package section-bg-alt space">`

### 7.3 Activities section — replace off-palette bg class

**Element:** `<section id="activities" class="space bg-cream">`

**Change:** Remove `bg-cream`; the `section#activities` CSS rule (§6.9) applies `#FAF6EE`.

**Result:** `<section id="activities" class="space">`

### 7.4 Gallery section — add heading strip

Insert the following block immediately **before** `<div id="gallery" class="vs-destination-gallery-style1 overflow-hidden">`:

```html
<!--================= Gallery Header =================-->
<div class="jts-gallery-header text-center">
  <div class="container">
    <div class="title-area">
      <span class="sec-subtitle">moments in the wild</span>
      <h2 class="sec-title">Life on Safari</h2>
      <a href="destinations.html" class="vs-btn style4 btn-bounce mt-3">
        <span>Explore Destinations</span>
      </a>
    </div>
  </div>
</div>
```

### 7.5 Merge Services (I) and Awards (J) into section#why-choose

This is the most significant HTML change. The existing Services section `<div class="vs-services-style1 space bg-second-theme-color" ...>` and the existing Awards section `<section class="awards-style1 space" ...>` are **replaced** with a single new element.

**Delete:** The entire `<div class="vs-services-style1 ...">...</div>` block (Services section I).

**Delete:** The entire `<section class="awards-style1 ...">...</section>` block (Awards section J).

**Insert in their place:**

```html
<!--=================
    Why Choose Jambo Trail — merged services + trust section
=================-->
<section id="why-choose" class="space">
  <div class="container">

    <!-- Section header -->
    <div class="row justify-content-between align-items-center mb-5">
      <div class="col-md-7">
        <div class="title-area text-center text-md-start">
          <span class="sec-subtitle fade-anim" data-direction="bottom">why choose us</span>
          <h2 class="sec-title text-white-color fade-anim" data-direction="top">
            Why Travel with Jambo Trail
          </h2>
        </div>
      </div>
      <div class="col-md-5 d-flex justify-content-center justify-content-md-end">
        <!-- Badge: Nairobi-based / 24-7 support (from Awards section) -->
        <div class="google-reviewed mx-auto overflow-hidden">
          <div class="left bg-white-color d-flex align-items-center gap-2">
            <img src="assets/img/icons/based-in-kenya.png" alt="Nairobi, Kenya" loading="lazy">
            <div class="info">
              <strong class="d-block">Nairobi</strong>
              <span class="d-block fs-xxs text-uppercase">Based in</span>
            </div>
          </div>
          <div class="right" style="background-color:#1E4D2B; border-left:1px solid rgba(255,255,255,0.2);">
            <div class="rating d-flex align-items-baseline gap-2">
              <h4 class="fs-32 fw-semibold ff-rubik text-white-color">24/7</h4>
            </div>
            <span class="review fs-xxs d-block">Safari support on WhatsApp</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Row 1: 4 service photo-cards (from Services section) -->
    <div class="row g-4 mb-5">
      <div class="col-md-6 col-lg-3 fade-anim">
        <div class="vs-services-box-style1">
          <figure class="services-thumb">
            <img src="assets/img/jts/dining-table.jpg" alt="Safari planning and support" class="w-100" loading="lazy">
          </figure>
          <div class="services-content">
            <div class="services-icon"><!-- keep existing SVG icon markup --></div>
            <div class="services-content-inner">
              <h5 class="services-title"><a href="contact.html">Support 24/7</a></h5>
              <p class="fs-16 fw-medium">Call or WhatsApp us any day — before, during and after your trip.</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-lg-3 fade-anim">
        <div class="vs-services-box-style1">
          <figure class="services-thumb">
            <img src="assets/img/jts/tour-buses.jpg" alt="Easy booking with our fleet" class="w-100" loading="lazy">
          </figure>
          <div class="services-content">
            <div class="services-icon"><!-- keep existing SVG icon markup --></div>
            <div class="services-content-inner">
              <h5 class="services-title"><a href="tours.html">Easy Booking</a></h5>
              <p class="fs-16 fw-medium">Hold your dates with a deposit and settle the balance by M-Pesa or bank.</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-lg-3 fade-anim">
        <div class="vs-services-box-style1">
          <figure class="services-thumb">
            <img src="assets/img/jts/camel-caravan.jpg" alt="Game drives in Northern Kenya" class="w-100" loading="lazy">
          </figure>
          <div class="services-content">
            <div class="services-icon"><!-- keep existing SVG icon markup --></div>
            <div class="services-content-inner">
              <h5 class="services-title"><a href="activities.html">Game Drives</a></h5>
              <p class="fs-16 fw-medium">Early morning and late afternoon drives in 4x4 Land Cruisers with pop-up roofs.</p>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-6 col-lg-3 fade-anim">
        <div class="vs-services-box-style1">
          <figure class="services-thumb">
            <img src="assets/img/jts/guides.jpg" alt="Our Kenyan driver-guides" class="w-100" loading="lazy">
          </figure>
          <div class="services-content">
            <div class="services-icon"><!-- keep existing SVG icon markup --></div>
            <div class="services-content-inner">
              <h5 class="services-title"><a href="about.html">Local Guides</a></h5>
              <p class="fs-16 fw-medium">Kenyan driver-guides who know the parks, the roads and the seasons.</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Row 2: 3 trust credential cards (from Awards section) -->
    <div class="row g-2 g-lg-4 award-box-style1__row mb-4">
      <div class="line-Shape"></div>
      <!-- Award card 1: Licensed Tour Operator — keep full existing markup from awards section -->
      <div class="col-md-6 col-lg-4 fade-anim" data-delay="0.30" data-direction="right">
        <!-- full award-box-style1 markup copied verbatim from awards section -->
      </div>
      <!-- Award card 2: Kenyan Driver-Guides -->
      <div class="col-md-6 col-lg-4 fade-anim" data-delay="0.45" data-direction="right">
        <!-- full award-box-style1 markup copied verbatim -->
      </div>
      <!-- Award card 3: Clear Pricing in KSh -->
      <div class="col-md-6 col-lg-4 fade-anim" data-delay="0.60" data-direction="right">
        <!-- full award-box-style1 markup copied verbatim -->
      </div>
    </div>

    <!-- Row 3: Advantages from render.js (data-jts="advantages") — sole instance -->
    <div class="row gy-3 mt-2" data-jts="advantages" data-jts-card="advantage-item"
      data-jts-col="col-md-6 col-lg-4">
    </div>

  </div>
</section>
<!--================= Why Choose Area end =================-->
```

> **Implementation note for the coder:** When building the merged section, copy the full SVG icon `<svg>` markup from each `vs-services-box-style1` block in the original Services section verbatim — do not abbreviate. Similarly copy the three full `award-box-style1` blocks verbatim from the Awards section. The placeholders `<!-- keep existing SVG icon markup -->` and `<!-- full award-box-style1 markup copied verbatim -->` above are plan shorthand only.

### 7.6 CTA section — fix inline background colour

**Element:** `<section id="cta" class="space" style="background-color: var(--color-bg-dark);">`

**Change:** Replace the inline style value.

**Result:** `<section id="cta" class="space" style="background-color:#1E4D2B;">`

### 7.7 Blog section — replace spacing classes and add bg class

**Element:** `<section class="blog-style1 space-top space-extra-bottom">`

**Change:** Replace `space-top space-extra-bottom` with `space section-bg-alt`.

**Result:** `<section class="blog-style1 space section-bg-alt">`

### 7.8 Footer CTA — no HTML change needed

The `div.footer-cta.bg-third-theme-color` background will be corrected automatically when `--third-theme-color` is set to `#1E4D2B` in jambo.css (§6.12).

### 7.9 Footer bottom bar — no HTML change needed

Same as 7.8 — `div.footer-bottom.bg-third-theme-color` corrected by token fix.

---

## Digest

### Files touched

| File | Block / function | Test coverage |
|---|---|---|
| `assets/css/jambo.css` | `:root` block (Phase 2 token section, lines ~160–180); new Phase 5 section appended at end | Visual diff — open index.html in browser, check each section bg |
| `index.html` | `section#destinations` opening tag; `section#packages` opening tag; `section#activities` opening tag; gallery heading insertion; Services div block → deletion; Awards section block → deletion; merged `section#why-choose` insertion; `section#cta` opening tag inline style; `section.blog-style1` opening tag | Same visual diff |

### Build / verify commands

This project has no build step — it is a static HTML/CSS/JS site served directly. Verification is:

1. Open `index.html` in a browser (or run `npx serve .` / `python -m http.server 8080` from the workspace root).
2. Scroll through every section and confirm:
   - Destinations: ivory `#FAF6EE` background (not the green-tinted `#edf0ea`).
   - Packages: `#F0E9D6` warm-cream alternate background.
   - Activities: ivory `#FAF6EE` (not the warmer `#fbefdf`).
   - Gallery: new heading strip visible above photo grid.
   - Why Choose (merged): single dark `#1E4D2B` section with 4 service cards + 3 award medallions + advantages row.
   - CTA: dark `#1E4D2B` background (visually indistinguishable from why-choose; that is correct).
   - Blog: `#F0E9D6` warm-cream alternate background.
   - Footer CTA band and footer bottom bar: `#1E4D2B` (now matching the CTA section green exactly).
3. Confirm the advantages row appears exactly once on the page (only inside `section#why-choose`).
4. Confirm no JavaScript errors in the browser console (render.js should still find `data-jts="advantages"` in the new section).

### Tests that pass today

No automated test suite exists for this project. Verification is entirely manual visual inspection as described above.
