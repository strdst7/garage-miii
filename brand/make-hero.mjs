// Builds the README hero banner and the die-cut sticker for Garage Miii.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "/workspace/remake/node_modules/playwright/index.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.join(here, "..", "site");
const logo = fs.readFileSync(path.join(here, "logo.svg"), "utf8");

const fontDir = path.join(site, "_ext", "fonts.gstatic.com", "s", "plusjakartasans", "v12");
const fontFiles = fs.readdirSync(fontDir).filter((f) => f.endsWith(".woff2")).map((f) => path.join(fontDir, f));
const fontFaces = fontFiles
  .map((f, i) => `@font-face{font-family:'PJS';src:url("file://${f}") format("woff2");font-weight:${[400, 500, 600, 700, 800][i % 5]};}`)
  .join("\n");

const shotB64 = fs.readFileSync(path.join(here, "shot-desktop.png")).toString("base64");

const HERO = `<!doctype html><html><head><meta charset="utf-8"><style>
${fontFaces}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1280px;height:440px;background:#FBFBF8;font-family:'PJS',system-ui,sans-serif;position:relative;overflow:hidden;color:#141414}
body::before{content:"";position:absolute;inset:0;background-image:radial-gradient(#E6E4DD 1.3px,transparent 1.5px);background-size:26px 26px}
.band{position:absolute;left:0;top:0;bottom:0;width:14px;background:#2563EB}
.left{position:absolute;left:62px;top:40px;width:560px}
.brandrow{display:flex;align-items:center;gap:14px}
.brandrow svg{width:46px;height:46px;flex:none}
.brandrow span{font-size:27px;font-weight:700;letter-spacing:-.4px}
h1{margin-top:26px;font-size:52px;line-height:1.04;font-weight:800;letter-spacing:-1.8px}
h1 em{font-style:normal;color:#2563EB}
p{margin-top:16px;font-size:17.5px;line-height:1.5;font-weight:400;color:#4B5563;max-width:520px}
.tags{margin-top:22px;display:flex;gap:8px;flex-wrap:wrap}
.tag{font-size:13px;font-weight:600;letter-spacing:.2px;border:2px solid #141414;border-radius:99px;padding:6px 13px;background:#fff}
.tag.blue{background:#2563EB;color:#fff}
.tag.yellow{background:#FACC15}
.tag.coral{background:#FF5C4D;color:#fff}
.shot{position:absolute;right:56px;top:44px;width:588px;height:352px;border:4px solid #141414;border-radius:18px;overflow:hidden;box-shadow:9px 9px 0 #141414;background:#fff}
.shot img{display:block;width:100%;height:auto}
.shot::after{content:"";position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(to bottom,rgba(251,251,248,0),rgba(251,251,248,.96))}
.sticker{position:absolute;right:82px;bottom:28px;background:#FAF9F6;border:3px solid #141414;border-radius:14px;padding:8px 15px;display:flex;align-items:center;gap:9px;box-shadow:4px 4px 0 #141414;transform:rotate(-4deg)}
.sticker svg{width:26px;height:26px}
.sticker b{font-size:16px;font-weight:700;letter-spacing:-.2px}
</style></head><body>
<div class="band"></div>
<div class="left">
  <div class="brandrow">${logo.replace('width="56" height="56"', 'width="46" height="46"')}<span>Garage Miii</span></div>
  <h1>563 free <em>browser</em><br>tools.</h1>
  <p>PDFs, images, video, audio, code, data &amp; design — 100% local in your browser. Zero uploads, zero sign-ups, zero watermarks.</p>
  <div class="tags">
    <span class="tag blue">0 bytes uploaded</span>
    <span class="tag yellow">100% local</span>
    <span class="tag">Works offline</span>
    <span class="tag coral">Free forever</span>
  </div>
</div>
<div class="shot"><img src="data:image/png;base64,${shotB64}"></div>
<div class="sticker">${logo.replace('width="56" height="56"', 'width="26" height="26"')}<b>Garage Miii</b></div>
</body></html>`;

fs.writeFileSync(path.join(here, "hero.html"), HERO);

// Die-cut sticker: transparent background, white cut line around logo + wordmark.
const STICKER = `<!doctype html><html><head><meta charset="utf-8"><style>
${fontFaces}
*{box-sizing:border-box;margin:0;padding:0}
body{width:720px;height:280px;background:transparent;font-family:'PJS',system-ui,sans-serif;display:flex;align-items:center;justify-content:center}
.cut{position:relative;padding:24px;background:#fff;border-radius:52px;filter:drop-shadow(0 5px 0 rgba(0,0,0,.22))}
.inner{display:flex;align-items:center;gap:22px;border:5px solid #141414;border-radius:30px;padding:18px 30px 18px 24px;background:#FAF9F6}
.inner svg{width:92px;height:92px;flex:none}
.word{display:flex;flex-direction:column;line-height:1}
.word b{font-size:50px;font-weight:800;letter-spacing:-1.6px;color:#141414}
.word span{margin-top:9px;font-size:18px;font-weight:600;letter-spacing:2.8px;color:#2563EB;text-transform:uppercase}
</style></head><body>
<div class="cut"><div class="inner">${logo.replace('width="56" height="56"', 'width="92" height="92"')}<div class="word"><b>Garage Miii</b><span>local tools</span></div></div></div>
</body></html>`;

fs.writeFileSync(path.join(here, "sticker.html"), STICKER);

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

await page.setViewportSize({ width: 1280, height: 440 });
await page.goto("file://" + path.join(here, "hero.html"));
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(150);
await page.screenshot({ path: path.join(here, "hero.png") });

await page.setViewportSize({ width: 720, height: 280 });
await page.goto("file://" + path.join(here, "sticker.html"));
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(150);
await page.screenshot({ path: path.join(here, "sticker.png"), omitBackground: true });

await browser.close();
console.log("hero.png (1280x440) + sticker.png (720x280) written");
