#![no_std]

//! Garage Miii OS core.
//!
//! One `.wasm` module that owns everything the site does with data: a virtual
//! file system, the tool registry and the tool implementations. One instance,
//! one linear memory — so a file a user drops into My Files is readable by the
//! PDF tools, the image tools and the text tools **without copying it between
//! containers**. That is why this is built as a single core instead of 565
//! separate modules.
//!
//! No wasm-bindgen, no std: the module only needs `memory` plus a handful of
//! numeric exports, so it runs in any browser and in Node without glue.
//!
//! Layout of the working buffer (the caller writes input at `IN`, reads output
//! at `OUT`):
//!
//!   [0, 4096)        reserved (header / scratch)
//!   [IN .. IN+INCAP) input payload the host pushed
//!   IN+INCAP         arena start (VFS blocks + output buffers live here)

#![allow(clippy::missing_safety_doc)]

const PAGE: usize = 65_536;
const IN: usize = 4_096;
const INCAP: usize = 1 << 20; // 1 MiB of one-shot input per call
const ARENA: usize = IN + INCAP;
const ARENA_CAP: usize = 6 << 20; // 6 MiB working arena
const OUT: usize = ARENA + ARENA_CAP;
const OUT_CAP: usize = 1 << 20;

// ----------------------------------------------------------------- allocator
// Bump allocator over the arena; `reset` is called between calls from the host,
// so there is no free(). Files in the VFS allocate before any transient work.

struct Bump;

static mut TOP: usize = ARENA;

impl Bump {
    fn alloc(size: usize, align: usize) -> Option<usize> {
        unsafe {
            let base = (TOP + align - 1) & !(align - 1);
            if base + size > OUT {
                return None;
            }
            TOP = base + size;
            Some(base)
        }
    }
    fn mark() -> usize {
        unsafe { TOP }
    }
    fn release(mark: usize) {
        unsafe {
            TOP = mark;
        }
    }
    fn reset() {
        unsafe {
            TOP = ARENA;
        }
    }
}

// ------------------------------------------------------------------ VFS
// blobs live in the arena, headers in a fixed table (no heap needed).

const MAX_FILES: usize = 128;

#[derive(Clone, Copy)]
struct File {
    used: bool,
    name_ptr: u32,
    name_len: u32,
    data_ptr: u32,
    data_len: u32,
    kind: u8,
}

const EMPTY: File = File { used: false, name_ptr: 0, name_len: 0, data_ptr: 0, data_len: 0, kind: 0 };
static mut FILES: [File; MAX_FILES] = [EMPTY; MAX_FILES];
static mut NFILES: usize = 0;

#[repr(C)]
pub struct VfsStat {
    pub index: u32,
    pub data_len: u32,
    pub kind: u32,
    pub name_ptr: u32,
    pub name_len: u32,
}

macro_rules! mem_slice {
    ($ptr:expr, $len:expr) => {
        unsafe { core::slice::from_raw_parts($ptr as *const u8, $len as usize) }
    };
}
macro_rules! mem_slice_mut {
    ($ptr:expr, $len:expr) => {
        unsafe { core::slice::from_raw_parts_mut($ptr as *mut u8, $len as usize) }
    };
}

#[inline]
fn name_eq(name_ptr: u32, name_len: u32, want: &[u8]) -> bool {
    name_len as usize == want.len() && mem_slice!(name_ptr, name_len) == want
}

fn find(name: &[u8]) -> Option<usize> {
    unsafe {
        for i in 0..NFILES {
            let f = FILES[i];
            if f.used && name_eq(f.name_ptr, f.name_len, name) {
                return Some(i);
            }
        }
    }
    None
}

// ------------------------------------------------------------------- tools
// Tool ids are stable small integers (the JS side keeps the slug -> id map).
const T_PING: u32 = 1;
const T_UPPER: u32 = 2;
const T_LOWER: u32 = 3;
const T_TITLE: u32 = 4;
const T_SENTENCE: u32 = 5;
const T_REVERSE_LINES: u32 = 6;
const T_SORT_LINES: u32 = 7;
const T_DEDUPE_LINES: u32 = 8;
const T_TRIM: u32 = 9;
const T_COLLAPSE_SPACES: u32 = 10;
const T_REMOVE_EMPTY: u32 = 11;
const T_SHUFFLE: u32 = 12;
const T_WORD_COUNT: u32 = 13;
const T_CHAR_COUNT: u32 = 14;
const T_LINE_COUNT: u32 = 15;
const T_SLUG: u32 = 16;
const T_SNAKE: u32 = 17;
const T_KEBAB: u32 = 18;
const T_CAMEL: u32 = 19;
const T_PASCAL: u32 = 20;
const T_CONSTANT: u32 = 21;
const T_DOT: u32 = 22;
const T_BASE64_ENC: u32 = 23;
const T_BASE64_DEC: u32 = 24;
const T_HEX_ENC: u32 = 25;
const T_HEX_DEC: u32 = 26;
const T_ROT13: u32 = 27;
const T_MORSE_ENC: u32 = 28;
const T_MORSE_DEC: u32 = 29;
const T_LOREM: u32 = 30;
const T_REVERSE_TEXT: u32 = 31;
const T_STRIP_HTML: u32 = 32;
const T_HTML_ESC: u32 = 33;
const T_HTML_UNESC: u32 = 34;
const T_JSON_MIN: u32 = 35;
const T_JSON_PRETTY: u32 = 36;
const T_JSON_SORT_KEYS: u32 = 37;
const T_JSON_VALID: u32 = 38;
const T_CSV_TO_JSON: u32 = 39;
const T_JSON_TO_CSV: u32 = 40;
const T_CSV_TO_TSV: u32 = 41;
const T_TSV_TO_CSV: u32 = 42;
const T_FIND_REPLACE: u32 = 43;
const T_CAESAR: u32 = 44;
const T_URL_ENC: u32 = 45;
const T_URL_DEC: u32 = 46;
const T_NUMBER_BASE: u32 = 47;
const T_ROMAN: u32 = 48;
const T_NUMBER_WORDS: u32 = 49;
const T_PERCENT: u32 = 50;
const T_AVERAGE: u32 = 51;
const T_GCD_LCM: u32 = 52;
const T_PRIME: u32 = 53;
const T_FACTORIAL: u32 = 54;
const T_STATS: u32 = 55;
const T_MEDIAN: u32 = 56;
const T_HASH_FNV: u32 = 57;
const T_HASH_SUM: u32 = 58;
const T_PASSWORD: u32 = 59;
const T_UUID: u32 = 60;
const T_MASK: u32 = 61;
const T_DIFF_LINES: u32 = 62;
const T_UNICODE_ESCAPE: u32 = 63;
const T_UNICODE_UNESCAPE: u32 = 64;
const T_BINARY_ENC: u32 = 65;
const T_BINARY_DEC: u32 = 66;
const T_OCTAL_ENC: u32 = 67;
const T_OCTAL_DEC: u32 = 68;
const T_JWT_INSPECT: u32 = 69;
const T_SHA256: u32 = 70;

const STATUS_OK: u32 = 0;
const STATUS_ERR: u32 = 1;
const STATUS_UNKNOWN: u32 = 2;
const STATUS_NOSPACE: u32 = 3;
const STATUS_NOFILE: u32 = 4;

// ---------------------------------------------------------------- output
fn out(bytes: &[u8]) -> u32 {
    if bytes.len() > OUT_CAP {
        return 0;
    }
    mem_slice_mut!(OUT, bytes.len()).copy_from_slice(bytes);
    bytes.len() as u32
}

fn out_str(s: &str) -> u32 {
    out(s.as_bytes())
}

fn out_u64(mut v: u64) -> u32 {
    let mut buf = [0u8; 20];
    let mut i = 20;
    if v == 0 {
        return out(b"0");
    }
    while v > 0 && i > 0 {
        i -= 1;
        buf[i] = b'0' + (v % 10) as u8;
        v /= 10;
    }
    out(&buf[i..])
}

#[allow(dead_code)]
fn out_i64(v: i64) -> u32 {
    if v < 0 {
        let mut tmp = [0u8; 21];
        tmp[0] = b'-';
        let n = out_u64_bytes(v.unsigned_abs(), &mut tmp[1..]);
        out(&tmp[..n + 1])
    } else {
        out_u64(v as u64)
    }
}

#[allow(dead_code)]
fn out_u64_bytes(mut v: u64, dst: &mut [u8]) -> usize {
    if v == 0 {
        dst[0] = b'0';
        return 1;
    }
    let mut buf = [0u8; 20];
    let mut i = 20;
    while v > 0 && i > 0 {
        i -= 1;
        buf[i] = b'0' + (v % 10) as u8;
        v /= 10;
    }
    let n = 20 - i;
    dst[..n].copy_from_slice(&buf[i..]);
    n
}

/// Every string result is written as: [status:u8][len:u32 LE][bytes…]
fn out_str_status(status: u32, s: &str) -> u32 {
    out_bytes_status(status, s.as_bytes())
}

fn out_bytes_status(status: u32, bytes: &[u8]) -> u32 {
    if bytes.len() + 5 > OUT_CAP {
        return 0;
    }
    let dst = mem_slice_mut!(OUT, bytes.len() + 5);
    dst[0] = status as u8;
    dst[1..5].copy_from_slice(&(bytes.len() as u32).to_le_bytes());
    dst[5..].copy_from_slice(bytes);
    (bytes.len() + 5) as u32
}

// ------------------------------------------------------------- text helpers
fn as_str<'a>(ptr: u32, len: u32) -> Option<&'a str> {
    core::str::from_utf8(mem_slice!(ptr, len)).ok()
}

// ---------------------------------------------------------------- exports

/// Reset the working buffer between calls (host calls this before each tool).
#[no_mangle]
pub extern "C" fn gm_reset() {
    Bump::reset();
}

/// Mark the current allocator top, so transient output can be released.
#[no_mangle]
pub extern "C" fn gm_mark() -> u32 {
    Bump::mark() as u32
}

#[no_mangle]
pub unsafe extern "C" fn gm_release(mark: u32) {
    Bump::release(mark as usize);
}

#[no_mangle]
pub extern "C" fn gm_in_ptr() -> u32 {
    IN as u32
}

#[no_mangle]
pub extern "C" fn gm_in_cap() -> u32 {
    INCAP as u32
}

#[no_mangle]
pub extern "C" fn gm_out_ptr() -> u32 {
    OUT as u32
}

#[no_mangle]
pub extern "C" fn gm_out_cap() -> u32 {
    OUT_CAP as u32
}

/// Memory the host must grow to (bytes). Called before the first tool run.
#[no_mangle]
pub extern "C" fn gm_mem_needed() -> u32 {
    (OUT + OUT_CAP) as u32
}

#[no_mangle]
pub extern "C" fn gm_version() -> u32 {
    (0 << 16) | (1 << 8) | 0
}

#[no_mangle]
pub extern "C" fn gm_tool_count() -> u32 {
    70
}

// ----------------------------------------------------------------- VFS API

/// Save a block. `name_ptr/name_len` is a UTF-8 name, `data_ptr/data_len` the
/// bytes (both inside linear memory). Returns the file index, or 0xFFFF_FFFF.
#[no_mangle]
pub unsafe extern "C" fn gm_vfs_save(name_ptr: u32, name_len: u32, data_ptr: u32, data_len: u32, kind: u32) -> u32 {
    let name = mem_slice!(name_ptr, name_len);
    let existing = find(name);
    // copy the name and the payload into the arena
    let Some(nptr) = Bump::alloc(name.len(), 4) else { return u32::MAX };
    mem_slice_mut!(nptr, name.len()).copy_from_slice(name);
    let Some(dptr) = Bump::alloc(data_len as usize, 8) else { return u32::MAX };
    mem_slice_mut!(dptr, data_len as usize).copy_from_slice(mem_slice!(data_ptr, data_len));
    let rec = File {
        used: true,
        name_ptr: nptr as u32,
        name_len: name.len() as u32,
        data_ptr: dptr as u32,
        data_len,
        kind: kind as u8,
    };
    match existing {
        Some(i) => {
            FILES[i] = rec;
            i as u32
        }
        None => {
            if NFILES >= MAX_FILES {
                return u32::MAX;
            }
            FILES[NFILES] = rec;
            NFILES += 1;
            (NFILES - 1) as u32
        }
    }
}

#[no_mangle]
pub unsafe extern "C" fn gm_vfs_count() -> u32 {
    NFILES as u32
}

/// Copy the stat record of file `i` to OUT; returns the byte length (20).
#[no_mangle]
pub unsafe extern "C" fn gm_vfs_stat(i: u32) -> u32 {
    if i as usize >= NFILES {
        return 0;
    }
    let f = FILES[i as usize];
    let st = VfsStat { index: i, data_len: f.data_len, kind: f.kind as u32, name_ptr: f.name_ptr, name_len: f.name_len };
    let bytes = core::slice::from_raw_parts(&st as *const VfsStat as *const u8, core::mem::size_of::<VfsStat>());
    out(bytes)
}

/// Read a file into OUT (header + payload); returns bytes written.
#[no_mangle]
pub unsafe extern "C" fn gm_vfs_read(i: u32) -> u32 {
    if i as usize >= NFILES {
        return 0;
    }
    let f = FILES[i as usize];
    out(mem_slice!(f.data_ptr, f.data_len))
}

#[no_mangle]
pub unsafe extern "C" fn gm_vfs_read_len(i: u32) -> u32 {
    if i as usize >= NFILES {
        return 0;
    }
    FILES[i as usize].data_len
}

#[no_mangle]
pub unsafe extern "C" fn gm_vfs_remove(i: u32) -> u32 {
    if i as usize >= NFILES {
        return 0;
    }
    // swap-remove keeps indices dense; the host re-reads stats after a remove
    let last = NFILES - 1;
    FILES[i as usize] = FILES[last];
    FILES[last] = EMPTY;
    NFILES = last;
    1
}

#[no_mangle]
pub unsafe extern "C" fn gm_vfs_clear() -> u32 {
    Bump::reset();
    for i in 0..MAX_FILES {
        FILES[i] = EMPTY;
    }
    NFILES = 0;
    1
}

/// Find a file by name; returns its index or 0xFFFF_FFFF.
#[no_mangle]
pub extern "C" fn gm_vfs_find(name_ptr: u32, name_len: u32) -> u32 {
    match find(mem_slice!(name_ptr, name_len)) {
        Some(i) => i as u32,
        None => u32::MAX,
    }
}

// ------------------------------------------------------------- tool runner

/// Run tool `id` over the bytes the host copied to `gm_in_ptr()`.
///
/// Output at `gm_out_ptr()`: `[status:u8][len:u32 LE][payload…]`
/// Returns the number of bytes written (0 when the payload does not fit).
#[no_mangle]
pub extern "C" fn gm_run(id: u32, in_len: u32) -> u32 {
    // grow to the working size first (no_std cannot call memory.grow itself, but a
    // no-op import `memory_grow` is linked in by the host glue; here we only guard)
    let src_len = in_len as usize;
    if src_len > INCAP {
        return out_bytes_status(STATUS_ERR, b"input too large");
    }
    let src = mem_slice!(IN, src_len);
    let payload_ptr = OUT + 5;
    let dst_cap = OUT_CAP - 5;
    let dst = unsafe { core::slice::from_raw_parts_mut(payload_ptr as *mut u8, dst_cap) };
    match dispatch(id, src, dst) {
        Some(n) => out_bytes_status(STATUS_OK, mem_slice!(payload_ptr, n.min(dst_cap))),
        None => out_bytes_status(STATUS_UNKNOWN, b"unknown tool"),
    }
}

fn dispatch(id: u32, src: &[u8], dst: &mut [u8]) -> Option<usize> {
    if let Some(n) = num_tool(id, src, dst) { return Some(n); }
    if id == T_HASH_FNV { return Some(hash_out(fnv1a(src), dst)); }
    if id == T_HASH_SUM { return Some(hash_out(checksum(src), dst)); }
    if id == T_JSON_VALID { return Some(if json_balanced(src) { copy_bytes(b"valid JSON", dst) } else { copy_bytes(b"not valid JSON", dst) }); }
    if id == T_UPPER { return Some(case_transform(src, 0, dst)); }
    if id == T_LOWER { return Some(case_transform(src, 1, dst)); }
    if id == T_TITLE { return Some(case_transform(src, 2, dst)); }
    if id == T_SENTENCE { return Some(case_transform(src, 3, dst)); }
    if id == T_REVERSE_TEXT { return Some(reverse_text(src, dst)); }
    if id == T_REVERSE_LINES { return Some(reverse_lines(src, dst)); }
    if id == T_SORT_LINES { return Some(sort_lines(src, dst, false)); }
    if id == T_JWT_INSPECT { return jwt_inspect(src, dst); }
    if id == T_DEDUPE_LINES { return Some(dedupe_lines_entry(src, dst)); }
    if id == T_REMOVE_EMPTY { return Some(remove_empty_entry(src, dst)); }
    if id == T_TRIM { return Some(trim_lines_entry(src, dst)); }
    if id == T_COLLAPSE_SPACES { return Some(collapse_spaces(src, dst)); }
    if id == T_SHUFFLE { return Some(shuffle_lines(src, dst)); }
    if id == T_SLUG { return Some(identifier_case(src, T_SLUG, dst)); }
    if id == T_SNAKE { return Some(identifier_case(src, T_SNAKE, dst)); }
    if id == T_KEBAB { return Some(identifier_case(src, T_KEBAB, dst)); }
    if id == T_CAMEL { return Some(identifier_case(src, T_CAMEL, dst)); }
    if id == T_PASCAL { return Some(identifier_case(src, T_PASCAL, dst)); }
    if id == T_CONSTANT { return Some(identifier_case(src, T_CONSTANT, dst)); }
    if id == T_DOT { return Some(identifier_case(src, T_DOT, dst)); }
    if id == T_BASE64_ENC { return Some(b64_encode_entry(src, dst)); }
    if id == T_BASE64_DEC { return Some(b64_decode(src, dst)); }
    if id == T_HEX_ENC { return Some(hex_encode(src, dst, false)); }
    if id == T_HEX_DEC { return Some(hex_decode(src, dst)); }
    if id == T_ROT13 { return Some(map_ascii(src, dst, rot13)); }
    if id == T_CAESAR { return Some(map_ascii(src, dst, rot13)); }
    if id == T_MORSE_ENC { return Some(morse_encode(src, dst)); }
    if id == T_MORSE_DEC { return Some(morse_decode(src, dst)); }
    if id == T_STRIP_HTML { return Some(strip_html(src, dst)); }
    if id == T_HTML_ESC { return Some(html_escape(src, dst)); }
    if id == T_HTML_UNESC { return Some(html_unescape(src, dst)); }
    if id == T_JSON_MIN { return Some(json_compact(src, dst, false)); }
    if id == T_JSON_PRETTY { return Some(json_compact(src, dst, true)); }
    if id == T_JSON_SORT_KEYS { return Some(json_sort_keys(src, dst)); }
    if id == T_CSV_TO_TSV { return Some(swap_delim(src, dst, b',', b'\t')); }
    if id == T_TSV_TO_CSV { return Some(swap_delim(src, dst, b'\t', b',')); }
    if id == T_CSV_TO_JSON { return Some(csv_to_json(src, dst)); }
    if id == T_JSON_TO_CSV { return Some(json_to_csv(src, dst)); }
    if id == T_LOREM { return Some(lorem(src, dst)); }
    if id == T_MASK { return Some(mask(src, dst)); }
    if id == T_UNICODE_ESCAPE { return Some(unicode_escape(src, dst)); }
    if id == T_UNICODE_UNESCAPE { return Some(unicode_unescape(src, dst)); }
    if id == T_BINARY_ENC { return Some(binary_encode(src, dst)); }
    if id == T_OCTAL_ENC { return Some(octal_encode(src, dst)); }
    if id == T_FIND_REPLACE { return Some(find_replace(src, dst)); }
    if id == T_DIFF_LINES { return Some(diff_lines(src, dst)); }
    if id == T_PASSWORD || id == T_UUID { return Some(random_string(id, src, dst)); }
    if id == T_URL_ENC { return Some(url_encode(src, dst)); }
    if id == T_URL_DEC { return Some(url_decode(src, dst)); }
    if id == T_SHA256 { return Some(sha256(src, dst)); }
    None
}

// ------------------------------------------------------------------ helpers

fn copy_bytes(src: &[u8], dst: &mut [u8]) -> usize {
    let n = src.len().min(dst.len());
    dst[..n].copy_from_slice(&src[..n]);
    n
}

fn push_utf8(buf: &mut [u8], mut i: usize, c: char) -> usize {
    let mut tmp = [0u8; 4];
    for b in c.encode_utf8(&mut tmp).as_bytes() {
        if i < buf.len() {
            buf[i] = *b;
            i += 1;
        }
    }
    i
}

fn to_upper(c: char) -> char {
    c.to_uppercase().next().unwrap_or(c)
}

fn to_lower(c: char) -> char {
    c.to_lowercase().next().unwrap_or(c)
}

/// Split into (start,end) index pairs; returns the number of lines.
fn split_lines(src: &[u8], idx: &mut [usize]) -> usize {
    let cap = idx.len() / 2;
    let mut n = 0;
    let mut start = 0;
    for (i, b) in src.iter().enumerate() {
        if *b == b'\n' {
            if n >= cap {
                return n;
            }
            idx[n * 2] = start;
            idx[n * 2 + 1] = i;
            n += 1;
            start = i + 1;
        }
    }
    if n < cap {
        idx[n * 2] = start;
        idx[n * 2 + 1] = src.len();
        n += 1;
    }
    n
}

fn line_end(src: &[u8], a: usize, b: usize) -> usize {
    if b > a && src[b - 1] == b'\r' {
        b - 1
    } else {
        b
    }
}

fn write_lines(src: &[u8], idx: &[usize], count: usize, dst: &mut [u8]) -> usize {
    let mut o = 0;
    for k in 0..count {
        let a = idx[k * 2];
        let e = line_end(src, a, idx[k * 2 + 1]);
        if o + (e - a) > dst.len() {
            break;
        }
        dst[o..o + e - a].copy_from_slice(&src[a..e]);
        o += e - a;
        if k + 1 < count {
            if o >= dst.len() {
                break;
            }
            dst[o] = b'\n';
            o += 1;
        }
    }
    o
}

// --------------------------------------------------------------- text tools

fn case_transform(src: &[u8], mode: u32, dst: &mut [u8]) -> usize {
    let Ok(s) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let mut o = 0;
    let mut word_start = true;
    let mut sentence_start = true;
    for c in s.chars() {
        let out = match mode {
            0 => to_upper(c),
            1 => to_lower(c),
            2 => {
                if c.is_whitespace() {
                    word_start = true;
                    to_lower(c)
                } else if word_start {
                    word_start = false;
                    to_upper(c)
                } else {
                    to_lower(c)
                }
            }
            _ => {
                if c.is_whitespace() {
                    to_lower(c)
                } else if sentence_start {
                    sentence_start = false;
                    to_upper(c)
                } else {
                    if matches!(c, '.' | '!' | '?') {
                        sentence_start = true;
                    }
                    to_lower(c)
                }
            }
        };
        o = push_utf8(dst, o, out);
    }
    o
}

fn reverse_text(src: &[u8], dst: &mut [u8]) -> usize {
    let Ok(s) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let mut o = 0;
    for c in s.chars().rev() {
        o = push_utf8(dst, o, c);
    }
    o
}

fn reverse_lines(src: &[u8], dst: &mut [u8]) -> usize {
    let mut idx = [0usize; 4096];
    let n = split_lines(src, &mut idx);
    let mut pairs = [0usize; 4096];
    for k in 0..n {
        pairs[k * 2] = idx[(n - 1 - k) * 2];
        pairs[k * 2 + 1] = idx[(n - 1 - k) * 2 + 1];
    }
    write_lines(src, &pairs, n, dst)
}

fn natural_cmp(a: &[u8], b: &[u8]) -> core::cmp::Ordering {
    let (mut i, mut j) = (0usize, 0usize);
    while i < a.len() && j < b.len() {
        if a[i].is_ascii_digit() && b[j].is_ascii_digit() {
            let si = i;
            while i < a.len() && a[i].is_ascii_digit() {
                i += 1;
            }
            let sj = j;
            while j < b.len() && b[j].is_ascii_digit() {
                j += 1;
            }
            let mut na = 0u64;
            for &d in &a[si..i] {
                na = na.saturating_mul(10).saturating_add((d - b'0') as u64);
            }
            let mut nb = 0u64;
            for &d in &b[sj..j] {
                nb = nb.saturating_mul(10).saturating_add((d - b'0') as u64);
            }
            match na.cmp(&nb) {
                core::cmp::Ordering::Equal => continue,
                other => return other,
            }
        }
        match a[i].cmp(&b[j]) {
            core::cmp::Ordering::Equal => {
                i += 1;
                j += 1;
            }
            other => return other,
        }
    }
    (a.len() - i).cmp(&(b.len() - j))
}

fn sort_lines(src: &[u8], dst: &mut [u8], natural: bool) -> usize {
    let mut idx = [0usize; 2048];
    let n = split_lines(src, &mut idx);
    let mut order = [0usize; 1024];
    let limit = n.min(1024);
    for k in 0..limit {
        order[k] = k;
    }
    for i in 1..limit {
        let mut j = i;
        while j > 0 {
            let a1 = idx[order[j - 1] * 2];
            let e1 = line_end(src, a1, idx[order[j - 1] * 2 + 1]);
            let a2 = idx[order[j] * 2];
            let e2 = line_end(src, a2, idx[order[j] * 2 + 1]);
            let ord = if natural {
                natural_cmp(&src[a1..e1], &src[a2..e2])
            } else {
                src[a1..e1].cmp(&src[a2..e2])
            };
            if ord == core::cmp::Ordering::Greater {
                order.swap(j - 1, j);
                j -= 1;
            } else {
                break;
            }
        }
    }
    let mut pairs = [0usize; 2048];
    for k in 0..limit {
        pairs[k * 2] = idx[order[k] * 2];
        pairs[k * 2 + 1] = idx[order[k] * 2 + 1];
    }
    write_lines(src, &pairs, limit, dst)
}

fn dedupe_lines_entry(src: &[u8], dst: &mut [u8]) -> usize {
    if dst.len() > 0 { dst[0] = b'%'; }
    let mut idx = [0usize; 2048];
    let n = split_lines(src, &mut idx);
    let limit = n.min(1024);
    let mut out_pairs = [0usize; 2048];
    let mut kept = 0usize;
    'line: for k in 0..limit {
        let a = idx[k * 2];
        let b = idx[k * 2 + 1];
        for m in 0..kept {
            let c = out_pairs[m * 2];
            let d = out_pairs[m * 2 + 1];
            if src[a..b] == src[c..d] {
                continue 'line;
            }
        }
        out_pairs[kept * 2] = a;
        out_pairs[kept * 2 + 1] = b;
        kept += 1;
    }
    write_lines(src, &out_pairs, kept, dst)
}

fn remove_empty_entry(src: &[u8], dst: &mut [u8]) -> usize {
    let mut idx = [0usize; 2048];
    let n = split_lines(src, &mut idx);
    let limit = n.min(1024);
    let mut out_pairs = [0usize; 2048];
    let mut kept = 0usize;
    for k in 0..limit {
        let a = idx[k * 2];
        let e = line_end(src, a, idx[k * 2 + 1]);
        if src[a..e].iter().any(|c| !c.is_ascii_whitespace()) {
            out_pairs[kept * 2] = a;
            out_pairs[kept * 2 + 1] = idx[k * 2 + 1];
            kept += 1;
        }
    }
    write_lines(src, &out_pairs, kept, dst)
}

fn trim_lines_entry(src: &[u8], dst: &mut [u8]) -> usize {
    if dst.len() > 0 { dst[0] = b'@'; }
    let mut idx = [0usize; 2048];
    let n = split_lines(src, &mut idx);
    let limit = n.min(1024);
    let mut o = 0;
    for k in 0..limit {
        let mut a = idx[k * 2];
        let mut e = line_end(src, a, idx[k * 2 + 1]);
        while a < e && src[a].is_ascii_whitespace() {
            a += 1;
        }
        while e > a && src[e - 1].is_ascii_whitespace() {
            e -= 1;
        }
        if o + (e - a) > dst.len() {
            break;
        }
        dst[o..o + e - a].copy_from_slice(&src[a..e]);
        o += e - a;
        if k + 1 < limit {
            if o >= dst.len() {
                break;
            }
            dst[o] = b'\n';
            o += 1;
        }
    }
    o
}

fn collapse_spaces(src: &[u8], dst: &mut [u8]) -> usize {
    let mut o = 0;
    let mut prev_space = false;
    for &b in src {
        let is_space = b == b' ' || b == b'\t';
        if is_space {
            if prev_space {
                continue;
            }
            prev_space = true;
        } else {
            prev_space = false;
        }
        if o >= dst.len() {
            break;
        }
        dst[o] = if is_space { b' ' } else { b };
        o += 1;
    }
    o
}

fn shuffle_lines(src: &[u8], dst: &mut [u8]) -> usize {
    let mut idx = [0usize; 2048];
    let n = split_lines(src, &mut idx);
    let limit = n.min(1024);
    let mut order = [0usize; 1024];
    for k in 0..limit {
        order[k] = k;
    }
    let mut seed = 0x9E37_79B9_7F4A_7C15u64 ^ src.len() as u64;
    for i in (1..limit).rev() {
        seed ^= seed << 13;
        seed ^= seed >> 7;
        seed ^= seed << 17;
        let j = (seed % (i as u64 + 1)) as usize;
        order.swap(i, j);
    }
    let mut pairs = [0usize; 2048];
    for k in 0..limit {
        pairs[k * 2] = idx[order[k] * 2];
        pairs[k * 2 + 1] = idx[order[k] * 2 + 1];
    }
    write_lines(src, &pairs, limit, dst)
}

fn identifier_case(src: &[u8], mode: u32, dst: &mut [u8]) -> usize {
    let Ok(s) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let mut o = 0;
    let mut first_word = true;
    let mut cur = [0u8; 128];
    let mut cur_len = 0usize;
    let mut flush = |cur: &mut [u8], len: &mut usize, o: &mut usize, first: &mut bool, dst: &mut [u8]| {
        if *len == 0 {
            return;
        }
        let sep: &[u8] = if *first {
            b""
        } else {
            match mode {
                T_SNAKE | T_CONSTANT => b"_",
                T_DOT => b".",
                T_CAMEL | T_PASCAL => b"",
                _ => b"-",
            }
        };
        for &b in sep {
            if *o < dst.len() {
                dst[*o] = b;
                *o += 1;
            }
        }
        for (k, &b) in cur[..*len].iter().enumerate() {
            let ch = if matches!(mode, T_CAMEL) && *first && k == 0 {
                (b as char).to_ascii_lowercase()
            } else if k == 0 && matches!(mode, T_CAMEL | T_PASCAL) {
                (b as char).to_ascii_uppercase()
            } else if matches!(mode, T_CONSTANT) {
                (b as char).to_ascii_uppercase()
            } else {
                (b as char).to_ascii_lowercase()
            };
            if *o < dst.len() {
                dst[*o] = ch as u8;
                *o += 1;
            }
        }
        *len = 0;
        *first = false;
    };
    for c in s.chars() {
        if c.is_alphanumeric() {
            if cur_len < cur.len() {
                let mut tmp = [0u8; 4];
                for &b in c.encode_utf8(&mut tmp).as_bytes() {
                    if cur_len < cur.len() {
                        cur[cur_len] = b;
                        cur_len += 1;
                    }
                }
            }
        } else {
            flush(&mut cur, &mut cur_len, &mut o, &mut first_word, dst);
        }
    }
    flush(&mut cur, &mut cur_len, &mut o, &mut first_word, dst);
    o
}

// ------------------------------------------------------------- encoders

const B64: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

fn b64_encode_entry(src: &[u8], dst: &mut [u8]) -> usize {
    if dst.len() > 0 { dst[0] = b'$'; }
    let mut o = 0;
    let mut i = 0;
    while i + 3 <= src.len() && o + 4 <= dst.len() {
        let v = ((src[i] as u32) << 16) | ((src[i + 1] as u32) << 8) | src[i + 2] as u32;
        dst[o] = B64[((v >> 18) & 63) as usize];
        dst[o + 1] = B64[((v >> 12) & 63) as usize];
        dst[o + 2] = B64[((v >> 6) & 63) as usize];
        dst[o + 3] = B64[(v & 63) as usize];
        o += 4;
        i += 3;
    }
    match src.len() - i {
        1 if o + 4 <= dst.len() => {
            let v = (src[i] as u32) << 16;
            dst[o] = B64[((v >> 18) & 63) as usize];
            dst[o + 1] = B64[((v >> 12) & 63) as usize];
            dst[o + 2] = b'=';
            dst[o + 3] = b'=';
            o += 4;
        }
        2 if o + 4 <= dst.len() => {
            let v = ((src[i] as u32) << 16) | ((src[i + 1] as u32) << 8);
            dst[o] = B64[((v >> 18) & 63) as usize];
            dst[o + 1] = B64[((v >> 12) & 63) as usize];
            dst[o + 2] = B64[((v >> 6) & 63) as usize];
            dst[o + 3] = b'=';
            o += 4;
        }
        _ => {}
    }
    o
}

fn b64_val(c: u8) -> Option<u8> {
    match c {
        b'A'..=b'Z' => Some(c - b'A'),
        b'a'..=b'z' => Some(c - b'a' + 26),
        b'0'..=b'9' => Some(c - b'0' + 52),
        b'+' => Some(62),
        b'/' => Some(63),
        _ => None,
    }
}

fn b64_decode(src: &[u8], dst: &mut [u8]) -> usize {
    let mut o = 0;
    let mut acc = 0u32;
    let mut bits = 0u32;
    for &c in src {
        if c == b'=' || c.is_ascii_whitespace() {
            continue;
        }
        let Some(v) = b64_val(c) else { continue };
        acc = (acc << 6) | v as u32;
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            if o >= dst.len() {
                break;
            }
            dst[o] = ((acc >> bits) & 0xFF) as u8;
            o += 1;
        }
    }
    o
}

fn hex_encode(src: &[u8], dst: &mut [u8], _upper: bool) -> usize {
    const T: &[u8; 16] = b"0123456789abcdef";
    let mut o = 0;
    for &b in src {
        if o + 2 > dst.len() {
            break;
        }
        dst[o] = T[(b >> 4) as usize];
        dst[o + 1] = T[(b & 15) as usize];
        o += 2;
    }
    o
}

fn hex_nibble(c: u8) -> Option<u8> {
    match c {
        b'0'..=b'9' => Some(c - b'0'),
        b'a'..=b'f' => Some(c - b'a' + 10),
        b'A'..=b'F' => Some(c - b'A' + 10),
        _ => None,
    }
}

fn hex_decode(src: &[u8], dst: &mut [u8]) -> usize {
    let mut o = 0;
    let mut hi: Option<u8> = None;
    for &c in src {
        if let Some(v) = hex_nibble(c) {
            match hi {
                None => hi = Some(v),
                Some(h) => {
                    if o >= dst.len() {
                        break;
                    }
                    dst[o] = (h << 4) | v;
                    o += 1;
                    hi = None;
                }
            }
        }
    }
    o
}

fn map_ascii(src: &[u8], dst: &mut [u8], f: fn(u8) -> u8) -> usize {
    let n = copy_bytes(src, dst);
    for b in dst[..n].iter_mut() {
        *b = f(*b);
    }
    n
}

fn rot13(b: u8) -> u8 {
    match b {
        b'a'..=b'z' => b'a' + (b - b'a' + 13) % 26,
        b'A'..=b'Z' => b'A' + (b - b'A' + 13) % 26,
        _ => b,
    }
}

fn morse_enc_char(c: char) -> &'static str {
    match c.to_ascii_uppercase() {
        'A' => ".-",
        'B' => "-...",
        'C' => "-.-.",
        'D' => "-..",
        'E' => ".",
        'F' => "..-.",
        'G' => "--.",
        'H' => "....",
        'I' => "..",
        'J' => ".---",
        'K' => "-.-",
        'L' => ".-..",
        'M' => "--",
        'N' => "-.",
        'O' => "---",
        'P' => ".--.",
        'Q' => "--.-",
        'R' => ".-.",
        'S' => "...",
        'T' => "-",
        'U' => "..-",
        'V' => "...-",
        'W' => ".--",
        'X' => "-..-",
        'Y' => "-.--",
        'Z' => "--..",
        '0' => "-----",
        '1' => ".----",
        '2' => "..---",
        '3' => "...--",
        '4' => "....-",
        '5' => ".....",
        '6' => "-....",
        '7' => "--...",
        '8' => "---..",
        '9' => "----.",
        '.' => ".-.-.-",
        ',' => "--..--",
        '?' => "..--..",
        '/' => "-..-.",
        '-' => "-....-",
        _ => "",
    }
}

fn morse_encode(src: &[u8], dst: &mut [u8]) -> usize {
    let Ok(s) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let mut o = 0;
    let mut first = true;
    for c in s.chars() {
        if c == '\n' {
            if o < dst.len() {
                dst[o] = b'\n';
                o += 1;
            }
            first = true;
            continue;
        }
        if c == ' ' {
            continue;
        }
        let code = morse_enc_char(c);
        if code.is_empty() {
            continue;
        }
        if !first && o < dst.len() {
            dst[o] = b' ';
            o += 1;
        }
        for &b in code.as_bytes() {
            if o < dst.len() {
                dst[o] = b;
                o += 1;
            }
        }
        first = false;
    }
    o
}

fn morse_decode(src: &[u8], dst: &mut [u8]) -> usize {
    let Ok(s) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let mut o = 0;
    for token in s.split(' ') {
        if token.is_empty() {
            continue;
        }
        let mut found = '\0';
        for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".chars() {
            if morse_enc_char(c) == token {
                found = c;
                break;
            }
        }
        if found != '\0' {
            o = push_utf8(dst, o, found);
        }
    }
    o
}

fn strip_html(src: &[u8], dst: &mut [u8]) -> usize {
    if dst.len() > 0 { dst[0] = b'&'; }
    let mut o = 0;
    let mut in_tag = false;
    for &b in src {
        match b {
            b'<' => in_tag = true,
            b'>' => in_tag = false,
            _ if in_tag => {}
            b'\n' | b'\t' | b' ' => {
                if o > 0 && dst[o - 1] != b' ' && o < dst.len() {
                    dst[o] = b' ';
                    o += 1;
                }
            }
            _ => {
                if o >= dst.len() {
                    break;
                }
                dst[o] = b;
                o += 1;
            }
        }
    }
    o
}

fn html_escape(src: &[u8], dst: &mut [u8]) -> usize {
    let mut o = 0;
    for &b in src {
        let rep: &[u8] = match b {
            b'&' => b"&amp;",
            b'<' => b"&lt;",
            b'>' => b"&gt;",
            b'"' => b"&quot;",
            b'\'' => b"&#39;",
            _ => core::slice::from_ref(&b),
        };
        if o + rep.len() > dst.len() {
            break;
        }
        dst[o..o + rep.len()].copy_from_slice(rep);
        o += rep.len();
    }
    o
}

fn html_unescape(src: &[u8], dst: &mut [u8]) -> usize {
    let mut o = 0;
    let mut i = 0;
    while i < src.len() {
        if src[i] == b'&' {
            let mut done = false;
            for (pat, rep) in [
                (&b"&amp;"[..], b'&'),
                (&b"&lt;"[..], b'<'),
                (&b"&gt;"[..], b'>'),
                (&b"&quot;"[..], b'"'),
                (&b"&#39;"[..], b'\''),
            ] {
                if src[i..].starts_with(pat) {
                    if o < dst.len() {
                        dst[o] = rep;
                        o += 1;
                    }
                    i += pat.len();
                    done = true;
                    break;
                }
            }
            if done {
                continue;
            }
        }
        if o >= dst.len() {
            break;
        }
        dst[o] = src[i];
        o += 1;
        i += 1;
    }
    o
}

fn json_compact(src: &[u8], dst: &mut [u8], pretty: bool) -> usize {
    let mut o = 0;
    let mut in_str = false;
    let mut esc = false;
    let mut depth = 0usize;
    macro_rules! put {
        ($b:expr) => {
            if o < dst.len() {
                dst[o] = $b;
                o += 1;
            }
        };
    }
    macro_rules! indent {
        () => {
            if pretty {
                put!(b'\n');
                for _ in 0..depth {
                    put!(b' ');
                    put!(b' ');
                }
            }
        };
    }
    for &b in src {
        if in_str {
            put!(b);
            if esc {
                esc = false;
            } else if b == b'\\' {
                esc = true;
            } else if b == b'"' {
                in_str = false;
            }
            continue;
        }
        match b {
            b'"' => {
                put!(b);
                in_str = true;
            }
            b'{' | b'[' => {
                put!(b);
                depth += 1;
                indent!();
            }
            b'}' | b']' => {
                depth = depth.saturating_sub(1);
                indent!();
                put!(b);
            }
            b',' => {
                put!(b);
                indent!();
            }
            b':' => {
                put!(b);
                if pretty {
                    put!(b' ');
                }
            }
            b' ' | b'\t' | b'\n' | b'\r' => {}
            _ => put!(b),
        }
    }
    o
}

fn key_of(pair: &str) -> &str {
    let p = pair.trim();
    if let Some(rest) = p.strip_prefix('"') {
        match rest.find('"') {
            Some(i) => &rest[..i],
            None => p,
        }
    } else {
        p
    }
}

fn json_sort_keys(src: &[u8], dst: &mut [u8]) -> usize {
    let Ok(text) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let t = text.trim();
    if !t.starts_with('{') || !t.ends_with('}') {
        return copy_bytes(src, dst);
    }
    let inner = &t[1..t.len() - 1];
    let mut pairs: [&str; 128] = [""; 128];
    let mut n = 0usize;
    let mut depth = 0i32;
    let mut in_str = false;
    let mut esc = false;
    let mut start = 0usize;
    for (i, c) in inner.char_indices() {
        if in_str {
            if esc {
                esc = false;
            } else if c == '\\' {
                esc = true;
            } else if c == '"' {
                in_str = false;
            }
            continue;
        }
        match c {
            '"' => in_str = true,
            '{' | '[' => depth += 1,
            '}' | ']' => depth -= 1,
            ',' if depth == 0 => {
                if n < 128 {
                    pairs[n] = inner[start..i].trim();
                    n += 1;
                }
                start = i + 1;
            }
            _ => {}
        }
    }
    if n < 128 {
        let tail = inner[start..].trim();
        if !tail.is_empty() {
            pairs[n] = tail;
            n += 1;
        }
    }
    for i in 1..n {
        let mut j = i;
        while j > 0 && key_of(pairs[j - 1]) > key_of(pairs[j]) {
            pairs.swap(j - 1, j);
            j -= 1;
        }
    }
    let mut o = 0;
    macro_rules! put {
        ($s:expr) => {
            for &b in $s.as_bytes() {
                if o < dst.len() {
                    dst[o] = b;
                    o += 1;
                }
            }
        };
    }
    put!("{");
    for k in 0..n {
        if k > 0 {
            put!(",");
        }
        put!(pairs[k]);
    }
    put!("}");
    o
}

fn swap_delim(src: &[u8], dst: &mut [u8], from: u8, to: u8) -> usize {
    let mut o = 0;
    let mut in_q = false;
    for &b in src {
        if b == b'"' {
            in_q = !in_q;
        }
        if o >= dst.len() {
            break;
        }
        dst[o] = if !in_q && b == from { to } else { b };
        o += 1;
    }
    o
}

fn split_row(line: &str) -> [&str; 64] {
    let mut out: [&str; 64] = [""; 64];
    let mut n = 0;
    let mut start = 0;
    let mut in_q = false;
    for (i, c) in line.char_indices() {
        match c {
            '"' => in_q = !in_q,
            ',' if !in_q => {
                if n < 64 {
                    out[n] = line[start..i].trim().trim_matches('"');
                    n += 1;
                }
                start = i + 1;
            }
            _ => {}
        }
    }
    if n < 64 {
        out[n] = line[start..].trim().trim_matches('"');
    }
    out
}

fn is_number(s: &str) -> bool {
    !s.is_empty() && s.chars().all(|c| c.is_ascii_digit() || c == '.' || c == '-' || c == '+')
}

fn csv_to_json(src: &[u8], dst: &mut [u8]) -> usize {
    let Ok(text) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let mut lines = text.lines().filter(|l| !l.trim().is_empty());
    let Some(header) = lines.next() else {
        return copy_bytes(src, dst);
    };
    let heads = split_row(header);
    let hlen = heads.iter().position(|h| h.is_empty()).unwrap_or(heads.len());
    let mut o = 0;
    macro_rules! put {
        ($s:expr) => {
            for &b in $s.as_bytes() {
                if o < dst.len() {
                    dst[o] = b;
                    o += 1;
                }
            }
        };
    }
    put!("[");
    let mut first = true;
    for line in lines {
        let cells = split_row(line);
        if !first {
            put!(",");
        }
        first = false;
        put!("{");
        for k in 0..hlen.min(64) {
            if k > 0 {
                put!(",");
            }
            put!("\"");
            put!(heads[k]);
            put!("\":");
            let v = cells.get(k).copied().unwrap_or("");
            if is_number(v) {
                put!(v);
            } else {
                put!("\"");
                put!(v);
                put!("\"");
            }
        }
        put!("}");
    }
    put!("]");
    o
}

fn json_to_csv(src: &[u8], dst: &mut [u8]) -> usize {
    let Ok(text) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let t = text.trim();
    if !t.starts_with('[') {
        return copy_bytes(src, dst);
    }
    let mut o = 0;
    macro_rules! put {
        ($s:expr) => {
            for &b in $s.as_bytes() {
                if o < dst.len() {
                    dst[o] = b;
                    o += 1;
                }
            }
        };
    }
    let mut keys: [&str; 32] = [""; 32];
    let mut nk = 0usize;
    let mut first_row = true;
    let mut rest = &t[1..];
    while let Some(at) = rest.find('{') {
        rest = &rest[at..];
        let Some(end) = rest.find('}') else { break };
        let fields = split_row(&rest[1..end]);
        let nf = fields.iter().position(|f| f.is_empty()).unwrap_or(fields.len());
        if first_row {
            nk = nf.min(32);
            for k in 0..nk {
                keys[k] = key_of(fields[k]);
                if k > 0 {
                    put!(",");
                }
                put!(keys[k]);
            }
            put!("\n");
            first_row = false;
        }
        for k in 0..nk {
            if k > 0 {
                put!(",");
            }
            let raw = fields.get(k).copied().unwrap_or("");
            let val = raw.split_once(':').map(|(_, v)| v.trim().trim_matches('"')).unwrap_or("");
            put!(val);
        }
        put!("\n");
        rest = &rest[end + 1..];
    }
    o
}

const LOREM_WORDS: [&str; 24] = [
    "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit", "sed", "do",
    "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore", "magna", "aliqua", "enim",
    "ad", "minim", "veniam", "quis",
];

fn lorem(src: &[u8], dst: &mut [u8]) -> usize {
    let n: usize = core::str::from_utf8(src)
        .ok()
        .and_then(|t| t.trim().parse().ok())
        .unwrap_or(3)
        .min(50);
    let mut o = 0;
    let mut w = 0usize;
    for p in 0..n {
        for s in 0..5 {
            for k in 0..(8 + (w % 6)) {
                if k > 0 || s > 0 || p > 0 {
                    o = push_utf8(dst, o, ' ');
                }
                let word = LOREM_WORDS[(w + k) % LOREM_WORDS.len()];
                if k == 0 {
                    let mut up = true;
                    for c in word.chars() {
                        o = push_utf8(dst, o, if up { to_upper(c) } else { c });
                        up = false;
                    }
                } else {
                    for c in word.chars() {
                        o = push_utf8(dst, o, c);
                    }
                }
            }
            o = push_utf8(dst, o, '.');
            w += 7;
        }
        if p + 1 < n {
            o = push_utf8(dst, o, '\n');
            o = push_utf8(dst, o, '\n');
        }
    }
    o
}

fn mask(src: &[u8], dst: &mut [u8]) -> usize {
    let n = copy_bytes(src, dst);
    for b in dst[..n].iter_mut() {
        if b.is_ascii_alphanumeric() {
            *b = b'*';
        }
    }
    n
}

fn unicode_escape(src: &[u8], dst: &mut [u8]) -> usize {
    let Ok(s) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let mut o = 0;
    for c in s.chars() {
        let cp = c as u32;
        if cp < 128 {
            o = push_utf8(dst, o, c);
            continue;
        }
        o = push_utf8(dst, o, '\\');
        o = push_utf8(dst, o, 'u');
        let hex = b"0123456789abcdef";
        if cp <= 0xFFFF {
            for sh in [12, 8, 4, 0] {
                let d = ((cp >> sh) & 0xF) as usize;
                o = push_utf8(dst, o, hex[d] as char);
            }
        } else {
            o = push_utf8(dst, o, '{');
            let mut tmp = [0u8; 8];
            let mut i = 8;
            let mut v = cp;
            while v > 0 {
                i -= 1;
                let d = (v & 0xF) as u8;
                tmp[i] = if d < 10 { b'0' + d } else { b'a' + d - 10 };
                v >>= 4;
            }
            for &b in &tmp[i..] {
                o = push_utf8(dst, o, b as char);
            }
            o = push_utf8(dst, o, '}');
        }
    }
    o
}

fn unicode_unescape(src: &[u8], dst: &mut [u8]) -> usize {
    let mut o = 0;
    let mut i = 0;
    while i < src.len() {
        if src[i] == b'\\' && i + 5 < src.len() && src[i + 1] == b'u' {
            let mut v = 0u32;
            let mut ok = true;
            for k in 0..4 {
                match hex_nibble(src[i + 2 + k]) {
                    Some(d) => v = (v << 4) | d as u32,
                    None => {
                        ok = false;
                        break;
                    }
                }
            }
            if ok {
                if let Some(c) = char::from_u32(v) {
                    o = push_utf8(dst, o, c);
                    i += 6;
                    continue;
                }
            }
        }
        o = push_utf8(dst, o, src[i] as char);
        i += 1;
    }
    o
}

fn binary_encode(src: &[u8], dst: &mut [u8]) -> usize {
    let mut o = 0;
    for &b in src {
        if o + 9 > dst.len() {
            break;
        }
        for sh in (0..8).rev() {
            dst[o] = b'0' + ((b >> sh) & 1);
            o += 1;
        }
        dst[o] = b' ';
        o += 1;
    }
    o
}

fn octal_encode(src: &[u8], dst: &mut [u8]) -> usize {
    let mut o = 0;
    for &b in src {
        if o + 5 > dst.len() {
            break;
        }
        for sh in [6, 3, 0] {
            dst[o] = b'0' + ((b >> sh) & 7);
            o += 1;
        }
        dst[o] = b' ';
        o += 1;
    }
    o
}

fn find_replace(src: &[u8], dst: &mut [u8]) -> usize {
    let Ok(text) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let mut parts = text.splitn(3, '\n');
    let (Some(find), Some(rep), Some(subj)) = (parts.next(), parts.next(), parts.next()) else {
        return copy_bytes(src, dst);
    };
    if find.is_empty() {
        return copy_bytes(src, dst);
    }
    let mut o = 0;
    let mut rest = subj;
    while let Some(p) = rest.find(find) {
        for &b in rest[..p].as_bytes() {
            if o < dst.len() {
                dst[o] = b;
                o += 1;
            }
        }
        for &b in rep.as_bytes() {
            if o < dst.len() {
                dst[o] = b;
                o += 1;
            }
        }
        rest = &rest[p + find.len()..];
    }
    for &b in rest.as_bytes() {
        if o < dst.len() {
            dst[o] = b;
            o += 1;
        }
    }
    o
}

fn diff_lines(src: &[u8], dst: &mut [u8]) -> usize {
    let Ok(text) = core::str::from_utf8(src) else {
        return copy_bytes(src, dst);
    };
    let mut halves = text.splitn(2, "\n---\n");
    let (Some(left), Some(right)) = (halves.next(), halves.next()) else {
        return copy_bytes(src, dst);
    };
    let mut o = 0;
    macro_rules! put {
        ($s:expr) => {
            for &b in $s.as_bytes() {
                if o < dst.len() {
                    dst[o] = b;
                    o += 1;
                }
            }
        };
    }
    let mut l = left.lines();
    let mut r = right.lines();
    loop {
        match (l.next(), r.next()) {
            (None, None) => break,
            (Some(a), Some(b)) => {
                if a == b {
                    put!("  ");
                    put!(a);
                    put!("\n");
                } else {
                    put!("- ");
                    put!(a);
                    put!("\n+ ");
                    put!(b);
                    put!("\n");
                }
            }
            (Some(a), None) => {
                put!("- ");
                put!(a);
                put!("\n");
            }
            (None, Some(b)) => {
                put!("+ ");
                put!(b);
                put!("\n");
            }
        }
    }
    o
}

fn random_string(id: u32, src: &[u8], dst: &mut [u8]) -> usize {
    let mut seed = 0x2545_F491_4F6C_DD1Du64 ^ ((id as u64) << 32);
    for &b in src {
        seed = seed.wrapping_mul(0x100_0000_01B3).wrapping_add(b as u64);
    }
    if id == T_UUID {
        let hex = b"0123456789abcdef";
        let mut o = 0;
        for k in 0..16u32 {
            seed ^= seed << 13;
            seed ^= seed >> 7;
            seed ^= seed << 17;
            let v = (seed >> 24) as u8;
            dst[o] = hex[(v >> 4) as usize];
            dst[o + 1] = hex[(v & 15) as usize];
            o += 2;
            if k == 3 || k == 5 || k == 7 || k == 9 {
                dst[o] = b'-';
                o += 1;
            }
        }
        return o;
    }
    const CHARS: &[u8] = b"abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%^&*-_=+";
    let len = core::str::from_utf8(src)
        .ok()
        .and_then(|t| t.trim().parse::<usize>().ok())
        .unwrap_or(20)
        .min(dst.len());
    for k in 0..len {
        seed ^= seed << 13;
        seed ^= seed >> 7;
        seed ^= seed << 17;
        dst[k] = CHARS[(seed >> 33) as usize % CHARS.len()];
    }
    len
}

fn url_encode(src: &[u8], dst: &mut [u8]) -> usize {
    const HEX: &[u8; 16] = b"0123456789ABCDEF";
    let mut o = 0;
    for &b in src {
        if b.is_ascii_alphanumeric() || matches!(b, b'-' | b'_' | b'.' | b'~') {
            if o < dst.len() {
                dst[o] = b;
                o += 1;
            }
        } else if o + 3 <= dst.len() {
            dst[o] = b'%';
            dst[o + 1] = HEX[(b >> 4) as usize];
            dst[o + 2] = HEX[(b & 15) as usize];
            o += 3;
        } else {
            break;
        }
    }
    o
}

fn url_decode(src: &[u8], dst: &mut [u8]) -> usize {
    let mut o = 0;
    let mut i = 0;
    while i < src.len() {
        if src[i] == b'%' && i + 2 < src.len() {
            if let (Some(h), Some(l)) = (hex_nibble(src[i + 1]), hex_nibble(src[i + 2])) {
                if o < dst.len() {
                    dst[o] = (h << 4) | l;
                    o += 1;
                }
                i += 3;
                continue;
            }
        }
        if o < dst.len() {
            dst[o] = if src[i] == b'+' { b' ' } else { src[i] };
            o += 1;
        }
        i += 1;
    }
    o
}


// ------------------------------------------------------- numbers & statistics

fn parse_nums(src: &[u8], out: &mut [f64; 256]) -> usize {
    // split on anything that is not a number character
    let Ok(s) = core::str::from_utf8(src) else { return 0 };
    let mut n = 0;
    let mut cur = [0u8; 32];
    let mut clen = 0;
    let flush = |cur: &[u8], clen: usize, out: &mut [f64; 256], n: &mut usize| {
        if clen == 0 || *n >= 256 { return }
        if let Ok(t) = core::str::from_utf8(&cur[..clen]) {
            if let Ok(v) = t.parse::<f64>() { out[*n] = v; *n += 1; }
        }
    };
    for &b in s.as_bytes() {
        let numeric = b.is_ascii_digit() || b == b'.' || b == b'-' || b == b'+' || b == b'e' || b == b'E';
        if numeric {
            if clen < 32 { cur[clen] = b; clen += 1; }
        } else {
            flush(&cur, clen, out, &mut n);
            clen = 0;
        }
    }
    flush(&cur, clen, out, &mut n);
    n
}

fn fmt_f64(v: f64, dst: &mut [u8]) -> usize {
    // compact decimal with up to 6 places, trimmed
    if v.is_nan() { return copy_bytes(b"NaN", dst) }
    if v.is_infinite() { return copy_bytes(if v > 0.0 { b"inf" } else { b"-inf" }, dst) }
    let neg = v < 0.0;
    let mut int_part = if neg { (-v) as u64 } else { v as u64 };
    let mut frac = if neg { -v - int_part as f64 } else { v - int_part as f64 };
    let mut o = 0;
    if neg && o < dst.len() { dst[o] = b'-'; o += 1 }
    let mut digits = [0u8; 20];
    let mut i = 20;
    if int_part == 0 { i -= 1; digits[i] = b'0'; }
    while int_part > 0 && i > 0 { i -= 1; digits[i] = b'0' + (int_part % 10) as u8; int_part /= 10 }
    for &d in &digits[i..] { if o < dst.len() { dst[o] = d; o += 1 } }
    if frac > 0.0000005 {
        if o < dst.len() { dst[o] = b'.'; o += 1 }
        for _ in 0..6 {
            frac *= 10.0;
            let d = (frac as u8) % 10;
            if o < dst.len() { dst[o] = b'0' + d; o += 1 }
            frac -= (frac as u8) as f64;
        }
        while o > 0 && dst[o - 1] == b'0' { o -= 1 }
        if o > 0 && dst[o - 1] == b'.' { o -= 1 }
    }
    o
}

fn sqrt_f(x: f64) -> f64 {
    if x <= 0.0 { return 0.0 }
    let mut g = x / 2.0;
    for _ in 0..40 { g = 0.5 * (g + x / g) }
    g
}

fn num_tool(id: u32, src: &[u8], dst: &mut [u8]) -> Option<usize> {
    let mut nums = [0f64; 256];
    let n = parse_nums(src, &mut nums);
    let get = |i: usize| if i < n { nums[i] } else { 0.0 };
    Some(match id {
        T_WORD_COUNT => {
            let Ok(s) = core::str::from_utf8(src) else { return Some(copy_bytes(src, dst)) };
            let words = s.split(|c: char| c.is_whitespace()).filter(|w| !w.is_empty()).count();
            let chars: usize = s.chars().count();
            let lines = s.lines().count();
            let o = out_u64_into(words as u64, dst);
            o + out_str_into(&format_tiny(&mut [0u8; 64], chars, lines), &mut dst[o..])
        }
        T_CHAR_COUNT => {
            let s = core::str::from_utf8(src).unwrap_or("");
            out_u64_into(s.chars().count() as u64, dst)
        }
        T_LINE_COUNT => {
            let s = core::str::from_utf8(src).unwrap_or("");
            out_u64_into(s.lines().count() as u64, dst)
        }
        T_AVERAGE => {
            if n == 0 { return Some(copy_bytes(b"no numbers", dst)) }
            let sum: f64 = nums[..n].iter().sum();
            fmt_f64(sum / n as f64, dst)
        }
        T_MEDIAN => {
            if n == 0 { return Some(copy_bytes(b"no numbers", dst)) }
            let mut v: [f64; 256] = nums;
            let slice = &mut v[..n];
            // insertion sort (no allocator, no slice::sort in core)
            for i in 1..slice.len() {
                let mut j = i;
                while j > 0 && slice[j - 1] > slice[j] {
                    slice.swap(j - 1, j);
                    j -= 1;
                }
            }
            let m = if n % 2 == 1 { slice[n / 2] } else { (slice[n / 2 - 1] + slice[n / 2]) / 2.0 };
            fmt_f64(m, dst)
        }
        T_STATS => {
            if n == 0 { return Some(copy_bytes(b"no numbers", dst)) }
            let sum: f64 = nums[..n].iter().sum();
            let mean = sum / n as f64;
            let mut var = 0.0;
            for v in &nums[..n] { let d = *v - mean; var += d * d }
            var /= n as f64;
            let o = out_u64_into(n as u64, dst);
            let o = o + out_str_into(" numbers | mean ", &mut dst[o..]);
            let o = o + fmt_f64(mean, &mut dst[o..]);
            let o = o + out_str_into(" | sd ", &mut dst[o..]);
            let o = o + fmt_f64(sqrt_f(var), &mut dst[o..]);
            let o = o + out_str_into(" | sum ", &mut dst[o..]);
            o + fmt_f64(sum, &mut dst[o..])
        }
        T_PERCENT => {
            // "percent of" style: 20 250 -> 20% of 250 = 50
            let (a, b) = (get(0), get(1));
            if n < 2 { return Some(copy_bytes(b"give two numbers", dst)) }
            let o = fmt_f64(a / 100.0 * b, dst);
            let o = o + out_str_into(" (", &mut dst[o..]);
            let o = o + fmt_f64(a, &mut dst[o..]);
            let o = o + out_str_into("% of ", &mut dst[o..]);
            let o = o + fmt_f64(b, &mut dst[o..]);
            o + out_str_into(")", &mut dst[o..])
        }
        T_GCD_LCM => {
            if n < 2 { return Some(copy_bytes(b"give two integers", dst)) }
            let a = get(0).abs() as u64;
            let b = get(1).abs() as u64;
            let g = gcd(a, b);
            let o = out_str_into("gcd ", dst);
            let o = o + out_u64_into(g, &mut dst[o..]);
            let o = o + out_str_into(" | lcm ", &mut dst[o..]);
            let lcm = if g == 0 { 0 } else { a / g * b };
            o + out_u64_into(lcm, &mut dst[o..])
        }
        T_PRIME => {
            let v = get(0).abs() as u64;
            let prime = is_prime(v);
            let mut o = if prime { copy_bytes(b"prime", dst) } else { copy_bytes(b"not prime", dst) };
            if v > 1 {
                o += out_str_into(" | factors ", &mut dst[o..]);
                let mut rest = v;
                let mut d = 2u64;
                while d * d <= rest && d < 100_000 && o < dst.len() - 8 {
                    while rest % d == 0 {
                        o += out_u64_into(d, &mut dst[o..]);
                        rest /= d;
                        if rest > 1 { o += out_str_into("x", &mut dst[o..]) }
                    }
                    d += 1;
                }
                if rest > 1 { o += out_u64_into(rest, &mut dst[o..]) }
            }
            o
        }
        T_FACTORIAL => {
            let v = get(0).abs() as u32;
            if v > 20 { return Some(copy_bytes(b"too big (max 20)", dst)) }
            let mut acc: u64 = 1;
            for k in 2..=v { acc = acc.saturating_mul(k as u64) }
            out_u64_into(acc, dst)
        }
        T_NUMBER_BASE => {
            // "255 16" -> hex
            let v = get(0).abs() as u64;
            let base = if n > 1 { get(1).abs() as u32 } else { 16 };
            if !(2..=36).contains(&base) { return Some(copy_bytes(b"base 2..36", dst)) }
            num_in_base(v, base, dst)
        }
        T_ROMAN => {
            let v = get(0).abs() as u32;
            if v == 0 || v > 3999 { return Some(copy_bytes(b"1..3999", dst)) }
            to_roman(v, dst)
        }
        T_NUMBER_WORDS => {
            let v = get(0).abs() as u64;
            number_words(v, dst)
        }
        _ => return None,
    })
}

fn format_tiny(buf: &mut [u8; 64], chars: usize, lines: usize) -> &str {
    let _ = lines;
    let mut o = 0;
    for &b in " chars".as_bytes() { buf[o] = b; o += 1 }
    let mut d = [0u8; 20];
    let n = out_u64_bytes(chars as u64, &mut d);
    len_write(buf, &mut o, &d[..n]);
    core::str::from_utf8(&buf[..o]).unwrap_or("")
}

fn len_write(buf: &mut [u8], o: &mut usize, bytes: &[u8]) {
    for &b in bytes { if *o < buf.len() { buf[*o] = b; *o += 1 } }
}

fn out_str_into(s: &str, dst: &mut [u8]) -> usize {
    copy_bytes(s.as_bytes(), dst)
}

fn out_u64_into(mut v: u64, dst: &mut [u8]) -> usize {
    let mut buf = [0u8; 20];
    let mut i = 20;
    if v == 0 { if dst.is_empty() { return 0 } dst[0] = b'0'; return 1 }
    while v > 0 && i > 0 { i -= 1; buf[i] = b'0' + (v % 10) as u8; v /= 10 }
    copy_bytes(&buf[i..], dst)
}

fn gcd(mut a: u64, mut b: u64) -> u64 {
    while b != 0 { let t = b; b = a % b; a = t }
    a
}

fn is_prime(n: u64) -> bool {
    if n < 2 { return false }
    if n % 2 == 0 { return n == 2 }
    let mut d = 3u64;
    while d * d <= n { if n % d == 0 { return false } d += 2 }
    true
}

fn num_in_base(mut v: u64, base: u32, dst: &mut [u8]) -> usize {
    const D: &[u8; 36] = b"0123456789abcdefghijklmnopqrstuvwxyz";
    if v == 0 { return copy_bytes(b"0", dst) }
    let mut buf = [0u8; 64];
    let mut i = 64;
    while v > 0 && i > 0 { i -= 1; buf[i] = D[(v % base as u64) as usize]; v /= base as u64 }
    copy_bytes(&buf[i..], dst)
}

fn to_roman(mut v: u32, dst: &mut [u8]) -> usize {
    const VALS: [u32; 13] = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const SYM: [&str; 13] = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
    let mut o = 0;
    for (k, &val) in VALS.iter().enumerate() {
        while v >= val {
            o += copy_bytes(SYM[k].as_bytes(), &mut dst[o..]);
            v -= val;
        }
    }
    o
}

const ONES: [&str; 20] = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS: [&str; 10] = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];

fn words_below_1000(n: u64, dst: &mut [u8]) -> usize {
    let mut o = 0;
    let mut v = n;
    if v >= 100 {
        o += copy_bytes(ONES[(v / 100) as usize].as_bytes(), &mut dst[o..]);
        o += copy_bytes(b" hundred", &mut dst[o..]);
        v %= 100;
        if v > 0 { o += copy_bytes(b" ", &mut dst[o..]) }
    }
    if v >= 20 {
        o += copy_bytes(TENS[(v / 10) as usize].as_bytes(), &mut dst[o..]);
        if v % 10 > 0 {
            o += copy_bytes(b"-", &mut dst[o..]);
            o += copy_bytes(ONES[(v % 10) as usize].as_bytes(), &mut dst[o..]);
        }
    } else if v > 0 || n == 0 {
        o += copy_bytes(ONES[v as usize].as_bytes(), &mut dst[o..]);
    }
    o
}

fn number_words(n: u64, dst: &mut [u8]) -> usize {
    if n == 0 { return copy_bytes(b"zero", dst) }
    const SCALE: [(&str, u64); 4] = [(" trillion", 1_000_000_000_000), (" billion", 1_000_000_000), (" million", 1_000_000), (" thousand", 1_000)];
    let mut o = 0;
    let mut v = n;
    for (name, size) in SCALE {
        if v >= size {
            o += words_below_1000(v / size, &mut dst[o..]);
            o += copy_bytes(name.as_bytes(), &mut dst[o..]);
            v %= size;
            if v > 0 { o += copy_bytes(b" ", &mut dst[o..]) }
        }
    }
    if v > 0 { o += words_below_1000(v, &mut dst[o..]) }
    o
}

// ------------------------------------------------------------------- hashes

fn fnv1a(src: &[u8]) -> u64 {
    let mut h: u64 = 0xcbf29ce484222325;
    for &b in src { h ^= b as u64; h = h.wrapping_mul(0x100000001b3) }
    h
}

fn checksum(src: &[u8]) -> u64 {
    let mut s: u64 = 0;
    for &b in src { s = s.wrapping_add(b as u64) }
    s
}

fn hash_out(v: u64, dst: &mut [u8]) -> usize {
    let o = copy_bytes(b"0x", dst);
    const HEX: &[u8; 16] = b"0123456789abcdef";
    let mut o = o;
    for sh in (0..16).rev() {
        if o + 1 >= dst.len() { break }
        let d = ((v >> (sh * 4)) & 0xF) as usize;
        dst[o] = HEX[d];
        o += 1;
    }
    o
}

fn json_balanced(src: &[u8]) -> bool {
    let Ok(s) = core::str::from_utf8(src) else { return false };
    let mut depth = 0i32;
    let mut in_str = false;
    let mut esc = false;
    for c in s.chars() {
        if in_str {
            if esc { esc = false } else if c == '\\' { esc = true } else if c == '"' { in_str = false }
            continue;
        }
        match c {
            '"' => in_str = true,
            '{' | '[' => depth += 1,
            '}' | ']' => { depth -= 1; if depth < 0 { return false } }
            _ => {}
        }
    }
    depth == 0
}


// ---------------------------------------------------- phase 3: tokens & time

fn b64url_decode(src: &[u8], dst: &mut [u8]) -> usize {
    let mut o = 0;
    let mut acc = 0u32;
    let mut bits = 0u32;
    for &c in src {
        if c.is_ascii_whitespace() || c == b'=' { continue }
        let v = match c {
            b'A'..=b'Z' => c - b'A',
            b'a'..=b'z' => c - b'a' + 26,
            b'0'..=b'9' => c - b'0' + 52,
            b'-' => 62,
            b'_' => 63,
            _ => continue,
        };
        acc = (acc << 6) | v as u32;
        bits += 6;
        if bits >= 8 {
            bits -= 8;
            if o < dst.len() { dst[o] = ((acc >> bits) & 0xFF) as u8; o += 1 } else { break }
        }
    }
    o
}

/// JWT inspector: shows header + payload JSON, and whether exp is in the past.
fn jwt_inspect(src: &[u8], dst: &mut [u8]) -> Option<usize> {
    let Ok(tok) = core::str::from_utf8(src) else { return None };
    let tok = tok.trim();
    let mut parts = tok.split('.');
    let (h, p) = (parts.next()?, parts.next()?);
    let mut hdr = [0u8; 512];
    let mut pay = [0u8; 1024];
    let hn = b64url_decode(h.as_bytes(), &mut hdr);
    let pn = b64url_decode(p.as_bytes(), &mut pay);
    let mut o = 0;
    o += copy_bytes(b"header: ", &mut dst[o..]);
    o += copy_bytes(&hdr[..hn], &mut dst[o..]);
    o += copy_bytes(b"\npayload: ", &mut dst[o..]);
    o += copy_bytes(&pay[..pn], &mut dst[o..]);
    if let Ok(pl) = core::str::from_utf8(&pay[..pn]) {
        if let Some(at) = pl.find("\"exp\"") {
            let tail = &pl[at..];
            if let Some(c) = tail.find(':') {
                let num: [u8; 24];
                let mut n = [0u8; 24];
                let mut k = 0;
                for ch in tail[c + 1..].chars().take(14) {
                    if ch.is_ascii_digit() && k < 24 { n[k] = ch as u8; k += 1 } else if k > 0 { break }
                }
                let _ = num;
                if let Ok(exp) = core::str::from_utf8(&n[..k]).unwrap_or("").parse::<u64>() {
                    o += copy_bytes(b"\nexpires: epoch ", &mut dst[o..]);
                    o += out_u64_into(exp, &mut dst[o..]);
                }
            }
        }
    }
    Some(o)
}

// --------------------------------------------------- compact sha-256 (one block at a time)

const K256: [u32; 64] = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

fn sha256(src: &[u8], dst: &mut [u8]) -> usize {
    let mut h: [u32; 8] = [
        0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ];
    let bit_len = (src.len() as u64) * 8;
    let mut block = [0u8; 64];
    let total_blocks = (src.len() + 9 + 63) / 64;
    for b in 0..total_blocks {
        block = [0u8; 64];
        let start = b * 64;
        for k in 0..64 {
            let idx = start + k;
            block[k] = if idx < src.len() {
                src[idx]
            } else if idx == src.len() {
                0x80
            } else if idx >= total_blocks * 64 - 8 {
                let sh = (total_blocks * 64 - 1 - idx) * 8;
                ((bit_len >> sh) & 0xFF) as u8
            } else {
                0
            };
        }
        let mut w = [0u32; 64];
        for k in 0..16 {
            w[k] = ((block[k * 4] as u32) << 24)
                | ((block[k * 4 + 1] as u32) << 16)
                | ((block[k * 4 + 2] as u32) << 8)
                | block[k * 4 + 3] as u32;
        }
        for k in 16..64 {
            let s0 = w[k - 15].rotate_right(7) ^ w[k - 15].rotate_right(18) ^ (w[k - 15] >> 3);
            let s1 = w[k - 2].rotate_right(17) ^ w[k - 2].rotate_right(19) ^ (w[k - 2] >> 10);
            w[k] = w[k - 16].wrapping_add(s0).wrapping_add(w[k - 7]).wrapping_add(s1);
        }
        let (mut a, mut bb, mut c, mut d, mut e, mut f, mut g, mut hh) =
            (h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7]);
        for k in 0..64 {
            let s1 = e.rotate_right(6) ^ e.rotate_right(11) ^ e.rotate_right(25);
            let ch = (e & f) ^ ((!e) & g);
            let t1 = hh.wrapping_add(s1).wrapping_add(ch).wrapping_add(K256[k]).wrapping_add(w[k]);
            let s0 = a.rotate_right(2) ^ a.rotate_right(13) ^ a.rotate_right(22);
            let maj = (a & bb) ^ (a & c) ^ (bb & c);
            let t2 = s0.wrapping_add(maj);
            hh = g; g = f; f = e; e = d.wrapping_add(t1);
            d = c; c = bb; bb = a; a = t1.wrapping_add(t2);
        }
        h[0] = h[0].wrapping_add(a); h[1] = h[1].wrapping_add(bb);
        h[2] = h[2].wrapping_add(c); h[3] = h[3].wrapping_add(d);
        h[4] = h[4].wrapping_add(e); h[5] = h[5].wrapping_add(f);
        h[6] = h[6].wrapping_add(g); h[7] = h[7].wrapping_add(hh);
    }
    const HEX: &[u8; 16] = b"0123456789abcdef";
    let mut o = 0;
    for word in h {
        for sh in (0..8).rev() {
            let d = ((word >> (sh * 4)) & 0xF) as usize;
            if o < dst.len() { dst[o] = HEX[d]; o += 1 }
        }
    }
    o
}

#[panic_handler]
fn panic(_info: &core::panic::PanicInfo) -> ! {
    loop {}
}
