#!/usr/bin/env node
/* Garage Miii — fetch the two WebAssembly binaries that are too big to keep in git.
   Built from jsDelivr (npm CDN) at build time; checksum-verified; skipped when already present.
   Run: node remake/fetch-wasm-assets.mjs   (npm run fetch-wasm) */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ASSETS = [
  {
    dest: "site/wasm/pdfium/pdfium.wasm",
    url: "https://cdn.jsdelivr.net/npm/@hyzyla/pdfium@3.0.1/dist/pdfium.wasm",
    sha256: "beeaf5bbff216d555fecec7cd486072838c4632a2272d31b52ef1fd05008fe7c",
    note: "PDFium (Chrome's PDF engine) — 5.3 MB",
  },
  {
    dest: "site/wasm/jsquash/avif/codec/enc/avif_enc.wasm",
    url: "https://cdn.jsdelivr.net/npm/@jsquash/avif@2.1.1/codec/enc/avif_enc.wasm",
    sha256: "d9f2a95164362af48558d176e619becfd49dd97b50b86c679b47100860522b3d",
    note: "libavif encoder — 3.5 MB",
  },
];

const sha = (buf) => createHash("sha256").update(buf).digest("hex");

for (const a of ASSETS) {
  const out = join(ROOT, a.dest);
  try {
    const have = await readFile(out);
    if (sha(have) === a.sha256) {
      console.log(`ok      ${a.dest} (${(have.length / 1048576).toFixed(1)} MB, already present)`);
      continue;
    }
  } catch { /* missing — download below */ }
  process.stdout.write(`fetch   ${a.dest} … `);
  const res = await fetch(a.url);
  if (!res.ok) throw new Error(`${a.url} → HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (sha(buf) !== a.sha256) throw new Error(`checksum mismatch for ${a.url}`);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, buf);
  console.log(`done (${(buf.length / 1048576).toFixed(1)} MB)`);
}
