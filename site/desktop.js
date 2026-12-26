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
  const svg = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.grid}</svg>`;

  /* ---------------- app registry ---------------- */
  const APPS = [
    { id: "wasm-image-studio", name: "Image Studio", tag: "WASM", icon: "image", tint: "#4D6FFF", route: "/tools/wasm-image-studio/", dock: true },
    { id: "wasm-pdf-studio", name: "PDF Studio", tag: "WASM", icon: "pdf", tint: "#FF6B5E", route: "/tools/wasm-pdf-studio/", dock: true },
    { id: "media", name: "Media", icon: "media", tint: "#E35BFF", route: "/media/", dock: true },
    { id: "text", name: "Text", icon: "text", tint: "#D9A400", route: "/text/", dock: true },
    { id: "images", name: "Images", icon: "images", tint: "#4D6FFF", route: "/images/" },
    { id: "pdf", name: "PDF", icon: "pdf", tint: "#FF6B5E", route: "/pdf/" },
    { id: "data", name: "Data", icon: "data", tint: "#5E8A1E", route: "/data/" },
    { id: "developer", name: "Developer", icon: "developer", tint: "#6D5BD0", route: "/developer/" },
    { id: "design", name: "Design", icon: "design", tint: "#D6538F", route: "/design/" },
    { id: "files", name: "Files", icon: "files", tint: "#1E9E6A", route: "/files/" },
    { id: "utilities", name: "Utilities", icon: "utilities", tint: "#D97A16", route: "/utilities/" },
    { id: "business", name: "Business", icon: "business", tint: "#A97742", route: "/business/" },
    { id: "social", name: "Social", icon: "social", tint: "#D6337F", route: "/social/" },
    { id: "security", name: "Security", icon: "security", tint: "#128A9C", route: "/security/" },
    { id: "all-tools", name: "All Tools", icon: "grid", tint: "#111318", route: "/all-tools/", dock: true },
    { id: "favorites", name: "Favorites", icon: "star", tint: "#B45309", route: "/favorites/", minor: true },
    { id: "recent", name: "Recent", icon: "clock", tint: "#475569", route: "/recent/", minor: true },
    { id: "settings", name: "Settings", icon: "gear", tint: "#64748B", route: "/settings/", minor: true },
    { id: "home", name: "Classic Home", icon: "home", tint: "#111318", route: "/home/", minor: true },
  ];
  const appById = Object.fromEntries(APPS.map((a) => [a.id, a]));
  const TINTS = { images: "#4D6FFF", pdf: "#FF6B5E", data: "#5E8A1E", developer: "#6D5BD0", text: "#D9A400", design: "#D6538F", files: "#1E9E6A", utilities: "#D97A16", business: "#A97742", social: "#D6337F", security: "#128A9C", media: "#E35BFF", wasm: "#0EA5E9" };
  const CAT_LABEL = { images: "Images", pdf: "PDF", data: "Data", developer: "Developer", text: "Text", design: "Design", files: "Files", utilities: "Utilities", business: "Business", social: "Social", security: "Security", media: "Media", wasm: "WASM" };

  /* ---------------- desktop icons ---------------- */
  const iconHost = $("#gm-icons");
  function renderIcons() {
    const frag = document.createDocumentFragment();
    APPS.forEach((a) => {
      const b = document.createElement("button");
      b.className = "gm-icon";
      b.type = "button";
      b.dataset.app = a.id;
      b.title = a.tag ? `${a.name} · ${a.tag}` : a.name;
      b.innerHTML = `<span class="gm-icon-glyph" style="--tint:${a.tint}">${svg(a.icon)}</span><span class="gm-icon-name">${esc(a.name)}</span>${a.tag ? `<small>${esc(a.tag)}</small>` : ""}`;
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
    document.querySelector(".gm-dock-sep").before(el);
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

    /* controls */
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

    /* drag */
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

    /* resize */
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
    document.querySelectorAll(".gm-dock-app[data-app]").forEach((b) => {
      const entry = openWins.get(b.dataset.app);
      if (!entry) return;
      b.classList.toggle("is-open", true);
      b.classList.toggle("is-focussed", !entry.min && entry.el.classList.contains("is-focussed"));
    });
  }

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
