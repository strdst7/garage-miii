import{i as q,s as S,k as U,j as G,c as F,a as J,r as O,d as H,e as $,f as P}from"./BaseLayout.astro_astro_type_script_index_0_lang.BOiM0JWs.js";const T=["amber","anchor","atlas","aurora","bamboo","beacon","birch","breeze","canyon","cedar","cipher","cobalt","comet","compass","copper","coral","crimson","crystal","cypress","delta","drift","eclipse","ember","emerald","falcon","fern","flint","forest","frost","galaxy","glacier","granite","harbor","hazel","horizon","indigo","island","ivory","jasper","juniper","kayak","lantern","laurel","lichen","linden","lotus","lunar","maple","marble","meadow","mercury","meteor","mistral","mosaic","nebula","nimbus","north","obsidian","olive","onyx","opal","orbit","orchid","osprey","otter","pebble","phoenix","pine","planet","prism","quartz","quiver","raven","redwood","reef","ridge","river","saffron","sierra","silver","solstice","spruce","starling","summit","timber","topaz","tundra","velvet","verbena","voyage","walnut","whisper","willow","zephyr","zenith","zircon"];function L(e){const a=new Uint32Array(1),r=Math.floor(4294967296/e)*e;let s=0;do crypto.getRandomValues(a),s=a[0];while(s>=r);return s%e}function R(e){return Array.from(e,a=>a.toString(16).padStart(2,"0")).join("")}function M(e){let a="";for(let r=0;r<e.length;r++)a+=String.fromCharCode(e[r]);return btoa(a)}function V(e){const a=atob(e.trim()),r=new Uint8Array(a.length);for(let s=0;s<a.length;s++)r[s]=a.charCodeAt(s);return r}function x(e,a){const r=M(new Uint8Array(a)),s=r.match(/.{1,64}/g)?.join(`
`)||r;return`-----BEGIN ${e}-----
${s}
-----END ${e}-----`}function z(e){const a=String(e.preset.mode||"password"),r=String(e.preset.alphabet||""),s=r==="digits"||e.toolId==="pin-generator",c=r==="hex"||e.toolId==="random-hex",d=e.toolId==="random-base64"||a==="secret",u=a==="passphrase",h=s?"pin":u?"passphrase":c?"hex":d?"secret":"password";e.root.innerHTML=`
    <div class="jk-panel">
      <div class="jk-tabs" role="tablist">
        <button type="button" class="jk-tab ${h==="password"?"is-active":""}" data-mode="password">Password</button>
        <button type="button" class="jk-tab ${h==="passphrase"?"is-active":""}" data-mode="passphrase">Passphrase</button>
        <button type="button" class="jk-tab ${h==="pin"?"is-active":""}" data-mode="pin">Numeric PIN</button>
        <button type="button" class="jk-tab ${h==="hex"?"is-active":""}" data-mode="hex">Random Hex</button>
        <button type="button" class="jk-tab ${h==="secret"?"is-active":""}" data-mode="secret">API Secret / Base64</button>
      </div>
      <div class="jk-output-hero">
        <code class="jk-big-mono" data-out></code>
        <div class="jk-row">
          <button type="button" class="jk-btn jk-btn--primary" data-gen>Regenerate</button>
          <button type="button" class="jk-btn jk-btn--secondary" data-copy>Copy</button>
        </div>
      </div>
      <div class="jk-stats" data-stats></div>
      <div class="jk-grid-2" data-controls>
        <label class="jk-field"><span>Length / Words: <strong data-len-val>${s?6:u?5:c||d?32:20}</strong></span><input type="range" min="4" max="128" value="${s?6:u?5:c||d?32:20}" data-len /></label>
        <label class="jk-field"><span>Batch count</span><input type="number" min="1" max="50" value="5" data-count class="jk-input" /></label>
      </div>
      <div class="jk-check-row" data-opts>
        <label class="jk-check"><input type="checkbox" checked data-upper /> Uppercase (A-Z)</label>
        <label class="jk-check"><input type="checkbox" checked data-lower /> Lowercase (a-z)</label>
        <label class="jk-check"><input type="checkbox" checked data-num /> Digits (0-9)</label>
        <label class="jk-check"><input type="checkbox" checked data-sym /> Symbols (!@#$%^&*)</label>
        <label class="jk-check"><input type="checkbox" data-ambig /> Exclude ambiguous (0O1lI)</label>
      </div>
      <div class="jk-field">
        <div class="jk-row-between"><span>Batch output</span><button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-copy-all>Copy all</button></div>
        <textarea class="jk-textarea jk-mono" rows="6" readonly data-batch></textarea>
      </div>
    </div>
  `;let i=h;const b=e.root.querySelector("[data-out]"),k=e.root.querySelector("[data-stats]"),m=e.root.querySelector("[data-batch]"),y=e.root.querySelector("[data-len]"),g=e.root.querySelector("[data-len-val]"),w=e.root.querySelector("[data-count]"),j=e.root.querySelector("[data-opts]"),A=()=>{const o=Number(y.value);if(i==="pin"){let l="";for(let v=0;v<o;v++)l+=String(L(10));return{value:l,bits:Math.round(o*Math.log2(10))}}if(i==="passphrase"){const l=[];for(let v=0;v<o;v++)l.push(T[L(T.length)]);return{value:l.join("-"),bits:Math.round(o*Math.log2(T.length))}}if(i==="hex"){const l=new Uint8Array(Math.ceil(o/2));return crypto.getRandomValues(l),{value:R(l).slice(0,o),bits:o*4}}if(i==="secret"){const l=new Uint8Array(o);return crypto.getRandomValues(l),{value:M(l).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),bits:o*8}}let n="";e.root.querySelector("[data-upper]").checked&&(n+="ABCDEFGHIJKLMNOPQRSTUVWXYZ"),e.root.querySelector("[data-lower]").checked&&(n+="abcdefghijklmnopqrstuvwxyz"),e.root.querySelector("[data-num]").checked&&(n+="0123456789"),e.root.querySelector("[data-sym]").checked&&(n+="!@#$%^&*()-_=+[]{}"),e.root.querySelector("[data-ambig]").checked&&(n=n.replace(/[0O1lI]/g,"")),n||(n="abcdefghijklmnopqrstuvwxyz0123456789");let p="";for(let l=0;l<o;l++)p+=n[L(n.length)];return{value:p,bits:Math.round(o*Math.log2(n.length))}},t=()=>{j.style.display=i==="password"?"flex":"none",i==="passphrase"?(y.min="3",y.max="12",Number(y.value)>12&&(y.value="5")):i==="pin"?(y.min="4",y.max="16",Number(y.value)>16&&(y.value="6")):(y.min="4",y.max="128"),g.textContent=y.value;const o=Math.max(1,Math.min(50,Number(w.value)||5)),n=[];let p=0;for(let v=0;v<o;v++){const f=A();n.push(f.value),p=f.bits}b.textContent=n[0],m.value=n.join(`
`);const l=p>=100?"Very Strong":p>=70?"Strong":p>=45?"Moderate":"Weak";k.innerHTML=`
      <div class="jk-stat"><span>Entropy</span><strong>~${p} bits</strong></div>
      <div class="jk-stat"><span>Strength</span><strong>${l}</strong></div>
      <div class="jk-stat"><span>Source</span><strong>Web Crypto CSPRNG</strong></div>
    `};e.root.querySelectorAll("[data-mode]").forEach(o=>{o.addEventListener("click",()=>{i=o.dataset.mode||"password",e.root.querySelectorAll("[data-mode]").forEach(n=>n.classList.toggle("is-active",n===o)),y.value=i==="pin"?"6":i==="passphrase"?"5":i==="hex"||i==="secret"?"32":"20",t()})}),e.root.querySelector("[data-gen]").addEventListener("click",t),e.root.querySelector("[data-copy]").addEventListener("click",()=>q(b.textContent||"")),e.root.querySelector("[data-copy-all]").addEventListener("click",()=>q(m.value,"Copied batch")),y.addEventListener("input",t),w.addEventListener("input",t),j.addEventListener("change",t),t()}async function D(e,a){const r=new TextEncoder,s=await crypto.subtle.importKey("raw",r.encode(e),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:a,iterations:21e4,hash:"SHA-256"},s,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}function W(e){const a=e.preset.tab==="file",r=e.preset.dir==="decrypt";e.root.innerHTML=`
    <div class="jk-panel">
      <div class="jk-tabs">
        <button type="button" class="jk-tab ${a?"":"is-active"}" data-tab="text">Text AES-256-GCM</button>
        <button type="button" class="jk-tab ${a?"is-active":""}" data-tab="file">File AES-256-GCM</button>
      </div>
      <div class="jk-grid-2">
        <label class="jk-field">
          <span>Operation</span>
          <select class="jk-select" data-dir>
            <option value="encrypt" ${r?"":"selected"}>Encrypt (PBKDF2 + AES-256-GCM)</option>
            <option value="decrypt" ${r?"selected":""}>Decrypt</option>
          </select>
        </label>
        <label class="jk-field">
          <span>Passphrase (required — never pre-filled with a shared secret)</span>
          <input type="password" class="jk-input" data-pass placeholder="Enter your own strong passphrase..." value="" autocomplete="new-password" />
        </label>
      </div>
      <div data-pane="text" ${a?"hidden":""}>
        <label class="jk-field">
          <span>Input text or ciphertext</span>
          <textarea class="jk-textarea jk-mono" rows="5" data-text-in placeholder="Paste plaintext to encrypt or JK1:... ciphertext to decrypt">${r?"":"Confidential note processed 100% locally via Web Crypto AES-256-GCM."}</textarea>
        </label>
        <div class="jk-row">
          <button type="button" class="jk-btn jk-btn--primary" data-run-text>Run AES-256-GCM</button>
          <button type="button" class="jk-btn jk-btn--secondary" data-demo-text>${r?"Load Demo Ciphertext":"Load Demo Sample"}</button>
          <button type="button" class="jk-btn jk-btn--secondary" data-swap>Move output to input</button>
          <button type="button" class="jk-btn jk-btn--ghost" data-copy-text>Copy output</button>
        </div>
        <label class="jk-field">
          <span>Result</span>
          <textarea class="jk-textarea jk-mono" rows="5" readonly data-text-out></textarea>
        </label>
      </div>
      <div data-pane="file" ${a?"":"hidden"}>
        <div data-file-drop></div>
        <div class="jk-panel" data-file-pending hidden style="margin-top:12px;padding:12px">
          <div class="jk-row" style="justify-content:space-between;align-items:center">
            <span data-file-name></span>
            <div class="jk-row">
              <button type="button" class="jk-btn jk-btn--primary" data-run-file>Run AES-256-GCM & Download</button>
              <button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-clear-file>Clear</button>
            </div>
          </div>
        </div>
        <div class="jk-status" data-file-status style="margin-top:10px"></div>
      </div>
    </div>
  `;const s=e.root.querySelector("[data-dir]"),c=e.root.querySelector("[data-pass]"),d=e.root.querySelector("[data-text-in]"),u=e.root.querySelector("[data-text-out]"),h=e.root.querySelector("[data-file-status]"),i=e.root.querySelector("[data-file-pending]"),b=e.root.querySelector("[data-file-name]");let k=null;e.root.querySelectorAll("[data-tab]").forEach(t=>{t.addEventListener("click",()=>{const o=t.dataset.tab;e.root.querySelectorAll("[data-tab]").forEach(n=>n.classList.toggle("is-active",n===t)),e.root.querySelectorAll("[data-pane]").forEach(n=>n.hidden=n.dataset.pane!==o)})});const m=async(t,o)=>{const n=crypto.getRandomValues(new Uint8Array(16)),p=crypto.getRandomValues(new Uint8Array(12)),l=await D(o,n),v=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:p},l,t)),f=new Uint8Array(n.length+p.length+v.length);return f.set(n,0),f.set(p,16),f.set(v,28),f},y="demo-sample-passphrase",g=async(t,o=!1)=>{const n=t??c.value;if(!n){S("Enter your passphrase first — encryption will not run without a secret","err"),c.focus();return}if(!o&&n===y){S("Choose your own private passphrase instead of the public demo phrase","err"),c.focus();return}try{if(s.value==="encrypt"){const p=await m(new TextEncoder().encode(d.value),n);u.value=`JK1:${M(p)}`}else{const p=d.value.trim().replace(/^JK1:/,""),l=V(p);if(l.length<29)throw new Error("Invalid ciphertext");const v=l.slice(0,16),f=l.slice(16,28),E=l.slice(28),C=await D(n,v),K=await crypto.subtle.decrypt({name:"AES-GCM",iv:f},C,E);u.value=new TextDecoder().decode(K)}S(`${s.value==="encrypt"?"Encrypted":"Decrypted"} locally${o?" (demo sample only)":""}`,"ok")}catch{u.value="",S("Decryption failed — check passphrase or ciphertext format","err")}},w=G();w&&(d.value=w),e.root.querySelector("[data-demo-text]").addEventListener("click",async()=>{const t="Confidential note processed 100% locally via Web Crypto AES-256-GCM.";if(s.value==="decrypt"){const o=await m(new TextEncoder().encode(t),y);d.value=`JK1:${M(o)}`,await g(y,!0)}else d.value=t,await g(y,!0)}),e.root.querySelector("[data-run-text]").addEventListener("click",()=>void g()),e.root.querySelector("[data-swap]").addEventListener("click",()=>{u.value&&(d.value=u.value,s.value=s.value==="encrypt"?"decrypt":"encrypt",u.value="")}),e.root.querySelector("[data-copy-text]").addEventListener("click",()=>q(u.value));const j=t=>{k=t,t.name.toLowerCase().endsWith(".jkenc")&&(s.value="decrypt"),b.innerHTML=`Ready: <strong>${$(t.name)}</strong> (${P(t.size)}) — enter a passphrase above, then click Run.`,i.hidden=!1,h.textContent=""},A=async(t,o,n=!1)=>{const p=o??c.value;if(!p){S("Enter your passphrase first — encryption will not run with an empty secret","err"),c.focus();return}if(!n&&p===y){S("Choose your own private passphrase instead of the public demo phrase","err"),c.focus();return}try{const l=new Uint8Array(await O(t));if(s.value==="encrypt"){const v=await m(l,p),f=new TextEncoder().encode("JKENC1"),E=new Uint8Array(f.length+v.length);E.set(f,0),E.set(v,6);const C=`${t.name}.jkenc`;H(new Blob([E],{type:"application/octet-stream"}),C),h.innerHTML=`Encrypted <strong>${$(t.name)}</strong> (${P(t.size)}) -> <strong>${$(C)}</strong> (${P(E.length)})${n?" <em>(demo sample passphrase used)</em>":""}`}else{if(new TextDecoder().decode(l.slice(0,6))!=="JKENC1"||l.length<35)throw new Error("Not a JKENC1 encrypted file");const f=l.slice(6,22),E=l.slice(22,34),C=l.slice(34),K=await D(p,f),B=await crypto.subtle.decrypt({name:"AES-GCM",iv:E},K,C),I=t.name.replace(/\.jkenc$/i,"")||"decrypted-file";H(new Blob([B]),I),h.innerHTML=`Decrypted <strong>${$(I)}</strong> (${P(B.byteLength)})${n?" <em>(demo sample passphrase used)</em>":""}`}}catch{h.textContent="File operation failed. Verify passphrase and .jkenc file.",S("File decrypt failed","err")}};e.root.querySelector("[data-run-file]").addEventListener("click",()=>{if(!k)return S("Select a file first","err");A(k)}),e.root.querySelector("[data-clear-file]").addEventListener("click",()=>{k=null,i.hidden=!0,h.textContent=""}),e.root.querySelector("[data-file-drop]").appendChild(F({title:r?"Drop encrypted .jkenc file to decrypt":"Drop any file to encrypt with AES-256-GCM",subtitle:"Files stay strictly in browser RAM — staged until you enter a passphrase and click Run",sampleLabel:r?"Test decrypt sample .jkenc":"Test with sample file",onFiles:t=>j(t[0]),onSample:async()=>{const t=c.value||"demo-sample-passphrase",o=!c.value;if(s.value==="decrypt"){const n=await m(new TextEncoder().encode("Garage Miii local AES-256-GCM decrypted sample!"),t),p=new TextEncoder().encode("JKENC1"),l=new Uint8Array(p.length+n.length);l.set(p,0),l.set(n,6),await A(new File([l],"secret-demo.txt.jkenc",{type:"application/octet-stream"}),t,o)}else await A(new File(["Garage Miii local AES-256-GCM test payload"],"secret-demo.txt",{type:"text/plain"}),t,o)}})),J().then(t=>{if(!t)return;e.root.querySelector('[data-tab="file"]')?.click(),j(t)})}function N(e){const a=new Uint8Array(4+e.length);return new DataView(a.buffer).setUint32(0,e.length,!1),a.set(e,4),a}function Y(e){const a=new Uint8Array(e);if(a.length<32)return null;const r=a.slice(a.length-32),s=new TextEncoder().encode("ssh-ed25519"),c=N(s),d=N(r),u=new Uint8Array(c.length+d.length);return u.set(c,0),u.set(d,c.length),`ssh-ed25519 ${M(u)} garage-miii@local`}function _(e){const a=String(e.preset.alg||"rsa-2048"),r=e.preset.view==="ssh"||e.toolId==="ssh-key-generator";e.root.innerHTML=`
    <div class="jk-panel">
      <div class="jk-grid-2">
        <label class="jk-field">
          <span>Key Algorithm</span>
          <select class="jk-select" data-alg>
            <option value="rsa-2048" ${a==="rsa-2048"?"selected":""}>RSA-2048 (RSASSA-PKCS1-v1_5 / PEM)</option>
            <option value="rsa-3072" ${a==="rsa-3072"?"selected":""}>RSA-3072 (High security PEM)</option>
            <option value="ecdsa-p256" ${a==="ecdsa-p256"?"selected":""}>ECDSA P-256 (NIST / JWK + PEM)</option>
            <option value="ed25519" ${a==="ed25519"?"selected":""}>Ed25519 (Modern SSH / Signing)</option>
          </select>
        </label>
        <div class="jk-field jk-end">
          <div class="jk-row">
            <button type="button" class="jk-btn jk-btn--primary" data-gen>Generate Key Pair</button>
            <button type="button" class="jk-btn jk-btn--secondary" data-dl-pub>Download Public</button>
            <button type="button" class="jk-btn jk-btn--ghost" data-dl-priv>Download Private</button>
          </div>
        </div>
      </div>
      <div class="jk-grid-2">
        <label class="jk-field">
          <div class="jk-row-between"><span>${r?"Public Key (OpenSSH / PEM)":"Public Key"}</span><button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-copy-pub>Copy Public</button></div>
          <textarea class="jk-textarea jk-mono" rows="10" readonly data-pub></textarea>
        </label>
        <label class="jk-field">
          <div class="jk-row-between"><span>Private Key (Never leaves device)</span><button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-copy-priv>Copy Private</button></div>
          <textarea class="jk-textarea jk-mono" rows="10" readonly data-priv></textarea>
        </label>
      </div>
      <div class="jk-status" data-fp></div>
    </div>
  `;const s=e.root.querySelector("[data-alg]"),c=e.root.querySelector("[data-pub]"),d=e.root.querySelector("[data-priv]"),u=e.root.querySelector("[data-fp]"),h=async()=>{c.value="Generating cryptographically secure keys locally...",d.value="";try{const i=s.value;let b,k=!1;if(i==="ed25519")try{b=await crypto.subtle.generateKey({name:"Ed25519"},!0,["sign","verify"]),k=!0}catch{b=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},!0,["sign","verify"]),S("Browser fell back to ECDSA P-256 (Ed25519 unsupported here)","info")}else if(i==="ecdsa-p256")b=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},!0,["sign","verify"]);else{const j=i==="rsa-3072"?3072:2048;b=await crypto.subtle.generateKey({name:"RSASSA-PKCS1-v1_5",modulusLength:j,publicExponent:new Uint8Array([1,0,1]),hash:"SHA-256"},!0,["sign","verify"])}const m=await crypto.subtle.exportKey("spki",b.publicKey),y=await crypto.subtle.exportKey("pkcs8",b.privateKey),g=k&&r?Y(m):null;c.value=g?`${g}

${x("PUBLIC KEY",m)}`:x("PUBLIC KEY",m),d.value=x("PRIVATE KEY",y);const w=new Uint8Array(await crypto.subtle.digest("SHA-256",m));u.innerHTML=`SHA-256 Fingerprint: <code>${R(w).match(/.{2}/g)?.join(":")}</code>`}catch(i){c.value=`Error: ${i instanceof Error?i.message:String(i)}`}};e.root.querySelector("[data-gen]").addEventListener("click",h),e.root.querySelector("[data-copy-pub]").addEventListener("click",()=>q(c.value,"Copied public key")),e.root.querySelector("[data-copy-priv]").addEventListener("click",()=>q(d.value,"Copied private key")),e.root.querySelector("[data-dl-pub]").addEventListener("click",()=>U(c.value,r?"id_garage-miii.pub":"public-key.pem")),e.root.querySelector("[data-dl-priv]").addEventListener("click",()=>U(d.value,"private-key.pem")),h()}function Z(e){const a="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567",r=e.toUpperCase().replace(/[^A-Z2-7]/g,"");let s="";for(const d of r){const u=a.indexOf(d);u>=0&&(s+=u.toString(2).padStart(5,"0"))}const c=new Uint8Array(Math.floor(s.length/8));for(let d=0;d<c.length;d++)c[d]=parseInt(s.slice(d*8,d*8+8),2);return c}function X(e){e.root.innerHTML=`
    <div class="jk-panel">
      <div class="jk-grid-2">
        <label class="jk-field">
          <span>Base32 Secret Key</span>
          <input type="text" class="jk-input jk-mono" data-secret value="JBSWY3DPEHPK3PXP" placeholder="Base32 secret..." />
        </label>
        <div class="jk-grid-2">
          <label class="jk-field"><span>Period (sec)</span><input type="number" class="jk-input" data-period value="30" min="10" max="120" /></label>
          <label class="jk-field"><span>Digits</span><select class="jk-select" data-digits><option value="6" selected>6</option><option value="8">8</option></select></label>
        </div>
      </div>
      <div class="jk-output-hero">
        <code class="jk-big-mono" data-code>------</code>
        <div class="jk-row">
          <span class="jk-pill" data-rem>30s</span>
          <button type="button" class="jk-btn jk-btn--primary" data-copy>Copy OTP</button>
          <button type="button" class="jk-btn jk-btn--secondary" data-rand>Random Secret</button>
        </div>
      </div>
    </div>
  `;const a=e.root.querySelector("[data-secret]"),r=e.root.querySelector("[data-period]"),s=e.root.querySelector("[data-digits]"),c=e.root.querySelector("[data-code]"),d=e.root.querySelector("[data-rem]"),u=async()=>{const i=Z(a.value),b=Math.max(5,Number(r.value)||30),k=Number(s.value)||6,m=Math.floor(Date.now()/1e3),y=Math.floor(m/b),g=b-m%b;if(d.textContent=`${g}s left`,!i.length){c.textContent="INVALID";return}const w=new ArrayBuffer(8),j=new DataView(w);j.setUint32(0,Math.floor(y/4294967296),!1),j.setUint32(4,y>>>0,!1);const A=await crypto.subtle.importKey("raw",i,{name:"HMAC",hash:"SHA-1"},!1,["sign"]),t=new Uint8Array(await crypto.subtle.sign("HMAC",A,w)),o=t[t.length-1]&15,n=(t[o]&127)<<24|(t[o+1]&255)<<16|(t[o+2]&255)<<8|t[o+3]&255,p=String(n%10**k).padStart(k,"0");c.textContent=k===6?`${p.slice(0,3)} ${p.slice(3)}`:p};e.root.querySelector("[data-copy]").addEventListener("click",()=>{const i=(c.textContent||"").replace(/\s+/g,"");if(!/^\d+$/.test(i))return S("Enter a valid Base32 secret first","err");q(i,"Copied TOTP code")}),e.root.querySelector("[data-rand]").addEventListener("click",()=>{const i="ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";let b="";for(let k=0;k<16;k++)b+=i[L(32)];a.value=b,u()}),a.addEventListener("input",u),r.addEventListener("input",u),s.addEventListener("change",u),u();const h=window.setInterval(()=>{if(!document.body.contains(e.root))return clearInterval(h);u()},1e3)}function ee(e){switch(e.impl){case"encryptor":W(e);break;case"key-generator":_(e);break;case"totp-generator":X(e);break;default:z(e)}}export{ee as mount};
