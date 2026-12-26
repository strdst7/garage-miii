import{y as Z}from"./vendor-yaml.BccGX7PZ.js";import{j as at,e as S,i as I,k as ot,c as K,a as Q,r as G,s as B,d as nt,p as st,g as rt}from"./BaseLayout.astro_astro_type_script_index_0_lang.BOiM0JWs.js";import{f as lt}from"./vendor-sql.D7QY6izT.js";import"./vendor-jszip.B5yEc9pG.js";const Y={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."," ":"/"},it=Object.fromEntries(Object.entries(Y).map(([t,v])=>[v,t])),tt="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";function ct(t){const v=new TextEncoder().encode(t);let y="";v.forEach(f=>y+=f.toString(2).padStart(8,"0"));let j="";for(let f=0;f<y.length;f+=5)j+=tt[parseInt(y.slice(f,f+5).padEnd(5,"0"),2)];return j}function dt(t){const v=t.toUpperCase().replace(/[^A-Z2-7]/g,"");let y="";for(const f of v){const q=tt.indexOf(f);q>=0&&(y+=q.toString(2).padStart(5,"0"))}const j=new Uint8Array(Math.floor(y.length/8));for(let f=0;f<j.length;f++)j[f]=parseInt(y.slice(f*8,f*8+8),2);return new TextDecoder().decode(j)}function pt(t){const v=t.trim().toLowerCase();if(!v||v.split("::").length>2)return null;const[y,j]=v.split("::"),f=y?y.split(":"):[],q=j!==void 0?j?j.split(":"):[]:[],U=v.includes("::");if(!U&&f.length!==8||U&&f.length+q.length>=8)return null;const N=U?Array(8-f.length-q.length).fill("0"):[],J=[...f,...N,...q];return J.length!==8||J.some(F=>!/^[0-9a-f]{1,4}$/.test(F))?null:J.map(F=>F.padStart(4,"0")).join(":")}function ut(t){const v=t.split(":").map(U=>U.replace(/^0+/,"")||"0");let y=-1,j=0,f=-1,q=0;for(let U=0;U<8;U++)v[U]==="0"?(f===-1&&(f=U),q++,q>j&&(y=f,j=q)):(f=-1,q=0);return j<2?v.join(":"):`${v.slice(0,y).join(":")}::${v.slice(y+j).join(":")}`}function mt(t,v){const y=[];let j=BigInt(Math.min(t>>>0,v>>>0));const f=BigInt(Math.max(t>>>0,v>>>0));for(;j<=f;){let q=32;for(;q>0;){const N=1n<<BigInt(32-(q-1));if((j&N-1n)!==0n||j+N-1n>f)break;q--}y.push(`${R(Number(j))}/${q}`);const U=1n<<BigInt(32-q);j+=U}return y}function V(t){const v=t.trim().split(".").map(Number);return v.length!==4||v.some(y=>!Number.isInteger(y)||y<0||y>255)?null:(v[0]<<24>>>0)+(v[1]<<16)+(v[2]<<8)+v[3]}function R(t){return[t>>>24&255,t>>>16&255,t>>>8&255,t&255].join(".")}function vt(){const t=BigInt(Date.now()),v=crypto.getRandomValues(new Uint8Array(10)),y=new Uint8Array(16);for(let f=0;f<6;f++)y[f]=Number(t>>BigInt((5-f)*8)&0xffn);y.set(v,6),y[6]=y[6]&15|112,y[8]=y[8]&63|128;const j=Array.from(y,f=>f.toString(16).padStart(2,"0")).join("");return`${j.slice(0,8)}-${j.slice(8,12)}-${j.slice(12,16)}-${j.slice(16,20)}-${j.slice(20)}`}async function ft(t){const{impl:v,preset:y}=t,j=at();if(v==="ai-token-counter"){t.root.innerHTML=`
      <div class="jk-panel">
        <textarea class="jk-textarea jk-mono" rows="9" data-in placeholder="Paste prompt, system instructions or JSON...">${S(j||"You are a helpful engineering assistant. Summarize the key privacy advantages of browser-local WebAssembly and Canvas processing over cloud file upload APIs in 3 bullet points.")}</textarea>
        <div class="jk-stats" data-stats></div>
        <div class="jk-table-wrap" data-tbl></div>
      </div>
    `;const d=t.root.querySelector("[data-in]"),r=t.root.querySelector("[data-stats]"),c=t.root.querySelector("[data-tbl]"),a=()=>{const l=d.value,p=l.trim()?l.trim().split(/\s+/).length:0,o=(l.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g)||[]).length,n=Math.max(0,l.length-o),e=Math.ceil(n/4+o*1.4);r.innerHTML=`
        <div class="jk-stat"><span>Est. Tokens (cl100k/o200k)</span><strong class="jk-mono">${e.toLocaleString()}</strong></div>
        <div class="jk-stat"><span>Characters</span><strong class="jk-mono">${l.length.toLocaleString()}</strong></div>
        <div class="jk-stat"><span>Words</span><strong class="jk-mono">${p.toLocaleString()}</strong></div>
        <div class="jk-stat"><span>128K Context Usage</span><strong class="jk-mono">${(e/128e3*100).toFixed(2)}%</strong></div>
      `;const i=[["GPT-5 / GPT-4o class",2.5,10],["Claude Sonnet / Opus class",3,15],["Gemini Pro / Flash class",1.25,5],["Mini / Flash-Lite class",.15,.6]];c.innerHTML=`<table class="jk-table"><thead><tr><th>Model Tier</th><th>Input Cost (1x)</th><th>1,000 Calls Cost</th></tr></thead><tbody>${i.map(([u,s])=>{const g=e/1e6*s;return`<tr><td><strong>${u}</strong></td><td class="jk-mono">$${g.toFixed(6)}</td><td class="jk-mono">$${(g*1e3).toFixed(3)}</td></tr>`}).join("")}</tbody></table>`};d.addEventListener("input",a),a();return}if(v==="env-validator"){t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-mask>Mask Secrets (.env.example)</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-sort>Sort Keys A-Z</button>
          <button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-copy>Copy Output</button>
        </div>
        <div class="jk-split">
          <textarea class="jk-textarea jk-mono" rows="10" data-in>SITE_URL=/
RESEND_API_KEY=re_live_1234567890abcdef
PUBLIC_GA4_ID=G-XXXXXXX
SITE_URL=https://duplicate.example</textarea>
          <textarea class="jk-textarea jk-mono" rows="10" readonly data-out></textarea>
        </div>
        <div class="jk-status" data-st></div>
      </div>
    `;const d=t.root.querySelector("[data-in]"),r=t.root.querySelector("[data-out]"),c=t.root.querySelector("[data-st]"),a=l=>{const p=new Set,o=[],n=[];d.value.split(/\r?\n/).forEach((e,i)=>{const u=e.trim();if(!u||u.startsWith("#"))return;const s=u.indexOf("=");if(s<1){o.push(`Line ${i+1}: missing '='`);return}const g=u.slice(0,s).trim(),k=u.slice(s+1).trim();p.has(g)&&o.push(`Line ${i+1}: duplicate key ${g}`),p.add(g),n.push([g,l==="mask"&&/(key|secret|token|pass|auth)/i.test(g)?"YOUR_"+g:k])}),l==="sort"&&n.sort((e,i)=>e[0].localeCompare(i[0])),r.value=n.map(([e,i])=>`${e}=${i}`).join(`
`),c.textContent=o.length?`Issues found: ${o.join(" · ")}`:`Valid .env (${n.length} keys, 0 duplicates).`};d.addEventListener("input",()=>a("check")),t.root.querySelector("[data-mask]").addEventListener("click",()=>a("mask")),t.root.querySelector("[data-sort]").addEventListener("click",()=>a("sort")),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(r.value)),a("check");return}if(v==="robots-txt-generator"){t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-grid-2">
          <label class="jk-field"><span>Sitemap URL</span><input class="jk-input jk-mono" data-sm value="/sitemap-index.xml" /></label>
          <label class="jk-field"><span>Disallow Paths (comma separated)</span><input class="jk-input jk-mono" data-dis value="/settings/, /admin/, /api/" /></label>
        </div>
        <div class="jk-check-row">
          <label class="jk-check"><input type="checkbox" checked data-oai /> Allow OAI-SearchBot (ChatGPT Search)</label>
          <label class="jk-check"><input type="checkbox" checked data-claude /> Allow Claude-SearchBot</label>
          <label class="jk-check"><input type="checkbox" checked data-pplx /> Allow PerplexityBot</label>
          <label class="jk-check"><input type="checkbox" checked data-train /> Allow Training Crawlers (GPTBot/ClaudeBot)</label>
        </div>
        <div class="jk-row"><button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy>Copy robots.txt</button><button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-dl>Download robots.txt</button></div>
        <textarea class="jk-textarea jk-mono" rows="12" readonly data-out></textarea>
      </div>
    `;const d=t.root.querySelector("[data-out]"),r=()=>{const c=t.root.querySelector("[data-sm]").value.trim(),l=["User-agent: *","Allow: /",...t.root.querySelector("[data-dis]").value.split(",").map(n=>n.trim()).filter(Boolean).map(n=>`Disallow: ${n}`),""],p=(n,e)=>{l.push(`User-agent: ${n}`,e?"Allow: /":"Disallow: /","")};p("OAI-SearchBot",t.root.querySelector("[data-oai]").checked),p("Claude-SearchBot",t.root.querySelector("[data-claude]").checked),p("PerplexityBot",t.root.querySelector("[data-pplx]").checked);const o=t.root.querySelector("[data-train]").checked;p("GPTBot",o),p("ClaudeBot",o),c&&l.push(`Sitemap: ${c}`),d.value=l.join(`
`).trim()+`
`};t.root.querySelectorAll("input").forEach(c=>c.addEventListener("input",r)),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(d.value)),t.root.querySelector("[data-dl]").addEventListener("click",()=>ot(d.value,"robots.txt")),r();return}if(v==="schema-jsonld-generator"){t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-grid-2">
          <label class="jk-field"><span>Schema Type</span><select class="jk-select" data-type><option value="WebApplication">WebApplication</option><option value="Article">Article</option><option value="Organization">Organization</option><option value="FAQPage">FAQPage</option></select></label>
          <label class="jk-field"><span>Name / Headline</span><input class="jk-input" data-name value="Garage Miii Free Browser Tools" /></label>
          <label class="jk-field"><span>URL</span><input class="jk-input jk-mono" data-url value="/" /></label>
          <label class="jk-field"><span>Description</span><input class="jk-input" data-desc value="563 free local browser tools with zero file uploads." /></label>
        </div>
        <div class="jk-row"><button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy>Copy JSON-LD Script Tag</button></div>
        <textarea class="jk-textarea jk-mono" rows="12" readonly data-out></textarea>
      </div>
    `;const d=t.root.querySelector("[data-out]"),r=()=>{const c=t.root.querySelector("[data-type]").value,a=t.root.querySelector("[data-name]").value,l=t.root.querySelector("[data-url]").value,p=t.root.querySelector("[data-desc]").value,o=c==="FAQPage"?{"@context":"https://schema.org","@type":"FAQPage",mainEntity:[{"@type":"Question",name:`What is ${a}?`,acceptedAnswer:{"@type":"Answer",text:p}}]}:{"@context":"https://schema.org","@type":c,name:a,url:l,description:p,...c==="WebApplication"?{applicationCategory:"UtilitiesApplication",isAccessibleForFree:!0,offers:{"@type":"Offer",price:"0",priceCurrency:"USD"}}:{}};d.value=`<script type="application/ld+json">
${JSON.stringify(o,null,2)}
<\/script>`};t.root.querySelectorAll("input,select").forEach(c=>c.addEventListener("input",r)),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(d.value)),r();return}if(v==="meta-tag-previewer"){t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-grid-2">
          <label class="jk-field"><span>Page Title (<strong data-tc>0</strong>/60 chars)</span><input class="jk-input" data-t value="Garage Miii: 563 Free Online Browser Tools, Zero Uploads" /></label>
          <label class="jk-field"><span>Canonical URL</span><input class="jk-input jk-mono" data-u value="/" /></label>
        </div>
        <label class="jk-field"><span>Meta Description (<strong data-dc>0</strong>/160 chars)</span><textarea class="jk-textarea" rows="3" data-d>563 free online tools for PDFs, images, video, design, code and data. Runs 100% locally in your browser with zero uploads, no ads and no sign-up.</textarea></label>
        <div class="jk-serp-card" data-serp></div>
      </div>
    `;const d=t.root.querySelector("[data-t]"),r=t.root.querySelector("[data-u]"),c=t.root.querySelector("[data-d]"),a=t.root.querySelector("[data-serp]"),l=()=>{t.root.querySelector("[data-tc]").textContent=String(d.value.length),t.root.querySelector("[data-dc]").textContent=String(c.value.length),a.innerHTML=`<div class="jk-serp-url">${S(r.value)}</div><div class="jk-serp-title">${S(d.value.slice(0,65))}</div><div class="jk-serp-desc">${S(c.value.slice(0,160))}</div>`};[d,r,c].forEach(p=>p.addEventListener("input",l)),l();return}if(v==="base64"||v==="encoding-converter"||v==="url-encoder"||v==="html-entities"){const d=v==="base64"?"base64":v==="url-encoder"?"url":v==="html-entities"?"html":y.mode==="inspect"?"codepoints":String(y.codec||"hex"),r=String(y.dir||"encode"),c=y.tab==="file",l=j||(r==="decode"?{base64:"SmVsbHlraXQgTG9jYWwgQnJvd3NlciBUb29scyAyMDI2IQ==",hex:"4a 65 6c 6c 79 6b 69 74 2e 6e 65 74",binary:"01001010 01100101 01101100 01101100 01111001",decimal:"74 101 108 108 121 107 105 116",octal:"112 145 154 154 171","unicode-escape":"\\u004a\\u0065\\u006c\\u006c\\u0079\\u006b\\u0069\\u0074",codepoints:"U+004A U+0065 U+006C U+006C U+0079",base32:"JJSVITDZNNUXI===",rot13:"Wryylxvg Ybpny Oebjfre Gbbyf 2026!",morse:"--. .- .-. .- --. . -- .. .. ..",url:"https%3A%2F%2Fexample.com%2Ftools%2Fimage-compress%2F%3Flocal%3Dtrue",html:"&lt;h1&gt;Garage Miii &amp; Local Tools&lt;/h1&gt;"}[d]||"Garage Miii":d==="html"?"<h1>Garage Miii & Local Tools</h1>":d==="url"?"/all-tools/?q=pdf merge":"Garage Miii Local Browser Tools 2026!");t.root.innerHTML=`
      <div class="jk-panel">
        ${v==="base64"&&c?'<div data-fdrop style="margin-bottom:14px"></div>':""}
        <div class="jk-row">
          <select class="jk-select" data-codec style="max-width:220px">
            ${["base64","hex","binary","decimal","octal","unicode-escape","codepoints","base32","rot13","morse","url","html"].map(s=>`<option value="${s}" ${s===d?"selected":""}>${s}</option>`).join("")}
          </select>
          <select class="jk-select" data-dir style="max-width:150px">
            <option value="encode" ${r==="encode"?"selected":""}>Encode</option>
            <option value="decode" ${r==="decode"?"selected":""}>Decode</option>
          </select>
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy>Copy</button>
        </div>
        <div class="jk-split" style="margin-top:10px">
          <textarea class="jk-textarea jk-mono" rows="8" data-in>${S(l)}</textarea>
          <textarea class="jk-textarea jk-mono" rows="8" readonly data-out></textarea>
        </div>
        ${v==="base64"&&!c?'<div data-fdrop style="margin-top:12px"></div>':""}
      </div>
    `;const p=t.root.querySelector("[data-codec]"),o=t.root.querySelector("[data-dir]"),n=t.root.querySelector("[data-in]"),e=t.root.querySelector("[data-out]"),i=()=>{const s=p.value,g=o.value,k=n.value;try{if(s==="base64")if(g==="encode"){const m=new TextEncoder().encode(k);let b="";m.forEach(L=>b+=String.fromCharCode(L)),e.value=btoa(b)}else{const m=k.trim().replace(/^data:[^;]+;base64,/,"").replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/"),b=m+"=".repeat((4-m.length%4)%4),L=atob(b);e.value=new TextDecoder().decode(Uint8Array.from(L,w=>w.charCodeAt(0)))}else if(s==="hex")e.value=g==="encode"?Array.from(new TextEncoder().encode(k),m=>m.toString(16).padStart(2,"0")).join(" "):new TextDecoder().decode(new Uint8Array((k.match(/[0-9a-fA-F]{2}/g)||[]).map(m=>parseInt(m,16))));else if(s==="binary")e.value=g==="encode"?Array.from(new TextEncoder().encode(k),m=>m.toString(2).padStart(8,"0")).join(" "):new TextDecoder().decode(new Uint8Array((k.match(/[01]{8}/g)||[]).map(m=>parseInt(m,2))));else if(s==="decimal"||s==="octal"){const m=s==="octal"?8:10;e.value=g==="encode"?[...k].map(b=>b.charCodeAt(0).toString(m)).join(" "):k.trim().split(/\s+/).map(b=>parseInt(b,m)).filter(b=>Number.isFinite(b)).map(b=>String.fromCharCode(b)).join("")}else if(s==="unicode-escape")e.value=g==="encode"?[...k].map(m=>"\\u"+m.charCodeAt(0).toString(16).padStart(4,"0")).join(""):k.replace(/\\u([0-9a-fA-F]{4})/g,(m,b)=>String.fromCharCode(parseInt(b,16)));else if(s==="codepoints")e.value=g==="encode"?[...k].map(m=>`U+${m.codePointAt(0).toString(16).toUpperCase().padStart(4,"0")} (${m})`).join(`
`):(k.match(/U\+([0-9a-fA-F]{4,6})/gi)||[]).map(m=>String.fromCodePoint(parseInt(m.slice(2),16))).join("");else if(s==="base32")e.value=g==="encode"?ct(k):dt(k);else if(s==="rot13")e.value=k.replace(/[a-zA-Z]/g,m=>String.fromCharCode((m<="Z"?90:122)>=m.charCodeAt(0)+13?m.charCodeAt(0)+13:m.charCodeAt(0)-13));else if(s==="morse")e.value=g==="encode"?k.toUpperCase().split("").map(m=>Y[m]||"").filter(Boolean).join(" "):k.trim().split(/\s+/).map(m=>it[m]||"").join("");else if(s==="url")e.value=g==="encode"?encodeURIComponent(k):decodeURIComponent(k);else if(s==="html")if(g==="encode")e.value=S(k);else{const m=new DOMParser().parseFromString(k,"text/html");e.value=m.documentElement.textContent||""}}catch(m){e.value=`Error: ${m instanceof Error?m.message:String(m)}`}};[p,o,n].forEach(s=>{s.addEventListener("input",i),s.addEventListener("change",i)}),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(e.value));let u=!1;if(v==="base64"){const s=async k=>{e.value=await st(k),B(`Encoded ${k.name} to Data URI`,"ok")};t.root.querySelector("[data-fdrop]").appendChild(K({title:c?"Drop an image or file to convert to Base64 Data URI":"Or drop an image / file to encode as Base64 Data URI",subtitle:"Converts any file to Base64 locally",sampleLabel:"Try sample image",onFiles:k=>s(k[0]),onSample:async()=>s(await rt("sample-b64.png",320,200))}));const g=await Q();g&&(u=!0,await s(g))}u||i();return}if(v==="hash-generator"){const d=y.tab==="file";t.root.innerHTML=`
      <div class="jk-panel">
        ${d?'<div data-fdrop style="margin-bottom:12px"></div>':""}
        <textarea class="jk-textarea jk-mono" rows="4" data-in>${S(j||"example.com local hash verification")}</textarea>
        ${d?"":'<div data-fdrop style="margin:12px 0"></div>'}
        <div class="jk-stack" data-out style="margin-top:12px"></div>
      </div>
    `;const r=t.root.querySelector("[data-in]"),c=t.root.querySelector("[data-out]"),a=async(p,o)=>{const n=["SHA-1","SHA-256","SHA-384","SHA-512"],e=await Promise.all(n.map(async i=>{const u=new Uint8Array(await crypto.subtle.digest(i,p)),s=Array.from(u,g=>g.toString(16).padStart(2,"0")).join("");return{alg:i,hex:s}}));c.innerHTML=(o?`<div class="jk-status">Hashed file: <strong>${S(o)}</strong></div>`:"")+e.map(i=>`<div class="jk-file-row"><strong>${i.alg}</strong><code class="jk-mono" style="word-break:break-all;flex:1;margin:0 10px">${i.hex}</code><button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-c="${i.hex}">Copy</button></div>`).join(""),c.querySelectorAll("[data-c]").forEach(i=>i.addEventListener("click",()=>I(i.dataset.c)))};r.addEventListener("input",()=>a(new TextEncoder().encode(r.value).buffer)),t.root.querySelector("[data-fdrop]").appendChild(K({title:"Drop any file to compute SHA-1 / SHA-256 / SHA-384 / SHA-512",subtitle:"Verify downloads locally without uploading",sampleLabel:"Hash sample file",onFiles:async p=>a(await G(p[0]),p[0].name),onSample:async()=>{const p=new File(["Garage Miii SHA-256 verification sample"],"sample-checksum.txt",{type:"text/plain"});await a(await G(p),p.name)}}));const l=await Q();l?await a(await G(l),l.name):await a(new TextEncoder().encode(r.value).buffer);return}if(v==="jwt-decoder"||v==="jwt-generator"){const d="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJqZWxseWtpdF91c2VyIiwibmFtZSI6IkplbGx5a2l0Iiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzY0NzIwMDAwfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";t.root.innerHTML=`
      <div class="jk-panel">
        <label class="jk-field"><span>JWT Token</span><textarea class="jk-textarea jk-mono" rows="4" data-jwt>${S(j||d)}</textarea></label>
        <div class="jk-grid-2">
          <label class="jk-field"><span>Header (JSON)</span><textarea class="jk-textarea jk-mono" rows="5" data-hdr></textarea></label>
          <label class="jk-field"><span>Payload (JSON)</span><textarea class="jk-textarea jk-mono" rows="5" data-pay></textarea></label>
        </div>
        <div class="jk-row" style="margin-top:10px">
          <input class="jk-input jk-mono" data-sec value="your-256-bit-secret" placeholder="HS256 secret" style="max-width:280px" />
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-sign>Sign HS256 JWT</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-copy>Copy JWT</button>
        </div>
      </div>
    `;const r=t.root.querySelector("[data-jwt]"),c=t.root.querySelector("[data-hdr]"),a=t.root.querySelector("[data-pay]"),l=t.root.querySelector("[data-sec]"),p=e=>{let i="";return e.forEach(u=>i+=String.fromCharCode(u)),btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},o=e=>{const i=e.replace(/-/g,"+").replace(/_/g,"/"),u=i+"=".repeat((4-i.length%4)%4),s=atob(u);return new TextDecoder().decode(Uint8Array.from(s,g=>g.charCodeAt(0)))},n=()=>{try{const[e,i]=r.value.trim().split("."),u=s=>JSON.stringify(JSON.parse(o(s)),null,2);c.value=e?u(e):"",a.value=i?u(i):""}catch{a.value="Invalid JWT segment"}};t.root.querySelector("[data-sign]").addEventListener("click",async()=>{try{const e=p(new TextEncoder().encode(JSON.stringify(JSON.parse(c.value)))),i=p(new TextEncoder().encode(JSON.stringify(JSON.parse(a.value)))),u=await crypto.subtle.importKey("raw",new TextEncoder().encode(l.value),{name:"HMAC",hash:"SHA-256"},!1,["sign"]),s=p(new Uint8Array(await crypto.subtle.sign("HMAC",u,new TextEncoder().encode(`${e}.${i}`))));r.value=`${e}.${i}.${s}`,B("Signed HS256 JWT locally","ok")}catch{B("Invalid JSON in header/payload","err")}}),r.addEventListener("input",n),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(r.value)),n();return}if(v==="uuid-generator"){const d=y.kind==="nanoid";t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <select class="jk-select" data-kind style="max-width:200px">
            <option value="v4" ${d?"":"selected"}>UUID v4 (Random)</option>
            <option value="v7">UUID v7 (Time-ordered)</option>
            <option value="nanoid" ${d?"selected":""}>NanoID (21 chars)</option>
          </select>
          <input type="number" class="jk-input" data-n value="10" min="1" max="100" style="width:90px" />
          <button type="button" class="jk-btn jk-btn--primary" data-gen>Generate</button>
          <button type="button" class="jk-btn jk-btn--secondary" data-copy>Copy All</button>
        </div>
        <textarea class="jk-textarea jk-mono" rows="11" readonly data-out></textarea>
      </div>
    `;const r=t.root.querySelector("[data-kind]"),c=t.root.querySelector("[data-n]"),a=t.root.querySelector("[data-out]"),l=()=>{const o="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-";return Array.from(crypto.getRandomValues(new Uint8Array(21)),n=>o[n&63]).join("")},p=()=>{const o=Math.max(1,Math.min(100,Number(c.value)||10));a.value=Array.from({length:o},()=>r.value==="nanoid"?l():r.value==="v7"?vt():crypto.randomUUID()).join(`
`)};t.root.querySelector("[data-gen]").addEventListener("click",p),r.addEventListener("change",p),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(a.value)),p();return}if(v==="regex-tester"||v==="regex-tools"){const d=String(y.mode||"match"),r=!!y.library,c=[["Email","([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})","gi"],["URL",`https?:\\/\\/[^\\s"'<>]+`,"gi"],["IPv4","\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b","g"],["ISO Date","\\b\\d{4}-\\d{2}-\\d{2}\\b","g"],["Hex Color","#(?:[0-9a-fA-F]{3}){1,2}\\b","gi"],["SemVer","\\b\\d+\\.\\d+\\.\\d+(?:-[a-zA-Z0-9.-]+)?\\b","g"]];t.root.innerHTML=`
      <div class="jk-panel">
        ${r?`<div class="jk-row" style="margin-bottom:10px">${c.map(([i,u,s])=>`<button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-pre-re="${S(u)}" data-pre-fl="${s}">${i}</button>`).join("")}</div>`:""}
        <div class="jk-grid-3">
          <label class="jk-field" style="grid-column:span 2"><span>${d==="escape"?"Literal Text to Escape":"Regular Expression"}</span><input class="jk-input jk-mono" data-re value="${d==="escape"?"/tools/pdf-merge/?v=2.0 (free)":d==="split"?"[,;\\s]+":"([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})"}" /></label>
          <label class="jk-field"><span>Flags</span><input class="jk-input jk-mono" data-fl value="gi" /></label>
        </div>
        <label class="jk-field" ${d==="escape"?"hidden":""}><span>Test String</span><textarea class="jk-textarea jk-mono" rows="5" data-txt>${d==="split"?"images, pdf; data  developer, text":"Reach us at hello@example.com or support@example.com for help (2026-12-03, #2563EB)."}</textarea></label>
        <div class="jk-stats" data-stats></div>
        <div class="jk-row" style="margin-bottom:8px"><button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy>Copy Output</button></div>
        <pre class="jk-code-pre" data-out></pre>
      </div>
    `;const a=t.root.querySelector("[data-re]"),l=t.root.querySelector("[data-fl]"),p=t.root.querySelector("[data-txt]"),o=t.root.querySelector("[data-stats]"),n=t.root.querySelector("[data-out]"),e=()=>{const i=a.value.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");if(d==="escape"){o.innerHTML=`<div class="jk-stat"><span>Input Length</span><strong>${a.value.length}</strong></div><div class="jk-stat"><span>Escaped Length</span><strong>${i.length}</strong></div>`,n.textContent=i;return}try{const u=new RegExp(a.value,l.value.includes("g")?l.value:l.value+"g");if(d==="split"){const g=p.value.split(u);o.innerHTML=`<div class="jk-stat"><span>Segments</span><strong>${g.length}</strong></div>`,n.textContent=JSON.stringify(g,null,2);return}const s=[...p.value.matchAll(u)];o.innerHTML=`<div class="jk-stat"><span>Matches</span><strong>${s.length}</strong></div><div class="jk-stat"><span>Escaped Literal</span><strong class="jk-mono">${S(i.slice(0,32))}</strong></div>`,n.textContent=d==="extract"?s.map(g=>g[0]).join(`
`)||"No matches.":s.map((g,k)=>`#${k+1} [idx ${g.index}]: ${g[0]}${g.length>1?`  groups=${JSON.stringify(g.slice(1))}`:""}`).join(`
`)||"No matches."}catch(u){n.textContent=`Regex Error: ${u instanceof Error?u.message:String(u)}`}};t.root.querySelectorAll("[data-pre-re]").forEach(i=>i.addEventListener("click",()=>{a.value=i.dataset.preRe,l.value=i.dataset.preFl,e()})),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(n.textContent||"")),[a,l,p].forEach(i=>i.addEventListener("input",e)),e();return}if(v==="sql-formatter"||v==="yaml-formatter"||v==="xml-formatter"||v==="code-format"){const d=v==="sql-formatter"?"select id, name, category from tools where local_only = 1 and free = 1 order by priority desc limit 20;":v==="yaml-formatter"?`name: garage-miii
domain: example.com
tools: 563
features:
  - zero-upload
  - offline-pwa`:v==="xml-formatter"?"<urlset><url><loc>/</loc><priority>1.0</priority></url></urlset>":y.lang==="css"?".card{display:flex;gap:12px;padding:16px;border:2px solid #111;}":y.lang==="graphql"?"query GetTools($cat:String!){tools(category:$cat){id name description}}":'<div class="card"><h2>Garage Miii</h2><p>Zero uploads.</p></div>';t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-fmt>Format / Pretty</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-min>${v==="yaml-formatter"?"Convert to JSON":"Minify"}</button>
          <button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-copy>Copy Output</button>
        </div>
        <div class="jk-split" style="margin-top:10px">
          <textarea class="jk-textarea jk-mono" rows="11" data-in>${S(j||d)}</textarea>
          <textarea class="jk-textarea jk-mono" rows="11" readonly data-out></textarea>
        </div>
        <div class="jk-status" data-st style="margin-top:10px"></div>
      </div>
    `;const r=t.root.querySelector("[data-in]"),c=t.root.querySelector("[data-out]"),a=t.root.querySelector("[data-st]"),l=o=>{let n=0;const e=/^<(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)\b/i;return o.replace(/>\s*</g,`>
<`).split(`
`).map(i=>{const u=i.trim();if(!u)return"";/^<\/\w/.test(u)&&(n=Math.max(0,n-1));const s="  ".repeat(n)+u;return/^<\w[^>]*[^/]>$/.test(u)&&!u.includes("</")&&!e.test(u)&&n++,s}).filter(Boolean).join(`
`)},p=(o=!1)=>{try{if(v==="sql-formatter")c.value=o?r.value.replace(/\s+/g," ").trim():lt(r.value),a.textContent=o?"Minified SQL.":"Formatted SQL.";else if(v==="yaml-formatter"){const n=Z.load(r.value);c.value=o?JSON.stringify(n,null,2):Z.dump(n,{indent:2}),a.textContent=o?"Converted YAML to JSON.":"Valid YAML formatted."}else if(v==="xml-formatter"){const e=new DOMParser().parseFromString(r.value,"application/xml").querySelector("parsererror");if(e)throw new Error(e.textContent||"Invalid XML");c.value=o?r.value.replace(/>\s+</g,"><").trim():l(r.value),a.textContent="Valid XML."}else y.lang==="html"?(c.value=o?r.value.replace(/<!--[\s\S]*?-->/g,"").replace(/>\s+</g,"><").replace(/\s{2,}/g," ").trim():l(r.value),a.textContent=o?"Minified HTML.":"Formatted HTML."):(c.value=o?r.value.replace(/\s+/g," ").replace(/\s*([{:;,}])\s*/g,"$1").trim():r.value.replace(/([{;])\s*/g,`$1
  `).replace(/\s*}/g,`
}
`).trim(),a.textContent=o?"Minified code.":"Formatted code.")}catch(n){c.value=`Error: ${n instanceof Error?n.message:String(n)}`,a.textContent=c.value}};t.root.querySelector("[data-fmt]").addEventListener("click",()=>p(!1)),t.root.querySelector("[data-min]").addEventListener("click",()=>p(!0)),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(c.value)),p(y.mode==="to-json"||y.mode==="minify"||y.op==="minify");return}if(v==="timestamp-converter"){const d=Math.floor(Date.now()/1e3);t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <label class="jk-field" style="max-width:260px"><span>Unix Timestamp (sec or ms)</span><input class="jk-input jk-mono" data-ts value="${d}" /></label>
          <button type="button" class="jk-btn jk-btn--primary" data-now style="align-self:end">Now</button>
        </div>
        <div class="jk-stats" data-out></div>
      </div>
    `;const r=t.root.querySelector("[data-ts]"),c=t.root.querySelector("[data-out]"),a=()=>{const l=Number(r.value.trim()),p=Math.abs(l)<1e12?l*1e3:l,o=new Date(p);c.innerHTML=isNaN(o.getTime())?'<div class="jk-stat"><span>Status</span><strong>Invalid Timestamp</strong></div>':`
          <div class="jk-stat"><span>ISO 8601 (UTC)</span><strong class="jk-mono">${o.toISOString()}</strong></div>
          <div class="jk-stat"><span>Local Time</span><strong>${o.toLocaleString()}</strong></div>
          <div class="jk-stat"><span>Seconds</span><strong class="jk-mono">${Math.floor(p/1e3)}</strong></div>
          <div class="jk-stat"><span>Milliseconds</span><strong class="jk-mono">${Math.floor(p)}</strong></div>
        `};r.addEventListener("input",a),t.root.querySelector("[data-now]").addEventListener("click",()=>{r.value=String(Math.floor(Date.now()/1e3)),a()}),a();return}if(v==="network-tools"){const d=String(y.mode||"subnet");if(d==="ipv6"){t.root.innerHTML=`
        <div class="jk-panel">
          <label class="jk-field" style="max-width:440px"><span>IPv6 Address / Prefix (e.g. 2001:db8::1/64)</span><input class="jk-input jk-mono" data-cidr value="2001:db8::1/64" /></label>
          <div class="jk-stats" data-out></div>
        </div>
      `;const o=t.root.querySelector("[data-cidr]"),n=t.root.querySelector("[data-out]"),e=()=>{const[i,u]=o.value.trim().split("/"),s=pt(i||""),g=u!==void 0&&u!==""?Number(u):64;if(!s||!Number.isInteger(g)||g<0||g>128){n.innerHTML='<div class="jk-stat"><span>Error</span><strong>Enter a valid IPv6 address (optional /0–/128)</strong></div>';return}const k=ut(s),m=k==="::1"?"Loopback":s.startsWith("fe80:")?"Link-Local Unicast":s.startsWith("fc")||s.startsWith("fd")?"Unique Local (ULA)":s.startsWith("ff")?"Multicast":s.startsWith("2001:0db8:")?"Documentation (RFC 3849)":"Global Unicast",b=128-g,L=b<=53?(2**b).toLocaleString():`2^${b}`;n.innerHTML=`
          <div class="jk-stat"><span>Compressed (RFC 5952)</span><strong class="jk-mono">${k}/${g}</strong></div>
          <div class="jk-stat"><span>Full Expanded</span><strong class="jk-mono">${s}</strong></div>
          <div class="jk-stat"><span>Address Type</span><strong>${m}</strong></div>
          <div class="jk-stat"><span>Addresses in /${g}</span><strong class="jk-mono">${L}</strong></div>
        `};o.addEventListener("input",e),e();return}if(d==="range"){t.root.innerHTML=`
        <div class="jk-panel">
          <div class="jk-grid-2" style="max-width:540px">
            <label class="jk-field"><span>Start IPv4</span><input class="jk-input jk-mono" data-s value="192.168.1.0" /></label>
            <label class="jk-field"><span>End IPv4</span><input class="jk-input jk-mono" data-e value="192.168.1.255" /></label>
          </div>
          <pre class="jk-code-pre" data-out style="margin-top:12px"></pre>
        </div>
      `;const o=t.root.querySelector("[data-s]"),n=t.root.querySelector("[data-e]"),e=t.root.querySelector("[data-out]"),i=()=>{const u=V(o.value),s=V(n.value);if(u===null||s===null){e.textContent="Enter valid IPv4 start and end addresses.";return}const g=mt(u,s);e.textContent=`Range covers ${(Math.abs(s-u)+1).toLocaleString()} IP(s) across ${g.length} CIDR block(s):

${g.join(`
`)}`};[o,n].forEach(u=>u.addEventListener("input",i)),i();return}t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <label class="jk-field" style="flex:1;max-width:360px"><span>IPv4 / CIDR${d==="convert"?" or 32-bit Integer":" (e.g. 192.168.10.42/24)"}</span><input class="jk-input jk-mono" data-cidr value="192.168.10.42/24" /></label>
          ${d==="split"?'<label class="jk-field" style="width:160px"><span>Split Into</span><select class="jk-select" data-sub><option value="2">2 Subnets</option><option value="4" selected>4 Subnets</option><option value="8">8 Subnets</option></select></label>':""}
        </div>
        <div class="jk-stats" data-out></div>
        ${d==="split"?'<div class="jk-table-wrap" data-split-tbl style="margin-top:12px"></div>':""}
      </div>
    `;const r=t.root.querySelector("[data-cidr]"),c=t.root.querySelector("[data-sub]"),a=t.root.querySelector("[data-split-tbl]"),l=t.root.querySelector("[data-out]"),p=()=>{const o=r.value.trim(),[n,e]=o.split("/");let i=V(n||"");i===null&&/^\d+$/.test(o)&&Number(o)<=4294967295&&(i=Number(o)>>>0);const u=e!==void 0&&e!==""?Number(e):24;if(i===null||!Number.isInteger(u)||u<0||u>32){l.innerHTML='<div class="jk-stat"><span>Error</span><strong>Enter valid IPv4/CIDR (prefix 0–32)</strong></div>',a&&(a.innerHTML="");return}const s=u,g=s===0?0:-1<<32-s>>>0,k=(i&g)>>>0,m=(k|~g>>>0)>>>0,b=s>=31?s===32?1:2:Math.max(0,2**(32-s)-2),L=[i>>>24&255,i>>>16&255,i>>>8&255,i&255].map(w=>w.toString(2).padStart(8,"0")).join(".");if(l.innerHTML=`
        <div class="jk-stat"><span>IPv4 / Network</span><strong class="jk-mono">${R(k)}/${s}</strong></div>
        <div class="jk-stat"><span>Subnet Mask</span><strong class="jk-mono">${R(g)}</strong></div>
        <div class="jk-stat"><span>Usable Range</span><strong class="jk-mono">${R(k+(s<31?1:0))} - ${R(m-(s<31?1:0))}</strong></div>
        <div class="jk-stat"><span>Broadcast</span><strong class="jk-mono">${R(m)}</strong></div>
        <div class="jk-stat"><span>Usable Hosts</span><strong class="jk-mono">${b.toLocaleString()}</strong></div>
        <div class="jk-stat"><span>32-bit Int / Hex</span><strong class="jk-mono">${i} / 0x${i.toString(16).padStart(8,"0").toUpperCase()}</strong></div>
        <div class="jk-stat"><span>Binary</span><strong class="jk-mono" style="font-size:0.75rem">${L}</strong></div>
      `,a&&c){const w=Number(c.value)||4,A=Math.round(Math.log2(w)),E=s+A;if(E>32)a.innerHTML='<p class="jk-status">Cannot split further past /32.</p>';else{const C=2**(32-E),x=Array.from({length:w},(z,O)=>{const D=k+O*C>>>0,W=D+C-1>>>0;return`<tr><td class="jk-mono">${R(D)}/${E}</td><td class="jk-mono">${R(D)} – ${R(W)}</td><td>${C.toLocaleString()}</td></tr>`});a.innerHTML=`<table class="jk-table"><thead><tr><th>Subnet</th><th>Range</th><th>Total IPs</th></tr></thead><tbody>${x.join("")}</tbody></table>`}}};r.addEventListener("input",p),c?.addEventListener("change",p),p();return}if(v==="url-tools"){const d=String(y.mode||"parse"),r=d==="utm"||d==="query";t.root.innerHTML=`
      <div class="jk-panel">
        <label class="jk-field"><span>URL</span><input class="jk-input jk-mono" data-u value="${S(j||"/tools/image-compress/?utm_source=google&utm_medium=cpc&utm_campaign=launch&ref=home")}" /></label>
        ${r?`<div class="jk-grid-3" style="margin:10px 0">
                <label class="jk-field"><span>${d==="utm"?"utm_source":"Param 1 (key=value)"}</span><input class="jk-input jk-mono" data-p1 value="${d==="utm"?"newsletter":"page=1"}" /></label>
                <label class="jk-field"><span>${d==="utm"?"utm_medium":"Param 2 (key=value)"}</span><input class="jk-input jk-mono" data-p2 value="${d==="utm"?"email":"sort=popular"}" /></label>
                <label class="jk-field"><span>${d==="utm"?"utm_campaign":"Param 3 (key=value)"}</span><input class="jk-input jk-mono" data-p3 value="${d==="utm"?"spring_2026":"local=true"}" /></label>
              </div>`:""}
        <div class="jk-row" style="margin:10px 0">
          ${r?'<button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-apply-qs>Apply Parameters to URL</button>':""}
          <button type="button" class="jk-btn ${r?"jk-btn--secondary":"jk-btn--primary"} jk-btn--sm" data-clean>Strip Tracking / UTM Params</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-copy>Copy URL</button>
        </div>
        <div class="jk-stats" data-out></div>
        <pre class="jk-code-pre" data-qs></pre>
      </div>
    `;const c=t.root.querySelector("[data-u]"),a=t.root.querySelector("[data-out]"),l=t.root.querySelector("[data-qs]"),p=()=>{try{const o=new URL(c.value.trim());a.innerHTML=`
          <div class="jk-stat"><span>Protocol</span><strong class="jk-mono">${S(o.protocol)}</strong></div>
          <div class="jk-stat"><span>Host</span><strong class="jk-mono">${S(o.host)}</strong></div>
          <div class="jk-stat"><span>Pathname</span><strong class="jk-mono">${S(o.pathname)}</strong></div>
          <div class="jk-stat"><span>Params</span><strong>${[...o.searchParams.keys()].length}</strong></div>
        `,l.textContent=JSON.stringify(Object.fromEntries(o.searchParams.entries()),null,2)}catch{a.innerHTML='<div class="jk-stat"><span>Status</span><strong>Enter a full URL starting with https://</strong></div>',l.textContent="{}"}};t.root.querySelector("[data-apply-qs]")?.addEventListener("click",()=>{try{const o=new URL(c.value.trim()),n=["p1","p2","p3"].map(e=>t.root.querySelector(`[data-${e}]`).value.trim());d==="utm"?["utm_source","utm_medium","utm_campaign"].forEach((i,u)=>{n[u]?o.searchParams.set(i,n[u]):o.searchParams.delete(i)}):n.forEach(e=>{const i=e.indexOf("=");i>0&&o.searchParams.set(e.slice(0,i).trim(),e.slice(i+1).trim())}),c.value=o.toString(),p(),B("Updated URL query parameters","ok")}catch{B("Enter a valid base URL starting with https://","err")}}),t.root.querySelector("[data-clean]").addEventListener("click",()=>{try{const o=new URL(c.value.trim());for(const n of[...o.searchParams.keys()])/^(utm_|fbclid|gclid|mc_|msclkid|ref)/i.test(n)&&o.searchParams.delete(n);c.value=o.toString(),p(),B("Stripped tracking parameters","ok")}catch{}}),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(c.value)),c.addEventListener("input",p),p();return}if(v==="cron-helper"){t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <label class="jk-field" style="flex:1"><span>5-Field Cron Expression (min hour dom month dow)</span><input class="jk-input jk-mono" data-c value="*/15 * * * *" /></label>
          <label class="jk-field" style="width:140px"><span>Timezone</span><select class="jk-select" data-tz><option value="utc" selected>UTC</option><option value="local">Local Time</option></select></label>
          <select class="jk-select" data-pre style="max-width:220px;align-self:end">
            <option value="*/15 * * * *">Every 15 minutes</option>
            <option value="0 * * * *">Every hour</option>
            <option value="0 9 * * 1-5">Weekdays at 09:00</option>
            <option value="0 0 * * 0">Weekly Sunday midnight</option>
          </select>
        </div>
        <pre class="jk-code-pre" data-out style="margin-top:12px"></pre>
      </div>
    `;const d=t.root.querySelector("[data-c]"),r=t.root.querySelector("[data-tz]"),c=t.root.querySelector("[data-pre]"),a=t.root.querySelector("[data-out]"),l=(o,n,e=!1)=>o==="*"?!0:o.split(",").some(i=>{const[u,s]=i.split("/"),g=s?Math.max(1,Number(s)||1):1;if(u==="*")return n%g===0;if(u.includes("-")){const[m,b]=u.split("-").map(Number),L=e&&n===0&&b===7?7:n;return L>=m&&L<=b&&(L-m)%g===0}const k=Number(u);return e&&k===7?n===0:k===n}),p=()=>{const o=d.value.trim().split(/\s+/);if(o.length!==5){a.textContent="Enter 5 space-separated fields: min hour day month weekday";return}const n=r.value==="utc",e=[],i=new Date;i.setSeconds(0,0);for(let u=1;u<=5e4&&e.length<10;u++){const s=new Date(i.getTime()+u*6e4),g=n?s.getUTCMinutes():s.getMinutes(),k=n?s.getUTCHours():s.getHours(),m=n?s.getUTCDate():s.getDate(),b=(n?s.getUTCMonth():s.getMonth())+1,L=n?s.getUTCDay():s.getDay();if(l(o[0],g)&&l(o[1],k)&&l(o[2],m)&&l(o[3],b)&&l(o[4],L,!0))if(n)e.push(s.toISOString().replace("T"," ").slice(0,16)+" UTC");else{const w=A=>String(A).padStart(2,"0");e.push(`${s.getFullYear()}-${w(s.getMonth()+1)}-${w(s.getDate())} ${w(s.getHours())}:${w(s.getMinutes())} Local`)}}a.textContent=`Schedule: ${d.value} (${n?"UTC":"Local Time"})

Next 10 Run Times:
${e.map((u,s)=>`  ${s+1}. ${u}`).join(`
`)||"No matches in next 34 days"}`};d.addEventListener("input",p),r.addEventListener("change",p),c.addEventListener("change",()=>{d.value=c.value,p()}),p();return}if(v==="chmod-calculator"){t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-grid-3">
          ${["Owner","Group","Public"].map((c,a)=>`<div class="jk-card-sm"><strong>${c}</strong>
                <label class="jk-check"><input type="checkbox" data-p="${a}" value="4" checked /> Read (4)</label>
                <label class="jk-check"><input type="checkbox" data-p="${a}" value="2" ${a===0?"checked":""} /> Write (2)</label>
                <label class="jk-check"><input type="checkbox" data-p="${a}" value="1" ${a===0||a===1||a===2?"checked":""} /> Execute (1)</label>
              </div>`).join("")}
        </div>
        <div class="jk-output-hero" style="margin-top:14px"><code class="jk-big-mono" data-out>chmod 755 file</code><button type="button" class="jk-btn jk-btn--primary" data-copy>Copy</button></div>
      </div>
    `;const d=t.root.querySelector("[data-out]"),r=()=>{const c=[0,0,0];t.root.querySelectorAll("[data-p]").forEach(l=>{l.checked&&(c[Number(l.dataset.p)]+=Number(l.value))});const a=c.map(l=>`${l&4?"r":"-"}${l&2?"w":"-"}${l&1?"x":"-"}`).join("");d.textContent=`chmod ${c.join("")}  (${a})`};t.root.querySelectorAll("input").forEach(c=>c.addEventListener("change",r)),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(d.textContent.split("  ")[0])),r();return}if(v==="code-playground"){const d=String(y.focus||"html"),r=d==="js"?`<style>body{font-family:ui-monospace,monospace;padding:20px;background:#0f172a;color:#e2e8f0}button{padding:8px 14px;border:0;border-radius:8px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer}</style>
<h3>JavaScript Sandbox</h3>
<button id="run">Run Demo</button>
<pre id="log"></pre>
<script>
const log = document.getElementById('log');
let n = 0;
function demo() { n++; log.textContent = 'Executed locally #' + n + ' at ' + new Date().toLocaleTimeString(); }
document.getElementById('run').addEventListener('click', demo);
demo();
<\/script>`:d==="css"?`<style>body{font-family:system-ui;padding:24px;background:#faf9f6}.card{padding:20px;border:2px solid #111318;border-radius:12px;background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;box-shadow:4px 4px 0 #111318}</style>
<div class="card"><h2>CSS Live Preview</h2><p>Edit styles on the left to see instant updates.</p></div>`:`<style>body{font-family:system-ui;padding:24px;background:#faf9f6}button{padding:10px 18px;border:2px solid #111;border-radius:8px;background:#2563eb;color:#fff;font-weight:700;cursor:pointer}</style>
<h2>Garage Miii Live Sandbox</h2>
<button onclick="document.getElementById('n').textContent = Number(document.getElementById('n').textContent) + 1">Clicks: <span id="n">0</span></button>`;t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row" style="margin-bottom:10px">
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-run>Run Preview</button>
          <button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-copy>Copy HTML</button>
        </div>
        <div class="jk-split">
          <textarea class="jk-textarea jk-mono" rows="12" data-code>${S(r)}</textarea>
          <div data-frame-host></div>
        </div>
      </div>
    `;const c=t.root.querySelector("[data-code]"),a=t.root.querySelector("[data-frame-host]");let l=null,p=0;const o=e=>{if(!document.body.contains(t.root)){window.removeEventListener("message",o);return}l&&e.source===l.contentWindow&&e.data?.type==="jk-sandbox-ready"&&l.contentWindow?.postMessage({type:"jk-sandbox-render",html:c.value},"*")};window.addEventListener("message",o);const n=()=>{a.innerHTML="";const e=document.createElement("iframe");e.className="jk-sandbox",e.setAttribute("sandbox","allow-scripts"),e.setAttribute("data-frame",""),e.title="Isolated live code preview",e.src="/sandbox-frame/",l=e,a.appendChild(e)};c.addEventListener("input",()=>{clearTimeout(p),p=window.setTimeout(n,240)}),t.root.querySelector("[data-run]").addEventListener("click",n),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(c.value)),n();return}if(v==="code-to-image"){t.root.innerHTML=`
      <div class="jk-panel">
        <textarea class="jk-textarea jk-mono" rows="6" data-code>export function compressLocally(blob: Blob) {
  return createImageBitmap(blob); // 0 bytes uploaded
}</textarea>
        <div class="jk-row" style="margin:12px 0"><button type="button" class="jk-btn jk-btn--primary" data-dl>Download PNG Snapshot</button></div>
        <canvas data-cv style="max-width:100%;border-radius:12px"></canvas>
      </div>
    `;const d=t.root.querySelector("[data-code]"),r=t.root.querySelector("[data-cv]"),c=()=>{const a=d.value.split(`
`);r.width=960,r.height=Math.max(260,140+a.length*30);const l=r.getContext("2d"),p=l.createLinearGradient(0,0,r.width,r.height);p.addColorStop(0,"#2563eb"),p.addColorStop(1,"#7c3aed"),l.fillStyle=p,l.fillRect(0,0,r.width,r.height),l.fillStyle="#0f172a",l.beginPath(),l.roundRect(48,42,r.width-96,r.height-84,16),l.fill(),["#ef4444","#f59e0b","#22c55e"].forEach((o,n)=>{l.fillStyle=o,l.beginPath(),l.arc(76+n*22,68,6,0,Math.PI*2),l.fill()}),l.fillStyle="#e2e8f0",l.font="18px ui-monospace, SFMono-Regular, Menlo, monospace",a.forEach((o,n)=>l.fillText(o,72,114+n*30))};d.addEventListener("input",c),t.root.querySelector("[data-dl]").addEventListener("click",()=>r.toBlob(a=>a&&nt(a,"code-snapshot.png"))),c();return}if(v==="keyboard-tester"){t.root.innerHTML='<div class="jk-panel" style="text-align:center"><p class="jk-muted">Press any key on your keyboard</p><div class="jk-big-timer jk-mono" data-k>Waiting...</div><div class="jk-stats" data-s></div></div>';const d=t.root.querySelector("[data-k]"),r=t.root.querySelector("[data-s]"),c=a=>{if(!document.body.contains(t.root))return window.removeEventListener("keydown",c);d.textContent=a.key===" "?"Space":a.key;const l=["Standard","Left","Right","Numpad"];r.innerHTML=`<div class="jk-stat"><span>event.code</span><strong class="jk-mono">${S(a.code)}</strong></div><div class="jk-stat"><span>event.key</span><strong class="jk-mono">${S(a.key)}</strong></div><div class="jk-stat"><span>Location</span><strong>${l[a.location]||"Standard"}</strong></div><div class="jk-stat"><span>Modifiers</span><strong>${[a.metaKey&&"Meta",a.ctrlKey&&"Ctrl",a.altKey&&"Alt",a.shiftKey&&"Shift"].filter(Boolean).join("+")||"None"}</strong></div>`};window.addEventListener("keydown",c);return}if(v==="browser-info"||v==="user-agent"){t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-stats">
          <div class="jk-stat"><span>Viewport</span><strong class="jk-mono">${window.innerWidth} × ${window.innerHeight}</strong></div>
          <div class="jk-stat"><span>Device Pixel Ratio</span><strong class="jk-mono">${window.devicePixelRatio}x</strong></div>
          <div class="jk-stat"><span>Language</span><strong class="jk-mono">${S(navigator.language)}</strong></div>
          <div class="jk-stat"><span>CPU Cores</span><strong class="jk-mono">${navigator.hardwareConcurrency||"—"}</strong></div>
        </div>
        <label class="jk-field" style="margin-top:12px"><span>User-Agent String</span><textarea class="jk-textarea jk-mono" rows="3" readonly>${S(navigator.userAgent)}</textarea></label>
      </div>
    `;return}if(v==="http-client"){const d=String(y.target||"fetch"),r=y.mode==="import";t.root.innerHTML=`
      <div class="jk-panel">
        ${r?`<label class="jk-field" style="margin-bottom:10px"><span>Paste cURL Command to Convert</span><textarea class="jk-textarea jk-mono" rows="3" data-curl>curl -X POST "https://api.example.com/v1/tools" -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" -d '{"local":true}'</textarea></label>`:""}
        <div class="jk-grid-3">
          <label class="jk-field"><span>Method</span><select class="jk-select" data-m><option>GET</option><option ${r?"selected":""}>POST</option><option>PUT</option><option>DELETE</option></select></label>
          <label class="jk-field" style="grid-column:span 2"><span>Endpoint URL</span><input class="jk-input jk-mono" data-u value="https://api.example.com/v1/tools" /></label>
        </div>
        <label class="jk-field" style="margin:10px 0"><span>Snippet Target</span><select class="jk-select" data-t style="max-width:220px">
          ${["fetch","curl","axios","httpie"].map(m=>`<option value="${m}" ${m===d?"selected":""}>${m}</option>`).join("")}
        </select></label>
        <pre class="jk-code-pre" data-out></pre>
        <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy style="margin-top:10px">Copy Code</button>
      </div>
    `;const c=t.root.querySelector("[data-m]"),a=t.root.querySelector("[data-u]"),l=t.root.querySelector("[data-t]"),p=t.root.querySelector("[data-curl]"),o=t.root.querySelector("[data-out]");let n={Accept:"application/json"},e="",i="";const u=m=>{const b=m.replace(/\\\r?\n/g," ").trim(),L=[];let w="",A=null,E=!1;for(let C=0;C<b.length;C++){const x=b[C];A==="'"?(x==="'"?A=null:w+=x,E=!0):A==='"'?(x==='"'?A=null:x==="\\"&&C+1<b.length?w+=b[++C]:w+=x,E=!0):x==="'"||x==='"'?(A=x,E=!0):x==="\\"&&C+1<b.length?(w+=b[++C],E=!0):/\s/.test(x)?E&&(L.push(w),w="",E=!1):(w+=x,E=!0)}return A!==null?null:(E&&L.push(w),L)},s=()=>{if(!p)return;i="",e="";const m={},b=u(p.value);if(!b||!b.length){i="Invalid cURL command (unclosed quote or empty input).",a.value="",n={};return}const L=new Set(["-X","--request","-H","--header","-d","--data","--data-raw","--data-binary","--data-urlencode","--data-ascii","--json","-A","--user-agent","-e","--referer","-b","--cookie","-c","--cookie-jar","-u","--user","-o","--output","-F","--form","--url","--resolve","--connect-timeout","-m","--max-time","-x","--proxy","--cacert","--cert","--key"]),w=[];let A=null,E=!1;const C=[],x=[],z=[];let O=b[0].toLowerCase()==="curl"?1:0,D=!1;const W=T=>{const M=T.indexOf("=");M>=0?C.push([T.slice(0,M),T.slice(M+1)]):C.push([T,""])};for(;O<b.length;O++){const T=b[O];if(!D&&T==="--"){D=!0;continue}if(!D&&T.startsWith("-")){const M=T.indexOf("="),h=M>0?T.slice(0,M):T,X=M>0?T.slice(M+1):null,P=()=>X!==null?X:O+1<b.length?b[++O]:null;if(h==="-G"||h==="--get")E=!0;else if(h==="-X"||h==="--request"){const $=P();$&&(A=$.toUpperCase())}else if(h==="--url"){const $=P();$&&w.push($)}else if(h==="-H"||h==="--header"){const $=P();if($){const H=$.indexOf(":");H>0&&(m[$.slice(0,H).trim()]=$.slice(H+1).trim())}}else if(h==="--data-urlencode"){const $=P();if($!==null){W($);const H=$.indexOf("="),et=H>=0?`${encodeURIComponent($.slice(0,H))}=${encodeURIComponent($.slice(H+1))}`:encodeURIComponent($);x.push(et)}}else if(h==="-d"||h==="--data"||h==="--data-raw"||h==="--data-binary"||h==="--data-ascii"||h==="--json"){const $=P();if($!==null){if(x.push($),h!=="--json")for(const H of $.split("&"))H&&W(H);h==="--json"&&!Object.keys(m).some(H=>H.toLowerCase()==="content-type")&&(m["Content-Type"]="application/json")}}else if(h==="-F"||h==="--form")P(),z.push(h);else if(h==="-e"||h==="--referer"){const $=P();$&&(m.Referer=$)}else if(h==="-A"||h==="--user-agent"){const $=P();$&&(m["User-Agent"]=$)}else L.has(h)&&P();continue}/^https?:\/\//i.test(T)&&w.push(T)}if(z.length){i=`Unsupported cURL option (${z.join(", ")}) cannot be losslessly converted — generation paused.`,a.value="",n={};return}const _=[...new Set(w)];if(_.length!==1){i=_.length===0?"Could not identify a target URL in cURL command — code generation paused for safety.":`Ambiguous cURL command (${_.length} URLs found) — specify a single target URL.`,a.value="",n={};return}try{const T=new URL(_[0]);if(T.protocol!=="http:"&&T.protocol!=="https:")throw new Error("protocol");if(E&&(C.length||x.length)){if(C.length)for(const[M,h]of C)T.searchParams.append(M,h);else for(const M of x.join("&").split("&")){const h=M.indexOf("=");h>=0?T.searchParams.append(M.slice(0,h),M.slice(h+1)):M&&T.searchParams.append(M,"")}e="",c.value=A||"GET"}else e=x.join("&"),c.value=A||(e?"POST":"GET");a.value=T.toString()}catch{i=`Invalid destination URL: ${_[0]}`,a.value="",n={};return}n=Object.keys(m).length?m:{Accept:"application/json"}},g=m=>`'${m.replace(/'/g,"'\\''")}'`,k=()=>{if(r&&i){o.textContent=`// ${i}`;return}const m=c.value,b=a.value.trim(),L=l.value;if(!b){o.textContent="// Enter a valid HTTP/HTTPS endpoint URL.";return}const w=JSON.stringify(n,null,2);if(L==="curl"){const A=Object.entries(n).map(([E,C])=>`  -H ${g(`${E}: ${C}`)}`).join(` \\
`);o.textContent=`curl -X ${m} ${g(b)} \\
${A}${e?` \\
  -d ${g(e)}`:""}`}else if(L==="axios")o.textContent=`const { data } = await axios({
  method: '${m.toLowerCase()}',
  url: ${JSON.stringify(b)},
  headers: ${w}${e?`,
  data: ${JSON.stringify(e)}`:""}
});`;else if(L==="httpie"){const A=Object.entries(n).map(([C,x])=>g(`${C}:${x}`)).join(" "),E=`http ${m} ${g(b)}${A?` ${A}`:""}`;o.textContent=e?`printf '%s' ${g(e)} | ${E}`:E}else o.textContent=`const res = await fetch(${JSON.stringify(b)}, {
  method: '${m}',
  headers: ${w}${e?`,
  body: ${JSON.stringify(e)}`:""}
});
const data = await res.json();`};p?.addEventListener("input",()=>{s(),k()}),[c,a,l].forEach(m=>{m.addEventListener("input",k),m.addEventListener("change",k)}),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(o.textContent||"")),r&&s(),k();return}if(v==="git-tools"){const d=String(y.mode||"gitignore");if(d==="github"){t.root.innerHTML=`
        <div class="jk-panel">
          <label class="jk-field"><span>GitHub URL</span><input class="jk-input jk-mono" data-gh value="${S(j||"https://github.com/withastro/astro/blob/main/packages/astro/package.json")}" /></label>
          <div class="jk-stats" data-stats></div>
          <pre class="jk-code-pre" data-out></pre>
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy style="margin-top:10px">Copy Raw / Clone Info</button>
        </div>
      `;const a=t.root.querySelector("[data-gh]"),l=t.root.querySelector("[data-stats]"),p=t.root.querySelector("[data-out]"),o=()=>{try{const e=new URL(a.value.trim()).pathname.replace(/^\/|\/$/g,"").split("/"),i=e[0]||"",u=(e[1]||"").replace(/\.git$/,""),s=e[2]||"repo",g=e[3]||"main",k=e.slice(4).join("/");if(!i||!u)throw new Error("Missing owner/repo");const m=s==="blob"&&k?`https://raw.githubusercontent.com/${i}/${u}/${g}/${k}`:"";l.innerHTML=`
            <div class="jk-stat"><span>Owner</span><strong class="jk-mono">${S(i)}</strong></div>
            <div class="jk-stat"><span>Repository</span><strong class="jk-mono">${S(u)}</strong></div>
            <div class="jk-stat"><span>Resource</span><strong>${S(s)}</strong></div>
            <div class="jk-stat"><span>Branch / Ref</span><strong class="jk-mono">${S(g)}</strong></div>
          `,p.textContent=[`HTTPS Clone: git clone https://github.com/${i}/${u}.git`,`SSH Clone:   git clone git@github.com:${i}/${u}.git`,k?`File Path:   ${k}`:"",m?`Raw URL:     ${m}`:""].filter(Boolean).join(`
`)}catch{l.innerHTML='<div class="jk-stat"><span>Status</span><strong>Enter a valid https://github.com/owner/repo URL</strong></div>',p.textContent=""}};a.addEventListener("input",o),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(p.textContent||"")),o();return}if(d==="semver"){t.root.innerHTML=`
        <div class="jk-panel">
          <label class="jk-field" style="max-width:300px"><span>SemVer String (e.g. 2.4.1-beta.1+build.42)</span><input class="jk-input jk-mono" data-sv value="2.4.1-beta.1" /></label>
          <div class="jk-stats" data-stats></div>
        </div>
      `;const a=t.root.querySelector("[data-sv]"),l=t.root.querySelector("[data-stats]"),p=()=>{const o=a.value.trim().replace(/^v/i,"").match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+([0-9A-Za-z.-]+))?$/);if(!o){l.innerHTML='<div class="jk-stat"><span>Error</span><strong>Invalid SemVer 2.0.0 string</strong></div>';return}const[n,e,i]=[Number(o[1]),Number(o[2]),Number(o[3])];l.innerHTML=`
          <div class="jk-stat"><span>Major.Minor.Patch</span><strong class="jk-mono">${n}.${e}.${i}</strong></div>
          <div class="jk-stat"><span>Prerelease / Build</span><strong class="jk-mono">${S(o[4]||"none")} / ${S(o[5]||"none")}</strong></div>
          <div class="jk-stat"><span>Next Patch</span><strong class="jk-mono">${n}.${e}.${i+1}</strong></div>
          <div class="jk-stat"><span>Next Minor</span><strong class="jk-mono">${n}.${e+1}.0</strong></div>
          <div class="jk-stat"><span>Next Major</span><strong class="jk-mono">${n+1}.0.0</strong></div>
        `};a.addEventListener("input",p),p();return}if(d==="commit"||d==="branch"){t.root.innerHTML=`
        <div class="jk-panel">
          <div class="jk-grid-3">
            <label class="jk-field"><span>Type</span><select class="jk-select" data-ty>${["feat","fix","docs","refactor","perf","test","chore","ci"].map(e=>`<option value="${e}">${e}</option>`).join("")}</select></label>
            <label class="jk-field"><span>${d==="commit"?"Scope (optional)":"Issue / Ticket ID"}</span><input class="jk-input jk-mono" data-sc value="${d==="commit"?"tools":"JK-142"}" /></label>
            <label class="jk-field"><span>Summary</span><input class="jk-input" data-msg value="Add local browser file chaining" /></label>
          </div>
          <div class="jk-output-hero" style="margin-top:12px"><code class="jk-big-mono" data-out></code><button type="button" class="jk-btn jk-btn--primary" data-copy>Copy</button></div>
        </div>
      `;const a=t.root.querySelector("[data-ty]"),l=t.root.querySelector("[data-sc]"),p=t.root.querySelector("[data-msg]"),o=t.root.querySelector("[data-out]"),n=()=>{const e=l.value.trim(),i=p.value.trim();if(d==="commit")o.textContent=`${a.value}${e?`(${e})`:""}: ${i}`;else{const u=i.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");o.textContent=`${a.value}/${e?`${e.toLowerCase().replace(/[^a-z0-9-]+/g,"-")}-`:""}${u}`}};[a,l,p].forEach(e=>{e.addEventListener("input",n),e.addEventListener("change",n)}),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(o.textContent||"")),n();return}const r={node:`node_modules/
dist/
.astro/
.env
.env.local
.DS_Store
*.log`,python:`__pycache__/
*.py[cod]
.venv/
.pytest_cache/
.env`,macos:`.DS_Store
.AppleDouble
.Spotlight-V100
.Trashes`,go:`bin/
*.exe
*.test
*.out
vendor/
.env`};t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row" style="margin-bottom:10px">
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-tpl="node">Node / Astro</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-tpl="python">Python</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-tpl="go">Go</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-tpl="macos">macOS</button>
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy>Copy</button>
        </div>
        <textarea class="jk-textarea jk-mono" rows="10" data-out>${r.node}</textarea>
      </div>
    `;const c=t.root.querySelector("[data-out]");t.root.querySelectorAll("[data-tpl]").forEach(a=>a.addEventListener("click",()=>c.value=r[a.dataset.tpl])),t.root.querySelector("[data-copy]").addEventListener("click",()=>I(c.value));return}const f=String(y.set||""),q=["NUL","SOH","STX","ETX","EOT","ENQ","ACK","BEL","BS","TAB","LF","VT","FF","CR","SO","SI","DLE","DC1","DC2","DC3","DC4","NAK","SYN","ETB","CAN","EM","SUB","ESC","FS","GS","RS","US"],U=v==="http-status"?[["200 OK","Request succeeded"],["201 Created","Resource created"],["204 No Content","Succeeded with empty body"],["301 Moved Permanently","Permanent canonical redirect"],["302 Found","Temporary redirect"],["304 Not Modified","Cached resource valid"],["400 Bad Request","Malformed request syntax"],["401 Unauthorized","Authentication required"],["403 Forbidden","Authenticated but denied"],["404 Not Found","Resource does not exist"],["409 Conflict","State conflict on target resource"],["422 Unprocessable Content","Semantic validation error"],["429 Too Many Requests","Rate limit exceeded"],["500 Internal Server Error","Unhandled server failure"],["502 Bad Gateway","Invalid upstream response"],["503 Service Unavailable","Temporarily overloaded"],["504 Gateway Timeout","Upstream timed out"]]:v==="mime-lookup"?[[".html","text/html"],[".css","text/css"],[".js / .mjs","text/javascript"],[".json","application/json"],[".xml","application/xml"],[".csv","text/csv"],[".png","image/png"],[".jpg / .jpeg","image/jpeg"],[".webp","image/webp"],[".avif","image/avif"],[".svg","image/svg+xml"],[".ico","image/x-icon"],[".pdf","application/pdf"],[".zip","application/zip"],[".mp3","audio/mpeg"],[".wav","audio/wav"],[".mp4","video/mp4"],[".webm","video/webm"],[".wasm","application/wasm"]]:f==="ascii"?Array.from({length:128},(d,r)=>{const c="0x"+r.toString(16).toUpperCase().padStart(2,"0"),a=r.toString(8).padStart(3,"0"),l=r<32?q[r]:r===32?"SPACE":r===127?"DEL":String.fromCharCode(r);return[`Dec ${r} · ${c} · Oct ${a}`,l]}):f==="git"?[["git status","Inspect working tree and staged changes"],["git diff --staged","Review staged diff before committing"],["git switch -c feat/name","Create and switch to a new branch"],["git add -p","Interactively stage hunks"],["git commit --amend --no-edit","Amend last commit keeping message"],["git rebase -i HEAD~3","Interactively squash/reword last 3 commits"],["git stash push -u","Stash tracked and untracked work"],["git log --oneline --graph -n 20","Compact commit history graph"],["git cherry-pick <sha>","Apply a specific commit onto current branch"],["git reflog","Recover lost commits or reset history"]]:[["Content-Security-Policy","Restricts allowed script/style/connect/frame origins"],["Cache-Control","Controls browser and CDN caching TTL (e.g. max-age, no-store)"],["Strict-Transport-Security","Enforces HTTPS connections (HSTS)"],["X-Content-Type-Options","nosniff prevents MIME type sniffing"],["X-Frame-Options","Controls iframe embedding (DENY / SAMEORIGIN)"],["Referrer-Policy","Controls Referer header exposure across origins"],["Permissions-Policy","Restricts browser APIs like camera, mic, geolocation"],["Access-Control-Allow-Origin","Configures Cross-Origin Resource Sharing (CORS)"],["ETag / If-None-Match","Conditional cache revalidation token"],["Accept-Encoding / Content-Encoding","Negotiates gzip / br / zstd response compression"]];t.root.innerHTML=`
    <div class="jk-panel">
      <input class="jk-input" data-q placeholder="Filter reference..." style="max-width:360px;margin-bottom:12px" />
      <div class="jk-table-wrap"><table class="jk-table"><thead><tr><th>${f==="ascii"?"Code (Dec / Hex / Oct)":"Key"}</th><th>${f==="ascii"?"Character":"Description"}</th></tr></thead><tbody data-tb></tbody></table></div>
    </div>
  `;const N=t.root.querySelector("[data-q]"),J=t.root.querySelector("[data-tb]"),F=()=>{const d=N.value.trim().toLowerCase();J.innerHTML=U.filter(([r,c])=>!d||r.toLowerCase().includes(d)||c.toLowerCase().includes(d)).map(([r,c])=>`<tr><td class="jk-mono"><strong>${S(r)}</strong></td><td>${S(c)}</td></tr>`).join("")};N.addEventListener("input",F),F()}export{ft as mount};
