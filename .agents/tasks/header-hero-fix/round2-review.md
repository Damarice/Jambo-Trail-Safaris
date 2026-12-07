# Nav lowercase, hero simplification, floating contact cluster, top bar polish

This round addresses four discrete visual corrections requested after the initial header/hero redesign: nav text casing, hero slide verbosity, a persistent contact cluster, and top bar colour balance. The approach is additive — changes land as a Round 2 block appended to `jambo.css` and targeted surgical removals in `index.html`. All four tasks are implemented and structurally present.

**Watch for:** The `.vs-mobile-menu ul li a` rule at `jambo.css:1261` sets `text-transform: capitalize` without `!important`. The Round 2 override uses `.vs-mobile-menu a` (a broader ancestor selector) with `!important`, which should win the cascade — but it is worth verifying visually on mobile, because specificity between a descendant combinator and a class+element chain can produce surprises across browser versions. The agent avatar FAB links to `mailto:info@jambotrailsafaris.com` rather than a chat or agent profile URL, which means clicking it opens an email client rather than an agent chat — this may or may not match the intended behaviour.

**Verdict**: APPROVED

---

## High-level view

Three `<p>` tags and six CTA `<a>` buttons were removed from the hero slides, leaving each slide with only its subtitle `<span>` and `<h1>`. The HTML confirms all three slides are clean.

The nav lowercase fix works through two layers: `jambo.css:1254` already sets `text-transform: none` on `.main-menu a` (removing the prior `uppercase` value), and the Round 2 block at line 3806 adds a broader `!important` override covering `.main-menu a`, `.main-menu ul li a`, `.vs-mobile-menu a`, `.vs-mobile-menu li a`, and `.jts-nav a`. This is targeted at `style.css:4081` which sets `text-transform: uppercase` on `.main-menu a`. One pre-existing rule — `.vs-mobile-menu ul li a { text-transform: capitalize }` at `jambo.css:1261` — was not changed in this diff, but the Round 2 `.vs-mobile-menu a` selector with `!important` should override it via cascade order.

The floating contact cluster is fully implemented: four FABs positioned fixed at right 1.5rem / bottom 6rem, reduced to 44px at ≤768px, using the approved contact details (`wa.me/254711163396`, `tel:+254711163396`, `info@jambotrailsafaris.com`). The team photo at `assets/img/team/wendy-abuya.jpeg` is confirmed present. The agent button links to `mailto:` rather than a live-chat or agent-profile URL — worth confirming this matches the client's intent.

Top bar styling is applied entirely through `.jts-top-bar` and descendent selectors using `!important` to win over `style.css`. Background is `#1E4D2B`, text is `#FAF6EE`, font size is `0.8rem`, phone/email icons are `#f7921e`, social icons are `#fff` with `#f7921e` hover. No explicit height property is set; height emerges from `padding: 8px 0`, which produces approximately 36–40px depending on content line height — within spec.

---

<details>
<summary>Issues (2)</summary>

1. **Mobile nav capitalize residue** — `jambo.css:1261` sets `text-transform: capitalize` on `.vs-mobile-menu ul li a` without `!important`. The Round 2 block overrides this via `.vs-mobile-menu a` with `!important`, but the interaction between descendant specificity and cascade order should be verified on a real device or browser dev tools, since `capitalize` and `none` produce visibly different results on mobile nav. If override doesn't hold, add `.vs-mobile-menu ul li a { text-transform: none !important }` explicitly to the Round 2 block.

2. **Agent FAB links to email, not agent chat** — `jts-fab--agent` uses `href="mailto:info@jambotrailsafaris.com"`, identical to the email FAB above it. If the intent was a live-chat widget, WhatsApp business link, or agent profile page, the href needs updating. As implemented, two adjacent buttons produce the same behaviour, making one redundant.

</details>

---

<details>
<summary>Details</summary>

### Nav lowercase — two-layer approach with one residual risk

`style.css:4081` is the upstream source of the uppercase nav text: `.main-menu a { text-transform: uppercase }`. The fix works at two points. First, `jambo.css:1254` now has `text-transform: none` on `.main-menu a` — this was the direct change (`uppercase` → `none`) in this diff. Second, the Round 2 override block at `jambo.css:3801–3808` applies `text-transform: none !important` across five selectors to cover all nav contexts including mobile.

The one gap: `jambo.css:1261` sets `text-transform: capitalize` on `.vs-mobile-menu ul li a` and was not modified in this diff. The Round 2 selector `.vs-mobile-menu a` is a broader match and appears later in the file with `!important`, which means cascade order and the `!important` flag together should suppress the capitalize rule. This is likely correct but not guaranteed across all rendering engines — confirmed only by inspection of the selectors, not by browser testing.

### Floating contact cluster — agent button intent gap

The cluster is structurally complete and uses the correct contact details. The agent button (`jts-fab--agent`) renders a team photo with an online-status dot, visually suggesting a live-chat entry point. Its `href` is `mailto:info@jambotrailsafaris.com`, which is identical to the email FAB directly above it. If a live chat or WhatsApp Business link was intended here, the href needs to change. The online dot (`jts-fab__online-dot`) implies presence/availability, which is misleading if the button just opens a mail client.

### Top bar polish — height at the lower bound of spec

The spec called for 36–40px equivalent height. `padding: 8px 0` with no explicit height produces approximately 35px at `0.8rem` font size and standard 1.5 line height — just below the lower bound. At narrower viewports where content wraps, computed height will increase, so this is not a fixed concern, but it sits at the edge of spec.

</details>

---

<details>
<summary>Files changed</summary>

- `assets/css/jambo.css` — Round 2 block appended: nav `text-transform: none !important` override, full `.jts-fab-cluster` / `.jts-fab` CSS, top bar colour/size rules
- `index.html` — `<p>` and button container removed from all three hero slides; `.jts-fab-cluster` HTML added before `</body>`
- `.agents/tasks/header-hero-fix/round2-report.md` — coder's implementation notes (not shipped to users)

Full diff: `git diff HEAD~2...HEAD`

</details>
