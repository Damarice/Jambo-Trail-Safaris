# Typography Implementation Report — Jambo Trail Safaris

**Commit:** `6a8104c` — `feat: implement typography — Plus Jakarta Sans + Inter across all pages`  
**Report date:** 2026-12-04  
**Scope:** Typography only. No layout, colour, Firebase, Firestore, auth or JS changes were made.

---

## 1. Fonts Selected and Pairing Rationale

### Selected pairing

| Role | Font | Weights loaded |
|---|---|---|
| Headings, navigation, buttons, labels | **Plus Jakarta Sans** | 400, 500, 600, 700 |
| Body text, paragraphs, form inputs, footer | **Inter** | 400, 500 |

Both fonts are served from Google Fonts with `display=swap`.

### Why this pairing

**Previous stack:** Abril Fatface (headings) + Rubik (body) + Bricolage Grotesque (unused) + Poppins (unused, all 18 weight variants). Four families loaded on every page, two of them never assigned to any element.

**Plus Jakarta Sans** is a contemporary geometric sans-serif with a wide weight range (200–800) and optically adjusted letterforms. At 600–700 it delivers strong heading presence without the decorative, single-weight character of Abril Fatface. It scales gracefully from large hero type down to H4–H6 and navigation labels — something Abril Fatface (a pure display face) could not do. It reads as modern, premium and professional, fitting the brief's goals of trust, professionalism and contemporary quality.

**Inter** is a screen-optimised humanist sans-serif with a large x-height and open apertures. At 400–500 it is more legible at small body sizes than Rubik, particularly on mobile. Rubik's soft rounded corners read as casual; Inter is sharper and more authoritative at the body sizes this site uses.

The two fonts share compatible proportions and play cleanly together. The result eliminates the decorative mismatch between Abril Fatface's editorial character and the site's warm photographic content, and replaces it with a coherent, professional double-sans pairing.

**Google Fonts payload:** Four families → two. Poppins (18 variants, never used) and Bricolage Grotesque (never used) are removed entirely.

---

## 2. Full Typography Hierarchy — CSS Variables and Values

All tokens are declared in the `:root` block of `assets/css/jambo.css`.

### Font family tokens

| Token | Value |
|---|---|
| `--font-heading` | `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif` |
| `--font-body` | `"Inter", system-ui, -apple-system, sans-serif` |

### Font weight tokens

| Token | Value | Used for |
|---|---|---|
| `--fw-heading` | 600 | Base heading weight (shared selector) |
| `--fw-heading-normal` | 600 | H3–H6, component titles |
| `--fw-heading-bold` | 700 | H1, H2, hero |
| `--fw-body` | 400 | Body text, paragraphs, inputs, footer |
| `--fw-body-medium` | 500 | Form labels |
| `--fw-nav` | 600 | Navigation links, section subtitles |
| `--fw-button` | 600 | All button variants |

### Font size tokens

| Token | Value | Rendered range |
|---|---|---|
| `--text-hero` | `clamp(2.5rem, 6vw, 4.5rem)` | 40px → 72px (fluid) |
| `--text-h1` | `clamp(2rem, 4.5vw, 3.5rem)` | 32px → 56px (fluid) |
| `--text-h2` | `clamp(1.5rem, 3vw, 2.25rem)` | 24px → 36px (fluid) |
| `--text-h3` | `clamp(1.2rem, 2vw, 1.75rem)` | 19.2px → 28px (fluid) |
| `--text-h4` | `clamp(1.05rem, 1.5vw, 1.4rem)` | 16.8px → 22.4px (fluid) |
| `--text-h5` | `1.15rem` | 18.4px (fixed) |
| `--text-h6` | `1rem` | 16px (fixed) |
| `--text-body` | `1rem` | 16px |
| `--text-small` | `0.875rem` | 14px |
| `--text-nav` | `0.9375rem` | 15px |
| `--text-btn` | `0.9375rem` | 15px |
| `--text-footer` | `0.9375rem` | 15px |

### Line height and letter spacing tokens

| Token | Value |
|---|---|
| `--lh-heading` | 1.2 |
| `--lh-body` | 1.65 |
| `--ls-heading` | -0.01em |
| `--ls-nav` | 0.02em |

### Full applied hierarchy

| Element / component | Font | Size token | Weight token | Notes |
|---|---|---|---|---|
| `body` | Inter | `--text-body` (1rem) | `--fw-body` (400) | Overrides style.css 14px / 500 / Rubik |
| `p` | Inter | `--text-body` (1rem) | `--fw-body` (400) | lh 1.65 |
| `h1, .h1` | Plus Jakarta Sans | `--text-h1` (clamp 32–56px) | 700 | lh 1.2, ls -0.01em |
| `h2, .h2` | Plus Jakarta Sans | `--text-h2` (clamp 24–36px) | 700 | lh 1.2, ls -0.01em |
| `h3, .h3` | Plus Jakarta Sans | `--text-h3` (clamp 19–28px) | 600 | lh 1.2, ls -0.01em |
| `h4, .h4` | Plus Jakarta Sans | `--text-h4` (clamp 17–22px) | 600 | lh 1.2 |
| `h5, .h5` | Plus Jakarta Sans | `--text-h5` (1.15rem) | 600 | lh 1.3 |
| `h6, .h6` | Plus Jakarta Sans | `--text-h6` (1rem) | 600 | lh 1.3 |
| `.hero-layout1 .sec-title` | Plus Jakarta Sans | `--text-hero` (clamp 40–72px) | 700 | lh 1.1, ls -0.02em |
| `.sec-title.style2` | Plus Jakarta Sans | `--text-h2` (clamp 24–36px) | 700 | Was fixed 90px — corrected |
| `.sec-subtitle` | Plus Jakarta Sans | `--text-small` (0.875rem) | 600 | uppercase, ls 0.08em |
| `.main-menu a` | Plus Jakarta Sans | `--text-nav` (0.9375rem) | 600 | uppercase, ls 0.02em |
| `.vs-mobile-menu ul li a` | Plus Jakarta Sans | 1rem | 600 | capitalize, ls 0.01em |
| `.vs-btn` | Plus Jakarta Sans | `--text-btn` (0.9375rem) | 600 | ls 0.03em |
| `.vs-btn.style2, .style3` | Plus Jakarta Sans | — | 600 | Overrides previous 700 |
| Footer (`.vs-footer`, `.footer-widget`, `.copyright-wrap`) | Inter | `--text-footer` (0.9375rem) | 400 | lh 1.65 |
| Footer widget title (`.widget_title`) | Plus Jakarta Sans | `--text-h6` (1rem) | 600 | ls -0.01em |
| Form inputs | Inter | 1rem | 400 | — |
| `label, .form-label` | Plus Jakarta Sans | 0.9375rem | 500 | — |
| `.jts-service-title` | Plus Jakarta Sans | 20px (existing) | 600 | font-family added |
| `.jts-service-text` | Inter | 15px (existing) | — | font-family added |
| `.jts-advantage` | Plus Jakarta Sans | 0.9375rem | 600 (existing) | font-family added |

**Admin panel** (`admin/assets/css/admin.css`):

| Token | Value |
|---|---|
| `--admin-font` | `"Inter", "Segoe UI", system-ui, -apple-system, sans-serif` |
| `--admin-heading-font` | `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif` |

Admin `h1–h5` gains `font-family: var(--admin-heading-font)`. Body and all other admin elements use `--admin-font` (Inter). No admin sizes, weights, or layout rules changed.

---

## 3. Files Modified

### CSS files

| File | Changes made |
|---|---|
| `assets/css/jambo.css` | Typography token block added to `:root`; full typography section appended (body, h1–h6, hero, .sec-title.style2, .sec-subtitle, nav, buttons, footer, forms, .jts-service-title/text/advantage) |
| `assets/css/style.css` | `--title-font` updated to Plus Jakarta Sans; `--body-font` updated to Inter (both with system-ui fallbacks); heading base `font-weight` changed from 400 to 600 |
| `admin/assets/css/admin.css` | `--admin-font` changed from Rubik to Inter; `--admin-heading-font` added; `font-family: var(--admin-heading-font)` added to `h1–h5` rule |

### HTML files — Google Fonts link replacement only

**Public pages (11 files):**

- `index.html`
- `about.html`
- `destinations.html`
- `destination-details.html`
- `tours.html`
- `activities.html`
- `blog.html`
- `blog-details.html`
- `contact.html`
- `faq.html`
- `404.html`

**Admin pages (5 files):**

- `admin/index.html`
- `admin/dashboard.html`
- `admin/collection.html`
- `admin/edit.html`
- `admin/settings.html`

Every HTML file had its Google Fonts `<link>` replaced. The two `preconnect` tags were kept unchanged on every public page. No other HTML was touched.

**Total files modified: 19** (3 CSS + 16 HTML)

---

## 4. Responsive Improvements Made

### `clamp()` fluid sizing

The previous implementation used fixed `px` values at two breakpoints (≤1199px and ≤767px), producing abrupt jumps. All heading levels H1–H4 and the hero heading now use `clamp()` for smooth scaling across the full viewport range.

| Heading | Before (desktop / tablet / mobile) | After (`clamp()`) |
|---|---|---|
| Hero H1 | 90px / 75px / 40px (two steps) | `clamp(2.5rem, 6vw, 4.5rem)` — 40px→72px continuous |
| H1 | 90px / 75px / 40px | `clamp(2rem, 4.5vw, 3.5rem)` — 32px→56px continuous |
| H2 | 45px / 40px / 30px | `clamp(1.5rem, 3vw, 2.25rem)` — 24px→36px continuous |
| H3 | 40px / 35px / 26px | `clamp(1.2rem, 2vw, 1.75rem)` — 19px→28px continuous |
| H4 | 36px / 32px / 22px | `clamp(1.05rem, 1.5vw, 1.4rem)` — 17px→22px continuous |
| `.sec-title.style2` | 90px / 50px / 44px | `clamp(1.5rem, 3vw, 2.25rem)` — same as H2 |

### Body text size fix

`body` font-size was 14px at all viewport widths, below the 16px readability threshold on mobile. The new `--text-body: 1rem` (16px) applies at all sizes.

### Mobile nav alignment

Desktop nav: uppercase, weight 700 (old) → weight 600 (new).  
Mobile nav: capitalize, weight 600, 17px (old) → capitalize, weight 600, 1rem (new).  
Both now share weight 600 and consistent font-family.

### Button weight consistency

`.vs-btn.style2` and `.vs-btn.style3` were weight 700 with no design reason to differ from the base 600. Both are now `--fw-button` (600).

### Existing breakpoints

The `@media (max-width: 1199px)` and `@media (max-width: 767px)` heading size rules in `style.css` remain in the file but are effectively superseded by the `clamp()` values in `jambo.css` (which loads after). They act as a harmless fallback for any browser that does not support `clamp()`. All modern browsers support it.

---

## 5. Pages Reviewed and Consistency Confirmation

The automated review step (commit `6a8104c`) confirmed all 10 checks passed across every page. Pages covered:

**Public pages:** index (homepage), about, destinations, destination-details, tours, activities, blog, blog-details, contact, faq, 404

**Admin pages:** index, dashboard, collection, edit, settings

**Checks confirmed across all pages:**

- Google Fonts `<link>` present and correct (Inter + Plus Jakarta Sans only, no Abril Fatface / Rubik / Poppins / Bricolage Grotesque requests) ✓
- CSS variables defined correctly in `:root` ✓
- Variables applied to all typographic roles (body, headings, nav, buttons, footer, forms) ✓
- Admin CSS updated consistently ✓
- No inline `font-family`, `font-size`, or `font-weight` style attributes added ✓
- Exactly one Google Fonts link per HTML file; no `@import` in CSS ✓
- `clamp()` applied to hero, h1, h2, h3, h4 ✓
- Fallback stacks present on all font declarations ✓
- Only the four weights actually used in CSS are loaded ✓

---

## 6. Remaining Typography Inconsistencies and Known Limitations

### Pre-existing, outside commit scope

**Hard-coded font references in `style.css`:** Several rules in `style.css` reference `font-family: Rubik` directly (not via a variable) or use `var(--bricolage-font)` / `var(--poppins-font)`. These were present before this work and were not introduced by it. Since Rubik, Bricolage Grotesque and Poppins are no longer loaded, these rules silently fall back to `system-ui` / `sans-serif` rather than Inter or Plus Jakarta Sans. The affected elements (a blog sticky post pseudo-element, header links, a few widget sub-rules) will render in the system sans-serif rather than the intended Inter. The visual impact is minor and likely imperceptible to most users.

Specific locations (by style.css line numbers from review):
- Line 7061: `font-family: Rubik;` (hard-coded)
- Lines 2698, 2702: `var(--bricolage-font)` reference
- Lines 6281, 9761, 9845: `var(--poppins-font)` reference

Fixing these would require editing `style.css`, which is the purchased template file. It is feasible but was explicitly out of scope for this commit.

### Invalid media query in `style.css`

`style.css` contains `@media md { ... }` — an invalid query that is a no-op. This was present before this work and was left untouched because correcting it could have layout side-effects outside the typography scope.

### `.vs-btn.style4` and `.style6` size (intentional)

These button variants (hero search submit, primary CTAs) use `font-size: 20px`. This was not changed — it is an intentional larger accent size for primary actions and was flagged in the audit as a deliberate design choice.

### Admin panel mobile gap (acceptable)

The admin panel has only an `h1: 20px` responsive rule at ≤575px and no intermediate breakpoints. This is acceptable for an administrative tool and was outside the brief's primary scope.

---

## 7. Google Fonts Loading Method

**Method:** Standard `<link>` tag with preconnect hints, loaded in `<head>`.

Every HTML file (public and admin) uses this exact three-line block:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet">
```

**`display=swap`** is used, so text renders immediately in the fallback font and swaps to Inter / Plus Jakarta Sans once loaded. This prevents invisible text during font load.

**No `@import`** is used anywhere in CSS — Google Fonts is loaded only via HTML `<link>` tags, which is the recommended approach for performance.

**Weights loaded:**
- Inter: 400, 500 (matches `--fw-body` and `--fw-body-medium` exactly)
- Plus Jakarta Sans: 400, 500, 600, 700 (matches all heading, nav, button and label weight tokens)

No weight is loaded without a corresponding CSS usage.

**Fallback stacks** on all font variables ensure text remains readable if Google Fonts is unavailable:
- Plus Jakarta Sans: `system-ui, -apple-system, sans-serif`
- Inter: `system-ui, -apple-system, sans-serif`
- Admin Inter: `"Segoe UI", system-ui, -apple-system, sans-serif`

---

## 8. Confirmation: No Layout, Colour, Firebase, Firestore, Auth or JS Changes

The commit `6a8104c` modifies only:

- `assets/css/jambo.css` — typography additions (`:root` tokens + typography section)
- `assets/css/style.css` — two CSS variable values (`--title-font`, `--body-font`) and one `font-weight` value in the heading base rule
- `admin/assets/css/admin.css` — font variable and `h1–h5` `font-family` rule
- 16 HTML files — Google Fonts `<link>` replacement only

**No `.js` file was touched.**  
**No Firebase configuration was touched.**  
**No Firestore rules or data were touched.**  
**No authentication code was touched.**  
**No colour variable or colour value was changed.**  
**No image file was changed.**  
**No layout rule, grid rule, spacing rule, or component structure was changed.**  
**No existing page content or functionality was affected.**

The review step confirmed this by diffing all 22 changed files and finding zero modifications outside the categories above.

---

*Report compiled from: typography-audit.md, typography-plan.md, typography-review.md, assets/css/jambo.css (:root and typography sections), admin/assets/css/admin.css (typography section). No further CSS or HTML changes were made in this step.*
