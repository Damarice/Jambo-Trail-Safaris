/* Dashboard: what is in Firestore, and the one-time seed that puts the
   bundled content there so the office starts with something to edit. */

import { requireUser } from "./auth.js";
import { DEV } from "../../../assets/js/config/app-config.js";
import {
  COLLECTIONS, listRecords, getSite, seed, sizeOf, DOC_BUDGET
} from "../../../assets/js/firebase/store.js";
import {
  buildShell, showLoading, showError, el, toast, COLLECTION_LABELS, formatBytes
} from "./ui.js";

const user = await requireUser();
const host = buildShell({
  page: "dashboard",
  title: "Dashboard",
  subtitle: "What the website is currently showing.",
  user
});

async function load() {
  showLoading(host, "Reading Firestore…");

  let counts, site;
  try {
    const lists = await Promise.all(COLLECTIONS.map((c) => listRecords(c)));
    counts = {};
    COLLECTIONS.forEach((c, i) => { counts[c] = lists[i].length; });
    site = await getSite();
  } catch (err) {
    showError(host, err, load);
    return;
  }

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const empty = total === 0 && !site;

  /* Rebuild the sidebar so the counts show next to each collection. */
  document.body.replaceChildren();
  const fresh = buildShell({
    page: "dashboard",
    title: "Dashboard",
    subtitle: empty
      ? "Nothing in Firestore yet."
      : `${total} records across ${COLLECTIONS.length} collections.`,
    user, counts
  });

  /* replaceChildren() has no idea what to do with null and renders the word
     "null" as text, unlike el(), which filters its children. */
  const cards = [
    empty ? emptyCard() : null,

    el("div", { class: "jts-card" },
      el("h2", {}, "Content"),
      el("p", { class: "jts-card__hint" },
        "Every number below is what the live site is reading right now."),
      el("div", { class: "jts-grid" },
        ...COLLECTIONS.map((name) => el("a", {
          class: "jts-stat", href: "collection.html?c=" + name
        },
          el("b", {}, String(counts[name])),
          el("span", {}, COLLECTION_LABELS[name])))),
      el("div", { style: "margin-top:16px" },
        el("a", { class: "jts-btn jts-btn--ghost", href: "settings.html" },
          site ? "Edit the company profile" : "Set up the company profile"))),

    /* Seeding can overwrite everything the office has written, so it is a
       local-only tool. See assets/js/config/app-config.js. */
    DEV ? seedCard(!empty) : null,

    empty && !DEV ? bootstrapNote() : null
  ];

  fresh.replaceChildren(...cards.filter(Boolean));
}

/* When the panel is live and the project is empty, the seed button is not
   there to press - so say how to fill it instead of leaving a dead end. */
function bootstrapNote() {
  return el("div", { class: "jts-card" },
    el("h2", {}, "Filling an empty project"),
    el("p", { class: "jts-card__hint" },
      "The seeding tool is only available on a local copy, because it can " +
      "overwrite everything in Firestore. From a checkout of the site, run:"),
    el("pre", {
      style: "background:rgba(0,0,0,.05);padding:12px;border-radius:8px;" +
        "overflow-x:auto;font-size:13px"
    },
      "python tools/encode-images.py images.json",
      "\n",
      "node tools/seed-firestore.mjs --images images.json"),
    el("p", { style: "font-size:13.5px;margin-bottom:0" },
      "Until then the website falls back to the content bundled in ",
      el("code", {}, "assets/js/data.js"), ", so visitors still see a full site."));
}

function emptyCard() {
  return el("div", { class: "jts-note" },
    el("strong", {}, "This project is empty. "),
    "The website is falling back to the content bundled in ",
    el("code", {}, "assets/js/data.js"),
    ", so visitors still see a complete site. Press ",
    el("strong", {}, "Seed Firestore"),
    " below to copy that content in, then edit it from here.");
}

function seedCard(hasContent) {
  const log = el("div", { style: "display:none;margin-top:14px" });
  const bundled = window.JTS && window.JTS.seed;

  if (!bundled) {
    return el("div", { class: "jts-card" },
      el("h2", {}, "Seed Firestore"),
      el("div", { class: "jts-note jts-note--error" },
        "assets/js/data.js did not load, so there is nothing to seed from."));
  }

  const counts = window.JTS.collections
    .map((c) => `${(bundled[c] || []).length} ${COLLECTION_LABELS[c].toLowerCase()}`)
    .join(", ");

  const overwrite = el("input", { type: "checkbox", id: "seed-overwrite" });

  const button = el("button", {
    class: "jts-btn", type: "button",
    onClick: async () => {
      const replacing = overwrite.checked;
      const ok = window.confirm(replacing
        ? "Replace every record in Firestore with the bundled content?\n\n" +
        "Anything edited here since the last seed will be overwritten."
        : "Copy the bundled content into Firestore?\n\n" +
        "Records that already exist are left alone.");
      if (!ok) { return; }

      button.disabled = true;
      button.textContent = "Seeding…";
      log.style.display = "";
      log.replaceChildren();

      try {
        const result = await seed(bundled, {
          overwrite: replacing,
          onProgress: (name, written, ofTotal) => {
            log.appendChild(el("div", { style: "font-size:13.5px" },
              `${COLLECTION_LABELS[name] || name}: wrote ${written} of ${ofTotal}`));
          }
        });
        toast(`Seeded ${result.written} records.`, "ok");
        log.appendChild(el("p", { style: "margin-top:10px" },
          el("strong", {}, `Done. ${result.written} written, ${result.skipped} left alone.`)));
        setTimeout(load, 900);
      } catch (err) {
        log.appendChild(el("div", { class: "jts-note jts-note--error", style: "margin-top:12px" },
          err.message));
        toast(err.message, "error");
        button.disabled = false;
        button.textContent = "Seed Firestore";
      }
    }
  }, "Seed Firestore");

  /* The heaviest bundled record, so it is obvious the 1 MB cap is not
     about to be a problem before anyone presses anything. */
  let heaviest = { id: "", size: 0 };
  window.JTS.collections.forEach((c) => {
    (bundled[c] || []).forEach((r) => {
      const size = sizeOf(r);
      if (size > heaviest.size) { heaviest = { id: `${c}/${r.id}`, size }; }
    });
  });

  return el("div", { class: "jts-card" },
    el("h2", {}, "Seed Firestore"),
    el("p", { class: "jts-card__hint" },
      "Copies the content bundled with the site into Firestore: " + counts + "."),
    el("p", { style: "font-size:13.5px" },
      "Photos are seeded as paths into ", el("code", {}, "assets/img/"),
      ", not as uploads, so every seeded document stays small. The largest is ",
      el("code", {}, heaviest.id), " at ", formatBytes(heaviest.size),
      ` against a ${formatBytes(DOC_BUDGET)} limit.`),
    hasContent
      ? el("div", { class: "jts-note" },
        "There is already content in Firestore. Seeding again adds only the " +
        "records that are missing, unless you tick the box below.")
      : null,
    el("div", { class: "jts-check", style: "margin:14px 0" },
      overwrite,
      el("label", { for: "seed-overwrite" }, "Overwrite records that already exist")),
    el("div", { class: "jts-actions" }, button),
    log);
}

load();
