/* The company profile. One Firestore document, edited with the same
   generated form as everything else. */

import { requireUser } from "./auth.js";
import { getSite, saveSite, sizeOf, strip, DOC_BUDGET } from "../../../assets/js/firebase/store.js";
import { SITE_SCHEMA } from "./schema.js";
import { buildForm } from "./form.js";
import { buildShell, showLoading, showError, el, toast, formatBytes } from "./ui.js";

const user = await requireUser();
const host = buildShell({
  page: "settings",
  title: SITE_SCHEMA.label,
  subtitle: SITE_SCHEMA.blurb,
  user
});

async function load() {
  showLoading(host, "Loading the company profile…");

  let site;
  try {
    site = await getSite();
  } catch (err) {
    showError(host, err, load);
    return;
  }

  render(site || {}, !site);
}

function render(site, missing) {
  const sizeNote = el("span", {});
  const form = buildForm(SITE_SCHEMA.fields, site, {
    onSizeChange: () => queueMicrotask(updateSize)
  });

  function updateSize() {
    const size = sizeOf(strip(form.read(), "site"));
    sizeNote.textContent =
      `${formatBytes(size)} of the ${formatBytes(DOC_BUDGET)} Firestore allows`;
  }

  const save = el("button", { class: "jts-btn", type: "submit" }, "Save");

  const node = el("form", {
    onSubmit: async (event) => {
      event.preventDefault();

      const missingFields = form.validate();
      if (missingFields.length) {
        toast("Still needed: " + missingFields.join(", "), "error");
        return;
      }

      save.disabled = true;
      save.textContent = "Saving…";
      try {
        await saveSite(form.read());
        toast("Company profile saved.", "ok");
      } catch (err) {
        toast(err.message, "error");
      } finally {
        save.disabled = false;
        save.textContent = "Save";
      }
    }
  },
    missing
      ? el("div", { class: "jts-note" },
        "There is no company profile in Firestore yet, so the site is using " +
        "the details bundled in ", el("code", {}, "assets/js/data.js"), ". " +
        "Saving this form creates it. The fields below are blank, not the " +
        "current values — seed from the dashboard if you would rather " +
        "start from what the site already shows.")
      : null,

    el("div", { class: "jts-card" }, form.node),

    el("div", { class: "jts-card" },
      el("div", { class: "jts-actions" },
        save,
        el("a", { class: "jts-btn jts-btn--ghost", href: "dashboard.html" }, "Back")),
      el("p", { style: "margin:12px 0 0;font-size:13px" },
        "The footer address line and the contact page map are both built " +
        "from the office fields, so correcting them here corrects them " +
        "everywhere. Document size: ", sizeNote)));

  host.replaceChildren(node);
  node.addEventListener("input", () => queueMicrotask(updateSize));
  node.addEventListener("change", () => queueMicrotask(updateSize));
  updateSize();
}

load();
