/* ==========================================================================
   Images
   ==========================================================================

   The project has no Storage bucket, so pictures are stored inside the
   Firestore document as a data URI. Firestore caps a document at 1,048,576
   bytes, and base64 costs about a third more than the bytes it encodes, so a
   picture straight off a phone - 4 MB is normal - cannot go in as it is.

   Everything an editor picks is therefore resized and re-encoded in the
   browser before it is ever stored:

     1. refuse anything that is not an image, or is absurdly large to decode
     2. scale the long edge down to `maxEdge`
     3. encode JPEG, dropping quality a step at a time until it fits
     4. if it still will not fit, shrink the dimensions and try again
     5. give up with a message that says what to do, rather than a failed
        write from the server

   JPEG is used because every picture on this site is a photograph. A PNG
   with transparency would lose it, which is why logos belong in
   assets/img/ as files and are referenced by path - the image field takes a
   path just as happily as a data URI.
   ========================================================================== */

/* Per-image budget, in bytes of the encoded data URI string. Well under the
   document budget in store.js, so the text around it always has room. */
export const IMAGE_BUDGET = 400 * 1024;

/* Refuse to even decode something this large; it is a mistake, not a photo. */
const MAX_INPUT_BYTES = 20 * 1024 * 1024;

const QUALITY_STEPS = [0.85, 0.78, 0.7, 0.62, 0.55, 0.48, 0.4];

export function isDataUri(value) {
  return typeof value === "string" && value.startsWith("data:");
}

/* What a stored value costs. A path costs its own length and nothing more. */
export function imageBytes(value) {
  if (!value) { return 0; }
  return new Blob([String(value)]).size;
}

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("That file is not an image the browser can open."));
    img.src = src;
  });
}

function encode(img, edge, quality) {
  const scale = Math.min(1, edge / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  /* JPEG has no alpha; without this, transparent corners come out black. */
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  return { dataUrl, width, height, bytes: new Blob([dataUrl]).size, quality };
}

/**
 * Turn a picked file into a data URI that will fit.
 *
 * @param {File} file
 * @param {{maxEdge?: number, budget?: number}} options
 * @returns {Promise<{dataUrl: string, bytes: number, width: number,
 *                    height: number, quality: number, from: number}>}
 */
export async function prepareImage(file, { maxEdge = 1600, budget = IMAGE_BUDGET } = {}) {
  if (!file) { throw new Error("No file chosen."); }

  if (!/^image\//.test(file.type)) {
    throw new Error("That is not an image. Choose a JPG, PNG or WebP.");
  }

  if (file.size > MAX_INPUT_BYTES) {
    throw new Error(
      `That file is ${(file.size / 1024 / 1024).toFixed(1)} MB, too large to ` +
      "process in the browser. Export it smaller and try again."
    );
  }

  const source = await readAsDataUrl(file);
  const img = await loadImage(source);

  /* Quality first: it costs less detail than shrinking does. */
  for (const edge of [maxEdge, 1280, 1024, 820, 640]) {
    for (const quality of QUALITY_STEPS) {
      const out = encode(img, edge, quality);
      if (out.bytes <= budget) {
        return Object.assign(out, { from: file.size });
      }
    }
  }

  throw new Error(
    "That image will not fit in a Firestore document even at 640 pixels. " +
    "Crop it, or save it as a JPEG before uploading."
  );
}

/* A short, readable note for under the preview. */
export function describe(result) {
  const kb = (result.bytes / 1024).toFixed(0);
  const was = result.from ? ` (from ${(result.from / 1024 / 1024).toFixed(1)} MB)` : "";
  return `${result.width}×${result.height}, ${kb} KB stored${was}`;
}
