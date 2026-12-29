#!/usr/bin/env python3
"""Builds a GitHub Pages copy of the Garage Miii site.

Usage: python3 remake/build-gh-pages.py [OUT_DIR] [BASE_PATH]
  OUT_DIR    default: <project>/docs
  BASE_PATH  default: /garage-miii   (the repository name, for project Pages)

What it does
  * copies site/ verbatim to OUT_DIR
  * rewrites every root-absolute URL ("/foo") to "<BASE_PATH>/foo" in HTML, CSS
    and the manifest, and injects window.__GM_BASE__ so desktop.js, gm-pages.js
    and runtime.js resolve links, fetches and embedded responses correctly
  * patches _remake/runtime.js so route matching and recorded API responses
    work when the site lives under a sub-path
  * rebuilds sitemap-0.xml / sitemap-index.xml from the files actually present
"""
import json, pathlib, re, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
OUT = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / "docs"
BASE = (sys.argv[2] if len(sys.argv) > 2 else "/garage-miii").rstrip("/")
PREFIX = BASE + "/"

if OUT.exists():
    shutil.rmtree(OUT)
shutil.copytree(SITE, OUT, symlinks=False)

# ---------- HTML ----------
ATTR = re.compile(r'(\s(?:href|src|content|action|poster|data-src|data-href)=")/(?!/)')
JSONURL = re.compile(r'"(:?"?url"?\s*:\s*")/(?!/)')
INJECT = f'<script>window.__GM_BASE__={json.dumps(PREFIX)};</script>'


def rewrite_html(text):
    text = ATTR.sub(lambda m: m.group(1) + PREFIX, text)
    text = JSONURL.sub(lambda m: m.group(1) + PREFIX, text)
    # srcset="..." names with root paths
    text = re.sub(r'(srcset=")([^"]+)"', lambda m: m.group(1) + re.sub(r'(^|,\s*)/(?!/)', lambda n: n.group(1) + PREFIX, m.group(2)) + '"', text)
    # feed inline CSS url(/...)
    text = text.replace("url(/", "url(" + PREFIX)
    # drop the Cloudflare RUM beacon (it posts to /cdn-cgi/rum, which only exists on Cloudflare)
    text = re.sub(r'<script[^>]*static\.cloudflareinsights\.com[^>]*>.*?</script>', "", text, flags=re.S)
    text = re.sub(r'<script id="telemetry-config".*?</script>', "", text, flags=re.S)
    text = re.sub(r'<script[^>]*src="/telemetry\.js"[^>]*>\s*</script>', "", text)
    if "<head>" in text and "__GM_BASE__" not in text:
        text = text.replace("<head>", "<head>" + INJECT, 1)
    else:
        text = INJECT + text
    return text


# ---------- CSS ----------
def rewrite_css(text):
    text = text.replace("url(/", "url(" + PREFIX)
    text = re.sub(r'url\("/', 'url("' + PREFIX, text)
    text = re.sub(r"url\('/", "url('" + PREFIX, text)
    return text


# ---------- runtime.js ----------
def patch_runtime(text):
    # 1. recorded-response lookup: strip the base path before matching CFG.net keys
    text = text.replace(
        'if (u.origin === location.origin) return CFG.origin + u.pathname + u.search;',
        'if (u.origin === location.origin) { var gmB = window.__GM_BASE__ || "/"; var gmP = u.pathname; if (gmB.length > 1 && gmP.indexOf(gmB) === 0) gmP = "/" + gmP.slice(gmB.length); return CFG.origin + gmP + u.search; }',
    )
    # 2. API responses live under the base path too
    text = text.replace(
        'return realFetch(hit.file).then(function (res) {',
        'return realFetch((window.__GM_BASE__ || "/") + String(hit.file).replace(/^\\/+/, "")).then(function (res) {',
    )
    text = text.replace(
        '        args[1] = hit.file;',
        '        args[1] = (window.__GM_BASE__ || "/") + String(hit.file).replace(/^\\/+/, "");',
    )
    # 3. route matching with a base path
    text = text.replace(
        '  function remade(path) {\n    var p = path.replace',
        '  function remade(path) {\n    var gmB = window.__GM_BASE__ || "/";\n    if (gmB.length > 1 && path.indexOf(gmB) === 0) path = "/" + path.slice(gmB.length);\n    var p = path.replace',
    )
    return text


counts = {"html": 0, "css": 0, "js": 0, "txt": 0}
for path in sorted(OUT.rglob("*")):
    if not path.is_file():
        continue
    ext = path.suffix.lower()
    name = path.name
    if ext == ".html" or ext == ".htm":
        path.write_text(rewrite_html(path.read_text(encoding="utf8")), encoding="utf8")
        counts["html"] += 1
    elif ext == ".css":
        path.write_text(rewrite_css(path.read_text(encoding="utf8")), encoding="utf8")
        counts["css"] += 1
    elif ext == ".js":
        t = path.read_text(encoding="utf8")
        if path == OUT / "_remake" / "runtime.js":
            t = patch_runtime(t)
        # Vite's modulepreload helper: M=function(e){return "/"+e}
        t = t.replace('function(e){return"/"+e}', 'function(e){return (window.__GM_BASE__||"/")+e}')
        path.write_text(t, encoding="utf8")
        counts["js"] += 1
    elif name == "manifest.webmanifest.bin":
        m = json.loads(path.read_text(encoding="utf8"))
        m["name"] = "Garage Miii — 565 Free Local Browser Tools"
        m["description"] = "565 free online tools for PDFs, images, video, audio, design, code, data, security and business. 100% browser-local with zero uploads."
        m["start_url"] = PREFIX
        m["scope"] = PREFIX
        for ic in m.get("icons", []):
            if isinstance(ic.get("src"), str) and ic["src"].startswith("/"):
                ic["src"] = PREFIX + ic["src"].lstrip("/")
        m["shortcuts"] = [
            {"name": "Desktop", "url": PREFIX},
            {"name": "Image Converter", "url": PREFIX + "tools/wasm-image-studio/"},
            {"name": "PDF Converter", "url": PREFIX + "tools/wasm-pdf-studio/"},
            {"name": "All Tools", "url": PREFIX + "all-tools/"},
        ]
        path.write_text(json.dumps(m, ensure_ascii=False, indent=2), encoding="utf8")
    elif ext in (".txt", ".md"):
        t = path.read_text(encoding="utf8")
        t = t.replace("](/)", "](" + PREFIX + ")")
        t = re.sub(r"\]\(/(?!/)", "](" + PREFIX, t)
        t = re.sub(r'(^|\s)/(?=tools/|all-tools/|wasm/|home/|images/|pdf/)', lambda m: m.group(1) + PREFIX, t)
        t = t.replace("563", "565").replace("12 categories", "13 categories")
        path.write_text(t, encoding="utf8")
        counts["txt"] += 1

# ---------- sitemaps ----------
routes = []
for idx in sorted(OUT.rglob("index.html")):
    rel = idx.parent.relative_to(OUT).as_posix()
    routes.append("/" if rel == "." else f"/{rel}/")
for extra in ("/llms.txt", "/llms-full.txt", "/feed.xml"):
    if (OUT / extra.lstrip("/")).exists():
        routes.append(extra)

urls = "".join(
    f"<url><loc>{PREFIX if r == '/' else PREFIX + r.lstrip('/')}</loc>"
    f"<lastmod>2026-12-05T00:00:00.000Z</lastmod><changefreq>weekly</changefreq>"
    f"<priority>{'1.0' if r == '/' else '0.7' if r.count('/') <= 2 else '0.5'}</priority></url>"
    for r in routes
)
(OUT / "sitemap-0.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + "</urlset>",
    encoding="utf8",
)
(OUT / "sitemap-index.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    f"<sitemap><loc>{PREFIX}sitemap-0.xml</loc></sitemap></sitemapindex>",
    encoding="utf8",
)
(OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {PREFIX}sitemap-0.xml\n", encoding="utf8")
(OUT / ".nojekyll").write_text("", encoding="utf8")

# ---------- /<category>/<tool>/ redirects ----------
# Older links used /pdf/pdf-merge/ (category folder + tool). The canonical page is
# /tools/pdf-merge/, so emit a tiny redirect stub instead of a Jekyll 404.
_tools = json.loads((SITE / "search-index.json").read_text(encoding="utf8"))
_red = 0
for _t in _tools:
    _cat, _tid = _t.get("c"), _t.get("id")
    if not _cat or not _tid or not (OUT / _cat).is_dir():
        continue
    _stub = OUT / _cat / _tid / "index.html"
    if _stub.exists():
        continue
    _stub.parent.mkdir(parents=True, exist_ok=True)
    _target = PREFIX + "tools/" + _tid + "/"
    _stub.write_text(
        "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">"
        "<title>Redirecting…</title>"
        f"<link rel=\"canonical\" href=\"{_target}\">"
        f"<meta http-equiv=\"refresh\" content=\"0; url={_target}\">"
        f"<script>location.replace({json.dumps(_target)});</script></head>"
        f"<body><p>This tool lives at <a href=\"{_target}\">{_target}</a>.</p></body></html>",
        encoding="utf8",
    )
    _red += 1

total = sum(1 for _ in OUT.rglob("*") if _.is_file())
size = sum(_.stat().st_size for _ in OUT.rglob("*") if _.is_file())
print(f"GitHub Pages build: {OUT}")
print(f"  base path : {PREFIX}")
print(f"  files     : {total} ({size / 1048576:.1f} MB), html {counts['html']}, css {counts['css']}, js {counts['js']}, txt {counts['txt']}")
print(f"  redirects : {_red} /<category>/<tool>/ stubs")
print(f"  routes    : {len(routes)} in sitemap-0.xml")
