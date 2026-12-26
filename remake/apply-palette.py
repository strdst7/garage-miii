#!/usr/bin/env python3
"""Apply remake/palette.json to every place that carries a category colour."""
import json, re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
C = json.loads((R / "remake/palette.json").read_text())["colors"]

def sub_block(path, pattern, repl):
    p = R / path; s = p.read_text(); n = re.sub(pattern, repl, s); p.write_text(n); return s != n

# tool-icon tints (desktop css + generated-pages css)
for f in ("site/toolicons.css", "site/pages.css"):
    for cat, col in C.items():
        sub_block(f, r'(\.gm-ti\[data-c="%s"\]\{--gm-ti:)#[0-9A-Fa-f]{6}' % cat, r'\g<1>' + col)

# desktop TINTS + per-hub app tints
p = R / "site/desktop.js"; s = p.read_text()
s = re.sub(r'const TINTS = \{[^}]*\};', "const TINTS = { " + ", ".join(f'{k}: "{v}"' for k, v in C.items()) + " };", s)
for cat, col in C.items():
    s = re.sub(r'(id: "%s", name: "[^"]*", tag: "[^"]*", icon: "[^"]*", tint: ")#[0-9A-Fa-f]{6}' % cat, r'\g<1>' + col, s)
s = s.replace('id: "wasm-image-studio", name: "Image Converter", tag: "WASM", icon: "image", tint: "#4D6FFF"', f'id: "wasm-image-studio", name: "Image Converter", tag: "WASM", icon: "image", tint: "{C["images"]}"')
s = re.sub(r'(id: "wasm-pdf-studio"[^}]*?tint: ")#[0-9A-Fa-f]{6}', r'\g<1>' + C["pdf"], s)
s = re.sub(r'(id: "my-files"[^}]*?tint: ")#[0-9A-Fa-f]{6}', r'\g<1>' + C["files"], s)
order = json.loads((R / "remake/palette.json").read_text())["order"]
s = re.sub(r'const CAT_ORDER = \[[^\]]*\];', "const CAT_ORDER = [" + ", ".join(f'"{c}"' for c in order) + "];", s)
p.write_text(s)

# build-pages.py CATS table
p = R / "remake/build-pages.py"; s = p.read_text()
for cat, col in C.items():
    s = re.sub(r'(\("%s", "[^"]*", "[^"]*", ")#[0-9A-Fa-f]{6}' % cat, r'\g<1>' + col, s)
p.write_text(s)
print("palette applied:", len(C), "categories")
