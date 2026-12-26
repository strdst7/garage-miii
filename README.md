# Garage Miii

Privacy-first browser toolbox homepage — **563 free tools**, everything runs locally in the browser (zero uploads).

Rebranded remake of the original tool site, built with [Remake](https://github.com/rubenhassid1/remake). Layout, motion and a 100% pixel match are preserved; the brand, logo, icons, OG image, copy, links and metadata are now **Garage Miii**.

## What's here

| Where | What |
| --- | --- |
| `site/` | The website. This folder is what gets served (static). |
| `brand/` | Logo SVG, PNG icons (48/96/180/192/512), `favicon.ico`, OG image (1200×630) and the `make-brand.mjs` generator. |
| `middleware.js` | Passcode gate (Vercel middleware). Remove the `REMAKE_PASSCODE` env var to open the site. |
| `vercel.json` | Static output config (`outputDirectory: site`, `noindex` header). |
| `REPORT.md` | Latest remake score report. |
| `remake/` | Remake engine records (content slots, ledger, recon, config). |

## Preview locally

```bash
npx serve site          # or: python3 -m http.server 4310 --directory site
```

## Notes

- Only the homepage (`/`) was captured/remade. Links to other pages show a small "This page isn't part of this remake" notice instead of navigating.
- `remake/remake.json` holds the placeholder domain `garage-miii.example` — replace it with the real domain when one exists.
- Contact / tool-request links and all references to the original brand were removed.
