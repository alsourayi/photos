(function(){
const SRC=(document.currentScript&&document.currentScript.src)||"";
const PAGE=SRC.replace(/quote\.js.*$/,"quote/index.html?v=1");
const $$=id=>document.getElementById(id);
document.body.insertAdjacentHTML("beforeend",'<div id="qov" hidden style="position:fixed;inset:0;z-index:60;background:#fff"><iframe id="qfr" title="عرض سعر" style="border:0;width:100%;height:100%;display:block"></iframe></div>');
function prods(q){q=String(q||"").trim().toLowerCase().replace(/\s/g,"");if(!q)return[];const seen=new Set(),out=[];for(const o of G.items){if(HID.has(o.i))continue;if(o.s==="بلاطات موكيت")continue;const c=codeOf(o.n).toLowerCase().replace(/\s/g,"");if(!(c.includes(q)||String(o.c).includes(q)))continue;const k=PK(o);if(seen.has(k))continue;seen.add(k);out.push({id:o.i,name:o.n,cat:o.c,label:codeOf(o.n)});if(out.length>=40)break}return out}
window.__catalog={thumbUrl:(id,w)=>thumbUrl(id,w),rowsFor:n=>rowsFor(n),search:prods};
function openQ(items){const ov=$$("qov"),fr=$$("qfr");ov.hidden=false;document.body.style.overflow="hidden";
  if(!fr.getAttribute("src")){if(items&&items.length)window.__qPending=items;fr.src=PAGE}
  else if(items&&items.length){try{fr.contentWindow.__qAddPending(items)}catch(e){window.__qPending=items;fr.src=PAGE}}}
window.__qClose=function(){$$("qov").hidden=true;document.body.style.overflow=""};
window.__qOpen=openQ;
const tabs=document.querySelector("nav.tabs");
if(tabs){const b=document.createElement("button");b.type="button";b.id="tabQuote";b.innerHTML="<b>🧾</b><span>عرض سعر</span>";b.onclick=()=>openQ();tabs.appendChild(b)}
const sb=$$("selBar");if(sb){const b=document.createElement("button");b.type="button";b.id="selQ";b.textContent="🧾 عرض سعر";b.style.cssText="background:#0b4a8f;color:#fff";b.onclick=()=>{const its=[...document.querySelectorAll(".gi.sel")].map(c=>c._it).filter(Boolean).flatMap(x=>x.grp?[x.grp[0]]:[x]);if(!its.length){alert("حدد صنف واحد على الأقل");return}openQ(its.map(x=>({id:x.id,name:x.name,cat:x.cat,label:x.label})))};sb.insertBefore(b,sb.firstChild)}
})();
