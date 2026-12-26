import{P as U,S as z,r as h}from"./vendor-pdf-lib.DaOZxQLy.js";import{t as V,d as G,s as Y,e as b}from"./BaseLayout.astro_astro_type_script_index_0_lang.BOiM0JWs.js";import"./vendor-jszip.B5yEc9pG.js";const O={invoice:{title:"INVOICE",prefix:"INV",billToLabel:"Bill To",unitLabel:"Qty"},receipt:{title:"PAYMENT RECEIPT",prefix:"RCP",billToLabel:"Received From",unitLabel:"Qty"},quote:{title:"PRICE QUOTE",prefix:"QTE",billToLabel:"Prepared For",unitLabel:"Qty"},bill:{title:"BILL OF SALE",prefix:"BIL",billToLabel:"Customer",unitLabel:"Qty"},expense:{title:"EXPENSE REPORT",prefix:"EXP",billToLabel:"Department / Project",unitLabel:"Units"},packing:{title:"PACKING SLIP",prefix:"PKG",billToLabel:"Ship To",unitLabel:"Qty"},purchase:{title:"PURCHASE ORDER",prefix:"PO",billToLabel:"Vendor",unitLabel:"Qty"},proforma:{title:"PROFORMA INVOICE",prefix:"PRO",billToLabel:"Buyer",unitLabel:"Qty"},credit:{title:"CREDIT NOTE",prefix:"CRN",billToLabel:"Credit To",unitLabel:"Qty"}};function _(r){const f=String(r.preset.kind||"invoice"),P=!!r.preset.hourly,x=O[f]||O.invoice,F=new Date().toISOString().slice(0,10),C=new Date(Date.now()+14*864e5).toISOString().slice(0,10);let d=P?[{desc:"Product Architecture & Technical Discovery",qty:8,rate:140},{desc:"Frontend Implementation & QA Testing",qty:16,rate:125}]:f==="expense"?[{desc:"Flight & Airport Rail Transit",qty:1,rate:420},{desc:"Client Workshop Meals (3 attendees)",qty:1,rate:165}]:[{desc:"Design System & UI Engineering Sprint",qty:1,rate:1850},{desc:"Performance Audit & SEO Schema Integration",qty:1,rate:650}];r.root.innerHTML=`
    <div class="jk-split">
      <div class="jk-panel">
        <div class="jk-grid-2">
          <label class="jk-field"><span>Document Title</span><input class="jk-input" data-f="title" value="${x.title}" /></label>
          <label class="jk-field"><span>Document #</span><input class="jk-input jk-mono" data-f="num" value="${x.prefix}-2026-0042" /></label>
          <label class="jk-field"><span>From (Your Business)</span><textarea class="jk-textarea" rows="3" data-f="from">Northstar Studio LLC
120 Market St, Suite 400
billing@northstar.example</textarea></label>
          <label class="jk-field"><span>${x.billToLabel}</span><textarea class="jk-textarea" rows="3" data-f="to">Acme Digital Corp
450 Pine Ave, Floor 8
ap@acmedigital.example</textarea></label>
          <label class="jk-field"><span>Issue Date</span><input type="date" class="jk-input" data-f="date" value="${F}" /></label>
          <label class="jk-field"><span>Due / Valid Until</span><input type="date" class="jk-input" data-f="due" value="${C}" /></label>
          <label class="jk-field"><span>Currency</span>
            <select class="jk-select" data-f="cur">
              <option value="$">USD ($)</option>
              <option value="€">EUR (€)</option>
              <option value="£">GBP (£)</option>
              <option value="NT$">TWD (NT$)</option>
              <option value="¥">JPY (¥)</option>
            </select>
          </label>
          <div class="jk-grid-2">
            <label class="jk-field"><span>Tax %</span><input type="number" class="jk-input" data-f="tax" value="${f==="packing"?0:8}" min="0" max="50" step="0.5" /></label>
            <label class="jk-field"><span>Discount %</span><input type="number" class="jk-input" data-f="disc" value="0" min="0" max="100" step="0.5" /></label>
          </div>
        </div>
        <div class="jk-field">
          <div class="jk-row-between">
            <span>Line Items (${P?"Hours":x.unitLabel})</span>
            <button type="button" class="jk-btn jk-btn--secondary jk-btn--sm" data-add>+ Add Row</button>
          </div>
          <div data-items class="jk-stack"></div>
        </div>
        <label class="jk-field"><span>Notes / Payment Terms</span><textarea class="jk-textarea" rows="2" data-f="notes">Thank you for your business. Payment is due within 14 days via ACH or wire transfer.</textarea></label>
        <div class="jk-row">
          <button type="button" class="jk-btn jk-btn--primary" data-pdf>Download Real PDF</button>
          <button type="button" class="jk-btn jk-btn--secondary" data-print>Print / Save PDF</button>
        </div>
      </div>

      <div class="jk-doc-preview" data-preview></div>
    </div>
  `;const q=r.root.querySelector("[data-items]"),N=r.root.querySelector("[data-preview]"),l=o=>r.root.querySelector(`[data-f="${o}"]`).value,R=()=>{const o=d.reduce((g,t)=>g+(Number(t.qty)||0)*(Number(t.rate)||0),0),e=Math.max(0,Number(l("disc"))||0),s=Math.max(0,Number(l("tax"))||0),n=o*(e/100),i=o-n,v=i*(s/100),k=i+v;return{subtotal:o,discount:n,tax:v,total:k,discPct:e,taxPct:s}},$=()=>{const o=l("cur"),e=f==="packing",s=R(),n=i=>`${o}${i.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}`;N.innerHTML=`
      <div class="jk-paper">
        <div class="jk-paper-head">
          <div>
            <h3>${b(l("title"))}</h3>
            <p class="jk-mono">#${b(l("num"))}</p>
          </div>
          <div class="jk-paper-dates">
            <div><span>Issued:</span> <strong>${b(l("date"))}</strong></div>
            <div><span>Due:</span> <strong>${b(l("due"))}</strong></div>
          </div>
        </div>
        <div class="jk-paper-parties">
          <div><strong>From</strong><pre>${b(l("from"))}</pre></div>
          <div><strong>${b(x.billToLabel)}</strong><pre>${b(l("to"))}</pre></div>
        </div>
        <table class="jk-paper-table">
          <thead>
            <tr>
              <th>Description</th>
              <th class="num">${P?"Hours":x.unitLabel}</th>
              ${e?"":'<th class="num">Rate</th><th class="num">Amount</th>'}
            </tr>
          </thead>
          <tbody>
            ${d.map(i=>`
              <tr>
                <td>${b(i.desc||"Item")}</td>
                <td class="num">${i.qty}</td>
                ${e?"":`<td class="num">${n(i.rate)}</td><td class="num">${n(i.qty*i.rate)}</td>`}
              </tr>`).join("")}
          </tbody>
        </table>
        ${e?`<div class="jk-paper-totals"><div><span>Total Units</span><strong>${d.reduce((i,v)=>i+v.qty,0)}</strong></div></div>`:`<div class="jk-paper-totals">
                <div><span>Subtotal</span><span>${n(s.subtotal)}</span></div>
                ${s.discount>0?`<div><span>Discount (${s.discPct}%)</span><span>-${n(s.discount)}</span></div>`:""}
                ${s.tax>0?`<div><span>Tax (${s.taxPct}%)</span><span>${n(s.tax)}</span></div>`:""}
                <div class="grand"><span>Total</span><strong>${n(s.total)}</strong></div>
              </div>`}
        <p class="jk-paper-notes">${b(l("notes"))}</p>
      </div>
    `},S=()=>{const o=f==="packing";q.innerHTML="",d.forEach((e,s)=>{const n=document.createElement("div");n.className="jk-line-row",n.innerHTML=`
        <input class="jk-input" value="${b(e.desc)}" placeholder="Description" data-k="desc" />
        <input type="number" class="jk-input" value="${e.qty}" min="0" step="0.5" data-k="qty" style="width:78px" aria-label="Quantity" />
        ${o?"":`<input type="number" class="jk-input" value="${e.rate}" min="0" step="1" data-k="rate" style="width:96px" aria-label="Rate" />`}
        <button type="button" class="jk-btn jk-btn--ghost jk-btn--sm" data-del aria-label="Remove item">×</button>
      `,n.querySelectorAll("input").forEach(i=>{i.addEventListener("input",()=>{const v=i.dataset.k;v==="desc"?d[s].desc=i.value:d[s][v]=Number(i.value)||0,$()})}),n.querySelector("[data-del]").addEventListener("click",()=>{d.length<=1||(d.splice(s,1),S(),$())}),q.appendChild(n)})};r.root.querySelector("[data-add]").addEventListener("click",()=>{d.push({desc:"Additional service",qty:1,rate:100}),S(),$()}),r.root.querySelectorAll("[data-f]").forEach(o=>{o.addEventListener("input",$),o.addEventListener("change",$)}),r.root.querySelector("[data-print]").addEventListener("click",()=>window.print()),r.root.querySelector("[data-pdf]").addEventListener("click",async()=>{try{const o=await U.create();let e=o.addPage([595.28,841.89]);const s=await o.embedFont(z.Helvetica),n=await o.embedFont(z.HelveticaBold),i=a=>V(a),v=i(l("cur").replace("NT$","TWD ").replace("€","EUR ").replace("£","GBP ").replace("¥","JPY ")),k=a=>`${v}${a.toFixed(2)}`,g=(a,y,T,w)=>{const m=[];for(const I of i(a).split(`
`)){if(!I){m.push("");continue}let c="";const Q=I.split(/(\s+)/);for(const j of Q)if(j)if(y.widthOfTextAtSize(c+j,T)<=w)c+=j;else if(!c&&y.widthOfTextAtSize(j,T)>w){let p="";for(const u of j)y.widthOfTextAtSize(p+u,T)>w&&p?(m.push(p),p=u):p+=u;c=p}else{c.trimEnd()&&m.push(c.trimEnd());const p=j.trimStart();if(y.widthOfTextAtSize(p,T)>w){let u="";for(const A of p)y.widthOfTextAtSize(u+A,T)>w&&u?(m.push(u),u=A):u+=A;c=u}else c=p}c&&m.push(c.trimEnd())}return m.length?m:[""]};let t=785;const L=(a=40)=>{t<a&&(e=o.addPage([595.28,841.89]),t=785)};e.drawText(i(l("title")),{x:48,y:t,size:22,font:n,color:h(.07,.08,.1)}),e.drawText(`#${i(l("num"))}`,{x:430,y:t+4,size:11,font:n,color:h(.3,.33,.4)}),t-=22,e.drawText(`Issued: ${i(l("date"))}   |   Due: ${i(l("due"))}`,{x:48,y:t,size:10,font:s,color:h(.35,.38,.44)}),t-=32,e.drawText("FROM",{x:48,y:t,size:9,font:n,color:h(.35,.38,.44)}),e.drawText(x.billToLabel.toUpperCase(),{x:310,y:t,size:9,font:n,color:h(.35,.38,.44)}),t-=15;const E=g(l("from"),s,10,245),D=g(l("to"),s,10,235),M=Math.max(E.length,D.length);for(let a=0;a<M;a++)L(72),E[a]&&e.drawText(E[a],{x:48,y:t,size:10,font:s}),D[a]&&e.drawText(D[a],{x:310,y:t,size:10,font:s}),t-=14;t-=20,L(96),e.drawRectangle({x:48,y:t-4,width:499,height:22,color:h(.95,.95,.96)}),e.drawText("Description",{x:56,y:t+3,size:10,font:n}),e.drawText(P?"Hours":x.unitLabel,{x:340,y:t+3,size:10,font:n}),f!=="packing"&&(e.drawText("Rate",{x:405,y:t+3,size:10,font:n}),e.drawText("Amount",{x:475,y:t+3,size:10,font:n})),t-=24;for(const a of d){const y=g(a.desc||"Item",s,10,272),T=Math.max(20,y.length*14+6);L(T+48),y.forEach((w,m)=>{e.drawText(w,{x:56,y:t-m*14,size:10,font:s})}),e.drawText(String(a.qty),{x:345,y:t,size:10,font:s}),f!=="packing"&&(e.drawText(k(a.rate),{x:405,y:t,size:10,font:s}),e.drawText(k(a.qty*a.rate),{x:475,y:t,size:10,font:s})),t-=T}if(L(100),f!=="packing"){const a=R();t-=14,e.drawText(`Subtotal: ${k(a.subtotal)}`,{x:390,y:t,size:10,font:s}),t-=16,a.discount>0&&(e.drawText(`Discount (${a.discPct}%): -${k(a.discount)}`,{x:390,y:t,size:10,font:s}),t-=16),a.tax>0&&(e.drawText(`Tax (${a.taxPct}%): ${k(a.tax)}`,{x:390,y:t,size:10,font:s}),t-=16),e.drawText(`TOTAL: ${k(a.total)}`,{x:390,y:t,size:13,font:n,color:h(.14,.39,.92)})}t-=36;const H=g(l("notes"),s,9,495);for(const a of H)L(48),a&&e.drawText(a,{x:48,y:t,size:9,font:s,color:h(.4,.43,.48)}),t-=13;const B=await o.save();G(new Blob([B],{type:"application/pdf"}),`${(l("num")||f).replace(/[^a-zA-Z0-9._-]+/g,"-")}.pdf`)}catch(o){Y(`PDF export failed: ${o instanceof Error?o.message:String(o)}`,"err")}}),S(),$()}export{_ as mount};
