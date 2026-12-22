(function(){
const SRC=(document.currentScript&&document.currentScript.src)||"";
const PAGE=SRC.replace(/quote\.js.*$/,"quote/index.html?v=18");
const CPAGE=SRC.replace(/quote\.js.*$/,"calc/index.html?v=10");
const $$=id=>document.getElementById(id);
document.body.insertAdjacentHTML("beforeend",'<div id="qtg" hidden style="position:fixed;top:0;left:0;right:0;height:44px;z-index:61;background:#F3F2ED;display:none;direction:rtl;gap:6px;padding:5px 10px;box-sizing:border-box;border-bottom:1px solid #e3ddc9"><button type="button" id="qtgQ">عرض سعر</button><button type="button" id="qtgC">حاسبة</button><button type="button" id="qtgBack" hidden>أضف أصناف تانية</button></div><div id="qov" hidden style="position:fixed;inset:44px 0 0 0;z-index:60;background:#fff"><iframe id="qfr" title="عرض سعر" style="border:0;width:100%;height:100%;display:block"></iframe></div><div id="cov" hidden style="position:fixed;inset:44px 0 0 0;z-index:60;background:#fff"><iframe id="cfr" title="حاسبة المساحات" style="border:0;width:100%;height:100%;display:block"></iframe></div>');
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
window.__catalog={thumbUrl:(id,w)=>new URL(thumbUrl(id,w),SRC).href,cachedThumb:id=>T[id]||"",rowsFor:n=>rowsFor(n),search:prods};
function tg(w){$$("qtg").hidden=false;$$("qtg").style.display="flex";const back=$$("qtgBack");back.hidden=w!=="q";back.style.cssText=w==="q"?"flex:1.65;height:34px;margin:0;padding:0 3px;border-radius:10px;font-size:13px;font-weight:700;font-family:inherit;white-space:nowrap;background:#0b4a8f;color:#fff;border:1px solid #0b4a8f":"display:none";[["qtgQ","q"],["qtgC","c"]].forEach(([id,k])=>{const b=$$(id);b.style.cssText="flex:1;height:34px;margin:0;padding:0;line-height:34px;border-radius:10px;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer;text-align:center;"+(k===w?"background:#205442;color:#fff;border:1px solid #205442":"background:#fff;color:#205442;border:1px solid #d8d2bd")})}
// Keep one quote iframe for the page lifetime. Queue gallery adds until its importer is ready.
const quoteQueue=[];
let adding=false;
async function flushQuote(){
  const frame=$$("qfr"), quote=frame.contentWindow;
  if(adding||!quoteQueue.length||typeof quote?.__qAddPending!=="function")return;
  adding=true;
  try{while(quoteQueue.length)await quote.__qAddPending(quoteQueue.shift());}
  catch(e){alert("تعذّر إكمال الإضافة. راجع البنود في عرض السعر قبل المحاولة مرة أخرى.");}
  finally{adding=false;if(quoteQueue.length)flushQuote();}
}
$$("qfr").addEventListener("load",flushQuote);
function openQ(items){const ov=$$("qov"),fr=$$("qfr");$$("cov").hidden=true;tg("q");ov.hidden=false;document.body.style.overflow="hidden";
  if(items&&items.length)quoteQueue.push(items);
  if(!fr.getAttribute("src"))fr.src=PAGE;
  else flushQuote();
}
window.__qClose=function(){
  const wasQuote=!$$("qov").hidden;
  $$("qtg").hidden=true;$$("qtg").style.display="none";$$("qov").hidden=true;$$("cov").hidden=true;document.body.style.overflow="";
  if(wasQuote){const close=$$("ovClose");if(close&&$$("ov").style.display==="flex")close.click();}
};
$$("qtgBack").onclick=window.__qClose;
function openC(){const ov=$$("cov"),fr=$$("cfr");$$("qov").hidden=true;tg("c");ov.hidden=false;document.body.style.overflow="hidden";if(!fr.getAttribute("src"))fr.src=CPAGE}
window.__qOpen=openQ;
window.__cOpen=openC;
$$("qtgQ").onclick=()=>openQ();$$("qtgC").onclick=()=>openC();
const tabs=document.querySelector("nav.tabs");
if(tabs){const b=document.createElement("button");b.type="button";b.id="tabQuote";b.innerHTML="<b>🧾</b><span>عرض سعر</span>";b.onclick=()=>openQ();tabs.appendChild(b)}
const sb=$$("selBar");if(sb){const b=document.createElement("button");b.type="button";b.id="selQ";b.textContent="🧾 عرض سعر";b.style.cssText="background:#0b4a8f;color:#fff";b.onclick=()=>{const its=[...document.querySelectorAll(".gi.sel")].map(c=>c._it).filter(Boolean).flatMap(x=>x.grp?[x.grp[0]]:[x]);if(!its.length){alert("حدد صنف واحد على الأقل");return}openQ(its.map(x=>({id:x.id,name:x.name,cat:x.cat,label:x.label})))};sb.insertBefore(b,sb.firstChild)}
})();
