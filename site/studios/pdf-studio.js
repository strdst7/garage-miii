/* Garage Miii — PDF Converter: PDFium (Chrome's PDF engine) compiled to WebAssembly.
   Inspect documents, render pages to images, extract text — and pack images into a new PDF.
   Everything runs in this tab, and what it produces lands on the desktop (GMFS). */
import { pdfInfo, pdfText, pdfRender, decodeImage, encodeImage } from "../wasm/gm-wasm.js";
import { P as PDFDocument } from "../_astro/vendor-pdf-lib.DaOZxQLy.js";

const $ = (s, r = document) => r.querySelector(s);
const fmtBytes = (n) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`);
const fs = () => window.GMFS || null;

const input = $("#st-file"), drop = $("#st-drop");
const empty = $("#st-empty"), docBox = $("#st-doc"), metaBox = $("#st-meta"), pagesBox = $("#st-pages");
const fmtSel = $("#st-format"), scaleSel = $("#st-scale"), quality = $("#st-quality"), qOut = $("#st-quality-out");
const renderBtn = $("#st-render"), textBtn = $("#st-text"), dlTextBtn = $("#st-dltext");
const textBox = $("#st-textout"), alertBox = $("#st-alert"), status = $("#st-status");
const fromImg = $("#st-fromimg"), imgList = $("#st-imglist"), buildBtn = $("#st-buildpdf"),
  clearImgsBtn = $("#st-clearimgs"), pageSizeSel = $("#st-pagesize"), marginSel = $("#st-margin"),
  marginOut = $("#st-margin-out"), buildStatus = $("#st-buildstatus");

let pdf = null; // {name, size, bytes, info}
let rendered = [];
let images = []; // {id, file, url}
let imgUid = 0;

function mirror() {
  qOut.textContent = quality.value;
  marginOut.textContent = marginSel.value;
  const noQ = fmtSel.value === "png";
  quality.disabled = noQ;
}
fmtSel.addEventListener("change", mirror);
quality.addEventListener("input", mirror);
marginSel.addEventListener("input", mirror);
mirror();

/* ---------- file input ---------- */
input.addEventListener("change", () => { handleFiles(input.files); input.value = ""; });
drop.addEventListener("click", () => input.click());
drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("is-over"); }));
["dragleave"].forEach((ev) => drop.addEventListener(ev, () => drop.classList.remove("is-over")));
drop.addEventListener("drop", (e) => {
  e.preventDefault();
  e.stopPropagation();
  drop.classList.remove("is-over");
  handleFiles(e.dataTransfer.files);
});

/* the whole studio window accepts drops, so a file dragged from the desktop works anywhere */
window.addEventListener("dragover", (e) => { if (e.dataTransfer && [...e.dataTransfer.types].includes("Files")) e.preventDefault(); });
window.addEventListener("drop", (e) => {
  if (!e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) return;
  if (e.target.closest && e.target.closest("#st-drop")) return;
  e.preventDefault();
  handleFiles(e.dataTransfer.files);
});

const isPdf = (f) => /\.pdf$/i.test(f.name) || f.type === "application/pdf";
const isImage = (f) => /^image\//.test(f.type) || /\.(png|jpe?g|webp|avif|gif|bmp)$/i.test(f.name);

function handleFiles(fileList) {
  const files = [...fileList];
  if (!files.length) return;
  setAlert("");
  const pdfs = files.filter(isPdf);
  const imgs = files.filter(isImage);
  if (pdfs.length) loadFile(pdfs[0]);
  if (imgs.length) addImages(imgs);
  if (!pdfs.length && !imgs.length) setAlert("That doesn't look like a PDF or an image file.");
}

function setAlert(msg) {
  if (!msg) { alertBox.hidden = true; alertBox.textContent = ""; return; }
  alertBox.hidden = false; alertBox.textContent = msg;
}

/* ---------- images → PDF ---------- */
function addImages(files) {
  files.forEach((file) => {
    images.push({ id: ++imgUid, file, url: URL.createObjectURL(file) });
  });
  fromImg.hidden = false;
  empty.hidden = true;
  buildStatus.textContent = "";
  renderImgs();
}

function renderImgs() {
  if (!images.length) { fromImg.hidden = true; imgList.innerHTML = ""; if (!pdf) empty.hidden = false; return; }
  fromImg.hidden = false;
  imgList.innerHTML = "";
  images.forEach((im, i) => {
    const row = document.createElement("div");
    row.className = "st-imgrow";
    row.dataset.id = im.id;
    row.innerHTML = `<img src="${im.url}" alt="" class="st-imgthumb">
      <div class="st-imgmeta"><b></b><small>${fmtBytes(im.file.size)} · ${im.file.type || "image"}</small></div>
      <div class="st-imgbtns">
        <button type="button" class="st-btn is-ghost is-sm" data-act="up" title="Move up" aria-label="Move up"${i === 0 ? " disabled" : ""}>&#8593;</button>
        <button type="button" class="st-btn is-ghost is-sm" data-act="down" title="Move down" aria-label="Move down"${i === images.length - 1 ? " disabled" : ""}>&#8595;</button>
        <button type="button" class="st-btn is-ghost is-sm" data-act="del" title="Remove" aria-label="Remove">&#10005;</button>
      </div>`;
    row.querySelector("b").textContent = im.file.name;
    row.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "del") { URL.revokeObjectURL(im.url); images = images.filter((x) => x.id !== im.id); }
      else if (act === "up" && i > 0) { [images[i - 1], images[i]] = [images[i], images[i - 1]]; }
      else if (act === "down" && i < images.length - 1) { [images[i + 1], images[i]] = [images[i], images[i + 1]]; }
      renderImgs();
    });
    imgList.appendChild(row);
  });
  buildBtn.disabled = !images.length;
  clearImgsBtn.disabled = !images.length;
}

clearImgsBtn.addEventListener("click", () => {
  images.forEach((im) => URL.revokeObjectURL(im.url));
  images = [];
  renderImgs();
  buildStatus.textContent = "";
});

buildBtn.addEventListener("click", async () => {
  if (!images.length) return;
  buildBtn.disabled = true;
  setAlert("");
  const mode = pageSizeSel.value;
  const margin = +marginSel.value;
  const base = images[0].file.name.replace(/\.[^.]+$/, "") || "garage-miii";
  try {
    const doc = await PDFDocument.create();
    doc.setTitle(`${base} (Garage Miii)`);
    doc.setAuthor("Garage Miii");
    doc.setCreator("Garage Miii PDF Converter — WASM");
    doc.setProducer("Garage Miii · MozJPEG WASM + pdf-lib");
    for (let i = 0; i < images.length; i++) {
      buildStatus.textContent = `Encoding image ${i + 1} of ${images.length} with MozJPEG WASM…`;
      const im = images[i];
      const bytes = new Uint8Array(await im.file.arrayBuffer());
      const imgData = await decodeImage(bytes, im.file.type);
      const enc = await encodeImage(imgData, "jpeg", { quality: 88 });
      const jpg = await doc.embedJpg(new Uint8Array(await enc.blob.arrayBuffer()));
      if (mode === "fit") {
        const s = Math.min(1, 1200 / Math.max(imgData.width, imgData.height));
        const w = imgData.width * s, h = imgData.height * s;
        doc.addPage([w, h]).drawImage(jpg, { x: 0, y: 0, width: w, height: h });
      } else {
        const [W, H] = mode === "a4" ? [595.28, 841.89] : [612, 792];
        const maxW = Math.max(36, W - margin * 2), maxH = Math.max(36, H - margin * 2);
        const s = Math.min(maxW / imgData.width, maxH / imgData.height);
        const w = imgData.width * s, h = imgData.height * s;
        doc.addPage([W, H]).drawImage(jpg, { x: (W - w) / 2, y: (H - h) / 2, width: w, height: h });
      }
    }
    const out = await doc.save();
    const blob = new Blob([out], { type: "application/pdf" });
    const name = `${base}.pdf`;
    let savedName = name;
    if (fs()) {
      try { savedName = (await fs().save(name, blob)).name; } catch (e) { /* still downloadable below */ }
    }
    buildStatus.innerHTML = `Built <b>${escapeHtml(savedName)}</b> · ${fmtBytes(blob.size)} · ${images.length} page${images.length === 1 ? "" : "s"}${fs() ? " · saved to Desktop" : ""}. Drag it back into this window to inspect or render the pages.`;
    await loadFile(new File([blob], savedName, { type: "application/pdf" }));
  } catch (e) {
    buildStatus.textContent = "Could not build the PDF: " + (e && e.message ? e.message : e);
  }
  buildBtn.disabled = !images.length;
});

/* ---------- PDF viewer (PDFium WASM) ---------- */
async function loadFile(file) {
  if (!file) return;
  setAlert("");
  if (!isPdf(file)) { setAlert("That doesn't look like a PDF file."); return; }
  status.textContent = "Loading PDFium WebAssembly…";
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const info = await pdfInfo(bytes);
    pdf = { name: file.name, size: file.size, bytes, info };
    rendered.forEach((r) => URL.revokeObjectURL(r.url));
    rendered = [];
    empty.hidden = true;
    docBox.hidden = false;
    textBox.value = "";
    textBox.hidden = true;
    dlTextBtn.hidden = true;
    pagesBox.innerHTML = "";
    status.textContent = "";
    renderMeta();
    await renderThumbs();
  } catch (e) {
    status.textContent = "";
    const msg = String(e && e.message ? e.message : e);
    setAlert(/password/i.test(msg) ? "This PDF is password-protected. Remove the password first, then load it again." : "Could not read this PDF: " + msg);
  }
}

function renderMeta() {
  const i = pdf.info;
  const cells = [
    ["File", `${pdf.name}`],
    ["Size", fmtBytes(pdf.size)],
    ["Pages", String(i.pageCount)],
    ["Page size", i.pages[0] ? `${Math.round(i.pages[0].width)} × ${Math.round(i.pages[0].height)} pt` : "—"],
  ];
  if (i.meta.Title) cells.push(["Title", i.meta.Title]);
  if (i.meta.Author) cells.push(["Author", i.meta.Author]);
  if (i.meta.Producer) cells.push(["Producer", i.meta.Producer]);
  if (i.meta.Creator) cells.push(["Creator", i.meta.Creator]);
  metaBox.innerHTML = cells.map(([k, v]) => `<div><span>${k}</span>${escapeHtml(v)}</div>`).join("");
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

async function renderThumbs() {
  pagesBox.innerHTML = "";
  const thumbs = document.createElement("div");
  thumbs.className = "st-pages";
  pagesBox.appendChild(thumbs);
  for (let n = 0; n < pdf.info.pageCount; n++) {
    const card = document.createElement("div");
    card.className = "st-page";
    card.innerHTML = `<canvas width="150" height="200"></canvas><div class="st-page-bar"><span>Page ${n + 1}</span><span class="st-badge">WASM</span></div>`;
    thumbs.appendChild(card);
    try {
      const r = await pdfRender(pdf.bytes, n, { scale: 0.55, format: "none" });
      const cv = card.querySelector("canvas");
      cv.width = r.width; cv.height = r.height;
      cv.getContext("2d").putImageData(r.imageData, 0, 0);
    } catch (e) {
      card.querySelector("canvas").replaceWith(Object.assign(document.createElement("p"), { textContent: "—", style: "padding:20px;text-align:center;color:var(--st-soft)" }));
    }
  }
}

/* ---------- render pages to images (saved to the desktop) ---------- */
renderBtn.addEventListener("click", async () => {
  if (!pdf) return;
  setAlert("");
  rendered.forEach((r) => URL.revokeObjectURL(r.url));
  rendered = [];
  renderBtn.disabled = true;
  const fmt = fmtSel.value, scale = +scaleSel.value, q = +quality.value;
  const out = document.createElement("div");
  out.className = "st-pages";
  pagesBox.innerHTML = "";
  pagesBox.appendChild(out);
  for (let n = 0; n < pdf.info.pageCount; n++) {
    status.textContent = `Rendering page ${n + 1} of ${pdf.info.pageCount} with PDFium WASM…`;
    const card = document.createElement("div");
    card.className = "st-page";
    card.innerHTML = `<div style="display:grid;place-items:center;height:120px"><span class="st-spinner"></span></div><div class="st-page-bar"><span>Page ${n + 1}</span><span>…</span></div>`;
    out.appendChild(card);
    try {
      const r = await pdfRender(pdf.bytes, n, { scale, format: fmt, quality: q });
      const url = URL.createObjectURL(r.blob);
      const pageName = `${pdf.name.replace(/\.pdf$/i, "")}-page-${String(n + 1).padStart(2, "0")}.${r.ext}`;
      rendered.push({ url, ext: r.ext, name: pageName });
      let saved = "";
      if (fs()) {
        try { saved = (await fs().save(pageName, r.blob)).name; } catch (e) { /* ignore */ }
      }
      const img = new Image();
      img.src = url; img.alt = `Page ${n + 1}`; img.loading = "lazy";
      img.style.cssText = "width:100%;height:auto;display:block;background:#fff";
      card.firstElementChild.replaceWith(img);
      const bar = card.querySelector(".st-page-bar");
      bar.lastElementChild.textContent = `${fmtBytes(r.blob.size)} · ${r.width}×${r.height}`;
      const a = document.createElement("a");
      a.className = "st-btn is-primary is-sm";
      a.href = url; a.download = pageName; a.textContent = "Download";
      a.style.cssText = "margin:8px;height:30px;font-size:11.5px";
      card.appendChild(a);
      if (saved) {
        const tag = document.createElement("span");
        tag.className = "st-onsaved";
        tag.textContent = "✓ saved to Desktop";
        tag.style.margin = "0 8px 8px";
        card.appendChild(tag);
      }
    } catch (e) {
      card.innerHTML = `<div class="st-page-bar"><span>Page ${n + 1} failed</span></div>`;
    }
  }
  renderBtn.disabled = false;
  status.textContent = `Done — ${rendered.length} page image${rendered.length === 1 ? "" : "s"} rendered locally with PDFium ${fmt.toUpperCase()}${fs() ? " and saved to the desktop" : ""}.`;
});

/* ---------- text extraction (saved to the desktop as .txt) ---------- */
textBtn.addEventListener("click", async () => {
  if (!pdf) return;
  setAlert("");
  textBtn.disabled = true;
  status.textContent = "Extracting text with PDFium WASM…";
  try {
    const pages = await pdfText(pdf.bytes);
    const text = pages.map((p) => `--- Page ${p.number + 1} ---\n${p.text.trim()}`).join("\n\n");
    textBox.value = text;
    textBox.hidden = false;
    dlTextBtn.hidden = false;
    let saved = false;
    if (fs() && text.trim()) {
      try {
        await fs().save(pdf.name.replace(/\.pdf$/i, "") + ".txt", new Blob([text], { type: "text/plain" }));
        saved = true;
      } catch (e) { /* ignore */ }
    }
    status.textContent = `Extracted ${pages.length} page${pages.length === 1 ? "" : "s"} of text${saved ? " — saved to the desktop as .txt" : ""}.`;
    if (!text.replace(/--- Page \d+ ---/g, "").trim()) {
      setAlert("No selectable text found — this PDF is probably scanned images. Render the pages to images instead.");
    }
  } catch (e) {
    setAlert("Text extraction failed: " + (e && e.message ? e.message : e));
  }
  textBtn.disabled = false;
});

dlTextBtn.addEventListener("click", () => {
  const blob = new Blob([textBox.value], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = pdf.name.replace(/\.pdf$/i, "") + ".txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
});

/* a file picked or dropped before this module finished loading is still picked up */
if (input.files && input.files.length) handleFiles(input.files);
