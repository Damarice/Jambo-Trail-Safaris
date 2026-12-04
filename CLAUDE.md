# jambotrailsafaris — Kenyan tour operator site + content admin

Marketing site for **Jambo Trail Safaris Limited**, a Nairobi tours and travel
consultancy, plus a small admin panel the office uses to edit the content.

Static HTML and vanilla ES modules, no build step — the `jukwaa_arts` pattern.
There is no Gulp, no Sass and no `node_modules`; `tools/` holds two one-off
Node/Python scripts and nothing depends on them at runtime.

## Where it came from

| | |
|---|---|
| Template | **Tripix** (Tours & Travels HTML5), from `html.vecurosoft.com/` |
| Copied | before this file existed; see `README.md` |
| Admin template | **none** — Brian chose "plain, matching the site" (2026-09-30) |

The admin panel is the one deliberate exception to *replicate, don't invent*.
It was an explicit decision, not an oversight: it reuses the site's own palette
and type rather than introducing a second admin theme.

## Layout

```
index.html … 404.html        11 public pages, all data-driven
admin/                       the content panel (noindex, email+password)
assets/css/style.css         Tripix vendor CSS — never edit
assets/css/jambo.css         all our overrides, including the brand palette
assets/js/data.js            bundled content + JTS.derive()
assets/js/render.js          turns records into the template's markup
assets/js/content-cache.js   cache-first hydration (plain script, not a module)
assets/js/content-sync.js    background refresh from Firestore (module)
assets/js/firebase/store.js  the only file that touches Firestore
tools/                       one-off seed and image-encode scripts
firestore.rules              public read, authenticated write
```

## The content pipeline

Everything the site shows comes from records, never from markup. A page
declares what it wants and `render.js` fills it:

```html
<div class="row g-4" data-jts="packages" data-jts-card="package-card"
     data-jts-col="col-md-6 col-xl-4"></div>
```

**Stored vs derived.** Records hold only what an editor typed. Prices as text,
durations, discount badges, slugs, map URLs and the destination→package links
are all worked out by `JTS.derive()` at render time, and `store.js` strips them
before a write. This is why a package cannot show "4 days" on one page and
"5 days" on another — it did, before the data layer existed.

**Why the load path looks odd.** `main.js` hangs its preloader off
`window.load` and several sections off `DOMContentLoaded`, so the render cannot
wait for Firestore — a late `main.js` leaves the preloader spinning forever.
So:

1. `data.js` paints immediately from bundled content
2. `content-cache.js` (a *plain script*, because modules are deferred) swaps in
   the last Firestore copy, still synchronously
3. `render.js` draws once
4. `content-sync.js` fetches Firestore and redraws only if something changed,
   then calls `swiper.update()` — Swiper does not notice replaced slides

`content-cache.js` injects `content-sync.js` only over http(s); a module on a
`file://` page is a CORS error, and these pages are often opened from disk.

## Firestore

Project **`jambo-trail-safaris`**. One document per record:

```
destinations/{uuid}   packages/{uuid}   posts/{uuid}    services/{uuid}
activities/{uuid}     faqs/{uuid}       team/{uuid}     advantages/{uuid}
site/profile          <- the single company document
```

- **Documents are named with a UUID.** The readable key a URL carries lives in
  the `slug` field, so renaming a package does not orphan its document.
  `destination-details.html?destination=watamu` still works.
- **`order`** is written at seed time. Firestore has no document order, so
  without it the cards come back alphabetically instead of in the authored
  sequence.
- **Images are base64 data URIs**, because the project has no Storage bucket.
  An image field also accepts a path under `assets/img/`, and both render.

### The 1 MB problem

Firestore caps a document at 1,048,576 bytes and base64 costs ~33% more than
the bytes it encodes. Three guards, in order:

1. `admin/assets/js/images.js` resizes and re-encodes on upload, dropping
   quality then dimensions until the data URI is under **400 KB**
2. `store.js` refuses a write over **900 KB** with a message naming the size
3. `firestore.rules` refuses it server-side at the same threshold

The editor shows a running document size as you type. Current worst case is
`posts/great-migration-timing` at 271 KB.

**Known cost:** `loadContent()` fetches every collection, so the whole-site
payload is ~3.4 MB with images inline. First paint is unaffected (it comes from
the cache or the bundle), but this should move to Firebase Storage when there
is a bucket — at which point image fields go back to holding URLs and nothing
else changes.

## House rules that bite here

- **Never edit `assets/css/style.css`** (215 KB of vendor CSS). Overrides go in
  `jambo.css`, which is loaded after it.
- **The palette is in one place**, `jambo.css` `:root`, sampled from
  `assets/docs/labour-day-poster.jpeg`. The admin links `jambo.css` purely for
  those tokens and declares no colour of its own.
  There is **no `brands/jambotrailsafaris.json`** yet — worth creating if this
  product ever gains a second surface.
- **Kenyan content throughout.** KSh, M-Pesa, real Kenyan places. No Lorem.
- **Four states** on every data view. `ui.js` has `showLoading`, `showEmpty`,
  `showError`; the content state is the page itself.

## Checking your work

No build to run. Serve the folder and use a real browser — ES modules and the
Google Maps embeds both need http:

```
python -m http.server 8777
```

The pages are verified by dumping the rendered DOM and counting what should be
there, which catches a broken render that a screenshot would not:

```
chrome --headless=new --virtual-time-budget=25000 --dump-dom \
  http://127.0.0.1:8777/index.html
```

Give it a generous budget: the first paint is instant but the Firestore redraw
lands a second or two later, and a short budget captures the bundled content
instead.

## Open items

- **Firebase Auth is not enabled** on the project (`CONFIGURATION_NOT_FOUND`).
  Console → Authentication → Get started → Email/Password → add a user. The
  panel explains this rather than hanging.
- **`firestore.rules` is written but not deployed.** The database is still in
  test mode, so it is world-writable: `firebase deploy --only firestore:rules`.
- **Itineraries exist for one package of six**, and article bodies for one post
  of three. The pages degrade honestly (an enquiry panel, the excerpt) rather
  than borrowing another record's content.
- Destination write-ups were drafted from public sources and want a read from
  the office — seasons and access notes especially.
