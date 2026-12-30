<div align="center">

<img src="brand/hero.png" alt="Garage Miii — 565 free browser tools, 100% local" width="100%">

# Garage Miii

**565 free browser tools. Zero uploads.**

Images · PDF · Data · Developer · Text · Design · Files · Utilities · Business · Social · Security · Media · WASM

[![Live](https://img.shields.io/badge/Vercel-garage--miii.vercel.app-000000?style=for-the-badge&labelColor=111318&logo=vercel)](https://garage-miii.vercel.app)
[![Pages](https://img.shields.io/badge/GitHub_Pages-strdst7.github.io%2Fgarage--miii-2565EB?style=for-the-badge&labelColor=111318&logo=github)](https://strdst7.github.io/garage-miii/)
[![License](https://img.shields.io/badge/License-Apache_2.0-2565EB?style=for-the-badge&labelColor=111318)](LICENSE)
[![Tools](https://img.shields.io/badge/Tools-565-FF5C4D?style=for-the-badge&labelColor=111318)](#)
[![Uploads](https://img.shields.io/badge/Uploads-0-22C55E?style=for-the-badge&labelColor=111318)](#)
[![Privacy](https://img.shields.io/badge/Privacy-100%25_local-FACC15?style=for-the-badge&labelColor=111318)](#)
[![Core](https://img.shields.io/badge/OS_core-Rust_→_WASM-0D9488?style=for-the-badge&labelColor=111318)](#os-core--one-wasm-module)
[![Remake score](https://img.shields.io/badge/Remake_match-100%25-A855F7?style=for-the-badge&labelColor=111318)](#remake-score)

<img src="brand/sticker.png" alt="Garage Miii sticker" width="230">

</div>

---

## Overview

**Garage Miii** is a privacy-first, browser-local toolbox that opens as a **desktop workspace**: **565 tools** across **13 categories** that run entirely inside the browser, plus two real **WebAssembly studios** — an image compressor/converter (MozJPEG, libwebp, libavif, squoosh-png) and a PDF reader/renderer (PDFium, Chrome's own PDF engine) — and a small **Rust → WebAssembly OS core** that owns a virtual file system and runs text/format/maths tools itself. No file or text ever leaves the device — zero uploads, zero accounts, zero watermarks, no analytics, no third-party hosts — and it works offline after the first visit.

This repository is a **rebranded remake** of an existing tool site, produced with the [Remake](https://github.com/rubenhassid1/remake) engine: the original layout, typography, spacing and motion were reproduced at a **100% pixel match**, then rebranded to **Garage Miii** — name, logo, icons, social image, copy, links and metadata.

| | |
| --- | --- |
| **Tools** | 565 across 13 categories (563 browser tools + 2 WASM studios) |
| **OS core** | one Rust → WASM module (`gm-core.wasm`, 70 KB) with its own VFS and **70 tool ids** |
| **Processing** | 100% client-side, in-browser memory |
| **Uploads** | 0 bytes — and the shell makes **no third-party requests** (no analytics, fonts self-hosted) |
| **Offline** | Yes (after first visit, PWA cache) |
| **Output** | Static HTML/CSS/JS + WebAssembly binaries + one JSON file per tool |
| **Hosting** | Vercel (`/`) and GitHub Pages (`/garage-miii/`, built by Actions) |
| **Layout match** | 100.00% desktop (5 screens), 100.00% phone (12 screens), 100.00% motion (24 frames) |

## Features

- 🔒 **Private by design** — every tool processes files and text locally; nothing is uploaded, and the page shell loads nothing from a third party (GA4, Clarity, PostHog and the Cloudflare RUM beacon that came with the captured original were all removed).
- 🖥️ **Desktop OS interface** — the homepage is a full desktop shell: bare animated icon grid, top bar, dock, draggable / resizable / minimisable windows, Start menu, and a `⌘K` spotlight search. Every tool opens inside a window.
- 🧰 **565 tools, 13 categories** — images (86), PDF (61), developer (99), text (62), utilities (79), media (41), design (37), data (25), business (23), security (20), social (18), files (12), WASM (2).
- 🗂️ **Windows-Explorer-style hub windows** — opening Image Converter, PDF Converter, Dev Tools … opens a folder window with a live search, a details pane, a status bar and a category legend that filters the grid. Every tool in it is drawn from **one JSON file per tool**.
- 🧪 **Real WebAssembly engines** — `/tools/wasm-image-studio/` (compresses & converts JPEG/PNG/WebP/AVIF, batch resize) and `/tools/wasm-pdf-studio/` (page metadata, page → PNG/WebP/JPEG rendering, text extraction, images → PDF).
- 🦀 **An OS core in Rust** — `site/wasm/gm-core.wasm`, a `no_std` crate with no wasm-bindgen, its own 128-file virtual file system and 70 tool ids; the desktop has an **OS Core** app to inspect it and run it. See [`core/README.md`](core/README.md) and [OS core](#os-core--one-wasm-module).
- ⚡ **Instant launchpad** — a drop-any-file zone plus the most-used tools one click away.
- 🌙 **Light / dark theme** with instant theme boot (`theme-init.js`), persisted client-side.
- 🔎 **Client search** — `⌘K` / `/` over the full 565-tool index (`search-index.json`), token-based so `pdf merge` matches.
- ⭐ **Favorites & recent** — stored in `localStorage`, stays on the device.
- 📱 **Responsive** — designed for 1440×900 desktop and 390×844 phone, fully navigable on mobile.
- 🎨 **Hand-authored icon art** — 565 unique animated pictograms (22 corner bases × 267 parts × 37 accents, 25 animation families), a single line each in `remake/icon-table.py`, written into the tool JSON as `icon.svg`.
- 🚀 **Static output, nothing to run** — the served site is plain files under `site/`; the 565 tool pages and their data are generated from `miii_garage/desktop/` (see [Build chain](#build-chain)).
- 🗂️ **598 pages, zero dead ends** — 565 working tool pages, 13 category hubs, `/all-tools/`, `/alternatives/`, `/guides/`, `/compare/`, `/about/` `/privacy/` `/terms/`, `/favorites/` `/recent/` `/settings/`, plus `/home/` (the classic scrolling homepage) and `/wasm/`.
- 🤖 **Agent-readable** — ships `llms.txt`, `llms-full.txt`, `sitemap-0.xml`, JSON-LD metadata.
- 🗣️ **No contact / tool-request page** — those links were deliberately removed.

## Screenshots

| Desktop (1440×900) | Phone (390×844) |
| --- | --- |
| ![Garage Miii desktop](brand/shot-desktop.png) | <img src="brand/shot-phone.png" width="260" alt="Garage Miii phone"> |

## Project structure

```
.
├── site/                   # The website — this folder is what gets served
│   ├── index.html          # Desktop workspace (the homepage)
│   ├── desktop.css         # Desktop shell: window chrome, bare animated icons, dock, files, toasts
│   ├── gmfs.js             # IndexedDB file system behind the desktop files (GMFS)
│   ├── desktop.js          # Window manager, app registry, dock, start menu, ⌘K search, explorer windows
│   ├── styles.css          # Site styles (palette variables, layout, components)
│   ├── pages.css           # Sub-page styles + the tool-icon CSS at the end of the file
│   ├── studios.css         # Styles for both WASM studio pages
│   ├── gm-pages.js         # Sub-page behaviour: directory filter, favorites, recent, settings
│   ├── gm-toolicons.js     # GENERATED by build-pages.py: icon art map for the dynamic cards
│   ├── gm-explorer.json    # GENERATED by build-tools-data.py: 565 rows (id, name, …, icon svg)
│   ├── search-index.json   # GENERATED by build-tools-data.py: spotlight + favorites/recent
│   ├── embed.js            # ?embed=1 mode: hides site chrome inside desktop windows
│   ├── home/               # The classic scrolling homepage (kept as a "Home" app)
│   ├── tools/<id>/         # GENERATED tool pages — gitignored, built by build-pages.py
│   ├── studios/            # image-studio.js + pdf-studio.js (the two hand-built WASM studios)
│   ├── wasm/               # gm-wasm.js (jSquash + PDFium wrapper), gm-core.wasm, gm-core-host.js,
│   │                       # vendored codecs, pdfium, test fixtures
│   ├── images/ pdf/ …      # 13 category hubs (86 image, 61 PDF, 99 developer, … + 2 WASM = 565)
│   ├── all-tools/          # Searchable directory of all 565 tools
│   ├── favorites/ recent/ settings/ wasm/
│   ├── alternatives/       # Hub + 5 local-alternative pages (iLovePDF, Smallpdf, TinyPNG, CyberChef, Ezgif)
│   ├── guides/             # Guides hub + 2 guides
│   ├── compare/garage-miii-vs-cloud-tools/
│   ├── about/ privacy/ terms/
│   ├── _astro/             # 12 client-side tool engines + vendor bundles
│   ├── _ext/               # Self-hosted fonts (Plus Jakarta Sans, JetBrains Mono)
│   ├── _remake/runtime.js  # Small runtime: API replay, unmade-page notice, form guard
│   ├── favicon.svg / .ico, icon-*.png, og-image.png, llms.txt, sitemap-0.xml, …
│   └── tools/index.html    # GENERATED redirect stub → ../all-tools/
├── core/                   # The Rust OS core (no_std, no wasm-bindgen)
│   ├── src/lib.rs          # VFS (128 files, 6 MiB) + tool implementations + the C ABI
│   ├── test-tools.mjs      # 49 tool assertions (38 + 11)
│   ├── test-core.mjs       # VFS round-trip
│   └── README.md
├── miii_garage/desktop/    # SOURCE OF TRUTH — one JSON file per tool, in 13 category folders
├── brand/                  # Brand source + generators
│   ├── logo.svg            # Master logo (also site/favicon.svg)
│   ├── icon-*.png, favicon.ico, favicon-48/96.png
│   ├── og-image.png, og.html, make-brand.mjs   # OG image + icon generator
│   ├── hero.png, sticker.png, make-hero.mjs    # README art generator
│   └── shot-desktop.png, shot-phone.png
├── .github/workflows/pages.yml  # CI: fetch wasm → build data → build pages → build docs/ → Pages
├── vercel.json             # Static deploy (outputDirectory: site) + 26 legacy-URL rewrites
├── package.json
├── REPORT.md               # Latest remake score report
├── MAKE-IT-YOURS.md        # Slot-by-slot swap checklist (engine-generated)
└── remake/                 # Remake engine records + the build scripts
    ├── remake.json         # Config (viewport sizes, thresholds, seed, url)
    ├── content.json        # 370 content slots + applied swaps
    ├── ledger.json         # Capture ledger (files, trackers removed)
    ├── recon.json          # Reconstructed design tokens
    ├── palette.json        # The 13 category colours (single source of truth)
    ├── apply-palette.py    # Applies palette.json to the CSS/pages
    ├── icon-kit.py         # 22 corner bases, 267 parts, 37 accents — the drawing kit
    ├── icon-table.py       # One line per tool: base + parts + accent + animation
    ├── build-tool-icons.py # Composes icon.svg into every miii_garage JSON (+ tool-icons.json)
    ├── build-tools-data.py # miii_garage → site/search-index.json + site/gm-explorer.json
    ├── build-pages.py      # Generates the 598 sub-pages from those files
    ├── tool-pages/         # The 2 hand-authored studio pages (copied into site/tools/)
    ├── build-gh-pages.py   # Builds the /garage-miii/ sub-path copy for GitHub Pages
    ├── fetch-wasm-assets.mjs # Downloads pdfium.wasm + avif_enc.wasm (too big for git)
    ├── tool-configs.json   # Captured workbench configs for 563 JS tools
    ├── score.json / score-before-swaps.json
    └── rendered/           # Rendered snapshots (gitignored)
```

## Build chain

Nothing needs to be running to use the site — the build only regenerates the files under `site/`. Run it from the repository root:

```bash
# 1. icons → data → pages
python3 remake/build-tool-icons.py     # composes icon.svg into all 565 miii_garage JSON files
python3 remake/build-tools-data.py     # → site/search-index.json, site/gm-explorer.json
python3 remake/build-pages.py          # → 598 pages (incl. site/tools/<id>/), sitemap-0.xml,
                                       #   site/gm-toolicons.js, site/tools/index.html
node remake/fetch-wasm-assets.mjs      # → site/wasm/pdfium/pdfium.wasm + avif_enc.wasm (8.4 MB,
                                       #   checksum-verified, gitignored)

# 2. the GitHub Pages copy (sub-path /garage-miii/)
python3 remake/build-gh-pages.py docs /garage-miii

# 3. the Rust core — only when core/src/lib.rs changes
cd core && cargo build --release --target wasm32-unknown-unknown --offline
cp target/wasm32-unknown-unknown/release/gm_core.wasm ../site/wasm/gm-core.wasm
```

Local preview: `python3 -m http.server 4310 --directory site` → <http://localhost:4310>.

> `site/tools/` is **build output** and gitignored. `build-pages.py` writes all 565 tool pages there, copies the two hand-authored studio pages from `remake/tool-pages/`, and writes the `/tools/` redirect stub. If you ever lose `site/tools/`, re-run the chain — never commit it.

## Deploy

The site is fully static, so any static host works (Vercel, Netlify, Cloudflare Pages, GitHub Pages, S3…). There is no passcode gate.

Live: **<https://garage-miii.vercel.app>** (Vercel) and **<https://strdst7.github.io/garage-miii/>** (GitHub Pages).

### Vercel

`vercel.json` sets `framework: null`, `outputDirectory: site` and a `buildCommand` that runs the same chain CI does — `build-tool-icons.py && build-tools-data.py && build-pages.py && node fetch-wasm-assets.mjs` — because `site/tools/` is gitignored build output: a Vercel build that only fetches the wasm would serve a site with every `/tools/<id>/` page missing. The project is linked to the GitHub repo (Git integration), so **a push to `main` deploys Vercel by itself**; `vercel --prod` from the folder also works.

`vercel.json` also carries **26 rewrites** so the old category-prefixed URLs work on Vercel too: `/<category>/<tool>/` → `/tools/<tool>/` (13 categories, generated both with and without the trailing slash, because Vercel does not normalise it before matching a rewrite). Example: `/pdf/pdf-merge/` → `/tools/pdf-merge/`.

### GitHub Pages

> Pages **Source** must be **GitHub Actions** (Settings → Pages). With "Deploy from a branch" the built artifact is ignored and every `/garage-miii/tools/<id>/` URL 404s.

GitHub Pages serves project sites from a sub-path (`/garage-miii/`), so absolute URLs have to be rewritten. `remake/build-gh-pages.py` does that and injects `window.__GM_BASE__`, which `desktop.js`, `gm-pages.js`, `gm-core-host.js` and the patched `_remake/runtime.js` respect (links, tool fetches, embedded API responses, window iframes, the wasm fetch).

```bash
python3 remake/build-gh-pages.py docs /garage-miii   # output dir, base path
```

The workflow `.github/workflows/pages.yml` runs on every push to `main`:

1. `node remake/fetch-wasm-assets.mjs` — pulls the two WASM binaries that are too big for git (`pdfium.wasm` 5.1 MB, `avif_enc.wasm` 3.3 MB, checksum-verified from npm's CDN).
2. `python3 remake/build-tools-data.py` + `python3 remake/build-pages.py` — regenerates the tool data and the 565 tool pages from `miii_garage/desktop/`.
3. `python3 remake/build-gh-pages.py docs /garage-miii` — builds `docs/` with the sub-path rewrites and adds **565 redirect stubs** so `/<category>/<tool>/` lands on `/tools/<tool>/`.
4. `actions/upload-pages-artifact` + `actions/deploy-pages`.

`docs/`, `site/tools/` and the two big `.wasm` files are **not committed** — they are generated/fetched at build time. Pages has to be enabled once in the repo: **Settings → Pages → Source = GitHub Actions** (not "Deploy from a branch").

## Where the tools live — `miii_garage/desktop/`

Every tool is **one JSON file** inside its category folder, and one folder is one desktop app:

```
miii_garage/desktop/
  pdf/      pdf-merge.json  pdf-split.json  pdf-annotate.json  pdf-compress.json  … (61)
  images/   image-crop.json  image-resize.json  image-compress.json  … (86)
  text/     word-counter.json  case-converter.json  … (62)
  data/  developer/  design/  files/  utilities/  business/  social/  security/  media/  wasm/
```

```json
{
  "id": "pdf-merge",
  "name": "Merge PDF",
  "desc": "Combine multiple PDFs in any order",
  "cat": "pdf",
  "icon": {
    "base": "page", "motif": "merge", "anim": "in", "accent": "coral",
    "svg": "<path d=\"…\"></path>…"
  },
  "keywords": "merge combine join append pdf",
  "rank": 1
}
```

`icon.svg` is written by `remake/build-tool-icons.py` from the one-line entry for that tool in `remake/icon-table.py`; it must be inside the JSON or `gm-explorer.json` ships without its art.

Adding a tool = dropping one file in its folder, giving it a line in `remake/icon-table.py`, then running:

```bash
python3 remake/build-tool-icons.py && python3 remake/build-tools-data.py && python3 remake/build-pages.py
```

`build-tools-data.py` rebuilds `site/search-index.json` (spotlight, Favorites/Recent) and `site/gm-explorer.json` (what the desktop explorer windows and hub legend read — 565 rows carrying the inline `svg`); `build-pages.py` reads those files as the single source of truth for the hub pages, the 565 tool pages, the sitemap, the redirect stub and `site/gm-toolicons.js`.

## Icons — hand-authored, one line per tool

`remake/icon-kit.py` is the drawing kit: **22 corner bases** (folded page for PDF/Text/Business, picture frame for Images, table for Data, brackets for Developer, palette for Design, shield for Security, folder for Files, chip for WASM …), **267 parts** (merge arrows, scissors, padlock, droplet, pen, QR squares, barcode bars, clock, key, sparkles, people cluster, swap arrows …) and **37 accents**.

`remake/icon-table.py` picks a combination for every tool — one line, 565 lines, **565 unique base + parts + accent combos**. `remake/build-tool-icons.py` composes them into an inline `48×48` SVG with `2px` round strokes in `currentColor`, picks one of **25 animation families**, and asserts the uniqueness (a duplicate fails the build). That SVG is stored in the tool's JSON (`icon.svg`) and in `remake/tool-icons.json`.

In the browser each pictogram is tinted with its category colour mixed toward the theme ink, loops a 2.4 s animation on its motif, and is staggered per card (`--d` from the tool id hash) so a grid breathes instead of pulsing in unison. `prefers-reduced-motion` stops every motif.

## Palette & colour coding

Each of the 13 categories has one fixed colour, defined once in **`remake/palette.json`** and applied by `remake/apply-palette.py`. The 13 hues were picked to stay distinguishable (minimum pairwise CIE76 ΔE ≈ 31) and to pass WCAG AA on both themes; every text/background pair in the app was audited headless (light + dark × desktop, explorer, a category hub, a tool page, `/tools/`) — **0 contrast failures**.

Colour appears as: the category dot on every desktop tile (a short centred bar on hover), the tile tint, the category legend pills on hub/explorer windows (clicking one filters the grid, with counts), the tool-icon tint, and the accent on tool pages. All theming goes through semantic CSS variables (`--bg`, `--surface`, `--border`, `--ink-1..3`) so light and dark stay in step.

## Desktop explorer windows

Opening a desktop app (Image Converter, PDF Converter, Video & Audio, Text Tools, CSV & JSON, Dev Tools, Design Tools, Everyday Tools, Business Docs, Social Images, Security Tools, All Tools) opens a File-Explorer style window on that folder:

- **Left** — the folder's tools as a grid of large animated icons (61 PDF features: Merge, Split, Compress, Annotate, Sign, Watermark, Page numbers, Rotate, Protect, Unlock, N-up, Booklet, Bates, Redact, Flatten, Compare, PDF→JPG/PNG/WebP/HTML/Text, Text/Word/HTML/Markdown→PDF …). The app's own WASM studio is pinned first in its folder: double-click that first item (Image Converter / PDF Converter) to mount the converter.
- **Right** — the **details pane**: big preview icon, name, description, `Open` and `Page ↗` buttons, and metadata rows (`Type`, `Folder`, `File`, `Icon`, `Runs`) in the spirit of Windows Explorer's Details pane. Click any icon to update it; arrow keys move the selection, `Enter` or a double-click opens that tool in its own window.
- **Toolbar** — breadcrumb `miii_garage / desktop / <cat>`, a live search box (`resize` → the six resize tools out of 565) and the category legend pills with counts.
- **Status bar** — `62 items   1 selected · Split PDF`.
- **All Tools** opens the same window on the whole 565-tool garage; below 820px the details pane drops under the grid.

## Desktop workspace

`site/index.html` is an OS-style shell, not a scrolling page:

- **Top bar** — Start button, Apps / Switch window / Classic site, a Search button, a "WASM · 100% local" chip and the clock.
- **Icon grid** — 18 apps: Image Converter, PDF Converter, OS Core, My Files, Video & Audio, Text Tools, CSV & JSON, Dev Tools, Design Tools, Everyday Tools, Business Docs, Social Images, Security Tools, All Tools, Favorites, Recent, Settings, Classic Site. No tiles: every app is a **bare line icon** floating on the wallpaper, 88px of artwork in a 132px hit area, drawn with `currentColor` so it takes the ink cycle straight on the backdrop (dark theme: white → green → blue → white; light theme: black → green → blue → black, so no beat fades into the background; the wave is staggered tile by tile, `--d = i * 0.19s`). Each icon adds a motion that matches its app: the PDF page is cut in two and merged back into one, Video & Audio pumps an equaliser, Text rewrites its lines with a caret, CSV & JSON grows its bars, My Files slides a page in and out of the folder, All Tools lights its cells in order, OS Core pulses its chip, and so on. The dock keeps the same treatment: bare icons tinted per app (colour mixed toward the theme ink), no boxes. Files on the desktop are bare too — the glyph is tinted by kind (image blue, PDF red, text amber). `prefers-reduced-motion` stops all of it.
- **Tool icons** — every one of the 565 tool cards and tool pages carries its own animated pictogram (see [Icons](#icons--hand-authored-one-line-per-tool)).
- **Desktop files** — anything a studio produces lands on the desktop (and in **My Files**) straight away, the way a real OS does it. Drag a tile onto another window to hand the file over, double-click to download, `Delete` to remove, or drop files from your computer onto the desktop to import them.
- **Windows** — most apps are a real page loaded in an `<iframe>` (`…?embed=1` hides the sidebar/topbar/footer). **My Files** and **OS Core** are native windows (GMFS list + the core's version/tool count/memory/run panel). Drag the title bar, resize from the corner, minimise / maximise / close, double-click the title bar to maximise, `⌘W`/`Ctrl+W` closes the top window.
- **Dock** — pinned apps get a running dot; clicking the focused app minimises it.
- **Start menu** — every app plus the light/dark toggle.
- **Spotlight** — `⌘K` / `Ctrl+K` searches all 565 tools by name, keyword and description and opens the result in a window.
- **Mobile** — below 820px the icons open with a single tap and windows go full-screen between the top bar and dock.

## Files on the desktop (multi-tasking)

`site/gmfs.js` is a tiny browser file system (`window.GMFS`) backed by IndexedDB (database `garage-miii-fs`), so files survive a reload and never leave the device:

```js
await GMFS.save("holiday.gm.webp", blob);   // → appears on the desktop + in My Files
await GMFS.list();                          // newest first
await GMFS.toFile(record);                  // File object, ready for a drop target
await GMFS.remove(id); await GMFS.clear();
```

- **Image Converter** saves every converted image to the desktop as `<name>.gm.<ext>` and marks the row "✓ saved to Desktop".
- **PDF Converter** has an **Images → PDF** panel: drop images on the window (or pick them), reorder, choose *Fit to image* / *A4* / *Letter* and a margin, then **Build PDF**. Each image is re-encoded with MozJPEG WASM and embedded with pdf-lib; the finished PDF is saved to the desktop and immediately opened in the PDFium viewer. Rendered page images and extracted text are saved there too.
- **Drag & drop** works in both directions: a desktop file tile is draggable (`dataTransfer.items.add(File)`), any open studio window highlights as a drop target, and the studio's `window` drop handler accepts the file. Dropping files from your computer onto the desktop imports them into GMFS.
- **Cross-frame sync** — the desktop and the studio iframes share IndexedDB and a `BroadcastChannel`, so a file created inside a window shows up on the desktop behind it at once.

## WASM studios

| Studio | Engine | What it does |
| --- | --- | --- |
| **Image Converter** `/tools/wasm-image-studio/` | MozJPEG, libwebp, libavif, squoosh-png (jSquash) | Batch convert to WebP / AVIF / JPEG / PNG, quality slider, lossless WebP, resize the longest side, before/after size per file, download one or all |
| **PDF Converter** `/tools/wasm-pdf-studio/` | PDFium (`@hyzyla/pdfium`) + pdf-lib | Metadata and page sizes, page thumbnails, render pages to PNG / WebP / JPEG at 1×–3×, extract text to a `.txt`, and pack images into a new PDF (Fit / A4 / Letter, margins) |

Both load their `.wasm` binaries from `site/wasm/` (≈ 11 MB total, cached by the browser), run entirely on the visitor's CPU, and never upload a byte. `site/wasm/gm-wasm.js` is the shared wrapper: `decodeImage`, `resizeImageData`, `encodeImage`, `pdfInfo`, `pdfText`, `pdfRender`.

The two studio pages are hand-written HTML, not generated: their source lives in **`remake/tool-pages/wasm-image-studio/index.html`** and **`remake/tool-pages/wasm-pdf-studio/index.html`**; `build-pages.py` copies them into `site/tools/` (which is gitignored build output). The logic sits in `site/studios/image-studio.js` and `site/studios/pdf-studio.js`.

## OS core — one WASM module

`core/` is a `#![no_std]` Rust crate compiled to `site/wasm/gm-core.wasm` (70,302 bytes) with **no wasm-bindgen, no allocator imports, one instance for the whole site**. It owns its own file system and runs the tools, so a file saved once can be processed by any tool without copying it between containers.

| | |
| --- | --- |
| **VFS** | 128 files in a 6 MiB static arena: `gm_vfs_save` / `list` / `stat` / `read` / `remove` / `clear` |
| **Tools** | 70 tool ids — case and line tools, counts, identifier cases, base64 / hex / binary / octal, ROT13 & Morse, lorem & HTML, JSON / CSV / TSV, find & replace, URL encode, maths (average, median, std-dev, percentage, GCD/LCM, primes, factorial, any-base, Roman, number-to-words), FNV-1a, byte-sum, **SHA-256**, a **JWT inspector** |
| **ABI** | `gm_run(id, len)` over a 1 MiB in/out buffer, `gm_ping`, `gm_mem_needed`, `gm_version`, `gm_tool_count` |
| **Host** | `site/wasm/gm-core-host.js` — `window.GM_CORE`: memory growth, `run()`, `runNow()`, `tools`, `has()`, `info()`, VFS helpers |

The core serves **59 of the 565 tool cards** (`site/wasm/gm-core-host.js` maps 66 names onto the 70 ids); the rest stay JavaScript because they need a DOM or a renderer. `core/test-tools.mjs` holds 49 assertions (38 + 11) and `core/test-core.mjs` a VFS round-trip; both green. Open the **OS Core** tile on the desktop for a live panel (version, tool count, memory, held files, run a tool), and `GM_CORE.tools` in the console for the list. More in [`core/README.md`](core/README.md).

## Brand assets

All brand art is generated from `brand/logo.svg` by two Playwright scripts (no design tool needed):

```bash
cd brand
node make-brand.mjs   # logo.svg, icon-*.png, favicon-48/96.png, og-image.png
node make-hero.mjs    # hero.png (1280×440) + sticker.png (720×280, transparent)
```

`make-brand.mjs` also writes `og.html` (the social card source) and expects the Plus Jakarta Sans `.woff2` files already in `site/_ext/fonts.gstatic.com/`. The `favicon.ico` is a 4-size container (16/32/48/64) built from `icon-512.png`.

**Palette**

| Token | Hex | Use |
| --- | --- | --- |
| Ink | `#111318` | Text, outlines, logo frame |
| Paper | `#FAF9F6` / `#FBFBF8` | Backgrounds |
| Blue | `#2565EB` | Accent, links, logo `iii` |
| Coral | `#FF5C4D` | Highlight |
| Yellow | `#FACC15` | Highlight |
| Green | `#22C55E` | Success |

**Type:** Plus Jakarta Sans (400–800) for UI, JetBrains Mono (500/700) for code. Both are self-hosted under `site/_ext/`.

## What was rebranded

- **Name** — all visible copy, FAQ, headings, tables, footer, `<title>`, Open Graph/Twitter meta, JSON-LD, `manifest.webmanifest`, `llms.txt`, `llms-full.txt`, `sitemap-0.xml` and strings inside the 12 JS tool engines (sample text, watermarks, download filenames, `localStorage` keys, telemetry host).
- **Logo & icons** — new "M + iii" mark: `favicon.svg`, `favicon.ico`, 48/96/180/192/512 PNGs, and the sidebar logo.
- **OG image** — new 1200×630 card (`og-image.png`) in the brand palette.
- **Links** — internal comparison slug and Google-favorites query renamed to `garage-miii`; external fallback links removed.
- **Removed** — contact & tool-request links/meta, email placeholders, placeholder domains from schema/llms files, and **every third-party tracker** that shipped with the captured pages: the `telemetry-config` block (GA4 `G-R4D21P18Y1`, Microsoft Clarity, PostHog), `/telemetry.js` and the Cloudflare RUM beacon. A browser run on both hosts now requests **no third-party host at all**, and any new page shell is stripped again by `build-pages.py` / `build-gh-pages.py`.
- **Rebuilt for real** — the tool icons (hand-authored, 565), the 565 tool pages, the desktop shell, the explorer windows, the two WASM studios, the IndexedDB file system and the Rust OS core are new work, not captured from the original.
- **Untouched** — layout, styles, tool engines' logic, colour palette, fonts. CSS class prefixes (`jk-`) remain as internal names.

## Known limits

- **Generated sub-pages.** `/` is the desktop shell; the other 598 pages (565 tool pages, 12 category hubs + `/wasm/`, `/all-tools/`, `/alternatives/`, `/guides/`, `/compare/…`, `/about/`, `/privacy/`, `/terms/`, `/favorites/`, `/recent/`, `/settings/`) are generated from `miii_garage/desktop/` + `search-index.json`, so every internal link navigates instead of dead-ending. Tool pages mount the same local engine workbenches the site uses (image, PDF, dev, data, text, media, design, files, business, calc, security); long-form SEO copy from the original sub-pages was not copied.
- **Core coverage.** The Rust core runs 59 of the 565 cards; the rest need the DOM (rendering tools) or a codec (media) and stay JavaScript. See [OS core](#os-core--one-wasm-module).
- **Placeholder domain.** `remake/remake.json` and a few metadata strings use `garage-miii.example` — replace with the real domain when available.
- **Swap checklist 7%.** 27 of 370 homepage content slots are swapped to Garage Miii, so the captured homepage's long-form FAQ/comparison copy is still the original's writing; the generated sub-pages are written fresh for Garage Miii.
- **Numerical copy.** Tool counts in copy (565) match the catalogue, not a live count of whichever tools load.
- **Two hosts, one commit.** Both hosts deploy from `main`: GitHub Pages through `.github/workflows/pages.yml`, Vercel through its Git integration (whose `buildCommand` runs the same chain). Each build re-generates the 565 tool pages and fetches the 8.4 MB of WASM, so a deploy takes a few seconds longer than a plain static upload.

## Remake score

```
REMAKE REPORT · https://garage-miii.example/

Gate              Result   Evidence
Captured          PASS     1 page(s), 53 files
Desktop match     PASS     lowest screen 100.00% (pass mark 98%), heights equal
Phone match       PASS     lowest screen 100.00% (pass mark 98%), heights equal
Motion match      PASS     lowest of 24 frames 100.00% (pass mark 95%)
Score is current  PASS     matched before your swaps (2026-12-05 04:11); it differs from the original now, on purpose
Swap checklist    NOT YET  370 slots, 7% yours
Live and private  NOT YET  not deployed

REMAKE NOT DONE
  - Swap checklist: run `remake slots` then `remake board`
  - Live and private: run `remake ship` (after the last change)
```

Both open gates are about the engine's own workflow, not about the site: **Swap checklist** tracks how much of the *captured homepage's* copy was rewritten (we replaced the brand layer and generated fresh sub-pages instead), and **Live and private** is set by `remake ship`, which deploys a passcode-gated site into the engine's own repo — Garage Miii is public and deployed to Vercel and GitHub Pages by the routes above.

## Credits

- [Remake](https://github.com/rubenhassid1/remake) by Ruben Hassid — capture, score, swap and ship engine.
- Fonts: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — SIL Open Font License.
- jSquash codecs (MozJPEG, WebP, AVIF, PNG) and `@hyzyla/pdfium` — see `site/wasm/`.
- Layout and interaction design derive from the captured original site; only the brand layer was replaced.

## License

[Apache License 2.0](LICENSE) — see [`LICENSE`](LICENSE).
