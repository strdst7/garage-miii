#!/usr/bin/env python3
"""miii_garage/desktop — one JSON file per tool, one folder per category.

    miii_garage/desktop/pdf/pdf-merge.json     -> Merge PDF
    miii_garage/desktop/pdf/pdf-split.json     -> Split PDF
    miii_garage/desktop/images/image-crop.json -> Image Cropper
    ...

Adding a tool = dropping one file in its folder (then run build-pages.py).
Every file describes a single feature/process/tool:

    {
      "id": "pdf-merge",              # slug, also the page URL /tools/<id>/
      "name": "Merge PDF",
      "desc": "Combine multiple PDFs into one file",
      "cat": "pdf",                   # folder it lives in
      "icon": {"base": "page", "motif": "merge", "anim": "in"},
      "keywords": "merge combine join pdf",
      "rank": 3                       # optional: 1 = featured on the hub
    }

This script:
  * boots the folders from site/search-index.json + remake/tool-icons.json the
    first time (or when a tool in the index has no file yet),
  * rebuilds site/search-index.json (used by the spotlight search) and
    site/gm-explorer.json (used by the desktop explorer windows) from the files.
"""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
GARAGE = ROOT / "miii_garage" / "desktop"

CATS = ["images", "pdf", "data", "developer", "text", "design", "files",
        "utilities", "business", "social", "security", "media", "wasm"]


def icon_for(t, ticons):
    """(base, motif, anim) from remake/tool-icons.json rules."""
    rules = {c: [(re.compile(p, re.I), m) for p, m in v] for c, v in ticons["rules"].items()}
    ov = ticons.get("overrides", {})
    name, desc, cat = t["n"], t["d"], t["c"]
    mot = ov.get(name)
    if not mot:
        for src in (name, name + " " + desc + " " + t.get("k", "")):
            for rx, m in rules.get(cat, []):
                if rx.search(src):
                    mot = m
                    break
            if mot:
                break
    mot = mot or ticons["catFallback"].get(cat, "plain")
    base = ticons["catBase"].get(cat, "page")
    anim = ticons["motifs"].get(mot, {}).get("anim", "bob")
    return base, mot, anim


def boot():
    """Write miii_garage/desktop/<cat>/<id>.json for any indexed tool missing one."""
    ticons = json.load(open(ROOT / "remake" / "tool-icons.json"))
    idx = json.load(open(SITE / "search-index.json"))
    written = 0
    for t in idx:
        cat = t.get("c") or "utilities"
        folder = GARAGE / cat
        f = folder / f'{t["id"]}.json'
        if f.exists():
            continue
        base, mot, anim = icon_for(t, ticons)
        rec = {"id": t["id"], "name": t["n"], "desc": t["d"], "cat": cat,
               "icon": {"base": base, "motif": mot, "anim": anim},
               "keywords": t.get("k", "")}
        if t.get("f"):
            rec["rank"] = t["f"]
        folder.mkdir(parents=True, exist_ok=True)
        f.write_text(json.dumps(rec, indent=2, ensure_ascii=False) + "\n", encoding="utf8")
        written += 1
    return written


def load():
    """Read every tool file → list of dicts (the single source of truth)."""
    out = []
    for folder in sorted(GARAGE.iterdir()):
        if not folder.is_dir():
            continue
        for f in sorted(folder.glob("*.json")):
            t = json.loads(f.read_text(encoding="utf8"))
            t.setdefault("cat", folder.name)
            t.setdefault("icon", {})
            out.append(t)
    return out


def main():
    w = boot()
    tools = load()
    # search index (spotlight + gm-pages.js) keyed on the short fields
    idx = [{"id": t["id"], "n": t["name"], "d": t["desc"], "c": t["cat"],
            "k": t.get("keywords", ""), "a": t.get("apps", ["image"]),
            **({"f": t["rank"]} if t.get("rank") else {})} for t in tools]
    (SITE / "search-index.json").write_text(json.dumps(idx, ensure_ascii=False) + "\n", encoding="utf8")
    # explorer payload: one compact row per tool
    rows = []
    for t in tools:
        ic = t["icon"]
        delay = (sum(ord(ch) for ch in t["id"]) % 14) * 0.11
        rows.append([t["id"], t["name"], t["desc"], t["cat"],
                     ic.get("base", "page"), ic.get("motif", "plain"),
                     ic.get("anim", "bob"), round(delay, 2)])
    (SITE / "gm-explorer.json").write_text(json.dumps(rows, ensure_ascii=False) + "\n", encoding="utf8")
    print(f"garage tools: {len(tools)} files in {GARAGE.relative_to(ROOT)} (booted {w})")


if __name__ == "__main__":
    main()
