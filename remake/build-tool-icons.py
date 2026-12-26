#!/usr/bin/env python3
"""Authoring script for remake/tool-icons.json — the per-tool animated icon set.

Every tool gets an icon that shows what the tool does: a base shape for its
category (page, picture frame, table, brackets, palette, shield, folder, chip…)
plus a motif that depicts the action (bookmark ribbon, split halves, merge
arrows, padlock, water droplet, pen stroke, magnifier, clock, key, QR squares…).
The motif also carries a small animation, so the icon moves the way the tool
works. Run this once after editing, then remake/build-pages.py consumes the JSON.
"""
import json, pathlib

# ---------------------------------------------------------------- base shapes
# 48x48 viewBox, drawn with stroke: currentColor, fill: none, stroke-width 2.
BASES = {
    # folded page (pdf / text / business documents)
    "page": '<path d="M15 7h12l7 7v27H15z"/><path d="M27 7v7h7"/>',
    # picture frame with a sun
    "img": '<rect x="7" y="11" width="34" height="26" rx="5"/><circle cx="15.5" cy="18.5" r="2.4"/>',
    # data table
    "table": '<rect x="8" y="10" width="32" height="28" rx="4"/><path d="M8 19h32M8 28h32M21 10v28"/>',
    # code brackets
    "code": '<path d="M15 15l-8 9.5 8 9.5M33 15l8 9.5-8 9.5"/>',
    # painter palette
    "palette": '<path d="M24 7c9 0 15 6 15 13 0 4-3 5-6 5h-3a3 3 0 000 6c1 3-1 5-5 5-8 0-14-6-14-13C11 13 16 7 24 7z"/>',
    # media frame
    "media": '<rect x="6" y="10" width="36" height="28" rx="6"/>',
    # utilities dial
    "dial": '<rect x="7" y="7" width="34" height="34" rx="10"/>',
    # shield
    "shield": '<path d="M24 6l15 5v11c0 9-7 16-15 21-8-5-15-12-15-21V11z"/>',
    # chat bubble
    "bubble": '<path d="M10 9h28a4 4 0 014 4v15a4 4 0 01-4 4H25l-9 8v-8h-6a4 4 0 01-4-4V13a4 4 0 014-4z"/>',
    # folder
    "folder": '<path d="M7 13h11l4 5h19a2 2 0 012 2v17a2 2 0 01-2 2H9a2 2 0 01-2-2z"/>',
    # wasm chip
    "chip": '<rect x="12" y="12" width="24" height="24" rx="5"/><path d="M18 6v6M30 6v6M18 36v6M30 36v6M6 18h6M6 30h6M36 18h6M36 30h6"/>',
    # document with a receipt edge
    "receipt": '<path d="M15 6h18v34l-3-3-3 3-3-3-3 3-3-3-3 3z"/>',
}

# ---------------------------------------------------------------- motifs
# art: markup placed over the base, around (24, 24.5).
# anim: keyframe family applied to the <g class="gm-mot" data-a="…"> group.
MOTIFS = {
    "bookmark":  ("<path d=\"M21 16h6v15l-3-3-3 3z\"/>", "drop"),
    "split":     ("<path d=\"M18 25h-4M20 21l-4 4 4 4M30 25h4M28 21l4 4-4 4\"/><path d=\"M24 15v20\" stroke-dasharray=\"2 3\"/>", "out"),
    "merge":     ("<path d=\"M16 21l-3 4 3 4M32 21l3 4-3 4M20 25h8\"/>", "in"),
    "compress":  ("<path d=\"M24 15v6M24 34v-6M21 18l3-3 3 3M21 30l3 3 3-3\"/>", "squeeze"),
    "rotate":    ("<path d=\"M31 25a7 7 0 10-7 7\"/><path d=\"M31 19v6h-6\"/>", "spin"),
    "crop":      ("<path d=\"M19 16v18h18M15 20h18v18\"/>", "crop"),
    "resize":    ("<path d=\"M17 32l14-14M31 18h-6M31 18v6\"/><rect x=\"16\" y=\"16\" width=\"9\" height=\"9\" rx=\"2\"/>", "out"),
    "lock":      ("<rect x=\"18\" y=\"24\" width=\"12\" height=\"10\" rx=\"2.5\"/><path d=\"M21 24v-3a3 3 0 016 0v3\"/>", "turn"),
    "unlock":    ("<rect x=\"18\" y=\"24\" width=\"12\" height=\"10\" rx=\"2.5\"/><path d=\"M21 24v-3a3 3 0 016-1\"/>", "turn"),
    "watermark": ("<path d=\"M24 16c4 5 6 8 6 10.5a6 6 0 01-12 0C18 24 20 21 24 16z\"/>", "drop"),
    "pen":       ("<path d=\"M17 33l2.5-7 9.5-9.5 4 4-9.5 9.5z\"/><path d=\"M28 17.5l4 4\"/>", "wiggle"),
    "hash":      ("<path d=\"M21 17l-2 15M29 17l-2 15M17 21h15M16 28h15\"/>", "pulse"),
    "text":      ("<path d=\"M17 19h14M24 19v14\"/>", "pulse"),
    "image":     ("<rect x=\"16\" y=\"18\" width=\"16\" height=\"14\" rx=\"3\"/><circle cx=\"20.6\" cy=\"22.6\" r=\"1.8\"/><path d=\"M18 31l5-5 4 4 3-3 4 4\"/>", "pulse"),
    "swap":      ("<path d=\"M16 22h15l-4-4M32 28H17l4 4\"/>", "swap"),
    "out":       ("<path d=\"M17 25h12M29 25l-4-4M29 25l-4 4\"/>", "out"),
    "scissors":  ("<circle cx=\"19\" cy=\"20.5\" r=\"2.6\"/><circle cx=\"19\" cy=\"30.5\" r=\"2.6\"/><path d=\"M21.2 22.2l10.3 8M21.2 28.8l10.3-8\"/>", "snip"),
    "plus":      ("<path d=\"M24 17v16M16 25h16\"/>", "pulse"),
    "check":     ("<path d=\"M17 26l5 5 9-11\"/>", "draw"),
    "cross":     ("<path d=\"M18 19l12 12M30 19L18 31\"/>", "shake"),
    "eye":       ("<path d=\"M13 25s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z\"/><circle cx=\"24\" cy=\"25\" r=\"3\"/>", "blink"),
    "search":    ("<circle cx=\"22\" cy=\"23\" r=\"6\"/><path d=\"M26.5 27.5L32 33\"/>", "peek"),
    "clock":     ("<circle cx=\"24\" cy=\"25\" r=\"9\"/><path class=\"gm-hand\" d=\"M24 19v6l5 3\"/>", "tick"),
    "calendar":  ("<rect x=\"16\" y=\"18\" width=\"16\" height=\"15\" rx=\"2.5\"/><path d=\"M16 23h16M21 15v5M27 15v5\"/>", "drop"),
    "key":       ("<circle cx=\"18.5\" cy=\"25\" r=\"3.5\"/><path d=\"M22 25h11M30 25v4M27 25v3\"/>", "turn"),
    "shieldcheck": ("<path d=\"M24 16l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10v-6z\"/><path d=\"M21 25l2.5 2.5 4.5-5\"/>", "pulse"),
    "asterisk":  ("<path d=\"M24 16v18M17 20l14 10M31 20L17 30\"/>", "spin"),
    "qr":        ("<rect x=\"16\" y=\"17\" width=\"7\" height=\"7\"/><rect x=\"26\" y=\"17\" width=\"7\" height=\"7\"/><rect x=\"16\" y=\"27\" width=\"7\" height=\"7\"/><path d=\"M26 27h3v3h-3zM31 28h2v6h-2zM26 32h3\"/>", "fade"),
    "barcode":   ("<path d=\"M17 17v16M20 17v16M23 17v16M27 17v16M30 17v16M33 17v16\"/>", "bars"),
    "calc":      ("<rect x=\"17\" y=\"15\" width=\"14\" height=\"20\" rx=\"2.5\"/><path d=\"M20 20h8M20 25h1M24 25h1M28 25h1M20 30h1M24 30h1M28 30h1\"/>", "pulse"),
    "percent":   ("<path d=\"M18 32l12-14\"/><circle cx=\"19\" cy=\"20\" r=\"2.5\"/><circle cx=\"29\" cy=\"30\" r=\"2.5\"/>", "pulse"),
    "coin":      ("<circle cx=\"24\" cy=\"25\" r=\"9\"/><path d=\"M24 19v12M21 22h4.5a2 2 0 010 4H22a2 2 0 000 4h5\"/>", "bob"),
    "chart":     ("<path d=\"M17 33v-8M24 33V17M31 33v-12\"/>", "bars"),
    "diff":      ("<path d=\"M18 21h7M23 29h7M25 19l3 3-3 3\"/>", "swap"),
    "sort":      ("<path d=\"M19 17v16M19 33l-3-3M19 33l3-3M29 33V17M29 17l-3 3M29 17l3 3\"/>", "bob"),
    "filter":    ("<path d=\"M17 18h14l-5 7v7l-4-2v-5z\"/>", "squeeze"),
    "list":      ("<path d=\"M17 20h14M17 25h14M17 30h9\"/>", "bars"),
    "mail":      ("<rect x=\"15\" y=\"19\" width=\"18\" height=\"13\" rx=\"2.5\"/><path d=\"M15.5 20.5L24 27l8.5-6.5\"/>", "bob"),
    "link":      ("<path d=\"M21.5 27a4.5 4.5 0 000 6.4l1.6 1.6a4.5 4.5 0 006.4-6.4M26.5 23a4.5 4.5 0 000-6.4L25 15a4.5 4.5 0 00-6.4 6.4\"/>", "pulse"),
    "star":      ("<path d=\"M24 15l3.2 7 7.3.8-5.4 5 1.5 7.2-6.6-3.8-6.6 3.8 1.5-7.2-5.4-5 7.3-.8z\"/>", "twinkle"),
    "dots":      ("<circle cx=\"19\" cy=\"21\" r=\"2.4\"/><circle cx=\"29\" cy=\"21\" r=\"2.4\"/><circle cx=\"24\" cy=\"30\" r=\"2.4\"/>", "fade"),
    "swatch":    ("<rect x=\"16\" y=\"17\" width=\"16\" height=\"16\" rx=\"4\"/><path d=\"M16 25h16M24 17v16\"/>", "pulse"),
    "blur":      ("<circle cx=\"22\" cy=\"23\" r=\"5.5\"/><circle cx=\"27\" cy=\"28\" r=\"5.5\" stroke-dasharray=\"2 3\"/>", "fade"),
    "dropper":   ("<path d=\"M25.5 17.5l5 5-9 9-5-5zM29 14l5 5M17 32l-1.5 3.5L19 34\"/>", "drop"),
    "undo":      ("<path d=\"M18 21h8a5 5 0 010 10h-8M22 17l-4 4 4 4\"/>", "swap"),
    "copy":      ("<rect x=\"16\" y=\"16\" width=\"11\" height=\"13\" rx=\"2.5\"/><path d=\"M21 22h10v9a2.5 2.5 0 01-2.5 2.5h-5A2.5 2.5 0 0121 31z\"/>", "bob"),
    "wave":      ("<path d=\"M16 25v-.1M19.5 19v12M23 15v20M26.5 20v10M30 23v4\"/>", "eq"),
    "play":      ("<path d=\"M20 17l10 8-10 8z\"/>", "pulse"),
    "mic":       ("<rect x=\"20.5\" y=\"15\" width=\"7\" height=\"11\" rx=\"3.5\"/><path d=\"M17 25a7 7 0 0014 0M24 32v4\"/>", "pulse"),
    "camera":    ("<rect x=\"15\" y=\"19\" width=\"13\" height=\"11\" rx=\"2.5\"/><path d=\"M28 25l5-3.5v7z\"/>", "pulse"),
    "sparkle":   ("<path d=\"M21 16l2 4.6 4.6 2-4.6 2L21 29l-2-4.4-4.6-2 4.6-2z\"/><path d=\"M31 25l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z\"/>", "twinkle"),
    "people":    ("<circle cx=\"20\" cy=\"20\" r=\"3\"/><circle cx=\"29\" cy=\"20\" r=\"3\"/><path d=\"M15 31a5 5 0 0110 0M23 31a5 5 0 0110 0\"/>", "pulse"),
    "share":     ("<circle cx=\"18\" cy=\"25\" r=\"2.6\"/><circle cx=\"30\" cy=\"19\" r=\"2.6\"/><circle cx=\"30\" cy=\"31\" r=\"2.6\"/><path d=\"M20.3 23.8l7.4-3.6M20.3 26.2l7.4 3.6\"/>", "net"),
    "tag":       ("<path d=\"M15 19l9-4 9 4v11l-9 4-9-4z\"/><circle cx=\"24\" cy=\"24.5\" r=\"2\"/>", "bob"),
    "book":      ("<path d=\"M15 18h9v15h-9zM24 18h9v15h-9z\"/>", "open"),
    "grid":      ("<rect x=\"16\" y=\"17\" width=\"7\" height=\"7\"/><rect x=\"25\" y=\"17\" width=\"7\" height=\"7\"/><rect x=\"16\" y=\"26\" width=\"7\" height=\"7\"/><rect x=\"25\" y=\"26\" width=\"7\" height=\"7\"/>", "fade"),
    "sliders":   ("<path d=\"M17 20h14M17 25h14M17 30h14\"/><circle cx=\"21\" cy=\"20\" r=\"2\"/><circle cx=\"27\" cy=\"25\" r=\"2\"/><circle cx=\"22\" cy=\"30\" r=\"2\"/>", "peek"),
    "info":      ("<circle cx=\"24\" cy=\"25\" r=\"9\"/><path d=\"M24 24v7M24 20v.1\"/>", "pulse"),
    "ruler":     ("<path d=\"M15 21h18v9H15z\"/><path d=\"M19 21v4M23 21v6M27 21v4\"/>", "out"),
    "globe":     ("<circle cx=\"24\" cy=\"25\" r=\"9\"/><path d=\"M15 25h18M24 16c3 3 3 15 0 18M24 16c-3 3-3 15 0 18\"/>", "spin"),
    "half":      ("<circle cx=\"24\" cy=\"25\" r=\"9\"/><path d=\"M24 16a9 9 0 010 18z\" fill=\"currentColor\" stroke=\"none\"/>", "blink"),
    "layers":    ("<path d=\"M24 16l10 5-10 5-10-5z\"/><path d=\"M14 26l10 5 10-5\"/>", "bob"),
    "device":    ("<rect x=\"17\" y=\"16\" width=\"14\" height=\"17\" rx=\"2.5\"/><path d=\"M21 34h6\"/>", "bob"),
    "zip":       ("<path d=\"M24 16v4M24 22v4M24 28v4\"/><rect x=\"21\" y=\"31\" width=\"6\" height=\"4\" rx=\"1\"/>", "drop"),
    "unzip":     ("<path d=\"M24 16v4M24 22v4\"/><path d=\"M24 28v6M20 31l4 4 4-4\"/>", "out"),
    "button":    ("<rect x=\"15\" y=\"20\" width=\"18\" height=\"10\" rx=\"5\"/>", "pulse"),
    "plain":     ("", "bob"),
}

# ---------------------------------------------------------------- rules
# Per category, checked in order on  name + description + keywords  (lowercased).
# First match wins; the category fallback motif covers whatever is left.
RULES = {
"pdf": [
    (r"booklet", "book"),
    (r"date", "calendar"),
    (r"margin", "crop"),
    (r"compress", "compress"),
    (r"^(text|markdown|word|powerpoint|html|excel|images?) to pdf|pdf to (images?|text|html|jpe?g|png|webp|word)", "swap"),
    (r"merge|front & back", "merge"),
    (r"split|extract odd|extract pages|odd or even", "split"),
    (r"extract pdf images", "image"),
    (r"delete pages|remove pages", "cross"),
    (r"reorder|organi[sz]er", "sort"),
    (r"reverse pages", "undo"),
    (r"duplicate pages", "copy"),
    (r"rotate", "rotate"),
    (r"watermark", "watermark"),
    (r"page number|bates|header & footer|word counter|page counter", "hash"),
    (r"redact", "blur"),
    (r"flatten", "layers"),
    (r"attachment", "out"),
    (r"color space", "swatch"),
    (r"crop", "crop"),
    (r"page size|resize", "resize"),
    (r"screenshot", "device"),
    (r"compare", "diff"),
    (r"metadata|inspector|version|size analyzer|structure", "info"),
    (r"unlock", "unlock"),
    (r"protect|password|permission", "lock"),
    (r"presentation", "play"),
    (r"viewer", "eye"),
    (r"n-up", "grid"),
    (r"sign|annotat|editor|studio", "pen"),
],
"images": [
    (r"remove .*background|green screen|signature extractor", "sparkle"),
    (r"favicon|app icon|\bico\b|letter / emoji", "star"),
    (r"sprite sheet|contact sheet|screenshot studio|mockup", "device"),
    (r"stitch|combiner|combine", "merge"),
    (r"splitter", "split"),
    (r"compress|optimizer", "compress"),
    (r"resiz|dimension|resolution", "resize"),
    (r"crop|border|frame|rounded|circle", "crop"),
    (r"rotat|flip", "rotate"),
    (r"metadata", "info"),
    (r"compare", "diff"),
    (r"watermark", "watermark"),
    (r"filter|effects|grayscale|sepia|invert|posterize|threshold|emboss|edge|pencil|halftone|vignette|grain|blur|sharpen|gamma|solarize|pixelate|duotone|hue|colorize", "swatch"),
    (r"gif", "play"),
    (r"meme|caption|add text|ascii", "text"),
    (r"base64|(jpg|jpeg|png|webp|avif|bmp|gif|tiff|svg|ico|pdf) to |to (jpg|jpeg|png|webp|avif|bmp|gif|ico|base64)", "swap"),
    (r"color extractor|palette|blindness", "dots"),
    (r"viewer", "eye"),
    (r"redact", "swatch"),
    (r"batch", "copy"),
    (r"placeholder", "image"),
],
"data": [
    (r"chart", "chart"),
    (r"cleaner|clean", "filter"),
    (r"valid", "check"),
    (r"format", "list"),
    (r"sort|filter", "filter"),
    (r"diff", "diff"),
    (r"viewer", "eye"),
    (r"schema", "grid"),
    (r"statistic|deviation|percentile|analyzer|missing", "chart"),
    (r"duplicate", "copy"),
    (r"split", "split"),
    (r"merge", "merge"),
    (r" to |delimiter|tsv", "swap"),
],
"developer": [
    (r"regex", "asterisk"),
    (r"diff", "diff"),
    (r"jwt|token|secret|\bkey\b|keys", "key"),
    (r"base64|base32|hex|url encoder|url decoder|html encoder|html decoder|rot13|morse|binary|octal|unicode|escape|unescape|code points|ascii codes", "swap"),
    (r"valid", "check"),
    (r"sort keys|flatten|unflatten", "sort"),
    (r"hash", "hash"),
    (r"uuid|nano id|mock|random", "dots"),
    (r"robots|crawler", "globe"),
    (r"cron", "calendar"),
    (r"timestamp|time zone|week", "clock"),
    (r"playground", "play"),
    (r"git|semver|commit|branch|chmod", "tag"),
    (r"sql|yaml|xml|json|csv|toml|html|css|graphql", "list"),
    (r"http|curl|fetch|axios|httpie|user-agent|subnet|cidr|ip\b|ipv|url parser|url cleaner|utm|query string|har", "globe"),
    (r"mime|status|reference|ascii table|browser info|keyboard|character inspector", "info"),
],
"utilities": [
    (r"\bqr\b|vcard", "qr"),
    (r"barcode|ean|upc", "barcode"),
    (r"random|dice|picker|name generator|color", "dots"),
    (r"percent|discount|tip\b|tax|vat|gst|interest|loan|emi|mortgage|inflation|savings|72|unit price|split bill|markup|margin|break-even|bmi|calorie|fuel|electricity|bandwidth", "percent"),
    (r"age|time|date|week|countdown|duration|working days|add / subtract|world clock|stopwatch|pomodoro|timer", "clock"),
    (r"calculator|calc|prime|gcd|lcm|factorial|exponent|logarithm|modulo|quadratic|fraction|proportion|average", "calc"),
    (r"aspect|dpi|resolution|converter|unit|length|weight|temperature|speed|area|volume|bytes|base|roman|words", "swap"),
],
"text": [
    (r"diff", "diff"),
    (r"cleaner|whitespace|strip|trim|extra spaces|smart quotes|empty lines", "filter"),
    (r"duplicate|repeated", "copy"),
    (r"sort|reverse lines|shuffle", "sort"),
    (r"extract|link extractor|find & replace", "search"),
    (r"counter|numbers|analyzer|reading time|line numbers", "hash"),
    (r"case|camel|pascal|snake|kebab|constant|dot\.case|path/case|lowercase|uppercase|title case|sentence case|slug", "text"),
    (r"lorem", "dots"),
    (r"upside down", "rotate"),
    (r"fancy|bold|italic|cursive|strikethrough|small caps|bubble|prompt cleaner|plain text", "text"),
    (r"to html|html to markdown|toc|table generator", "grid"),
    (r"preview", "eye"),
    (r"markdown", "pen"),
],
"design": [
    (r"color picker|dropper", "dropper"),
    (r"contrast|wcag|blindness", "half"),
    (r"svg|react|jsx", "pen"),
    (r"button", "button"),
    (r"border radius|rounded", "crop"),
    (r"grid", "grid"),
    (r"gradient|mesh|pattern|noise|blob|background|shadow|glass|neu|brutal", "swatch"),
    (r"font|type scale|spacing|clamp|viewport|8px|golden|rem\b|em\b", "ruler"),
    (r"palette|tailwind|color", "dots"),
],
"media": [
    (r"waveform|spectrogram|tone|noise|frequency|dtmf|metronome", "wave"),
    (r"compress", "compress"),
    (r"resize", "resize"),
    (r"inspect|metadata|info", "info"),
    (r"trim|cut", "scissors"),
    (r"crop", "crop"),
    (r"rotate|flip", "rotate"),
    (r"record|voice|mic", "mic"),
    (r"webcam photo|frame|thumbnail", "camera"),
    (r"extract|remove audio|joiner|converter|to wav", "swap"),
    (r"gif", "play"),
    (r"volume|fade|normalize|silence|stereo|speed|tempo|pitch|reverse", "wave"),
    (r"speech|reader", "play"),
],
"business": [
    (r"margin|markup|break-even|conversion|ctr|cpm|cpc", "percent"),
    (r"revenue|roi|roas|profit", "chart"),
    (r"salary|commission|freelance|timesheet", "coin"),
    (r"invoice|receipt|quote|bill|slip|order|proforma|credit note|expense", "coin"),
],
"social": [
    (r"character counter|line break|caption|hashtag|thread splitter", "hash"),
    (r"meta tag|serp|preview", "eye"),
    (r"resiz|resize", "resize"),
    (r"image|post|story|header|banner|thumbnail|profile", "image"),
],
"security": [
    (r"key|ssh|rsa|pair", "key"),
    (r"password|passphrase|\bpin\b|secret", "asterisk"),
    (r"random|hex|base64", "dots"),
    (r"exif", "info"),
    (r"redactor", "blur"),
    (r"token|inspector", "search"),
    (r"hash|checksum", "hash"),
    (r"encrypt|decrypt", "lock"),
    (r"2fa|totp", "clock"),
],
"files": [
    (r"zip extractor|archive", "unzip"),
    (r"zip creator|zip", "zip"),
    (r"inspector|detector|analyzer|overview|hex", "info"),
    (r"rename", "text"),
    (r"duplicate", "copy"),
    (r"compare", "diff"),
    (r"batch", "copy"),
],
"wasm": [
    (r"image|pdf", "swap"),
],
}

# ---------------------------------------------------------------- category defaults
CAT_BASE = {
    "images": "img", "pdf": "page", "data": "table", "developer": "code",
    "text": "page", "design": "palette", "files": "folder", "utilities": "dial",
    "business": "receipt", "social": "bubble", "security": "shield",
    "media": "media", "wasm": "chip",
}
CAT_FALLBACK = {
    "images": "plain", "pdf": "list", "data": "chart", "developer": "asterisk",
    "text": "text", "design": "dots", "files": "info", "utilities": "calc",
    "business": "coin", "social": "people", "security": "lock",
    "media": "play", "wasm": "swap",
}

# explicit fixes where a rule reads the wrong cue
OVERRIDES = {
    "PDF Studio": "sliders", "CSV Studio": "sliders", "JSON Studio": "sliders",
    "Markdown Editor": "pen", "Markdown Formatter": "list",
    "Image Metadata": "info", "Duotone Effect": "swatch",
    "AI Token Counter & Cost Estimator": "sparkle",
    "AI Prompt Cleaner & Formatter": "sparkle",
    "Robots.txt & AI Crawler Generator": "globe",
    "Secret Key Generator": "key",
    "Random Hex Generator": "dots", "Random Base64 / Key Generator": "dots",
    "Random String Generator": "dots",
    "Audio Spectrogram": "wave",
    "Compress Video": "compress", "Resize Video": "resize",
    "Social Image Resizer": "resize",
    "JSON Sort Keys": "sort", "XML Validator": "check",
    "Age Calculator": "calendar",
    "WebP & AVIF Bandwidth Calculator": "compress",
    "Number to Words": "text", "Amount in Words (Cheque Writer)": "text",
    "Add Date to PDF": "calendar", "Add Margins to PDF": "crop",
}

out = pathlib.Path(__file__).resolve().parent / "tool-icons.json"
out.write_text(json.dumps({
    "bases": BASES,
    "motifs": {k: {"art": v[0], "anim": v[1]} for k, v in MOTIFS.items()},
    "rules": {k: [[r, m] for r, m in v] for k, v in RULES.items()},
    "catBase": CAT_BASE,
    "catFallback": CAT_FALLBACK,
    "overrides": OVERRIDES,
}, indent=1, ensure_ascii=False))
print("wrote", out, "bases:", len(BASES), "motifs:", len(MOTIFS), "rules:", len(RULES))
