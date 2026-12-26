/* Garage Miii — GMFS: the tiny virtual file system behind the desktop.
   Files a studio produces (converted images, PDF pages, extracted text, built PDFs)
   are saved here in IndexedDB, so they show up on the desktop, survive a reload and
   can be dragged straight into another app in another window.
   Everything stays in this browser profile — nothing is uploaded. */
(function () {
  "use strict";
  const DB = "garage-miii-fs";
  const STORE = "files";
  const FOLDER = "Desktop";
  const listeners = new Set();
  let dbp = null;
  let memory = new Map(); // fallback when IndexedDB is unavailable
  let persistent = true;

  const CH = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("gmfs-sync") : null;
  if (CH) CH.addEventListener("message", (e) => {
    const msg = e.data || {};
    if (msg.kind === "change") notify(msg.action, msg.id);
  });

  function notify(action, id) {
    listeners.forEach((fn) => { try { fn({ action, id }); } catch (err) { /* listener errors must not break saves */ } });
  }
  function broadcast(action, id) {
    if (CH) CH.postMessage({ kind: "change", action, id });
    notify(action, id);
  }

  function openDb() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      let req;
      try { req = indexedDB.open(DB, 1); } catch (err) { return reject(err); }
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) {
          const s = db.createObjectStore(STORE, { keyPath: "id" });
          s.createIndex("folder", "folder");
          s.createIndex("name", "name");
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
      req.onblocked = () => reject(new Error("IndexedDB blocked"));
    }).catch((err) => { persistent = false; return null; });
    return dbp;
  }

  function tx(mode, fn) {
    return openDb().then((db) => {
      if (!db) return null;
      return new Promise((resolve, reject) => {
        const t = db.transaction(STORE, mode);
        const store = t.objectStore(STORE);
        let out;
        try { out = fn(store); } catch (err) { reject(err); return; }
        t.oncomplete = () => resolve(out && out.result !== undefined ? out.result : out);
        t.onerror = () => reject(t.error);
        t.onabort = () => reject(t.error);
      });
    });
  }

  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const clean = (name) => String(name || "file").replace(/[\\/:*?"<>|]+/g, "-").trim().slice(0, 120) || "file";
  const baseOf = (name) => clean(name).replace(/\.[^.]+$/, "");

  /** Every stored file, newest first. Records include `blob`, `name`, `type`, `size`. */
  async function list(folder) {
    let rows;
    if (persistent) {
      rows = await tx("readonly", (s) => {
        const r = s.getAll();
        const box = { get result() { return r.result; } };
        return box;
      });
      rows = rows || [];
    } else {
      rows = [...memory.values()];
    }
    if (folder) rows = rows.filter((r) => r.folder === folder);
    return rows.sort((a, b) => b.created - a.created);
  }

  async function get(id) {
    if (!persistent) return memory.get(id) || null;
    return (await tx("readonly", (s) => { const r = s.get(id); const b = { get result() { return r.result; } }; return b; })) || null;
  }

  async function findByName(name, folder) {
    const rows = await list(folder);
    return rows.find((r) => r.name === name) || null;
  }

  /**
   * Save a Blob/File into the desktop folder. Same name in the same folder is replaced.
   * @returns {Promise<{id:string,name:string,folder:string,type:string,size:number,created:number,blob:Blob}>}
   */
  async function save(name, blobOrFile, folder) {
    const blob = blobOrFile instanceof Blob ? blobOrFile : new Blob([blobOrFile]);
    const f = folder || FOLDER;
    const finalName = clean(name);
    const existing = await findByName(finalName, f);
    if (existing) await remove(existing.id, { silent: true });
    const rec = {
      id: uid(),
      name: finalName,
      folder: f,
      type: blob.type || guessType(finalName),
      size: blob.size,
      created: Date.now(),
      blob,
    };
    if (persistent) {
      await tx("readwrite", (s) => { s.put(rec); });
    } else {
      memory.set(rec.id, rec);
    }
    broadcast(existing ? "update" : "add", rec.id);
    return rec;
  }

  async function remove(id, opts) {
    if (persistent) await tx("readwrite", (s) => { s.delete(id); });
    else memory.delete(id);
    if (!(opts && opts.silent)) broadcast("remove", id);
  }

  async function clear(folder) {
    const rows = await list(folder);
    for (const r of rows) await remove(r.id, { silent: true });
    broadcast("clear", null);
  }

  function guessType(name) {
    const ext = String(name).toLowerCase().split(".").pop();
    return {
      png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", avif: "image/avif",
      gif: "image/gif", pdf: "application/pdf", txt: "text/plain", json: "application/json",
    }[ext] || "application/octet-stream";
  }

  /** Build a real File (so native drag-and-drop can hand it to another app). */
  function toFile(rec) {
    return new File([rec.blob], rec.name, { type: rec.type || guessType(rec.name) });
  }

  /** Unique-ish name inside the folder: report.pdf, report-2.pdf, … */
  async function uniqueName(name, folder) {
    const rows = await list(folder || FOLDER);
    const taken = new Set(rows.map((r) => r.name));
    if (!taken.has(name)) return name;
    const base = baseOf(name), ext = (name.match(/\.[^.]+$/) || [""])[0];
    for (let i = 2; i < 500; i++) {
      const next = `${base}-${i}${ext}`;
      if (!taken.has(next)) return next;
    }
    return `${base}-${Date.now()}${ext}`;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  const fmtBytes = (n) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(n < 10240 ? 1 : 0)} KB` : `${(n / 1048576).toFixed(2)} MB`);

  window.GMFS = { FOLDER, list, get, save, remove, clear, uniqueName, toFile, subscribe, fmtBytes, guessType, get persistent() { return persistent; } };
})();
