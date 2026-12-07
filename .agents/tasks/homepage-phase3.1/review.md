# Phase 3.1 Review Report

## Evidence Summary

All five source files were read in full: `index.html`, `assets/css/jambo.css`, `assets/js/main.js`, `investigation.md`, `plan.md`. Spot checks were run on render.js (read-only) to establish the CTA label emitted by the `package-slide` template.

---

## Criterion Verdicts

| # | Criterion | Result |
|---|-----------|--------|
| 1 | Hero slides — 3 distinct per-slide headlines + copy | PASS |
| 2 | Hero nav arrows (prev/next) | PASS |
| 3 | autoplay.pauseOnMouseEnter present | PASS |
| 4 | prefers-reduced-motion JS guard | PASS |
| 5 | Only approved non-watermarked images used | PASS |
| 6 | Unsupported star rating removed | PASS |
| 7 | Package cards — both "View Details" and "Enquire" CTAs | **FAIL** |
| 8 | Sticky nav uses dark logo (logo.png) | PASS |
| 9 | No hardcoded hex in inline styles or component CSS | PASS |
| 10 | Approved CSS tokens used | PASS |
| 11 | jts-/jt- component class prefixes consistent | PASS |
| 12 | lazy loading on below-fold images | PASS |
| 13 | Footer social links marked as pending | PASS |
| 14 | Firebase integration preserved | PASS |
| 15 | admin/ directory not modified | PASS |
| 16 | No new JS libraries added | PASS |
| 17 | All page links functional | PASS |
| 18 | WhatsApp link wired to wa.me/254711163396 | PASS |
| 19 | No horizontal overflow (CSS) | PASS |
| 20 | prefers-reduced-motion respected in CSS and JS | PASS |

---

## Blocker

### Criterion 7 — Package cards missing "View Details" CTA

**File:** `assets/js/main.js`, `injectPackageEnquireCta` function (line ~1212)

**Evidence:**

`render.js` line 164 emits the homepage package card CTA as:
```html
<a href="..." class="vs-btn style7 w-100">Enquire Now</a>
```

The `injectPackageEnquireCta()` function adds an `<a class="vs-btn vs-btn--outline jts-pkg-enquire">Enquire</a>` button after the existing CTA, but does **not** rename the existing button. The plan specified this rename step:

```js
if (existingCta.textContent.trim().toLowerCase() === 'enquire now') {
  existingCta.innerHTML = '<span>View Details</span>';
}
```

This code is absent from the implemented function. After injection, a package card shows:
1. Original button: **"Enquire Now"** → `destination-details.html?package=...`
2. Injected button: **"Enquire"** → `contact.html?package=...`

The user sees two enquiry-type buttons. No "View Details" link is accessible. The criterion requires both a "View Details" and an "Enquire" CTA.

**Fix:** In `assets/js/main.js`, inside `injectPackageEnquireCta()` → `inject()`, immediately after `var existingCta = box.querySelector('.vs-btn');` and before the href extraction, add:

```js
if (existingCta && /enquire/i.test(existingCta.textContent.trim())) {
  existingCta.innerHTML = '<span>View Details</span>';
}
```

---

## Notes (non-blocking)

- `#fff` appears in Phase 3.1 CSS rules (e.g. `.jts-hero-prev { color: #fff; }`, `.jts-trust-pill { color: #fff; }`). This continues the pattern established throughout Phase 2 and is pre-existing project style, not a new deviation introduced by Phase 3.1.
- The `store.js` file is not referenced in `index.html` (it is not expected to be — `content-cache.js` and `render.js` are the Firebase-adjacent files and are both present and unmodified).
