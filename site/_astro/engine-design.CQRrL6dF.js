import{i as L,e as F,k as O,w as H,n as B,d as G,s as P,a as V,c as J}from"./BaseLayout.astro_astro_type_script_index_0_lang.BOiM0JWs.js";function N(t){const r=t.replace("#","").trim(),p=r.length===3?r.split("").map(d=>d+d).join(""):r.padEnd(6,"0").slice(0,6),v=parseInt(p,16);return[v>>16&255,v>>8&255,v&255]}function W(t,r,p){const v=d=>Math.max(0,Math.min(255,Math.round(d)));return"#"+[v(t),v(r),v(p)].map(d=>d.toString(16).padStart(2,"0")).join("")}function D(t,r,p){t/=255,r/=255,p/=255;const v=Math.max(t,r,p),d=Math.min(t,r,p);let h=0,S=0;const E=(v+d)/2;if(v!==d){const w=v-d;switch(S=E>.5?w/(2-v-d):w/(v+d),v){case t:h=(r-p)/w+(r<p?6:0);break;case r:h=(p-t)/w+2;break;case p:h=(t-r)/w+4;break}h*=60}return[Math.round(h),Math.round(S*100),Math.round(E*100)]}function C(t,r,p){t=(t%360+360)%360,r/=100,p/=100;const v=S=>(S+t/30)%12,d=r*Math.min(p,1-p),h=S=>p-d*Math.max(-1,Math.min(v(S)-3,Math.min(9-v(S),1)));return W(h(0)*255,h(8)*255,h(4)*255)}function z(t){const[r,p,v]=N(t).map(d=>{const h=d/255;return h<=.03928?h/12.92:((h+.055)/1.055)**2.4});return .2126*r+.7152*p+.0722*v}function A(t,r){const p=z(t),v=z(r);return(Math.max(p,v)+.05)/(Math.min(p,v)+.05)}function X(t){const{impl:r,preset:p}=t;if(r==="color-tools"){const a=String(p.tab||"picker");t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <input type="color" data-pick value="#2563eb" style="width:64px;height:44px;border:2px solid var(--ink);border-radius:8px" />
          <input class="jk-input jk-mono" data-hex value="#2563eb" style="max-width:140px" />
          <button type="button" class="jk-btn jk-btn--secondary" data-rand>Random</button>
          <button type="button" class="jk-btn jk-btn--primary" data-copy-css>Copy CSS Variables</button>
        </div>
        <div class="jk-stats" data-formats></div>
        <h3 style="margin:14px 0 8px">${a==="tailwind"?"Tailwind 50-950 Scale":"Color Harmonies & Scale"}</h3>
        <div class="jk-swatches" data-swatches></div>
        <pre class="jk-code-pre" data-css></pre>
      </div>
    `;const e=t.root.querySelector("[data-pick]"),s=t.root.querySelector("[data-hex]"),o=t.root.querySelector("[data-formats]"),l=t.root.querySelector("[data-swatches]"),b=t.root.querySelector("[data-css]"),g=u=>{const i=u.trim();let m=i;if(/^#[0-9a-fA-F]{3}$/.test(i)&&(m="#"+i.slice(1).split("").map(k=>k+k).join("")),!/^#[0-9a-fA-F]{6}$/.test(m))return;e.value=m,s.value=m;const[x,n,c]=N(m),[f,y,j]=D(x,n,c);o.innerHTML=`
        <div class="jk-stat"><span>HEX</span><strong class="jk-mono">${m.toUpperCase()}</strong></div>
        <div class="jk-stat"><span>RGB</span><strong class="jk-mono">rgb(${x}, ${n}, ${c})</strong></div>
        <div class="jk-stat"><span>HSL</span><strong class="jk-mono">hsl(${f}deg ${y}% ${j}%)</strong></div>
        <div class="jk-stat"><span>On White</span><strong class="jk-mono">${A(m,"#ffffff").toFixed(2)}:1</strong></div>
      `;const M=a==="harmony"?[["Base",m],["Complementary",C(f+180,y,j)],["Analogous -30",C(f-30,y,j)],["Analogous +30",C(f+30,y,j)],["Triadic 1",C(f+120,y,j)],["Triadic 2",C(f+240,y,j)]]:[50,100,200,300,400,500,600,700,800,900,950].map(k=>{const $=k<=500?97-(k-50)/450*(97-j):j-(k-500)/450*(j-10);return[String(k),C(f,Math.max(12,y),Math.max(6,Math.min(97,$)))]});l.innerHTML=M.map(([k,$])=>{const T=A($,"#111318")>=A($,"#ffffff")?"#111318":"#ffffff";return`<button type="button" class="jk-swatch" data-col="${$}" style="background:${$};color:${T}"><span>${k}</span><strong class="jk-mono">${$}</strong></button>`}).join(""),l.querySelectorAll("[data-col]").forEach(k=>k.addEventListener("click",()=>L(k.dataset.col,`Copied ${k.dataset.col}`))),b.textContent=`:root {
${M.map(([k,$])=>`  --brand-${k.toLowerCase().replace(/[^a-z0-9]+/g,"-")}: ${$};`).join(`
`)}
}`};e.addEventListener("input",()=>g(e.value)),s.addEventListener("input",()=>g(s.value)),t.root.querySelector("[data-rand]").addEventListener("click",()=>g("#"+Math.floor(Math.random()*16777215).toString(16).padStart(6,"0"))),t.root.querySelector("[data-copy-css]").addEventListener("click",()=>L(b.textContent||"")),g("#2563eb");return}if(r==="contrast-checker"){const a=p.mode==="matrix";if(t.root.innerHTML=a?`<div class="jk-panel">
          <label class="jk-field"><span>Palette Hex Colors (comma separated)</span><input class="jk-input jk-mono" data-list value="#FAF9F6, #111318, #2563EB, #FF5C4D, #FACC15, #16A34A" /></label>
          <div class="jk-table-wrap" data-grid></div>
        </div>`:`<div class="jk-panel">
          <div class="jk-grid-2">
            <label class="jk-field"><span>Foreground Text</span><div class="jk-row"><input type="color" data-fg value="#111318" /><input class="jk-input jk-mono" data-fgh value="#111318" /></div></label>
            <label class="jk-field"><span>Background</span><div class="jk-row"><input type="color" data-bg value="#faf9f6" /><input class="jk-input jk-mono" data-bgh value="#faf9f6" /></div></label>
          </div>
          <div class="jk-preview-box" data-sample style="padding:28px;border-radius:12px;border:2px solid var(--ink);margin:14px 0">
            <h3 style="margin:0 0 8px">WCAG Contrast Live Preview</h3>
            <p style="margin:0">Normal body copy needs 4.5:1 for AA and 7.0:1 for AAA accessibility compliance.</p>
          </div>
          <div class="jk-stats" data-stats></div>
        </div>`,a){const i=t.root.querySelector("[data-list]"),m=t.root.querySelector("[data-grid]"),x=()=>{const n=i.value.split(",").map(c=>c.trim()).filter(c=>/^#[0-9a-fA-F]{6}$/.test(c));m.innerHTML=`<table class="jk-table"><thead><tr><th>FG \\ BG</th>${n.map(c=>`<th class="jk-mono">${c}</th>`).join("")}</tr></thead><tbody>${n.map(c=>`<tr><th class="jk-mono">${c}</th>${n.map(f=>{const y=A(c,f),j=y>=7?"AAA":y>=4.5?"AA":y>=3?"AA18":"Fail";return`<td style="background:${f};color:${c};font-weight:700">${y.toFixed(1)} (${j})</td>`}).join("")}</tr>`).join("")}</tbody></table>`};i.addEventListener("input",x),x();return}const e=t.root.querySelector("[data-fg]"),s=t.root.querySelector("[data-fgh]"),o=t.root.querySelector("[data-bg]"),l=t.root.querySelector("[data-bgh]"),b=t.root.querySelector("[data-sample]"),g=t.root.querySelector("[data-stats]"),u=()=>{const i=A(e.value,o.value);b.style.color=e.value,b.style.background=o.value,g.innerHTML=`
        <div class="jk-stat"><span>Contrast Ratio</span><strong>${i.toFixed(2)}:1</strong></div>
        <div class="jk-stat"><span>AA Normal (4.5)</span><strong>${i>=4.5?"PASS":"FAIL"}</strong></div>
        <div class="jk-stat"><span>AAA Normal (7.0)</span><strong>${i>=7?"PASS":"FAIL"}</strong></div>
        <div class="jk-stat"><span>AA Large (3.0)</span><strong>${i>=3?"PASS":"FAIL"}</strong></div>
      `};e.addEventListener("input",()=>{s.value=e.value,u()}),o.addEventListener("input",()=>{l.value=o.value,u()}),s.addEventListener("input",()=>{/^#[0-9a-fA-F]{6}$/.test(s.value)&&(e.value=s.value,u())}),l.addEventListener("input",()=>{/^#[0-9a-fA-F]{6}$/.test(l.value)&&(o.value=l.value,u())}),u();return}if(r==="svg-tools"){const a=String(p.view||"code"),e=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <!-- Sample Garage Miii badge -->
  <rect x="8" y="8" width="104" height="104" rx="20" fill="#2563EB" stroke="#111318" stroke-width="6" />
  <circle cx="60" cy="60" r="24" fill="#FACC15" stroke="#111318" stroke-width="6" />
</svg>`;t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row" style="margin-bottom:12px">
          <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-opt>Optimize SVG</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-jsx>Convert to JSX</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-png>Export PNG (2x)</button>
          <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-dl-svg>Download .svg</button>
          <label class="jk-btn jk-btn--ghost jk-btn--sm" style="cursor:pointer">Upload .svg<input type="file" accept=".svg,image/svg+xml" class="sr-only" data-up /></label>
          <button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-copy>Copy Output</button>
        </div>
        <div class="jk-stats" data-svg-stats></div>
        <div class="jk-split">
          <textarea class="jk-textarea jk-mono" rows="10" data-in>${F(e)}</textarea>
          <div class="jk-stack">
            <div class="jk-preview-box" data-prev style="display:grid;place-items:center;min-height:150px;background:var(--surface);border:1.5px solid var(--border);border-radius:10px;padding:16px"></div>
            <textarea class="jk-textarea jk-mono" rows="6" readonly data-out></textarea>
          </div>
        </div>
      </div>
    `;const s=t.root.querySelector("[data-in]"),o=t.root.querySelector("[data-prev]"),l=t.root.querySelector("[data-out]"),b=t.root.querySelector("[data-svg-stats]"),g=n=>{const c=n.match(/viewBox="([^"]+)"/i)?.[1]||"none",f=(n.match(/<(path|rect|circle|ellipse|line|polygon|polyline|text)\b/gi)||[]).length,y=s.value.length?Math.max(0,Math.round((1-n.length/s.value.length)*100)):0;b.innerHTML=`
        <div class="jk-stat"><span>Raw Bytes</span><strong>${s.value.length} B</strong></div>
        <div class="jk-stat"><span>Clean Bytes</span><strong>${n.length} B (-${y}%)</strong></div>
        <div class="jk-stat"><span>viewBox</span><strong class="jk-mono">${F(c)}</strong></div>
        <div class="jk-stat"><span>Vector Shapes</span><strong>${f}</strong></div>
      `};let u=null;const i=n=>{if(u&&(URL.revokeObjectURL(u),u=null),o.innerHTML="",!n.trim())return;const c=new Blob([n],{type:"image/svg+xml;charset=utf-8"});u=URL.createObjectURL(c);const f=document.createElement("img");f.src=u,f.alt="Isolated local SVG preview",f.style.cssText="max-width:100%;max-height:220px;display:block;object-fit:contain",o.appendChild(f)},m=()=>{const n=H(s.value).replace(/<!--[\s\S]*?-->/g,"").replace(/>\s+</g,"><").replace(/\s{2,}/g," ").trim();i(n),l.value=n,g(n)},x=()=>{const n=H(s.value).trim();i(n);const c=n.replace(/\bclass=/g,"className=").replace(/\bstroke-width=/g,"strokeWidth=").replace(/\bstroke-linecap=/g,"strokeLinecap=").replace(/\bstroke-linejoin=/g,"strokeLinejoin=").replace(/\bfill-rule=/g,"fillRule=").replace(/\bclip-rule=/g,"clipRule=");l.value=`export function Icon(props: React.SVGProps<SVGSVGElement>) {
  return (
    ${c.replace("<svg","<svg {...props}")}
  );
}`,g(n)};t.root.querySelector("[data-opt]").addEventListener("click",m),t.root.querySelector("[data-jsx]").addEventListener("click",x),t.root.querySelector("[data-copy]").addEventListener("click",()=>L(l.value)),t.root.querySelector("[data-dl-svg]").addEventListener("click",()=>O(H(s.value),"optimized.svg","image/svg+xml;charset=utf-8")),t.root.querySelector("[data-up]").addEventListener("change",async n=>{const c=n.target.files?.[0];c&&(s.value=await B(c),a==="jsx"?x():m())}),t.root.querySelector("[data-png]").addEventListener("click",()=>{const n=H(s.value),c=n.match(/viewBox="\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)\s*"/i),f=new Blob([n],{type:"image/svg+xml;charset=utf-8"}),y=URL.createObjectURL(f),j=new Image;j.onload=()=>{const M=j.naturalWidth||(c?Number(c[1]):256)||256,k=j.naturalHeight||(c?Number(c[2]):256)||256,$=document.createElement("canvas");$.width=Math.max(16,Math.round(M*2)),$.height=Math.max(16,Math.round(k*2)),$.getContext("2d").drawImage(j,0,0,$.width,$.height),URL.revokeObjectURL(y),$.toBlob(T=>T?G(T,"svg-export.png"):P("PNG export failed","err"),"image/png")},j.onerror=()=>{URL.revokeObjectURL(y),P("Invalid SVG markup — check opening/closing <svg> tags","err")},j.src=y}),s.addEventListener("input",a==="jsx"?x:m),a==="jsx"?x():m(),V().then(async n=>{n&&(n.type.includes("svg")||n.name.toLowerCase().endsWith(".svg"))&&(s.value=await B(n),a==="jsx"?x():m())});return}if(r==="spacing-calculator"){t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-grid-3">
          <label class="jk-field"><span>Base Unit (px)</span><input type="number" class="jk-input" data-base value="4" min="1" max="32" /></label>
          <label class="jk-field"><span>Root Font Size (px)</span><input type="number" class="jk-input" data-root value="16" min="10" max="24" /></label>
          <div class="jk-field jk-end"><button type="button" class="jk-btn jk-btn--primary" data-copy>Copy CSS Tokens</button></div>
        </div>
        <div class="jk-stack" data-scale style="margin:14px 0"></div>
        <pre class="jk-code-pre" data-css></pre>
      </div>
    `;const a=t.root.querySelector("[data-base]"),e=t.root.querySelector("[data-root]"),s=t.root.querySelector("[data-scale]"),o=t.root.querySelector("[data-css]"),l=[1,2,3,4,5,6,8,10,12,16,20,24],b=()=>{const g=Math.max(1,Number(a.value)||4),u=Math.max(8,Number(e.value)||16);s.innerHTML=l.map(i=>{const m=i*g,x=(m/u).toFixed(3).replace(/\.?0+$/,"");return`<div class="jk-file-row"><span class="jk-mono">--space-${i}</span><div style="flex:1;margin:0 14px"><div style="height:12px;width:${Math.min(360,m*2)}px;max-width:100%;background:var(--accent);border-radius:4px"></div></div><strong class="jk-mono">${m}px (${x}rem)</strong></div>`}).join(""),o.textContent=`:root {
${l.map(i=>`  --space-${i}: ${(i*g/u).toFixed(3).replace(/\.?0+$/,"")}rem; /* ${i*g}px */`).join(`
`)}
}`};[a,e].forEach(g=>g.addEventListener("input",b)),t.root.querySelector("[data-copy]").addEventListener("click",()=>L(o.textContent||"")),b();return}if(r==="clamp-generator"||r==="type-scale"){t.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-grid-4">
          <label class="jk-field"><span>Min Value (px)</span><input type="number" class="jk-input" data-min value="16" /></label>
          <label class="jk-field"><span>Max Value (px)</span><input type="number" class="jk-input" data-max value="48" /></label>
          <label class="jk-field"><span>Min Viewport (px)</span><input type="number" class="jk-input" data-vmin value="375" /></label>
          <label class="jk-field"><span>${r==="type-scale"?"Modular Ratio":"Max Viewport (px)"}</span>${r==="type-scale"?'<select class="jk-select" data-ratio><option value="1.125">1.125 Major Second</option><option value="1.2">1.200 Minor Third</option><option value="1.25" selected>1.250 Major Third</option><option value="1.333">1.333 Perfect Fourth</option><option value="1.414">1.414 Augmented Fourth</option><option value="1.618">1.618 Golden Ratio</option></select>':'<input type="number" class="jk-input" data-vmax value="1440" />'}</label>
        </div>
        <div class="jk-output-hero">
          <code class="jk-big-mono" data-out></code>
          <button type="button" class="jk-btn jk-btn--primary" data-copy>Copy CSS</button>
        </div>
        <div class="jk-stack" data-scale></div>
      </div>
    `;const a=t.root.querySelector("[data-min]"),e=t.root.querySelector("[data-max]"),s=t.root.querySelector("[data-vmin]"),o=t.root.querySelector("[data-vmax]"),l=t.root.querySelector("[data-ratio]"),b=t.root.querySelector("[data-out]"),g=t.root.querySelector("[data-scale]"),u=()=>{const i=Number(a.value)||16,m=Number(e.value)||48,x=Number(s.value)||375,n=Number(o?.value)||1440,c=(m-i)/Math.max(1,n-x)*100,f=(i-c/100*x)/16,y=`clamp(${(i/16).toFixed(3)}rem, ${f.toFixed(3)}rem + ${c.toFixed(3)}vw, ${(m/16).toFixed(3)}rem)`;b.textContent=y;const j=Number(l?.value)||1.25;g.innerHTML=[0,1,2,3,4,5].map(M=>{const k=Math.round(i*j**M);return`<div class="jk-file-row"><span>Step ${M} (${(k/16).toFixed(2)}rem / ${k}px)</span><span style="font-size:${Math.min(k,44)}px;font-weight:700">Garage Miii Studio</span></div>`}).join("")};t.root.querySelectorAll("input,select").forEach(i=>{i.addEventListener("input",u),i.addEventListener("change",u)}),t.root.querySelector("[data-copy]").addEventListener("click",()=>L(b.textContent||"")),u();return}if(r==="font-inspector"){t.root.innerHTML=`
      <div class="jk-panel">
        <div data-drop></div>
        <div class="jk-grid-2" style="margin-top:14px">
          <label class="jk-field"><span>Preview Text</span><input class="jk-input" data-txt value="Sphinx of black quartz, judge my vow 0123456789" /></label>
          <label class="jk-field"><span>Preview Size (<strong data-szv>32</strong>px)</span><input type="range" min="14" max="72" value="32" data-sz /></label>
        </div>
        <div data-out class="jk-stack" style="margin-top:14px"></div>
      </div>
    `;const a=t.root.querySelector("[data-out]"),e=t.root.querySelector("[data-txt]"),s=t.root.querySelector("[data-sz]");let o="";const l=()=>{t.root.querySelector("[data-szv]").textContent=s.value,o&&(a.innerHTML=`<div class="jk-card-sm"><p>Loaded <strong>${F(o)}</strong></p><p style="font-family:JKPreviewFont,sans-serif;font-size:${Number(s.value)}px;margin:12px 0;line-height:1.25">${F(e.value)}</p></div>`)};[e,s].forEach(b=>b.addEventListener("input",l)),t.root.querySelector("[data-drop]").appendChild(J({title:"Drop a .ttf, .otf, .woff or .woff2 font file to preview locally",subtitle:"Loads into a temporary browser FontFace without uploading",accept:".ttf,.otf,.woff,.woff2",onFiles:async b=>{const g=b[0],u=URL.createObjectURL(g);try{const i=new FontFace("JKPreviewFont",`url(${u})`);await i.load(),document.fonts.add(i),o=g.name,l()}catch{P("Could not parse font file — ensure valid TTF/OTF/WOFF/WOFF2","err")}finally{URL.revokeObjectURL(u)}}}));return}if(r==="font-pairing"){const a=[["Plus Jakarta Sans","JetBrains Mono","Modern product UI + crisp technical specs"],["Fraunces","Inter","Editorial warmth paired with neutral clarity"],["Space Grotesk","IBM Plex Sans","Architectural Swiss tech brand"],["Playfair Display","Source Sans 3","High-contrast magazine typography"]];t.root.innerHTML=`<div class="jk-panel"><div class="jk-grid-2">${a.map(([e,s,o])=>`<div class="jk-card-sm"><h3 style="margin:0 0 6px">${e} + ${s}</h3><p class="jk-muted">${o}</p><button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-cp="${F(`font-family: '${e}', sans-serif;
/* Body: '${s}', sans-serif; */`)}">Copy CSS</button></div>`).join("")}</div></div>`,t.root.querySelectorAll("[data-cp]").forEach(e=>e.addEventListener("click",()=>L(e.dataset.cp)));return}const v=String(p.generator||p.tab||p.kind||(r==="gradient-generator"?"gradient":"shadow"));t.root.innerHTML=`
    <div class="jk-panel">
      <div class="jk-grid-3">
        <label class="jk-field"><span>Primary Color</span><input type="color" data-c1 value="#2563eb" /></label>
        <label class="jk-field"><span>Accent Color</span><input type="color" data-c2 value="#ff5c4d" /></label>
        <label class="jk-field"><span>Intensity / Size (<strong data-v1>24</strong>)</span><input type="range" min="0" max="64" value="24" data-r1 /></label>
        <label class="jk-field"><span>Angle / Radius (<strong data-v2>16</strong>)</span><input type="range" min="0" max="360" value="135" data-r2 /></label>
        <label class="jk-field"><span>Preset Mode</span><select class="jk-select" data-m>
          ${["gradient","shadow","radius","glassmorphism","neumorphism","neo-brutalism","text-shadow","button","blob","grid","mesh","dots","stripes","noise"].map(a=>`<option value="${a}" ${a===v?"selected":""}>${a}</option>`).join("")}
        </select></label>
        <div class="jk-field jk-end"><button type="button" class="jk-btn jk-btn--primary" data-copy>Copy CSS</button></div>
      </div>
      <div class="jk-design-stage" data-stage><div class="jk-design-target" data-target>Garage Miii Preview</div></div>
      <pre class="jk-code-pre" data-css></pre>
    </div>
  `;const d=t.root.querySelector("[data-c1]"),h=t.root.querySelector("[data-c2]"),S=t.root.querySelector("[data-r1]"),E=t.root.querySelector("[data-r2]"),w=t.root.querySelector("[data-m]"),U=t.root.querySelector("[data-stage]"),q=t.root.querySelector("[data-target]"),I=t.root.querySelector("[data-css]"),R=()=>{const a=w.value,e=Number(S.value),s=Number(E.value);t.root.querySelector("[data-v1]").textContent=String(e),t.root.querySelector("[data-v2]").textContent=String(s),U.className=`jk-design-stage${a==="glassmorphism"?" jk-design-stage--vibrant":a==="grid"?" jk-design-stage--grid":""}`,q.style.cssText="padding:28px 36px;font-weight:700;min-width:220px;text-align:center;",q.innerHTML="Garage Miii Preview";let o="";if(a==="gradient"||a==="mesh")o=a==="mesh"?`background-color: ${d.value};
background-image: radial-gradient(at 20% 25%, ${h.value} 0px, transparent 55%), radial-gradient(at 80% 75%, #facc15 0px, transparent 55%);`:`background: linear-gradient(${s}deg, ${d.value}, ${h.value});`,q.style.color="#fff";else if(a==="shadow")o=`box-shadow: 0 ${Math.round(e/2)}px ${e}px rgba(17, 19, 24, 0.22);
background: #ffffff;
color: #111318;
border-radius: 14px;`;else if(a==="radius"){const l=Math.min(80,e*2);o=`border-radius: ${l}px ${Math.round(l*.5)}px ${l}px ${Math.round(l*.5)}px;
background: ${d.value};
color: #fff;`}else if(a==="glassmorphism")o=`background: rgba(255, 255, 255, 0.22);
color: #ffffff;
backdrop-filter: blur(${Math.max(4,Math.round(e/2))}px);
-webkit-backdrop-filter: blur(${Math.max(4,Math.round(e/2))}px);
border: 1px solid rgba(255, 255, 255, 0.45);
border-radius: 16px;`;else if(a==="neumorphism")o=`background: #e8eaef;
color: #111318;
border-radius: 20px;
box-shadow: ${Math.round(e/2)}px ${Math.round(e/2)}px ${e}px #c5c8cf, -${Math.round(e/2)}px -${Math.round(e/2)}px ${e}px #ffffff;`;else if(a==="neo-brutalism"){const l=Math.max(3,Math.round(e/4));o=`background: ${d.value};
color: #ffffff;
border: 2.5px solid #111318;
border-radius: 10px;
box-shadow: ${l}px ${l}px 0 #111318;`}else if(a==="text-shadow")o=`color: ${d.value};
font-size: 32px;
text-shadow: 2px 3px ${Math.round(e/2)}px ${h.value};`;else if(a==="button")o=`background: ${d.value};
color: #ffffff;
border: 2px solid #111318;
border-radius: ${Math.min(40,e)}px;
padding: 12px 24px;
font-weight: 700;
box-shadow: 0 3px 0 #111318;`;else if(a==="blob")o=`background: ${d.value};
color: #fff;
border-radius: 61% 39% 54% 46% / 44% 58% 42% 56%;`;else if(a==="grid"){const l=Math.max(2,Math.min(6,Math.round(e/10)||3)),b=Math.max(8,Math.round(e/2));o=`display: grid;
grid-template-columns: repeat(${l}, minmax(0, 1fr));
gap: ${b}px;`,q.style.cssText="width:100%;padding:8px;",q.innerHTML=Array.from({length:l*2},(g,u)=>`<div class="jk-grid-cell">Cell ${u+1}</div>`).join("")}else if(a==="noise"){const l=(.35+e/64*1.15).toFixed(2),b=(.12+s/360*.45).toFixed(2),g=`data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${l}' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='${b}'/%3E%3C/svg%3E`;o=`background-color: ${d.value};
background-image: url("${g}");
color: #ffffff;
border-radius: 14px;`}else a==="dots"?o=`background-color: #faf9f6;
color: #111318;
background-image: radial-gradient(${d.value} 1.5px, transparent 1.5px);
background-size: ${Math.max(10,e)}px ${Math.max(10,e)}px;`:o=`background: repeating-linear-gradient(${s}deg, ${d.value}, ${d.value} ${Math.max(6,e)}px, ${h.value} ${Math.max(6,e)}px, ${h.value} ${Math.max(12,e*2)}px);
color: #fff;`;q.style.cssText+=o,I.textContent=o};[d,h,S,E,w].forEach(a=>{a.addEventListener("input",R),a.addEventListener("change",R)}),t.root.querySelector("[data-copy]").addEventListener("click",()=>L(I.textContent||"")),R()}export{X as mount};
