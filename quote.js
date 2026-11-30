(function(){var h="<link rel=\"stylesheet\" href=\"https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap\">\n<style>\n#qv{position:fixed;inset:0;z-index:60;background:#f6f4ee;overflow-y:auto;direction:rtl;font-family:inherit;padding-bottom:90px}\n#qv[hidden]{display:none}\n#qv .qh{position:sticky;top:0;z-index:2;background:#1f4e3d;color:#fff;display:flex;align-items:center;gap:10px;padding:12px 14px;font-weight:700;font-size:17px}\n#qv .qh button{background:#ffffff22;color:#fff;border:0;border-radius:10px;padding:7px 12px;font-size:15px}\n#qv .qb{max-width:720px;margin:0 auto;padding:12px}\n#qv .qc{background:#fff;border:1px solid #e3dfd2;border-radius:14px;padding:12px;margin-bottom:12px}\n#qv label{display:block;font-size:13px;color:#555;margin:6px 0 3px}\n#qv input[type=text],#qv input[type=number],#qv textarea{width:100%;box-sizing:border-box;border:1px solid #d6d2c4;border-radius:10px;padding:10px;font-size:16px;font-family:inherit;background:#fff}\n#qv textarea{min-height:90px}\n#qv .qr{display:flex;gap:10px;border:1px solid #e3dfd2;border-radius:12px;padding:8px;margin-bottom:8px;background:#fcfbf8}\n#qv .qr img{width:70px;height:70px;object-fit:cover;border-radius:8px;background:#ece9df;flex:none}\n#qv .qr .qm{flex:1;min-width:0}\n#qv .qr b{display:block;direction:ltr;text-align:right;color:#0b4a8f;font-size:14px}\n#qv .qrow{display:flex;gap:8px;align-items:center;margin-top:6px;flex-wrap:wrap}\n#qv .qrow input[type=number]{width:96px;padding:7px}\n#qv .qty{display:flex;align-items:center;gap:4px}\n#qv .qty button,#qv .qdel{border:1px solid #cfcab9;background:#fff;border-radius:8px;width:34px;height:34px;font-size:18px}\n#qv .qdel{margin-inline-start:auto;color:#c62828}\n#qv .qt{margin-inline-start:auto;font-weight:700;color:#1f4e3d;font-size:14px}\n#qv .qtot div{display:flex;justify-content:space-between;padding:5px 0;font-size:16px}\n#qv .qtot .g{font-weight:800;font-size:19px;border-top:2px solid #1f4e3d;margin-top:4px;padding-top:8px;color:#1f4e3d}\n#qv .qbar{position:fixed;bottom:0;left:0;right:0;background:#fff;border-top:1px solid #ddd;padding:10px;display:flex;gap:8px;z-index:3}\n#qv .qbar button{flex:1;padding:13px;border:0;border-radius:12px;font-size:16px;font-weight:700}\n#qv .p1{background:#25a244;color:#fff}#qv .p2{background:#e6efe9;color:#1f4e3d}\n#qv .qadd{width:100%;padding:12px;border:2px dashed #1f4e3d;background:#fff;color:#1f4e3d;border-radius:12px;font-size:16px;font-weight:700;margin-bottom:12px}\n#qv .qty button,#qv .qdel{color:#1f4e3d;padding:0;display:flex;align-items:center;justify-content:center;line-height:1;width:36px;height:36px;flex:none;font-weight:700}#qv .qdel{color:#c62828}#qv .qh button,#qp .qh button{flex:none;width:auto;color:#fff}#qv input[type=checkbox]{width:22px;height:22px;flex:none;margin:0}#qv .qadd{display:block}\n#qv button,#qp button{margin-top:0}#qv .qbar button{width:auto}\n#qp{position:fixed;inset:0;z-index:70;background:#f6f4ee;overflow-y:auto;direction:rtl}#qp[hidden]{display:none}\n#qp .pi{display:flex;gap:10px;align-items:center;padding:8px;background:#fff;border:1px solid #e3dfd2;border-radius:12px;margin-bottom:8px}\n#qp .pi img{width:60px;height:60px;object-fit:cover;border-radius:8px;flex:none;background:#ece9df}\n#qp .pi b{direction:ltr;display:block;text-align:right;color:#0b4a8f}\n#qpv{position:fixed;inset:0;z-index:80;background:#333;overflow-y:auto;padding:10px}#qpv[hidden]{display:none}#qpv img{width:100%;max-width:700px;display:block;margin:0 auto 10px;background:#fff}\n</style>\n<div id=\"qv\" hidden>\n <div class=\"qh\"><button type=\"button\" id=\"qBack\">→ رجوع</button><span>🧾 عرض سعر</span></div>\n <div class=\"qb\">\n  <div class=\"qc\"><label>اسم العميل (إلى الأخ)</label><input type=\"text\" id=\"qCl\" placeholder=\"مثال: بسيم الشرفي\">\n   <details style=\"margin-top:8px\"><summary style=\"font-size:13px;color:#555\">بيانات الشركة (اختياري)</summary><label>العنوان</label><input type=\"text\" id=\"qAddr\"><label>الرقم الضريبي</label><input type=\"text\" id=\"qVno\" inputmode=\"numeric\"></details><label style=\"display:flex;gap:8px;align-items:center;margin-top:10px\"><input type=\"checkbox\" id=\"qVat\" checked> إضافة ضريبة القيمة المضافة 15%</label></div>\n  <div id=\"qRows\"></div>\n  <button type=\"button\" class=\"qadd\" id=\"qAdd\">➕ إضافة صنف من الكتالوج</button>\n  <div class=\"qc qtot\" id=\"qTot\"></div>\n  <div class=\"qc\"><label>ملاحظات (تظهر في العرض)</label><textarea id=\"qNotes\"></textarea></div>\n  <button type=\"button\" class=\"qadd\" id=\"qClr\" style=\"border-color:#c62828;color:#c62828\">🧹 عرض جديد (مسح الحالي)</button>\n </div>\n <div class=\"qbar\"><button type=\"button\" class=\"p2\" id=\"qPrev\">👁 معاينة</button><button type=\"button\" class=\"p1\" id=\"qPdf\">📄 إنشاء PDF ومشاركة</button></div>\n</div>\n<div id=\"qp\" hidden><div class=\"qh\" style=\"position:sticky;top:0;background:#1f4e3d;color:#fff;display:flex;gap:10px;padding:12px 14px;align-items:center;z-index:2\"><button type=\"button\" id=\"qpBack\" style=\"background:#ffffff22;color:#fff;border:0;border-radius:10px;padding:7px 12px;font-size:15px\">→ رجوع</button><input type=\"text\" id=\"qpQ\" placeholder=\"اكتب الكود أو اسم الفئة\" style=\"flex:1;border:0;border-radius:10px;padding:10px;font-size:16px;box-sizing:border-box\"></div><div id=\"qpL\" style=\"max-width:720px;margin:0 auto;padding:12px\"></div></div>\n<div id=\"qpv\" hidden><button type=\"button\" id=\"qpvX\" style=\"position:sticky;top:0;display:block;margin:0 auto 10px;padding:10px 24px;border:0;border-radius:10px;font-size:16px;background:#fff\">✖ إغلاق المعاينة</button><div id=\"qpvL\"></div></div>\n";document.body.insertAdjacentHTML('beforeend',h)})();
/* v13 quotation */
(function(){
const $$=id=>document.getElementById(id);
const DEF="الأسعار لا تشمل ضريبة القيمة المضافة، وقد أضيفت في بند مستقل بنسبة 15%.";
let Q;try{Q=JSON.parse(localStorage.getItem("qdraft")||"null")}catch(e){}
if(!Q||!Array.isArray(Q.rows))Q={cl:"",vat:true,rows:[],notes:""};
const save=()=>{try{localStorage.setItem("qdraft",JSON.stringify(Q))}catch(e){}};
const fmt=n=>Number(n||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const tabs=document.querySelector("nav.tabs");
if(tabs){const b=document.createElement("button");b.type="button";b.id="tabQuote";b.innerHTML="<b>🧾</b><span>عرض سعر</span>";b.onclick=()=>openQ();tabs.appendChild(b)}
function sums(){const s=Q.rows.reduce((a,r)=>a+(+r.qty||0)*(+r.price||0),0);const v=Q.vat?Math.round(s*0.15*100)/100:0;return{s,v,t:s+v}}
function render(){const L=$$("qRows");L.innerHTML="";
  Q.rows.forEach((r,i)=>{const d=document.createElement("div");d.className="qr";
   const im=document.createElement("img");im.alt="";if(r.id)im.src=thumbUrl(r.id,200);d.appendChild(im);
   const m=document.createElement("div");m.className="qm";const b=document.createElement("b");b.textContent=r.code||"";m.appendChild(b);
   const ds=document.createElement("input");ds.type="text";ds.value=r.desc||"";ds.oninput=()=>{r.desc=ds.value;save()};m.appendChild(ds);
   const row=document.createElement("div");row.className="qrow";
   const q=document.createElement("div");q.className="qty";const mi=document.createElement("button");mi.type="button";mi.textContent="−";const qn=document.createElement("span");qn.style.minWidth="24px";qn.style.textAlign="center";qn.textContent=r.qty;const pl=document.createElement("button");pl.type="button";pl.textContent="+";
   const tot=document.createElement("span");tot.className="qt";
   const upd=()=>{qn.textContent=r.qty;tot.textContent=fmt(r.qty*r.price)+" ريال";save();totals()};
   mi.onclick=()=>{if(r.qty>1){r.qty--;upd()}};pl.onclick=()=>{r.qty++;upd()};q.append(mi,qn,pl);
   const pr=document.createElement("input");pr.type="number";pr.inputMode="decimal";pr.value=r.price;pr.oninput=()=>{r.price=parseFloat(pr.value)||0;upd()};
   const del=document.createElement("button");del.type="button";del.className="qdel";del.textContent="🗑";del.onclick=()=>{Q.rows.splice(i,1);save();render()};
   const pl2=document.createElement("span");pl2.textContent="السعر";pl2.style.fontSize="12px";
   row.append(q,pl2,pr,tot,del);m.appendChild(row);
   if(r.avail!=null){const a=document.createElement("div");a.style.cssText="font-size:12px;color:#777;margin-top:3px";a.textContent="المتاح: "+r.avail;m.appendChild(a)}
   d.appendChild(m);L.appendChild(d);tot.textContent=fmt(r.qty*r.price)+" ريال"});
  $$("qCl").value=Q.cl||"";$$("qAddr").value=Q.addr||"";$$("qVno").value=Q.vno||"";$$("qVat").checked=!!Q.vat;$$("qNotes").value=Q.notes!=null&&Q.notes!==""?Q.notes:defNotes();totals()}
function defNotes(){const l=[];if(Q.rows.length&&Q.rows.every(r=>+r.qty===1))l.push("الكمية المحتسبة 1 لكل صنف.");if(Q.vat)l.push(DEF);return l.map((t,i)=>(i+1)+") "+t).join("\n")}
function totals(){if(!Q.notes)$$("qNotes").value=defNotes();const s=sums();const T=$$("qTot");T.innerHTML="";const add=(a,b,c)=>{const d=document.createElement("div");if(c)d.className=c;const x=document.createElement("span");x.textContent=a;const y=document.createElement("b");y.textContent=b;d.append(x,y);T.appendChild(d)};
  add("المجموع",fmt(s.s)+" ريال");if(Q.vat)add("الضريبة 15%",fmt(s.v)+" ريال");add("الإجمالي",fmt(s.t)+" ريال","g")}
function openQ(items){$$("qv").hidden=false;document.body.style.overflow="hidden";if(items)addItems(items);render()}
function closeQ(){$$("qv").hidden=true;document.body.style.overflow=""}
function addItems(items){items.forEach(it=>{const rs=(typeof rowsFor==="function"&&rowsFor(it.name||it.label))||[];const ok=rs.filter(x=>x[3]>0);
  if(ok.length)ok.forEach(x=>Q.rows.push({code:it.label||codeOf(it.name),desc:String(x[1]||"").replace(/\s+/g," ").trim(),qty:1,price:+x[3],id:it.id,avail:x[2]}));
  else Q.rows.push({code:it.label||codeOf(it.name),desc:it.cat||"",qty:1,price:0,id:it.id})});save()}
$$("qBack").onclick=closeQ;
$$("qCl").oninput=e=>{Q.cl=e.target.value;save()};$$("qAddr").oninput=e=>{Q.addr=e.target.value;save()};$$("qVno").oninput=e=>{Q.vno=e.target.value;save()};
$$("qVat").onchange=e=>{const old=defNotes();Q.vat=e.target.checked;const cur=$$("qNotes").value;if(cur===old||cur==="")Q.notes="";save();render()};
$$("qNotes").oninput=e=>{Q.notes=e.target.value;save()};
$$("qClr").onclick=()=>{if(confirm("مسح العرض الحالي وبدء عرض جديد؟")){Q={cl:"",vat:true,rows:[],notes:"",addr:Q.addr,vno:Q.vno};save();render()}};
// picker
function prods(q){q=q.trim().toLowerCase().replace(/\s/g,"");if(!q)return[];const seen=new Set(),out=[];for(const o of G.items){if(HID.has(o.i))continue;if(o.s==="بلاطات موكيت")continue;const c=codeOf(o.n).toLowerCase().replace(/\s/g,"");if(!(c.includes(q)||String(o.c).includes(q.trim())))continue;const k=PK(o);if(seen.has(k))continue;seen.add(k);out.push({id:o.i,name:o.n,cat:o.c,label:codeOf(o.n)});if(out.length>=40)break}return out}
function pl(){const L=$$("qpL");L.innerHTML="";const r=prods($$("qpQ").value);if(!r.length){L.textContent=$$("qpQ").value?"لا نتائج":"اكتب الكود أو اسم الفئة";return}
  r.forEach(it=>{const d=document.createElement("div");d.className="pi";const im=document.createElement("img");im.src=thumbUrl(it.id,200);const m=document.createElement("div");const b=document.createElement("b");b.textContent=dispL(it.label);const s=document.createElement("div");s.style.cssText="font-size:13px;color:#555";const ls=(typeof prLines==="function"&&prLines(it.name,4))||[];s.textContent=it.cat+(ls.length?" · "+ls.map(x=>(x.d?x.d+": ":"")+x.t).join(" / "):" · بدون سعر");m.append(b,s);d.append(im,m);d.style.cursor="pointer";d.onclick=()=>{addItems([it]);$$("qp").hidden=true;render()};L.appendChild(d)})}
$$("qAdd").onclick=()=>{$$("qp").hidden=false;$$("qpQ").value="";pl();setTimeout(()=>$$("qpQ").focus(),100)};
$$("qpBack").onclick=()=>{$$("qp").hidden=true};$$("qpQ").oninput=pl;
// selection hook
const sb=$$("selBar");if(sb){const b=document.createElement("button");b.type="button";b.id="selQ";b.textContent="🧾 عرض سعر";b.style.cssText="background:#0b4a8f;color:#fff";b.onclick=()=>{const its=[...document.querySelectorAll(".gi.sel")].map(c=>c._it).filter(Boolean);if(!its.length){alert("حدد صنف واحد على الأقل");return}const g=its.map(x=>x);openQ(g)};sb.insertBefore(b,sb.firstChild)}
// pdf
function loadImg(r){return new Promise(async res=>{if(!r.id)return res(null);try{const rr=await fetch(thumbUrl(r.id,700));if(!rr.ok)return res(null);const bl=await rr.blob();res(await createImageBitmap(bl))}catch(e){res(null)}})}
function wrapT(x,text,maxW){const out=[];const words=String(text).split(/\s+/);let cur="";words.forEach(w=>{const t=cur?cur+" "+w:w;if(x.measureText(t).width>maxW&&cur){out.push(cur);cur=w}else cur=t});if(cur)out.push(cur);return out}
const BL="#14508C",LN="#9DB8D2";
async function buildQ(){
 const W=1240,H=1754,M=60,RH=190,TH=56,BOT=H-130;
 const cols=[56,420,90,240,150,164];const xs=[];{let x=W-M;cols.forEach(w=>{xs.push([x-w,x]);x-=w})}
 try{await Promise.all([document.fonts.load("26px Cairo","عرض سعر"),document.fonts.load("bold 26px Cairo","عرض سعر")])}catch(e){}
 const imgs=await Promise.all(Q.rows.map(loadImg));
 const pages=[];let cv,x,y;
 const np=()=>{cv=document.createElement("canvas");cv.width=W;cv.height=H;x=cv.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,W,H);x.direction="rtl";pages.push(cv);y=M};
 const cell=(i,text,o)=>{o=o||{};const [a,b]=xs[i];x.fillStyle=o.c||"#111";x.font=(o.b?"bold ":"")+(o.s||26)+"px Cairo,sans-serif";x.textAlign=o.al||"center";const px=o.al==="right"?b-14:o.al==="left"?a+14:(a+b)/2;x.fillText(text,px,o.y)};
 const head=()=>{x.fillStyle=BL;x.fillRect(M,y,W-2*M,TH);const lb=["م","الوصف","العدد","الصورة","سعر","الإجمالي"];lb.forEach((t,i)=>cell(i,t,{c:"#fff",b:1,s:26,y:y+37}));y+=TH};
 np();
 x.textAlign="right";x.fillStyle="#111";x.font="bold 36px Cairo,sans-serif";x.fillText("من شركة السريع الدولية المحدودة",W-M,y+40);
 let ex=0;const co=[Q.addr,Q.vno?"الرقم الضريبي: "+Q.vno:""].filter(Boolean).join("  ·  ");if(co){x.fillStyle="#555";x.font="24px Cairo,sans-serif";x.fillText(co,W-M,y+80);ex=36}x.fillStyle=BL;x.font="bold 30px Cairo,sans-serif";x.fillText("عرض سعر نقدي",W-M,y+88+ex);
 x.textAlign="left";x.fillStyle="#111";x.font="bold 32px Cairo,sans-serif";x.fillText("إلى الأخ / "+(Q.cl||"................")+" المحترم",M,y+40);
 x.fillStyle="#555";x.font="26px Cairo,sans-serif";x.fillText("التاريخ: "+new Date().toLocaleDateString("en-GB"),M,y+88);
 y+=112+ex;x.fillStyle=BL;x.fillRect(M,y,W-2*M,4);y+=28;head();
 Q.rows.forEach((r,i)=>{if(y+RH>BOT){np();head()}
  x.fillStyle=i%2?"#F4F8FC":"#fff";x.fillRect(M,y,W-2*M,RH);
  x.strokeStyle=LN;x.lineWidth=1.5;x.strokeRect(M,y,W-2*M,RH);xs.forEach(([a])=>{x.beginPath();x.moveTo(a,y);x.lineTo(a,y+RH);x.stroke()});
  const my=y+RH/2+9;cell(0,String(i+1),{y:my});
  x.font="26px Cairo,sans-serif";const t=(r.desc||"")+(r.code?" ("+String(r.code).replace(/\s*\(\d+\)\s*$/,"")+")":"");const ls=wrapT(x,t,cols[1]-30).slice(0,5);const ty=y+RH/2-(ls.length-1)*18+9;x.fillStyle="#111";x.textAlign="right";ls.forEach((l,k)=>x.fillText(l,xs[1][1]-14,ty+k*36));
  cell(2,String(r.qty),{y:my});
  const im=imgs[i],[a,b]=xs[3],bw=b-a-24,bh=RH-24;
  if(im){const s=Math.min(bw/im.width,bh/im.height);const dw=im.width*s,dh=im.height*s;x.drawImage(im,a+12+(bw-dw)/2,y+12+(bh-dh)/2,dw,dh)}
  cell(4,fmt(r.price),{y:my});cell(5,fmt(r.qty*r.price),{y:my});y+=RH});
 const s=sums();const tr=[["المجموع",s.s]];if(Q.vat){tr.push(["الضريبة 15%",s.v]);tr.push(["الاجمالي",s.t])}
 const notes=(Q.notes!=null&&Q.notes!==""?Q.notes:defNotes()).split(/\n/).filter(l=>l.trim());x.font="24px Cairo,sans-serif";
 const nl=[];notes.forEach(l=>wrapT(x,l,W-2*M-50).forEach(z=>nl.push(z)));
 const need=tr.length*52+(nl.length?nl.length*34+90:0)+30;if(y+need>BOT){np()}
 tr.forEach((t,k)=>{x.fillStyle="#EAF1F8";x.fillRect(M,y,W-2*M,52);x.strokeStyle=LN;x.strokeRect(M,y,W-2*M,52);
  x.fillStyle="#111";x.font="bold 27px Cairo,sans-serif";x.textAlign="right";x.fillText(t[0],xs[1][1]-14,y+36);x.textAlign="center";x.fillText(fmt(t[1]),(xs[5][0]+xs[5][1])/2,y+36);y+=52});
 if(nl.length){y+=30;const h=nl.length*34+60;x.strokeStyle=BL;x.lineWidth=2;x.strokeRect(M,y,W-2*M,h);x.fillStyle=BL;x.font="bold 26px Cairo,sans-serif";x.textAlign="right";x.fillText("ملاحظات:",W-M-20,y+38);x.fillStyle="#222";x.font="24px Cairo,sans-serif";nl.forEach((l,k)=>x.fillText(l,W-M-24,y+78+k*34))}
 pages.forEach((c,i)=>{const g=c.getContext("2d");g.direction="rtl";g.fillStyle=BL;g.fillRect(M,H-100,W-2*M,2);g.textAlign="center";g.font="bold 28px Cairo,sans-serif";g.fillText("شركة السريع الدولية المحدودة",W/2,H-58);g.fillStyle="#777";g.font="20px Cairo,sans-serif";g.fillText("صفحة "+(i+1)+" من "+pages.length,W/2,H-28)});
 window.__qPages=pages;const jp=[];for(const c of pages){const bl=await new Promise(r=>c.toBlob(r,"image/jpeg",0.88));jp.push({buf:new Uint8Array(await bl.arrayBuffer()),w:W,h:H})}
 return window.__pdfOf(jp)}
window.__buildQ=buildQ;window.__qState=()=>Q;window.__qOpen=openQ;window.__qAdd=addItems;
function check(){if(!Q.rows.length){alert("أضف صنف واحد على الأقل");return false}return true}
$$("qPrev").onclick=async()=>{if(!check())return;const b=$$("qPrev"),o=b.textContent;b.disabled=true;b.textContent="جاري التجهيز…";try{await buildQ();const L=$$("qpvL");L.innerHTML="";window.__qPages.forEach(c=>{const i=document.createElement("img");i.src=c.toDataURL("image/jpeg",0.8);L.appendChild(i)});$$("qpv").hidden=false}catch(e){alert("تعذر تجهيز المعاينة")}finally{b.disabled=false;b.textContent=o}};
$$("qpvX").onclick=()=>{$$("qpv").hidden=true};
$$("qPdf").onclick=async()=>{if(!check())return;const b=$$("qPdf"),o=b.textContent;b.disabled=true;b.textContent="جاري التجهيز…";try{const bl=await buildQ();window.__pdfLast=bl;
  const fn="عرض سعر"+(Q.cl?" - "+Q.cl.replace(/[\\/:*?"<>|]/g,"_"):"")+" - "+new Date().toISOString().slice(0,10)+".pdf";const f=new File([bl],fn,{type:"application/pdf"});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"عرض سعر"});return}catch(e){if(e&&e.name==="AbortError")return}}
  const u=URL.createObjectURL(bl);const a=document.createElement("a");a.href=u;a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},4000)}catch(e){alert("تعذر تجهيز ملف PDF، حاول تاني")}finally{b.disabled=false;b.textContent=o}};
})();
