// Builds the Garage Miii brand assets: logo SVG, PNG icons, favicon.ico and og-image.png.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "/workspace/remake/node_modules/playwright/index.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.join(here, "..", "site");

const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <title>Garage Miii</title>
  <rect x="4" y="4" width="56" height="56" rx="14" fill="#111318"/>
  <rect x="8" y="8" width="48" height="48" rx="10" fill="#FAF9F6" stroke="#111318" stroke-width="2"/>
  <path d="M19 40.5V22l13 12.5L45 22v18.5" stroke="#111318" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="20" y="45.5" width="6" height="6" rx="2" fill="#2563EB"/>
  <rect x="29" y="45.5" width="6" height="6" rx="2" fill="#2563EB"/>
  <rect x="38" y="45.5" width="6" height="6" rx="2" fill="#2563EB"/>
</svg>
`;

fs.writeFileSync(path.join(here, "logo.svg"), LOGO);

const fontDir = path.join(site, "_ext", "fonts.gstatic.com", "s", "plusjakartasans", "v12");
const fontFiles = fs.readdirSync(fontDir).filter((f) => f.endsWith(".woff2")).map((f) => path.join(fontDir, f));
const fontFaces = fontFiles
  .map((f, i) => `@font-face{font-family:'PJS';src:url("file://${f}") format("woff2");font-weight:${[400, 500, 600, 700, 800][i % 5]};}`)
  .join("\n");

const OG = `<!doctype html><html><head><meta charset="utf-8"><style>
${fontFaces}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:630px;background:#FBFBF8;font-family:'PJS',system-ui,sans-serif;position:relative;overflow:hidden;color:#141414}
body::before{content:"";position:absolute;inset:0;background-image:radial-gradient(#E6E4DD 1.4px,transparent 1.6px);background-size:28px 28px}
.left{position:absolute;left:72px;top:68px;width:640px}
.brandrow{display:flex;align-items:center;gap:18px}
.brandrow svg{width:46px;height:46px;flex:none}
.brandrow span{font-size:26px;font-weight:600;letter-spacing:.5px}
h1{margin-top:74px;font-size:70px;line-height:1.12;font-weight:700;letter-spacing:-1.5px}
h1 em{font-style:normal;color:#2563EB}
p{margin-top:26px;font-size:25px;line-height:1.45;font-weight:400;color:#4B5563}
.cta{margin-top:44px;display:inline-block;background:#18181B;color:#fff;font-size:23px;font-weight:500;border-radius:12px;padding:17px 28px}
.card{position:absolute;left:735px;top:68px;width:390px;height:495px;background:#fff;border:4px solid #141414;border-radius:28px;box-shadow:8px 8px 0 #141414;padding:34px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:175px 175px 120px;gap:16px}
.tile{border:2.5px solid #141414;border-radius:18px;padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between}
.tile .lab{font-size:19px;font-weight:500;text-transform:uppercase;letter-spacing:.3px}
.tile .val{font-size:44px;font-weight:600;letter-spacing:-1px}
.wide{grid-column:span 2}
.blue{background:#246BFD;color:#fff}.coral{background:#FF5247;color:#fff}.lime{background:#B2F246;color:#141414}.lav{background:#B8AEFF;color:#141414}.gold{background:#FFD02C;color:#141414}
</style></head><body>
<div class="left">
  <div class="brandrow">${LOGO.replace('width="56" height="56"', 'width="46" height="46"')}<span>GARAGE-MIII</span></div>
  <h1>563 Free Online<br><em>Browser Tools.</em></h1>
  <p>PDFs, images, video, audio, code, data &amp; design.<br>100% private local processing. Zero uploads.</p>
  <div class="cta">Open it in your browser &rarr;</div>
</div>
<div class="card">
  <div class="tile blue"><span class="lab">Images</span><span class="val">99+</span></div>
  <div class="tile coral"><span class="lab">PDF</span><span class="val">61+</span></div>
  <div class="tile lime"><span class="lab">Data</span><span class="val">41+</span></div>
  <div class="tile lav"><span class="lab">Dev</span><span class="val">149+</span></div>
  <div class="tile gold wide"><span class="lab">0 Bytes Uploaded</span><span class="val">LOCAL</span></div>
</div>
</body></html>`;

fs.writeFileSync(path.join(here, "og.html"), OG);

const browser = await chromium.launch();
const ctx = await browser.newContext({ deviceScaleFactor: 1 });
const page = await ctx.newPage();

// PNG icons from the SVG, transparent background, exact pixel sizes.
const svgUrl = "data:image/svg+xml;base64," + Buffer.from(LOGO).toString("base64");
const iconSpecs = [
  ["favicon-48x48.png", 48],
  ["favicon-96x96.png", 96],
  ["icon-180.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
];
for (const [name, size] of iconSpecs) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<!doctype html><html><body style="margin:0;background:transparent"><img src="${svgUrl}" style="display:block;width:${size}px;height:${size}px"></body></html>`,
  );
  await page.screenshot({ path: path.join(here, name), omitBackground: true });
}

// og-image.png
await page.setViewportSize({ width: 1200, height: 630 });
await page.goto("file://" + path.join(here, "og.html"));
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(here, "og-image.png") });

await browser.close();
console.log("brand assets written to", here);
