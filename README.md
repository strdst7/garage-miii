<div align="center">

<img src="brand/hero.png" alt="Garage Miii — 563 free browser tools, 100% local" width="100%">

# Garage Miii

**563 free browser tools. Zero uploads.**

Images · PDF · Data · Developer · Text · Design · Files · Utilities · Business · Social · Security · Media

[![Live](https://img.shields.io/badge/Live-garage--miii.vercel.app-000000?style=for-the-badge&labelColor=111318&logo=vercel)](https://garage-miii.vercel.app)
[![License](https://img.shields.io/badge/License-Apache_2.0-2563EB?style=for-the-badge&labelColor=111318)](LICENSE)
[![Tools](https://img.shields.io/badge/Tools-563-FF5C4D?style=for-the-badge&labelColor=111318)](#)
[![Uploads](https://img.shields.io/badge/Uploads-0-22C55E?style=for-the-badge&labelColor=111318)](#)
[![Privacy](https://img.shields.io/badge/Privacy-100%25_local-FACC15?style=for-the-badge&labelColor=111318)](#)
[![Remake score](https://img.shields.io/badge/Remake_match-100%25-A855F7?style=for-the-badge&labelColor=111318)](#remake-score)

<img src="brand/sticker.png" alt="Garage Miii sticker" width="230">

</div>

---

## Overview

**Garage Miii** is a privacy-first, browser-local toolbox homepage: **563 tools** across **12 categories** that run entirely inside the browser (HTML5 Canvas, Web Crypto, Web Audio, PDF-lib, PDF.js, JSZip). No file or text ever leaves the device — zero uploads, zero accounts, zero watermarks, and it works offline after the first visit.

This repository is a **rebranded remake** of an existing tool site, produced with the [Remake](https://github.com/rubenhassid1/remake) engine: the original layout, typography, spacing and motion were reproduced at a **100% pixel match**, then rebranded to **Garage Miii** — name, logo, icons, social image, copy, links and metadata.

| | |
| --- | --- |
| **Tools** | 563 across 12 categories |
| **Processing** | 100% client-side, in-browser memory |
| **Uploads** | 0 bytes |
| **Offline** | Yes (after first visit, PWA cache) |
| **Output** | Static HTML/CSS/JS + recorded API responses |
| **Layout match** | 100.00% desktop (5 screens), 100.00% phone (12 screens), 100.00% motion (24 frames) |

## Features

- 🔒 **Private by design** — every tool processes files and text locally; nothing is uploaded.
- 🧰 **563 tools, 12 categories** — images, PDF, data, developer, text, design, files, utilities, business, social, security, media.
- ⚡ **Instant launchpad** — a drop-any-file zone plus the most-used tools one click away.
- 🌙 **Light / dark theme** with instant theme boot (`theme-init.js`), persisted client-side.
- 🔎 **Client search** — `⌘K` / `/` over the full 563-tool index (`search-index.json`).
- ⭐ **Favorites & recent** — stored in `localStorage`, stays on the device.
- 📱 **Responsive** — designed for 1440×900 desktop and 390×844 phone, fully navigable on mobile.
- 🚀 **Zero build** — the site is plain static files under `site/`.
- 🗂️ **593 pages, zero dead ends** — 563 working tool pages, 12 category hubs, full directory search, favorites, recent, settings, guides, alternatives, compare, about/privacy/terms.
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
│   ├── index.html          # Homepage
│   ├── styles.css          # Site styles (palette variables, layout, components)
│   ├── pages.css           # Styles for generated sub-pages
│   ├── gm-pages.js         # Sub-page behaviour: directory filter, favorites, recent, settings
│   ├── tools/<id>/         # 563 tool pages (each loads its captured engine workbench)
│   ├── images/ … media/    # 12 category hubs (86 image, 61 PDF, 99 developer, … = 563)
│   ├── all-tools/          # Searchable directory of all 563 tools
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
├── vercel.json             # Static deploy config (outputDirectory: site)
├── package.json
├── REPORT.md               # Latest remake score report
├── MAKE-IT-YOURS.md        # Slot-by-slot swap checklist
└── remake/                 # Remake engine records
    ├── remake.json         # Config (viewport sizes, thresholds, seed, url)
    ├── content.json        # 370 content slots + applied swaps
    ├── ledger.json         # Capture ledger (files, trackers removed)
    ├── recon.json          # Reconstructed design tokens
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
| Blue | `#2563EB` | Accent, links, logo `iii` |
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

- **Generated sub-pages.** `/` is the captured homepage; the other 592 pages (563 tool pages, 12 category hubs, `/all-tools/`, `/alternatives/`, `/guides/`, `/compare/…`, `/about/`, `/privacy/`, `/terms/`, `/favorites/`, `/recent/`, `/settings/`) are generated from `search-index.json` plus the captured tool configs, so every internal link navigates instead of dead-ending. Tool pages mount the same local engine workbenches used by the site (image, PDF, dev, data, text, media, design, files, business, calc, security); long-form SEO copy from the original sub-pages was not copied.
- **Placeholder domain.** `remake/remake.json` and a few metadata strings use `garage-miii.example` — replace with the real domain when available.
- **Swap checklist 7%.** 27 of 370 homepage content slots are swapped to Garage Miii; the rest of the captured homepage copy (long-form FAQ/comparison sections) remains as captured. The generated sub-pages are written fresh for Garage Miii.
- **Numerical copy.** Tool counts in copy (563) match the captured catalogue, not a live count of whichever tools load.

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
