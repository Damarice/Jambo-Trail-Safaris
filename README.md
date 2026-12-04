# Jambo Trail Safaris — website

A rebuild of `www.jambotrailsafaris.com` on the Tripix UI, with the content
rewritten for a Nairobi-based tour operator: Kenyan destinations, Kenyan
Shilling pricing, and the real contact details from the existing site.

Static HTML with no build step. Open `index.html` in a browser to look at
it, or serve the folder if you want the maps and the live content to load:

```
python -m http.server 8777
```

**The content is not in the HTML.** Every destination, package, journal post,
service, activity, FAQ and team member comes from Firestore, with a bundled
copy in `assets/js/data.js` so the site is never blank. The office edits it at
`/admin`. See `CLAUDE.md` for how the pieces fit together.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home |
| `destinations.html` | The ten Kenyan destinations we sell |
| `destination-details.html` | Flagship package: 3 Days Maasai Mara Great Migration Safari |
| `tours.html` | All six safari / holiday packages |
| `activities.html` | Game drives, balloon safaris, snorkelling, bush walks, cultural visits |
| `about.html` | About us |
| `blog.html` / `blog-details.html` | Travel journal |
| `faq.html` | Frequently asked questions |
| `contact.html` | Contact form, address and map |
| `404.html` | Not found |

## Business details baked in

- **Address** Applewood, Ngong Road, Nairobi, Kenya
- **Phone / WhatsApp** +254 711 163 396
- **Email** info@jambotrailsafaris.com
- **Currency** Kenyan Shillings (KSh) throughout

## Packages and prices

| Package | Duration | Was | Now |
| --- | --- | --- | --- |
| Maasai Mara Great Migration Safari | 3 days | KSh 52,000 | KSh 42,500 |
| Diani Beach Escape by Road | 3 days | KSh 34,500 | KSh 28,900 |
| Naivasha & Hell's Gate Getaway | 2 days | KSh 21,000 | KSh 16,500 |
| Samburu Special Five Safari | 3 days | KSh 45,000 | KSh 38,000 |
| Amboseli & Tsavo West Safari | 4 days | KSh 58,000 | KSh 49,000 |
| Dubai Low Season Package | 5 days | KSh 195,000 | KSh 165,000 |

Prices are per person sharing and are a starting point — confirm them before
the site goes live.

## Still to do

**Logo.** `assets/img/logo.svg` (light nav) and `assets/img/logo-v2.svg` (dark
nav) are text-based placeholders using an acacia mark. Drop the real artwork in
at the same two paths and the whole site picks it up. If the mark changes,
re-run the favicon step below so the icons stay in step with it.

**Photo watermarks.** The photos carried over from the old site are watermarked
"Trance World Adventures", another operator's brand. They need re-exporting
without that mark, or replacing, before the site goes live.

**Two photos still to source.** `destinations.html` uses a template highland
photo for Mount Kenya, and `activities.html` uses an aerial shot for the balloon
safari card — nothing in the imported set covers either subject.

**Numbers to confirm.** The four counters on `faq.html` (travellers hosted,
safaris run, years operating, destinations) are placeholders — there is a
`TODO` comment on the block. The "Licensed Tour Operator" badge on the home and
about pages should only stay if the licence is current.

**Forms.** The contact, enquiry and newsletter forms post nowhere. Wire them to
a mail handler or a form service.

**Social links.** Header and footer social icons point at the bare
facebook.com / x.com / instagram.com / youtube.com domains.

## Photography

Every photograph on the site comes from the old `www.jambotrailsafaris.com`
gallery. The 21 originals were imported to `assets/img/jts/` under descriptive
names and re-encoded for the web (5.5 MB down to 1.8 MB); 19 of them are in use.

| Photo | Where it appears |
| --- | --- |
| `wildebeest-migration.jpg` | Mara everywhere — home tile, package cards, the package detail hero, game drives, lead journal post |
| `acacia-park.jpg` | Amboseli, guided bush walks, journal |
| `camel-desert.jpg` | Samburu |
| `camel-caravan.jpg` | Tsavo, journal sidebar |
| `pool-coast.jpg` / `pool-friends.jpg` | Diani and Watamu, coast journal post |
| `sea-cliff.jpg` | Diani tile, Lamu, snorkelling |
| `quad-bikes.jpg` | Naivasha and Hell's Gate |
| `horse-riding.jpg` | Lake Nakuru, gallery |
| `dubai-marina.jpg` | The Dubai package |
| `tour-buses.jpg` | About page, easy booking, journal author box |
| `group-friends.jpg`, `group-departure.jpg` | Cultural visits, gallery, Instagram strip |
| `flight-window.jpg`, `flight-wing.jpg` | Packing post, balloon safaris |
| `dining-table.jpg` | Journal body image |
| `portrait-1/2/3.jpg` | Support card, guides card, comment avatars, the avatar cluster |

Two imports were left out because they are plainly not Kenya — Cinque Terre and
south-east Asian rice terraces — and were deleted rather than shipped unused.

Mount Kenya on `destinations.html` is the one card still on a template photo.

## Artwork generated for this build

The Tripix download was missing 19 background plates. They were drawn as savanna
scenes in the brand palette (orange `#f7921f`, deep teal `#223740`, acacia green
`#465b2d`):

- `assets/img/hero/hero-layout1-bg.jpg` — Maasai Mara sunset behind the homepage hero
- `assets/img/bg/breadcrumb-bg.jpg`, `breadcrumb-bg-2.jpg` — inner page banners
- `assets/img/footer/footer-style1-bg.jpg` — night savanna behind the footer
- the remaining section textures under `assets/img/bg/`, `assets/img/awards/`, `assets/img/services/`
- `assets/img/icons/acacia-tree.png` and `award-icon-1.png` replace the Eiffel Tower motifs
- `assets/img/icons/based-in-kenya.png` replaces the Google review badge

## Favicons

The whole icon set is built from the acacia mark in the logo: the brand orange
as a full-bleed tile, the acacia silhouette in the deep teal, and the sun disc
behind the canopy as the logo has it. Linework is thickened at 48px and below so
the tree still reads in a browser tab.

`assets/img/favicons/` holds `favicon-16/32/96`, `apple-icon-57` through
`apple-icon-180`, `ms-icon-144x144.png` (the template referenced this but never
shipped it) and `android-icon-36/48/72/96/192`. `favicon.ico` sits in the site
root as a 16/32/48/64 multi-resolution file. `manifest.json` was rewritten — it
pointed at `/android-icon-*.png` at the domain root, which did not exist — and
now carries the real name and the brand colour.

`msapplication-TileColor` and `theme-color` in every page head were `#ffffff`;
both are now the brand orange `#f7921e`, so the icon and the browser UI match.

Two hero plates (`hero-layout2-bg.jpg`, `hero-layout3-bg.jpg`) are unused — the
alternate homepage layouts were dropped — but are kept in case a second hero is
wanted later.

## CSS

Template CSS in `assets/css/style.css` is untouched. Site-specific adjustments
live in `assets/css/jambo.css`, loaded after it:

- room for the longer KSh price strings, and the package card meta restacked so
  Kenyan place names do not break across three lines
- every image slot sized from its card with `object-fit: cover`, so the imported
  photos (which range from 500x500 to 1600x900) drop into any slot cleanly
- a gradient scrim behind card captions, which the template left resting
  directly on the photo
- cover-cropping for the hero, which the template stretched to the section box
