# Homepage Colour Consistency & Section Cleanup — Final Report

**Commit reviewed:** `8ac7d76`  
**Files modified in this work:** `index.html`, `assets/css/jambo.css`  
**Review verdict:** APPROVED (one fix applied — see §4)

---

## 1. Sections Removed / Merged

The original homepage had three separate blocks that described the same value proposition in different ways: a "Services" section (four photo-cards with icons), an "Awards" section (three credential medallions), and an "Advantages" row (render.js icon-text items). They were consecutive, which made the page feel repetitive.

All three were merged into a single `#why-choose` section with three rows inside the same container:

| Row | Content | Origin |
|-----|---------|--------|
| Row 1 | 4 service photo-cards (Support 24/7, Easy Booking, Game Drives, Local Guides) | Services section |
| Row 2 | 3 trust credential award boxes (Licensed Operator, Kenyan Driver-Guides, Clear Pricing) | Awards section |
| Row 3 | render.js advantages (data-jts="advantages") | Standalone advantages row |

The header carries a "Nairobi HQ / 24-7 Support" badge in the right column, repurposed from the Awards section's Google-review widget.

A standalone Testimonials section was omitted entirely because no verified testimonials exist in `data.js` or Firestore. The CSS classes (`jts-testimonial-card`) remain in `jambo.css` for future use when real reviews are available.

---

## 2. Final Section Order with Background Colours

| # | Section | ID / class | Background |
|---|---------|------------|-----------|
| — | Navbar top-bar | `.jts-top-bar` | `#1E4D2B` (forest green) |
| — | Navbar main row | `#navbars` / `.header-bottom` | `#ffffff` |
| A | Hero (Swiper carousel + quick search) | `hero-layout1` | Full-bleed photography |
| B | Destinations | `#destinations` | `#FAF6EE` (ivory) |
| C | Safari Packages | `#packages` / `.section-bg-alt` | `#F0E9D6` (cream) |
| D | Safari Experiences / Activities | `#activities` | `#FAF6EE` (ivory) |
| E | Gallery header strip | `.jts-gallery-header` | `#FAF6EE` (ivory) |
| F | Photo gallery mosaic | `#gallery` | No background (images fill) |
| G | Booking CTA | `#cta` | `#1E4D2B` (forest green) |
| H | Why Choose Jambo Trail (merged) | `#why-choose` | `#1E4D2B` (forest green) |
| I | Travel Journal / Blog | `.blog-style1` / `.section-bg-alt` | `#F0E9D6` (cream) |
| — | Footer CTA band | `.footer-cta` / `.bg-third-theme-color` | `#1E4D2B` (forest green) |
| — | Footer body | `.vs-footer-style1` | Dark photographic background |
| — | Footer bottom bar | `.footer-bottom` | `#1E4D2B` (forest green) |

The CTA and Why Choose sections are consecutive dark sections by design — the booking flow (CTA) leads directly into trust/credential proof (Why Choose), which works as a single persuasion beat. Neither is a palette violation.

---

## 3. Colour Violations Fixed

### 3.1 Applied in this review pass

| Location | Before | After |
|----------|--------|-------|
| `assets/css/jambo.css` line 336 — `.vs-btn.style6` and `.vs-btn.style7` | `background-color: var(--color-primary)` → rendered `#1E4D2B` (forest green) | `background-color: var(--color-accent)` → renders `#b05c14` |
| Affected element | Footer CTA "plan my safari" button — appeared forest green, inconsistent with all other site buttons | Now amber-brown `#b05c14`, matching the full button system |

### 3.2 Fixed in the main commit (8ac7d76)

The commit preceding this review addressed a larger set of violations. Key changes included:

- **Section backgrounds:** Body sections were using a mix of `#fbefdf` (old cream), raw `#f0b53c` (yellow), `#2e3f20` (old forest green tint), and default white. The Phase 5 CSS block (`section#destinations`, `section#packages`, `section#activities`, `section#cta`, `section#why-choose`, `section.blog-style1`) locked each section to its approved palette colour via `!important`, overriding all prior utility classes.

- **Section text colours:** `--color-text-heading`, `--color-text-body`, `--color-text-muted` all remapped to `#2a1c0c`, `#5a4b3c`, `#5a4b3c` in the Phase 5 `:root` override block, replacing the Phase 2 values (`#1A2410`, `#3E4A32`, `#58634E`) that were outside the approved set.

- **Old forest green (`#2e3f20`) evicted:** `--second-theme-color` and `--third-theme-color` were pointing to `#3a2712` and `#2e3f20`. Phase 5 remapped both to `#1E4D2B`.

---

## 4. CSS Tokens Corrected

The `:root` override block at the end of `jambo.css` (Phase 5) corrects tokens that the Phase 1 and Phase 2 `:root` blocks declared with values outside the approved palette:

```css
:root {
  --second-theme-color:   #1E4D2B;   /* was #3a2712 */
  --third-theme-color:    #1E4D2B;   /* was #2e3f20 */
  --color-bg-dark:        #1E4D2B;   /* was #1A2E1E */
  --bg-color-11:          #F0E9D6;   /* was #fbefdf  */
  --color-cream:          #F0E9D6;   /* was #fbefdf  */
  --color-text-heading:   #2a1c0c;   /* was #1A2410  */
  --color-text-body:      #5a4b3c;   /* was #3E4A32  */
  --color-text-muted:     #5a4b3c;   /* was #58634E  */
  --bg-color-2:           #1E4D2B;   /* was #3a2712  */
  --bg-color-3:           #1E4D2B;   /* was #2e3f20  */
}
```

The original `:root` declarations (Phase 1, lines 37–72) still exist in the file; they are dominated by the later override block. This is intentional — the template's variables are left in place so template components that have not been touched continue to compile; only the rendered output values change.

**Fix applied in this review:** `.vs-btn.style6, .vs-btn.style7` changed from `var(--color-primary)` to `var(--color-accent)` so the footer CTA button joins the approved `#b05c14` button system.

---

## 5. Files Modified

| File | Scope |
|------|-------|
| `index.html` | Sections removed/merged (Services standalone + Awards standalone → single `#why-choose`); gallery heading strip added; Testimonials section omitted; section order established |
| `assets/css/jambo.css` | Phase 5 appended: section background rules, token override `:root` block, gallery header styles, button/dark-section text colour rules; this review: `.vs-btn.style6` colour corrected |

Files not touched: `admin/`, Firebase config, `render.js`, `data.js`, `style.css`, all other pages.

---

## 6. Remaining Minor Issues

None of the following are visual blockers but are worth noting for a future cleanup pass:

1. **Stale token declarations in Phase 1 `:root`** — `--second-theme-color: #3a2712`, `--third-theme-color: #2e3f20`, `--bg-color-2: #3a2712`, `--bg-color-3: #2e3f20` still appear in the original `:root` block (lines ~37–53). They are overridden by Phase 5. A future consolidation pass could remove them.

2. **`--color-bg-dark: #1A2E1E`** (Phase 2 `:root`, line ~181) — overridden to `#1E4D2B` by Phase 5. Same cleanup opportunity.

3. **Consecutive dark sections** — `#cta` and `#why-choose` both render `#1E4D2B`. The alternating rhythm is ivory → cream → ivory → ivory → dark → dark → cream. If a future iteration wants a stricter light/dark/light pattern, the why-choose section could be switched to `#FAF6EE` with dark text; the content works equally well on a light background.

4. **`#gallery` has no background colour set** — the mosaic images fill the space wall-to-wall, so no background is visible in practice. If a gap ever appears (e.g. broken image), the page background (`#FAF6EE`) shows through, which is consistent.
