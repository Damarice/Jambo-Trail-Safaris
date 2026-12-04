# Typography Implementation Plan — Jambo Trail Safaris

**Based on:** typography-audit.md  
**Font pairing confirmed:** Plus Jakarta Sans (headings) + Inter (body)  
**Pairing rationale:** The audit concludes this pairing is superior for the brief. Rubik's soft rounded corners read as casual; Inter is sharper and more legible at small sizes. Abril Fatface's single-weight display character creates flat heading hierarchy; Plus Jakarta Sans at 600/700 creates genuine visual weight variation. The swap also cuts the Google Fonts payload from four families (Abril Fatface + Bricolage Grotesque + Poppins + Rubik) to two.

---

## Overview of files touched

| File | What changes |
|---|---|
| `assets/css/jambo.css` | Add typography CSS variables to `:root`; add heading, body, nav, button, footer, form, responsive overrides |
| `assets/css/style.css` | Update `--title-font`, `--body-font` variables in `:root`; update `--body-font` fallback stack; add `font-weight` to heading rules |
| `assets/css/admin.css` | Update `--admin-font` variable in `:root` |
| `index.html` | Replace Google Fonts `<link>` tag |
| `about.html` | Replace Google Fonts `<link>` tag |
| `destinations.html` | Replace Google Fonts `<link>` tag |
| `destination-details.html` | Replace Google Fonts `<link>` tag |
| `tours.html` | Replace Google Fonts `<link>` tag |
| `activities.html` | Replace Google Fonts `<link>` tag |
| `blog.html` | Replace Google Fonts `<link>` tag |
| `blog-details.html` | Replace Google Fonts `<link>` tag |
| `contact.html` | Replace Google Fonts `<link>` tag |
| `faq.html` | Replace Google Fonts `<link>` tag |
| `404.html` | Replace Google Fonts `<link>` tag |
| `admin/index.html` | Replace Google Fonts `<link>` tag |
| `admin/dashboard.html` | Replace Google Fonts `<link>` tag |
| `admin/collection.html` | Replace Google Fonts `<link>` tag |
| `admin/edit.html` | Replace Google Fonts `<link>` tag |
| `admin/settings.html` | Replace Google Fonts `<link>` tag |

**Files not touched:** Firebase config, authentication JS, Firestore rules, all layout/grid CSS, all colour tokens, all image rules, all component layout rules.

---

## Implementation Plan

- [ ] 1. **Replace the Google Fonts `<link>` in every public HTML file**

      The current tag loads four families including every Poppins weight variant — an extreme payload. Replace it with a two-family load.

      **Files:** `index.html`, `about.html`, `destinations.html`, `destination-details.html`, `tours.html`, `activities.html`, `blog.html`, `blog-details.html`, `contact.html`, `faq.html`, `404.html`

      In every file, locate the existing three-line Google Fonts block:
      ```html
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
      <link
        href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Rubik:ital,wght@0,300..900;1,300..900&display=swap"
        rel="stylesheet">
      ```

      Replace it with exactly:
      ```html
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet">
      ```

      The `preconnect` tags are already present on every page and do not change.

      **Verify:** Open `index.html` in a browser and check the Network tab (Fonts) — only `Inter` and `Plus+Jakarta+Sans` requests should appear; no requests for Abril Fatface, Rubik, Bricolage Grotesque, or Poppins.

---

- [ ] 2. **Replace the Google Fonts `<link>` in every admin HTML file**

      The admin currently loads only Rubik at four weights. Replace Rubik with Inter at the same subset. Admin headings remain Plus Jakarta Sans because `jambo.css` and `admin.css` do not load `style.css`, so the admin's heading rules (defined explicitly in `admin.css`) already override the cascade — they just need the new font available.

      **Files:** `admin/index.html`, `admin/dashboard.html`, `admin/collection.html`, `admin/edit.html`, `admin/settings.html`

      In every admin file, locate:
      ```html
      <link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700&display=swap" rel="stylesheet">
      ```

      Replace with:
      ```html
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        rel="stylesheet">
      ```

      Keep the existing `preconnect` tags already in each admin file unchanged.

      **Verify:** Open `admin/dashboard.html` in a browser. Network tab should show Inter and Plus Jakarta Sans requests only.

---

- [ ] 3. **Update CSS variable declarations in `style.css` `:root`**

      `style.css` defines the variables that the template reads. Three changes are needed here:

      **a. Replace font family variables:**

      Locate in `style.css` `:root`:
      ```css
        --title-font: "Abril Fatface", serif;
        --body-font:  "Rubik", serif;
        --bricolage-font: "Bricolage Grotesque", serif;
        --poppins-font:   "Poppins", serif;
      ```

      Replace with:
      ```css
        --title-font: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
        --body-font:  "Inter", system-ui, -apple-system, sans-serif;
        --bricolage-font: "Bricolage Grotesque", serif;
        --poppins-font:   "Poppins", serif;
      ```

      Keep `--bricolage-font` and `--poppins-font` declared (the utility classes `.ff-bricolage` and `.ff-poppins` reference them; removing the variables would not break anything, but keeping them avoids a potential console variable-not-found in future audits). The fonts themselves are no longer loaded, so they will fall back silently — which is acceptable since neither class is applied to any element.

      **b. Update heading font-weight:**

      Locate in `style.css`:
      ```css
      .h1,
      h1,
      .h2,
      h2,
      .h3,
      h3,
      .h4,
      h4,
      .h5,
      h5,
      .h6,
      h6 {
        font-family: var(--title-font);
        color: var(--title-color);
        text-transform: none;
        font-weight: 400;
        line-height: 1.5;
        margin: 0 0 0 0;
      }
      ```

      Change only `font-weight: 400` to `font-weight: 600`. This sets the base heading weight for Plus Jakarta Sans. Individual heading levels will override with 700 where needed (in jambo.css, item 4 below).

      **Files:** `assets/css/style.css`

      **Verify:** After saving, open the browser and inspect any heading on the homepage — it should render in Plus Jakarta Sans at weight 600, not in Abril Fatface.

---

- [ ] 4. **Add the typography token block and all heading/body overrides to `jambo.css`**

      `jambo.css` loads after `style.css` and is the correct file for all Jambo-specific overrides. Add a new section at the **top of the file**, immediately after the opening comment block and before the `Brand palette` comment, containing:

      **a. Typography CSS variables (add to the existing `:root` block already in `jambo.css`)**

      The `:root` block in `jambo.css` currently contains only colour and border tokens. Add the following typography tokens at the end of that `:root` block, before its closing `}`:

      ```css
        /* ---- Typography tokens ---- */
        --font-heading:        "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
        --font-body:           "Inter", system-ui, -apple-system, sans-serif;

        --fw-heading-normal:   600;
        --fw-heading-bold:     700;
        --fw-body:             400;
        --fw-body-medium:      500;
        --fw-nav:              600;
        --fw-button:           600;

        --text-hero:   clamp(2.5rem, 6vw, 4.5rem);
        --text-h1:     clamp(2rem, 4.5vw, 3.5rem);
        --text-h2:     clamp(1.5rem, 3vw, 2.25rem);
        --text-h3:     clamp(1.2rem, 2vw, 1.75rem);
        --text-h4:     clamp(1.05rem, 1.5vw, 1.4rem);
        --text-h5:     1.15rem;
        --text-h6:     1rem;
        --text-body:   1rem;
        --text-small:  0.875rem;
        --text-nav:    0.9375rem;
        --text-btn:    0.9375rem;
        --text-footer: 0.9375rem;

        --lh-heading:  1.2;
        --lh-body:     1.65;

        --ls-heading:  -0.01em;
        --ls-nav:      0.02em;
      ```

      **Notes on scale values:**
      - `--text-hero`: `clamp(2.5rem, 6vw, 4.5rem)` = 40px min → ~96px at 1600px viewport → 72px max. At 375px: 40px. At 1300px: ~78px, capped at 72px. This replaces the 90px fixed desktop / 40px mobile step with a smooth curve.
      - `--text-h1`: `clamp(2rem, 4.5vw, 3.5rem)` = 32px min → 56px max. Covers breadcrumb-page H1 titles.
      - `--text-h2`: `clamp(1.5rem, 3vw, 2.25rem)` = 24px min → 36px max. Replaces 45px desktop / 30px mobile.
      - `--text-h3`: `clamp(1.2rem, 2vw, 1.75rem)` = 19.2px min → 28px max.
      - `--text-h4`: `clamp(1.05rem, 1.5vw, 1.4rem)` = 16.8px min → 22.4px max. Replaces 36px → 22px.
      - `--text-h5` and `--text-h6` are fixed rem values; they are small enough that fluid scaling is not needed.
      - `--text-body: 1rem` sets body text at 16px (browser default). This fixes the audit issue §3.10 (body was 14px on mobile — below the 16px readability threshold).
      - All `rem` values are relative to the browser root (16px by default), so they scale with user font-size preferences.

      **b. Override `body` font-size and family**

      After the `:root` block, add:

      ```css
      /* ---- Body typography override ---- */
      body {
        font-family: var(--font-body);
        font-size: var(--text-body);
        font-weight: var(--fw-body);
        line-height: var(--lh-body);
        -webkit-font-smoothing: antialiased;
      }
      ```

      This overrides `style.css`'s `body { font-family: var(--body-font); font-size: 14px; font-weight: 500; }`. The `font-family` override uses `--font-body` (Inter) rather than `--body-font`, but both point to the same value since `style.css` `:root` was updated in item 3. Using `--font-body` here makes the override legible without depending on `style.css` load order.

      **c. Override heading levels**

      ```css
      /* ---- Heading overrides ---- */
      h1, .h1 {
        font-size: var(--text-h1);
        font-weight: var(--fw-heading-bold);
        line-height: var(--lh-heading);
        letter-spacing: var(--ls-heading);
      }

      h2, .h2 {
        font-size: var(--text-h2);
        font-weight: var(--fw-heading-bold);
        line-height: var(--lh-heading);
        letter-spacing: var(--ls-heading);
      }

      h3, .h3 {
        font-size: var(--text-h3);
        font-weight: var(--fw-heading-normal);
        line-height: var(--lh-heading);
        letter-spacing: var(--ls-heading);
      }

      h4, .h4 {
        font-size: var(--text-h4);
        font-weight: var(--fw-heading-normal);
        line-height: var(--lh-heading);
      }

      h5, .h5 {
        font-size: var(--text-h5);
        font-weight: var(--fw-heading-normal);
        line-height: 1.3;
      }

      h6, .h6 {
        font-size: var(--text-h6);
        font-weight: var(--fw-heading-normal);
        line-height: 1.3;
      }
      ```

      These override the fixed-px values set in `style.css`. Because `jambo.css` loads after `style.css`, these rules win. The clamp-based values make the separate `@media (max-width: 1199px)` and `@media (max-width: 767px)` heading breakpoints in `style.css` effectively inactive (the clamp produces appropriate values across the full range), but they remain in `style.css` as a harmless fallback for browsers that do not support `clamp()` (all modern browsers support it; this is a non-issue).

      **d. Hero heading special rule**

      The homepage hero `.sec-title` on the hero is applied to an H1-equivalent element. Add:

      ```css
      /* ---- Hero heading ---- */
      .hero-layout1 .sec-title {
        font-size: var(--text-hero);
        font-weight: var(--fw-heading-bold);
        line-height: 1.1;
        letter-spacing: -0.02em;
      }
      ```

      This gives the hero heading the larger scale (`--text-hero`, max 72px) while page-level H1 elements on breadcrumb pages use `--text-h1` (max 56px).

      **e. `.sec-title.style2` collapse fix**

      The audit identified `.sec-title.style2` at 90px desktop — same scale as H1 — applied to H2 elements. Override:

      ```css
      .sec-title.style2 {
        font-size: var(--text-h2);
        font-weight: var(--fw-heading-bold);
      }
      ```

      This removes the fixed 90px value and brings `.sec-title.style2` back into the H2 range.

      **f. `.sec-subtitle` override**

      ```css
      .sec-subtitle {
        font-family: var(--font-heading);
        font-size: var(--text-small);
        font-weight: var(--fw-nav);
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      ```

      **g. Navigation typography**

      ```css
      /* ---- Navigation typography ---- */
      .main-menu a {
        font-family: var(--font-heading);
        font-size: var(--text-nav);
        font-weight: var(--fw-nav);
        letter-spacing: var(--ls-nav);
        text-transform: uppercase;
      }

      .vs-mobile-menu ul li a {
        font-family: var(--font-heading);
        font-size: 1rem;
        font-weight: var(--fw-nav);
        text-transform: capitalize;
        letter-spacing: 0.01em;
      }
      ```

      The desktop nav already used uppercase — that is preserved. The mobile menu font-size increases from 17px fixed to `1rem` (16px), and weight aligns with desktop at 600. This resolves audit issue §3.9 (mobile weight/casing mismatch).

      **h. Button typography**

      ```css
      /* ---- Button typography ---- */
      .vs-btn {
        font-family: var(--font-heading);
        font-size: var(--text-btn);
        font-weight: var(--fw-button);
        letter-spacing: 0.03em;
      }

      .vs-btn.style2,
      .vs-btn.style3 {
        font-weight: var(--fw-button);
      }
      ```

      `style.css` sets `.vs-btn.style2`/`.style3` at `font-weight: 700`. This override pulls them back to `600` (via `--fw-button`), resolving audit issue §3.6. The `style4`/`style6` font-size of 20px is intentional design and is left untouched — these are primary CTAs and the larger size is a deliberate accent.

      **i. Package price overrides (keep existing, supplement family)**

      The existing jambo.css price rules (`.new-price`, `.price h6`) already have `font-size` set. No change to those rules. The font-family cascade from `body` and heading levels handles them automatically.

      **j. Footer typography**

      The audit found no explicit footer typography block. Add:

      ```css
      /* ---- Footer typography ---- */
      .vs-footer,
      .footer-widget,
      .footer-widget p,
      .copyright-wrap {
        font-family: var(--font-body);
        font-size: var(--text-footer);
        font-weight: var(--fw-body);
        line-height: var(--lh-body);
      }

      .footer-widget .widget_title,
      .vs-footer .widget_title {
        font-family: var(--font-heading);
        font-size: var(--text-h6);
        font-weight: var(--fw-heading-normal);
        letter-spacing: var(--ls-heading);
      }
      ```

      **k. Form typography**

      The audit found form elements correctly inherit from body in `style.css`. Add an explicit override to ensure Inter is used (not any template fallback):

      ```css
      /* ---- Form typography ---- */
      .form-control,
      .form-select,
      input[type="text"],
      input[type="email"],
      input[type="tel"],
      input[type="search"],
      select,
      textarea {
        font-family: var(--font-body);
        font-size: 1rem;
        font-weight: var(--fw-body);
      }

      label,
      .form-label {
        font-family: var(--font-heading);
        font-size: 0.9375rem;
        font-weight: var(--fw-body-medium);
      }
      ```

      **l. Jambo-specific component text (`jts-service-title`, `jts-advantage`)**

      These are components defined in jambo.css. Update their font properties to use the new tokens. Locate the existing rules and supplement (do not replace) with:

      ```css
      .jts-service-title {
        font-family: var(--font-heading);
        font-weight: var(--fw-heading-normal);
      }

      .jts-service-text {
        font-family: var(--font-body);
      }

      .jts-advantage {
        font-family: var(--font-heading);
        font-size: 0.9375rem;
      }
      ```

      **Files:** `assets/css/jambo.css`

      **Verify:** Load `index.html` in a browser. Confirm:
      - Body text renders in Inter.
      - All headings render in Plus Jakarta Sans.
      - Hero heading is visibly larger than section H2 headings.
      - Navigation links render in Plus Jakarta Sans at weight 600.
      - Buttons render in Plus Jakarta Sans.
      - Open DevTools → Computed panel on any `h2` and confirm `font-family` resolves to `"Plus Jakarta Sans"`.

---

- [ ] 5. **Update `--admin-font` in `admin.css`**

      The admin currently uses `--admin-font: "Rubik", ...`. Rubik is replaced by Inter.

      Locate in `admin/assets/css/admin.css` `:root`:
      ```css
        --admin-font: "Rubik", "Segoe UI", system-ui, -apple-system, sans-serif;
      ```

      Replace with:
      ```css
        --admin-font: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
      ```

      Also add a heading font variable for admin:
      ```css
        --admin-heading-font: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      ```

      Then locate the admin heading rule:
      ```css
      h1, h2, h3, h4, h5 {
        margin: 0 0 4px;
        color: var(--title-color);
        font-weight: 600;
        line-height: 1.25;
      }
      ```

      Add `font-family: var(--admin-heading-font);` to that block so it becomes:
      ```css
      h1, h2, h3, h4, h5 {
        margin: 0 0 4px;
        font-family: var(--admin-heading-font);
        color: var(--title-color);
        font-weight: 600;
        line-height: 1.25;
      }
      ```

      This resolves the audit's fragility concern (§3.2) — the admin headings now explicitly declare their font-family rather than relying on `style.css` being absent.

      **Files:** `admin/assets/css/admin.css`

      **Verify:** Open `admin/dashboard.html` in a browser. Admin headings ("Bookings", "Safari Packages", etc.) should render in Plus Jakarta Sans at weight 600. Body text and form inputs should render in Inter.

---

## Digest

### `assets/css/jambo.css`
- **Block to change:** `:root` — add typography token variables at the end of the existing `:root` block (after `--vs-border-color: #e4d9c8;`, before `}`).
- **New sections to add after `:root`:** `body` override; `h1–h6` overrides; `.hero-layout1 .sec-title`; `.sec-title.style2`; `.sec-subtitle`; `.main-menu a`; `.vs-mobile-menu ul li a`; `.vs-btn` / `.vs-btn.style2` / `.vs-btn.style3`; footer block; form block; `.jts-service-title` / `.jts-service-text` / `.jts-advantage` supplements.
- **Existing rules to supplement (not replace):** `.jts-service-title` (add `font-family`, `font-weight`); `.jts-advantage` (add `font-family`, `font-size`).
- **Existing price rules** (`.new-price`, `.price h6`): leave untouched.
- **Tests that cover it:** Visual browser inspection. No automated test suite exists for this project.
- **Build command:** None required — static HTML/CSS site, open in browser directly.
- **What was verified during planning:** Read full jambo.css; confirmed `:root` block ends at `--vs-border-color: #e4d9c8;` and that no typography tokens currently exist in it. Confirmed `.jts-service-title`, `.jts-service-text`, `.jts-advantage` rules exist in the file and have `font-size` or `font-weight` but no `font-family` declarations.

### `assets/css/style.css`
- **Block to change:** `:root` lines `--title-font` and `--body-font` (around line 76–79 of the file).
- **Block to change:** Heading base rule `font-weight: 400` → `font-weight: 600` (in the combined `h1–h6` rule block, approximately line 283–295).
- **Do not change:** Any other rule in `style.css`. The fixed-px heading breakpoints become inactive once clamp values override them from jambo.css, but they remain in the file untouched.
- **Tests that cover it:** Visual browser inspection.
- **What was verified during planning:** Read style.css `:root` (lines 1–200) and heading sections (lines 200–430). Confirmed `--title-font: "Abril Fatface", serif` and `--body-font: "Rubik", serif` are both in the `:root`. Confirmed `font-weight: 400` appears in the shared `h1–h6` rule block.

### `admin/assets/css/admin.css`
- **Block to change:** `:root` — `--admin-font` value; add `--admin-heading-font`.
- **Block to change:** `h1, h2, h3, h4, h5` rule — add `font-family: var(--admin-heading-font)`.
- **Do not change:** Any layout, spacing, colour, or component rule.
- **Tests that cover it:** Visual browser inspection of `admin/dashboard.html`.
- **What was verified during planning:** Read full admin.css. Confirmed `--admin-font` is defined in `:root` and that the `h1, h2, h3, h4, h5` block does not currently contain a `font-family` declaration.

### Public HTML files (11 files)
- **Block to change:** The three-line Google Fonts block in `<head>`. All 11 public pages share the identical block per the audit.
- **What was verified during planning:** Read `<head>` of `index.html` and confirmed the exact multi-family `<link>` tag. Audit confirmed all 11 pages are identical in `<head>` structure.

### Admin HTML files (5 files)
- **Block to change:** Single-line Google Fonts `<link>` in `<head>`. All 5 admin pages share the identical Rubik-only load per the audit.
- **What was verified during planning:** Read `admin/index.html` in full; confirmed `family=Rubik:wght@400;500;600;700` tag. Audit confirmed all 5 admin pages identical.
- **Existing CSS load order in admin files:** `../assets/css/jambo.css` → `assets/css/admin.css`. Order does not change.

---

## What is not in this plan

- Colour, layout, component structure, images: out of scope per the original brief.
- Firebase, authentication, Firestore: not touched.
- The `@media md` breakpoint in `style.css` (line ~380): uses an invalid media query string `@media md` (not `@media (max-width: Xpx)`). It is currently a no-op and was present before this work. Leave it untouched — fixing it is out of scope and could have layout side-effects.
- `.ff-bricolage` / `.ff-poppins` utility classes: left in `style.css` with their variable references. The fonts will not load, so they produce a system-font fallback if ever applied — a silent, harmless result.
