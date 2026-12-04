/* Add or edit one record. The form is generated from schema.js, so this file
   handles only the things a generated form cannot: the document id, the
   running size against the Firestore limit, saving and deleting. */

import { requireUser } from "./auth.js";
import {
  getRecord, saveRecord, deleteRecord, listRecords,
  slug, newId, sizeOf, strip, DOC_BUDGET
} from "../../../assets/js/firebase/store.js";
import { SCHEMA } from "./schema.js";
import { buildForm } from "./form.js";
import {
  buildShell, showLoading, showError, el, toast, confirmDelete,
  formatBytes, qs
} from "./ui.js";

const name = qs("c");
const id = qs("id");
const schema = SCHEMA[name];
const user = await requireUser();

if (!schema) {
  const host = buildShell({ page: "", title: "Unknown collection", user });
  showError(host, new Error(`There is no collection called "${name}".`));
  throw new Error("unknown collection");
}

const isNew = !id;
const host = buildShell({
  page: name,
  title: isNew ? `New ${schema.singular}` : `Edit ${schema.singular}`,
  subtitle: isNew ? schema.blurb : id,
  user
});

async function load() {
  showLoading(host, "Loading…");

  let record = {};
  let lookups = {};

  try {
    if (!isNew) {
      record = await getRecord(name, id);
      if (!record) {
        showError(host, new Error(
          `There is no ${schema.singular} with the id "${id}". It may have been deleted.`));
        return;
      }
    }
    /* Packages pick a destination from a dropdown. */
    if (schema.fields.some((f) => f.optionsFrom === "destinations")) {
      lookups.destinations = (await listRecords("destinations"))
        .map((d) => ({ id: d.id, label: d.name || d.id }));
    }
  } catch (err) {
    showError(host, err, load);
    return;
  }

  render(record, lookups);
}

function render(record, lookups) {
  const sizeNote = el("span", {});

  const ctx = {
    lookups,
    onSizeChange: () => queueMicrotask(updateSize)
  };

  const form = buildForm(schema.fields, record, ctx);

  /* The readable key that appears in the page URL. The document itself is
     named with a UUID, so this can be corrected later without writing a new
     document - though any link already shared would then point at nothing. */
  const slugInput = el("input", {
    type: "text", id: "record-slug",
    placeholder: "made from the " + (schema.idFrom || "title"),
    value: record.slug || ""
  });

  const idField = el("div", { class: "jts-field" },
    el("label", { for: "record-slug" }, "Web address"),
    slugInput,
    el("div", { class: "help" },
      "What appears in the page link. Leave blank and one is made from the " +
      (schema.idFrom || "title") + ". " +
      (isNew
        ? "The document itself gets a permanent id of its own."
        : "Changing this changes the page link, so anything already shared " +
          "will stop working.")));

  function currentRecord() {
    const out = form.read();
    out.slug = slugInput.value.trim() ||
      slug(out[schema.idFrom] || out.title || out.name || out.question);
    out.id = record.id || newId();
    return out;
  }

  function updateSize() {
    const clean = strip(currentRecord(), name);
    delete clean.id;
    /* `slug` is stored, so it counts toward the document size. */
    const size = sizeOf(clean);
    const pct = Math.round((size / DOC_BUDGET) * 100);
    sizeNote.textContent =
      `${formatBytes(size)} of the ${formatBytes(DOC_BUDGET)} Firestore allows (${pct}%)`;
    sizeNote.style.color = pct > 100 ? "var(--bg-color-13)" : pct > 80 ? "var(--ribbon-color)" : "";
  }

  const save = el("button", {
    class: "jts-btn", type: "submit"
  }, isNew ? "Create" : "Save changes");

  const formNode = el("form", {
    onSubmit: async (event) => {
      event.preventDefault();

      const missing = form.validate();
      if (missing.length) {
        toast("Still needed: " + missing.join(", "), "error");
        return;
      }

      const out = currentRecord();
      if (!out.slug) {
        toast("This record needs a web address. Type one, or fill in the " +
          (schema.idFrom || "title") + ".", "error");
        slugInput.focus();
        return;
      }

      save.disabled = true;
      save.textContent = "Saving…";

      try {
        /* Two records sharing a web address would make one of them
           unreachable, so the slug has to be unique within the collection. */
        const clash = (await listRecords(name))
          .find((r) => r.slug === out.slug && r.id !== out.id);
        if (clash) {
          throw new Error(
            `Another ${schema.singular} already uses the web address ` +
            `"${out.slug}". Choose a different one.`);
        }

        await saveRecord(name, out.id, out);
        toast(isNew ? "Created." : "Saved.", "ok");
        location.href = `collection.html?c=${name}`;
      } catch (err) {
        toast(err.message, "error");
        save.disabled = false;
        save.textContent = isNew ? "Create" : "Save changes";
      }
    }
  },
    el("div", { class: "jts-card" }, idField, form.node),

    el("div", { class: "jts-card" },
      el("div", { class: "jts-actions" },
        save,
        el("a", { class: "jts-btn jts-btn--ghost", href: `collection.html?c=${name}` }, "Cancel"),
        el("span", { class: "spacer" }),
        isNew ? null : el("button", {
          class: "jts-btn jts-btn--danger", type: "button",
          onClick: async () => {
            const label = record.name || record.title || record.question || record.id;
            if (!confirmDelete(label)) { return; }
            try {
              await deleteRecord(name, record.id);
              toast(`Deleted "${label}".`, "ok");
              location.href = `collection.html?c=${name}`;
            } catch (err) {
              toast("Could not delete: " + err.message, "error");
            }
          }
        }, "Delete")),
      el("p", { style: "margin:12px 0 0;font-size:13px" },
        "Document size: ", sizeNote)));

  host.replaceChildren(formNode);

  /* Recompute the size as things are typed, so nobody discovers the limit
     only when a save is refused. */
  formNode.addEventListener("input", () => queueMicrotask(updateSize));
  formNode.addEventListener("change", () => queueMicrotask(updateSize));
  updateSize();
}

load();
