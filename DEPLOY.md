# Deploying to cPanel

The site is static — HTML, CSS, images and JavaScript modules. There is
nothing to build and nothing to run on the server. Upload the files and it
works.

Firestore is reached from the visitor's browser, so the host does not need
Node, PHP or a database.

## 1. Upload

Put the contents of this folder into `public_html/` (or the document root of
the add-on domain). Keep the folder structure — everything is referenced by
relative path.

**Upload these**

```
*.html  .htaccess  robots.txt  favicon.ico
assets/css/  assets/js/  assets/img/
admin/
```

**Leave these behind** — they are working files, not part of the website:

| | |
|---|---|
| `assets/docs/` | the corporate profile PDF and the brand poster |
| `tools/` | the seeding scripts, which are for a local checkout |
| `firebase.json`, `firestore.rules` | used by the Firebase CLI, not by Apache |
| `*.md` | these notes |
| `jambotrailsafaris.zip` | an old archive |

`.htaccess` starts with a dot, so tick **Show hidden files** in cPanel's File
Manager or your FTP client, otherwise it silently will not upload and the
admin area loses its noindex header.

## 2. Add the domain to Firebase

**Sign-in will not work until you do this.** Firebase refuses authentication
from any domain it does not know, and it currently knows only `localhost`,
`jambo-trail-safaris.firebaseapp.com` and `jambo-trail-safaris.web.app`.

> Firebase console → **Authentication** → **Settings** → **Authorized
> domains** → **Add domain**

Add the domain the site is actually served from — `jambotrailsafaris.com`,
and `www.jambotrailsafaris.com` if you use the www form. The sign-in page
will name the missing domain if you forget.

The public pages do not need this: reading Firestore is not an authenticated
operation.

## 3. Deploy the security rules

Until this is done the database is in test mode, which means **anyone who
finds the API key can rewrite the site's content** — and the key ships to
every visitor's browser by design. This is the one genuinely urgent item.

```
firebase deploy --only firestore:rules
```

`firestore.rules` allows the world to read and only a signed-in admin to
write. Do it after you have confirmed a signed-in save works, so that a
failure afterwards is unambiguously the rules rather than the code.

## 4. Check it over

- The home page shows ten destinations and six packages
- `/admin/` shows the sign-in form, and signing in reaches the dashboard
- Editing a package price changes it on `tours.html`
- The browser console is clean

## Serving over HTTPS

Use cPanel's free AutoSSL certificate. Firebase Auth will not run on a plain
`http://` page other than `localhost`, so **sign-in fails without HTTPS**.
The public pages work either way, but there is no reason to serve them
unencrypted.

## Dev mode

`assets/js/config/app-config.js` holds one flag:

```js
export const DEV = false;
```

It must stay `false` on the server. It gates the dashboard's **Seed
Firestore** panel, which can overwrite every record the office has written
with the content bundled in `data.js`. Set it to `true` only on a local copy.

Seeding a fresh project does not need the panel — `tools/seed-firestore.mjs`
does the same job from the command line, and never gets uploaded.

## Updating the site later

Content — destinations, packages, journal posts, prices, photos — is edited
at `/admin` and takes effect immediately. **No upload is needed for content
changes.**

Re-upload only when the code changes: a new page, a layout fix, a change to
`data.js`. Browsers hold CSS and JavaScript for an hour under the `.htaccess`
rules, so give it that long, or hard-refresh, before concluding a change did
not take.
