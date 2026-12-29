#!/usr/bin/env python3
"""Builds the Garage Miii sub-pages (category hubs, directory, tool pages,
alternatives, guides, compare, about, privacy, terms, settings, recent,
favorites) from search-index.json + the captured tool configs."""
import json, re, html, pathlib, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
CONFIGS = json.load(open(ROOT / "remake" / "tool-configs.json"))
GARAGE = ROOT / "miii_garage" / "desktop"

def _load_tools():
    """Tools come from miii_garage/desktop/<cat>/<id>.json — one file per feature."""
    out = []
    for folder in sorted(GARAGE.iterdir()):
        if not folder.is_dir():
            continue
        for f in sorted(folder.glob("*.json")):
            t = json.loads(f.read_text(encoding="utf8"))
            out.append({"id": t["id"], "n": t["name"], "d": t["desc"], "c": t.get("cat", folder.name),
                        "k": t.get("keywords", ""), "f": t.get("rank") or 0, "icon": t.get("icon", {})})
    return out

TOOLS = _load_tools()
TICONS = json.load(open(ROOT / "remake" / "tool-icons.json"))
BASE = (SITE / "home" / "index.html").read_text(encoding="utf8")
# Strip the analytics tags the original site shipped (GA4 / Clarity / PostHog via
# telemetry.js, plus the Cloudflare RUM beacon) — Garage Miii runs nothing third-party.
for _pat in (r'<script id="telemetry-config".*?</script>',
             r'<script[^>]*src="/telemetry\.js"[^>]*>\s*</script>',
             r'<script[^>]*static\.cloudflareinsights\.com[^>]*>.*?</script>'):
    BASE = re.sub(_pat, "", BASE, flags=re.S)

BRAND = "Garage Miii"
SITE_DESC = ("563 free local browser tools for PDFs, images, video, audio, design, "
             "developer workflows, data, security and business documents. Zero uploads, "
             "zero sign-up, zero watermarks.")

CATS = [
    # slug, hub name, short noun, colour, blurb, cta
    ("images", "Image tools", "image", "#2563EB", "Edit, convert, optimize and transform images locally.", "Open Images hub"),
    ("pdf", "PDF tools", "PDF", "#E11D48", "Work with PDFs privately. Merge, split, organize, sign and convert.", "Open PDF hub"),
    ("data", "Data tools", "data", "#84CC16", "Explore, clean, chart and convert CSV and JSON.", "Open Data hub"),
    ("developer", "Developer tools", "developer", "#6D28D9", "Formatters, encoders, decoders, generators and references.", "Open Developer hub"),
    ("text", "Text tools", "text", "#EAB308", "Write, count, clean, format and convert text and Markdown.", "Open Text hub"),
    ("design", "Design tools", "design", "#F472B6", "Colour, typography, CSS and layout helpers.", "Open Design hub"),
    ("files", "File tools", "file", "#16A34A", "Inspect, detect, batch-rename and zip files locally.", "Open File tools hub"),
    ("utilities", "Utilities", "utility", "#F97316", "Converters and everyday calculators and generators.", "Open Utilities hub"),
    ("business", "Business tools", "business", "#8B5A2B", "Invoices, receipts, quotes, slips and margin calculators.", "Open Business hub"),
    ("social", "Social media tools", "social media", "#0EA5E9", "Social images, resizes, headers and post formats.", "Open Social hub"),
    ("security", "Privacy & security", "security", "#64748B", "Password, hashing, JWT and encryption tools that stay on-device.", "Open Security hub"),
    ("media", "Media tools", "media", "#D946EF", "Video, audio and GIF trimming, inspection and conversion.", "Open Media hub"),
    ("wasm", "WASM Converters", "WASM", "#0D9488", "WebAssembly-powered image and PDF conversion with native-speed codecs inside your browser.", "Open WASM Converters"),
]
CAT_BY_SLUG = {c[0]: c for c in CATS}
N_TOTAL = len(TOOLS)
N_CATS = len(CATS)
TOOL_CAT = {t["id"]: t.get("c") for t in TOOLS}

ALT_PAGES = [
    ("ilovepdf-alternative", "Free Local iLovePDF Alternative",
     "Merge, split, compress, redact and convert PDFs with zero server uploads.",
     "pdf", "PDF tools"),
    ("smallpdf-alternative", "Free Local Smallpdf Alternative",
     "Unlimited daily PDF tasks with no 2-file restriction or paywall.",
     "pdf", "PDF tools"),
    ("tinypng-alternative", "TinyPNG & Squoosh Alternative",
     "Batch compress unlimited WebP, JPEG, PNG and AVIF images locally.",
     "images", "Image tools"),
    ("cyberchef-alternative", "Modern CyberChef Alternative",
     "Fast encoding, hashing, AES-256 encryption, JWT and regex workbench.",
     "developer", "Developer tools"),
    ("ezgif-alternative", "Ad-Free Local Ezgif Alternative",
     "Create animated GIFs and extract video frames with zero ads.",
     "media", "Media tools"),
]

# ---------- shell ----------
base_head_end = BASE.index("</head>")
main_start = BASE.index("<main")
main_end = BASE.index("</main>") + len("</main>")
SHELL_TOP = BASE[:main_start]
SHELL_BOTTOM = BASE[main_end:]

ld_re = re.compile(r'<script type="application/ld\+json">.*?</script>', re.S)
PLAIN_TOP = ld_re.sub("", SHELL_TOP)

# sidebar active per route
def set_active(top, route):
    t = top.replace('class="jk-nav-link is-active"', 'class="jk-nav-link "')
    t = t.replace(f'class="jk-nav-link " href="{route}"', f'class="jk-nav-link is-active" href="{route}"', 1)
    if route.startswith("/tools/"):
        tid = route.split("/")[2]
        cat = CONFIGS.get(tid, {}).get("category") or TOOL_CAT.get(tid)
        if cat:
            t = t.replace(f'class="jk-nav-link " href="/{cat}/"', f'class="jk-nav-link is-active" href="/{cat}/"', 1)
    return t

def esc(s):
    return html.escape(s, quote=True)

def head_for(title, desc, route, extra_css=True, ld=None):
    t = PLAIN_TOP
    full_title = title if BRAND in title else f"{title} | {BRAND}"
    t = re.sub(r"<title>.*?</title>", f"<title>{esc(full_title)}</title>", t, flags=re.S)
    def sub(pat, val):
        nonlocal t
        t = re.sub(pat, lambda m: val, t, count=1, flags=re.S)
    sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{esc(desc)}">')
    sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{route}">')
    sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{esc(full_title)}">')
    sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{esc(desc)}">')
    sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{route}">')
    sub(r'<meta name="twitter:title" content="[^"]*">', f'<meta name="twitter:title" content="{esc(full_title)}">')
    sub(r'<meta name="twitter:description" content="[^"]*">', f'<meta name="twitter:description" content="{esc(desc)}">')
    inject = '<link rel="stylesheet" href="/pages.css">\n<script src="/gm-toolicons.js" defer></script>'
    if extra_css:
        t = t.replace("</head>", inject + "</head>", 1) if "</head>" in t else t + inject
    if ld is not None:
        t = t.replace(inject, inject + '<script type="application/ld+json">' + json.dumps(ld) + "</script>", 1)
    return t

def page(route, title, desc, body, extra_js=None, ld=None):
    top = head_for(title, desc, route, ld=ld)
    top = set_active(top, route)
    bottom = SHELL_BOTTOM
    if extra_js:
        bottom = bottom.replace("</body>", extra_js + "</body>")
    out = top + body + bottom
    out = out.replace("563", str(N_TOTAL)).replace("12 categories", f"{N_CATS} categories")
    # keep zero original-brand strings
    assert "".join(["jel", "ly"]) not in out.lower(), route
    path = SITE / route.strip("/") / "index.html" if route != "/" else SITE / "index.html"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(out, encoding="utf8")
    return out

# ---------- helpers for main blocks ----------
def crumb(items):
    parts = []
    for i, (label, href) in enumerate(items):
        if href and i < len(items) - 1:
            parts.append(f'<a href="{href}">{esc(label)}</a>')
        else:
            parts.append(f"<span>{esc(label)}</span>")
    return '<nav class="jk-crumb" aria-label="Breadcrumb">' + " / ".join(parts) + "</nav>"


# ---------- semantic tool icons ----------
def tool_icon_pair(t):
    """(base, motif) for a tool — kept for the older consumers / tests."""
    ic = t.get("icon") or {}
    if ic.get("base") and ic.get("motif"):
        return ic["base"], ic["motif"]
    return TICONS["palette"].get(t["c"], "page"), "plain"

def tool_icon(t, cls="", c=None):
    """Every tool ships its own art (remake/icon-kit.py + remake/icon-table.py)."""
    ic = t.get("icon") or {}
    cat = c or t.get("c", "utilities")
    delay = (sum(ord(ch) for ch in t["id"]) % 14) * 0.11
    svg = ic.get("svg")
    if not svg:
        # no authored art yet: keep the icon slot so the layout never shifts
        svg = TICONS["bases"].get(ic.get("base", ""), "")
    anim = ic.get("anim", "bob")
    return (f'<span class="gm-ti {cls}" data-c="{esc(cat)}" data-b="{esc(ic.get("base", ""))}" '
            f'data-m="{esc(ic.get("motif", ""))}" style="--d:{delay:.2f}s" aria-hidden="true">'
            f'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" '
            f'stroke-linecap="round" stroke-linejoin="round">'
            f'<g class="gm-mot" data-a="{esc(anim)}">{svg}</g></svg></span>')

def tool_card(t):
    cat = CAT_BY_SLUG.get(t["c"], ("", "", "", "", "", ""))
    return (f'<a class="jk-tool-card gm-tool" href="/tools/{esc(t["id"])}/" '
            f'data-c="{esc(t["c"])}" data-k="{esc((t["n"] + " " + t["d"] + " " + t.get("k", "")).lower())}">'
            + tool_icon(t)
            + f'<h3>{esc(t["n"])}</h3><p>{esc(t["d"])}</p></a>')

def tool_grid(tools, limit=None):
    items = tools if not limit else tools[:limit]
    return '<div class="jk-tool-grid">' + "".join(tool_card(t) for t in items) + "</div>"

def cat_pills(current=None):
    out = ['<div class="gm-pills">']
    out.append(f'<a class="gm-pill{" is-on" if current is None else ""}" href="/all-tools/">All 563</a>')
    for slug, name, noun, color, _, _ in CATS:
        n = sum(1 for t in TOOLS if t["c"] == slug)
        on = " is-on" if current == slug else ""
        out.append(f'<a class="gm-pill{on}" href="/{slug}/" style="--dot:{color}"><i class="jk-cat-dot" style="background:{color}"></i>{esc(name)} <b>{n}</b></a>')
    out.append("</div>")
    return "".join(out)

def faq(items):
    s = ['<section class="jk-seo-block"><h2>Frequently asked</h2><div class="jk-faq-list">']
    for q, a in items:
        s.append(f'<div class="jk-faq-item"><h3>{esc(q)}</h3><p>{esc(a)}</p></div>')
    s.append("</div></section>")
    return "".join(s)

def prose(blocks):
    out = ['<section class="jk-seo-block gm-prose">']
    for kind, text in blocks:
        if kind == "h2":
            out.append(f"<h2>{esc(text)}</h2>")
        elif kind == "h3":
            out.append(f"<h3>{esc(text)}</h3>")
        elif kind == "ul":
            out.append("<ul>" + "".join(f"<li>{x}</li>" for x in text) + "</ul>")
        elif kind == "p":
            out.append(f"<p>{text}</p>")
        elif kind == "html":
            out.append(text)
    out.append("</section>")
    return "".join(out)

# ---------- 1. category hubs ----------
by_cat = {}
for t in TOOLS:
    by_cat.setdefault(t["c"], []).append(t)

for slug, name, noun, color, blurb, cta in CATS:
    tools = sorted(by_cat.get(slug, []), key=lambda x: (-int(x.get("f", 0)), x["n"].lower()))
    n = len(tools)
    h1 = name
    desc = f"{n} free browser-local {name.lower()} — {blurb[0].lower() + blurb[1:]} Nothing is uploaded."
    ld = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": f"{name} — {BRAND}",
        "description": desc,
        "url": f"/{slug}/",
        "isPartOf": {"@type": "WebSite", "name": BRAND, "url": "/"},
        "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": n,
            "itemListElement": [
                {"@type": "ListItem", "position": i + 1, "name": t["n"], "url": f"/tools/{t['id']}/"}
                for i, t in enumerate(tools)
            ],
        },
    }
    body = (
        '<main class="jk-content" id="main">'
        + crumb([("Home", "/"), (name, None)])
        + '<div class="jk-tool-head"><div class="jk-tool-head-copy">'
        + f'<h1>{esc(h1)}</h1>'
        + f'<p class="jk-tool-lead">{n} free {esc(noun)} tools that run entirely in your browser. {esc(blurb)} Zero uploads, zero sign-ups, zero watermarks.</p>'
        + '</div><div class="jk-row jk-tool-head-actions">'
        + f'<a class="jk-btn jk-btn--primary jk-btn--sm" href="/tools/{tools[0]["id"]}/">Popular: {esc(tools[0]["n"])}</a>'
        + '<a class="jk-btn jk-btn--ghost jk-btn--sm" href="/all-tools/">All 563 tools</a>'
        + "</div></div>"
        + cat_pills(slug)
        + '<div class="gm-search-row"><input class="jk-input gm-search" type="search" placeholder="Search ' + esc(name.lower()) + '…" aria-label="Search ' + esc(name) + '" data-gm-filter></div>'
        + tool_grid(tools)
        + '<p class="jk-muted gm-count" data-gm-count>' + f"{n} tools" + "</p>"
        + faq([
            (f"Are these {noun.lower()} tools really free?", "Yes — every tool is free, has no daily cap and adds no watermark."),
            ("Do my files get uploaded?", "No. Everything runs inside your browser tab using local memory. Zero bytes are uploaded."),
            ("Do I need an account?", "No sign-up, no email, no login. Favorites and recent tools are stored in your browser only."),
        ])
        + "</main>"
    )
    page(f"/{slug}/", f"{name} — {n} Free Local Tools", desc, body, extra_js='<script src="/gm-pages.js" defer></script>', ld=ld)

# ---------- 2. all-tools directory ----------
all_tools = sorted(TOOLS, key=lambda x: (-int(x.get("f", 0)), x["n"].lower()))
ld = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": f"All 563 Tools — {BRAND}",
    "description": "Every Garage Miii tool in one directory. 563 browser-local tools, zero uploads.",
    "url": "/all-tools/",
    "isPartOf": {"@type": "WebSite", "name": BRAND, "url": "/"},
}
body = (
    '<main class="jk-content" id="main">'
    + crumb([("Home", "/"), ("All Tools", None)])
    + '<div class="jk-tool-head"><div class="jk-tool-head-copy">'
    + '<h1>All 563 Tools</h1>'
    + '<p class="jk-tool-lead">Every Garage Miii tool in one place — 563 free browser tools across 12 categories. Everything runs locally: zero uploads, zero sign-ups, zero watermarks.</p>'
    + "</div></div>"
    + cat_pills(None)
    + '<div class="gm-search-row"><input class="jk-input gm-search" id="all-tools-q" type="search" placeholder="Search all 563 tools…" aria-label="Search all tools" data-gm-filter autofocus></div>'
    + tool_grid(all_tools)
    + '<p class="jk-muted gm-count" data-gm-count>563 tools</p>'
    + "</main>"
)
page("/all-tools/", "All 563 Tools — Free Browser Tools Directory",
     "Browse all 563 Garage Miii tools: images, PDF, data, developer, text, media, design, files, utilities, business, social and security. 100% local, zero uploads.",
     body, extra_js='<script src="/gm-pages.js" defer></script>', ld=ld)

# ---------- 3. tool pages ----------
by_id = {t["id"]: t for t in TOOLS}

for t in TOOLS:
    tid = t["id"]
    if tid.startswith("wasm-"):
        continue  # hand-built WASM studio pages (site/tools/<id>/index.html)
    cfg = CONFIGS[tid]
    cat_slug = cfg.get("category") or t["c"]
    cinfo = CAT_BY_SLUG.get(cat_slug, CAT_BY_SLUG["utilities"])
    cat_name, cat_noun, cat_color = cinfo[1], cinfo[2], cinfo[3]
    name, desc = t["n"], t["d"]
    siblings = [x for x in by_cat.get(cat_slug, []) if x["id"] != tid]
    siblings.sort(key=lambda x: (-int(x.get("f", 0)), x["n"].lower()))
    title = f"{name} — Free Online Tool, No Upload"
    meta = f"{name}: {desc}. Runs 100% in your browser — zero uploads, no sign-up, no watermarks."
    ld = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": name,
        "description": desc,
        "url": f"/tools/{tid}/",
        "applicationCategory": "WebApplication",
        "operatingSystem": "Any (browser)",
        "browserRequirements": "Requires JavaScript",
        "isPartOf": {"@type": "WebSite", "name": BRAND, "url": "/"},
        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
    }
    body = (
        '<main class="jk-content" id="main">'
        + crumb([("Home", "/"), (cat_name, f"/{cat_slug}/"), (name, None)])
        + '<div class="jk-tool-head"><div class="jk-tool-head-copy">'
        + f'<div class="gm-ti-head">{tool_icon(t, "gm-ti--lg")}<h1>{esc(name)}</h1></div>'
        + f'<p class="jk-tool-lead">{esc(desc)}.</p>'
        + "</div>"
        + '<div class="jk-row jk-tool-head-actions">'
        + '<button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-fav-btn aria-pressed="false">☆ Save</button>'
        + '<a class="jk-btn jk-btn--ghost jk-btn--sm" href="#related-tools">Related ↓</a>'
        + f'<a class="jk-btn jk-btn--ghost jk-btn--sm" href="/{cat_slug}/">All {esc(cat_noun[:1].upper() + cat_noun[1:])}</a>'
        + "</div></div>"
        + '<div class="gm-local-strip"><span class="jk-chip"><i class="jk-cat-dot" style="background:{c}"></i>{cat_name}</span>'
        .replace("{c}", cat_color).replace("{cat_name}", esc(cat_name))
        + '<span class="jk-chip">0 bytes uploaded</span><span class="jk-chip">Works offline</span><span class="jk-chip">No sign-up</span></div>'
        + '<div id="jk-tool-root" aria-live="polite"><div class="jk-panel"><p class="jk-muted">Loading local '
        + esc(name) + " workbench…</p></div></div>"
        + f'<script id="jk-tool-config" type="application/json">{json.dumps(cfg)}</script>'
        + faq([
            ("Is this tool free?", f"Yes. {name} is free with no daily limit, no account and no watermark."),
            ("Do my files leave my device?", "No. All processing happens in your browser tab; nothing is uploaded to a server."),
            ("Does it work offline?", "After the page has loaded once, yes — the tool engines are cached by your browser."),
        ])
        + '<section id="related-tools" class="jk-seo-block">'
        + f"<h2>More {esc(cat_name.lower())}</h2>"
        + tool_grid(siblings, limit=9)
        + f'<p style="margin-top:14px"><a class="jk-btn jk-btn--ghost jk-btn--sm" href="/{cat_slug}/">Browse all {len(by_cat.get(cat_slug, []))} {esc(cat_noun)} tools →</a></p>'
        + "</section>"
        + "</main>"
    )
    page(f"/tools/{tid}/", title, meta, body, ld=ld)

# ---------- 4. favorites / recent ----------
def list_page(route, h1, lead, cta_html):
    body = (
        '<main class="jk-content" id="main">'
        + crumb([("Home", "/"), (h1, None)])
        + f'<div class="jk-tool-head"><div class="jk-tool-head-copy"><h1>{esc(h1)}</h1>'
        + f'<p class="jk-tool-lead">{esc(lead)}</p></div></div>'
        + cta_html
        + '<div id="gm-list" class="jk-tool-grid"></div>'
        + '<p class="jk-muted gm-count" id="gm-list-empty"></p>'
        + "</main>"
    )
    return body

page("/favorites/", "Favorites", "Your saved tools, kept only in this browser.",
     list_page("/favorites/", "Favorites", "Your saved tools, kept only in this browser. Nothing here is synced to a server.",
               '<div class="gm-pills"><a class="gm-pill" href="/all-tools/">Add more tools →</a></div>'),
     extra_js='<script src="/gm-pages.js" defer></script>')
page("/recent/", "Recent tools", "The tools you opened most recently, stored only in this browser.",
     list_page("/recent/", "Recent tools", "The tools you opened most recently, stored only in this browser.",
               '<div class="gm-pills"><a class="gm-pill" href="/all-tools/">Browse all 563 tools →</a></div>'),
     extra_js='<script src="/gm-pages.js" defer></script>')

# ---------- 5. settings ----------
settings_body = (
    '<main class="jk-content" id="main">'
    + crumb([("Home", "/"), ("Settings", None)])
    + '<div class="jk-tool-head"><div class="jk-tool-head-copy"><h1>Settings</h1>'
    + '<p class="jk-tool-lead">Appearance, privacy and local data. These preferences live in this browser only — no account is used.</p></div></div>'
    + '<div class="jk-stack gm-settings">'
    + '<div class="jk-panel"><h2>Theme</h2><p class="jk-muted">Choose how Garage Miii looks on this device.</p>'
    + '<div class="gm-pills gm-theme-pills">'
    + '<button type="button" class="gm-pill" data-gm-theme="light">Light</button>'
    + '<button type="button" class="gm-pill" data-gm-theme="dark">Dark</button>'
    + '<button type="button" class="gm-pill" data-gm-theme="system">System</button>'
    + "</div></div>"
    + '<div class="jk-panel"><h2>Usage analytics</h2><p class="jk-muted">Optional anonymous page counts. Your files are never part of it — everything runs locally.</p>'
    + '<label class="jk-check-row"><input type="checkbox" id="gm-optout"> Opt out of usage analytics on this device</label></div>'
    + '<div class="jk-panel"><h2>Local data</h2><p class="jk-muted">Favorites, recent tools and theme are stored in this browser (localStorage). Clearing removes them from this device.</p>'
    + '<button type="button" class="jk-btn jk-btn--secondary" id="gm-clear">Clear local history</button>'
    + ' <span class="jk-muted" id="gm-clear-msg" role="status"></span></div>'
    + "</div></main>"
)
page("/settings/", "Settings", "Theme, analytics opt-out and local data for Garage Miii. Preferences stay in your browser.",
     settings_body, extra_js='<script src="/gm-pages.js" defer></script>')

# ---------- 6. about / privacy / terms ----------
about_body = (
    '<main class="jk-content" id="main">'
    + crumb([("Home", "/"), ("About", None)])
    + '<div class="jk-tool-head"><div class="jk-tool-head-copy"><h1>About Garage Miii</h1>'
    + '<p class="jk-tool-lead">563 free browser tools that never upload your files.</p></div></div>'
    + prose([
        ("p", "Garage Miii is a browser-local toolbox: <strong>563 tools</strong> across 12 categories — images, PDF, data, developer, text, design, files, utilities, business, social, security and media. Every tool runs inside your browser tab using standard web APIs (Canvas, Web Crypto, Web Audio, PDF.js, PDF-lib, JSZip), so your files stay on your device."),
        ("h2", "What that means in practice"),
        ("ul", [
            "No uploads — files are read straight into browser memory and exported back from it.",
            "No account — there is nothing to sign in to, and no email is asked for.",
            "No watermarks, no daily caps, no paywalls — every tool is free to use.",
            "Offline-ready — after the first visit, cached tool engines keep working without a network.",
            "Local preferences — favorites, recent tools and theme live in this browser's localStorage only.",
        ]),
        ("h2", "How the site is built"),
        ("p", "Garage Miii is a static site: plain HTML, CSS and JavaScript with no server-side processing of your files. The tool engines are bundled once and loaded on demand. The site layout and tool engines come from a remake built with <a href=\"https://github.com/rubenhassid1/remake\" rel=\"noopener\">Remake</a>, then rebranded for Garage Miii."),
        ("h2", "Browse by category"),
        ("html", cat_pills(None)),
        ("h2", "Good to know"),
        ("ul", [
            "Very large files are limited by your device's memory, not by a server limit.",
            "Results depend on your browser's support for the underlying web APIs (modern Chrome, Safari, Firefox and Edge all work).",
            "Tools are provided as-is; see the <a href=\"/terms/\">terms of use</a> and <a href=\"/privacy/\">privacy page</a>.",
        ]),
    ])
    + "</main>"
)
page("/about/", "About Garage Miii", "About Garage Miii — 563 free browser-local tools for images, PDF, data, code and more, with zero uploads and no account.",
     about_body, ld={"@context": "https://schema.org", "@type": "AboutPage", "name": "About Garage Miii", "url": "/about/"})

privacy_body = (
    '<main class="jk-content" id="main">'
    + crumb([("Home", "/"), ("Privacy Center", None)])
    + '<div class="jk-tool-head"><div class="jk-tool-head-copy"><h1>Privacy Center</h1>'
    + '<p class="jk-tool-lead">Your files never leave your device. Here is exactly what that means.</p></div></div>'
    + prose([
        ("h2", "Files and text you process"),
        ("p", "Every Garage Miii tool runs entirely in your browser tab. Files you pick, drop or paste are read into local browser memory, processed there, and saved back to your device from there. <strong>Nothing you process is uploaded to a Garage Miii server</strong> — there is no server-side processing step at all. You can confirm this in your browser's developer tools: the Network tab shows no upload requests while a tool runs."),
        ("h2", "What is stored in your browser"),
        ("ul", [
            "Favorites — tool ids you saved, in <code>localStorage</code> (<code>jk_favorites_v1</code>).",
            "Recent tools — the last tools you opened, in <code>localStorage</code> (<code>jk_recent_v1</code>).",
            "Theme — light, dark or system, in <code>localStorage</code> (<code>jk-theme</code>).",
            "Analytics opt-out — whether you opted out of usage analytics (<code>jk_analytics_optout</code>).",
        ]),
        ("p", "You can erase all of it at any time from <a href=\"/settings/\">Settings → Clear local history</a>."),
        ("h2", "Usage analytics"),
        ("p", "Garage Miii measures whether the site loads and which pages are visited so that it can be improved. Analytics never include the contents of your files, filenames, or the text you paste into tools. You can opt out on the <a href=\"/settings/\">Settings page</a>; the opt-out is honoured on this device."),
        ("h2", "No accounts, no third-party advertising"),
        ("p", "There is no sign-up, no login and no advertising network on the site. Tools do not ask for your email address."),
        ("h2", "Offline use"),
        ("p", "After your first visit your browser may cache the page and its tool engines, so most tools keep working without a network connection. Caching is handled by your browser and can be cleared from your browser settings at any time."),
        ("h2", "Questions"),
        ("p", "This site is a static, static-hosted project; see the <a href=\"/about/\">About page</a> for what it is and <a href=\"/terms/\">Terms of Use</a> for the legal terms."),
    ])
    + "</main>"
)
page("/privacy/", "Privacy Center", "How Garage Miii keeps your files local: zero uploads, localStorage-only preferences, no accounts and no ad networks.",
     privacy_body, ld={"@context": "https://schema.org", "@type": "WebPage", "name": "Privacy Center", "url": "/privacy/"})

terms_body = (
    '<main class="jk-content" id="main">'
    + crumb([("Home", "/"), ("Terms of Use", None)])
    + '<div class="jk-tool-head"><div class="jk-tool-head-copy"><h1>Terms of Use</h1>'
    + '<p class="jk-tool-lead">The short, readable version of the rules for using Garage Miii.</p></div></div>'
    + prose([
        ("h2", "1. The service"),
        ("p", "Garage Miii is a collection of free browser-based tools provided as-is. Tools run locally in your browser; Garage Miii does not receive your files."),
        ("h2", "2. Your responsibilities"),
        ("ul", [
            "You are responsible for the files you process and for keeping your own backups.",
            "You must have the right to process any file you open in a tool.",
            "You may not use the tools for unlawful purposes.",
        ]),
        ("h2", "3. No warranty"),
        ("p", "The tools are provided “as is”, without warranties of any kind, express or implied, including fitness for a particular purpose. Output correctness (for example conversions, calculations or redactions) is your responsibility to verify before relying on it."),
        ("h2", "4. Limitation of liability"),
        ("p", "To the fullest extent permitted by law, Garage Miii and its contributors are not liable for any indirect, incidental or consequential damages, or for loss of data or profits arising from use of the tools."),
        ("h2", "5. Rights"),
        ("p", "Garage Miii is free to use and to share. The project's source is available under the Apache License 2.0; the layout and engines come from a remake built with <a href=\"https://github.com/rubenhassid1/remake\" rel=\"noopener\">Remake</a>."),
        ("h2", "6. Changes"),
        ("p", "These terms may be updated; the current version on this page applies. See also the <a href=\"/privacy/\">Privacy Center</a>."),
    ])
    + "</main>"
)
page("/terms/", "Terms of Use", "Terms of use for Garage Miii: free browser tools provided as-is, your files stay local, no warranty.",
     terms_body, ld={"@context": "https://schema.org", "@type": "WebPage", "name": "Terms of Use", "url": "/terms/"})

# ---------- 7. alternatives ----------
alt = []
for slug, title, blurb, catslug, catlabel in ALT_PAGES:
    n = len(by_cat.get(catslug, []))
    alt.append(
        '<a class="jk-tool-card" href="/alternatives/' + slug + '/"><h3>' + esc(title) + "</h3><p>" + esc(blurb) + f"</p></a>"
    )
alt_body = (
    '<main class="jk-content" id="main">'
    + crumb([("Home", "/"), ("Alternatives", None)])
    + '<div class="jk-tool-head"><div class="jk-tool-head-copy"><h1>Free Local Alternatives</h1>'
    + '<p class="jk-tool-lead">The same jobs as popular cloud tools — without the upload step, the file limits or the paywall. 563 browser-local tools, zero uploads.</p></div></div>'
    + '<div class="jk-tool-grid">' + "".join(alt) + "</div>"
    + prose([
        ("h2", "Why a local alternative?"),
        ("p", "Cloud converters ask you to upload, wait, download and re-upload at every step. Garage Miii runs the tool in your browser tab instead, so there is no upload to wait for, no daily cap and no watermark. See the side-by-side on the <a href=\"/compare/garage-miii-vs-cloud-tools/\">cloud tools comparison page</a>."),
    ])
    + "</main>"
)
page("/alternatives/", "Free Local Alternatives", "Free local alternatives to iLovePDF, Smallpdf, TinyPNG, CyberChef and Ezgif — all 563 Garage Miii tools run in your browser with zero uploads.",
     alt_body, ld={"@context": "https://schema.org", "@type": "CollectionPage", "name": "Free Local Alternatives", "url": "/alternatives/"})

alt_long = {
    "ilovepdf-alternative": ("iLovePDF", "PDF",
        "iLovePDF is a popular cloud PDF suite: you upload a PDF, work on it on their servers, and download the result. Garage Miii does the same common jobs — merge, split, compress, rotate, unlock, redact, convert to images, images to PDF — with the PDF never leaving your browser.",
        [("Merge PDF", "/tools/pdf-merge/"), ("Split PDF", "/tools/pdf-split/"), ("Compress PDF", "/tools/pdf-compress/"),
         ("Unlock PDF", "/tools/pdf-unlock/"), ("PDF to images", "/tools/pdf-to-images/"), ("Images to PDF", "/tools/images-to-pdf/"),
         ("Redact PDF", "/tools/pdf-redact/"), ("PDF Editor", "/tools/pdf-editor/")]),
    "smallpdf-alternative": ("Smallpdf", "PDF",
        "Smallpdf limits free users to a couple of tasks a day and pushes an upgrade. Garage Miii's PDF tools have no daily cap, no file-count limit and no paywall: merge, split, compress, rotate, redact, sign and convert as often as you need.",
        [("Merge PDF", "/tools/pdf-merge/"), ("Split PDF", "/tools/pdf-split/"), ("Compress PDF", "/tools/pdf-compress/"),
         ("PDF Editor", "/tools/pdf-editor/"), ("Unlock PDF", "/tools/pdf-unlock/"), ("PDF to images", "/tools/pdf-to-images/")]),
    "tinypng-alternative": ("TinyPNG", "Image",
        "TinyPNG and Squoosh-style compressors make great images small — but TinyPNG is a cloud service with a monthly cap. Garage Miii's image compressor and converter run on local Canvas in your browser, with a live quality preview and batch support, and add no watermark.",
        [("Image Compressor", "/tools/image-compress/"), ("Image Converter", "/tools/image-convert/"),
         ("Batch Images", "/tools/batch-images/"), ("Image Resizer", "/tools/image-resize/"),
         ("Photo Editor", "/tools/photo-editor/"), ("Screenshot Studio", "/tools/screenshot-studio/")]),
    "cyberchef-alternative": ("CyberChef", "Developer",
        "CyberChef is a powerful encoding and encryption workbench. Garage Miii keeps the local-first model and offers the same everyday recipes: Base64, URL and HTML encoding, hashing, AES encryption, JWT decoding, regex testing and JSON/YAML formatting — all in one place and 100% on-device.",
        [("Base64 Encoder", "/tools/base64/"), ("Regex Tester", "/tools/regex-tester/"),
         ("JWT Decoder", "/tools/jwt-decoder/"), ("JSON Formatter", "/tools/json-formatter/"),
         ("URL Cleaner", "/tools/url-cleaner/"), ("Diff Checker", "/tools/diff-checker/")]),
    "ezgif-alternative": ("Ezgif", "Media",
        "Ezgif is great for GIFs, but it is an ad-supported upload site. Garage Miii's media tools trim video and audio, inspect media, build GIFs from frames and turn video into GIFs or thumbnails — all locally, without ads and without uploading.",
        [("Video to GIF", "/tools/video-to-gif/"), ("Video Frames", "/tools/video-frames/"),
         ("Video Thumbnails", "/tools/video-thumbnails/"), ("Video Trim", "/tools/video-trim/"),
         ("Audio Trimmer", "/tools/audio-trimmer/"), ("Audio Waveform", "/tools/audio-waveform/")]),
}

for slug, (brandname, kind, para, links) in alt_long.items():
    cinfo = {x[0]: x for x in CATS}
    cat_slug, cat_label = next((c, lab) for s, _, _, c, lab in ALT_PAGES if s == slug)
    tool_links = "".join(f'<a class="jk-tool-card" href="{h}"><h3>{esc(n)}</h3><p>Free · runs locally · zero uploads</p></a>' for n, h in links)
    body = (
        '<main class="jk-content" id="main">'
        + crumb([("Home", "/"), ("Alternatives", "/alternatives/"), (f"{brandname} alternative", None)])
        + '<div class="jk-tool-head"><div class="jk-tool-head-copy">'
        + f'<h1>Free Local {esc(brandname)} Alternative</h1>'
        + f'<p class="jk-tool-lead">Same job, no upload. Open it in your browser, work locally, save straight back to your device.</p>'
        + '</div><div class="jk-row jk-tool-head-actions">'
        + f'<a class="jk-btn jk-btn--primary jk-btn--sm" href="/{cat_slug}/">Browse {esc(cat_label.lower())} →</a>'
        + '<a class="jk-btn jk-btn--ghost jk-btn--sm" href="/all-tools/">All 563 tools</a>'
        + "</div></div>"
        + prose([
            ("h2", f"Garage Miii compared with {brandname}"),
            ("p", para),
            ("h2", "How it works"),
            ("ul", [
                "Open the tool — there is nothing to install or sign up for.",
                "Pick or drop your file. It is read into your browser's memory, not uploaded.",
                "Adjust the settings, export, and the result is saved directly from your device.",
            ]),
        ])
        + '<section class="jk-seo-block"><h2>' + esc(brandname) + ' jobs you can do locally</h2><div class="jk-tool-grid">' + tool_links + "</div></section>"
        + '<section class="jk-seo-block"><h2>Why local beats upload</h2>'
        + '<p>No upload means no waiting for a transfer, no server-side copy of your file, no daily task cap and no watermark. '
        + 'See the <a href="/compare/garage-miii-vs-cloud-tools/">full comparison with cloud tools</a>, or browse '
        + f'<a href="/{cat_slug}/">all {esc(cat_label.lower())}</a>.</p></section>'
        + "</main>"
    )
    page(f"/alternatives/{slug}/", f"Free Local {brandname} Alternative",
         f"Garage Miii is a free, private {brandname} alternative: {kind.lower()} tools that run in your browser with zero uploads, no daily caps and no watermarks.",
         body, ld={"@context": "https://schema.org", "@type": "WebPage", "name": f"Free Local {brandname} Alternative", "url": f"/alternatives/{slug}/"})

# ---------- 8. compare ----------
cmp_rows = [
    ("File upload", "0 bytes uploaded — local browser memory", "Uploaded to a remote server, processed there, downloaded back"),
    ("Accounts", "No sign-up, no login", "Often required for larger files or history"),
    ("Limits & paywalls", "No daily caps, no file-count limit", "Free tiers with daily caps, file-size caps and paywalls"),
    ("Watermarks", "Never", "Common on free tiers"),
    ("Speed", "Instant — limited only by your device", "Depends on upload and download bandwidth"),
    ("Offline use", "Works after first visit from cache", "Requires a network connection"),
    ("Privacy", "Files never leave the device", "Your file is stored on someone else's server"),
]
cmp_rows_html = "".join(f"<tr><td><strong>{esc(a)}</strong></td><td>{esc(b)}</td><td>{esc(c)}</td></tr>" for a, b, c in cmp_rows)
cmp_body = (
    '<main class="jk-content" id="main">'
    + crumb([("Home", "/"), ("Compare", None), ("Garage Miii vs cloud tools", None)])
    + '<div class="jk-tool-head"><div class="jk-tool-head-copy"><h1>Garage Miii vs Cloud Tools</h1>'
    + '<p class="jk-tool-lead">The difference between a tool that uploads your file and one that runs on your own device.</p></div></div>'
    + '<section class="jk-seo-block"><h2>Side by side</h2><div class="jk-table-wrap"><table class="jk-table">'
    + "<thead><tr><th>What matters</th><th>Garage Miii (local)</th><th>Typical cloud tool</th></tr></thead><tbody>"
    + cmp_rows_html + "</tbody></table></div></section>"
    + prose([
        ("h2", "What stays the same"),
        ("p", "The job doesn't change: merge a PDF, compress an image, convert a dataset, inspect a file. What changes is where it happens — in your browser tab instead of on a server."),
        ("h2", "Try it before you trust it"),
        ("p", "Open any tool, then check your browser's Network tab: no upload request appears while it runs. That is the whole point of the local architecture."),
        ("h2", "Popular alternatives"),
        ("html", '<div class="jk-tool-grid">' + "".join(
            f'<a class="jk-tool-card" href="/alternatives/{s}/"><h3>{esc(t)}</h3><p>{esc(b)}</p></a>' for s, t, b, _, _ in ALT_PAGES) + "</div>"),
        ("h2", "Start exploring"),
        ("html", cat_pills(None)),
    ])
    + "</main>"
)
page("/compare/garage-miii-vs-cloud-tools/", "Garage Miii vs Cloud Tools",
     "Side-by-side comparison: Garage Miii runs 563 tools locally in your browser with zero uploads, versus cloud tools that upload your files.",
     cmp_body, ld={"@context": "https://schema.org", "@type": "WebPage", "name": "Garage Miii vs Cloud Tools", "url": "/compare/garage-miii-vs-cloud-tools/"})

# ---------- 9. guides ----------
guides = [
    ("private-browser-tools", "Private browser tools: how to get desktop-grade results with zero uploads",
     "Private browser tools run the work inside your tab instead of a server: images on Canvas, PDFs with PDF.js and PDF-lib, data with plain JavaScript. Nothing is uploaded. This guide explains how to pick, verify and use them, and how to confirm locally that no file leaves your device."),
    ("online-file-converter-privacy-no-upload-check", "How to verify a converter processes your file locally in DevTools",
     "Open your browser's developer tools, pick the Network tab, and run a conversion. A local tool shows zero upload requests — only static files load once. If you see a POST with your file attached, it was uploaded."),
]
guides_body = (
    '<main class="jk-content" id="main">'
    + crumb([("Home", "/"), ("Guides", None)])
    + '<div class="jk-tool-head"><div class="jk-tool-head-copy"><h1>Technical Privacy &amp; SEO Guides</h1>'
    + '<p class="jk-tool-lead">Practical reading on private, browser-local tools and how to check that a website keeps its promises.</p></div></div>'
    + '<div class="jk-tool-grid">' + "".join(
        f'<a class="jk-tool-card" href="/guides/{s}/"><h3>{esc(t)}</h3><p>{esc(d.split(".")[0])}.</p></a>' for s, t, d in guides)
    + "</div>"
    + prose([("h2", "Browse tools"), ("html", cat_pills(None))])
    + "</main>"
)
page("/guides/", "Guides", "Technical guides on private browser tools, local file processing and checking that no file is uploaded.",
     guides_body, ld={"@context": "https://schema.org", "@type": "CollectionPage", "name": "Guides", "url": "/guides/"})

for slug, title, bodytext in guides:
    paras = [x.strip() for x in bodytext.split("\n") if x.strip()]
    g = (
        '<main class="jk-content" id="main">'
        + crumb([("Home", "/"), ("Guides", "/guides/"), (title, None)])
        + '<div class="jk-tool-head"><div class="jk-tool-head-copy"><h1>' + esc(title) + "</h1>"
        + '<p class="jk-tool-lead">A short, practical read. No sign-up, no gimmicks.</p></div></div>'
        + prose([("p", p) for p in paras] + [
            ("h2", "The short version"),
            ("ul", [
                "A local tool does its work in your browser tab — nothing is uploaded.",
                "A cloud tool uploads your file to a server, processes it there and gives you a download.",
                "In DevTools → Network, a local tool shows no upload request while your file is processed.",
            ]),
            ("h2", "Try a local tool"),
            ("html", cat_pills(None)),
            ("p", 'More reading: <a href="/guides/">all guides</a> · <a href="/compare/garage-miii-vs-cloud-tools/">Garage Miii vs cloud tools</a>'),
        ])
        + "</main>"
    )
    page(f"/guides/{slug}/", title, bodytext[:180],
         g, ld={"@context": "https://schema.org", "@type": "Article", "headline": title, "url": f"/guides/{slug}/"})

# ---------- icon map for dynamic cards (favorites / recent / desktop spotlight) ----------
_imap = {}
for _t in TOOLS:
    _ic = _t.get("icon") or {}
    _imap[_t["id"]] = [_ic.get("base", ""), _ic.get("motif", ""), _t.get("c", "utilities"),
                       _ic.get("anim", "bob"), (sum(ord(ch) for ch in _t["id"]) % 14) * 0.11,
                       _ic.get("svg", "")]
(SITE / "gm-toolicons.js").write_text(
    "/* Generated by remake/build-pages.py from miii_garage/desktop — do not edit. */\n"
    "window.GM_TOOL_ICONS={anims:" + json.dumps(TICONS["anims"], ensure_ascii=False) + ","
    "map:" + json.dumps(_imap, ensure_ascii=False) + "};\n", encoding="utf8")

# ---------- icon stylesheet data (motif art is inline in the pages; anim rules live in pages.css) ----------
# ---------- 4. hand-built WASM studio pages ----------
# site/tools/ is build output (gitignored), so the two hand-authored studio pages
# live in remake/tool-pages/<id>/index.html and are copied in here.
HAND = ROOT / "remake" / "tool-pages"
_hand = 0
for src in sorted(HAND.glob("*/index.html")):
    dst = SITE / "tools" / src.parent.name / "index.html"
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(src.read_text(encoding="utf8"), encoding="utf8")
    _hand += 1
print("studio pages copied:", _hand)

# /tools/ itself has no index: send visitors to the All Tools hub (relative, so it
# works under any sub-path on both GitHub Pages and Vercel).
(SITE / "tools").mkdir(parents=True, exist_ok=True)
(SITE / "tools" / "index.html").write_text(
    "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">"
    "<title>All tools — Garage Miii</title>"
    "<link rel=\"canonical\" href=\"../all-tools/\">"
    "<meta http-equiv=\"refresh\" content=\"0; url=../all-tools/\">"
    "<script>location.replace(\"../all-tools/\");</script></head>"
    "<body><p>All tools live at <a href=\"../all-tools/\">All Tools</a>.</p></body></html>",
    encoding="utf8",
)

print("pages built:", sum(1 for _ in SITE.rglob("index.html")))
