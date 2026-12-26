<div align="center">

<img src="brand/hero.png" alt="Garage Miii — 565 free browser tools, 100% local" width="100%">

# Garage Miii

**565 free browser tools. Zero uploads.**

Images · PDF · Data · Developer · Text · Design · Files · Utilities · Business · Social · Security · Media

[![Live](https://img.shields.io/badge/Live-garage--miii.vercel.app-000000?style=for-the-badge&labelColor=111318&logo=vercel)](https://garage-miii.vercel.app)
[![License](https://img.shields.io/badge/License-Apache_2.0-2565EB?style=for-the-badge&labelColor=111318)](LICENSE)
[![Tools](https://img.shields.io/badge/Tools-565-FF5C4D?style=for-the-badge&labelColor=111318)](#)
[![Uploads](https://img.shields.io/badge/Uploads-0-22C55E?style=for-the-badge&labelColor=111318)](#)
[![Privacy](https://img.shields.io/badge/Privacy-100%25_local-FACC15?style=for-the-badge&labelColor=111318)](#)
[![Remake score](https://img.shields.io/badge/Remake_match-100%25-A855F7?style=for-the-badge&labelColor=111318)](#remake-score)

<img src="brand/sticker.png" alt="Garage Miii sticker" width="230">

</div>

---

## Overview

**Garage Miii** is a privacy-first, browser-local toolbox that opens as a **desktop workspace**: **565 tools** across **13 categories** that run entirely inside the browser, plus two real **WebAssembly studios** — an image compressor/converter (MozJPEG, libwebp, libavif, squoosh-png) and a PDF reader/renderer (PDFium, Chrome's own PDF engine). No file or text ever leaves the device — zero uploads, zero accounts, zero watermarks, and it works offline after the first visit.

This repository is a **rebranded remake** of an existing tool site, produced with the [Remake](https://github.com/rubenhassid1/remake) engine: the original layout, typography, spacing and motion were reproduced at a **100% pixel match**, then rebranded to **Garage Miii** — name, logo, icons, social image, copy, links and metadata.

| | |
| --- | --- |
| **Tools** | 565 across 13 categories (565 JS tools + 2 WASM studios) |
| **Processing** | 100% client-side, in-browser memory |
| **Uploads** | 0 bytes |
| **Offline** | Yes (after first visit, PWA cache) |
| **Output** | Static HTML/CSS/JS + recorded API responses + WebAssembly binaries |
| **Hosting** | Vercel (`/`) or GitHub Pages (`/garage-miii/`, via Actions) |
| **Layout match** | 100.00% desktop (5 screens), 100.00% phone (12 screens), 100.00% motion (24 frames) |

## Features

- 🔒 **Private by design** — every tool processes files and text locally; nothing is uploaded.
- 🖥️ **Desktop OS interface** — the homepage is a full desktop shell: icon grid, top bar, dock, draggable / resizable / minimisable windows, Start menu, and a `⌘K` spotlight search. Every tool opens inside a window.
- 🧰 **565 tools, 13 categories** — images, PDF, data, developer, text, design, files, utilities, business, social, security, media, WASM.
- 🧪 **Real WebAssembly engines** — `/tools/wasm-image-studio/` (compresses & converts JPEG/PNG/WebP/AVIF, batch resize) and `/tools/wasm-pdf-studio/` (page metadata, page → PNG/WebP/JPEG rendering, text extraction).
- ⚡ **Instant launchpad** — a drop-any-file zone plus the most-used tools one click away.
- 🌙 **Light / dark theme** with instant theme boot (`theme-init.js`), persisted client-side.
- 🔎 **Client search** — `⌘K` / `/` over the full 565-tool index (`search-index.json`), token-based so `pdf merge` matches.
- ⭐ **Favorites & recent** — stored in `localStorage`, stays on the device.
- 📱 **Responsive** — designed for 1440×900 desktop and 390×844 phone, fully navigable on mobile.
- 🚀 **Zero build** — the site is plain static files under `site/`; only the GitHub Pages copy is generated (`remake/build-gh-pages.py`).
- 🗂️ **598 pages, zero dead ends** — 565 working tool pages, 13 category hubs, full directory search, favorites, recent, settings, guides, alternatives, compare, about/privacy/terms.
- 🤖 **Agent-readable** — ships `llms.txt`, `llms-full.txt`, `sitemap-0.xml`, JSON-LD metadata.
- 🗣️ **No contact / tool-request page** — those links were deliberately removed.

## Screenshots

| Desktop (1440×900) | Phone (390×844) |
| --- | --- |
| ![Garage Miii desktop](brand/shot-desktop.png) | <img src="brand/shot-phone.png" width="260" alt="Garage Miii phone"> |

## Project structure

```
.
├── site/                   # The website — this folder is what gets served (static, no build)
│   ├── index.html          # Desktop workspace (the new homepage)
│   ├── desktop.css         # Desktop shell: window chrome, big animated icons, dock, files, toasts
│   ├── gmfs.js             # IndexedDB file system behind the desktop files (GMFS)
│   ├── desktop.js          # Window manager, app registry, dock, start menu, ⌘K search
│   ├── styles.css          # Site styles (palette variables, layout, components)
│   ├── pages.css           # Styles for generated sub-pages
│   ├── gm-pages.js         # Sub-page behaviour: directory filter, favorites, recent, settings
│   ├── embed.js            # ?embed=1 mode: hides site chrome inside desktop windows
│   ├── home/               # The classic scrolling homepage (kept as a "Home" app)
│   ├── tools/<id>/         # 565 tool pages (each loads its captured engine workbench)
│   ├── tools/wasm-image-studio/  # Hand-built WASM image studio (studios/image-studio.js)
│   ├── tools/wasm-pdf-studio/    # Hand-built WASM PDF studio (studios/pdf-studio.js)
│   ├── studios.css         # Styles for both studio pages
│   ├── wasm/               # gm-wasm.js + vendored jSquash codecs, PDFium WASM, test fixtures
│   ├── images/ … wasm/     # 13 category hubs (86 image, 61 PDF, 99 developer, … + 2 WASM = 565)
│   ├── all-tools/          # Searchable directory of all 565 tools
│   ├── favorites/ recent/ settings/
│   ├── alternatives/       # Hub + 5 local-alternative pages (iLovePDF, Smallpdf, TinyPNG, CyberChef, Ezgif)
│   ├── guides/             # Guides hub + 2 guides
│   ├── compare/garage-miii-vs-cloud-tools/
│   ├── about/ privacy/ terms/
│   ├── _astro/             # 12 client-side tool engines + vendor bundles
│   ├── _ext/               # Self-hosted fonts (Plus Jakarta Sans, JetBrains Mono)
│   ├── _remake/runtime.js  # Small runtime: API replay, unmade-page notice, form guard
│   ├── favicon.svg / .ico  # Garage Miii favicons
│   ├── icon-*.png          # PWA / touch icons (180, 192, 512)
│   ├── og-image.png        # Social share image (1200×630)
│   ├── llms.txt / llms-full.txt / sitemap-0.xml / manifest.webmanifest.bin
│   └── search-index.json
├── brand/                  # Brand source + generators
│   ├── logo.svg            # Master logo (also site/favicon.svg)
│   ├── icon-*.png, favicon.ico, favicon-48/96.png
│   ├── og-image.png, og.html, make-brand.mjs   # OG image + icon generator
│   ├── hero.png, sticker.png, make-hero.mjs    # README art generator
│   └── shot-desktop.png, shot-phone.png
├── .github/workflows/pages.yml  # Builds docs/ with remake/build-gh-pages.py → GitHub Pages
├── vercel.json             # Static deploy config (outputDirectory: site)
├── package.json
├── REPORT.md               # Latest remake score report
├── MAKE-IT-YOURS.md        # Slot-by-slot swap checklist
└── remake/                 # Remake engine records
    ├── remake.json         # Config (viewport sizes, thresholds, seed, url)
    ├── content.json        # 370 content slots + applied swaps
    ├── ledger.json         # Capture ledger (files, trackers removed)
    ├── recon.json          # Reconstructed design tokens
    ├── build-pages.py      # Generates the 598 sub-pages from search-index + tool configs
    ├── tool-configs.json   # Captured workbench configs for 565 JS tools
    ├── build-gh-pages.py   # Builds the /garage-miii/ sub-path copy for GitHub Pages
    ├── score.json / score-before-swaps.json
    └── rendered/           # Rendered snapshots (gitignored)
```

## Run locally

No build step. Serve `site/` with any static server:

```bash
npx serve site
# or
python3 -m http.server 4310 --directory site
```

Then open <http://localhost:4310>.

> The remake engine's own server also works when the engine is installed:
> `node <remake>/engine/bin/remake.mjs serve --port 4310`.

## Deploy

The site is fully static, so any static host works (Vercel, Netlify, Cloudflare Pages, GitHub Pages, S3…).

The site is public — there is no passcode gate. `vercel.json` sets `outputDirectory: site`; import the repo in Vercel, or deploy from the CLI with `vercel --prod`.

Live: **<https://garage-miii.vercel.app>** (Vercel) and **<https://strdst7.github.io/garage-miii/>** (GitHub Pages).

### GitHub Pages

GitHub Pages serves project sites from a sub-path (`/garage-miii/`), so absolute URLs have to be rewritten. `remake/build-gh-pages.py` does that and injects `window.__GM_BASE__`, which `desktop.js`, `gm-pages.js` and the patched `_remake/runtime.js` respect (links, tool fetches, embedded API responses, window iframes).

```bash
python3 remake/build-gh-pages.py docs /garage-miii   # output dir, base path
```

The workflow `.github/workflows/pages.yml` runs on every push to `main`: `node remake/fetch-wasm-assets.mjs` pulls the two WASM binaries that are too big for git (`pdfium.wasm` 5.1 MB, `avif_enc.wasm` 3.3 MB, checksum-verified from npm's CDN), `remake/build-gh-pages.py` builds `docs/`, then `actions/deploy-pages` publishes it. `docs/` and those two `.wasm` files are **not committed** — they are generated/fetched at build time and gitignored. Pages has to be enabled once in the repo: **Settings → Pages → Source = GitHub Actions**.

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
  "icon": { "base": "page", "motif": "merge", "anim": "in" },
  "keywords": "merge combine join append pdf",
  "rank": 1
}
```

Adding a tool = dropping one file in its folder and running `remake/build-tools-data.py` + `remake/build-pages.py`. `build-tools-data.py` rebuilds `site/search-index.json` (spotlight + Favorites/Recent lists) and `site/gm-explorer.json` (what the desktop explorer windows read); `build-pages.py` reads those files as the single source of truth for the hub pages, the 565 tool pages, the sitemap and `site/gm-toolicons.js`. Icons: `base` is the category shape, `motif` + `anim` say what the tool does and how it moves — see `remake/tool-icons.json` for the 12 bases / 67 motifs and the regex rules used when a file does not carry an explicit `icon`.

## Desktop explorer windows

Opening a desktop app (Image Converter, PDF Converter, Video & Audio, Text Tools, CSV & JSON, Dev Tools, Design Tools, Everyday Tools, Business Docs, Social Images, Security Tools, All Tools) does **not** drop you straight into a converter — it opens a File-Explorer style window on that folder:

- **Left** — the folder's features as a grid of large animated icons (61 PDF features: Merge, Split, Compress, Annotate, Sign, Watermark, Page numbers, Rotate, Protect, Unlock, N-up, Booklet, Bates, Redact, Flatten, Compare, PDF→JPG/PNG/WebP/HTML/Text, Text/Word/HTML/Markdown→PDF …), each icon drawn to show what that tool does. The app's own WASM studio (Image Converter / PDF Converter) is pinned first in its folder.
- **Right** — the **details pane**: big preview icon, name, description, `Open` and `Page ↗` buttons, and metadata rows (`Type`, `Folder`, `File`, `Icon`, `Runs`) in the spirit of Windows Explorer's Details pane. Click any icon to update it; arrow keys move the selection, `Enter` or a double-click opens that tool in its own window.
- **Toolbar** — breadcrumb `miii_garage / desktop / <cat>` and a live search box (`resize` → the six resize tools out of 565).
- **Status bar** — `62 items   1 selected · Split PDF`.
- **All Tools** opens the same window on the whole 565-tool garage; below 820px the details pane drops under the grid.

## Desktop workspace

`site/index.html` is an OS-style shell, not a scrolling page:

- **Top bar** — Start button, Apps / Switch window / Classic site, a Search button, a "WASM · 100% local" chip and the clock.
- **Icon grid** — 17 apps (Image Converter, PDF Converter, My Files, Video & Audio, Text Tools, CSV & JSON, Dev Tools, Design Tools, Everyday Tools, Business Docs, Social Images, Security Tools, All Tools, Favorites, Recent, Settings, Classic Site). No tiles: every app is a **bare line icon** floating on the wallpaper, 88px of artwork in a 132px hit area, drawn with `currentColor` so it takes the ink cycle straight on the backdrop (dark theme: white → green → blue → white; light theme: black → green → blue → black, so no beat fades into the background; the wave is staggered tile by tile, `--d = i * 0.19s`). Each icon adds a motion that matches its app: the PDF page is cut in two and merged back into one, Video & Audio pumps an equaliser, Text rewrites its lines with a caret, CSV & JSON grows its bars, My Files slides a page in and out of the folder, All Tools lights its cells in order, and so on. The dock keeps the same treatment: bare icons tinted per app (colour mixed toward the theme ink), no boxes. Files on the desktop are bare too — the glyph is tinted by kind (image blue, PDF red, text amber). `prefers-reduced-motion` stops all of it.
- **Tool icons** — every one of the 565 tool cards and tool pages carries its own animated pictogram, drawn to show what the tool does: a category base shape (folded page for PDF/Text/Business, picture frame for Images, table for Data, brackets for Developer, palette for Design, shield for Security, folder for Files, chip for WASM) plus a **motif for the action** — a bookmark ribbon dropping onto a page, split halves with outward arrows, merge arrows pulling inward, the compress bounce, the padlock turning, a water droplet for watermarking, `#` for page numbers and counters, scissors for trimming, a key for JWT/keys, a magnifier for extract/find, a clock for time tools, QR squares, barcode bars, an eye for viewers, a pen for editors/sign/annotate, sparkles for the AI-flavoured tools, a people cluster for social, swap arrows for every converter. Artwork is inline SVG (`48×48` viewBox, `2px` round strokes, `currentColor`) so it follows the theme; each icon is tinted with its category colour mixed toward the theme ink, loops a 2.4 s animation on the motif, and is staggered per card (`--d` from the tool id hash) so a grid breathes instead of pulsing in unison. `remake/tool-icons.json` is the single source of truth: bases, 67 motifs, ordered per-category regex rules, per-category fallbacks and an `overrides` map for the handful a rule reads wrong. `remake/build-tool-icons.py` authors the JSON, `remake/build-pages.py` classifies every tool, inlines the SVG, and regenerates `site/gm-toolicons.js` for the dynamic cards (Favorites, Recent, spotlight). CSS lives at the end of `site/pages.css`; `prefers-reduced-motion` stops every motif.
- **Desktop files** — anything a studio produces lands on the desktop (and in **My Files**) straight away, the way a real OS does it. Drag a tile onto another window to hand the file over, double-click to download, `Delete` to remove, or drop files from your computer onto the desktop to import them.
- **Windows** — every app is a real page loaded in an `<iframe>` (`…?embed=1` hides the sidebar/topbar/footer). Drag the title bar, resize from the corner, minimise / maximise / close, double-click the title bar to maximise, `⌘W`/`Ctrl+W` closes the top window.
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

**Type:** Plus Jakarta Sans (400–800) for UI, JetBrains Mono (500/700) for code.

## What was rebranded

- **Name** — all visible copy, FAQ, headings, tables, footer, `<title>`, Open Graph/Twitter meta, JSON-LD, `manifest.webmanifest`, `llms.txt`, `llms-full.txt`, `sitemap-0.xml` and strings inside the 12 JS tool engines (sample text, watermarks, download filenames, `localStorage` keys, telemetry host).
- **Logo & icons** — new "M + iii" mark: `favicon.svg`, `favicon.ico`, 48/96/180/192/512 PNGs, and the sidebar logo.
- **OG image** — new 1200×630 card (`og-image.png`) in the brand palette.
- **Links** — internal comparison slug and Google-favorites query renamed to `garage-miii`; external fallback links removed.
- **Removed** — contact & tool-request links/meta, email placeholders, and placeholder domains from schema/llms files.
- **Untouched** — layout, styles, tool engines' logic, colour palette, fonts. CSS class prefixes (`jk-`) remain as internal names.

## Known limits

- **Generated sub-pages.** `/` is the captured homepage; the other 592 pages (565 tool pages, 12 category hubs, `/all-tools/`, `/alternatives/`, `/guides/`, `/compare/…`, `/about/`, `/privacy/`, `/terms/`, `/favorites/`, `/recent/`, `/settings/`) are generated from `search-index.json` plus the captured tool configs, so every internal link navigates instead of dead-ending. Tool pages mount the same local engine workbenches used by the site (image, PDF, dev, data, text, media, design, files, business, calc, security); long-form SEO copy from the original sub-pages was not copied.
- **Placeholder domain.** `remake/remake.json` and a few metadata strings use `garage-miii.example` — replace with the real domain when available.
- **Swap checklist 7%.** 27 of 370 homepage content slots are swapped to Garage Miii; the rest of the captured homepage copy (long-form FAQ/comparison sections) remains as captured. The generated sub-pages are written fresh for Garage Miii.
- **Numerical copy.** Tool counts in copy (565) match the captured catalogue, not a live count of whichever tools load.

## Remake score

```
REMAKE REPORT

Gate              Result   Evidence
Captured          PASS     1 page, 53 files
Desktop match     PASS     lowest screen 100.00% (pass mark 98%), heights equal
Phone match       PASS     lowest screen 100.00% (pass mark 98%), heights equal
Motion match      PASS     lowest of 24 frames 100.00% (pass mark 95%)
Score is current  PASS     matched before swaps; differs later on purpose
Swap checklist    NOT YET  370 slots, 7% yours (board removed)
Live and private  NOT YET  not deployed
```

## Credits

- [Remake](https://github.com/rubenhassid1/remake) by Ruben Hassid — capture, score, swap and ship engine.
- Fonts: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — SIL Open Font License.
- Layout and interaction design derive from the captured original site; only the brand layer was replaced.

## License

[Apache License 2.0](LICENSE) — see [`LICENSE`](LICENSE).
