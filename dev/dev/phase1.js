/* Phase 1 - المرحلة الأولى: بحث ذكي + مفضلة + بطاقة صنف + أقسام مهمة */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
/* وصول آمن للمتغيرات العامة للتطبيق (let/const لا تظهر على window) */
function AG(n){try{return eval("typeof "+n+"!=='undefined'?"+n+":undefined")}catch(e){return undefined}}
function AS(n,v){try{window.__p1v=v;eval(n+"=window.__p1v");return true}catch(e){return false}}
/* ---------- تطبيع عربي ---------- */
function nzA(s){return String(s||"").replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[۰-۹]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹".indexOf(d)}).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[ً-ْٰـ]/g,"").toLowerCase().replace(/\s+/g," ").trim()}
var nzT=function(s){return nzA(s).replace(/\s/g,"")};
/* ---------- مخازن محلية ---------- */
function lsGet(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var RS=lsGet("p1_recent",[]),RV=lsGet("p1_recent_view",[]),VW=lsGet("p1_views",{});
/* ---------- فهارس ---------- */
var C2N={},CATS=[];
function pcodeOf(n){var f=AG("pcode");if(f)return f(n);var m=String(n||"").match(/^(\d{3}-\d{3,4})(?!\d)/);return m?m[1]:""}
function codeOfN(n){var f=AG("codeOf");if(f)return f(n);return String(n||"").replace(/\.[^.]+$/,"")}
function gItems(){var g=AG("G");return (g&&g.items)||[]}
function rebuildIdx(){
  C2N={};
  var PI=AG("PI")||{},NC=AG("NC")||[];
  Object.keys(PI).forEach(function(c){(PI[c]||[]).forEach(function(r){if(r&&r[1]){if(!C2N[c])C2N[c]=[];C2N[c].push(String(r[1]))}})});
  NC.forEach(function(r){if(r&&r[1]){var m=String(r[1]).match(/([A-Za-z]{1,4}-?\d{3,5})/);if(m){var k=m[1].toUpperCase();if(!C2N[k])C2N[k]=[];C2N[k].push(String(r[1]))}}});
  var seen={};CATS=[];
  gItems().forEach(function(o){if(seen[o.s+"|"+o.c])return;seen[o.s+"|"+o.c]=1;CATS.push({c:o.c,s:o.s,n:nzA(o.c)})});
}
window.__p1SetHit=function(){
  var q=nzT(AG("gQ")||"");
  if(!q){window.__p1Hit=function(){return false};return}
  window.__p1Hit=function(o){
    var cd=codeOfN(o.n),pc=pcodeOf(o.n)||cd;
    var ds=C2N[pc]||C2N[String(cd).toUpperCase()]||[];
    for(var i=0;i<ds.length;i++){if(nzT(ds[i]).indexOf(q)>-1)return true}
    return false;
  };
};
/* ---------- بحث فوري + اقتراحات ---------- */
var dd=null,dbox=null,qc=null,quick=null,sugT=null;
function itemName(cd,pc){var ds=C2N[pc]||C2N[String(cd||"").toUpperCase()]||[];return ds[0]||""}
function suggestions(q){
  var out=[],seen={};
  function add(t,d,act,sc){var k=act+"|"+t;if(seen[k])return;seen[k]=1;out.push({t:t,d:d,act:act,sc:sc})}
  var qn=nzT(q);
  gItems().forEach(function(o){
    var cd=codeOfN(o.n),pc=pcodeOf(o.n);
    var t=nzT(cd);
    if(t.indexOf(qn)>-1)add(cd,(o.s+" / "+o.c)+(itemName(cd,pc)?" - "+itemName(cd,pc):""),"q:"+cd,(t.indexOf(qn)===0?0:1));
    else{var ds=C2N[pc]||C2N[String(cd).toUpperCase()]||[];
      for(var i=0;i<ds.length;i++){if(nzT(ds[i]).indexOf(qn)>-1){add(cd,ds[i]+" - "+o.c,"q:"+cd,2);break}}}
  });
  (AG("NC")||[]).forEach(function(r){if(r&&r[1]&&nzT(r[1]).indexOf(qn)>-1)add(String(r[1]).slice(0,60),"بدون صورة","q:"+String(r[1]).slice(0,30),3)});
  CATS.forEach(function(c){if(c.n.indexOf(nzA(q))>-1)add(c.c,"قسم "+c.s,"c:"+c.s+"|"+c.c,1)});
  out.sort(function(a,b){return a.sc-b.sc||String(a.t).localeCompare(String(b.t),"ar")});
  return out.slice(0,8);
}
function hideSug(){if(dd)dd.style.display="none"}
function applySug(s){
  hideSug();
  if(s.act.indexOf("q:")===0){AS("gQ",s.act.slice(2));if($("gq"))$("gq").value=s.act.slice(2);AS("gCat","");AS("gCatS","")}
  else{var p=s.act.slice(2).split("|");AS("gCat",p[1]);AS("gCatS",p[0]);AS("gQ","");if($("gq"))$("gq").value="";try{history.pushState({g:1},"")}catch(e){}}
  saveRecent(($("gq")&&$("gq").value)||s.t);
  var rg=AG("renderGallery")||window.renderGallery;if(rg)rg();window.scrollTo(0,0);
}
function showSug(){
  if(!dd)return;var q=($("gq")?$("gq").value:"");
  if(!q){hideSug();return}
  var list=suggestions(q);dd.innerHTML="";
  if(!list.length){var em=document.createElement("div");em.className="p1e";em.textContent="لا توجد اقتراحات";dd.appendChild(em)}
  list.forEach(function(s){var r=document.createElement("button");r.type="button";r.className="p1s";
    var b=document.createElement("b");b.textContent=s.t;var i=document.createElement("i");i.textContent=s.d||"";
    r.appendChild(b);r.appendChild(i);r.onclick=function(){applySug(s)};dd.appendChild(r)});
  dd.style.display="block";
}
function saveRecent(t){
  t=String(t||"").trim();if(!t)return;
  RS=[t].concat(RS.filter(function(x){return x!==t})).slice(0,8);lsSet("p1_recent",RS);
}
function markViewed(it){
  if(!it)return;
  var cd=it.label||(it.name?codeOfN(it.name):"")||"";
  var pc=pcodeOf(it.name||it.label||"");
  var k=it.id||pc||cd;if(!k)return;
  var nm=itemName(cd,pc);
  RV=RV.filter(function(x){return x.k!==k});
  RV.unshift({k:k,id:it.id||"",cd:cd,nm:nm,cat:it.cat||"",sec:it.sec||"",ts:Date.now()});
  RV=RV.slice(0,30);lsSet("p1_recent_view",RV);
  VW[k]=(VW[k]||0)+1;lsSet("p1_views",VW);
}
window.__p1Viewed=markViewed;
/* ---------- شوهدت مؤخرًا / آخر البحث ---------- */
function openRv(x){
  if(x.id){
    var items=gItems(),o=null;
    for(var i=0;i<items.length;i++){if(items[i].i===x.id){o=items[i];break}}
    if(o){var it={src:"https://lh3.googleusercontent.com/d/"+o.i+"=w300",big:"https://lh3.googleusercontent.com/d/"+o.i+"=w1200",cap:x.cd+" - "+o.c,id:o.i,label:codeOfN(o.n),name:o.n,cat:o.c,sec:o.s};
      var L=AG("LIST");if(L){L.length=0;L.push(it)}
      var oo=AG("openOv")||window.openOv;if(oo)oo(it);return}
  }
  AS("gQ",x.cd);if($("gq"))$("gq").value=x.cd;AS("gCat","");AS("gCatS","");
  window.__p1SetHit();var rg=AG("renderGallery")||window.renderGallery;if(rg)rg();
}
function renderQuick(){
  if(!quick)return;
  var gq=AG("gQ")||"",gc=AG("gCat")||"";
  var L=$("gList");
  var on=(!gq&&!gc&&!(L&&L.dataset.p1view));
  quick.style.display=on?"block":"none";if(!on)return;
  quick.innerHTML="";
  if(RS.length){var h=document.createElement("div");h.className="p1qh";h.textContent="آخر عمليات البحث";quick.appendChild(h);
    var w=document.createElement("div");w.className="p1chips";
    RS.forEach(function(t){var b=document.createElement("button");b.type="button";b.className="p1chip";b.textContent=t;
      b.onclick=function(){AS("gQ",t);$("gq").value=t;AS("gCat","");AS("gCatS","");window.__p1SetHit();var rg=AG("renderGallery")||window.renderGallery;if(rg)rg()};w.appendChild(b)});
    quick.appendChild(w)}
  if(RV.length){var h2=document.createElement("div");h2.className="p1qh";h2.textContent="شوهدت مؤخرًا";quick.appendChild(h2);
    var w2=document.createElement("div");w2.className="p1chips";
    RV.slice(0,8).forEach(function(x){var b=document.createElement("button");b.type="button";b.className="p1chip";b.textContent=(x.nm?x.nm+" - ":"")+x.cd;
      b.onclick=function(){openRv(x)};w2.appendChild(b)});
    quick.appendChild(w2)}
}
window.__p1Quick=renderQuick;
/* ---------- لا توجد نتائج ---------- */
function ensureNoRes(){
  var L=$("gList");if(!L)return;
  var old=document.getElementById("p1none");if(old)old.remove();
  var gq=AG("gQ")||"";
  if(gq&&L.children.length===0){
    var d=document.createElement("div");d.id="p1none";d.className="card hint";
    d.style.cssText="text-align:center;padding:26px 12px;font-size:15px";
    d.textContent="لا توجد نتائج مطابقة لـ «"+gq+"». جرّب كودًا آخر أو جزءًا من الاسم.";
    L.appendChild(d);
  }
}
/* ---------- تثبيت شريط البحث ---------- */
function makeSticky(){
  var sb=document.querySelector(".sbar");if(!sb||sb.dataset.p1)return;sb.dataset.p1="1";
  sb.classList.add("p1sticky");
  var inp=$("gq");
  if(inp&&!qc){qc=document.createElement("button");qc.type="button";qc.id="p1qc";qc.className="ic p1qc";qc.textContent="✕";qc.setAttribute("aria-label","مسح البحث");qc.style.display="none";
    qc.onclick=function(){inp.value="";AS("gQ","");AS("gCat","");AS("gCatS","");qc.style.display="none";hideSug();window.__p1SetHit();var rg=AG("renderGallery")||window.renderGallery;if(rg)rg()};
    inp.insertAdjacentElement("afterend",qc)}
  dbox=document.createElement("div");dbox.className="p1ddw";sb.appendChild(dbox);
  dd=document.createElement("div");dd.className="p1dd";dd.style.display="none";dbox.appendChild(dd);
  quick=document.createElement("div");quick.className="p1quick";quick.style.display="none";
  var card=sb.closest(".card")||sb.parentNode;card.insertBefore(quick,card.children[2]||null);
  if(inp){
    inp.setAttribute("placeholder","🔍 ابحث بالكود أو اسم الصنف (مثال 042 أو كرسي دوار)");
    inp.addEventListener("input",function(){
      qc.style.display=inp.value?"":"none";
      clearTimeout(sugT);sugT=setTimeout(function(){
        window.__p1SetHit();var rg=AG("renderGallery")||window.renderGallery;if(rg)rg();showSug();
      },140);
    });
    inp.addEventListener("focus",function(){renderQuick();if(inp.value)showSug()});
    inp.addEventListener("keydown",function(e){if(e.key==="Enter"){saveRecent(inp.value);hideSug()}});
    inp.addEventListener("search",function(){if(!inp.value){AS("gQ","");hideSug();window.__p1SetHit();var rg=AG("renderGallery")||window.renderGallery;if(rg)rg()}});
    document.addEventListener("click",function(e){if(dd&&dbox&&!dbox.contains(e.target)&&e.target!==inp)hideSug()});
  }
}
/* ---------- أغلفة ---------- */
function wrap(){
  var rg=AG("renderGallery")||window.renderGallery;
  if(!rg||rg.__p1)return false;
  var w=function(){
    var L=$("gList");if(L)delete L.dataset.p1view;
    var r=rg.apply(this,arguments);
    if(r&&r.then)return r.then(function(x){renderQuick();ensureNoRes();return x});
    renderQuick();ensureNoRes();return r;
  };
  w.__p1=1;window.renderGallery=w;
  var lg=AG("loadGallery")||window.loadGallery;
  if(lg&&!lg.__p1){var wl=function(){var p=lg.apply(this,arguments);return Promise.resolve(p).then(function(x){try{rebuildIdx();window.__p1SetHit()}catch(e){}return x})};wl.__p1=1;window.loadGallery=wl}
  var oo=AG("openOv")||window.openOv;
  if(oo&&!oo.__p1){var wo=function(it){try{markViewed(it)}catch(e){}return oo.apply(this,arguments)};wo.__p1=1;window.openOv=wo}
  return true;
}
/* ---------- تنسيقات ---------- */
function css(){
  if(document.getElementById("p1css"))return;
  var s=document.createElement("style");s.id="p1css";
  s.textContent=[
  ".p1sticky{position:sticky;top:2px;z-index:8;background:#fff;padding-bottom:2px;border-radius:14px}",
  "#gq{padding-inline-end:44px}",
  ".p1qc{position:absolute;inset-inline-end:56px;top:50%;transform:translateY(-50%);width:34px!important;height:34px;flex:none;background:#eee!important;color:#555!important;border-radius:10px!important;font-size:15px!important}",
  ".sbar{position:relative}",
  ".p1ddw{position:absolute;top:100%;left:0;right:0;z-index:30}",
  ".p1dd{background:#fff;border:1px solid #e3ddc9;border-radius:12px;box-shadow:0 8px 24px #0003;overflow:hidden;margin-top:4px;max-height:320px;overflow-y:auto}",
  ".p1s{display:block;width:100%;text-align:start;background:#fff;border:0;border-bottom:1px solid #f0ece0;padding:10px 12px;font-size:14.5px;cursor:pointer;margin:0;border-radius:0}",
  ".p1s:active{background:#f4f1ea}",
  ".p1s b{display:block;direction:auto;unicode-bidi:isolate;color:#1f4e3d}",
  ".p1s i{display:block;font-style:normal;color:#777;font-size:12.5px}",
  ".p1e{padding:12px;text-align:center;color:#888;font-size:13.5px}",
  ".p1quick{padding:2px 2px 6px}",
  ".p1qh{font-size:12.5px;color:#8a8a8a;margin:8px 2px 4px;font-weight:700}",
  ".p1chips{display:flex;flex-wrap:wrap;gap:6px}",
  ".p1chip{background:#eef3ef;border:1px solid #d8e2da;color:#1f4e3d;border-radius:999px;padding:6px 12px;font-size:13px;margin:0;cursor:pointer}"
  ].join("\n");
  document.head.appendChild(s);
}
/* ---------- تشغيل ---------- */
css();
var tries=0;
var iv=setInterval(function(){
  tries++;
  var ok=$("gq")&&(AG("renderGallery")||window.renderGallery);
  if(ok){makeSticky();wrap();rebuildIdx();window.__p1SetHit();renderQuick();clearInterval(iv)}
  else if(tries>60)clearInterval(iv);
},200);
})();
