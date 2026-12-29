#!/usr/bin/env python3
"""Write the per-tool icon art into miii_garage/desktop/<cat>/<id>.json.

The art itself is authored twice, on purpose:

  remake/icon-kit.py    the drawing kit — 22 base canvases, 267 parts, 34 accent
                        marks. Everything is 48x48, stroke-only, currentColor.
  remake/icon-table.py  one hand-picked line per tool: base + 1–3 parts + accent
                        + animation family. 565 tools, 565 distinct combos, so no
                        two tools ever render the same picture.

This script merges BASE + PARTS + ACCENT into the "icon.svg" field of each tool's
JSON file (keeping base/motif/anim for the older consumers) and writes
remake/tool-icons.json for anything that still wants the whole set at once.

Run it after editing icon-kit.py / icon-table.py, then:
    python3 remake/build-tools-data.py     # refresh search-index + explorer data
    python3 remake/build-pages.py          # rebuild the 597 pages
"""
import importlib.util, json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
GARAGE = ROOT / "miii_garage" / "desktop"


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


kit = load("icon_kit", ROOT / "remake" / "icon-kit.py")
table = load("icon_table", ROOT / "remake" / "icon-table.py")

missing, unknown, written = [], [], 0
for folder in sorted(GARAGE.iterdir()):
    if not folder.is_dir():
        continue
    for f in sorted(folder.glob("*.json")):
        tool = json.loads(f.read_text(encoding="utf8"))
        tid = tool["id"]
        spec = table.TABLE.get(tid)
        if not spec:
            missing.append(tid)
            continue
        base, parts, accent, anim = spec[:4]
        bad = [p for p in parts if p not in kit.PARTS]
        if base not in kit.BASES or bad or accent not in kit.ACCENTS or anim not in kit.ANIMS:
            unknown.append((tid, base, bad, accent, anim))
            continue
        art = kit.icon_svg(base, parts, accent)
        icon = tool.get("icon") or {}
        if icon.get("svg") != art or icon.get("anim") != anim:
            icon.update({"svg": art, "base": base, "motif": parts[0], "accent": accent, "anim": anim})
            tool["icon"] = icon
            f.write_text(json.dumps(tool, indent=2, ensure_ascii=False) + "\n", encoding="utf8")
            written += 1

# a flat export for consumers that prefer one file (pages read the JSON files directly)
out = {
    "bases": kit.BASES,
    "parts": kit.PARTS,
    "accents": kit.ACCENTS,
    "anims": list(kit.ANIMS),
    "palette": table.PALETTE,
    "tools": {},
}
for tid, spec in table.TABLE.items():
    base, parts, accent, anim = spec[:4]
    out["tools"][tid] = {
        "base": base,
        "parts": list(parts),
        "accent": accent,
        "anim": anim,
        "svg": kit.icon_svg(base, parts, accent),
    }
(ROOT / "remake" / "tool-icons.json").write_text(
    json.dumps(out, indent=1, ensure_ascii=False), encoding="utf8"
)

print(f"tool art: {len(table.TABLE)} tools authored, {written} JSON files updated")
print(f"  kit   : {len(kit.BASES)} bases, {len(kit.PARTS)} parts, {len(kit.ACCENTS)} accents")
if missing:
    print("  MISSING AUTHORING:", ", ".join(missing))
if unknown:
    print("  BAD REFERENCES:", unknown[:5])
if missing or unknown:
    sys.exit(1)
