import{k as $}from"./vendor-marked.B5D8JARp.js";import{j as y,e as v,q as w,i as S,k as M,b as F,u as H,v as A}from"./BaseLayout.astro_astro_type_script_index_0_lang.BOiM0JWs.js";const L=/[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF]/g;function q(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){const a=new Intl.Segmenter("zh-Hant",{granularity:"word"}),o=[];for(const t of a.segment(e))t.isWordLike&&o.push(t.segment);return o}const p=e.replace(L," ").trim(),l=p?p.split(/\s+/).filter(a=>/[\p{L}\p{N}]/u.test(a)):[],u=e.match(/[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF]+/g)||[];return[...l,...u]}function P(e){const l=(e.match(L)||[]).length,u=e.length?e.split(/\r?\n/).length:0,a=e.length?e.split(/\r?\n/).filter(g=>g.trim().length>0).length:0,o=e.split(/[.!?。！？]+/).filter(g=>g.trim().length>0).length,t=e.split(/\n\s*\n/).filter(g=>g.trim().length>0).length,r=e.replace(/\s/g,"").length;let s,n,c,i,m;if(l===0)s=e.trim()?e.trim().split(/\s+/):[],n=s.length,c=Math.ceil(n/225*60),i=Math.ceil(n/135*60),m=s;else{const g=e.replace(L," ").trim();s=g?g.split(/\s+/).filter(j=>/[\p{L}\p{N}]/u.test(j)):[];const k=q(e);n=k.length,c=Math.ceil((s.length/225+l/350)*60),i=Math.ceil((s.length/135+l/220)*60),m=k}const d=new Map;for(const g of m){const k=g.toLowerCase().replace(/[^\p{L}\p{N}]/gu,""),j=/[\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF]/.test(k);(j&&k.length>=2||!j&&k.length>2)&&d.set(k,(d.get(k)||0)+1)}const h=[...d.entries()].sort((g,k)=>k[1]-g[1]).slice(0,10);return{wordCount:n,cjkCount:l,latinWordCount:s.length,charCount:e.length,charsNoSpace:r,linesCount:u,nonEmptyLines:a,sentences:o,paragraphs:t,readSec:c,speakSec:i,topKeywords:h}}function z(e){return e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/[_\-./\\]+/g," ").trim().split(/\s+/).filter(Boolean)}function I(e,p){const l=a=>a?a[0].toUpperCase()+a.slice(1).toLowerCase():"";return e.split(`
`).map(a=>{if(!a.trim())return"";const o=z(a);switch(p){case"camel":return o.map((t,r)=>r===0?t.toLowerCase():l(t)).join("");case"pascal":return o.map(l).join("");case"snake":return o.map(t=>t.toLowerCase()).join("_");case"kebab":return o.map(t=>t.toLowerCase()).join("-");case"screamingSnake":return o.map(t=>t.toUpperCase()).join("_");case"dot":return o.map(t=>t.toLowerCase()).join(".");case"path":return o.map(t=>t.toLowerCase()).join("/");case"lower":return a.toLowerCase();case"upper":return a.toUpperCase();case"title":return a.replace(/\b\w+/g,t=>l(t));case"sentence":return a.toLowerCase().replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g,t=>t.toUpperCase());default:return a}}).join(`
`)}function b(e,p,l,u){let a="";for(const o of e){const t=o.codePointAt(0);t>=65&&t<=90?a+=String.fromCodePoint(p+(t-65)):t>=97&&t<=122?a+=String.fromCodePoint(l+(t-97)):u&&t>=48&&t<=57?a+=String.fromCodePoint(u+(t-48)):a+=o}return a}const E={a:"ᴀ",b:"ʙ",c:"ᴄ",d:"ᴅ",e:"ᴇ",f:"ꜰ",g:"ɢ",h:"ʜ",i:"ɪ",j:"ᴊ",k:"ᴋ",l:"ʟ",m:"ᴍ",n:"ɴ",o:"ᴏ",p:"ᴘ",q:"ǫ",r:"ʀ",s:"ꜱ",t:"ᴛ",u:"ᴜ",v:"ᴠ",w:"ᴡ",x:"x",y:"ʏ",z:"ᴢ"},T={a:"ɐ",b:"q",c:"ɔ",d:"p",e:"ǝ",f:"ɟ",g:"ƃ",h:"ɥ",i:"ᴉ",j:"ɾ",k:"ʞ",l:"l",m:"ɯ",n:"u",o:"o",p:"d",q:"b",r:"ɹ",s:"s",t:"ʇ",u:"n",v:"ʌ",w:"ʍ",x:"x",y:"ʎ",z:"z",A:"∀",B:"𐐒",C:"Ɔ",D:"ᗡ",E:"Ǝ",F:"Ⅎ",G:"⅁",H:"H",I:"I",J:"ſ",K:"⋊",L:"˥",M:"W",N:"N",O:"O",P:"Ԁ",Q:"Ό",R:"ᴚ",S:"S",T:"⊥",U:"∩",V:"Λ",W:"M",X:"X",Y:"⅄",Z:"Z","?":"¿","!":"¡",".":"˙",",":"'"},D=Object.fromEntries(Object.entries(E).map(([e,p])=>[p,e])),C=Object.fromEntries(Object.entries(T).map(([e,p])=>[p,e]));function R(e){let p="";for(const l of e){if(l==="h"){p+="ℎ";continue}const u=l.codePointAt(0);u>=65&&u<=90?p+=String.fromCodePoint(119860+(u-65)):u>=97&&u<=122?p+=String.fromCodePoint(119886+(u-97)):p+=l}return p}function N(e,p){switch(p){case"bold":return b(e,119808,119834,120782);case"italic":return R(e);case"script":return b(e,120016,120042);case"strikethrough":return[...e].map(l=>l===`
`?l:l+"̶").join("");case"upside-down":return[...e].reverse().map(l=>T[l]||l).join("");case"small-caps":return[...e].map(l=>E[l]||l).join("");case"circled":return b(e,9398,9424);case"plain":return[...e.replace(/\u210E/g,"h").normalize("NFKD").replace(/[\u0300-\u036f]/g,"")].map(l=>D[l]||(C[l]&&l!==l.toLowerCase()?C[l]:l)).join("");default:return b(e,119808,119834,120782)}}function f(e,p){const l=y();e.root.innerHTML=`
    <div class="jk-panel">
      ${p.controlsHtml}
      <div class="jk-split">
        <label class="jk-field">
          <div class="jk-row-between"><span>Input</span><button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-clear>Clear</button></div>
          <textarea class="jk-textarea jk-mono" rows="10" data-in>${v(l||p.initial||w)}</textarea>
        </label>
        <label class="jk-field">
          <div class="jk-row-between">
            <span>Output</span>
            <div class="jk-row">
              <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy>Copy</button>
              <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-dl>Download</button>
            </div>
          </div>
          <textarea class="jk-textarea jk-mono" rows="10" readonly data-out></textarea>
        </label>
      </div>
      <div class="jk-stats" data-stats></div>
      <div data-chain></div>
    </div>
  `;const u=e.root.querySelector("[data-in]"),a=e.root.querySelector("[data-out]"),o=e.root.querySelector("[data-stats]"),t=()=>{const r=p.compute(u.value);a.value=r.output,r.stats?.length?o.innerHTML=r.stats.map(([s,n])=>`<div class="jk-stat"><span>${v(s)}</span><strong>${v(n)}</strong></div>`).join(""):o.innerHTML=`
        <div class="jk-stat"><span>Input Chars</span><strong>${u.value.length.toLocaleString()}</strong></div>
        <div class="jk-stat"><span>Output Chars</span><strong>${r.output.length.toLocaleString()}</strong></div>
        <div class="jk-stat"><span>Lines</span><strong>${r.output?r.output.split(`
`).length:0}</strong></div>
      `};u.addEventListener("input",t),e.root.querySelectorAll("select, input").forEach(r=>{r!==u&&r!==a&&(r.addEventListener("input",t),r.addEventListener("change",t))}),e.root.querySelector("[data-clear]").addEventListener("click",()=>{u.value="",t()}),e.root.querySelector("[data-copy]").addEventListener("click",()=>S(a.value)),e.root.querySelector("[data-dl]").addEventListener("click",()=>M(a.value,`${e.toolId}.txt`)),F(e.root.querySelector("[data-chain]"),[{id:"word-counter",label:"Word Counter"},{id:"diff-checker",label:"Diff Checker"},{id:"ai-token-counter",label:"AI Token Counter"}],async()=>({text:a.value,name:`${e.toolId}.txt`}),e.toolId),t()}function B(e){const{impl:p,preset:l}=e;if(p==="case-converter"){const a=String(l.case||"camel");f(e,{initial:`Garage Miii local browser tools
convert_any_variable_name
Fast Zero Upload Utilities`,controlsHtml:`<label class="jk-field" style="max-width:320px"><span>Target Case</span><select class="jk-select" data-case>
        ${["camel","pascal","snake","kebab","screamingSnake","dot","path","lower","upper","title","sentence"].map(o=>`<option value="${o}" ${o===a?"selected":""}>${o}</option>`).join("")}
      </select></label>`,compute:o=>{const t=e.root.querySelector("[data-case]").value;return{output:I(o,t)}}});return}if(p==="fancy-text"){const a=l.dir==="plain"?"plain":String(l.style||"bold");f(e,{initial:a==="plain"?"𝐆𝐚𝐫𝐚𝐠𝐞 𝐌𝐢𝐢𝐢 𝐋𝐨𝐜𝐚𝐥 𝐓𝐨𝐨𝐥𝐬":"Garage Miii Local Browser Tools 2026",controlsHtml:`<label class="jk-field" style="max-width:320px"><span>Unicode Style</span><select class="jk-select" data-style>
        ${["bold","italic","script","strikethrough","upside-down","small-caps","circled","plain"].map(o=>`<option value="${o}" ${o===a?"selected":""}>${o}</option>`).join("")}
      </select></label>`,compute:o=>({output:N(o,e.root.querySelector("[data-style]").value)})});return}if(p==="text-cleaner"){const a=l.mode==="extract",o=a?`extract:${l.kind||"urls"}`:String(l.ops||"dedupeLines");f(e,{initial:a?`Contact hello@example.com or support@example.com.
Visit / and /pdf/
Call +1 (415) 555-0199 #privacy #localtools @garage-miii 2026 563`:w,controlsHtml:`<label class="jk-field" style="max-width:360px"><span>Cleaning / Extraction Mode</span><select class="jk-select" data-op>
        ${[["dedupeLines","Remove Duplicate Lines"],["sortNatural","Sort Lines (A-Z Natural)"],["reverseLines","Reverse Line Order"],["removeEmptyLines","Remove Empty Lines"],["shuffleLines","Shuffle Lines Randomly"],["trimLines","Trim Line Whitespace"],["collapseSpaces","Remove Extra Spaces"],["stripHtml","Strip HTML Tags"],["smartQuotesToStraight","Smart Quotes -> Straight Quotes"],["cleanPrompt","Clean AI Prompt (Strip zero-width & normalize)"],["extract:urls","Extract URLs"],["extract:emails","Extract Email Addresses"],["extract:hashtags","Extract #Hashtags"],["extract:mentions","Extract @Mentions"],["extract:numbers","Extract Numbers"],["extract:phones","Extract Phone Numbers"]].map(([t,r])=>`<option value="${t}" ${t===o?"selected":""}>${r}</option>`).join("")}
      </select></label>`,compute:t=>{const r=e.root.querySelector("[data-op]").value,s=t.split(/\r?\n/);if(r==="dedupeLines")return{output:[...new Set(s)].join(`
`)};if(r==="sortNatural")return{output:[...s].sort((i,m)=>i.localeCompare(m,void 0,{numeric:!0})).join(`
`)};if(r==="reverseLines")return{output:[...s].reverse().join(`
`)};if(r==="removeEmptyLines")return{output:s.filter(i=>i.trim().length>0).join(`
`)};if(r==="shuffleLines"){const i=[...s];for(let m=i.length-1;m>0;m--){const d=Math.floor(Math.random()*(m+1));[i[m],i[d]]=[i[d],i[m]]}return{output:i.join(`
`)}}if(r==="trimLines")return{output:s.map(i=>i.trim()).join(`
`)};if(r==="collapseSpaces")return{output:t.replace(/[ \t]{2,}/g," ").replace(/\n{3,}/g,`

`).trim()};if(r==="stripHtml")return{output:t.replace(/<[^>]+>/g,"")};if(r==="smartQuotesToStraight")return{output:t.replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/\u2014/g,"--").replace(/\u2013/g,"-")};if(r==="cleanPrompt")return{output:t.replace(/[\u200B-\u200D\uFEFF]/g,"").replace(/\r\n/g,`
`).replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).trim()};const n={"extract:urls":/https?:\/\/[^\s"'<>)]+/gi,"extract:emails":/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,"extract:hashtags":/#[a-zA-Z0-9_]+/g,"extract:mentions":/@[a-zA-Z0-9_]+/g,"extract:numbers":/-?\d+(?:[.,]\d+)?/g,"extract:phones":/(?:\+\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)[\s.-]?|\b\d{3}[\s.-])\d{3,4}[\s.-]\d{3,4}\b/g},c=[...new Set(t.match(n[r])||[])];return{output:c.join(`
`),stats:[["Matches Found",String(c.length)]]}}});return}if(p==="text-analyzer"){const a=y();e.root.innerHTML=`
      <div class="jk-panel">
        <textarea class="jk-textarea" rows="8" data-in placeholder="Paste or type text to analyze...">${v(a||w)}</textarea>
        <div class="jk-stats" data-stats></div>
        <div class="jk-card-sm" data-freq></div>
      </div>
    `;const o=e.root.querySelector("[data-in]"),t=e.root.querySelector("[data-stats]"),r=e.root.querySelector("[data-freq]"),s=()=>{const n=P(o.value);t.innerHTML=`
        <div class="jk-stat"><span>Words</span><strong>${n.wordCount.toLocaleString()}</strong></div>
        <div class="jk-stat"><span>Characters</span><strong>${n.charCount.toLocaleString()}</strong></div>
        <div class="jk-stat"><span>No Spaces</span><strong>${n.charsNoSpace.toLocaleString()}</strong></div>
        <div class="jk-stat"><span>Lines (Non-empty)</span><strong>${n.linesCount.toLocaleString()} (${n.nonEmptyLines.toLocaleString()})</strong></div>
        <div class="jk-stat"><span>Sentences</span><strong>${n.sentences}</strong></div>
        <div class="jk-stat"><span>Paragraphs</span><strong>${n.paragraphs}</strong></div>
        <div class="jk-stat"><span>Reading Time</span><strong>${n.readSec<60?`${n.readSec}s`:`${Math.ceil(n.readSec/60)} min`}</strong></div>
        <div class="jk-stat"><span>Speaking Time</span><strong>${n.speakSec<60?`${n.speakSec}s`:`${Math.ceil(n.speakSec/60)} min`}</strong></div>
      `,r.innerHTML=`<strong>Top Keywords:</strong> ${n.topKeywords.map(([c,i])=>`<span class="jk-chip">${v(c)} (${i})</span>`).join(" ")||"Type to analyze"}`};o.addEventListener("input",s),s();return}if(p==="markdown-editor"||p==="markdown-tools"){const a=String(l.mode||"editor"),o=`# Garage Miii Markdown Workbench

Write **clean Markdown** with live HTML preview, table conversion and TOC extraction.

## Features
- 100% browser-local rendering
- Instant [Garage Miii Tools](/all-tools/) link checks
- Export to HTML or clean Markdown

| Format | Local | Speed |
| --- | --- | --- |
| Markdown | Yes | Instant |
| HTML | Yes | Instant |`;if(a==="editor"||e.impl==="markdown-editor"){e.root.innerHTML=`
        <div class="jk-panel">
          <div class="jk-row">
            <button type="button" class="jk-btn jk-btn--primary jk-btn--sm" data-copy-html>Copy HTML</button>
            <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-dl-md>Download .md</button>
          </div>
          <div class="jk-split">
            <textarea class="jk-textarea jk-mono" rows="14" data-md>${v(y()||o)}</textarea>
            <div class="jk-md-preview" data-prev></div>
          </div>
        </div>
      `;const t=e.root.querySelector("[data-md]"),r=e.root.querySelector("[data-prev]");let s="";const n=()=>{const c=String($.parse(t.value));r.innerHTML=H(c),s=A(c)};t.addEventListener("input",n),e.root.querySelector("[data-copy-html]").addEventListener("click",()=>S(s,"Copied HTML")),e.root.querySelector("[data-dl-md]").addEventListener("click",()=>M(t.value,"document.md","text/markdown")),n();return}f(e,{initial:a==="from-html"?'<h1>Hello Garage Miii</h1><p>Fast <strong>local</strong> tools for <a href="/">everyone</a>.</p>':a==="table"?`Tool,Category,Price
Image Compressor,Images,Free
Merge PDF,PDF,Free
AI Token Counter,Developer,Free`:o,controlsHtml:`<label class="jk-field" style="max-width:300px"><span>Markdown Action</span><select class="jk-select" data-md-op>
        ${[["to-html","Markdown -> HTML"],["from-html","HTML -> Markdown"],["toc","Generate Table of Contents"],["links","Extract Markdown Links"],["format","Format & Normalize"],["table","CSV / TSV -> Markdown Table"]].map(([t,r])=>`<option value="${t}" ${t===a?"selected":""}>${r}</option>`).join("")}
      </select></label>`,compute:t=>{const r=e.root.querySelector("[data-md-op]").value;if(r==="to-html")return{output:String($.parse(t))};if(r==="from-html")return{output:t.replace(/<h1[^>]*>(.*?)<\/h1>/gi,`# $1

`).replace(/<h2[^>]*>(.*?)<\/h2>/gi,`## $1

`).replace(/<h3[^>]*>(.*?)<\/h3>/gi,`### $1

`).replace(/<(strong|b)[^>]*>(.*?)<\/\1>/gi,"**$2**").replace(/<(em|i)[^>]*>(.*?)<\/\1>/gi,"*$2*").replace(/<a[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gi,"[$2]($1)").replace(/<li[^>]*>(.*?)<\/li>/gi,`- $1
`).replace(/<p[^>]*>(.*?)<\/p>/gi,`$1

`).replace(/<[^>]+>/g,"").replace(/\n{3,}/g,`

`).trim()};if(r==="toc")return{output:t.split(`
`).filter(n=>/^#{1,6}\s+/.test(n)).map(n=>{const c=n.match(/^(#+)/)[1].length,i=n.replace(/^#+\s+/,"").trim(),m=i.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");return`${"  ".repeat(c-1)}- [${i}](#${m})`}).join(`
`)};if(r==="links"){const s=[...t.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(n=>`${n[1]} -> ${n[2]}`);return{output:s.join(`
`),stats:[["Links Found",String(s.length)]]}}if(r==="table"){const s=t.trim().split(/\r?\n/).map(h=>h.split(h.includes("	")?"	":",").map(g=>g.trim()));if(!s.length)return{output:""};const n=Math.max(...s.map(h=>h.length)),c=h=>Array.from({length:n},(g,k)=>h[k]||""),i=`| ${c(s[0]).join(" | ")} |`,m=`| ${Array(n).fill("---").join(" | ")} |`,d=s.slice(1).map(h=>`| ${c(h).join(" | ")} |`);return{output:[i,m,...d].join(`
`)}}return{output:t.replace(/\r\n/g,`
`).replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).trim()}}});return}if(p==="find-replace"){f(e,{controlsHtml:`<div class="jk-grid-3">
        <label class="jk-field"><span>Find</span><input class="jk-input" data-find value="Garage Miii" /></label>
        <label class="jk-field"><span>Replace with</span><input class="jk-input" data-repl value="Garage Miii" /></label>
        <label class="jk-check" style="align-self:end;padding-bottom:8px"><input type="checkbox" data-re /> Regex mode</label>
      </div>`,compute:a=>{const o=e.root.querySelector("[data-find]").value,t=e.root.querySelector("[data-repl]").value,r=e.root.querySelector("[data-re]").checked;if(!o)return{output:a};try{if(r){const n=new RegExp(o,"g"),c=a.match(n)?.length||0;return{output:a.replace(n,t),stats:[["Replacements",String(c)]]}}const s=a.split(o);return{output:s.join(t),stats:[["Replacements",String(s.length-1)]]}}catch{return{output:a,stats:[["Error","Invalid regular expression"]]}}}});return}if(p==="line-numbers"){f(e,{controlsHtml:'<div class="jk-grid-2" style="max-width:420px"><label class="jk-field"><span>Start at</span><input type="number" class="jk-input" data-start value="1" /></label><label class="jk-field"><span>Separator</span><input class="jk-input" data-sep value=". " /></label></div>',compute:a=>{const o=Number(e.root.querySelector("[data-start]").value),t=Number.isFinite(o)?o:1,r=e.root.querySelector("[data-sep]").value;return{output:a.split(`
`).map((s,n)=>`${t+n}${r}${s}`).join(`
`)}}});return}if(p==="lorem-ipsum"){const a=["Local browser tools eliminate upload wait times and keep sensitive documents strictly on your device.","Modern web APIs including Canvas, Web Crypto and Web Audio deliver desktop-class speed in every tab.","Clean typography and focused controls let teams compress images, merge PDFs and inspect JSON in seconds.","Structured HTML pages load instantly across global edge networks while remaining fully usable offline."];e.root.innerHTML=`
      <div class="jk-panel">
        <div class="jk-row">
          <label class="jk-field" style="width:140px"><span>Paragraphs</span><input type="number" class="jk-input" data-n value="3" min="1" max="20" /></label>
          <button type="button" class="jk-btn jk-btn--primary" data-copy style="align-self:end">Copy Text</button>
        </div>
        <textarea class="jk-textarea" rows="10" readonly data-out></textarea>
      </div>
    `;const o=e.root.querySelector("[data-n]"),t=e.root.querySelector("[data-out]"),r=()=>{const s=Math.max(1,Math.min(20,Number(o.value)||3)),n=[];for(let c=0;c<s;c++)n.push([0,1,2].map(i=>a[(c+i)%a.length]).join(" "));t.value=n.join(`

`)};o.addEventListener("input",r),e.root.querySelector("[data-copy]").addEventListener("click",()=>S(t.value)),r();return}if(p==="slug-generator"){f(e,{initial:"563 Free Online Browser Tools — Zero Upload!",controlsHtml:'<label class="jk-field" style="max-width:220px"><span>Separator</span><select class="jk-select" data-sep><option value="-">Hyphen (-)</option><option value="_">Underscore (_)</option></select></label>',compute:a=>{const o=e.root.querySelector("[data-sep]").value;return{output:a.split(`
`).map(t=>t.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,o).replace(new RegExp(`^\\${o}|\\${o}$`,"g"),"")).join(`
`)}}});return}if(p==="whitespace-visualizer"){f(e,{initial:`Line with spaces   
	Indented with tab​zero-width\r
Windows CRLF line`,controlsHtml:'<p class="jk-muted">Legend: <code>·</code> space · <code>→</code> tab · <code>↵</code> LF · <code>␍</code> CR · <code>[ZW]</code> zero-width char</p>',compute:a=>({output:a.replace(/ /g,"·").replace(/\t/g,"→   ").replace(/\r/g,"␍").replace(/\n/g,`↵
`).replace(/[\u200B-\u200D\uFEFF]/g,"[ZW]")})});return}if(p==="text-repeats"){const a=String(l.mode||"words");f(e,{initial:"The the browser runs fast fast tools. Browser tools keep files local and browser tools never upload files.",controlsHtml:`<label class="jk-field" style="max-width:260px"><span>Mode</span><select class="jk-select" data-rm><option value="words" ${a==="words"?"selected":""}>Repeated / Double Words</option><option value="phrases" ${a==="phrases"?"selected":""}>Repeated 2-3 Word Phrases</option></select></label>`,compute:o=>{const t=e.root.querySelector("[data-rm]").value,r=o.toLowerCase().match(/[a-z0-9']+/g)||[];if(t==="words"){const c=[...o.matchAll(/\b(\w+)\s+\1\b/gi)].map(d=>`Accidental double: "${d[0]}"`),i=new Map;r.forEach(d=>d.length>2&&i.set(d,(i.get(d)||0)+1));const m=[...i.entries()].filter(([,d])=>d>1).sort((d,h)=>h[1]-d[1]).map(([d,h])=>`${d}: ${h}x`);return{output:[...c,"","--- Most Repeated Words ---",...m].join(`
`).trim()}}const s=new Map;for(let c=0;c<r.length-1;c++){const i=`${r[c]} ${r[c+1]}`;s.set(i,(s.get(i)||0)+1)}return{output:[...s.entries()].filter(([,c])=>c>1).sort((c,i)=>i[1]-c[1]).map(([c,i])=>`"${c}" (${i}x)`).join(`
`)||"No repeated phrases detected."}}});return}if(p==="text-redactor"){f(e,{initial:`Customer: Jane Doe
Email: jane@example.com
Phone: +1 415-555-0192
Card: 4532-1122-3344-5566
IP: 192.168.1.42`,controlsHtml:'<label class="jk-field" style="max-width:260px"><span>Replacement Mask</span><input class="jk-input" data-mask value="[REDACTED]" /></label>',compute:a=>{const o=e.root.querySelector("[data-mask]").value||"[REDACTED]";let t=0;const r=(n,c)=>n.replace(c,()=>(t++,o));let s=a;return s=r(s,/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g),s=r(s,/\b(?:\d[ -]*?){13,16}\b/g),s=r(s,/\b(?:\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/g),s=r(s,/\b\d{1,3}(?:\.\d{1,3}){3}\b/g),{output:s,stats:[["PII Matches Redacted",String(t)]]}}});return}if(p==="thread-splitter"){f(e,{initial:`Shipping a 563-tool browser toolbox taught us one big lesson: users hate waiting for uploads and sign-up walls.

When PDF merging, image compression and JSON formatting happen locally inside your browser tab, everything feels instantaneous and private.`,controlsHtml:'<label class="jk-field" style="max-width:260px"><span>Platform Limit</span><select class="jk-select" data-lim><option value="280">X / Twitter (280 chars)</option><option value="500">Threads / Mastodon (500 chars)</option><option value="300">Bluesky (300 chars)</option></select></label>',compute:a=>{const o=Number(e.root.querySelector("[data-lim]").value)||280,t=o-8,r=a.trim().split(/\s+/).filter(Boolean),s=[];let n="";for(const i of r)(n+" "+i).trim().length>t&&n?(s.push(n.trim()),n=i):n=n?`${n} ${i}`:i;return n&&s.push(n.trim()),{output:s.map((i,m)=>`${m+1}/${s.length} ${i}`).join(`

---

`),stats:[["Posts",String(s.length)],["Max Limit",`${o} chars`]]}}});return}const u=String(l.mode||"counter");f(e,{initial:u==="hashtags"?"web performance, local browser tools, pdf compressor, privacy first, astro":`Launching 563 free local tools on Garage Miii.

No uploads.
No sign-up.

Just open and work.`,controlsHtml:`<label class="jk-field" style="max-width:280px"><span>Social Format</span><select class="jk-select" data-sm>
      <option value="counter" ${u==="counter"?"selected":""}>Platform Character Limits</option>
      <option value="caption" ${u==="caption"?"selected":""}>Preserve Instagram/LinkedIn Line Breaks</option>
      <option value="hashtags" ${u==="hashtags"?"selected":""}>Format #CamelCase Hashtags</option>
    </select></label>`,compute:a=>{const o=e.root.querySelector("[data-sm]").value;if(o==="hashtags"){const s=[...new Set(a.split(/[,\n]+/).map(n=>n.trim()).filter(Boolean).map(n=>"#"+n.replace(/[^a-zA-Z0-9\s]/g,"").split(/\s+/).map(c=>c?c[0].toUpperCase()+c.slice(1):"").join("")))];return{output:s.join(" "),stats:[["Hashtags",String(s.length)]]}}if(o==="caption")return{output:a.replace(/\n\n/g,`
⁣
`)};const t=a.length,r=[["X (280)",`${t}/280 (${t<=280?"OK":"OVER"})`],["Bluesky (300)",`${t}/300`],["Threads (500)",`${t}/500`],["Instagram (2200)",`${t}/2200`],["LinkedIn (3000)",`${t}/3000`]];return{output:r.map(([s,n])=>`${s}: ${n}`).join(`
`),stats:r.slice(0,4)}}})}export{B as mount};
