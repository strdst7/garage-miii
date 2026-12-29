/* Garage Miii Desktop — window manager, icons, dock, start menu and spotlight.
   Every app is the real local tool page, mounted in a window. Nothing is uploaded. */
(function () {
  "use strict";
  const BASE = window.__GM_BASE__ || "/";
  const url = (route) => BASE + String(route).replace(/^\/+/, "");
  const $ = (sel, r = document) => r.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- icons ---------------- */
  const P = {
    image: '<path d="M4 5h16v14H4z"/><circle cx="9" cy="10" r="1.6"/><path d="M5 17l4.5-4.5L13 16l2.5-2.5L19 17"/>',
    pdf: '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4"/><path d="M10.5 16.5v-5h1.6a1.7 1.7 0 0 1 0 3.4h-1.6"/>',
    media: '<path d="M5 5.5h14v13H5z"/><path d="M10 9.5l5 2.8-5 2.8z" fill="currentColor" stroke="none"/>',
    images: '<path d="M3.5 6.5h12v9h-12z"/><path d="M6 17.5h12v-9"/><path d="M5 13l2.6-2.6L10 12.7l1.7-1.7 2.2 2.2"/>',
    data: '<path d="M4 20V9"/><path d="M10 20V4"/><path d="M16 20v-8"/><path d="M22 20H2"/>',
    developer: '<path d="M9 7l-5 5 5 5"/><path d="M15 7l5 5-5 5"/>',
    text: '<path d="M5 6h14"/><path d="M5 11h14"/><path d="M5 16h9"/><path d="M5 20h6"/>',
    design: '<circle cx="12" cy="12" r="8.5"/><circle cx="9.4" cy="9.8" r="1.25" fill="currentColor" stroke="none"/><circle cx="14.4" cy="9.8" r="1.25" fill="currentColor" stroke="none"/><circle cx="9.4" cy="14.4" r="1.25" fill="currentColor" stroke="none"/>',
    files: '<path d="M3.5 7.5h6l2 2.2h9v9.8h-17z"/>',
    utilities: '<path d="M14.5 6.5a3.8 3.8 0 0 0 5 5l-8.4 8.4a2.1 2.1 0 0 1-3-3l8.4-8.4a3.8 3.8 0 0 1-2-2z"/>',
    business: '<path d="M4 8.5h16v11H4z"/><path d="M9 8.5V6.6A1.6 1.6 0 0 1 10.6 5h2.8A1.6 1.6 0 0 1 15 6.6v1.9"/><path d="M4 13h16"/>',
    social: '<circle cx="7" cy="12" r="2.6"/><circle cx="17" cy="6.5" r="2.2"/><circle cx="17" cy="17.5" r="2.2"/><path d="M9.4 11l5.4-3"/><path d="M9.4 13l5.4 3"/>',
    security: '<path d="M12 3.5l7.5 2.7v5.6c0 4.4-3 7.9-7.5 9.2-4.5-1.3-7.5-4.8-7.5-9.2V6.2z"/><path d="M9 12.2l2.2 2.2L15.2 10"/>',
    wasm: '<path d="M4.5 8.5l3 7 2.4-5 2.4 5 3-7"/><path d="M19.5 8.5v7"/>',
    grid: '<path d="M4 4.5h6v6H4z"/><path d="M14 4.5h6v6h-6z"/><path d="M4 13.5h6v6H4z"/><path d="M14 13.5h6v6h-6z"/>',
    star: '<path d="M12 4l2.5 5.2 5.5.8-4 3.9 1 5.6L12 16.8 7 19.5l1-5.6-4-3.9 5.5-.8z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>',
    gear: '<circle cx="12" cy="12" r="3.1"/><path d="M12 3.5v2.2M12 18.3v2.2M4.9 7.8l1.9 1.1M17.2 15.1l1.9 1.1M4.9 16.2l1.9-1.1M17.2 8.9l1.9-1.1"/>',
    home: '<path d="M4 11l8-6.5 8 6.5"/><path d="M6 10.2V19.5h12v-9.3"/><path d="M10 19.5v-5h4v5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.2 4.2"/>',
    sparkle: '<path d="M12 4l1.7 4.6L18 10.3l-4.3 1.7L12 16.6l-1.7-4.6L6 10.3l4.3-1.7z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
  };
  /* icons that need separate parts to animate: the motion itself shows what the app does */
  const ART = {
    // PDF: one page is cut into two halves, the halves slide apart, then merge back into one page
    split: '<rect class="gm-one" x="5.2" y="4.4" width="13.6" height="15.2" rx="1.7"/>' +
           '<path class="gm-one gm-oneln" d="M8.2 9.4h7.6"/><path class="gm-one gm-oneln" d="M8.2 13h5.4"/>' +
           '<g class="gm-half gm-h1"><rect x="5.2" y="4.4" width="6.6" height="15.2" rx="1.7"/><path d="M7.3 9.4h2.4M7.3 13h2.4"/></g>' +
           '<g class="gm-half gm-h2"><rect x="12.2" y="4.4" width="6.6" height="15.2" rx="1.7"/><path d="M14.3 9.4h2.4M14.3 13h2.4"/></g>' +
           '<path class="gm-cut" d="M12 2.8v18.4" stroke-dasharray="2.2 3.2"/>',
    // Media: a frame with an equaliser inside, the bars keep processing up and down
    wave: '<rect x="3.4" y="5.2" width="17.2" height="13.6" rx="2.8"/>' +
          '<path class="gm-bar b1" d="M8.3 14.6V9.4"/><path class="gm-bar b2" d="M12 16.2V7.8"/><path class="gm-bar b3" d="M15.7 14.6V9.4"/>',
    // Text: lines are rewritten one after another, caret following down = text changing into text
    type: '<path class="gm-ln l1" d="M5 7.4h13"/><path class="gm-ln l2" d="M5 12.2h13"/><path class="gm-ln l3" d="M5 17h7.5"/>' +
          '<path class="gm-caret-ln" d="M19.4 5.9v3"/>',
    // My Files: a page keeps sliding in and out of the folder
    folder: '<path d="M3.4 8.4h5.8l1.9 2.2h9.5v8.8H3.4z"/>' +
            '<path class="gm-doc" d="M8.8 3.6h5l1.9 1.9v6.5H8.8z"/><path class="gm-doc" d="M10.6 7.6h3"/>',
  };
  const svg = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.grid}</svg>`;
  const artSvg = (app) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ART[app.art] || P[app.icon] || P.grid}</svg>`;

  /* ---------------- app registry ---------------- */
  const APPS = [
    { id: "wasm-image-studio", name: "Image Converter", tag: "WASM", icon: "image", tint: "#2563EB", anim: "ink", route: "/tools/wasm-image-studio/", dock: true, cat: "images", pin: "wasm-image-studio" },
    { id: "wasm-pdf-studio", name: "PDF Converter", tag: "WASM", icon: "pdf", tint: "#E11D48", anim: "split", art: "split", route: "/tools/wasm-pdf-studio/", dock: true, cat: "pdf", pin: "wasm-pdf-studio" },
    { id: "os-core", name: "OS Core", tag: "WASM", icon: "wasm", tint: "#0D9488", anim: "chip", custom: "core" },
    { id: "my-files", name: "My Files", tag: "", icon: "files", tint: "#16A34A", anim: "folder", art: "folder", custom: "files" },
    { id: "media", name: "Video & Audio", tag: "", icon: "media", tint: "#D946EF", anim: "wave", art: "wave", route: "/media/", dock: true, cat: "media" },
    { id: "text", name: "Text Tools", tag: "", icon: "text", tint: "#EAB308", anim: "type", art: "type", route: "/text/", dock: true, cat: "text" },
    { id: "data", name: "CSV & JSON", tag: "", icon: "data", tint: "#84CC16", anim: "grow", route: "/data/", cat: "data" },
    { id: "developer", name: "Dev Tools", tag: "", icon: "developer", tint: "#6D28D9", anim: "code", route: "/developer/", cat: "developer" },
    { id: "design", name: "Design Tools", tag: "", icon: "design", tint: "#F472B6", anim: "shape", route: "/design/", cat: "design" },
    { id: "utilities", name: "Everyday Tools", tag: "", icon: "utilities", tint: "#F97316", anim: "twist", route: "/utilities/", cat: "utilities" },
    { id: "business", name: "Business Docs", tag: "", icon: "business", tint: "#8B5A2B", anim: "lift", route: "/business/", cat: "business" },
    { id: "social", name: "Social Images", tag: "", icon: "social", tint: "#0EA5E9", anim: "net", route: "/social/", cat: "social" },
    { id: "security", name: "Security Tools", tag: "", icon: "security", tint: "#64748B", anim: "shield", route: "/security/", cat: "security" },
    { id: "all-tools", name: "All Tools", tag: "565", icon: "grid", tint: "#111318", anim: "cells", route: "/all-tools/", dock: true, dark: true, cat: "*" },
    { id: "favorites", name: "Favorites", tag: "", icon: "star", tint: "#B45309", anim: "twinkle", route: "/favorites/", minor: true },
    { id: "recent", name: "Recent", tag: "", icon: "clock", tint: "#475569", anim: "tick", route: "/recent/", minor: true, dark: true },
    { id: "settings", name: "Settings", tag: "", icon: "gear", tint: "#64748B", anim: "spin", route: "/settings/", minor: true },
    { id: "home", name: "Classic Site", tag: "", icon: "home", tint: "#111318", anim: "lift", route: "/home/", minor: true, dark: true },
  ];
  const appById = Object.fromEntries(APPS.map((a) => [a.id, a]));
  const TINTS = { pdf: "#E11D48", images: "#2563EB", media: "#D946EF", text: "#EAB308", data: "#84CC16", developer: "#6D28D9", design: "#F472B6", social: "#0EA5E9", security: "#64748B", files: "#16A34A", utilities: "#F97316", business: "#8B5A2B", wasm: "#0D9488" };
  const CAT_ORDER = ["pdf", "images", "media", "text", "data", "developer", "design", "social", "security", "files", "utilities", "business", "wasm"];
  const CAT_LABEL = { images: "Images", pdf: "PDF", data: "Data", developer: "Developer", text: "Text", design: "Design", files: "Files", utilities: "Utilities", business: "Business", social: "Social", security: "Security", media: "Media", wasm: "WASM" };

  /* ---------------- desktop icons ---------------- */
  const iconHost = $("#gm-icons");
  function renderIcons() {
    const frag = document.createDocumentFragment();
    APPS.forEach((a, i) => {
      const b = document.createElement("button");
      b.className = "gm-icon";
      b.type = "button";
      b.dataset.app = a.id;
      b.dataset.anim = a.anim || "lift";
      b.title = a.tag ? `${a.name} · ${a.tag}` : a.name;
      b.style.setProperty("--d", (i * 0.19).toFixed(2) + "s");
      b.innerHTML = `<span class="gm-icon-glyph" data-anim="${a.anim || "lift"}" style="--tint:${a.tint};--d:${(i * 0.19).toFixed(2)}s"${a.dark ? ' data-dark="1"' : ""}>${artSvg(a)}<i class="gm-fx" aria-hidden="true"></i></span><span class="gm-icon-name">${esc(a.name)}</span>${a.tag ? `<small>${esc(a.tag)}</small>` : ""}`;
      frag.appendChild(b);
    });
    iconHost.appendChild(frag);
  }
  iconHost.addEventListener("click", (e) => {
    const b = e.target.closest(".gm-icon");
    if (!b) return;
    const wasSel = b.classList.contains("is-sel");
    iconHost.querySelectorAll(".gm-icon.is-sel").forEach((n) => n.classList.remove("is-sel"));
    if (!wasSel || window.matchMedia("(max-width: 820px)").matches) b.classList.add("is-sel");
    if (window.matchMedia("(max-width: 820px)").matches) openApp(b.dataset.app);
  });
  iconHost.addEventListener("dblclick", (e) => {
    const b = e.target.closest(".gm-icon");
    if (b) openApp(b.dataset.app);
  });
  iconHost.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const b = e.target.closest(".gm-icon");
      if (b) { e.preventDefault(); openApp(b.dataset.app); }
    }
  });
  iconHost.addEventListener("contextmenu", (e) => {
    const b = e.target.closest(".gm-icon");
    if (b) { e.preventDefault(); openApp(b.dataset.app); }
  });

  /* ---------------- window manager ---------------- */
  const winsHost = $("#gm-wins");
  let zTop = 10;
  const openWins = new Map(); // appId -> { el, app, min, max, frame, geo }
  let cascade = 0;

  function dockButton(app) {
    let el = document.querySelector(`.gm-dock-app[data-app="${app.id}"]`);
    if (el) return el;
    el = document.createElement("button");
    el.className = "gm-dock-app";
    el.type = "button";
    el.dataset.app = app.id;
    el.style.setProperty("--tint", app.tint);
    el.innerHTML = `<span class="gm-dock-tip">${esc(app.name)}</span>${svg(app.icon)}`;
    // pinned apps live before the divider, apps started from the grid join after it
    const sep = document.querySelector(".gm-dock-sep");
    if (app.dock) sep.before(el);
    else document.querySelector(".gm-dock").append(el);
    return el;
  }

  function focusWin(entry) {
    entry.el.style.zIndex = ++zTop;
    openWins.forEach((w) => w.el.classList.remove("is-focussed"));
    entry.el.classList.add("is-focussed");
    document.querySelectorAll(".gm-dock-app").forEach((b) => b.classList.remove("is-focussed"));
    document.querySelector(`.gm-dock-app[data-app="${entry.app.id}"]`)?.classList.add("is-focussed");
  }

  function dismissHint() {
    const h = $("#gm-hint");
    if (h) h.classList.remove("is-on");
  }


  /* window chrome: focus, minimise / maximise / close, drag the title bar, resize the corner */
  function bindWindowChrome(el, entry, narrow) {
    el.addEventListener("pointerdown", () => focusWin(entry), true);
    el.querySelector(".gm-win-btns").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-act]");
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === "close") closeWin(entry);
      else if (act === "min") { entry.min = true; el.classList.add("is-min"); refreshDock(); }
      else if (act === "max") { entry.max = !entry.max; el.classList.toggle("is-max", entry.max); }
    });
    el.querySelector(".gm-win-bar").addEventListener("dblclick", (e) => {
      if (e.target.closest("button")) return;
      entry.max = !entry.max;
      el.classList.toggle("is-max", entry.max);
    });
    const bar = el.querySelector(".gm-win-bar");
    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || entry.max || narrow) return;
      const r = el.getBoundingClientRect();
      const sx = e.clientX, sy = e.clientY;
      el.style.animation = "none";
      bar.setPointerCapture(e.pointerId);
      const move = (ev) => {
        const nx = Math.min(window.innerWidth - 120, Math.max(-r.width + 120, r.left + ev.clientX - sx));
        const ny = Math.min(window.innerHeight - 80, Math.max(44, r.top + ev.clientY - sy));
        el.style.left = nx + "px";
        el.style.top = ny + "px";
      };
      const up = () => { bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); };
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", up);
    });
    const grip = el.querySelector(".gm-win-grip");
    grip.addEventListener("pointerdown", (e) => {
      if (entry.max) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const sx = e.clientX, sy = e.clientY;
      grip.setPointerCapture(e.pointerId);
      const move = (ev) => {
        el.style.width = Math.max(320, r.width + ev.clientX - sx) + "px";
        el.style.height = Math.max(240, r.height + ev.clientY - sy) + "px";
      };
      const up = () => { grip.removeEventListener("pointermove", move); grip.removeEventListener("pointerup", up); };
      grip.addEventListener("pointermove", move);
      grip.addEventListener("pointerup", up);
    });
  }

  function openApp(appId) {
    const app = typeof appId === "string" ? appById[appId] : appId;
    if (!app) return;
    dismissHint();
    if (openWins.has(app.id)) {
      const entry = openWins.get(app.id);
      entry.min = false;
      entry.el.classList.remove("is-min");
      focusWin(entry);
      closeStart();
      return;
    }
    const el = document.createElement("section");
    el.className = "gm-win";
    el.dataset.app = app.id;
    el.dataset.custom = app.custom || "";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", app.name);
    const narrow = window.matchMedia("(max-width: 820px)").matches;
    const vw = window.innerWidth, vh = window.innerHeight;
    const w = narrow ? vw - 12 : Math.min(1060, vw - 110);
    const h = narrow ? vh - 130 : Math.min(700, vh - 170);
    const off = narrow ? 0 : (cascade++ % 6) * 26;
    const left = narrow ? 6 : Math.max(24, Math.round((vw - w) / 2) - 60 + off);
    const top = narrow ? 50 : Math.max(56, Math.round((vh - h) / 2) - 30 + off);
    el.style.cssText = `left:${left}px;top:${top}px;width:${w}px;height:${h}px;z-index:${++zTop}`;
    el.innerHTML = `
      <header class="gm-win-bar">
        <span class="gm-win-ico" style="--tint:${app.tint}">${svg(app.icon)}</span>
        <h2 class="gm-win-title">${esc(app.name)}</h2>
        ${app.tag ? `<span class="gm-win-tag">${esc(app.tag)}</span>` : ""}
        <div class="gm-win-btns">
          <button type="button" data-act="min" aria-label="Minimise" title="Minimise">&#8211;</button>
          <button type="button" data-act="max" aria-label="Maximise" title="Maximise">&#9744;</button>
          <button type="button" data-act="close" aria-label="Close" title="Close">&#10005;</button>
        </div>
      </header>
      <div class="gm-win-body">
        <div class="gm-win-load"><div><div class="gm-spin"></div>Opening ${esc(app.name)}…</div></div>
        <iframe title="${esc(app.name)}" loading="eager"></iframe>
      </div>
      <div class="gm-win-grip" title="Resize"></div>`;
    winsHost.appendChild(el);

    const frame = el.querySelector("iframe");
    const load = el.querySelector(".gm-win-load");
    if (app.custom === "core") {
      frame.remove();
      load.remove();
      openWins.set(app.id, { app, el, frame: null, min: false, max: false });
      mountCoreWindow(el);
      refreshFiles();
      return;
    }
    if (app.custom === "files") {
      // Native window: the GMFS file manager (no iframe).
      frame.remove();
      openWins.set(app.id, { app, el, frame: null, min: false, max: false });
      mountFilesWindow(el);
      dockButton(app).classList.add("is-open");
      focusWin(openWins.get(app.id));
      closeStart();
      bindWindowChrome(el, openWins.get(app.id), narrow);
      refreshDock();
      return openWins.get(app.id);
    }
    if (app.cat) {
      // Native window: a folder of features (miii_garage/desktop/<cat>/*.json).
      frame.remove();
      openWins.set(app.id, { app, el, frame: null, min: false, max: false });
      mountExplorerWindow(el, app);
      dockButton(app).classList.add("is-open");
      focusWin(openWins.get(app.id));
      closeStart();
      bindWindowChrome(el, openWins.get(app.id), narrow);
      refreshDock();
      return openWins.get(app.id);
    }
    const src = url(app.route) + (app.route.includes("?") ? "&" : "?") + "embed=1";
    frame.addEventListener("load", () => {
      el.classList.add("is-ready");
      load.style.display = "none";
      try {
        // Make sure pages without embed.js still drop their sidebar inside a window.
        const d = frame.contentDocument;
        if (d && d.head && !d.getElementById("gm-embed-css")) {
          const st = d.createElement("style");
          st.id = "gm-embed-css";
          st.textContent = ".jk-sidebar,.jk-topbar,.jk-footer,.skip-link{display:none!important}body{padding-top:0!important}.jk-main-wrap{margin-left:0!important}.jk-content{padding-top:22px!important}";
          d.head.appendChild(st);
        }
      } catch (err) { /* ignore cross-origin */ }
    });
    frame.src = src;

    const entry = { app, el, frame, min: false, max: false };
    openWins.set(app.id, entry);
    dockButton(app).classList.add("is-open");
    focusWin(entry);
    closeStart();

    bindWindowChrome(el, entry, narrow);

    refreshDock();
    return entry;
  }

  function closeWin(entry) {
    entry.el.remove();
    openWins.delete(entry.app.id);
    document.querySelector(`.gm-dock-app[data-app="${entry.app.id}"]`)?.classList.remove("is-open", "is-focussed");
  }

  /* dock clicks: pinned apps open, running apps focus/minimise */
  const dock = $("#gm-dock");
  dock.addEventListener("click", (e) => {
    const btn = e.target.closest(".gm-dock-app");
    if (!btn) return;
    const id = btn.dataset.app;
    const entry = openWins.get(id);
    if (!entry) return openApp(id);
    if (entry.min) { entry.min = false; entry.el.classList.remove("is-min"); focusWin(entry); }
    else if (entry.el.classList.contains("is-focussed")) { entry.min = true; entry.el.classList.add("is-min"); }
    else focusWin(entry);
    refreshDock();
  });
  function refreshDock() {
    // the trailing separator only makes sense once a running app sits after it
    const sep = document.querySelector(".gm-dock-sep");
    if (sep) sep.hidden = !sep.nextElementSibling;
    document.querySelectorAll(".gm-dock-app[data-app]").forEach((b) => {
      const entry = openWins.get(b.dataset.app);
      if (!entry) return;
      b.classList.toggle("is-open", true);
      b.classList.toggle("is-focussed", !entry.min && entry.el.classList.contains("is-focussed"));
    });
  }

  /* ---------------- toasts ---------------- */
  const toastHost = document.createElement("div");
  toastHost.className = "gm-toasts";
  document.body.appendChild(toastHost);
  function toast(html, ms = 4600) {
    const el = document.createElement("div");
    el.className = "gm-toast";
    el.innerHTML = html;
    toastHost.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-on"));
    setTimeout(() => { el.classList.remove("is-on"); setTimeout(() => el.remove(), 320); }, ms);
    return el;
  }

  /* ---------------- GMFS: files produced by the studios appear on the desktop ---------------- */
  const FS = window.GMFS || null;
  const DROP_APPS = new Set(["wasm-image-studio", "wasm-pdf-studio"]);
  const fileMap = new Map();
  const filesPanels = new Set();
  const KIND_ICON = { image: "image", pdf: "pdf", text: "text", other: "files" };
  const EXT_TYPE = {
    png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", avif: "image/avif",
    pdf: "application/pdf", txt: "text/plain", md: "text/markdown", csv: "text/csv", json: "application/json",
  };
  const typeLabel = (rec) => EXT_TYPE[(rec.name.split(".").pop() || "").toLowerCase()] || rec.type || "file";

  function fileKind(rec) {
    const t = (rec.type || "").toLowerCase(), n = rec.name.toLowerCase();
    if (t.startsWith("image/") || /\.(png|jpe?g|webp|avif|gif|bmp)$/.test(n)) return "image";
    if (t === "application/pdf" || n.endsWith(".pdf")) return "pdf";
    if (t.startsWith("text/") || /\.(txt|md|csv|json|xml)$/.test(n)) return "text";
    return "other";
  }
  function fileDownload(rec) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(rec.blob);
    a.download = rec.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 6000);
  }
  function markDragging(on) {
    document.body.classList.toggle("gm-dragging-file", on);
    document.querySelectorAll(".gm-win").forEach((w) => {
      w.classList.toggle("is-droppable", on && DROP_APPS.has(w.dataset.app));
    });
  }
  function wireFileDrag(el, getRec, extraClass) {
    el.addEventListener("dragstart", (e) => {
      const rec = getRec();
      if (!rec) return;
      markDragging(true);
      e.dataTransfer.effectAllowed = "copy";
      e.dataTransfer.setData("text/plain", rec.name);
      try { e.dataTransfer.items.add(FS.toFile(rec)); } catch (err) { /* older browsers */ }
      if (extraClass) el.classList.add(extraClass);
    });
    el.addEventListener("dragend", () => {
      markDragging(false);
      if (extraClass) el.classList.remove(extraClass);
    });
  }

  function fileTile(rec) {
    const kind = fileKind(rec);
    const el = document.createElement("div");
    el.className = "gm-file";
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.draggable = true;
    el.dataset.id = rec.id;
    el.dataset.kind = kind;
    el.title = `${rec.name} · ${FS.fmtBytes(rec.size)} — drag onto Image Converter or PDF Converter · double-click to download`;
    el.innerHTML = `<span class="gm-file-glyph" data-kind="${kind}">${svg(KIND_ICON[kind])}</span>
      <span class="gm-file-name"></span>
      <small>${FS.fmtBytes(rec.size)}</small>
      <button class="gm-file-del" type="button" aria-label="Delete file" title="Delete">&#10005;</button>`;
    el.querySelector(".gm-file-name").textContent = rec.name;
    el.addEventListener("click", (e) => {
      if (e.target.closest(".gm-file-del")) return;
      iconHost.querySelectorAll(".is-sel").forEach((n) => n.classList.remove("is-sel"));
      el.classList.add("is-sel");
    });
    el.addEventListener("dblclick", (e) => { if (!e.target.closest(".gm-file-del")) fileDownload(rec); });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); fileDownload(rec); }
      else if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); FS.remove(rec.id); }
    });
    el.querySelector(".gm-file-del").addEventListener("click", (e) => {
      e.stopPropagation();
      FS.remove(rec.id);
      toast(`Deleted <b>${esc(rec.name)}</b> from the desktop`);
    });
    wireFileDrag(el, () => fileMap.get(el.dataset.id), "is-dragging");
    return el;
  }

  function renderFilesPanel(host, rows) {
    host.innerHTML = "";
    if (!rows.length) {
      host.innerHTML = `<div class="gm-files-empty"><span class="gm-icon-glyph" data-anim="ink" style="--tint:#4D6FFF">${svg("image")}<i class="gm-fx" aria-hidden="true"></i></span>
        <strong>Nothing saved yet</strong>
        <p>Convert an image in <b>Image Converter</b> or render a PDF in <b>PDF Converter</b> — the result lands here and on the desktop, ready to drag into the next app.</p></div>`;
      return;
    }
    rows.forEach((rec) => {
      const kind = fileKind(rec);
      const row = document.createElement("div");
      row.className = "gm-files-row";
      row.draggable = true;
      row.dataset.id = rec.id;
      row.innerHTML = `<span class="gm-file-glyph is-sm" data-kind="${kind}">${svg(KIND_ICON[kind])}</span>
        <span class="gm-files-meta"><b></b><small>${esc(typeLabel(rec))} · ${FS.fmtBytes(rec.size)} · ${new Date(rec.created).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small></span>
        <button type="button" class="gm-files-btn" data-row-act="download">Download</button>
        <button type="button" class="gm-files-btn is-danger" data-row-act="delete" aria-label="Delete">&#10005;</button>`;
      row.querySelector("b").textContent = rec.name;
      row.querySelector('[data-row-act="download"]').addEventListener("click", () => fileDownload(rec));
      row.querySelector('[data-row-act="delete"]').addEventListener("click", () => FS.remove(rec.id));
      wireFileDrag(row, () => fileMap.get(rec.id));
      host.appendChild(row);
    });
  }


  /* ---------------- explorer windows (one folder of features per category) ----------------
     Data: /gm-explorer.json, built from miii_garage/desktop/<cat>/<id>.json — one file per tool.
     Left: a grid of animated icons (each one shows what the tool does).
     Right: the details pane for whichever icon is selected. */
  const CAT_TITLE = { images: "Image tools", pdf: "PDF tools", data: "Data tools", developer: "Developer tools",
    text: "Text tools", design: "Design tools", files: "File tools", utilities: "Everyday tools",
    business: "Business docs", social: "Social images", security: "Security tools", media: "Video & audio",
    wasm: "WASM converters", "*": "All tools" };
  let exPromise = null;
  const exData = () => (exPromise || (exPromise = fetch(url("gm-explorer.json")).then((r) => r.json()).catch(() => [])));
  const exIcon = (row, size) => {
    const TI = window.GM_TOOL_ICONS || { map: {} };
    const [id, , , , , , , , , svgArt] = row;
    const meta = TI.map ? TI.map[id] : null;      // [base, motif, cat, anim, delay, svg]
    const art = svgArt || (meta && meta[5]) || "";
    const anim = (meta && meta[3]) || "bob";
    const delay = (meta && meta[4]) || 0;
    return `<span class="gm-ti gm-ex-ico${size === "lg" ? " gm-ti--lg" : ""}" data-c="${esc(row[3])}" style="--d:${delay}s" aria-hidden="true">` +
      `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">` +
      `<g class="gm-mot" data-a="${esc(anim)}">` + art + `</g></svg></span>`;
  };
  function openToolRow(row, host) {
    // the app's own WASM studio: the folder window turns into the converter window
    if (host && host.pin && row[0] === host.pin) {
      const cur = openWins.get(host.id);
      if (cur) closeWin(cur);
      const plain = Object.assign({}, host, { cat: undefined, pin: undefined });
      openApp(plain);
      return;
    }
    const cat = row[3];
    const hub = APPS.find((a) => a.cat === cat) || appById["all-tools"];
    openApp({ id: row[0], name: row[1], tag: "", icon: hub ? hub.icon : "grid", tint: TINTS[cat] || "#111318", route: "/tools/" + row[0] + "/" });
  }
  function mountExplorerWindow(el, app) {
    const body = el.querySelector(".gm-win-body");
    const scope = app.cat;
    body.innerHTML = `<div class="gm-ex">
      <header class="gm-ex-bar">
        <nav class="gm-ex-crumb"><span>miii_garage</span><i>/</i><span>desktop</span><i>/</i><b>${esc(scope === "*" ? "all" : scope)}</b></nav>
        <label class="gm-ex-find"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20"/></svg><input type="search" placeholder="Search ${esc(CAT_TITLE[scope] || scope)}…" aria-label="Search tools"></label>
      </header>
      ${scope === "*" ? '<div class="gm-ex-legend" role="group" aria-label="Filter by category"></div>' : ""}
      <div class="gm-ex-main">
        <div class="gm-ex-grid" role="listbox" aria-label="${esc(CAT_TITLE[scope] || scope)}"></div>
        <aside class="gm-ex-side" aria-live="polite"></aside>
      </div>
      <footer class="gm-ex-status"><span data-ex-count>—</span><span data-ex-sel></span></footer>
    </div>`;
    const grid = body.querySelector(".gm-ex-grid");
    const side = body.querySelector(".gm-ex-side");
    const countEl = body.querySelector("[data-ex-count]");
    const selEl = body.querySelector("[data-ex-sel]");
    const input = body.querySelector("input[type=search]");
    const legend = body.querySelector(".gm-ex-legend");
    let rows = [], shown = [], selected = null, catFilter = "";
    const applyFilters = () => {
      const q = input.value.trim().toLowerCase();
      render(rows.filter((r) => (!catFilter || r[3] === catFilter) && (!q || (r[1] + " " + r[2] + " " + r[0]).toLowerCase().includes(q))));
    };

    function paintDetail(row) {
      if (!row) {
        side.innerHTML = `<div class="gm-ex-empty"><p>Select an icon to see what it does.</p></div>`;
        selEl.textContent = "";
        return;
      }
      const [id, name, desc, cat, , motif] = row;
      side.innerHTML = `<div class="gm-ex-prev">${exIcon(row, "lg")}</div>
        <h3>${esc(name)}</h3>
        <p class="gm-ex-desc">${esc(desc)}</p>
        <div class="gm-ex-actions"><button type="button" class="gm-ex-open" data-ex-open>Open</button><button type="button" class="gm-ex-ghost" data-ex-hub>Page ↗</button></div>
        <dl class="gm-ex-meta">
          <div><dt>Type</dt><dd><i class="gm-cdot" style="--c:${TINTS[cat] || "#64748B"}"></i>${esc((CAT_TITLE[cat] || cat).replace(/ tools?$/i, ""))} tool</dd></div>
          <div><dt>Folder</dt><dd>miii_garage/&#8203;desktop/&#8203;${esc(cat)}</dd></div>
          <div><dt>File</dt><dd>${esc(id)}.json</dd></div>
          <div><dt>Icon</dt><dd>${esc(motif)}</dd></div>
          <div><dt>Runs</dt><dd>In this browser</dd></div>
        </dl>`;
      selEl.textContent = `1 selected · ${name}`;
      side.querySelector("[data-ex-open]").addEventListener("click", () => openToolRow(row, app));
      side.querySelector("[data-ex-hub]").addEventListener("click", () => {
        const hub = APPS.find((a) => a.cat === cat);
        openApp({ id: "hub-" + cat, name: CAT_TITLE[cat] || cat, tag: "", icon: hub ? hub.icon : "grid", tint: TINTS[cat] || "#111318", route: "/" + cat + "/" });
      });
    }
    function select(row, scroll) {
      selected = row;
      grid.querySelectorAll(".gm-ex-item.is-sel").forEach((n) => n.classList.remove("is-sel", "aria-selected"));
      if (row) {
        const tile = grid.querySelector(`.gm-ex-item[data-id="${row[0]}"]`);
        if (tile) {
          tile.classList.add("is-sel");
          tile.setAttribute("aria-selected", "true");
          if (scroll !== false) tile.scrollIntoView({ block: "nearest" });
        }
      }
      paintDetail(row);
    }
    function render(list) {
      shown = list;
      grid.innerHTML = list.map((row) =>
        `<button type="button" class="gm-ex-item" role="option" data-id="${esc(row[0])}" title="${esc(row[1])}" aria-selected="false">` +
        (scope === "*" ? `<i class="gm-cdot gm-cdot--tile" style="--c:${TINTS[row[3]] || "#64748B"}" title="${esc(CAT_TITLE[row[3]] || row[3])}"></i>` : "") + exIcon(row) + `<span class="gm-ex-name">${esc(row[1])}</span></button>`).join("");
      countEl.textContent = `${list.length} item${list.length === 1 ? "" : "s"}` + (list.length !== rows.length ? ` of ${rows.length}` : "");
      select(list.find((r) => selected && r[0] === selected[0]) || list[0] || null, false);
    }
    grid.addEventListener("click", (e) => {
      const tile = e.target.closest(".gm-ex-item");
      if (!tile) return;
      select(shown.find((r) => r[0] === tile.dataset.id));
    });
    grid.addEventListener("dblclick", (e) => {
      const tile = e.target.closest(".gm-ex-item");
      if (!tile) return;
      const row = shown.find((r) => r[0] === tile.dataset.id);
      if (row) openToolRow(row, app);
    });
    grid.addEventListener("keydown", (e) => {
      if (!selected) return;
      const i = shown.indexOf(selected);
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); select(shown[Math.min(shown.length - 1, i + 1)]); }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); select(shown[Math.max(0, i - 1)]); }
      else if (e.key === "Enter") { e.preventDefault(); openToolRow(selected, app); }
    });
    input.addEventListener("input", applyFilters);
    if (legend) legend.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      catFilter = catFilter === b.dataset.cat ? "" : b.dataset.cat;
      legend.querySelectorAll("[data-cat]").forEach((n) => n.setAttribute("aria-pressed", String(n.dataset.cat === catFilter)));
      applyFilters();
    });
    exData().then((all) => {
      rows = (all || []).filter((r) => scope === "*" || r[3] === scope)
        .sort((a, b) => scope === "*"
          ? (CAT_ORDER.indexOf(a[3]) - CAT_ORDER.indexOf(b[3])) || a[1].localeCompare(b[1])
          : a[1].localeCompare(b[1]));
      if (legend) {
        const n = {};
        rows.forEach((r) => { n[r[3]] = (n[r[3]] || 0) + 1; });
        legend.innerHTML = CAT_ORDER.filter((c) => n[c]).map((c) =>
          `<button type="button" class="gm-lg" data-cat="${c}" aria-pressed="false" style="--c:${TINTS[c]}"><i class="gm-cdot"></i>${esc((CAT_TITLE[c] || c).replace(/ tools?$/i, ""))}<b>${n[c]}</b></button>`).join("");
      }
      if (app.pin) {
        // the app's own studio (a WASM converter) comes first, the rest of the folder follows
        const pinned = (all || []).find((r) => r[0] === app.pin);
        rows = rows.filter((r) => r[0] !== app.pin);
        if (pinned) rows.unshift(pinned);
      }
      el.querySelector(".gm-win-tag")?.remove();
      const tag = el.querySelector(".gm-win-title");
      if (tag && scope !== "*") {
        const badge = document.createElement("span");
        badge.className = "gm-win-tag";
        badge.textContent = rows.length + " tools";
        tag.after(badge);
      }
      render(rows);
    });
  }

  /* ---------------- OS core panel (one wasm module for the whole desktop) ---------------- */
  function mountCoreWindow(el) {
    const body = el.querySelector(".gm-win-body");
    body.innerHTML = `<div class="gm-core-pane">
      <div class="gm-core-head"><strong>OS core</strong><span class="gm-core-badge">WebAssembly</span></div>
      <dl class="gm-core-stats" data-core-stats><div><dt>Loading</dt><dd>…</dd></div></dl>
      <label class="gm-core-run"><span>Run a tool in the core</span>
        <select data-core-tool></select></label>
      <textarea class="gm-core-in" data-core-in rows="4" placeholder="Paste text here…"></textarea>
      <button type="button" class="gm-files-btn" data-core-go>Run in WASM</button>
      <pre class="gm-core-out" data-core-out></pre>
      <p class="gm-core-note">One module (<code>gm-core.wasm</code>) owns the file system and runs these tools. Nothing leaves the tab.</p>
    </div>`;
    const stats = body.querySelector("[data-core-stats]");
    const sel = body.querySelector("[data-core-tool]");
    const inp = body.querySelector("[data-core-in]");
    const out = body.querySelector("[data-core-out]");
    const go = body.querySelector("[data-core-go]");
    if (!window.GM_CORE) { stats.innerHTML = "<div><dt>Core</dt><dd>not loaded</dd></div>"; return; }
    GM_CORE.info().then((i) => {
      stats.innerHTML = [
        ["Version", i.version], ["Tools in core", i.tools],
        ["Memory", (i.memory / 1048576).toFixed(1) + " MB"], ["Files held", i.vfs]
      ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    });
    sel.innerHTML = GM_CORE.tools.map((t) => `<option value="${t}">${t}</option>`).join("");
    go.addEventListener("click", () => {
      const t = sel.value;
      if (!GM_CORE.has(t)) { out.textContent = "that tool is still JavaScript-only"; return; }
      try { out.textContent = GM_CORE.runNow(t, inp.value); }
      catch (e) { out.textContent = "error: " + e.message; }
    });
  }

  function mountFilesWindow(el) {
    const body = el.querySelector(".gm-win-body");
    body.innerHTML = `<div class="gm-files">
      <header class="gm-files-head">
        <div><strong id="gm-files-count">—</strong><small>Saved in this browser (IndexedDB) · survives a reload · drag a file onto a studio window</small></div>
        <div class="gm-files-actions">
          <button type="button" class="gm-files-btn" data-act="download-all">Download all</button>
          <button type="button" class="gm-files-btn is-danger" data-act="clear">Clear all</button>
        </div>
      </header>
      <div class="gm-files-list" data-files-list></div>
    </div>`;
    const panel = { root: el, list: body.querySelector("[data-files-list]"), count: body.querySelector("#gm-files-count") };
    filesPanels.add(panel);
    body.querySelector('[data-act="download-all"]').addEventListener("click", async () => {
      for (const rec of await FS.list(FS.FOLDER)) { fileDownload(rec); await new Promise((r) => setTimeout(r, 260)); }
    });
    body.querySelector('[data-act="clear"]').addEventListener("click", async () => {
      await FS.clear(FS.FOLDER);
      toast("Cleared every file from the desktop");
    });
    refreshFiles();
  }
  function refreshFilesWindows(rows) {
    filesPanels.forEach((panel) => {
      if (!panel.root.isConnected) { filesPanels.delete(panel); return; }
      panel.count.textContent = `${rows.length} file${rows.length === 1 ? "" : "s"} · ${FS.fmtBytes(rows.reduce((s, r) => s + r.size, 0))}`;
      renderFilesPanel(panel.list, rows);
    });
  }

  async function refreshFiles() {
    if (!FS) return;
    const rows = await FS.list(FS.FOLDER);
    fileMap.clear();
    rows.forEach((r) => fileMap.set(r.id, r));
    iconHost.querySelectorAll(".gm-file, .gm-file-sep").forEach((n) => n.remove());
    const tile = iconHost.querySelector('.gm-icon[data-app="my-files"]');
    if (tile) {
      tile.dataset.count = String(rows.length);
      tile.querySelector(".gm-icon-glyph")?.setAttribute("data-count", String(rows.length));
    }
    if (rows.length) {
      // the newest files sit at the very top of the desktop so they are always in view
      const frag = document.createDocumentFragment();
      const sep = document.createElement("div");
      sep.className = "gm-file-sep";
      sep.innerHTML = `<span>Desktop files</span><small>${rows.length} file${rows.length === 1 ? "" : "s"} · drag one onto a window · double-click to download</small>`;
      frag.appendChild(sep);
      const shown = rows.slice(0, 16);
      shown.forEach((r) => frag.appendChild(fileTile(r)));
      if (rows.length > shown.length) {
        const more = document.createElement("div");
        more.className = "gm-file-more";
        more.textContent = `+${rows.length - shown.length} more in My Files`;
        frag.appendChild(more);
      }
      iconHost.prepend(frag);
    }
    refreshFilesWindows(rows);
  }

  if (FS) {
    FS.subscribe(async (ev) => {
      await refreshFiles();
      if (ev.action === "add") {
        const rec = fileMap.get(ev.id);
        if (rec) toast(`<b>${esc(rec.name)}</b> saved to the desktop · ${FS.fmtBytes(rec.size)}<small>Drag it into Image Converter or PDF Converter</small>`);
      }
    });
  }

  /* drop files straight from the computer onto the desktop → they become desktop files */
  const desk = $("#gm-desk");
  desk.addEventListener("dragover", (e) => {
    if (document.body.classList.contains("gm-dragging-file")) return;
    if (e.dataTransfer && [...e.dataTransfer.types].includes("Files")) { e.preventDefault(); desk.classList.add("is-drop"); }
  });
  desk.addEventListener("dragleave", (e) => { if (e.target === desk) desk.classList.remove("is-drop"); });
  desk.addEventListener("drop", async (e) => {
    if (document.body.classList.contains("gm-dragging-file")) return;
    const files = [...((e.dataTransfer && e.dataTransfer.files) || [])];
    if (!files.length) return;
    e.preventDefault();
    desk.classList.remove("is-drop");
    for (const f of files) {
      const name = await FS.uniqueName(f.name, FS.FOLDER);
      await FS.save(name, f, FS.FOLDER);
    }
  });

  /* ---------------- start menu ---------------- */
  const startMenu = $("#gm-startmenu");
  const startBtn = $("#gm-start");
  function closeStart() {
    startMenu.hidden = true;
    startBtn.setAttribute("aria-expanded", "false");
  }
  function buildStart() {
    const grid = $(".gm-start-grid", startMenu);
    APPS.forEach((a) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "gm-start-item";
      b.dataset.app = a.id;
      b.innerHTML = `<span class="gm-icon-glyph" style="--tint:${a.tint}">${svg(a.icon)}</span><span>${esc(a.name)}</span>`;
      grid.appendChild(b);
    });
  }
  startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const willOpen = startMenu.hidden;
    dismissHint();
    startMenu.hidden = !willOpen;
    startBtn.setAttribute("aria-expanded", String(willOpen));
  });
  startMenu.addEventListener("click", (e) => {
    const item = e.target.closest("[data-app]");
    if (item) openApp(item.dataset.app);
  });
  document.addEventListener("pointerdown", (e) => {
    if (startMenu.hidden) return;
    if (e.target.closest("#gm-startmenu") || e.target.closest("#gm-start")) return;
    closeStart();
  });
  $("#gm-theme-btn").addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("jk-theme", dark ? "dark" : "light"); } catch (err) {}
  });
  const cycleBtn = $("#gm-cycle-btn");
  if (cycleBtn) cycleBtn.addEventListener("click", () => {
    const list = [...openWins.values()];
    if (list.length < 2) return;
    const top = Math.max(...list.map((w) => +w.el.style.zIndex || 0));
    const cur = list.find((w) => (+w.el.style.zIndex || 0) === top);
    const next = list[(list.indexOf(cur) + 1) % list.length];
    next.min = false; next.el.classList.remove("is-min"); focusWin(next); refreshDock();
  });

  /* ---------------- spotlight ---------------- */
  const spot = $("#gm-spot"), spotInput = $("#gm-spot-input"), spotResults = $("#gm-spot-results");
  let index = null, indexLoading = null, rows = [], active = 0;

  async function loadIndex() {
    if (index) return index;
    if (!indexLoading) indexLoading = fetch(url("search-index.json")).then((r) => r.json()).then((all) => (index = all));
    return indexLoading;
  }
  function score(t, words) {
    const name = t.n.toLowerCase(), keys = (t.k || "").toLowerCase(), desc = (t.d || "").toLowerCase();
    let s = 0;
    for (const w of words) {
      const inName = name.includes(w), inKeys = keys.includes(w), inDesc = desc.includes(w);
      if (!inName && !inKeys && !inDesc) return 0;
      s += inName ? 6 : inKeys ? 3 : 1;
      if (name.startsWith(w)) s += 4;
    }
    if (t.c === "wasm") s += 6; // the WASM studios are the flagship tools
    return s;
  }
  function renderSpot(q) {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    rows = [];
    if (!words.length) {
      rows = APPS.filter((a) => !a.minor).slice(0, 8).map((a) => ({ kind: "app", app: a }));
    } else {
      if (index) {
        const hits = [];
        for (const t of index) { const s = score(t, words); if (s) hits.push([s, t]); }
        hits.sort((a, b) => b[0] - a[0] || (b[1].f || 0) - (a[1].f || 0) || a[1].n.localeCompare(b[1].n));
        rows = hits.slice(0, 9).map(([, t]) => ({ kind: "tool", tool: t }));
      }
      APPS.forEach((a) => { if (a.name.toLowerCase().includes(words[0])) rows.push({ kind: "app", app: a }); });
      rows = rows.slice(0, 10);
    }
    active = 0;
    if (!rows.length) {
      spotResults.innerHTML = index ? `<p class="gm-spot-empty">No tool matches “${esc(q)}”.</p>` : `<p class="gm-spot-empty">Loading the tool index…</p>`;
      return;
    }
    spotResults.innerHTML = rows.map((r, i) => {
      if (r.kind === "app") {
        const a = r.app;
        return `<button type="button" class="gm-spot-row${i === active ? " is-on" : ""}" data-i="${i}"><span class="gm-spot-dot" style="--tint:${a.tint}">${svg(a.icon)}</span><span>${esc(a.name)}<small>Open in a window</small></span></button>`;
      }
      const t = r.tool, tint = TINTS[t.c] || "#2563EB";
      return `<button type="button" class="gm-spot-row${i === active ? " is-on" : ""}" data-i="${i}"><span class="gm-spot-dot" style="--tint:${tint}">${svg((appById[t.c] || {}).icon || "grid")}</span><span>${esc(t.n)}<small>${esc(CAT_LABEL[t.c] || t.c)} · ${esc(t.d || "")}</small></span></button>`;
    }).join("");
  }
  function openSpot() {
    dismissHint();
    spot.hidden = false;
    spotInput.value = "";
    renderSpot("");
    spotInput.focus();
    loadIndex().then(() => renderSpot(spotInput.value));
  }
  function closeSpot() { spot.hidden = true; }
  function activateRow(i) {
    const r = rows[i];
    if (!r) return;
    closeSpot();
    if (r.kind === "app") return openApp(r.app);
    const t = r.tool;
    openApp({ id: "tool-" + t.id, name: t.n, icon: (appById[t.c] || {}).icon || "grid", tint: TINTS[t.c] || "#2563EB", route: "/tools/" + t.id + "/" });
  }
  $("#gm-open-spot").addEventListener("click", openSpot);
  $("#gm-bar-search")?.addEventListener("click", openSpot);
  spotInput.addEventListener("input", () => renderSpot(spotInput.value));
  spotInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); if (rows.length) { active = (active + 1) % rows.length; paintActive(); } }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (rows.length) { active = (active - 1 + rows.length) % rows.length; paintActive(); } }
    else if (e.key === "Enter") { e.preventDefault(); activateRow(active); }
    else if (e.key === "Escape") { e.preventDefault(); closeSpot(); }
  });
  function paintActive() {
    spotResults.querySelectorAll(".gm-spot-row").forEach((n, i) => n.classList.toggle("is-on", i === active));
    spotResults.querySelector(".gm-spot-row.is-on")?.scrollIntoView({ block: "nearest" });
  }
  spotResults.addEventListener("click", (e) => {
    const row = e.target.closest(".gm-spot-row");
    if (row) activateRow(+row.dataset.i);
  });
  spot.addEventListener("pointerdown", (e) => { if (e.target === spot) closeSpot(); });
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); spot.hidden ? openSpot() : closeSpot(); }
    else if (e.key === "Escape") { closeSpot(); closeStart(); }
    else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "w" && openWins.size) {
      const top = [...openWins.values()].sort((a, b) => (+b.el.style.zIndex || 0) - (+a.el.style.zIndex || 0))[0];
      e.preventDefault(); closeWin(top);
    }
  });

  /* ---------------- clock ---------------- */
  function tick() {
    const now = new Date();
    const t = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const el = $("#gm-clock");
    if (el) el.textContent = t;
    el.title = now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" });
  }
  tick();
  setInterval(tick, 20000);

  /* ---------------- boot ---------------- */
  renderIcons();
  refreshFiles();
  // pinned dock apps
  APPS.filter((a) => a.dock).forEach((a) => dockButton(a));
  buildStart();
  refreshDock();

  const hint = $("#gm-hint");
  if (hint) {
    setTimeout(() => hint.classList.add("is-on"), 500);
    setTimeout(() => hint.classList.remove("is-on"), 6500);
  }
  // Deep link: /?app=wasm-image-studio
  const wanted = new URLSearchParams(location.search).get("app");
  if (wanted && appById[wanted]) openApp(wanted);
})();
