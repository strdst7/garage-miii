/* Garage Miii — Image Converter: WebAssembly image compression & conversion.
   Codecs: mozjpeg (JPEG), libwebp (WebP), squoosh-png (PNG), libavif (AVIF). All local. */
import { decodeImage, resizeImageData, encodeImage } from "../wasm/gm-wasm.js";

const $ = (s, r = document) => r.querySelector(s);
const fmtBytes = (n) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(n < 10240 ? 1 : 0)} KB` : `${(n / 1048576).toFixed(2)} MB`);

const input = $("#st-file"), drop = $("#st-drop"), list = $("#st-list"), empty = $("#st-empty");
const formatSel = $("#st-format"), quality = $("#st-quality"), qualityOut = $("#st-quality-out");
const maxSideSel = $("#st-maxside"), lossless = $("#st-lossless");
const convertBtn = $("#st-convert"), clearBtn = $("#st-clear"), dlAllBtn = $("#st-dlall");
const statCount = $("#st-stat-count"), statIn = $("#st-stat-in"), statOut = $("#st-stat-out"), statSaved = $("#st-stat-saved");
const alertBox = $("#st-alert");

let items = [];
let uid = 0;

function options() {
  return {
    format: formatSel.value,
    quality: +quality.value,
    maxSide: maxSideSel.value === "0" ? 0 : +maxSideSel.value,
    lossless: lossless.checked,
  };
}
function mirrorOptions() {
  qualityOut.textContent = quality.value;
  lossless.disabled = formatSel.value !== "webp";
  if (formatSel.value !== "webp") lossless.checked = false;
}
formatSel.addEventListener("change", () => { mirrorOptions(); markDirty(); });
quality.addEventListener("input", () => { mirrorOptions(); markDirty(); });
maxSideSel.addEventListener("change", markDirty);
lossless.addEventListener("change", markDirty);
mirrorOptions();

function markDirty() {
  items.forEach((it) => { it.out = null; });
  render();
}

/* ---------- adding files ---------- */
input.addEventListener("change", () => addFiles(input.files));
drop.addEventListener("click", () => input.click());
drop.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); } });
["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("is-over"); }));
["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("is-over"); }));
drop.addEventListener("drop", (e) => { e.preventDefault(); e.stopPropagation(); drop.classList.remove("is-over"); addFiles(e.dataTransfer.files); });

/* the whole studio window accepts drops too, so a file dragged from the desktop works anywhere */
window.addEventListener("dragover", (e) => { if (e.dataTransfer && [...e.dataTransfer.types].includes("Files")) e.preventDefault(); });
window.addEventListener("drop", (e) => {
  if (!e.dataTransfer || !e.dataTransfer.files || !e.dataTransfer.files.length) return;
  if (e.target.closest && e.target.closest("#st-drop")) return;
  e.preventDefault();
  addFiles(e.dataTransfer.files);
});

async function addFiles(fileList) {
  const files = [...fileList].filter((f) => /^image\//.test(f.type) || /\.(png|jpe?g|webp|avif|gif|bmp)$/i.test(f.name));
  if (!files.length) return;
  alertBox.hidden = true;
  for (const file of files) {
    const it = { id: ++uid, file, name: file.name, size: file.size, w: 0, h: 0, preview: URL.createObjectURL(file), out: null, busy: false, err: "" };
    items.push(it);
    try {
      const bmp = await createImageBitmap(file);
      it.w = bmp.width; it.h = bmp.height;
      bmp.close?.();
    } catch (e) { it.err = "Unreadable image"; }
  }
  render();
  run();
}

/* ---------- processing ---------- */
let running = false;
async function run() {
  if (running) return;
  running = true;
  updateButtons();
  for (const it of items) {
    if (it.out || it.err) continue;
    it.busy = true; renderItem(it);
    try {
      const opts = options();
      const bytes = new Uint8Array(await it.file.arrayBuffer());
      let img = await decodeImage(bytes, it.file.type);
      if (opts.maxSide) img = resizeImageData(img, opts.maxSide);
      const t0 = performance.now();
      const enc = await encodeImage(img, opts.format, { quality: opts.quality, lossless: opts.lossless });
      it.out = {
        blob: enc.blob, url: URL.createObjectURL(enc.blob), bytes: enc.blob.size, ext: enc.ext, mime: enc.mime,
        codec: enc.codec, w: img.width, h: img.height, ms: Math.round(performance.now() - t0), saved: "",
      };
      // The converted file lands on the desktop straight away (IndexedDB, this browser only).
      if (window.GMFS) {
        try {
          const rec = await GMFS.save(`${it.name.replace(/\.[^.]+$/, "")}.gm.${enc.ext}`, enc.blob);
          it.out.saved = rec.name;
        } catch (e) { /* keep the download button working even if storage is unavailable */ }
      }
    } catch (e) {
      it.err = String(e && e.message ? e.message : e);
    }
    it.busy = false;
    renderItem(it);
    renderStats();
  }
  running = false;
  updateButtons();
}

/* ---------- rendering ---------- */
function render() {
  if (!items.length) { empty.hidden = false; } else { empty.hidden = true; }
  [...list.querySelectorAll(".st-item")].forEach((n) => n.remove());
  items.forEach((it) => list.appendChild(itemEl(it)));
  renderStats();
  updateButtons();
}

function itemEl(it) {
  const row = document.createElement("article");
  row.className = "st-item";
  row.dataset.id = it.id;
  row.innerHTML = `
    <img class="st-thumb" alt="" src="${it.preview}" loading="lazy">
    <div>
      <div class="st-item-name" title="${it.name}"></div>
      <div class="st-item-meta"></div>
    </div>
    <div class="st-item-actions"></div>`;
  row.querySelector(".st-item-name").textContent = it.name;
  renderItemState(row, it);
  return row;
}
function renderItem(it) {
  const row = list.querySelector(`.st-item[data-id="${it.id}"]`);
  if (row) renderItemState(row, it);
}
function renderItemState(row, it) {
  const meta = row.querySelector(".st-item-meta");
  const actions = row.querySelector(".st-item-actions");
  meta.innerHTML = "";
  actions.innerHTML = "";
  if (it.err) {
    meta.innerHTML = `<span aria-hidden="true">⚠️</span> `;
    meta.appendChild(document.createTextNode(it.err));
    return;
  }
  const dims = it.w ? `${it.w}×${it.h}` : "";
  if (it.busy) {
    meta.innerHTML = `<span class="st-spinner"></span> Encoding with WebAssembly…`;
    return;
  }
  if (!it.out) {
    meta.textContent = `${fmtBytes(it.size)} · ${dims}`;
    return;
  }
  const o = it.out;
  const saved = it.size - o.bytes;
  const pct = it.size ? Math.round((saved / it.size) * 100) : 0;
  meta.innerHTML = `${fmtBytes(it.size)} → <b>${fmtBytes(o.bytes)}</b> · ${o.w}×${o.h} · ${o.ext.toUpperCase()} ·
    <span class="st-saved">${pct >= 0 ? "−" : "+"}${Math.abs(pct)}%</span>
    <br>${o.codec} WASM · ${o.ms} ms${o.saved ? ` · <span class="st-onsaved">✓ saved to Desktop</span>` : ""}`;
  const a = document.createElement("button");
  a.type = "button";
  a.className = "st-btn is-primary is-sm";
  a.textContent = "Download";
  a.addEventListener("click", () => download(it));
  actions.appendChild(a);
}

function download(it) {
  if (!it.out) return;
  const base = it.name.replace(/\.[^.]+$/, "");
  const a = document.createElement("a");
  a.href = it.out.url;
  a.download = `${base}.gm.${it.out.ext}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function renderStats() {
  const done = items.filter((it) => it.out);
  const totalIn = items.reduce((s, it) => s + it.size, 0);
  const totalOut = done.reduce((s, it) => s + it.out.bytes, 0);
  const doneIn = done.reduce((s, it) => s + it.size, 0);
  statCount.textContent = items.length;
  statIn.textContent = fmtBytes(totalIn);
  statOut.textContent = done.length ? fmtBytes(totalOut) : "—";
  statSaved.textContent = done.length && doneIn ? `${Math.round(((doneIn - totalOut) / doneIn) * 100)}%` : "—";
}
function updateButtons() {
  const ready = items.some((it) => it.out);
  const pending = items.some((it) => !it.out && !it.err);
  dlAllBtn.disabled = !ready;
  convertBtn.disabled = !pending || running;
  clearBtn.disabled = !items.length;
  convertBtn.textContent = running ? "Converting…" : pending && ready ? "Convert remaining" : "Convert all";
}

convertBtn.addEventListener("click", run);
clearBtn.addEventListener("click", () => {
  items.forEach((it) => { URL.revokeObjectURL(it.preview); it.out && URL.revokeObjectURL(it.out.url); });
  items = [];
  render();
});
dlAllBtn.addEventListener("click", async () => {
  for (const it of items) {
    if (it.out) { download(it); await new Promise((r) => setTimeout(r, 280)); }
  }
});

render();

/* a file picked or dropped before this module finished loading is still picked up */
if (input.files && input.files.length) addFiles(input.files);
