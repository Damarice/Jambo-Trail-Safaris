/* One collection, listed. Search, edit, delete, and a link to the live page
   so an editor can check their work without hunting for it. */

import { requireUser } from "./auth.js";
import { listRecords, deleteRecord } from "../../../assets/js/firebase/store.js";
import { SCHEMA } from "./schema.js";
import {
  buildShell, showLoading, showError, showEmpty, el, toast,
  confirmDelete, COLLECTION_LABELS, qs
} from "./ui.js";

const name = qs("c");
const schema = SCHEMA[name];
const user = await requireUser();

if (!schema) {
  const host = buildShell({ page: "", title: "Unknown collection", user });
  showError(host, new Error(`There is no collection called "${name}".`));
  throw new Error("unknown collection");
}

const host = buildShell({
  page: name,
  title: schema.label,
  subtitle: schema.blurb,
  user
});

let records = [];
let filter = "";

/* Where this record appears on the public site, so "View" goes somewhere
   real rather than to a generic page. */
function publicUrl(record) {
  /* The public pages are routed by slug; the document name is a UUID. */
  const key = encodeURIComponent(record.slug || record.id);
  switch (name) {
    case "destinations": return `../destination-details.html?destination=${key}`;
    case "packages": return `../destination-details.html?package=${key}`;
    case "posts": return `../blog-details.html?post=${key}`;
    case "activities": return "../activities.html";
    case "faqs": return "../faq.html";
    case "team": return "../about.html#team";
    case "services":
    case "advantages": return "../about.html";
    default: return "../index.html";
  }
}

function cell(record, key) {
  if (key === "image") {
    return record.image
      ? el("img", { class: "thumb", src: record.image, alt: "", loading: "lazy" })
      : el("span", { style: "opacity:.5;font-size:13px" }, "—");
  }
  if (key === "featured") {
    return record.featured
      ? el("span", { title: "Shown on the home page" }, "✓ Home")
      : el("span", { style: "opacity:.45" }, "—");
  }
  if (key === "price" && typeof record.price === "number") {
    return el("span", {}, "KSh " + record.price.toLocaleString("en-KE"));
  }
  const value = record[key];
  const text = value == null ? "—" : String(value);
  return el("span", {}, text.length > 74 ? text.slice(0, 74) + "…" : text);
}

function render() {
  const visible = filter
    ? records.filter((r) => JSON.stringify(r).toLowerCase().includes(filter))
    : records;

  const search = el("input", {
    type: "search", placeholder: `Search ${schema.label.toLowerCase()}…`,
    value: filter, style: "max-width:280px",
    onInput: (event) => { filter = event.target.value.trim().toLowerCase(); render(); }
  });

  const toolbar = el("div", { class: "jts-actions", style: "margin-bottom:16px" },
    search,
    el("span", { class: "spacer" }),
    el("a", { class: "jts-btn", href: `edit.html?c=${name}` },
      "Add a " + schema.singular));

  if (!records.length) {
    host.replaceChildren(toolbar);
    showEmptyState();
    return;
  }

  const rows = visible.map((record) => el("tr", {},
    ...schema.columns.map((key) => el("td", {}, cell(record, key))),
    el("td", { class: "actions" },
      el("a", {
        class: "jts-btn jts-btn--ghost jts-btn--small",
        href: publicUrl(record), target: "_blank", rel: "noopener"
      }, "View"),
      " ",
      el("a", {
        class: "jts-btn jts-btn--small",
        href: `edit.html?c=${name}&id=${encodeURIComponent(record.id)}`
      }, "Edit"),
      " ",
      el("button", {
        class: "jts-btn jts-btn--danger jts-btn--small", type: "button",
        onClick: () => remove(record)
      }, "Delete"))));

  const table = el("div", { class: "jts-table-wrap" },
    el("table", { class: "jts-table" },
      el("thead", {}, el("tr", {},
        ...schema.columns.map((key) => el("th", {},
          key === "image" ? "Photo" : key.charAt(0).toUpperCase() + key.slice(1))),
        el("th", { style: "text-align:right" }, "Actions"))),
      el("tbody", {}, ...rows)));

  host.replaceChildren(
    toolbar,
    el("div", { class: "jts-card", style: "padding:0;overflow:hidden" },
      visible.length
        ? table
        : el("div", { class: "jts-state" },
          el("h3", {}, "Nothing matches"),
          el("p", {}, `No ${schema.label.toLowerCase()} match “${filter}”.`),
          el("button", {
            class: "jts-btn jts-btn--ghost", type: "button",
            onClick: () => { filter = ""; render(); }
          }, "Clear the search"))),
    el("p", { style: "font-size:13px" },
      `${visible.length} of ${records.length} shown. ` +
      "Records are ordered by the sort order field, then by name."));

  /* Keep the caret where it was after a re-render. */
  if (filter) { search.focus(); search.setSelectionRange(search.value.length, search.value.length); }
}

function showEmptyState() {
  const card = el("div", { class: "jts-card" },
    el("div", { class: "jts-state" },
      el("h3", {}, `No ${schema.label.toLowerCase()} yet`),
      el("p", {}, schema.blurb + " Nothing has been added to Firestore, so the " +
        "site is showing the bundled content for this section."),
      el("div", { class: "jts-actions", style: "justify-content:center" },
        el("a", { class: "jts-btn", href: `edit.html?c=${name}` },
          "Add a " + schema.singular),
        el("a", { class: "jts-btn jts-btn--ghost", href: "dashboard.html" },
          "Seed from the bundled content"))));
  host.appendChild(card);
}

async function remove(record) {
  const label = record.name || record.title || record.question || record.id;
  if (!confirmDelete(label)) { return; }
  try {
    await deleteRecord(name, record.id);
    records = records.filter((r) => r.id !== record.id);
    toast(`Deleted "${label}".`, "ok");
    render();
  } catch (err) {
    toast("Could not delete: " + err.message, "error");
  }
}

async function load() {
  showLoading(host, `Loading ${schema.label.toLowerCase()}…`);
  try {
    records = await listRecords(name);
    render();
  } catch (err) {
    showError(host, err, load);
  }
}

load();
