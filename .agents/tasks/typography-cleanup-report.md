# Typography Cleanup Report
**Commit:** `a28703b`  
**Date:** 2025  
**Scope:** Remove obsolete font-family references (Rubik, Bricolage Grotesque, Poppins) from `assets/css/style.css` and replace with existing CSS typography variables.

---

## Files Modified

| File | Changes |
|------|---------|
| `assets/css/style.css` | 6 lines changed (see below) |

---

## Every Line Changed (Before → After)

### 1. `:root` — Remove `--bricolage-font` variable declaration
**Line 132 (before):**
```css
  --bricolage-font: "Bricolage Grotesque", serif;
```
**After:** *(line removed)*

---

### 2. `:root` — Remove `--poppins-font` variable declaration
**Line 133 (before):**
```css
  --poppins-font: "Poppins", serif;
```
**After:** *(line removed)*

---

### 3. `.ff-bricolage` utility class — Replace with `var(--title-font)`
**Line 2698 (before):**
```css
  font-family: var(--bricolage-font);
```
**After:**
```css
  font-family: var(--title-font);
```
*Rationale: `.ff-bricolage` is a utility class for heading/title-like text. Maps to `--title-font` ("Plus Jakarta Sans").*

---

### 4. `.ff-poppins` utility class — Replace with `var(--body-font)`
**Line 2702 (before):**
```css
  font-family: var(--poppins-font);
```
**After:**
```css
  font-family: var(--body-font);
```
*Rationale: `.ff-poppins` is a utility class for general body text. Maps to `--body-font` ("Inter").*

---

### 5. `.destination-gallery-box .content` — Replace `var(--bricolage-font)` with `var(--title-font)`
**Line 6281 (before):**
```css
  font-family: var(--bricolage-font);
```
**After:**
```css
  font-family: var(--title-font);
```
*Rationale: This rule styles a destination card's content label — a title-like display element. Maps to `--title-font` ("Plus Jakarta Sans").*

---

### 6. `.blog-single .blog-content .blog-text` — Replace bare `Rubik` with `var(--body-font)`
**Line 7061 (before):**
```css
  font-family: Rubik;
```
**After:**
```css
  font-family: var(--body-font);
```
*Rationale: Blog article body text. Maps to `--body-font` ("Inter").*

---

### 7. `.vs-contact-info` — Replace `var(--poppins-font)` with `var(--body-font)`
**Line 9761 (before):**
```css
  font-family: var(--poppins-font);
```
**After:**
```css
  font-family: var(--body-font);
```
*Rationale: Contact section information text — general interface text. Maps to `--body-font` ("Inter").*

---

### 8. `.vs-contact-list .contact-item .info p` — Replace `var(--poppins-font)` with `var(--body-font)`
**Line 9845 (before):**
```css
  font-family: var(--poppins-font);
```
**After:**
```css
  font-family: var(--body-font);
```
*Rationale: Contact list paragraph text — general interface text. Maps to `--body-font` ("Inter").*

---

## Final Search Results — No Obsolete Font References Remain

Search run across all four active CSS files for `Rubik`, `Bricolage Grotesque`, `Poppins`, `bricolage-font`, `poppins-font`:

| File | Result |
|------|--------|
| `assets/css/style.css` | `.ff-rubik` and `.ff-poppins` selector names only (class names, not font-family values) — both rules now use `var(--body-font)` |
| `assets/css/jambo.css` | CLEAN — no matches |
| `assets/css/plugins.css` | CLEAN — no matches |
| `admin/assets/css/admin.css` | CLEAN — no matches |

**No `font-family` declaration in any CSS file references Rubik, Bricolage Grotesque, or Poppins.**

---

## Items Not Changed and Why

| Item | Reason |
|------|--------|
| `.ff-rubik` and `.ff-poppins` selector names | These are CSS class names in HTML markup, not font-family values. Renaming them would require editing HTML files, which is out of scope. Their `font-family` declarations already use `var(--body-font)`. |
| `@media md` rule | Explicitly excluded from scope per task instructions. |
| `jambo.css`, `plugins.css`, `admin/assets/css/admin.css` | No obsolete font references were present — no changes needed. |
| All layout, spacing, colour, animation, JavaScript, HTML, Firebase rules | Explicitly out of scope. Not touched. |

---

## Typography Variables Now in Use

| Variable | Value | Used for |
|----------|-------|----------|
| `--title-font` | `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif` | Headings, title-like elements |
| `--body-font` | `"Inter", system-ui, -apple-system, sans-serif` | Body text, general interface text |
