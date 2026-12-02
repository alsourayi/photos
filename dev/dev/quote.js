(function(){
const SRC=(document.currentScript&&document.currentScript.src)||"";
const PAGE=SRC.replace(/quote\.js.*$/,"quote/index.html?v=13");
const CPAGE=SRC.replace(/quote\.js.*$/,"calc/index.html?v=9");
const $$=id=>document.getElementById(id);
document.body.insertAdjacentHTML("beforeend",'<div id="qov" hidden style="position:fixed;inset:0;z-index:60;background:#fff"><iframe id="qfr" title="عرض سعر" style="border:0;width:100%;height:100%;display:block"></iframe></div><div id="cov" hidden style="position:fixed;inset:0;z-index:60;background:#fff"><iframe id="cfr" title="حاسبة المساحات" style="border:0;width:100%;height:100%;display:block"></iframe></div>');
const AD={"٠":0,"١":1,"٢":2,"٣":3,"٤":4,"٥":5,"٦":6,"٧":7,"٨":8,"٩":9,"۰":0,"۱":1,"۲":2,"۳":3,"۴":4,"۵":5,"۶":6,"۷":7,"۸":8,"۹":9};
const normQ=s=>String(s||"").replace(/[٠-٩۰-۹]/g,d=>AD[d]).toLowerCase();
const toks=s=>normQ(s).split(/[^a-z0-9\u0600-\u06ff]+/).filter(Boolean);
const z=t=>/^\d+$/.test(t)?(t.replace(/^0+/,"")||"0"):t;
function codeMatch(q,code){const qt=toks(q).map(z),ct=toks(code).map(z);if(!qt.length)return 0;
  for(let s=0;s+qt.length<=ct.length;s++){let ok=true;for(let k=0;k<qt.length;k++){const a=qt[k],b=ct[s+k];if(k<qt.length-1?a!==b:!b.startsWith(a)){ok=false;break}}if(ok)return s===0&&qt.length>1&&qt.every((a,k)=>a===ct[k])?3:2}
  if(qt.length===1&&ct.length>=2&&/^\d+$/.test(qt[0])){const c=ct[0]+ct[1],c2=toks(code)[0]+toks(code)[1];if(c.startsWith(qt[0])||z(c2).startsWith(qt[0]))return 1}
  if(qt.length===1&&/^\d+$/.test(qt[0])&&ct.some(t=>t.includes(qt[0])))return 1;
  return 0}
function prods(q){q=String(q||"").trim();if(!q)return[];const nq=normQ(q);const plain=nq.replace(/\s/g,"");const seen=new Set(),out=[];for(const o of G.items){if(HID.has(o.i))continue;if(o.s==="بلاطات موكيت")continue;const code=codeOf(o.n);let sc=codeMatch(q,code);if(!sc&&(String(o.c).includes(q.trim())||code.toLowerCase().replace(/\s/g,"").includes(plain)))sc=1;if(!sc)continue;const k=PK(o);if(seen.has(k))continue;seen.add(k);out.push({id:o.i,name:o.n,cat:o.c,label:code,sc})}out.sort((a,b)=>b.sc-a.sc);return out.slice(0,40)}
window.__catalog={thumbUrl:(id,w)=>thumbUrl(id,w),rowsFor:n=>rowsFor(n),search:prods};
function openQ(items){const ov=$$("qov"),fr=$$("qfr");ov.hidden=false;document.body.style.overflow="hidden";
  if(!fr.getAttribute("src")){if(items&&items.length)window.__qPending=items;fr.src=PAGE}
  else if(items&&items.length){try{fr.contentWindow.__qAddPending(items)}catch(e){window.__qPending=items;fr.src=PAGE}}}
window.__qClose=function(){$$("qov").hidden=true;$$("cov").hidden=true;document.body.style.overflow=""};
function openC(){const ov=$$("cov"),fr=$$("cfr");ov.hidden=false;document.body.style.overflow="hidden";if(!fr.getAttribute("src"))fr.src=CPAGE}
window.__qOpen=openQ;
window.__cOpen=openC;
const tabs=document.querySelector("nav.tabs");
if(tabs){const cb=document.createElement("button");cb.type="button";cb.id="tabCalc";cb.innerHTML="<b>"+ICO.calc+"</b><span>حاسبة</span>";cb.onclick=()=>openC();tabs.appendChild(cb);const b=document.createElement("button");b.type="button";b.id="tabQuote";b.innerHTML="<b>"+ICO.quote+"</b><span>عرض سعر</span>";b.onclick=()=>openQ();tabs.appendChild(b)}
const sb=$$("selBar");if(sb){const b=document.createElement("button");b.type="button";b.id="selQ";b.innerHTML=ICO.quote+" عرض سعر";b.style.cssText="background:#0b4a8f;color:#fff";b.onclick=()=>{const its=[...document.querySelectorAll(".gi.sel")].map(c=>c._it).filter(Boolean).flatMap(x=>x.grp?[x.grp[0]]:[x]);if(!its.length){alert("حدد صنف واحد على الأقل");return}openQ(its.map(x=>({id:x.id,name:x.name,cat:x.cat,label:x.label})))};sb.insertBefore(b,sb.firstChild)}
})();
