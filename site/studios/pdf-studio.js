/* Garage Miii — PDF Studio: PDFium (Chrome's PDF engine) compiled to WebAssembly.
   Inspect documents, render pages to images, extract text — all in the browser. */
import { pdfInfo, pdfText, pdfRender } from "../wasm/gm-wasm.js";

const $ = (s, r = document) => r.querySelector(s);
const fmtBytes = (n) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`);

const input = $("#st-file"), drop = $("#st-drop");
const empty = $("#st-empty"), docBox = $("#st-doc"), metaBox = $("#st-meta"), pagesBox = $("#st-pages");
const fmtSel = $("#st-format"), scaleSel = $("#st-scale"), quality = $("#st-quality"), qOut = $("#st-quality-out");
const renderBtn = $("#st-render"), textBtn = $("#st-text"), dlTextBtn = $("#st-dltext");
const textBox = $("#st-textout"), alertBox = $("#st-alert"), status = $("#st-status");

let pdf = null; // {name, size, bytes, info}
let rendered = [];

function mirror() {
  qOut.textContent = quality.value;
  const noQ = fmtSel.value === "png";
  quality.disabled = noQ;
}
fmtSel.addEventListener("change", mirror);
quality.addEventListener("input", mirror);
mirror();

/* ---------- file input ---------- */
input.addEventListener("change", () => loadFile(input.files[0]));
drop.addEventListener("click", () => input.click());
drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("is-over"); }));
["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("is-over"); }));
drop.addEventListener("drop", (e) => loadFile(e.dataTransfer.files[0]));

function setAlert(msg) {
  if (!msg) { alertBox.hidden = true; alertBox.textContent = ""; return; }
  alertBox.hidden = false; alertBox.textContent = msg;
}

async function loadFile(file) {
  if (!file) return;
  setAlert("");
  if (!/pdf$/i.test(file.name) && file.type !== "application/pdf") { setAlert("That doesn't look like a PDF file."); return; }
  status.textContent = "Loading PDFium WebAssembly…";
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const info = await pdfInfo(bytes);
    pdf = { name: file.name, size: file.size, bytes, info };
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
    ["Page size", i.pages[0] ? `${i.pages[0].width} × ${i.pages[0].height} pt` : "—"],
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

/* ---------- page thumbnails (PDFium WASM) ---------- */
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

/* ---------- render pages to images ---------- */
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
      rendered.push({ url, ext: r.ext, name: `${pdf.name.replace(/\.pdf$/i, "")}-page-${String(n + 1).padStart(2, "0")}.${r.ext}` });
      const img = new Image();
      img.src = url; img.alt = `Page ${n + 1}`; img.loading = "lazy";
      img.style.cssText = "width:100%;height:auto;display:block;background:#fff";
      card.firstElementChild.replaceWith(img);
      const bar = card.querySelector(".st-page-bar");
      bar.lastElementChild.textContent = `${fmtBytes(r.blob.size)} · ${r.width}×${r.height}`;
      const a = document.createElement("a");
      a.className = "st-btn is-primary is-sm";
      a.href = url; a.download = rendered[rendered.length - 1].name; a.textContent = "Download";
      a.style.cssText = "margin:8px;height:30px;font-size:11.5px";
      card.appendChild(a);
    } catch (e) {
      card.innerHTML = `<div class="st-page-bar"><span>Page ${n + 1} failed</span></div>`;
    }
  }
  renderBtn.disabled = false;
  status.textContent = `Done — ${rendered.length} page image${rendered.length === 1 ? "" : "s"} rendered locally with PDFium ${fmt.toUpperCase()}.`;
});

/* ---------- text extraction ---------- */
textBtn.addEventListener("click", async () => {
  if (!pdf) return;
  setAlert("");
  textBtn.disabled = true;
  status.textContent = "Extracting text with PDFium WASM…";
  try {
    const pages = await pdfText(pdf.bytes);
    textBox.value = pages.map((p) => `--- Page ${p.number + 1} ---\n${p.text.trim()}`).join("\n\n");
    textBox.hidden = false;
    dlTextBtn.hidden = false;
    status.textContent = `Extracted ${pages.length} page${pages.length === 1 ? "" : "s"} of text.`;
    if (!textBox.value.replace(/--- Page \d+ ---/g, "").trim()) {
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
