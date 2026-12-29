import { readFileSync } from "node:fs";
const bytes = readFileSync("target/wasm32-unknown-unknown/release/gm_core.wasm");
const { instance } = await WebAssembly.instantiate(bytes, {});
const x = instance.exports;
const mem = () => new Uint8Array(x.memory.buffer);
// the core is no_std: it never grows memory itself, the host does
const need = x.gm_mem_needed();
while (x.memory.buffer.byteLength < need) x.memory.grow(1);
const enc = new TextEncoder(), dec = new TextDecoder();

function run(id, text) {
  const inPtr = x.gm_in_ptr();
  mem().set(enc.encode(text), inPtr);
  const n = x.gm_run(id, enc.encode(text).length);
  if (!n) return { status: -1, out: "" };
  const view = mem().subarray(x.gm_out_ptr(), x.gm_out_ptr() + n);
  const status = view[0];
  const len = view[1] | (view[2] << 8) | (view[3] << 16) | (view[4] << 24);
  return { status, out: dec.decode(view.subarray(5, 5 + len)) };
}

console.log("version:", x.gm_version().toString(16), "| tools:", x.gm_tool_count());
console.log("upper:", run(2, "hello miii"));
console.log("unknown tool:", run(999, "x"));

// VFS round-trip: save a file, list it, read it back
const name = enc.encode("test.txt");
const data = enc.encode("hello from the core");
mem().set(name, 1000);
mem().set(data, 1100);
const idx = x.gm_vfs_save(1000, name.length, 1100, data.length, 1);
console.log("saved index:", idx, "count:", x.gm_vfs_count(), "find:", x.gm_vfs_find(1000, name.length));
const statPtr = x.gm_out_ptr();
const stLen = x.gm_vfs_stat(idx);
const stat = new DataView(x.memory.buffer, statPtr, stLen);
console.log("stat: index", stat.getUint32(0, true), "len", stat.getUint32(4, true), "kind", stat.getUint32(8, true));
const rn = x.gm_vfs_read(idx);
console.log("read back:", dec.decode(mem().subarray(statPtr, statPtr + rn)));
console.log("remove:", x.gm_vfs_remove(0), "count:", x.gm_vfs_count());
