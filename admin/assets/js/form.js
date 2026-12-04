/* ==========================================================================
   Form builder
   ==========================================================================

   Turns a schema field list into inputs, and reads the values back out in
   the same shape. Every control is built the same way - a node plus a read()
   - so groups, lists and repeating rows nest without special cases.

   Empty strings are dropped on read rather than stored. A record that has
   never had a strapline should not carry `strapline: ""`, because the
   renderer treats an empty string and a missing field differently in a few
   places, and because it keeps the documents small.
   ========================================================================== */

import { el, toast, formatBytes } from "./ui.js";
import { prepareImage, describe, isDataUri, imageBytes, IMAGE_BUDGET } from "./images.js";
import { BLOCK_TYPES } from "./schema.js";

let uid = 0;
const nextId = () => "f" + (++uid);

function clean(value) {
  if (value === "" || value === null || value === undefined) { return undefined; }
  return value;
}

/* ------------------------------------------------------------------
   Individual controls
   ------------------------------------------------------------------ */

function textControl(def, value) {
  const id = nextId();
  const tag = def.type === "textarea" ? "textarea" : "input";
  const input = el(tag, {
    id,
    class: "jts-input",
    type: def.type === "textarea" ? null : (def.type === "date" ? "date" : "text"),
    placeholder: def.placeholder || null,
    required: def.required || null
  });
  input.value = value == null ? "" : String(value);

  return {
    node: wrap(def, id, input),
    read: () => clean(input.value.trim()),
    focusInvalid: () => (def.required && !input.value.trim()) ? input : null
  };
}

function numberControl(def, value) {
  const id = nextId();
  const input = el("input", {
    id, type: "number", step: "any",
    placeholder: def.placeholder || null,
    required: def.required || null
  });
  input.value = value == null ? "" : String(value);

  return {
    node: wrap(def, id, input),
    read: () => {
      const raw = input.value.trim();
      if (raw === "") { return undefined; }
      const num = Number(raw);
      return Number.isFinite(num) ? num : undefined;
    },
    focusInvalid: () => (def.required && input.value.trim() === "") ? input : null
  };
}

function checkboxControl(def, value) {
  const id = nextId();
  const input = el("input", { id, type: "checkbox" });
  input.checked = !!value;

  const node = el("div", { class: "jts-field" },
    el("div", { class: "jts-check" }, input, el("label", { for: id }, def.label)),
    def.help ? el("div", { class: "help" }, def.help) : null);

  return { node, read: () => input.checked || undefined };
}

function selectControl(def, value, ctx) {
  const id = nextId();
  const select = el("select", { id });

  if (def.allowEmpty !== undefined || !def.required) {
    select.appendChild(el("option", { value: "" },
      typeof def.allowEmpty === "string" ? def.allowEmpty : "—"));
  }

  const options = def.optionsFrom
    ? (ctx.lookups?.[def.optionsFrom] || [])
    : (def.options || []).map((o) => (typeof o === "string" ? { id: o, label: o } : o));

  options.forEach((opt) => {
    select.appendChild(el("option", { value: opt.id }, opt.label));
  });

  select.value = value == null ? "" : String(value);
  /* A destination that has since been deleted would otherwise vanish
     silently from the dropdown, quietly unlinking the package. */
  if (value && select.value !== String(value)) {
    select.appendChild(el("option", { value: String(value) }, String(value) + " (missing)"));
    select.value = String(value);
  }

  return { node: wrap(def, id, select), read: () => clean(select.value) };
}

function imageControl(def, value, ctx) {
  const id = nextId();
  let current = value || "";

  const preview = el("div", { class: "jts-image__preview" });
  const meter = el("div", { class: "jts-meter" }, el("span", {}));
  const meterFill = meter.firstChild;
  const note = el("div", { class: "jts-image__meter" });

  const pathInput = el("input", {
    type: "text", id,
    placeholder: "assets/img/jts/example.jpg"
  });

  const file = el("input", {
    type: "file", accept: "image/*",
    style: "display:none"
  });

  function paint() {
    if (current) {
      preview.replaceChildren(el("img", { src: current, alt: "" }));
    } else {
      preview.replaceChildren(el("span", {}, "No photo"));
    }

    pathInput.value = isDataUri(current) ? "" : current;
    pathInput.disabled = isDataUri(current);
    pathInput.placeholder = isDataUri(current)
      ? "Uploaded image in use"
      : "assets/img/jts/example.jpg";

    const bytes = imageBytes(current);
    const pct = Math.min(100, Math.round((bytes / IMAGE_BUDGET) * 100));
    meterFill.style.width = (current && isDataUri(current) ? pct : 0) + "%";
    meter.className = "jts-meter" + (pct > 100 ? " is-over" : pct > 80 ? " is-warn" : "");

    if (!current) {
      note.textContent = "No image set.";
    } else if (isDataUri(current)) {
      note.textContent = `Uploaded image, ${formatBytes(bytes)} of the ` +
        `${formatBytes(IMAGE_BUDGET)} allowed per picture.`;
    } else {
      note.textContent = "Using a file already in the site’s assets folder.";
    }
    ctx.onSizeChange && ctx.onSizeChange();
  }

  file.addEventListener("change", async () => {
    const chosen = file.files && file.files[0];
    if (!chosen) { return; }
    note.textContent = "Resizing…";
    try {
      const out = await prepareImage(chosen, { maxEdge: def.maxEdge || 1600 });
      current = out.dataUrl;
      paint();
      note.textContent = describe(out) + ".";
      toast("Image ready. Remember to save.", "ok");
    } catch (err) {
      paint();
      note.textContent = err.message;
      toast(err.message, "error");
    } finally {
      file.value = "";
    }
  });

  pathInput.addEventListener("input", () => {
    if (isDataUri(current)) { return; }
    current = pathInput.value.trim();
    if (current) { preview.replaceChildren(el("img", { src: current, alt: "" })); }
  });

  const node = el("div", { class: "jts-field" },
    el("label", { for: id }, def.label),
    el("div", { class: "jts-image" },
      preview,
      el("div", { class: "jts-image__side" },
        el("div", { class: "jts-actions", style: "margin-bottom:10px" },
          el("button", {
            type: "button", class: "jts-btn jts-btn--small",
            onClick: () => file.click()
          }, "Upload a photo"),
          el("button", {
            type: "button", class: "jts-btn jts-btn--ghost jts-btn--small",
            onClick: () => { current = ""; paint(); }
          }, "Remove")),
        file,
        pathInput,
        meter,
        note)),
    def.help ? el("div", { class: "help" }, def.help) : null);

  paint();

  return { node, read: () => clean(current) };
}

/* A list of plain strings: highlights, inclusions, paragraphs. */
function listControl(def, value, ctx) {
  const items = el("div", {});
  const rows = [];

  function addRow(text = "") {
    /* A textarea has no `type`, so only the input gets one. */
    const input = def.multiline
      ? el("textarea", { rows: "4" })
      : el("input", { type: "text" });
    input.value = text;

    const row = el("div", { class: "jts-repeat__item" },
      el("div", { class: "jts-repeat__bar" },
        el("strong", {}, def.itemLabel || "Entry"),
        el("span", { class: "spacer" }),
        el("button", {
          type: "button", class: "jts-btn jts-btn--ghost jts-btn--small",
          onClick: () => move(row, -1)
        }, "↑"),
        el("button", {
          type: "button", class: "jts-btn jts-btn--ghost jts-btn--small",
          onClick: () => move(row, 1)
        }, "↓"),
        el("button", {
          type: "button", class: "jts-btn jts-btn--danger jts-btn--small",
          onClick: () => { row.remove(); rows.splice(rows.indexOf(entry), 1); }
        }, "Remove")),
      input);

    const entry = { row, read: () => clean(input.value.trim()) };
    rows.push(entry);
    items.appendChild(row);
  }

  function move(row, delta) {
    const i = rows.findIndex((r) => r.row === row);
    const j = i + delta;
    if (i < 0 || j < 0 || j >= rows.length) { return; }
    rows.splice(j, 0, rows.splice(i, 1)[0]);
    items.replaceChildren(...rows.map((r) => r.row));
  }

  (Array.isArray(value) ? value : []).forEach((v) => addRow(v));

  const node = el("fieldset", { class: "jts-fieldset" },
    el("legend", {}, def.label),
    def.help ? el("div", { class: "help", style: "margin-bottom:10px" }, def.help) : null,
    items,
    el("button", {
      type: "button", class: "jts-btn jts-btn--ghost jts-btn--small",
      onClick: () => addRow("")
    }, "Add " + (def.itemLabel || "entry").toLowerCase()));

  return {
    node,
    read: () => {
      const out = rows.map((r) => r.read()).filter((v) => v !== undefined);
      return out.length ? out : undefined;
    }
  };
}

/* A list of objects: facts, itinerary days, FAQs, social links. */
function objectListControl(def, value, ctx) {
  const items = el("div", {});
  const rows = [];

  function addRow(record = {}) {
    const built = def.fields.map((f) => control(f, record[f.name], ctx));

    const row = el("div", { class: "jts-repeat__item" },
      el("div", { class: "jts-repeat__bar" },
        el("strong", {}, def.itemLabel || "Item"),
        el("span", { class: "spacer" }),
        el("button", {
          type: "button", class: "jts-btn jts-btn--ghost jts-btn--small",
          onClick: () => move(row, -1)
        }, "↑"),
        el("button", {
          type: "button", class: "jts-btn jts-btn--ghost jts-btn--small",
          onClick: () => move(row, 1)
        }, "↓"),
        el("button", {
          type: "button", class: "jts-btn jts-btn--danger jts-btn--small",
          onClick: () => { row.remove(); rows.splice(rows.indexOf(entry), 1); }
        }, "Remove")),
      ...built.map((b) => b.node));

    const entry = {
      row,
      read: () => {
        const out = {};
        def.fields.forEach((f, i) => {
          const v = built[i].read();
          if (v !== undefined) { out[f.name] = v; }
        });
        return Object.keys(out).length ? out : undefined;
      }
    };

    rows.push(entry);
    items.appendChild(row);
  }

  function move(row, delta) {
    const i = rows.findIndex((r) => r.row === row);
    const j = i + delta;
    if (i < 0 || j < 0 || j >= rows.length) { return; }
    rows.splice(j, 0, rows.splice(i, 1)[0]);
    items.replaceChildren(...rows.map((r) => r.row));
  }

  (Array.isArray(value) ? value : []).forEach((v) => addRow(v));

  const node = el("fieldset", { class: "jts-fieldset" },
    el("legend", {}, def.label),
    def.help ? el("div", { class: "help", style: "margin-bottom:10px" }, def.help) : null,
    items,
    el("button", {
      type: "button", class: "jts-btn jts-btn--ghost jts-btn--small",
      onClick: () => addRow({})
    }, "Add " + (def.itemLabel || "item").toLowerCase()));

  return {
    node,
    read: () => {
      const out = rows.map((r) => r.read()).filter(Boolean);
      return out.length ? out : undefined;
    }
  };
}

/* The journal article: an ordered list of typed blocks. */
function blocksControl(def, value, ctx) {
  const items = el("div", {});
  const rows = [];

  function addRow(block = { type: "text" }) {
    const type = el("select", {});
    BLOCK_TYPES.forEach((t) => type.appendChild(el("option", { value: t.value }, t.label)));
    type.value = block.type || "text";

    const body = el("div", {});
    let built = {};

    function paintBody() {
      if (type.value === "image") {
        built = {
          src: control({ name: "src", label: "Image", type: "image" }, block.src, ctx),
          alt: control({ name: "alt", label: "Description", type: "text" }, block.alt, ctx)
        };
        body.replaceChildren(built.src.node, built.alt.node);
      } else if (type.value === "quote") {
        built = {
          text: control({ name: "text", label: "Quote", type: "textarea" }, block.text, ctx),
          author: control({ name: "author", label: "Attributed to", type: "text" }, block.author, ctx)
        };
        body.replaceChildren(built.text.node, built.author.node);
      } else {
        built = {
          text: control({
            name: "text",
            label: type.value === "heading" ? "Heading" : "Paragraph",
            type: type.value === "heading" ? "text" : "textarea"
          }, block.text, ctx)
        };
        body.replaceChildren(built.text.node);
      }
    }

    type.addEventListener("change", () => { block = { type: type.value }; paintBody(); });
    paintBody();

    const row = el("div", { class: "jts-repeat__item" },
      el("div", { class: "jts-repeat__bar" },
        type,
        el("span", { class: "spacer" }),
        el("button", {
          type: "button", class: "jts-btn jts-btn--ghost jts-btn--small",
          onClick: () => move(row, -1)
        }, "↑"),
        el("button", {
          type: "button", class: "jts-btn jts-btn--ghost jts-btn--small",
          onClick: () => move(row, 1)
        }, "↓"),
        el("button", {
          type: "button", class: "jts-btn jts-btn--danger jts-btn--small",
          onClick: () => { row.remove(); rows.splice(rows.indexOf(entry), 1); }
        }, "Remove")),
      body);

    const entry = {
      row,
      read: () => {
        const out = { type: type.value };
        Object.keys(built).forEach((key) => {
          const v = built[key].read();
          if (v !== undefined) { out[key] = v; }
        });
        /* A block with nothing in it is noise, not content. */
        if (out.type === "image" ? !out.src : !out.text) { return undefined; }
        return out;
      }
    };

    rows.push(entry);
    items.appendChild(row);
  }

  function move(row, delta) {
    const i = rows.findIndex((r) => r.row === row);
    const j = i + delta;
    if (i < 0 || j < 0 || j >= rows.length) { return; }
    rows.splice(j, 0, rows.splice(i, 1)[0]);
    items.replaceChildren(...rows.map((r) => r.row));
  }

  (Array.isArray(value) ? value : []).forEach((v) => addRow(v));

  const node = el("fieldset", { class: "jts-fieldset" },
    el("legend", {}, def.label),
    def.help ? el("div", { class: "help", style: "margin-bottom:10px" }, def.help) : null,
    items,
    el("button", {
      type: "button", class: "jts-btn jts-btn--ghost jts-btn--small",
      onClick: () => addRow({ type: "text" })
    }, "Add block"));

  return {
    node,
    read: () => {
      const out = rows.map((r) => r.read()).filter(Boolean);
      return out.length ? out : undefined;
    }
  };
}

function groupControl(def, value, ctx) {
  const built = def.fields.map((f) => control(f, (value || {})[f.name], ctx));

  const node = el("fieldset", { class: "jts-fieldset" },
    el("legend", {}, def.label),
    def.help ? el("div", { class: "help", style: "margin-bottom:12px" }, def.help) : null,
    ...built.map((b) => b.node));

  return {
    node,
    read: () => {
      const out = {};
      def.fields.forEach((f, i) => {
        const v = built[i].read();
        if (v !== undefined) { out[f.name] = v; }
      });
      return Object.keys(out).length ? out : undefined;
    }
  };
}

function wrap(def, id, input) {
  return el("div", { class: "jts-field" },
    el("label", { for: id }, def.label + (def.required ? " *" : "")),
    input,
    def.help ? el("div", { class: "help" }, def.help) : null);
}

export function control(def, value, ctx = {}) {
  switch (def.type) {
    case "number": return numberControl(def, value);
    case "checkbox": return checkboxControl(def, value);
    case "select": return selectControl(def, value, ctx);
    case "image": return imageControl(def, value, ctx);
    case "list": return listControl(def, value, ctx);
    case "objectList": return objectListControl(def, value, ctx);
    case "blocks": return blocksControl(def, value, ctx);
    case "group": return groupControl(def, value, ctx);
    default: return textControl(def, value);
  }
}

/* ------------------------------------------------------------------
   Whole form
   ------------------------------------------------------------------ */

export function buildForm(fields, value = {}, ctx = {}) {
  const built = fields.map((f) => control(f, value[f.name], ctx));
  const node = el("div", {}, ...built.map((b) => b.node));

  return {
    node,
    read() {
      const out = {};
      fields.forEach((f, i) => {
        const v = built[i].read();
        if (v !== undefined) { out[f.name] = v; }
      });
      return out;
    },
    validate() {
      const missing = [];
      fields.forEach((f, i) => {
        if (!f.required) { return; }
        if (built[i].read() === undefined) { missing.push(f.label); }
      });
      return missing;
    }
  };
}
