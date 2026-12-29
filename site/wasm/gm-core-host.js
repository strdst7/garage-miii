/* Garage Miii OS core — host glue for site/wasm/gm-core.wasm
 *
 * ONE WebAssembly module owns the virtual file system and runs the tools. Every
 * surface on the site talks to this same instance, so a file dropped into My
 * Files can be processed by any tool without copying it between containers:
 *
 *   GM_CORE.vfs.save("a.txt", bytes)   → { name, size, kind }
 *   GM_CORE.run("word-count", text)    → string result
 *   GM_CORE.vfs.list()                 → [{ name, size }]
 *
 * Loaded lazily: the module is only fetched the first time a tool or My Files
 * needs it, so the desktop still paints instantly.
 */
(function () {
  "use strict";

  /* slug -> numeric id inside gm_core.wasm (must match core/src/lib.rs) */
  var TOOLS = {
    "uppercase": 2, "lowercase": 3, "title-case": 4, "sentence-case": 5,
    "reverse-lines": 6, "sort-lines": 7, "remove-duplicate-lines": 8, "trim-whitespace": 9,
    "remove-extra-spaces": 10, "remove-empty-lines": 11, "shuffle-lines": 12,
    "slug-generator": 16, "snake-case": 17, "kebab-case": 18, "camel-case": 19,
    "pascal-case": 20, "constant-case": 21, "dot-case": 22,
    "base64": 23, "base64-decode": 24, "hex-encoder": 25, "hex-decoder": 26,
    "rot13": 27, "morse-code": 28, "lorem-ipsum": 30, "reverse-lines-text": 31,
    "strip-html-tags": 32, "html-entities": 33, "html-decode": 34,
    "json-minifier": 35, "json-formatter": 36, "json-sort-keys": 37,
    "csv-to-json": 39, "json-to-csv": 40, "csv-to-tsv": 41, "tsv-to-csv": 42,
    "find-replace": 43, "url-encoder": 45, "url-decoder": 46,
    "password-generator": 59, "uuid-generator": 60, "text-mask": 61,
    "diff-checker": 62, "unicode-escape": 63, "unicode-escape-decode": 64,
    "binary-encoder": 65, "octal-encoder": 67,
    "json-validator": 38, "word-counter": 13, "character-counter": 14, "line-counter": 15,
    "number-base-converter": 47, "roman-numerals": 48, "number-to-words": 49,
    "percentage-calculator": 50, "average-calculator": 51, "gcd-lcm": 52, "prime-checker": 53,
    "factorial-calculator": 54, "statistics-calculator": 55, "percentile-calculator": 56,
    "hash-generator": 57, "file-hash": 58, "jwt-decoder": 69, "jwt-inspect": 69, "hash-generator-sha256": 70
  };

  var state = { inst: null, loading: null, mem: null };
  var enc = new TextEncoder();
  var dec = new TextDecoder();

  function url(p) {
    var base = (typeof window !== "undefined" && window.__GM_BASE__) || "/";
    return base.replace(/\/$/, "") + "/" + p.replace(/^\//, "");
  }

  function load() {
    if (state.inst) return Promise.resolve(state.inst);
    if (state.loading) return state.loading;
    state.loading = fetch(url("wasm/gm-core.wasm"))
      .then(function (r) {
        if (!r.ok) throw new Error("gm-core.wasm " + r.status);
        return r.arrayBuffer();
      })
      .then(function (buf) {
        return WebAssembly.instantiate(buf, {});
      })
      .then(function (res) {
        var x = res.instance.exports;
        // no_std core: the host owns memory growth
        var need = x.gm_mem_needed();
        while (x.memory.buffer.byteLength < need) x.memory.grow(1);
        state.inst = x;
        return x;
      })
      .catch(function (err) {
        state.loading = null;
        throw err;
      });
    return state.loading;
  }

  function mem() {
    return new Uint8Array(state.inst.memory.buffer);
  }

  /* ---- one-shot call: copy input in, run, read the framed output out ---- */
  function runSync(id, bytes) {
    var x = state.inst;
    var inPtr = x.gm_in_ptr();
    var cap = x.gm_in_cap();
    if (bytes.length > cap) throw new Error("input too large for the core (" + bytes.length + " > " + cap + ")");
    mem().set(bytes, inPtr);
    var n = x.gm_run(id, bytes.length);
    if (!n) return "";
    var out = mem();
    var p = x.gm_out_ptr();
    var status = out[p];
    var len = out[p + 1] | (out[p + 2] << 8) | (out[p + 3] << 16) | (out[p + 4] << 24);
    var payload = out.slice(p + 5, p + 5 + len);
    if (status !== 0) {
      throw new Error(dec.decode(payload) || "core error " + status);
    }
    return dec.decode(payload);
  }

  function idOf(tool) {
    if (typeof tool === "number") return tool;
    var id = TOOLS[tool];
    if (id === undefined) throw new Error("tool not in the core yet: " + tool);
    return id;
  }

  /* ------------------------------- public API ------------------------------- */
  var GM_CORE = {
    ready: load,
    tools: Object.keys(TOOLS),

    has: function (tool) {
      return typeof tool === "number" ? true : TOOLS[tool] !== undefined;
    },

    /* Run a tool over text (or bytes). Returns a string. */
    run: function (tool, input) {
      var bytes = typeof input === "string" ? enc.encode(input) : input;
      return load().then(function () {
        return runSync(idOf(tool), bytes);
      });
    },

    /* Same, for callers that already awaited ready(). */
    runNow: function (tool, input) {
      var bytes = typeof input === "string" ? enc.encode(input) : input;
      return runSync(idOf(tool), bytes);
    },

    vfs: {
      /* Save bytes under a name. The core copies them into its own memory. */
      save: function (name, bytes) {
        return load().then(function (x) {
          var nb = enc.encode(name);
          var namePtr = x.gm_in_ptr() + x.gm_in_cap() - nb.length - 1;
          var dataPtr = x.gm_in_ptr();
          var m = mem();
          m.set(nb, namePtr);
          m.set(bytes, dataPtr);
          var idx = x.gm_vfs_save(namePtr, nb.length, dataPtr, bytes.length, 1);
          if (idx === 0xffffffff) throw new Error("core VFS is full");
          return { name: name, size: bytes.length, index: idx };
        });
      },
      /* Save a File/Blob straight from a drop or a file input. */
      saveFile: function (file) {
        return file.arrayBuffer().then(function (buf) {
          return GM_CORE.vfs.save(file.name, new Uint8Array(buf));
        });
      },
      list: function () {
        return load().then(function (x) {
          var n = x.gm_vfs_count();
          var out = [];
          for (var i = 0; i < n; i++) {
            var len = x.gm_vfs_stat(i);
            if (!len) continue;
            var dv = new DataView(x.memory.buffer, x.gm_out_ptr(), len);
            var nameLen = dv.getUint32(16, true);
            var namePtr = dv.getUint32(12, true);
            var name = dec.decode(mem().slice(namePtr, namePtr + nameLen));
            out.push({ index: i, name: name, size: dv.getUint32(4, true), kind: dv.getUint32(8, true) });
          }
          return out;
        });
      },
      read: function (index) {
        return load().then(function (x) {
          var n = x.gm_vfs_read(index);
          var p = x.gm_out_ptr();
          return mem().slice(p, p + n);
        });
      },
      readText: function (index) {
        return GM_CORE.vfs.read(index).then(function (b) {
          return dec.decode(b);
        });
      },
      remove: function (index) {
        return load().then(function (x) {
          return !!x.gm_vfs_remove(index);
        });
      },
      clear: function () {
        return load().then(function (x) {
          x.gm_vfs_clear();
          return true;
        });
      }
    },

    /* Run a tool on a file already inside the core, returning text. */
    runOn: function (tool, index) {
      return GM_CORE.vfs.read(index).then(function (bytes) {
        return load().then(function () {
          return runSync(idOf(tool), bytes);
        });
      });
    },

    info: function () {
      return load().then(function (x) {
        return {
          version: ((x.gm_version() >> 8) & 0xff) + "." + (x.gm_version() & 0xff),
          tools: x.gm_tool_count(),
          memory: x.memory.buffer.byteLength,
          vfs: x.gm_vfs_count()
        };
      });
    }
  };

  window.GM_CORE = GM_CORE;
})();
