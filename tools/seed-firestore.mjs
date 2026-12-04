/* ==========================================================================
   One-time Firestore seed
   ==========================================================================

   Copies the content bundled in assets/js/data.js into Firestore over the
   REST API, so a new project starts with the whole site rather than an empty
   panel.

   The admin panel has the same button on its dashboard, and that is the one
   to use day to day: it signs in first, so it keeps working after
   firestore.rules is deployed. This script authenticates with nothing but
   the public API key, which only works while the database is still in test
   mode. That is precisely the window it is meant for - bootstrapping a fresh
   project before the rules are locked down.

       python tools/encode-images.py images.json      # base64 the photos
       node tools/seed-firestore.mjs --images images.json
       node tools/seed-firestore.mjs --force          # overwrite existing
       node tools/seed-firestore.mjs --dry-run        # print, write nothing

   Each document is named with a UUID; the readable key a URL carries is
   stored in `slug`, so a record can be renamed without orphaning it.

   With --images every assets/img/... path is replaced by the base64 data
   URI from the manifest, because the project has no Storage bucket.
   ========================================================================== */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import vm from "node:vm";
import { randomUUID } from "node:crypto";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");

const FORCE = process.argv.includes("--force");
const DRY = process.argv.includes("--dry-run");
const IMAGES = process.argv.includes("--images")
  ? process.argv[process.argv.indexOf("--images") + 1]
  : null;

/* ------------------------------------------------------------------
   Project settings, read from the same config the browser uses so there
   is only ever one copy of the project id and key.
   ------------------------------------------------------------------ */

const configSource = readFileSync(resolve(ROOT, "assets/js/config/firebase-config.js"), "utf8");
const pick = (key) => {
  const match = new RegExp(key + '\\s*:\\s*"([^"]+)"').exec(configSource);
  if (!match) { throw new Error(`Could not read ${key} from firebase-config.js`); }
  return match[1];
};

const PROJECT = pick("projectId");
const API_KEY = pick("apiKey");
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;

/* ------------------------------------------------------------------
   The bundled content. data.js is a browser script, so it is run in a
   sandbox with a fake `window` rather than imported.
   ------------------------------------------------------------------ */

function loadSeed() {
  const source = readFileSync(resolve(ROOT, "assets/js/data.js"), "utf8");
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  new vm.Script(source, { filename: "data.js" }).runInContext(sandbox);
  const JTS = sandbox.window.JTS;
  if (!JTS || !JTS.seed) { throw new Error("data.js did not expose JTS.seed"); }
  return JTS;
}

/* ------------------------------------------------------------------
   Firestore's REST API wants every value tagged with its type.
   ------------------------------------------------------------------ */

function toValue(value) {
  if (value === null || value === undefined) { return { nullValue: null }; }
  if (typeof value === "boolean") { return { booleanValue: value }; }
  if (typeof value === "number") {
    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map(toValue) } };
  }
  if (typeof value === "object") {
    return { mapValue: { fields: toFields(value) } };
  }
  return { stringValue: String(value) };
}

function toFields(record) {
  const fields = {};
  Object.entries(record).forEach(([key, value]) => {
    if (value === undefined) { return; }
    fields[key] = toValue(value);
  });
  return fields;
}

/* Derived fields are worked out at render time and must never be stored;
   this mirrors DERIVED in assets/js/firebase/store.js. The seed snapshot is
   taken before deriving, so this is belt and braces. */
const DERIVED = new Set([
  "priceText", "wasText", "discount", "discountText", "durationShort",
  "durationLong", "priceChildText", "wasChildText", "map", "url",
  "relatedHeading", "packages", "packageCount", "dateLong", "dateBadge",
  "addressLine"
]);

/* Swap every assets/img/... path for its base64 data URI. Walks the whole
   record, because journal articles carry images inside their body blocks. */
function inlineImages(value, manifest, stats) {
  if (typeof value === "string") {
    if (manifest[value]) { stats.replaced++; return manifest[value]; }
    if (value.startsWith("assets/img/")) { stats.missing.add(value); }
    return value;
  }
  if (Array.isArray(value)) { return value.map((v) => inlineImages(v, manifest, stats)); }
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) { out[k] = inlineImages(v, manifest, stats); }
    return out;
  }
  return value;
}

function strip(record) {
  const out = {};
  Object.entries(record).forEach(([key, value]) => {
    if (DERIVED.has(key) || value === undefined) { return; }
    if (key === "detail" && value && typeof value === "object") {
      const detail = { ...value };
      delete detail.map;
      out.detail = detail;
      return;
    }
    out[key] = value;
  });
  return out;
}

/* ------------------------------------------------------------------
   Writing
   ------------------------------------------------------------------ */

/* Documents are named by UUID, so "does this record already exist?" is a
   question about the slug field, not the document name. */
async function findBySlug(collection, slug) {
  const res = await fetch(`${BASE}:runQuery?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: collection }],
        where: {
          fieldFilter: {
            field: { fieldPath: "slug" }, op: "EQUAL",
            value: { stringValue: slug }
          }
        },
        limit: 1
      }
    })
  });
  if (!res.ok) { return null; }
  const rows = await res.json();
  const hit = rows.find((r) => r.document);
  return hit ? hit.document.name.split("/").pop() : null;
}

async function exists(path) {
  const res = await fetch(`${BASE}/${path}?key=${API_KEY}`);
  return res.status === 200;
}

async function write(path, record) {
  const body = JSON.stringify({ fields: toFields(record) });
  const bytes = Buffer.byteLength(body);

  if (bytes > 900 * 1024) {
    throw new Error(`${path} is ${(bytes / 1024).toFixed(0)} KB, over the document budget`);
  }

  if (DRY) { return { bytes, skipped: true }; }

  const res = await fetch(`${BASE}/${path}?key=${API_KEY}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`${path}: ${res.status} ${detail.slice(0, 300)}`);
  }

  return { bytes };
}

async function main() {
  const JTS = loadSeed();
  const seed = JTS.seed;

  const manifest = IMAGES
    ? JSON.parse(readFileSync(resolve(ROOT, IMAGES), "utf8"))
    : {};
  const imageStats = { replaced: 0, missing: new Set() };

  console.log(`Project   ${PROJECT}`);
  console.log(`Mode      ${DRY ? "dry run" : FORCE ? "overwrite" : "fill gaps"}\n`);
  console.log(`Images    ${IMAGES ? Object.keys(manifest).length + " from " + IMAGES : "left as paths"}`);

  let written = 0;
  let skipped = 0;
  let largest = { path: "", bytes: 0 };

  for (const name of JTS.collections) {
    const records = seed[name] || [];
    let count = 0;

    for (const [index, record] of records.entries()) {
      const readable = record.slug || record.id;
      if (!readable) { console.warn(`  ! ${name}: a record has no id, skipped`); continue; }

      const existingId = await findBySlug(name, readable);
      if (existingId && !FORCE) { skipped++; continue; }

      /* Firestore has no document order, so the authored sequence has to be
         written down or the cards come back alphabetically. */
      const payload = inlineImages(strip(record), manifest, imageStats);
      payload.slug = readable;
      delete payload.id;
      if (typeof payload.order !== "number") { payload.order = index; }

      const path = `${name}/${existingId || randomUUID()}`;
      const { bytes } = await write(path, payload);
      if (bytes > largest.bytes) { largest = { path, bytes }; }
      written++;
      count++;
    }

    console.log(`  ${name.padEnd(14)} ${String(count).padStart(3)} written  (${records.length} in data.js)`);
  }

  const sitePath = "site/profile";
  if (FORCE || !(await exists(sitePath))) {
    const { bytes } = await write(sitePath, inlineImages(strip(seed.site), manifest, imageStats));
    if (bytes > largest.bytes) { largest = { path: sitePath, bytes }; }
    written++;
    console.log(`  ${"site".padEnd(14)}   1 written`);
  } else {
    skipped++;
    console.log(`  ${"site".padEnd(14)}   0 written  (already there)`);
  }

  console.log(`\n${written} written, ${skipped} left alone.`);
  if (IMAGES) {
    console.log(`${imageStats.replaced} image references inlined as base64.`);
    if (imageStats.missing.size) {
      console.log("Not in the manifest, left as paths: " +
        [...imageStats.missing].join(", "));
    }
  }
  console.log(`Largest document: ${largest.path} at ${(largest.bytes / 1024).toFixed(1)} KB ` +
    `of the 900 KB budget.`);
  if (DRY) { console.log("\nDry run - nothing was sent."); }
}

main().catch((err) => {
  console.error("\nSeed failed:", err.message);
  process.exit(1);
});
