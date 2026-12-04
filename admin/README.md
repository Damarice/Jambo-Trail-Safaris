# Content admin

Where the office edits the website. Everything the public pages show —
destinations, packages, journal posts, services, activities, FAQs, the team and
the company details — is edited here and saved to Firestore.

Open it at `/admin` on the deployed site, or `http://localhost:8777/admin/`
when serving the folder locally. It must be **served**, not opened from disk:
it is built from ES modules, which a browser refuses to load over `file://`.

## Before it will work

Two things are outstanding on the Firebase project.

**1. Switch Authentication on.** The panel signs in with email and password,
and the project currently has no Authentication configuration at all, so the
sign-in screen explains that instead of accepting a password.

> Firebase console → **Authentication** → **Get started** → enable
> **Email/Password** → **Users** → **Add user**

Accounts are created there by hand. There is no sign-up screen on purpose:
this is a two- or three-person panel, not a public service.

**2. Deploy the security rules.** The database is still in test mode, which
means anyone who finds the API key can rewrite the site's content — and the key
ships to every visitor's browser, as it is designed to.

```
firebase deploy --only firestore:rules
```

`firestore.rules` allows the world to read (the site is public) and only a
signed-in admin to write.

## What you can do

- **Dashboard** — how many records of each kind the site is showing, and the
  button that seeds a fresh project from the content bundled with the site.
- **Each collection** — search, add, edit, delete. *View* opens the live page
  that record appears on.
- **Company profile** — the name, phone, email and office address used in
  every header, footer and on the contact map.

Changes appear on the site on the next page load. Visitors who have been before
see the previous content for a moment while the new content loads, then the
page updates itself.

## Pictures

The project has no Firebase Storage bucket, so pictures are stored inside the
record as text. That is why the panel resizes everything you upload.

- Upload anything up to 20 MB; it is scaled down and re-encoded until it is
  under **400 KB**, which usually means about 1400 pixels on the long edge.
- The editor shows a running **document size** as you type. Firestore refuses
  anything over 1 MB, and the panel stops you at 900 KB with a message rather
  than letting the save fail.
- If a picture will not fit even at 640 pixels, the panel says so. Crop it.
- An image field also accepts a path such as `assets/img/jts/acacia-park.jpg`
  for pictures that ship with the site. Those cost nothing.

Storing pictures this way is a stand-in. When a Storage bucket exists the image
fields hold ordinary URLs again and nothing else has to change.

## Web addresses

Each record has a **web address** — `watamu`, `diani-beach-escape-3d` — which is
what appears in the page link. The record's own identity is a separate hidden
id, so correcting a web address does not break the record; it only changes the
link. Anything already shared pointing at the old address will stop working.

## Seeding

A brand new project is empty, and the site falls back to the content bundled in
`assets/js/data.js` so visitors still see a full website. The dashboard's
**Seed Firestore** button copies that content in.

There is also a command-line equivalent for bootstrapping before
Authentication exists, which is how this project was first filled:

```
python tools/encode-images.py images.json
node tools/seed-firestore.mjs --images images.json
```

It authenticates with nothing but the public API key, so it only works while
the database is still in test mode. Once the rules are deployed, use the
dashboard button.
