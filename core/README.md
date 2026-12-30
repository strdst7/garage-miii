# Garage Miii OS core

**One WebAssembly module for the whole site.** `gm-core.wasm` owns the virtual
file system and runs the tools, so a file a user saves once can be processed by
any tool without copying it between containers — that is the whole reason this
is a single core and not 565 separate modules.

```
core/                 Rust crate (no_std, no wasm-bindgen, 70,302 B .wasm)
├─ src/lib.rs         VFS + tool implementations + the C ABI
├─ Cargo.toml
site/wasm/gm-core.wasm        the built module (generated, committed)
site/wasm/gm-core-host.js     glue (window.GM_CORE): memory growth, run(), vfs
```

## Build

```bash
cd core
cargo build --release            # needs the wasm32-unknown-unknown target
cp target/wasm32-unknown-unknown/release/gm_core.wasm ../site/wasm/gm-core.wasm
node test-tools.mjs              # 49 tool assertions (38 + 11), all green
node test-core.mjs               # VFS round-trip
```

First-time toolchain (no root needed):

```bash
curl https://sh.rustup.rs -sSf | sh -s -- -y --profile minimal --no-modify-path
. "$HOME/.cargo/env" && rustup target add wasm32-unknown-unknown
```

## The ABI

No generated bindings: the host writes input at `gm_in_ptr()`, calls
`gm_run(id, len)` and reads `[status:u8][len:u32 LE][payload]` at `gm_out_ptr()`.

| export | what it does |
|---|---|
| `gm_run(id, len)` | run a tool over the input buffer |
| `gm_ping()` | cheap health check (wasm → js call round trip) |
| `gm_in_ptr()`, `gm_in_cap()` | input buffer (1 MiB) |
| `gm_out_ptr()`, `gm_out_cap()` | output buffer (1 MiB) |
| `gm_mem_needed()` | bytes to grow memory to before the first call |
| `gm_vfs_save(name, data, kind)` | copy a block into the core, returns its index |
| `gm_vfs_list` / `gm_vfs_stat` / `gm_vfs_read` / `gm_vfs_remove` / `gm_vfs_clear` | the file system |
| `gm_version()`, `gm_tool_count()` | self-description |

Memory growth belongs to the host (`no_std`, no allocator imports), which keeps
the module portable to any browser and to Node.

## Tools in the core today (70 ids, 59 of the 565 cards)

Text and format work that has no DOM dependency: case converters, line tools
(sort / dedupe / trim / shuffle / reverse), slugs and identifier cases, base64,
hex, binary and octal encoders, ROT13 and Morse, HTML strip / escape, JSON
minify / pretty / sort keys / validator, CSV ↔ JSON, CSV ↔ TSV, URL encode /
decode, find & replace, line diff, UUID and password generation, Unicode
escapes, word / character / line counts.

Numbers and security (phase 2 + 3): average, median, standard deviation, sum,
percent, GCD/LCM, prime check with factorisation, factorial, any-base
conversion, Roman numerals, number-to-words, FNV-1a and byte-sum hashes,
**SHA-256** (verified against Node for every block boundary) and a **JWT
inspector** that decodes the header/payload and reads `exp`.

Run `GM_CORE.tools` in the browser console to see the live list, and open the
**OS Core** tile on the desktop for a panel that shows the version, tool count,
memory and the files the core is holding.

## Where the rest of the 565 goes

Each remaining tool needs its algorithm ported into this crate (Rust has no
DOM, so anything that renders — image effects, PDF layout, charts — needs a
renderer or must stay JS). The port is ordered by weight:

1. **Numbers and maths** (~60 utilities): pure arithmetic, trivial to port.
2. **Binary formats** (~80): PNG/JPEG/WebP decode-encode, ZIP, PDF object
   model. Large but well-trodden; the crates exist (`png`, `jpeg-decoder`,
   `pdf`), they only need wiring plus size budgeting for the wasm.
3. **Media** (~40): needs a codec (opus/mp4) — heavy; ffmpeg.wasm is the sane
   route here rather than hand-writing codecs.
4. **Rendering** (~120): keep in JS/canvas, because the browser is the renderer.
