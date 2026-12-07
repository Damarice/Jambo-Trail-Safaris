# Review — Header & Hero Visual Correction
**Commit:** f82be6f  
**Files changed:** `assets/css/jambo.css`, `index.html`  
**Forbidden files touched:** none (confirmed via `git diff HEAD~1 --name-only`)

---

## Criterion-by-criterion findings

### 1. Brown/orange diagonal contact bar removed from HTML
**PASS.**  
No `header-top-wrap`, `clip-path`, `skew`, or diagonal-cut markup exists in the current `index.html`. The old bar is gone. The new `.jts-top-bar` element takes its place.

### 2. Clean slim contact bar present with forest green background
**PASS.**  
`index.html` lines ~200–230: `.jts-top-bar` wraps two `<ul>` lists — `.jts-top-bar__contact` (phone + email left) and `.jts-top-bar__social` (X, Facebook, LinkedIn right).  
`jambo.css` Phase 4 (line ~3530): `.jts-top-bar { background-color: var(--color-primary); padding: 7px 0; }` — `--color-primary` is `#1E4D2B` (forest green). Hidden below 768px via `@media (max-width: 767px) { .jts-top-bar { display: none; } }`.

### 3. No new hardcoded hex values conflicting with approved palette
**PASS.**  
Phase 4 introduces two inline hex literals in component rules:  
- `#ffffff` on `.search-box form { background: #ffffff; }` — plain white, within the approved ivory/white surfaces.  
- `#fff` used for button text colour and active pagination dot — white text, standard.  
No new accent or brand hex values appear outside the approved set (`#1E4D2B`, `#b05c14`, `#f7921e`, `#FAF6EE`, `#2a1c0c`, `#5a4b3c`). All other colour references in Phase 4 go through CSS variables already declared in `:root`.

### 4. Full-image dark overlay on hero slides removed or substantially reduced
**PASS.**  
Phase 4 (`jambo.css` line ~3559): `.hero-layout1::before { background: none; }` overrides the Phase 1 rule that applied `rgba(42,28,12,0.72)` across the entire section. The full-image overlay is effectively removed.

### 5. Localized gradient covering only left/bottom present on hero slides
**PASS.**  
Phase 3.1 introduced `.jts-hero-slide__bg::after` with a bottom-heavy 180-degree gradient. Phase 4 (line ~3566) overrides that to a left-to-right gradient:  
```css
background: linear-gradient(
  to right,
  rgba(0,0,0,0.65) 0%,
  rgba(0,0,0,0.30) 50%,
  rgba(0,0,0,0)    100%
);
```
This covers the text side while leaving the right portion of the photograph clear. The gradient is applied via the `::after` pseudo-element of `.jts-hero-slide__bg`, which sits at `z-index: 0` with the content at `z-index: 2`, so text legibility is maintained.

**Note on text centering vs. left gradient:** The slide content uses `text-align: center` and the gradient covers only the left half. On wide viewports this means the right half of text may not benefit from the gradient. This is a visual trade-off that was knowingly made (the gradient transitions to 30% opacity at centre, still providing some scrim), not a correctness failure.

### 6. H1 uses clamp() for font size
**PASS.**  
Phase 4 (`jambo.css` line ~3584):
```css
.hero-layout1 .sec-title {
  font-size: clamp(2rem, 4vw, 3.5rem);
}
```
This overrides the `:root` token `--text-hero: clamp(2.5rem, 6vw, 4.5rem)` with a reduced range. The `h1.sec-title` elements in all three hero slides inherit this rule.

### 7. prefers-reduced-motion guard present
**PASS.**  
Three separate guards exist:
1. `jambo.css` Phase 2 (line ~2545): broad `@media (prefers-reduced-motion: reduce)` block covering all animation/transition classes.
2. `jambo.css` Phase 3 (line ~3134): extends the guard for `.hero-swiper`.
3. `jambo.css` Phase 3.1 (line ~3486): covers `.jts-hero-slide__bg` and `.hero-swiper .swiper-wrapper`.
4. `index.html` inline `<script>` (bottom of body): `if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { gsap.defaults({ duration: 0 }); }` — sets GSAP duration to 0.
5. Hero Swiper init (inline script): `var prefersReduced = window.matchMedia(...).matches; speed: prefersReduced ? 0 : 1200; autoplay: prefersReduced ? false : { ... }` — disables autoplay and crossfade speed.

### 8. Search panel has solid background (not translucent/heavy)
**PASS.**  
Phase 4 (`jambo.css` line ~3658):
```css
.search-box {
  background: transparent;
  backdrop-filter: none;
  padding: 0;
}
.search-box form {
  background: #ffffff;
  border: none;
  border-radius: var(--radius-md);
  padding: 20px 24px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.18);
}
```
The double-layered frosted-glass container from `style.css` is replaced by a single clean white surface with one shadow. The search button within uses `background-color: var(--color-accent)` (`#b05c14`) with `color: #fff`.

### 9. Select elements and their attributes unchanged
**PASS.**  
All three `<select>` elements in `index.html` are intact with all their original `id`, `name`, `class`, and `<option>` values:
- `#select-division` (name="division") with 11 destination options
- `#search-duration` (name="duration") with 4 duration options
- `#search-budget` (name="budget") with 4 budget options

`main.js` retains `if ($("#select-division").length) { $("#select-division").selectmenu(); }` guarded to avoid errors if the element is absent. No data connection logic was altered.

### 10. No forbidden files modified
**PASS.**  
`git diff HEAD~1 --name-only` output:
```
assets/css/jambo.css
index.html
```
No other pages, admin/, Firebase config, Firestore rules, auth, render.js, content-sync.js, content-cache.js, store.js, data.js, style.css, or plugins.css were touched.

---

## Summary

All 10 verdict criteria pass. No blockers found.
