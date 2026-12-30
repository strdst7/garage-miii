# Remake report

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

---

Paste from `node <remake>/engine/bin/remake.mjs report`. The two open gates are the engine's own workflow: **Swap checklist** counts captured-homepage copy slots (this remake replaced the brand layer and generated fresh sub-pages instead), and **Live and private** is set only by `remake ship` (a passcode-gated deploy into the engine's own repo). Garage Miii is public and live on Vercel and GitHub Pages.
