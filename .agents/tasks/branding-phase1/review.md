# Branding Phase 1 Review — Jambo Trail Safaris
**Date:** 2026-12-04  
**Verdict:** CHANGES_REQUESTED

---

## Evidence Summary

All CSS and HTML files were read directly. No build steps were run. JS file timestamps (all at 12:05) confirm no JS was modified. CSS timestamps (jambo.css 1:27 PM, admin.css 1:05 PM, style.css 12:38 PM) and HTML timestamps (1:07 PM) confirm the modified files. The style.css modification timestamp is earlier than the HTML and jambo.css timestamps; inspection of its content shows no JTS-specific additions — the file appears to have been touched without substantive change.

---

## Requirement Coverage

| # | Requirement | Status |
|---|---|---|
| 1 | CSS variables for full colour palette, no hardcoded hex in component rules | ✅ PASS |
| 2 | Consistent primary button styles | ✅ PASS |
| 3 | Secondary / outline button styles | ✅ PASS |
| 4 | Navigation header branding | ✅ PASS |
| 5 | Footer branding | ✅ PASS |
| 6 | Consistent card styles | ✅ PASS |
| 7 | Section backgrounds | ✅ PASS |
| 8 | Accent colour on badges, tags, pricing, icons | ✅ PASS |
| 9 | Consistent hero overlay treatment | ❌ FAIL — two defects (see blockers) |
| 10 | Link colours | ✅ PASS |
| R10 | No JS files modified | ✅ PASS |
| R11 | Typography unchanged (Plus Jakarta Sans + Inter) | ✅ PASS |
| R12 | No images replaced or moved | ✅ PASS |
| R13 | WCAG AA contrast | ✅ PASS for body text, headings, buttons, footer; pre-existing orange label issue noted separately |
| R14 | Admin interface functional and professional | ✅ PASS |

---

## Blockers

### B1 — `.hero-layout1::before` does not render: missing `content` and `position` declarations

**File:** `assets/css/jambo.css`, lines 556–564

**Rule as written:**
```css
.hero-layout1::before,
.breadcumb-wrapper::before,
[data-overlay]::before {
  background: linear-gradient(
    160deg,
    rgba(var(--title-color-rgb), 0.72) 0%,
    rgba(var(--second-theme-color-rgb), 0.55) 100%
  );
}
```

A CSS pseudo-element only generates a rendered box when it has a `content` property. Without `content: ""`, the browser does not create the box and the `background` declaration has no effect. The template's `style.css` provides `content: ""` and `position: absolute` for `[data-overlay]:before` (line 2872) but there is no corresponding rule for `.hero-layout1::before` anywhere in the cascade. The homepage hero section (`<section class="z-index-common hero-layout1 overflow-clip">`, `index.html` line 363) therefore receives no gradient overlay.

**User-visible consequence:** The homepage hero shows the raw background photo with no brand-gradient overlay. This is the most prominent surface on the entire site — the overlay treatment the brand work was specifically intended to apply is not visible.

**Correction:** Add `content` and positioning to the rule:
```css
.hero-layout1::before,
.breadcumb-wrapper::before,
[data-overlay]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    160deg,
    rgba(var(--title-color-rgb), 0.72) 0%,
    rgba(var(--second-theme-color-rgb), 0.55) 100%
  );
}
```
`z-index: 1` matches what `style.css` uses for `[data-overlay]:before` (line 2876). The `.hero-layout1` element already has `position: relative` via the `z-index-common` class applied in the HTML.

---

### B2 — `.breadcumb-wrapper::before` targets a class that does not exist in any HTML file

**File:** `assets/css/jambo.css`, line 557

The selector `.breadcumb-wrapper::before` does not match any element. All 10 interior page breadcrumb sections use `class="vs-breadcrumb"` (confirmed across `about.html`, `tours.html`, `destinations.html`, `destination-details.html`, `activities.html`, `blog.html`, `blog-details.html`, `contact.html`, `faq.html`, `404.html`). The class `breadcumb-wrapper` does not appear in any HTML file, any JS file, or in `style.css`.

**User-visible consequence:** The brand gradient overlay is not applied to the full-bleed breadcrumb banner on any interior page. Interior page banners show the raw background photograph without any overlay treatment, inconsistent with the homepage hero.

**Correction:** Change the selector to `.vs-breadcrumb::before`:
```css
.hero-layout1::before,
.vs-breadcrumb::before,
[data-overlay]::before {
  /* ... same declarations as corrected in B1 */
}
```

Note that this fix only produces a visible overlay if B1 is also fixed (the `content`/`position` declarations apply to all three selectors in the shared rule).

---

## Non-blocking Observations

**Semantic alias variables `--color-error` and `--color-success`** are defined in `jambo.css :root` as `var(--error-color)` and `var(--success-color)`. Those base variables come from `style.css`, which is not loaded on admin pages. However, neither `--color-error` nor `--color-success` appears in any component rule in `jambo.css` or `admin.css` — they are defined but never referenced. No visual element is affected. Admin error styling correctly uses `var(--bg-color-13, #d80808)` with a fallback.

**`[data-overlay]::before` in the shared hero overlay rule** would conflict with `style.css`'s `[data-overlay=theme]:before`, `[data-overlay=title]:before`, etc. if any element used `data-overlay`. No current HTML element uses that attribute, so there is no active conflict. This is a latent concern for future work.

**`sec-subtitle` contrast** (orange `#f7921e` on white = 2.31:1) fails WCAG AA for 14px text. This is a pre-existing palette choice carried directly from `style.css` (line 2075), which already applied `color: var(--theme-color)` to `.sec-subtitle`. The branding work preserved the colour and reduced font size from 18px/700 to 14px/600. Neither size passes 4.5:1 for normal text. This is out of scope for a branding token consistency phase but is worth noting for a future accessibility pass.

**WCAG AA for critical elements** all pass: body text `#5a4b3c` on white = 8.38:1; headings `#2a1c0c` on white = 16.54:1; buttons `#b05c14` on white = 4.79:1; footer text `#d8d2c2` on forest green = 7.53:1.
