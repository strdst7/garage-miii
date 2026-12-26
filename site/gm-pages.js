/* Garage Miii — behaviour for generated sub-pages: directory filtering, favorites/recent lists, settings. */
(function () {
  "use strict";
  var GM_BASE = window.__GM_BASE__ || "/";
  function gmUrl(p) { return GM_BASE + String(p).replace(/^\/+/, ""); }
  var FAV = "jk_favorites_v1", REC = "jk_recent_v1", THEME = "jk-theme", OPTOUT = "jk_analytics_optout";

  var TI = window.GM_TOOL_ICONS;
  function gmToolIcon(id, cat) {
    var rec = TI && TI.map && TI.map[id];
    if (!rec) return document.createComment("icon");
    var s = document.createElement("span");
    s.className = "gm-ti";
    s.setAttribute("data-c", rec[2] || cat || "utilities");
    s.setAttribute("data-b", rec[0]);
    s.setAttribute("data-m", rec[1]);
    s.setAttribute("aria-hidden", "true");
    s.style.setProperty("--d", (rec[4] || 0) + "s");
    s.innerHTML = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      (TI.bases[rec[0]] || "") + '<g class="gm-mot" data-a="' + (rec[3] || "bob") + '">' +
      ((TI.motifs && TI.motifs[rec[1]]) || "") + "</g></svg>";
    return s;
  }
  function toolCard(t) {
    var a = document.createElement("a");
    a.className = "jk-tool-card";
    a.href = gmUrl("/tools/" + t.id + "/");
    if (window.GM_TOOL_ICONS) a.appendChild(gmToolIcon(t.id, t.c));
    var h = document.createElement("h3");
    h.textContent = t.n;
    var p = document.createElement("p");
    p.textContent = t.d;
    a.appendChild(h);
    a.appendChild(p);
    return a;
  }

  /* ---- directory / category search ---- */
  var filter = document.querySelector("[data-gm-filter]");
  if (filter) {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".gm-tool"));
    var count = document.querySelector("[data-gm-count]");
    var apply = function (raw) {
      var q = String(raw || "").trim().toLowerCase();
      var words = q.split(/\s+/).filter(Boolean);
      var shown = 0;
      cards.forEach(function (c) {
        var hay = c.getAttribute("data-k") || "";
        var hit = !words.length || words.every(function (w) { return hay.indexOf(w) !== -1; });
        c.classList.toggle("is-hidden", !hit);
        if (hit) shown++;
      });
      if (count) count.textContent = q ? shown + " of " + cards.length + " tools match “" + q + "”" : cards.length + " tools";
      if (cards.length && shown === 0 && count) count.textContent = "No tools match “" + q + "” — try a shorter word.";
    };
    var params = new URLSearchParams(location.search);
    var q0 = params.get("q");
    if (q0) filter.value = q0;
    filter.addEventListener("input", function () { apply(filter.value); });
    apply(filter.value);
  }

  /* ---- favorites / recent ---- */
  var list = document.getElementById("gm-list");
  if (list) {
    var isFav = /\/favorites\/?$/.test(location.pathname);
    var key = isFav ? FAV : REC;
    var ids = [];
    try { ids = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) { ids = []; }
    if (!Array.isArray(ids)) ids = [];
    var empty = document.getElementById("gm-list-empty");
    if (!ids.length) {
      if (empty) empty.textContent = isFav
        ? "No favorites yet — tap ☆ Save on any tool to keep it here."
        : "No recent tools yet — open a tool and it will show up here.";
    } else {
      fetch(gmUrl("search-index.json")).then(function (r) { return r.json(); }).then(function (all) {
        var byId = {};
        all.forEach(function (t) { byId[t.id] = t; });
        ids.forEach(function (id) { if (byId[id]) list.appendChild(toolCard(byId[id])); });
        if (empty) empty.textContent = list.children.length + (isFav ? " saved tool" : " recent tool") + (list.children.length === 1 ? "" : "s");
      }).catch(function () { if (empty) empty.textContent = "Could not load the tool list."; });
    }
  }

  /* ---- settings ---- */
  var themePills = document.querySelectorAll("[data-gm-theme]");
  if (themePills.length) {
    var mark = function () {
      var cur = "system";
      try { cur = localStorage.getItem(THEME) || "system"; } catch (e) {}
      themePills.forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-gm-theme") === cur); });
    };
    themePills.forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-gm-theme");
        try {
          if (v === "system") localStorage.removeItem(THEME); else localStorage.setItem(THEME, v);
        } catch (e) {}
        var dark = v === "dark" || (v === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        mark();
      });
    });
    mark();
  }
  var opt = document.getElementById("gm-optout");
  if (opt) {
    try { opt.checked = localStorage.getItem(OPTOUT) === "1"; } catch (e) {}
    opt.addEventListener("change", function () {
      try {
        if (opt.checked) localStorage.setItem(OPTOUT, "1"); else localStorage.removeItem(OPTOUT);
      } catch (e) {}
    });
  }
  var clear = document.getElementById("gm-clear");
  if (clear) {
    clear.addEventListener("click", function () {
      try { localStorage.removeItem(FAV); localStorage.removeItem(REC); } catch (e) {}
      var msg = document.getElementById("gm-clear-msg");
      if (msg) { msg.textContent = "Cleared local history."; setTimeout(function () { msg.textContent = ""; }, 3200); }
    });
  }
})();
