import{J as g}from"./vendor-jszip.B5yEc9pG.js";import{c as j,s as w,d as S,a as $,e as m,f,r as b,i as x}from"./BaseLayout.astro_astro_type_script_index_0_lang.BOiM0JWs.js";function A(e){const n=Array.from(e.slice(0,12),d=>d.toString(16).padStart(2,"0")).join("").toUpperCase();if(n.startsWith("89504E470D0A1A0A"))return{type:"PNG Image",mime:"image/png",ext:".png"};if(n.startsWith("FFD8FF"))return{type:"JPEG Image",mime:"image/jpeg",ext:".jpg"};if(n.startsWith("47494638"))return{type:"GIF Image",mime:"image/gif",ext:".gif"};if(n.startsWith("25504446"))return{type:"PDF Document",mime:"application/pdf",ext:".pdf"};if(n.startsWith("504B0304"))return{type:"ZIP / Office Archive (PKZIP)",mime:"application/zip",ext:".zip"};if(n.startsWith("52494646")&&n.slice(16,24)==="57454250")return{type:"WebP Image",mime:"image/webp",ext:".webp"};if(n.startsWith("52494646")&&n.slice(16,24)==="57415645")return{type:"WAV Audio",mime:"audio/wav",ext:".wav"};if(n.startsWith("494433")||n.startsWith("FFFB"))return{type:"MP3 Audio",mime:"audio/mpeg",ext:".mp3"};if(n.startsWith("1A45DFA3"))return{type:"WebM / Matroska Video",mime:"video/webm",ext:".webm"};if(n.slice(8,16)==="66747970")return{type:"MP4 / ISO Base Media",mime:"video/mp4",ext:".mp4"};if(n.startsWith("1F8B"))return{type:"GZIP Compressed Archive",mime:"application/gzip",ext:".gz"};if(n.startsWith("7F454C46"))return{type:"ELF Executable",mime:"application/x-elf",ext:".elf"};if(n.startsWith("0061736D"))return{type:"WebAssembly Binary",mime:"application/wasm",ext:".wasm"};if(n.startsWith("53514C697465"))return{type:"SQLite 3 Database",mime:"application/vnd.sqlite3",ext:".sqlite"};const s=new TextDecoder("utf-8",{fatal:!1}).decode(e.slice(0,256)).trim();return s.startsWith("<svg")?{type:"SVG Vector Image",mime:"image/svg+xml",ext:".svg"}:s.startsWith("{")||s.startsWith("[")?{type:"JSON Text",mime:"application/json",ext:".json"}:s.startsWith("<?xml")||s.startsWith("<!DOCTYPE html")||s.startsWith("<html")?{type:"HTML / XML Document",mime:"text/html",ext:".html"}:{type:"Plain Text / Binary Stream",mime:"application/octet-stream",ext:""}}async function k(e){const n=new Uint8Array(await crypto.subtle.digest("SHA-256",e));return Array.from(n,s=>s.toString(16).padStart(2,"0")).join("")}function z(e){const n=e.preset.tab==="create",s=[];e.root.innerHTML=`
    <div class="jk-panel">
      <div class="jk-tabs">
        <button type="button" class="jk-tab ${n?"":"is-active"}" data-tab="extract">Extract & Browse ZIP</button>
        <button type="button" class="jk-tab ${n?"is-active":""}" data-tab="create">Create ZIP Archive</button>
      </div>
      <div data-pane="extract" ${n?"hidden":""}>
        <div data-ex-drop></div>
        <div data-ex-list class="jk-stack"></div>
      </div>
      <div data-pane="create" ${n?"":"hidden"}>
        <div data-cr-drop></div>
        <div class="jk-row" style="margin-top:12px">
          <input class="jk-input" data-zip-name value="garage-miii-archive.zip" style="max-width:260px" />
          <button type="button" class="jk-btn jk-btn--primary" data-make-zip>Download ZIP</button>
          <button type="button" class="jk-btn jk-btn--ghost" data-clear-zip>Clear list</button>
        </div>
        <div data-cr-list class="jk-stack"></div>
      </div>
    </div>
  `,e.root.querySelectorAll("[data-tab]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.tab;e.root.querySelectorAll("[data-tab]").forEach(i=>i.classList.toggle("is-active",i===t)),e.root.querySelectorAll("[data-pane]").forEach(i=>i.hidden=i.dataset.pane!==a)})});const d=e.root.querySelector("[data-ex-list]"),c=async t=>{try{const a=await g.loadAsync(t),i=Object.values(a.files).filter(l=>!l.dir);d.innerHTML=`<div class="jk-status">Archive <strong>${m(t.name)}</strong>: ${i.length} files (${f(t.size)})</div>`,i.forEach(l=>{const p=document.createElement("div");p.className="jk-file-row",p.innerHTML=`<span class="jk-mono">${m(l.name)}</span><button type="button" class="jk-btn jk-btn--secondary jk-btn--sm">Extract</button>`,p.querySelector("button").addEventListener("click",async()=>{const u=await l.async("blob");S(u,l.name.split("/").pop()||"file")}),d.appendChild(p)})}catch{w("Could not open ZIP archive","err")}};e.root.querySelector("[data-ex-drop]").appendChild(j({title:"Drop a .zip archive to browse & extract",subtitle:"Inspect contents and extract individual files locally",accept:".zip,application/zip",sampleLabel:"Try sample ZIP",onFiles:t=>c(t[0]),onSample:async()=>{const t=new g;t.file("README.txt",`Welcome to Garage Miii — 100% browser-local ZIP archive!
`),t.file("data/metrics.json",JSON.stringify({tools:563,uploads:0},null,2));const a=await t.generateAsync({type:"blob"});c(new File([a],"garage-miii-sample.zip",{type:"application/zip"}))}}));const o=e.root.querySelector("[data-cr-list]"),r=()=>{o.innerHTML=s.length?s.map((t,a)=>`<div class="jk-file-row"><span>${m(t.name)} (${f(t.size)})</span><button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-rm="${a}">Remove</button></div>`).join(""):'<p class="jk-muted">No files queued yet.</p>',o.querySelectorAll("[data-rm]").forEach(t=>{t.addEventListener("click",()=>{s.splice(Number(t.dataset.rm),1),r()})})};e.root.querySelector("[data-cr-drop]").appendChild(j({title:"Drop multiple files to package into a ZIP",subtitle:"Compressed locally in your browser with DEFLATE",multiple:!0,sampleLabel:"Add sample files",onFiles:t=>{s.push(...t),r()},onSample:()=>{s.push(new File(["Hello from Garage Miii"],"hello.txt",{type:"text/plain"}),new File(['{"local":true}'],"config.json",{type:"application/json"})),r()}})),e.root.querySelector("[data-make-zip]").addEventListener("click",async()=>{if(!s.length)return w("Add at least one file first","err");const t=new g;for(const l of s)t.file(l.name,l);const a=await t.generateAsync({type:"blob",compression:"DEFLATE"}),i=e.root.querySelector("[data-zip-name]").value.trim()||"archive.zip";S(a,i.endsWith(".zip")?i:`${i}.zip`)}),e.root.querySelector("[data-clear-zip]").addEventListener("click",()=>{s.length=0,r()}),r(),$().then(t=>{t&&(!n&&(t.name.toLowerCase().endsWith(".zip")||t.type.includes("zip"))?c(t):(s.push(t),r()))})}function L(e){const n=e.impl==="hex-viewer";e.root.innerHTML='<div class="jk-panel"><div data-drop></div><div data-out class="jk-stack" style="margin-top:14px"></div></div>';const s=e.root.querySelector("[data-out]"),d=async c=>{try{const o=await b(c),r=new Uint8Array(o),t=A(r),a=await k(o),i=Math.min(r.length,n?4096:512),l=[];for(let p=0;p<i;p+=16){const u=r.slice(p,p+16),y=Array.from(u,h=>h.toString(16).padStart(2,"0")).join(" ").padEnd(47," "),v=Array.from(u,h=>h>=32&&h<=126?String.fromCharCode(h):".").join("");l.push(`${p.toString(16).padStart(8,"0")}  ${y}  |${v}|`)}s.innerHTML=`
        <div class="jk-stats">
          <div class="jk-stat"><span>File Name</span><strong>${m(c.name)}</strong></div>
          <div class="jk-stat"><span>Detected Type</span><strong>${m(t.type)}</strong></div>
          <div class="jk-stat"><span>Size</span><strong>${f(c.size)}</strong></div>
          <div class="jk-stat"><span>Declared MIME</span><strong>${m(c.type||"unknown")}</strong></div>
        </div>
        <div class="jk-field">
          <div class="jk-row-between"><span>SHA-256 Checksum</span><button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-copy-sha>Copy SHA-256</button></div>
          <input class="jk-input jk-mono" readonly value="${a}" />
        </div>
        <div class="jk-field">
          <span>Hex & ASCII Dump (first ${i} of ${r.length} bytes)</span>
          <pre class="jk-code-pre">${m(l.join(`
`))}</pre>
        </div>
      `,s.querySelector("[data-copy-sha]").addEventListener("click",()=>x(a,"Copied SHA-256"))}catch{w("Could not read file bytes","err")}};e.root.querySelector("[data-drop]").appendChild(j({title:n?"Drop any file to inspect raw Hex & ASCII bytes":"Drop any file to inspect signature, MIME & SHA-256",subtitle:"Reads magic bytes locally without trusting file extensions",sampleLabel:"Inspect sample file",onFiles:c=>d(c[0]),onSample:()=>d(new File([new Uint8Array([137,80,78,71,13,10,26,10,...new TextEncoder().encode("Garage Miii magic header sample!")])],"sample-header.png",{type:"image/png"}))})),$().then(c=>{c&&d(c)})}function E(e){const n=e.impl;let s=[];e.root.innerHTML=`
    <div class="jk-panel">
      <div data-drop></div>
      ${n==="batch-rename"?`<div class="jk-grid-3" style="margin-top:14px">
              <label class="jk-field"><span>Prefix</span><input class="jk-input" data-prefix value="item-" /></label>
              <label class="jk-field"><span>Find text</span><input class="jk-input" data-find placeholder="old" /></label>
              <label class="jk-field"><span>Replace with</span><input class="jk-input" data-repl placeholder="new" /></label>
            </div>
            <div class="jk-row"><button type="button" class="jk-btn jk-btn--primary" data-dl-renamed>Download Renamed ZIP</button></div>`:""}
      <div data-out class="jk-stack" style="margin-top:14px"></div>
    </div>
  `;const d=e.root.querySelector("[data-out]"),c=async()=>{if(s.length){if(n==="file-size-analyzer"){const o=s.reduce((a,i)=>a+i.size,0)||1,r=[...s].sort((a,i)=>i.size-a.size),t=new Map;for(const a of s){const i=a.name.includes(".")?a.name.split(".").pop().toLowerCase():"no-ext",l=t.get(i)||{count:0,bytes:0};l.count++,l.bytes+=a.size,t.set(i,l)}d.innerHTML=`
        <div class="jk-stats">
          <div class="jk-stat"><span>Files</span><strong>${s.length}</strong></div>
          <div class="jk-stat"><span>Total Size</span><strong>${f(o)}</strong></div>
          <div class="jk-stat"><span>File Types</span><strong>${t.size}</strong></div>
        </div>
        ${r.map(a=>{const i=Math.max(2,Math.round(a.size/o*100));return`<div class="jk-bar-item">
              <div class="jk-row-between"><span class="jk-mono">${m(a.name)}</span><strong>${f(a.size)} (${i}%)</strong></div>
              <div class="jk-bar-track"><div class="jk-bar-fill" style="width:${i}%"></div></div>
            </div>`}).join("")}
      `;return}if(n==="duplicate-files"){const o=new Map;for(const t of s){const a=await k(await b(t)),i=o.get(a)||[];i.push(t),o.set(a,i)}const r=[...o.entries()].filter(([,t])=>t.length>1);d.innerHTML=`
        <div class="jk-stats">
          <div class="jk-stat"><span>Scanned</span><strong>${s.length}</strong></div>
          <div class="jk-stat"><span>Unique Hashes</span><strong>${o.size}</strong></div>
          <div class="jk-stat"><span>Duplicate Groups</span><strong>${r.length}</strong></div>
        </div>
        ${r.length?r.map(([t,a])=>`<div class="jk-card-sm"><strong>SHA-256: <code>${t.slice(0,16)}...</code> (${a.length} identical copies, ${f(a[0].size)})</strong><ul>${a.map(i=>`<li>${m(i.name)}</li>`).join("")}</ul></div>`).join(""):'<p class="jk-status">No duplicate files found — every file has a unique SHA-256 hash.</p>'}
      `;return}if(n==="file-compare"){if(s.length<2){d.innerHTML='<p class="jk-status">Drop 2 files to compare byte-for-byte SHA-256 and binary differences.</p>';return}const[o,r]=s,[t,a]=[new Uint8Array(await b(o)),new Uint8Array(await b(r))],[i,l]=[await k(t.buffer),await k(a.buffer)];let p=Math.abs(t.length-a.length);const u=Math.min(t.length,a.length);let y=-1;for(let v=0;v<u;v++)t[v]!==a[v]&&(y<0&&(y=v),p++);d.innerHTML=`
        <div class="jk-stats">
          <div class="jk-stat"><span>Match</span><strong>${i===l?"100% IDENTICAL":"DIFFERENT"}</strong></div>
          <div class="jk-stat"><span>Differing Bytes</span><strong>${p.toLocaleString()}</strong></div>
          <div class="jk-stat"><span>First Diff Offset</span><strong>${y>=0?"0x"+y.toString(16):"None"}</strong></div>
        </div>
        <div class="jk-card-sm jk-mono">
          <div>A: ${m(o.name)} (${f(o.size)}) — ${i.slice(0,24)}...</div>
          <div>B: ${m(r.name)} (${f(r.size)}) — ${l.slice(0,24)}...</div>
        </div>
      `;return}if(n==="batch-rename"){const o=e.root.querySelector("[data-prefix]").value,r=e.root.querySelector("[data-find]").value,t=e.root.querySelector("[data-repl]").value,a=s.map((i,l)=>{let p=i.name;return r&&(p=p.split(r).join(t)),p=`${o}${String(l+1).padStart(2,"0")}-${p}`,{file:i,next:p}});d.innerHTML=a.map(i=>`<div class="jk-file-row jk-mono"><span>${m(i.file.name)}</span><strong>-> ${m(i.next)}</strong></div>`).join("")}}};n==="batch-rename"&&(["[data-prefix]","[data-find]","[data-repl]"].forEach(o=>{e.root.querySelector(o).addEventListener("input",c)}),e.root.querySelector("[data-dl-renamed]").addEventListener("click",async()=>{if(!s.length)return w("Drop files first","err");const o=e.root.querySelector("[data-prefix]").value,r=e.root.querySelector("[data-find]").value,t=e.root.querySelector("[data-repl]").value,a=new g;s.forEach((l,p)=>{let u=l.name;r&&(u=u.split(r).join(t)),a.file(`${o}${String(p+1).padStart(2,"0")}-${u}`,l)});const i=await a.generateAsync({type:"blob"});S(i,"renamed-files.zip")})),e.root.querySelector("[data-drop]").appendChild(j({title:`Drop multiple files for ${e.toolName}`,subtitle:n==="file-compare"?"Drop 2 files together or one at a time to compare byte-for-byte":"Processed completely locally in browser memory",multiple:!0,sampleLabel:"Try sample files",onFiles:o=>{n==="file-compare"?s=[...s,...o].slice(-2):s=o,c()},onSample:()=>{s=n==="file-compare"?[new File([`Garage Miii local config v1
max_uploads=0
mode=strict
`],"config-v1.ini",{type:"text/plain"}),new File([`Garage Miii local config v2
max_uploads=0
mode=strict
`],"config-v2.ini",{type:"text/plain"})]:[new File(["Same content payload for duplicate check"],"report-v1.txt",{type:"text/plain"}),new File(["Same content payload for duplicate check"],"report-v1-copy.txt",{type:"text/plain"}),new File(["Different larger content payload ".repeat(80)],"dataset-final.csv",{type:"text/csv"})],c()}})),$().then(o=>{o&&(s=[o],c())})}function M(e){e.impl==="zip-tool"?z(e):e.impl==="file-inspector"||e.impl==="hex-viewer"?L(e):E(e)}export{M as mount};
