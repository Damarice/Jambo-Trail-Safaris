/* ==========================================================================
   Content store
   ==========================================================================

   The one place Firestore is touched. The public pages read through
   `loadContent()`; the admin panel reads and writes through the rest. Keeping
   every query here is what makes the source swappable - nothing else in the
   site knows Firestore exists.

   Shape in Firestore, one document per record:

       destinations/{id}    packages/{id}     posts/{id}
       services/{id}        activities/{id}   faqs/{id}
       team/{id}            advantages/{id}
       site/profile         <- the single company document

   Only what an editor typed is stored. Prices, durations, slugs and map
   URLs are worked out by JTS.derive() at render time, so the same record
   behaves identically whether it came from Firestore or from data.js.

   Images are stored inline as data URIs because the project has no Storage
   bucket yet. Firestore caps a document at 1 MiB, so images.js shrinks and
   re-encodes before anything gets here, and `fits()` below is the last check
   before a write.
   ========================================================================== */

import app from "../config/firebase-config.js";
import {
  getFirestore, collection, doc, getDocs, getDoc,
  setDoc, deleteDoc, writeBatch, serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

export const db = getFirestore(app);

/* The collections the admin manages, in the order the menu shows them. */
export const COLLECTIONS = [
  "destinations", "packages", "posts", "services",
  "activities", "faqs", "team", "advantages"
];

export const SITE_DOC = { collection: "site", id: "profile" };

/* Firestore's hard limit is 1,048,576 bytes for a whole document, including
   field names and indexing overhead. We stop well short of it so that an
   editor gets a clear message instead of a write that fails at the server. */
export const DOC_LIMIT = 1048576;
export const DOC_BUDGET = 900 * 1024;

/* Fields JTS.derive() works out. They must never be written back, or the
   stored record starts disagreeing with itself the moment a price changes. */
const DERIVED = [
  "priceText", "wasText", "discount", "discountText", "durationShort",
  "durationLong", "priceChildText", "wasChildText", "heroTitle", "map",
  "url", "relatedHeading", "packages", "packageCount", "dateLong",
  "dateBadge", "title", "location", "addressLine"
];

/* `title` and `location` are derived for destinations but are real stored
   fields on packages, so the strip list depends on the collection. */
const KEEP = {
  /* `slug` is stored on every record; it is the readable key in a URL. */
  packages: ["title", "location", "heroTitle"],
  posts: ["title"],
  services: ["title"],
  activities: ["title"],
  team: ["name"],
  advantages: ["title"]
};

export function strip(record, collectionName) {
  const keep = KEEP[collectionName] || [];
  const out = {};
  Object.keys(record).forEach((key) => {
    if (DERIVED.indexOf(key) !== -1 && keep.indexOf(key) === -1) { return; }
    if (record[key] === undefined) { return; }
    out[key] = record[key];
  });
  /* `detail.map` is derived too. */
  if (out.detail && typeof out.detail === "object") {
    out.detail = Object.assign({}, out.detail);
    delete out.detail.map;
  }
  return out;
}

/* Roughly what this record will weigh as a Firestore document. JSON length
   is not byte-exact but it is close enough to keep us inside the budget. */
export function sizeOf(record) {
  return new Blob([JSON.stringify(record)]).size;
}

export function fits(record) {
  const size = sizeOf(record);
  return { ok: size <= DOC_BUDGET, size, budget: DOC_BUDGET };
}

/* ------------------------------------------------------------------
   Reading
   ------------------------------------------------------------------ */

/* Everything the site needs, in one go. Returns the same shape as
   JTS.data before deriving, or null if the company document is missing -
   which is how a brand new project looks, and the caller falls back to the
   bundled content rather than rendering an empty site. */
export async function loadContent() {
  const [siteSnap, ...lists] = await Promise.all([
    getDoc(doc(db, SITE_DOC.collection, SITE_DOC.id)),
    ...COLLECTIONS.map((name) => getDocs(collection(db, name)))
  ]);

  if (!siteSnap.exists()) { return null; }

  /* `updatedAt` is bookkeeping, not content. Leaving it in would make the
     site's change detection fire on every load, because a Firestore
     timestamp never equals the bundled record it is being compared with. */
  const data = { site: withoutMeta(siteSnap.data()) };

  COLLECTIONS.forEach((name, i) => {
    data[name] = lists[i].docs
      .map((d) => Object.assign({ id: d.id }, withoutMeta(d.data())))
      .sort(byOrderThenId);
  });

  return data;
}

function withoutMeta(record) {
  const out = Object.assign({}, record);
  delete out.updatedAt;
  return out;
}

/* Records carry an `order` so the office can arrange the home page. Anything
   without one falls to the end, then sorts by id so the order is stable. */
function byOrderThenId(a, b) {
  const ao = typeof a.order === "number" ? a.order : 9999;
  const bo = typeof b.order === "number" ? b.order : 9999;
  if (ao !== bo) { return ao - bo; }
  return String(a.id).localeCompare(String(b.id));
}

export async function listRecords(collectionName) {
  const snap = await getDocs(collection(db, collectionName));
  return snap.docs
    .map((d) => Object.assign({ id: d.id }, d.data()))
    .sort(byOrderThenId);
}

export async function getRecord(collectionName, id) {
  const snap = await getDoc(doc(db, collectionName, id));
  return snap.exists() ? Object.assign({ id: snap.id }, snap.data()) : null;
}

export async function getSite() {
  const snap = await getDoc(doc(db, SITE_DOC.collection, SITE_DOC.id));
  return snap.exists() ? snap.data() : null;
}

/* ------------------------------------------------------------------
   Writing
   ------------------------------------------------------------------ */

export async function saveRecord(collectionName, id, record) {
  const clean = strip(record, collectionName);
  delete clean.id;                       /* the id is the document name */
  clean.updatedAt = serverTimestamp();

  const check = fits(clean);
  if (!check.ok) {
    throw new Error(
      `This record is ${(check.size / 1024).toFixed(0)} KB, over the ` +
      `${(check.budget / 1024).toFixed(0)} KB limit for one Firestore ` +
      `document. Use a smaller image, or fewer images in the body.`
    );
  }

  await setDoc(doc(db, collectionName, id), clean, { merge: false });
  return clean;
}

export async function saveSite(record) {
  const clean = strip(record, "site");
  clean.updatedAt = serverTimestamp();

  const check = fits(clean);
  if (!check.ok) {
    throw new Error(
      `The company profile is ${(check.size / 1024).toFixed(0)} KB, over the ` +
      `${(check.budget / 1024).toFixed(0)} KB document limit.`
    );
  }

  await setDoc(doc(db, SITE_DOC.collection, SITE_DOC.id), clean, { merge: false });
  return clean;
}

export async function deleteRecord(collectionName, id) {
  await deleteDoc(doc(db, collectionName, id));
}

/* ------------------------------------------------------------------
   Seeding

   Pushes the bundled content from data.js into an empty project so the
   office has something to edit rather than a blank panel. Batched, because
   a write per record would be ~40 round trips.
   ------------------------------------------------------------------ */

export async function seed(data, { overwrite = false, onProgress = () => {} } = {}) {
  const result = { written: 0, skipped: 0, collections: {} };

  /* Firestore batches cap at 500 operations; these collections are far
     smaller, but the chunking keeps that true if the content grows. */
  for (const name of COLLECTIONS) {
    const records = data[name] || [];
    const existing = overwrite ? new Set() : new Set(
      (await getDocs(collection(db, name))).docs
        .map((d) => d.data().slug || d.id)
    );

    let batch = writeBatch(db);
    let queued = 0;
    let written = 0;

    for (const [index, record] of records.entries()) {
      const readable = record.slug || record.id ||
        slug(record.title || record.name || record.question);
      if (!readable) { continue; }
      if (existing.has(readable)) { result.skipped++; continue; }

      const clean = strip(record, name);
      delete clean.id;
      clean.slug = readable;
      /* Firestore has no document order, so the authored sequence has to be
         written down or the cards come back alphabetically. */
      if (typeof clean.order !== "number") { clean.order = index; }
      clean.updatedAt = serverTimestamp();

      const check = fits(clean);
      if (!check.ok) {
        throw new Error(`${name}/${readable} is ${(check.size / 1024).toFixed(0)} KB, too large to seed.`);
      }

      batch.set(doc(db, name, newId()), clean);
      queued++;
      written++;

      if (queued === 400) { await batch.commit(); batch = writeBatch(db); queued = 0; }
    }

    if (queued) { await batch.commit(); }

    result.collections[name] = written;
    result.written += written;
    onProgress(name, written, records.length);
  }

  /* The company profile last, because loadContent() treats it as the signal
     that the project has been seeded at all. */
  const siteRef = doc(db, SITE_DOC.collection, SITE_DOC.id);
  const siteSnap = await getDoc(siteRef);
  if (overwrite || !siteSnap.exists()) {
    const clean = strip(data.site, "site");
    clean.updatedAt = serverTimestamp();
    await setDoc(siteRef, clean);
    result.written++;
    onProgress("site", 1, 1);
  } else {
    result.skipped++;
    onProgress("site", 0, 1);
  }

  return result;
}

/* Document names are UUIDs so that renaming a package - which changes its
   slug - never means writing a new document and orphaning the old one.
   The readable key a URL carries lives in the `slug` field. */
export function newId() {
  if (crypto.randomUUID) { return crypto.randomUUID(); }
  /* Older browsers: RFC 4122 v4 from getRandomValues. */
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-` +
    `${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function slug(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
