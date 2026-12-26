import{d as K}from"./vendor-diff.SELG1YgQ.js";import{j as Q,a as Z,n as z,e as N,S as D,s as F,k as P,o as X,i as x,c as Y,f as _}from"./BaseLayout.astro_astro_type_script_index_0_lang.BOiM0JWs.js";function A(t,d=",",r=!1){const h=[];let s=[],n="",w=!1;for(let O=0;O<t.length;O++){const y=t[O],$=t[O+1];w?y==='"'&&$==='"'?(n+='"',O++):y==='"'?w=!1:n+=y:y==='"'?w=!0:y===d?(s.push(n),n=""):y===`
`||y==="\r"&&$===`
`?(y==="\r"&&O++,s.push(n),h.push(s),s=[],n=""):y!=="\r"&&(n+=y)}return(n.length||s.length)&&(s.push(n),h.push(s)),r?h:h.filter(O=>O.some(y=>y.trim().length>0))}function H(t,d=","){return t.map(r=>r.map(h=>{const s=String(h??"");return s.includes(d)||s.includes('"')||s.includes(`
`)?`"${s.replace(/"/g,'""')}"`:s}).join(d)).join(`
`)}function tt(t,d="Root"){const r=[],h=(n,w)=>{if(n===null)return"null";if(Array.isArray(n)){if(!n.length)return"unknown[]";const O=[...new Set(n.slice(0,10).map(y=>h(y,`${w}Item`)))];return O.length===1?`${O[0]}[]`:`(${O.join(" | ")})[]`}if(typeof n=="object"){const O=w.replace(/[^a-zA-Z0-9]/g,"").replace(/^./,$=>$.toUpperCase())||"Item",y=Object.entries(n).map(([$,M])=>`  ${/^[a-zA-Z_$][\w$]*$/.test($)?$:JSON.stringify($)}: ${h(M,$)};`);return r.push(`export interface ${O} {
${y.join(`
`)}
}`),O}return typeof n},s=h(t,d);return r.length?[...new Set(r)].reverse().join(`

`):`export type ${d} = ${s};`}function U(t,d="",r={}){if(t&&typeof t=="object"&&!Array.isArray(t))for(const[h,s]of Object.entries(t)){const n=d?`${d}.${h}`:h;s&&typeof s=="object"&&!Array.isArray(s)?U(s,n,r):r[n]=s}else r[d||"value"]=t;return r}function et(t){const d={};for(const[r,h]of Object.entries(t)){const s=r.split(".");let n=d;for(let w=0;w<s.length-1;w++)(typeof n[s[w]]!="object"||!n[s[w]])&&(n[s[w]]={}),n=n[s[w]];n[s[s.length-1]]=h}return d}function at(t){let d=!1,r=!1;for(let h=0;h<t.length;h++){const s=t[h];if(s==='"'&&!r&&t[h-1]!=="\\")d=!d;else if(s==="'"&&!d)r=!r;else if(s==="#"&&!d&&!r)return t.slice(0,h)}return t}function st(t){const d={};let r=d;for(const h of t.split(/\r?\n/)){const s=at(h).trim();if(!s)continue;const n=s.match(/^\[([^\]]+)\]$/);if(n){r=d;for(const M of n[1].split(".").map(I=>I.trim()))(!r[M]||typeof r[M]!="object")&&(r[M]={}),r=r[M];continue}const w=s.indexOf("=");if(w<1)continue;const O=s.slice(0,w).trim().replace(/^["']|["']$/g,""),y=s.slice(w+1).trim();let $=y;if(y==="true")$=!0;else if(y==="false")$=!1;else if(/^-?\d+(\.\d+)?$/.test(y))$=Number(y);else if(y.startsWith('"')&&y.endsWith('"')||y.startsWith("[")&&y.endsWith("]"))try{$=JSON.parse(y)}catch{$=y.slice(1,-1)}else y.startsWith("'")&&y.endsWith("'")&&($=y.slice(1,-1));r[O]=$}return d}function W(t,d=""){const r=[],h=[];for(const[s,n]of Object.entries(t))n&&typeof n=="object"&&!Array.isArray(n)?h.push([d?`${d}.${s}`:s,n]):r.push(`${s} = ${JSON.stringify(n)}`);for(const[s,n]of h)r.push("",`[${s}]`,W(n,s));return r.join(`
`).trim()}function B(t,d="root"){if(t===null||typeof t!="object")return`<div class="jk-tree-node"><span class="jk-mono">${N(d)}: <strong>${N(JSON.stringify(t))}</strong></span></div>`;const r=Array.isArray(t)?t.map((s,n)=>[String(n),s]):Object.entries(t),h=Array.isArray(t)?`${d} [${r.length}]`:`${d} {${r.length}}`;return`<details class="jk-tree-node" open><summary class="jk-mono">${N(h)}</summary>${r.map(([s,n])=>B(n,s)).join("")}</details>`}async function rt(t){const{impl:d,preset:r}=t,h=Q(),s=await Z(),n=h||(s?await z(s).catch(()=>null):null);if(d==="csv-studio"||d==="csv-convert"){const b=r.mode==="validate",g=String(r.tab||(d==="csv-convert"&&!b?"convert":"table")),S=r.from==="tsv",u=r.to==="tsv";t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-tabs">
          <button type="button" class="jk-tab ${g==="table"?"is-active":""}" data-t="table">Table & Clean</button>
          <button type="button" class="jk-tab ${g==="columns"?"is-active":""}" data-t="columns">Column Profile</button>
          <button type="button" class="jk-tab ${g==="chart"?"is-active":""}" data-t="chart">Instant Bar Chart</button>
          <button type="button" class="jk-tab ${g==="convert"?"is-active":""}" data-t="convert">Delimiter / Export</button>
        </div>
        <div class="jk-row">
          <label class="jk-field" style="width:160px"><span>Input Delimiter</span><select class="jk-select" data-in-d><option value="," ${S?"":"selected"}>Comma (,)</option><option value="	" ${S?"selected":""}>Tab (TSV)</option><option value=";">Semicolon (;)</option></select></label>
          <label class="jk-field" style="width:160px"><span>Output Delimiter</span><select class="jk-select" data-out-d><option value="," ${u?"":"selected"}>Comma (CSV)</option><option value="	" ${u?"selected":""}>Tab (TSV)</option><option value=";">Semicolon (;)</option></select></label>
          <label class="jk-btn jk-btn--ghost jk-btn--sm" style="align-self:end;cursor:pointer">Upload CSV/TSV<input type="file" accept=".csv,.tsv,.txt,text/csv" class="sr-only" data-up /></label>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-dedupe style="align-self:end">Remove Duplicates</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-trim style="align-self:end">Trim Cells</button>
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-dl style="align-self:end">Download</button>
        </div>
        <textarea class="jk-textarea jk-mono" rows="6" data-csv style="margin-top:10px">${N(n||(S?D.replace(/,/g,"	"):D))}</textarea>
        <div class="jk-stats" data-stats></div>
        ${b?'<div class="jk-status" data-val-msg style="margin-bottom:10px"></div>':""}
        <div data-view></div>
      </div>
    `;let p=g;const j=t.root.querySelector("[data-csv]"),i=t.root.querySelector("[data-in-d]"),l=t.root.querySelector("[data-out-d]"),c=t.root.querySelector("[data-stats]"),m=t.root.querySelector("[data-view]"),f=t.root.querySelector("[data-val-msg]"),v=()=>{const a=A(j.value,i.value),e=a[0]||[],o=a.slice(1),L=o.reduce((k,E)=>k+E.filter(J=>!J.trim()).length,0),q=o.filter(k=>k.length!==e.length).length;if(c.innerHTML=`
        <div class="jk-stat"><span>Rows</span><strong>${o.length}</strong></div>
        <div class="jk-stat"><span>Columns</span><strong>${e.length}</strong></div>
        <div class="jk-stat"><span>Empty Cells</span><strong>${L}</strong></div>
        <div class="jk-stat"><span>Ragged Rows</span><strong>${q}</strong></div>
      `,f){const k=e.length-new Set(e).size;f.textContent=q===0&&k===0&&e.length>0?`Valid delimited table: ${o.length} rows × ${e.length} columns with consistent column widths.`:`Validation warning: ${q} row(s) have mismatched column counts; ${k} duplicate header(s).`}if(p==="table")m.innerHTML=`<div class="jk-table-wrap"><table class="jk-table"><thead><tr>${e.map(k=>`<th>${N(k)}</th>`).join("")}</tr></thead><tbody>${o.slice(0,100).map(k=>`<tr>${e.map((E,J)=>`<td>${N(k[J]??"")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;else if(p==="columns")m.innerHTML=`<div class="jk-table-wrap"><table class="jk-table"><thead><tr><th>Column</th><th>Non-Empty</th><th>Unique</th><th>Numeric Sum</th></tr></thead><tbody>${e.map((k,E)=>{const R=o.map(C=>(C[E]||"").trim()).filter(Boolean),T=R.map(Number).filter(C=>Number.isFinite(C)),V=T.length?T.reduce((C,G)=>C+G,0).toLocaleString(void 0,{maximumFractionDigits:2}):"—";return`<tr><td><strong>${N(k)}</strong></td><td>${R.length}/${o.length}</td><td>${new Set(R).size}</td><td class="jk-mono">${V}</td></tr>`}).join("")}</tbody></table></div>`;else if(p==="chart"){const k=e.findIndex((T,V)=>V>0&&o.some(C=>Number.isFinite(Number(C[V])))),E=k>=0?k:e.length-1,J=o.slice(0,16).map(T=>({label:T[0]||"",val:Number(T[E])||0})),R=Math.max(1,...J.map(T=>T.val));m.innerHTML=`<div class="jk-card-sm"><p><strong>${N(e[E]||"Values")} by ${N(e[0]||"Row")}</strong></p><div class="jk-stack">${J.map(T=>`<div class="jk-bar-item"><div class="jk-row-between"><span>${N(T.label)}</span><strong class="jk-mono">${T.val.toLocaleString()}</strong></div><div class="jk-bar-track"><div class="jk-bar-fill" style="width:${Math.max(2,Math.round(T.val/R*100))}%"></div></div></div>`).join("")}</div></div>`}else{const k=A(j.value,i.value,!0),E=H(k,l.value);m.innerHTML=`<div class="jk-row" style="margin-bottom:8px"><button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-copy-conv>Copy Converted</button></div><textarea class="jk-textarea jk-mono" rows="8" readonly>${N(E)}</textarea>`,m.querySelector("[data-copy-conv]")?.addEventListener("click",()=>x(E))}};t.root.querySelectorAll("[data-t]").forEach(a=>{a.addEventListener("click",()=>{p=a.dataset.t,t.root.querySelectorAll("[data-t]").forEach(e=>e.classList.toggle("is-active",e===a)),v()})}),t.root.querySelector("[data-up]").addEventListener("change",async a=>{const e=a.target.files?.[0];e&&(j.value=await z(e),e.name.toLowerCase().endsWith(".tsv")&&(i.value="	"),v())}),t.root.querySelector("[data-dedupe]").addEventListener("click",()=>{const a=A(j.value,i.value),e=new Set,o=a.filter((L,q)=>{if(q===0)return!0;const k=JSON.stringify(L);return e.has(k)?!1:(e.add(k),!0)});j.value=H(o,i.value),F(`Removed ${a.length-o.length} duplicate row(s)`,"ok"),v()}),t.root.querySelector("[data-trim]").addEventListener("click",()=>{const a=A(j.value,i.value,!0).map(e=>e.map(o=>o.trim()));j.value=H(a,i.value),F("Trimmed whitespace from all cells (row structure preserved)","ok"),v()}),t.root.querySelector("[data-dl]").addEventListener("click",()=>{const a=A(j.value,i.value,!0),e=l.value==="	"?"tsv":"csv";P(H(a,l.value),`garage-miii-data.${e}`,"text/csv;charset=utf-8")}),j.addEventListener("input",v),i.addEventListener("change",v),l.addEventListener("change",v),v();return}if(d==="json-studio"||d==="json-transform"){const b=String(r.op||(r.view==="schema"?"schema":"format")),g=r.view==="tree",S=n||(b==="unescape"?JSON.stringify('{"product":"Garage Miii","uploads":0,"offline":true}'):b==="unflatten"?JSON.stringify({product:"Garage Miii","metrics.uploads":0,"metrics.latencyMs":12,"metrics.offlineReady":!0},null,2):X);t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <label class="jk-field" style="min-width:240px"><span>JSON Operation</span><select class="jk-select" data-op>
            ${[["format","Pretty Format & Validate (2 spaces)"],["minify","Minify JSON"],["sort","Sort Keys Alphabetically"],["flatten","Flatten Nested Object"],["unflatten","Unflatten Dot Keys"],["escape","Escape JSON String"],["unescape","Unescape JSON String"],["typescript","Generate TypeScript Interfaces"],["schema","Infer JSON Schema (Draft 2020-12)"],["path","Query by Path (e.g. $.items[0].name)"]].map(([e,o])=>`<option value="${e}" ${e===b?"selected":""}>${o}</option>`).join("")}
          </select></label>
          <label class="jk-field" data-path-wrap ${b==="path"?"":"hidden"}><span>Path</span><input class="jk-input jk-mono" data-path value="$.items[0].name" /></label>
          <label class="jk-btn jk-btn--ghost jk-btn--sm" style="align-self:end;cursor:pointer">Upload JSON<input type="file" accept=".json,application/json" class="sr-only" data-up /></label>
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy style="align-self:end">Copy Output</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-dl style="align-self:end">Download</button>
        </div>
        <div class="jk-split" style="margin-top:10px">
          <textarea class="jk-textarea jk-mono" rows="13" data-in>${N(S)}</textarea>
          ${g?'<div class="jk-card-sm" style="overflow:auto;max-height:360px" data-tree></div>':""}
          <textarea class="jk-textarea jk-mono" rows="13" readonly data-out ${g?"hidden":""}></textarea>
        </div>
        <div class="jk-status" data-status style="margin-top:10px"></div>
      </div>
    `;const u=t.root.querySelector("[data-op]"),p=t.root.querySelector("[data-path-wrap]"),j=t.root.querySelector("[data-path]"),i=t.root.querySelector("[data-in]"),l=t.root.querySelector("[data-out]"),c=t.root.querySelector("[data-tree]"),m=t.root.querySelector("[data-status]"),f=e=>{if(Array.isArray(e))return e.map(f);if(e&&typeof e=="object"){const o={};for(const L of Object.keys(e).sort())o[L]=f(e[L]);return o}return e},v=e=>{if(e===null)return{type:"null"};if(Array.isArray(e))return{type:"array",items:e.length?v(e[0]):{}};if(typeof e=="object"){const o={};for(const[L,q]of Object.entries(e))o[L]=v(q);return{type:"object",properties:o,required:Object.keys(o)}}return{type:typeof e=="number"&&Number.isInteger(e)?"integer":typeof e}},a=()=>{const e=u.value;p.hidden=e!=="path";try{if(e==="escape"){l.value=JSON.stringify(i.value),m.textContent="Escaped as JSON string literal.";return}if(e==="unescape"){const L=i.value.trim(),q=JSON.parse(L.startsWith('"')&&L.endsWith('"')?L:`"${L.replace(/"/g,'\\"')}"`);l.value=String(q),m.textContent="Unescaped JSON string.";return}const o=JSON.parse(i.value);if(c&&(c.innerHTML=B(o)),e==="format")l.value=JSON.stringify(o,null,2);else if(e==="minify")l.value=JSON.stringify(o);else if(e==="sort")l.value=JSON.stringify(f(o),null,2);else if(e==="flatten")l.value=JSON.stringify(U(o),null,2);else if(e==="unflatten")l.value=JSON.stringify(et(o),null,2);else if(e==="typescript")l.value=tt(o);else if(e==="schema")l.value=JSON.stringify({$schema:"https://json-schema.org/draft/2020-12/schema",...v(o)},null,2);else if(e==="path"){const q=j.value.trim().replace(/^\$\.?/,"").replace(/\[(\d+|'[^']*'|"[^"]*")\]/g,(E,J)=>"."+J.replace(/^['"]|['"]$/g,"")).split(".").filter(Boolean);let k=o;for(const E of q)k=k&&typeof k=="object"?k[E]:void 0;l.value=k===void 0?"undefined (path not found)":JSON.stringify(k,null,2)}m.textContent=`Valid JSON · ${_(new Blob([l.value]).size)}`}catch(o){l.value="",c&&(c.textContent="Invalid JSON"),m.textContent=`JSON syntax error: ${o instanceof Error?o.message:String(o)}`}};t.root.querySelector("[data-up]").addEventListener("change",async e=>{const o=e.target.files?.[0];o&&(i.value=await z(o),a())}),u.addEventListener("change",a),i.addEventListener("input",a),j.addEventListener("input",a),t.root.querySelector("[data-copy]").addEventListener("click",()=>x(l.value)),t.root.querySelector("[data-dl]").addEventListener("click",()=>P(l.value,u.value==="typescript"?"types.ts":"output.json")),a();return}if(d==="json-csv"){const b=String(r.direction||"csv-to-json"),g='[{"name":"Compress Image","cat":"images","free":true},{"name":"Merge PDF","cat":"pdf","free":true}]';t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <select class="jk-select" data-dir style="max-width:240px">
            <option value="csv-to-json" ${b==="csv-to-json"?"selected":""}>CSV -> JSON Array</option>
            <option value="json-to-csv" ${b==="json-to-csv"?"selected":""}>JSON Array -> CSV</option>
          </select>
          <label class="jk-btn jk-btn--ghost jk-btn--sm" style="cursor:pointer">Upload File<input type="file" accept=".csv,.json,.txt" class="sr-only" data-up /></label>
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy>Copy Output</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-dl>Download</button>
        </div>
        <div class="jk-split" style="margin-top:10px">
          <textarea class="jk-textarea jk-mono" rows="12" data-in>${N(n||(b==="csv-to-json"?D:g))}</textarea>
          <textarea class="jk-textarea jk-mono" rows="12" readonly data-out></textarea>
        </div>
      </div>
    `;const S=t.root.querySelector("[data-dir]"),u=t.root.querySelector("[data-in]"),p=t.root.querySelector("[data-out]"),j=()=>{try{if(S.value==="csv-to-json"){const i=A(u.value);if(i.length<1){p.value="[]";return}const[l,...c]=i,m=c.map(f=>Object.fromEntries(l.map((v,a)=>[v,f[a]??""])));p.value=JSON.stringify(m,null,2)}else{const i=JSON.parse(u.value),l=Array.isArray(i)?i:[i],c=[...new Set(l.flatMap(f=>f&&typeof f=="object"?Object.keys(f):[]))],m=[c,...l.map(f=>c.map(v=>String(f?.[v]??"")))];p.value=H(m)}}catch(i){p.value=`Error: ${i instanceof Error?i.message:String(i)}`}};S.addEventListener("change",()=>{S.value==="json-to-csv"&&u.value.trim()===D.trim()?u.value=g:S.value==="csv-to-json"&&u.value.trim()===g&&(u.value=D),j()}),t.root.querySelector("[data-up]").addEventListener("change",async i=>{const l=i.target.files?.[0];l&&(u.value=await z(l),j())}),u.addEventListener("input",j),t.root.querySelector("[data-copy]").addEventListener("click",()=>x(p.value)),t.root.querySelector("[data-dl]").addEventListener("click",()=>P(p.value,S.value==="csv-to-json"?"data.json":"data.csv")),j();return}if(d==="diff-checker"){const b=r.mode==="json",g=n||(b?'{"name":"Garage Miii","tools":546,"ads":true}':`Garage Miii runs 546 tools.
Includes sponsor ads.
Uploads: 0`),S=b?'{"name":"Garage Miii","tools":563,"ads":false,"chaining":true}':`Garage Miii runs 563 tools.
Zero ad clutter and built-in tool chaining.
Uploads: 0`;t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row" style="margin-bottom:10px">
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-swap>Swap Left ↔ Right</button>
          <button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-copy>Copy Unified Diff</button>
        </div>
        <div class="jk-split">
          <label class="jk-field"><span>Original (Left)</span><textarea class="jk-textarea jk-mono" rows="8" data-a>${N(g)}</textarea></label>
          <label class="jk-field"><span>Modified (Right)</span><textarea class="jk-textarea jk-mono" rows="8" data-b>${N(S)}</textarea></label>
        </div>
        <div class="jk-diff-view jk-mono" data-out></div>
      </div>
    `;const u=t.root.querySelector("[data-a]"),p=t.root.querySelector("[data-b]"),j=t.root.querySelector("[data-out]");let i="";const l=()=>{let c=u.value,m=p.value;if(b){try{c=JSON.stringify(JSON.parse(c),null,2)}catch{}try{m=JSON.stringify(JSON.parse(m),null,2)}catch{}}const f=K(c,m),v=[];j.innerHTML=f.map(a=>{const e=a.added?"jk-diff-add":a.removed?"jk-diff-del":"jk-diff-eq",o=a.added?"+ ":a.removed?"- ":"  ";return a.value.replace(/\n$/,"").split(`
`).map(L=>(v.push(o+L),`<div class="${e}">${N(o+L)}</div>`)).join("")}).join(""),i=v.join(`
`)};t.root.querySelector("[data-swap]").addEventListener("click",()=>{const c=u.value;u.value=p.value,p.value=c,l()}),t.root.querySelector("[data-copy]").addEventListener("click",()=>x(i,"Copied diff")),u.addEventListener("input",l),p.addEventListener("input",l),l();return}if(d==="statistics-calculator"){t.root.innerHTML=`
      <div class="jk-panel">
        <label class="jk-field"><span>Numbers (comma, space or newline separated)</span><textarea class="jk-textarea jk-mono" rows="4" data-in>12, 18, 22, 25, 29, 31, 34, 38, 42, 55, 68</textarea></label>
        <div class="jk-stats" data-out></div>
      </div>
    `;const b=t.root.querySelector("[data-in]"),g=t.root.querySelector("[data-out]"),S=()=>{const u=(b.value.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number).sort((a,e)=>a-e);if(!u.length){g.innerHTML="";return}const p=u.length,j=u.reduce((a,e)=>a+e,0),i=j/p,l=p%2?u[(p-1)/2]:(u[p/2-1]+u[p/2])/2,c=u.reduce((a,e)=>a+(e-i)**2,0)/p,m=p>1?u.reduce((a,e)=>a+(e-i)**2,0)/(p-1):0,f=a=>{const e=a/100*(p-1),o=Math.floor(e),L=Math.ceil(e);return u[o]+(u[L]-u[o])*(e-o)},v=a=>a.toFixed(4).replace(/\.?0+$/,"");g.innerHTML=[["Count",String(p)],["Sum",v(j)],["Mean",v(i)],["Median (P50)",v(l)],["Min / Max",`${v(u[0])} / ${v(u[p-1])}`],["Std Dev (Pop)",v(Math.sqrt(c))],["Std Dev (Sample)",v(Math.sqrt(m))],["P25 / P75 / P95",`${v(f(25))} / ${v(f(75))} / ${v(f(95))}`]].map(([a,e])=>`<div class="jk-stat"><span>${a}</span><strong class="jk-mono">${e}</strong></div>`).join("")};b.addEventListener("input",S),S();return}if(d==="mock-data"){const b=String(r.format||"json"),g=["Elena","Marcus","Sora","Liam","Priya","Noah","Chloe","Kenji","Maya","Lucas"],S=["Chen","Patel","Rivera","Kim","Novak","Sato","Miller","Brooks","Lin","Carter"],u=["Engineer","Designer","Analyst","PM","Founder","Architect"];t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <label class="jk-field" style="width:140px"><span>Rows</span><input type="number" class="jk-input" data-n value="10" min="1" max="500" /></label>
          <label class="jk-field" style="width:160px"><span>Format</span><select class="jk-select" data-fmt><option value="json" ${b==="json"?"selected":""}>JSON</option><option value="csv" ${b==="csv"?"selected":""}>CSV</option></select></label>
          <button type="button" class="jk-btn jk-btn--primary" data-gen style="align-self:end">Generate</button>
          <button type="button" class="jk-btn jk-btn--secondary" data-copy style="align-self:end">Copy</button>
        </div>
        <textarea class="jk-textarea jk-mono" rows="13" readonly data-out></textarea>
      </div>
    `;const p=t.root.querySelector("[data-n]"),j=t.root.querySelector("[data-fmt]"),i=t.root.querySelector("[data-out]"),l=()=>{const c=Math.max(1,Math.min(500,Number(p.value)||10)),m=Array.from({length:c},(f,v)=>{const a=g[Math.floor(Math.random()*g.length)],e=S[Math.floor(Math.random()*S.length)];return{id:v+1,name:`${a} ${e}`,email:`${a.toLowerCase()}.${e.toLowerCase()}${v+1}@example.com`,role:u[Math.floor(Math.random()*u.length)],active:Math.random()>.2,score:Math.floor(60+Math.random()*40)}});if(j.value==="csv"){const f=Object.keys(m[0]);i.value=H([f,...m.map(v=>f.map(a=>String(v[a])))])}else i.value=JSON.stringify(m,null,2)};t.root.querySelector("[data-gen]").addEventListener("click",l),t.root.querySelector("[data-copy]").addEventListener("click",()=>x(i.value)),j.addEventListener("change",l),l();return}if(d==="sql-tools"){const b=String(r.mode||"insert"),g=String(r.from||"csv");t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <label class="jk-field" style="width:200px"><span>Table Name</span><input class="jk-input jk-mono" data-tbl value="analytics_events" /></label>
          <label class="jk-field" style="width:220px"><span>Mode</span><select class="jk-select" data-mode>
            <option value="insert" ${b==="insert"?"selected":""}>INSERT INTO Statements</option>
            <option value="in" ${b==="in"?"selected":""}>SQL IN (...) Clause</option>
          </select></label>
          <button type="button" class="jk-btn jk-btn--primary" data-copy style="align-self:end">Copy SQL</button>
        </div>
        <div class="jk-split" style="margin-top:10px">
          <textarea class="jk-textarea jk-mono" rows="10" data-in>${N(n||(b==="in"?`us-east-1
eu-west-1
ap-northeast-1`:g==="json"?'[{"id":1,"name":"Image Compress"},{"id":2,"name":"PDF Merge"}]':D))}</textarea>
          <textarea class="jk-textarea jk-mono" rows="10" readonly data-out></textarea>
        </div>
      </div>
    `;const S=t.root.querySelector("[data-tbl]"),u=t.root.querySelector("[data-mode]"),p=t.root.querySelector("[data-in]"),j=t.root.querySelector("[data-out]"),i=c=>c==null?"NULL":typeof c=="number"||typeof c=="boolean"?String(c):`'${String(c).replace(/'/g,"''")}'`,l=()=>{if(u.value==="in"){const m=p.value.split(/[\n,]+/).map(f=>f.trim()).filter(Boolean);j.value=`WHERE id IN (
  ${m.map(f=>/^-?\d+(\.\d+)?$/.test(f)?f:i(f)).join(`,
  `)}
);`;return}const c=S.value.trim()||"items";try{const m=p.value.trim();let f=[];if(m.startsWith("[")||m.startsWith("{")){const a=JSON.parse(m);f=Array.isArray(a)?a:[a]}else{const a=A(m),[e,...o]=a;f=o.map(L=>Object.fromEntries(e.map((q,k)=>[q,L[k]??""])))}if(!f.length){j.value="";return}const v=Object.keys(f[0]);j.value=f.map(a=>`INSERT INTO ${c} (${v.join(", ")}) VALUES (${v.map(e=>i(a[e])).join(", ")});`).join(`
`)}catch(m){j.value=`Error: ${m instanceof Error?m.message:String(m)}`}};S.addEventListener("input",l),u.addEventListener("change",l),p.addEventListener("input",l),t.root.querySelector("[data-copy]").addEventListener("click",()=>x(j.value)),l();return}if(d==="har-analyzer"){t.root.innerHTML='<div class="jk-panel"><div data-drop></div><div data-out class="jk-stack" style="margin-top:14px"></div></div>';const b=t.root.querySelector("[data-out]"),g=async S=>{try{const p=JSON.parse(S)?.log?.entries||[],j=p.reduce((c,m)=>c+Math.max(0,m.response?.content?.size||m.response?.bodySize||0),0),i=p.filter(c=>(c.response?.status||0)>=400),l=[...p].sort((c,m)=>(m.time||0)-(c.time||0)).slice(0,25);b.innerHTML=`
          <div class="jk-stats">
            <div class="jk-stat"><span>Requests</span><strong>${p.length}</strong></div>
            <div class="jk-stat"><span>Total Transfer</span><strong>${_(j)}</strong></div>
            <div class="jk-stat"><span>4xx/5xx Errors</span><strong>${i.length}</strong></div>
          </div>
          <div class="jk-table-wrap"><table class="jk-table"><thead><tr><th>Status</th><th>Method</th><th>Time</th><th>Size</th><th>URL</th></tr></thead><tbody>
            ${l.map(c=>`<tr><td><strong>${c.response?.status||0}</strong></td><td>${N(c.request?.method||"GET")}</td><td class="jk-mono">${Math.round(c.time||0)} ms</td><td class="jk-mono">${_(Math.max(0,c.response?.content?.size||c.response?.bodySize||0))}</td><td class="jk-mono">${N((c.request?.url||"").slice(0,90))}</td></tr>`).join("")}
          </tbody></table></div>
        `}catch{F("Invalid HAR JSON file","err")}};t.root.querySelector("[data-drop]").appendChild(Y({title:"Drop a DevTools .har export to audit requests locally",subtitle:"Inspect slowest requests, payload sizes and errors without leaking auth cookies",accept:".har,.json,application/json",sampleLabel:"Try sample HAR",onFiles:async S=>g(await z(S[0])),onSample:()=>g(JSON.stringify({log:{entries:[{request:{method:"GET",url:"/"},response:{status:200,content:{size:18420}},time:42},{request:{method:"GET",url:"/search-index.json"},response:{status:200,content:{size:46200}},time:28},{request:{method:"POST",url:"/api/contact"},response:{status:200,content:{size:120}},time:115}]}}))})),n&&g(n);return}const w=`name = "garage-miii"
compatibility_date = "2026-12-01"
accent = "#2563eb"

[vars]
site_name = "Garage Miii"
total_tools = 563
local_only = true`,O=JSON.stringify({name:"garage-miii",accent:"#2563eb",vars:{site_name:"Garage Miii",total_tools:563,local_only:!0}},null,2);t.root.innerHTML=`
    <div class="jk-panel">
      <div class="jk-row">
        <select class="jk-select" data-dir style="max-width:220px"><option value="to-json">TOML -> JSON</option><option value="to-toml">JSON -> TOML</option></select>
        <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy>Copy</button>
      </div>
      <div class="jk-split" style="margin-top:10px">
        <textarea class="jk-textarea jk-mono" rows="11" data-in>${N(n||w)}</textarea>
        <textarea class="jk-textarea jk-mono" rows="11" readonly data-out></textarea>
      </div>
    </div>
  `;const y=t.root.querySelector("[data-dir]"),$=t.root.querySelector("[data-in]"),M=t.root.querySelector("[data-out]"),I=()=>{try{M.value=y.value==="to-json"?JSON.stringify(st($.value),null,2):W(JSON.parse($.value))}catch(b){M.value=`Error: ${b instanceof Error?b.message:String(b)}`}};y.addEventListener("change",()=>{y.value==="to-toml"&&$.value.trim()===w.trim()?$.value=O:y.value==="to-json"&&$.value.trim()===O.trim()&&($.value=w),I()}),$.addEventListener("input",I),t.root.querySelector("[data-copy]").addEventListener("click",()=>x(M.value)),I()}export{rt as mount};
