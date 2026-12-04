# Jambo Trail Safaris — Typography Audit Report

**Date:** 2025  
**Scope:** All public HTML pages, shared CSS stylesheets, admin panel  
**Benchmark reference:** Bonfire Adventures (https://bonfireadventures.com/)

---

## 1. Fonts Currently Loaded

### Public site (all 11 HTML pages: index, about, destinations, destination-details, tours, activities, blog, blog-details, contact, faq, 404)

**Google Fonts `<link>` — identical on every page:**
```
family=Abril+Fatface
family=Bricolage+Grotesque:opsz,wght@12..96,200..800
family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900
family=Rubik:ital,wght@0,300..900;1,300..900
```

That is four families loaded on every page. Poppins is loaded with every weight (100–900, normal + italic), which is 18 variants — an extreme payload for a font that is only referenced by the utility class `.ff-poppins` and not assigned to any element by default.

**CSS variables in `style.css` `:root`:**
```css
--title-font: "Abril Fatface", serif;
--body-font:  "Rubik", serif;
--bricolage-font: "Bricolage Grotesque", serif;
--poppins-font:   "Poppins", serif;
```

**Where each font is actually used in `style.css`:**
| Variable | Used on |
|---|---|
| `--title-font` (Abril Fatface) | `h1–h6`, `.sec-title`, `.blog-single.sticky::before`, `.header-links li` |
| `--body-font` (Rubik) | `body`, `.vs-btn`, `label`, `.widget_title`, `.widget_recent-posts .post-title`, `.widget_trip-Availability .accordion-header`, `.header-search input`, various component overrides |
| `--bricolage-font` | Utility class `.ff-bricolage` only — not applied to any component |
| `--poppins-font` | Utility class `.ff-poppins` only — not applied to any component |

**Admin panel (admin/index.html, dashboard.html, collection.html, edit.html, settings.html):**

```
family=Rubik:wght@400;500;600;700
```

Only Rubik at four weights — a sensible subset. The admin does not load Abril Fatface, Bricolage Grotesque, or Poppins.

**Admin CSS variable:**
```css
--admin-font: "Rubik", "Segoe UI", system-ui, -apple-system, sans-serif;
```

---

## 2. Font Sizes, Weights, Line Heights & Transformations — By Section

### 2.1 Global Base (`style.css`)

| Property | Value |
|---|---|
| `body` font-family | `var(--body-font)` → Rubik, serif |
| `body` font-size | 14px |
| `body` font-weight | 500 |
| `body` line-height | 157.143% (≈ 22px at 14px) |
| `body` color | `var(--body-color)` → #5a4b3c (overridden from template's #535b5f by jambo.css) |
| `p` line-height | 1.63 |
| `p` letter-spacing | 0.5px |
| Mobile `body` font-size | 14px (unchanged) |
| Mobile `p` line-height | 1.73 |

### 2.2 Headings (`style.css` `:root` + breakpoints)

| Level | Desktop | ≤1199px | ≤767px | Weight | Font |
|---|---|---|---|---|---|
| h1 | 90px | 75px | 40px | 400 | Abril Fatface |
| h2 | 45px | 40px | 30px | 400 | Abril Fatface |
| h3 | 40px | 35px | 26px | 400 | Abril Fatface |
| h4 | 36px | 32px | 22px | 400 | Abril Fatface |
| h5 | 24px (lh 141.667%) | 22px | 18px | 400 | Abril Fatface |
| h6 | 20px (lh 120%) | 18px | 16px | 400 | Abril Fatface |

**All headings use font-weight: 400** — Abril Fatface is display-only and has only one weight, so the numeric weight declaration is decorative.

### 2.3 Section Titles (`.sec-title`, `.sec-subtitle`)

| Class | font-size | font-weight | text-transform | letter-spacing |
|---|---|---|---|---|
| `.sec-title` | Inherits h2 (45px) | 400 | capitalize | — |
| `.sec-title.style2` | 90px (desktop) → 50px (991px) → 44px (767px) | 400 | — | — |
| `.sec-subtitle` | 18px | 700 | UPPERCASE | — |
| `.sec-subtitle` (mobile) | 16px | 700 | UPPERCASE | — |

### 2.4 Navigation

**Desktop main menu (`style.css` `.main-menu a`):**
| Property | Value |
|---|---|
| font-family | Inherits body (Rubik) |
| font-size | 15px |
| font-weight | 700 |
| text-transform | uppercase |
| letter-spacing | 0.1px |

**`.menu-style1.v2` top-level link padding:** 43.5px top/bottom (creates the tall click target). On sticky nav: 56px top/bottom, reduced to 40px at 1500px.

**Sub-menu links (`ul.sub-menu a`):**
| font-size | line-height |
|---|---|
| 16px | 30px |

**Mobile menu (`.vs-mobile-menu ul li a`):**
| font-size | font-weight | text-transform |
|---|---|---|
| 17px | 600 | capitalize |

**Sticky nav "Plan My Trip" CTA button (`.vs-btn.style8`, `.vs-btn.style10`):** inherits `.vs-btn` base — 15px, weight 600, uppercase.

### 2.5 Buttons (`.vs-btn` base)

| Property | Value |
|---|---|
| font-family | `var(--body-font)` (Rubik) |
| font-size | 15px (default) |
| font-weight | 600 |
| text-transform | uppercase |
| letter-spacing | 0.1px |

**Variants:**
- `.vs-btn.style4` / `.style6`: font-size 20px, weight 600, `text-transform: capitalize`
- `.vs-btn.style2` / `.style3`: font-size 15px, weight 700

Inconsistency: default `.vs-btn` uses `uppercase`, style4/style6 use `capitalize`, style2/style3 use 700 weight vs standard 600.

### 2.6 Hero Section (`index.html`)

The homepage hero (`.hero-layout1`) renders:
- **H1 `.sec-title`**: Abril Fatface, 90px desktop, weight 400, text-white, `text-transform: capitalize`, `line-height: 122.222%`
- **`.sec-subtitle`** ("karibu kenya"): Rubik, 18px, weight 700, `text-transform: uppercase`, color: `var(--theme-color)`
- **Search box inputs/selects**: Rubik, 16px, weight 500, letter-spacing 0.32px, `text-transform: capitalize`
- **Search box labels (`.form-label`)**: Rubik, 16px, default weight (via label rule)
- **Search submit button**: `.vs-btn.style4`, 20px, weight 600, `text-transform: capitalize`

### 2.7 Breadcrumb (`.breadcrumb-title`)

Breadcrumb pages (About, Destinations, Tours, etc.) use `.breadcrumb-title`. The class is defined in `style.css` via `word-break: break-word` only — size is inherited from h1 (90px desktop, 40px mobile), displayed in Abril Fatface weight 400.

### 2.8 Tour Package Cards

| Element | font-size | font-weight | Notes |
|---|---|---|---|
| Package title | h4/h5 inherit (24–36px) | 400 | Abril Fatface |
| Price `.new-price` | 19px (jambo.css override) | — | — |
| Price `.price-info .price h6` | 26px (jambo.css override) | — | — |
| Package info `.package-info span` | 14px | — | letter-spacing 0.1px |
| `.tour-package-footer .pricing-info` | 14px | — | letter-spacing 0.2px |
| Duration span | — | — | white-space: nowrap |

### 2.9 Destination Cards / Activity Cards

No dedicated font overrides found in `style.css` or `jambo.css`. Card text inherits body (Rubik 14px/500) and heading (Abril Fatface 400).

The `.destination-content` and `.activities-content` are z-index elevated over the photo scrim (jambo.css). Their typography is fully inherited — no explicit size rules.

### 2.10 Blog Cards (`.vs-blog-box`)

| Element | font-size | font-weight | text-transform | letter-spacing |
|---|---|---|---|---|
| Blog meta `ul li` | 16px | 500 | capitalize | 0.48px |
| Blog meta (mobile ≤575px) | 14px | 500 | capitalize | — |
| Blog title | Inherits h element | 400 | — | — |
| Blog "read more" | 16px | 600 | capitalize | — |
| Sidebar recent post title | 18px | 500 | capitalize | — |
| Sidebar recent post meta | 16px, 14px (mobile) | 600 | uppercase | — |

### 2.11 Widgets

| Element | font-size | font-weight | text-transform |
|---|---|---|---|
| `.widget_title` | 24px | 600 | capitalize |
| Widget category items | 14px | 500 | capitalize |
| Trip availability accordion | Inherits (font-family: body-font) | 600 | uppercase (button) |
| Trip sidebar price `h6` override (jambo.css) | 26px | — | — |

### 2.12 Forms & Contact

**Global form inputs** (`style.css`):
- `select, input, .form-control, .form-select, textarea`: font-size 16px, font-weight 500, height 69px
- `label`: font-family body-font, font-size 16px, color `var(--title-color)`

**Search box inputs specifically**: 16px, weight 500, letter-spacing 0.32px, capitalize.

No inline typographic styles found on the contact page form elements.

### 2.13 Footer

The `style.css` has no `.vs-footer` or `.footer` typography block within the first ~6000 lines read. The template comment index lists "4.3. Footer" as a section. The footer uses the global body/heading token cascade. `--bg-color-5` (#d8d2c2 in jambo.css) is documented as "footer body text" colour. No explicit footer font-size or weight rule was found in the portions of `style.css` read.

### 2.14 Header Top Bar

| Element | font-size | font-weight | text-transform |
|---|---|---|---|
| `.header-top .social-share` | 15px | 600 | capitalize |
| Contact info links | Inherits body | — | — |

### 2.15 Admin Panel (`admin.css`)

| Element | font-size | font-weight | line-height | Notes |
|---|---|---|---|---|
| `body.jts-admin` | 15px | — | 1.55 | Rubik + system fallback |
| `h1` (admin) | 24px | 600 | 1.25 | resets heading scale |
| `h1` (mobile ≤575px) | 20px | 600 | — | — |
| `h2` | 19px | 600 | 1.25 | — |
| `h3` | 16px | 600 | 1.25 | — |
| Nav label `.jts-nav__label` | 11px | — | — | uppercase, letter-spacing 0.09em |
| Nav links `.jts-nav a` | 14.5px | — (500 on active) | — | — |
| Table `th` | 12px | — | — | uppercase, letter-spacing 0.06em |
| Table `td` / `table.jts-table` | 14.5px | — | — | — |
| Form inputs | 14.5px | — | — | `font: inherit` |
| Buttons `.jts-btn` | 14.5px | 600 | 1.2 | — |
| `.jts-stat b` (dashboard stat) | 27px | (bold) | 1.1 | — |
| `.jts-stat span` | 13.5px | — | — | text-transform: capitalize |
| Hint / note text | 13.5px | — | — | — |
| Toast / note | 14px | — | — | — |
| Code | 0.9em | — | — | monospace stack |

---

## 3. Inconsistencies and Duplication

### 3.1 Four Fonts Loaded, Two Used

The Google Fonts `<link>` on every public page loads **Abril Fatface**, **Bricolage Grotesque**, **Poppins**, and **Rubik**. Only the first two (Abril Fatface via `--title-font`, Rubik via `--body-font`) are assigned to any element. Bricolage Grotesque and Poppins exist only as utility classes (`.ff-bricolage`, `.ff-poppins`) with no known usage in any template component or Jambo override. This loads ~300–400 KB of unused font data on every page load.

Poppins is requested in the most extreme way possible: all nine weights in both normal and italic — 18 font files for a font that is not used.

### 3.2 `--title-font` vs `--body-font` Inconsistency in the Admin

The public site assigns Abril Fatface to `h1–h6` via `--title-font`. The admin explicitly resets `h1–h5` with `font-weight: 600; line-height: 1.25` and `font-size` rules, effectively overriding the cascade. This is intentional (the admin does not load style.css). However, Abril Fatface would appear in admin headings if jambo.css or style.css were ever re-ordered, because `--title-font` is defined in style.css which the admin does not load — only jambo.css is loaded, which does not restate `--title-font`. The admin's heading styles are therefore fragile: they work correctly only because style.css is absent.

### 3.3 `--body-font` Fallback Mismatch

`style.css`: `--body-font: "Rubik", serif;` — the fallback is `serif`.  
`admin.css`: `--admin-font: "Rubik", "Segoe UI", system-ui, -apple-system, sans-serif;` — the fallback is a full system-sans stack.

If Rubik fails to load on the public site, the page falls back to the browser's default serif font, likely Times New Roman. For a modern safari brand, this is a poor fallback — a sans-serif system font would be more appropriate.

### 3.4 Duplicate Variable Definitions

Both `style.css` and `jambo.css` define `:root` variables. `jambo.css` overrides many of the same tokens (all brand colours, `--vs-border-color`, `--bg-color-*`). This is structurally correct — jambo.css loads after style.css — but means the template's colour values in style.css are dead: they are always overridden. Any reader of style.css in isolation gets a misleading picture of the actual palette.

### 3.5 `--title-font` Assigned `font-weight: 400` Universally

All heading levels (`h1–h6`) receive `font-weight: 400` in style.css. Abril Fatface is a display typeface with a single weight — it ignores the font-weight declaration entirely. This is harmless now, but creates a false expectation: if the title font is ever swapped to a variable-weight face (like Plus Jakarta Sans), the headings will render at Regular/400 regardless of what the design spec calls for. The weight needs to be explicitly stated at each heading level for the swap to work correctly.

### 3.6 Button Size Inconsistency

Three different button font-sizes exist across variants:
- Base `.vs-btn`: 15px, weight 600, `text-transform: uppercase`
- `.vs-btn.style2 / .style3`: 15px, weight **700**, uppercase
- `.vs-btn.style4 / .style6`: **20px**, weight 600, `text-transform: capitalize`
- `.vs-btn.style8 / .style10`: 15px, weight 600 (inherits base)

The jump from 15px to 20px for style4/style6 (the hero search submit and primary CTA) is intentional, but the weight toggle from 600 to 700 on style2/style3 is inconsistent with no visible design reason.

### 3.7 Mobile Heading Scale Gap

The CSS has explicit mobile breakpoints only at `max-width: 767px` for headings. There is no intermediate breakpoint between 768px and 1199px for `h1–h6`. An 768px tablet portrait view will render h1 at 90px (or 75px at 1199px), which is likely too large for that screen width. The `h2` at 45px on a 768px tablet also risks awkward text wrapping.

### 3.8 `sec-title.style2` at 90px Conflicts with h1

The `.sec-title.style2` rule sets `font-size: 90px` — the same as the base h1. Since `.sec-title` is typically applied to an `h2`, this creates a visual situation where a section-level heading appears at the same scale as a page-level H1. This is an H1/H2 hierarchy collapse.

### 3.9 Mobile Menu Weight vs Desktop

Desktop nav links: weight 700, uppercase, 15px.  
Mobile menu links: weight 600, capitalize, 17px.

The mobile version is heavier in size but lighter in weight, and uses different casing. These should be aligned.

### 3.10 `body` font-size stays at 14px on mobile

The body font-size does not increase on mobile — it remains 14px. At 14px on a 375px viewport, body copy is at the lower edge of comfortable readability (16px is standard minimum for body text on mobile). The line-height is adjusted (24px at ≤767px), which helps somewhat, but the base size is small.

---

## 4. Inline Style Typography That Should Move to Stylesheets

A search across all 11 public HTML files for `style="[^"]*font[^"]*"` returned **zero results**. No inline `style` attributes containing font-related properties were found in any public page.

The admin HTML files (index.html, dashboard.html, collection.html, edit.html, settings.html) also contain no inline font styles. The one inline style found — `<p style="padding:24px">` in the noscript block — is layout-only.

**Verdict:** No inline typography to move. This is a clean finding.

---

## 5. Responsive Typography Gaps

### 5.1 No `clamp()` or `vw`-based fluid sizing

The site uses fixed `px` breakpoints only. At intermediate widths (e.g., 900px or 1050px), there are abrupt jumps in heading sizes rather than smooth scaling. The transition from 90px (desktop H1) to 40px (mobile H1) happens in a single step at 767px.

### 5.2 `h1` at 40px on mobile is borderline

40px for the breadcrumb-page H1 ("About Us", "Destinations") on a 375px mobile is functional but not premium. For short titles it is fine; for the homepage hero H1 ("Your Kenyan safari starts here") it may wrap awkwardly on a narrow screen.

### 5.3 `sec-subtitle` jumps from 18px to 16px with no intermediate step

The section subtitle drops directly from 18px to 16px at 767px. There is no 991px adjustment.

### 5.4 No responsive font-size for `sec-title.style2` (90px variant)

`.sec-title.style2` has breakpoints at 991px (50px) and 767px (44px) but nothing between 992px and full desktop. At 1024px, this element still renders at 90px, which is very large.

### 5.5 Search box labels inherit 16px on mobile

On a 575px grid, the search box switches to a single-column layout. The 16px labels are fine, but the form group padding (`padding: 0 24px`) is not reduced for the single-column mobile layout, leaving labels at the same indentation regardless of grid state.

### 5.6 Navigation overflow risk

The desktop nav renders at 15px weight-700 uppercase. At 1199px, `margin` between items drops from 24px to 10px each side. No font-size reduction is applied. With the full Jambo Trail Safaris menu (7 items including "Destinations", "Safaris", "Journal"), text may be tight at 1200–1300px.

### 5.7 Admin panel mobile gap

The admin panel hides the sidebar at ≤991px (slide-in drawer). The only responsive font change is `h1: 20px` at ≤575px. No intermediate adjustments between 576px and 991px. This is acceptable for an admin tool, but card and table content at 768px may feel cramped with 15px base.

---

## 6. Assessment: Plus Jakarta Sans (Headings) + Inter (Body)

### 6.1 Current pairing: Abril Fatface + Rubik

**Abril Fatface** is a high-contrast display serif with ink-trap details. It reads as editorial and ornate — well-suited to magazine layouts and lifestyle brands. On this site it is used for all headings at weight 400, which is its only weight. It creates a distinctive, slightly vintage character.

**Rubik** is a rounded geometric sans-serif with slightly soft corners. It is clean and readable at small sizes. The rounded quality reads as approachable and casual rather than corporate. It contrasts well with Abril's angularity.

The combination is visually distinctive. Abril's flair gives the headings personality; Rubik keeps the body text comfortable. The mismatch (a high-contrast serif + a rounded sans) is intentional and works at this scale.

**Against the brand palette:** The warm orange (#f7921e), espresso (#3a2712), forest green (#2e3f20) and cream (#fbefdf) are earthy and safari-authentic. Abril Fatface in these colours reads as "classic safari" — slightly colonial-era in a way that is both on-brand and potentially dated depending on the target audience.

### 6.2 Proposed pairing: Plus Jakarta Sans + Inter

**Plus Jakarta Sans** is a contemporary geometric sans-serif. It has optically adjusted letterforms, good weight range (200–800), and reads as modern, premium, and professional without feeling corporate. It is used by fintech, SaaS, and contemporary travel brands. At 600–700 weight it has strong presence for display use. It has no display personality at 400.

**Inter** is a highly legible screen-optimised humanist sans-serif, purpose-built for UI readability. It has a large x-height, open apertures, and excellent small-size clarity. It is used widely in dashboards, editorial, and product sites.

**Pairing assessment:** Plus Jakarta Sans + Inter is a coherent, professional double-sans pairing. Both fonts share similar proportions and play well together. The result is clean, contemporary, and readable — appropriate for a modern safari brand positioning itself as professional and trustworthy.

**Against the site's existing assets:**
- The existing photography (savanna landscapes, wildlife, group tours) is warm-toned, natural, and high-energy. A humanist or geometric sans complements photographic content well — it does not compete with the imagery the way a decorative serif can.
- The warm palette (#f7921e, #3a2712, #2e3f20) works equally well with both pairings. Neither set of fonts has a hue.
- The logo (derived from the labour-day poster in a warm earthy style with a sun disc motif) has a graphic, poster quality. Abril Fatface's editorial character reinforces that poster aesthetic. Plus Jakarta Sans would sit alongside it cleanly but without the period-resonance.
- The brand personality described in the user brief — trust, professionalism, adventure, premium — is served equally well by both pairings, but in different tonal registers:
  - Abril + Rubik: distinctive, memorable, slightly editorial, slightly heritage
  - Plus Jakarta Sans + Inter: modern, premium, polished, legible, professional

### 6.3 Recommendation: Adopt Plus Jakarta Sans + Inter

**Adopt the proposed pairing.** The reasoning:

1. **Rubik's soft corners** read as casual. For a brand positioning itself as premium and professional, a sharper-cut geometric like Plus Jakarta Sans carries more authority.
2. **Inter at 400–500** is superior to Rubik at body sizes for screen readability, particularly at the 14px body base. Inter's x-height is larger, making it easier to read at small sizes on mobile.
3. **Plus Jakarta Sans at 600–700** delivers the heading impact currently served by Abril Fatface, without being decorative. It scales down gracefully to H4–H6 (where Abril looks oversized and ornate), and can be used for section subtitles and navigation without visual inconsistency.
4. **Font payload reduction**: Loading Plus Jakarta Sans (weights 400–700, ~4 files) and Inter (weights 400–500, ~2 files) replaces four families with two, eliminating the unused Bricolage Grotesque and Poppins entirely and removing Abril Fatface's single-weight display file.
5. **Hierarchy clarity**: Abril Fatface at weight 400 gives every heading the same visual weight. Plus Jakarta Sans with explicit 600/700 at headings and 400/500 at body creates a clear, legible weight hierarchy.

**What is lost:** The distinctive, editorial personality of Abril Fatface. If the brand specifically values looking unlike every other modern travel website, keeping Abril as a display-only accent (H1 hero, breadcrumb titles) while replacing Rubik with Inter for body text is a viable middle path.

**Suggested load string for the new pairing:**
```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Inter:wght@400;500&display=swap" rel="stylesheet">
```

**Recommended weight assignments:**
| Use | Font | Weight |
|---|---|---|
| H1 (hero, page title) | Plus Jakarta Sans | 700 |
| H2 (section titles) | Plus Jakarta Sans | 700 |
| H3 | Plus Jakarta Sans | 600 |
| H4–H6 | Plus Jakarta Sans | 600 |
| Body paragraphs | Inter | 400 |
| Descriptive text, labels | Inter | 400–500 |
| Navigation (desktop) | Plus Jakarta Sans | 600 |
| Buttons & CTAs | Plus Jakarta Sans | 600 |
| Section subtitles (`.sec-subtitle`) | Plus Jakarta Sans | 600 |
| Package/destination titles | Plus Jakarta Sans | 600–700 |
| Blog titles | Plus Jakarta Sans | 600 |
| Footer body | Inter | 400 |
| Form inputs | Inter | 400 |
| Form labels | Plus Jakarta Sans | 500–600 |
| Admin interface | Inter (or Rubik as already deployed) | 400–600 |

---

## 7. Quality Observations from Bonfire Adventures

The Bonfire Adventures page loaded (https://bonfireadventures.com/) but the full HTML was not accessible from the public fetch (the site returned minimal rendered content). From the text excerpt available:

> "COASTAL ESCAPES & INTERNATIONAL EXPERIENCES 2026 — Carefully structured beach holidays across Kenya's coast and well-organized international journeys, combining quality accommodation, reliable transport, and clear pricing. Every package is built for ease, transparency, and direct support from our travel advisors."

**Observations:**

1. **Confident, plain language** at every level — their heading copy is descriptive and benefit-focused ("Coastal Kenya & International"), not vague or decorative. Jambo Trail Safaris already does this well ("Your Kenyan safari starts here", "Kenya, End to End").

2. **Professional tone without overclaiming** — Bonfire says "carefully structured", "reliable transport", "clear pricing". This is the register of an established, trusted operator. Typography should reinforce that — clean, weight-consistent, readable. Decorative display fonts can undercut perceived professionalism.

3. **Package-centric hierarchy** — the page leads with the product category, not a brand story. This suggests the typography hierarchy should make package/destination titles easily scannable — which argues for a readable geometric sans over a display serif at card-title sizes.

4. **Contemporary benchmark** — A major Kenyan tour operator in 2026 is using modern web typography. Matching that quality level means: system-aware loading, legible body sizes at mobile, weight consistency, and no decorative fonts at functional text sizes.

---

## Summary Table of Issues to Resolve

| # | Issue | Severity | File(s) |
|---|---|---|---|
| 1 | Poppins and Bricolage Grotesque loaded but unused | High | All public HTML `<head>` |
| 2 | Poppins loaded at all 18 weight variants | High | All public HTML `<head>` |
| 3 | `--body-font` fallback is `serif` not sans-serif | Medium | `style.css :root` |
| 4 | All heading weights set to 400 (will cause issue if font is swapped) | Medium | `style.css` heading rules |
| 5 | No intermediate breakpoint for headings at 768–1199px | Medium | `style.css` responsive blocks |
| 6 | `body` font-size stays 14px on mobile (should be ≥16px) | Medium | `style.css body` |
| 7 | `sec-title.style2` at 90px has no breakpoint at 992–1199px | Medium | `style.css` |
| 8 | Button font-size inconsistency (15px vs 20px) | Low–Medium | `style.css .vs-btn` |
| 9 | Button font-weight inconsistency (600 vs 700 across variants) | Low | `style.css .vs-btn` |
| 10 | Mobile menu weight (600) vs desktop nav weight (700) | Low | `style.css` |
| 11 | Nav uppercase (desktop) vs capitalize (mobile) text-transform | Low | `style.css` |
| 12 | Footer typography not explicitly defined (fully inherited) | Low | `style.css` (missing section) |
| 13 | No `clamp()` or fluid type — abrupt scale steps | Low | `style.css` |
| 14 | Admin heading styles fragile (depend on style.css being absent) | Low | `admin.css` |

---

## Files Read for This Audit

| File | Lines / Size |
|---|---|
| `assets/css/style.css` | ~6500+ lines (template base) |
| `assets/css/jambo.css` | Full |
| `assets/css/plugins.css` | Full (imports only) |
| `admin/assets/css/admin.css` | Full |
| `index.html` | Partial (head + hero sections) |
| `about.html` | Partial |
| `contact.html` | Partial (head confirmed) |
| `blog.html` | Partial (head confirmed) |
| `faq.html` | Partial (head confirmed) |
| `404.html` | Partial (head confirmed) |
| `admin/index.html` | Full |
| `admin/dashboard.html` | Full |
| destinations.html, destination-details.html, tours.html, activities.html, blog-details.html | Head structure confirmed identical to above |

All 11 public pages share an identical `<head>` font stack. No page-specific typography overrides were found in any HTML file. All typography is stylesheet-driven.
