/* Garage Miii — WebAssembly codecs.
   Image: mozjpeg (JPEG), libwebp (WebP), oxipng/squoosh (PNG), libavif (AVIF) via jSquash.
   PDF: PDFium (Google's Chrome PDF engine) compiled to WebAssembly via @hyzyla/pdfium.
   Every codec runs inside the browser tab; no bytes leave the device. */

const IMG = new URL("./jsquash/", import.meta.url);
const PDF = new URL("./pdfium/", import.meta.url);

let modules = {};
async function jpegEnc() { return (modules.jpeg ??= await import(new URL("jpeg/encode.js", IMG).href)).default; }
async function webpEnc() { return (modules.webp ??= await import(new URL("webp/encode.js", IMG).href)).default; }
async function pngEnc() { return (modules.png ??= await import(new URL("png/encode.js", IMG).href)).default; }
async function avifEnc() { return (modules.avif ??= await import(new URL("avif/encode.js", IMG).href)).default; }

export const MIME = {
  jpeg: "image/jpeg",
  webp: "image/webp",
  png: "image/png",
  avif: "image/avif",
};
export const EXT = { jpeg: "jpg", webp: "webp", png: "png", avif: "avif" };

/** Normalise anything drawable (ImageBitmap, HTMLImageElement, canvas) into ImageData. */
export function toImageData(src, width, height) {
  const w = width || src.width || src.naturalWidth;
  const h = height || src.height || src.naturalHeight;
  const c = new OffscreenCanvas(w, h);
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(src, 0, 0, w, h);
  return ctx.getImageData(0, 0, w, h);
}

/** Resize an ImageData with the browser's bicubic resampler (high quality). */
export function resizeImageData(imageData, maxSide) {
  const { width: w0, height: h0 } = imageData;
  const scale = Math.min(1, maxSide / Math.max(w0, h0));
  if (scale >= 1) return imageData;
  const w = Math.max(1, Math.round(w0 * scale));
  const h = Math.max(1, Math.round(h0 * scale));
  const src = new OffscreenCanvas(w0, h0);
  src.getContext("2d").putImageData(imageData, 0, 0);
  const dst = new OffscreenCanvas(w, h);
  const ctx = dst.getContext("2d", { willReadFrequently: true });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, 0, 0, w, h);
  return ctx.getImageData(0, 0, w, h);
}

/** Decode a file's bytes to a full-resolution ImageData (via createImageBitmap). */
export async function decodeImage(bytes, mime) {
  const blob = new Blob([bytes], mime ? { type: mime } : undefined);
  const bmp = await createImageBitmap(blob);
  try {
    return toImageData(bmp);
  } finally {
    bmp.close?.();
  }
}

/**
 * Encode ImageData with a WASM codec.
 * @param {{data: Uint8ClampedArray, width: number, height: number}} imageData
 * @param {"jpeg"|"webp"|"png"|"avif"} format
 * @param {{quality?: number, lossless?: boolean, effort?: number}} [opts]
 * @returns {Promise<{blob: Blob, mime: string, ext: string, codec: string}>}
 */
export async function encodeImage(imageData, format, opts = {}) {
  const q = Math.min(100, Math.max(1, Math.round(opts.quality ?? 75)));
  const data = { data: imageData.data, width: imageData.width, height: imageData.height, colorSpace: "srgb" };
  let buf, codec;
  if (format === "jpeg") {
    const enc = await jpegEnc();
    buf = await enc(data, { quality: q });
    codec = "mozjpeg";
  } else if (format === "webp") {
    const enc = await webpEnc();
    buf = await enc(data, { quality: q, lossless: opts.lossless ? 1 : 0, method: opts.effort ?? 4 });
    codec = "libwebp";
  } else if (format === "png") {
    const enc = await pngEnc();
    buf = await enc(new ImageData(imageData.data, imageData.width, imageData.height), { bitDepth: 8 });
    codec = "squoosh-png";
  } else if (format === "avif") {
    const enc = await avifEnc();
    buf = await enc(data, { quality: q, speed: opts.effort ?? 6 });
    codec = "libavif";
  } else {
    throw new Error("Unsupported format: " + format);
  }
  return { blob: new Blob([buf], { type: MIME[format] }), mime: MIME[format], ext: EXT[format], codec };
}

/* ------------------------------ PDF (PDFium) ------------------------------ */

let pdfLibPromise;
async function pdfLib() {
  if (!pdfLibPromise) {
    pdfLibPromise = import(new URL("index.esm.browser.js", PDF).href).then(({ PDFiumLibrary }) =>
      PDFiumLibrary.init({ wasmUrl: new URL("pdfium.wasm", PDF).href })
    );
  }
  return pdfLibPromise;
}

export async function pdfInfo(bytes, password) {
  const lib = await pdfLib();
  const doc = await lib.loadDocument(bytes, password);
  try {
    const meta = {};
    for (const tag of ["Title", "Author", "Subject", "Keywords", "Creator", "Producer", "CreationDate", "ModDate"]) {
      const v = doc.getMetaText(tag);
      if (v) meta[tag] = v;
    }
    const pages = [];
    for (const page of doc.pages()) {
      const size = page.getOriginalSize();
      pages.push({ number: page.number, width: size.originalWidth, height: size.originalHeight });
      page.close();
    }
    return { pageCount: doc.getPageCount(), meta, pages };
  } finally {
    doc.destroy();
  }
}

export async function pdfText(bytes, password) {
  const lib = await pdfLib();
  const doc = await lib.loadDocument(bytes, password);
  try {
    const out = [];
    for (const page of doc.pages()) {
      out.push({ number: page.number, text: page.getText() });
      page.close();
    }
    return out;
  } finally {
    doc.destroy();
  }
}

/**
 * Render a PDF page with PDFium WASM and optionally re-encode it with a WASM image codec.
 * @returns {Promise<{imageData: ImageData, width: number, height: number, blob?: Blob, ext?: string}>}
 */
export async function pdfRender(bytes, pageIndex, { scale = 2, format = "png", quality = 80, password } = {}) {
  const lib = await pdfLib();
  const doc = await lib.loadDocument(bytes, password);
  try {
    const page = doc.getPage(pageIndex);
    const res = await page.render({ scale, colorSpace: "RGBA" });
    const imageData = new ImageData(new Uint8ClampedArray(res.data), res.width, res.height);
    page.close();
    if (format === "none") return { imageData, width: res.width, height: res.height };
    const enc = await encodeImage(imageData, format, { quality });
    return { imageData, width: res.width, height: res.height, blob: enc.blob, ext: enc.ext, mime: enc.mime, codec: enc.codec };
  } finally {
    doc.destroy();
  }
}
