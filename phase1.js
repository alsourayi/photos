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
  if(false&&RS.length){var h=document.createElement("div");h.className="p1qh";h.textContent="آخر عمليات البحث";quick.appendChild(h);
    var w=document.createElement("div");w.className="p1chips";
    RS.forEach(function(t){var b=document.createElement("button");b.type="button";b.className="p1chip";b.textContent=t;
      b.onclick=function(){AS("gQ",t);$("gq").value=t;AS("gCat","");AS("gCatS","");window.__p1SetHit();var rg=AG("renderGallery")||window.renderGallery;if(rg)rg()};w.appendChild(b)});
    quick.appendChild(w)}
  if(false&&RV.length){var h2=document.createElement("div");h2.className="p1qh";h2.textContent="شوهدت مؤخرًا";quick.appendChild(h2);
    var w2=document.createElement("div");w2.className="p1chips";
    RV.slice(0,8).forEach(function(x){var b=document.createElement("button");b.type="button";b.className="p1chip";b.textContent=(x.nm?x.nm+" - ":"")+x.cd;
      b.onclick=function(){openRv(x)};w2.appendChild(b)});
    quick.appendChild(w2)}
}
window.__p1Quick=renderQuick;
/* ---------- لا توجد نتائج ---------- */
function ensureNoRes(){
  var L=$("gList");if(!L)return;
  var gq=AG("gQ")||"";
  if(gq&&L.children.length===1){
    var c=L.children[0];
    if(c.classList&&c.classList.contains("hint")&&/لا توجد نتائج/.test(c.textContent)){
      c.id="p1none";
      c.textContent="لا توجد نتائج مطابقة لـ «"+gq+"». جرّب كودًا آخر أو جزءًا من الاسم.";
      return;
    }
  }
  var old=document.getElementById("p1none");if(old)old.remove();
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
  if(inp&&!qc){qc=document.createElement("button");qc.type="button";qc.id="p1qc";qc.className="ic p1qc";qc.innerHTML=ICO.xsm;qc.setAttribute("aria-label","مسح البحث");qc.style.display="none";
    qc.onclick=function(){inp.value="";AS("gQ","");AS("gCat","");AS("gCatS","");qc.style.display="none";hideSug();window.__p1SetHit();var rg=AG("renderGallery")||window.renderGallery;if(rg)rg()};
    inp.insertAdjacentElement("afterend",qc)}
  dbox=document.createElement("div");dbox.className="p1ddw";sb.appendChild(dbox);
  dd=document.createElement("div");dd.className="p1dd";dd.style.display="none";dbox.appendChild(dd);
  quick=document.createElement("div");quick.className="p1quick";quick.style.display="none";
  var card=sb.closest(".card")||sb.parentNode;card.insertBefore(quick,card.children[2]||null);
  if(inp){
    inp.setAttribute("placeholder","ابحث بالكود أو اسم الصنف (مثال 042 أو كرسي دوار)");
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
  ".p1chip{width:auto!important;background:#eef3ef;border:1px solid #d8e2da;color:#1f4e3d;border-radius:999px;padding:6px 12px;font-size:13px;margin:0;cursor:pointer}"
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

/* ===== الجزء الثاني: بطاقة الصنف + المفضلة + الأقسام ===== */
(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
function AG(n){try{return eval("typeof "+n+"!=='undefined'?"+n+":undefined")}catch(e){return undefined}}
function lsGet(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function thumb(id,w){return "https://lh3.googleusercontent.com/d/"+id+"=w"+(w||300)}
function codeOfN(n){var f=AG("codeOf");return f?f(n):String(n||"").replace(/\.[^.]+$/,"")}
function pcodeOf(n){var f=AG("pcode");if(f)return f(n);var m=String(n||"").match(/^(\d{3}-\d{3,4})(?!\d)/);return m?m[1]:""}
function rowsForN(n){var f=AG("rowsFor");try{return f?f(n):null}catch(e){return null}}
function gItems(){var g=AG("G");return (g&&g.items)||[]}
function toast(m){try{var t=AG("toast");if(t){t(m);return}}catch(e){}try{var d=$("toast");if(d){d.textContent=m;d.className="show";setTimeout(function(){d.className=""},1800)}}catch(e){}}
/* ---------- المفضلة ---------- */
var F=lsGet("p1_favs",[]);
function favKey(it){return it.id||pcodeOf(it.name||it.label||"")||codeOfN(it.name||it.label||"")}
function isFav(k){return F.some(function(f){return f.k===k})}
function favToggle(it){
  var k=favKey(it);if(!k)return false;
  if(isFav(k)){F=F.filter(function(f){return f.k!==k});lsSet("p1_favs",F);toast("أُزيل من المفضلة");return false}
  var rows=rowsForN(it.name||it.label||"");
  F.unshift({k:k,id:it.id||"",cd:codeOfN(it.name||it.label||""),nm:(rows&&rows[0]&&rows[0][1])||"",cat:it.cat||"",sec:it.sec||"",ts:Date.now()});
  F=F.slice(0,200);lsSet("p1_favs",F);toast("أُضيف إلى المفضلة");return true;
}
/* ---------- واتساب: نص موحد + مشاركة صورة ---------- */
function waCaption(o){
  var cd=o.cd,nm=o.nm,it=o.it,st=o.st;
  var lines=[];
  if(cd)lines.push(cd);
  if(nm)lines.push(nm);
  var pl=(window.prLines?window.prLines((it&&it.name)||nm||"",8):[])||[];
  if(pl.length){pl.forEach(function(r){lines.push((r.d?r.d+" : ":"")+r.t)})}
  else{var pr=window.prLine?window.prLine((it&&it.name)||nm||""):"";if(pr)lines.push("السعر: "+pr)}
  if(st!=null){var ql=qtyLines((it&&it.name)||nm||"");if(ql&&ql.order.length>1)lines.push("الكمية: "+st+" ("+ql.parts.join(" · ")+")");else lines.push("الكمية: "+st)}
  var rem=null;
  try{var G=AG("G");var pc=pcodeOf((it&&it.name)||nm||"");var ML=(G&&G.monthL)||[];var hit=false,tq=0,td=0;
    ML.forEach(function(e){if(e&&e.k===pc&&typeof e.d==="number"){hit=true;tq+=(+e.q||0);td+=(+e.d||0)}});
    if(hit)rem=tq-td;
  }catch(e){}
  if(rem!=null)lines.push("المتبقي من المخزون: "+rem);
  if(st!=null)lines.push(st>0?"الحالة: متوفر":"الحالة: غير متوفر");
  return lines.join("\n");
}
function waShareText(text){
  if(navigator.share){navigator.share({text:text}).catch(function(){})}
  else{window.open("https://wa.me/?text="+encodeURIComponent(text),"_blank")}
}
function waCard(it,wp,btn){
  var old=btn?btn.innerHTML:"";if(btn){btn.disabled=true;btn.textContent="جاري التجهيز..."}
  var url=it&&it.id&&typeof window.gUrl==="function"?window.gUrl(it.id,"s2048"):((it&&it.big)||"");
  var fin=function(){if(btn){btn.disabled=false;btn.innerHTML=old}};
  if(!url||!window.__card){toast("تعذر تجهيز البطاقة");fin();return}
  fetch(url).then(function(r){if(!r.ok)throw 1;return r.blob()}).then(function(b){
    if(!b.type||b.type.indexOf("image/")!==0)throw 1;
    return window.__card(b,it,!!wp);
  }).then(function(b){
    var f=new File([b],cd0(it)+(wp?"":"")+".jpg",{type:b.type||"image/jpeg"});
    if(navigator.canShare&&navigator.canShare({files:[f]})){return navigator.share({files:[f]}).catch(function(e){if(!e||e.name!=="AbortError")throw e})}
    var u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);toast("تم تنزيل البطاقة")
  }).then(fin,function(){toast("تعذر تجهيز البطاقة، تأكد من الإنترنت");fin()});
}
function cd0(it){return String((it&&(it.label||it.name))||"item").replace(/\.[^.]+$/,"").replace(/[\\/:*?"<>|]/g,"_")}
function waShareImage(it,cd,nm,st){
  var text=waCaption({cd:cd,nm:nm,it:it,st:st});
  var url=(it&&it.big)||((it&&it.id)?thumb(it.id,1200):"");
  if(!url){waShareText(text);return}
  toast("جاري تجهيز الصورة...");
  fetch(url).then(function(r){if(!r.ok)throw 1;return r.blob()}).then(function(b){
    if(!b.type||b.type.indexOf("image/")!==0)throw 1;
    return (it&&it.sec==="بلاطات موكيت"&&window.__lab)?window.__lab(b,it).then(function(b2){return b2},function(){return b}):b;
  }).then(function(b){
    var f=new File([b],cd+".jpg",{type:b.type});
    if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],text:text}).catch(function(){})}
    else{waShareText(text+"\nرابط الصورة: "+url)}
  }).catch(function(){waShareText(text)});
}
function waShareImageOnly(it,cd){
  var url=(it&&it.big)||((it&&it.id)?thumb(it.id,1200):"");
  if(!url){toast("لا توجد صورة");return}
  toast("جاري تجهيز الصورة...");
  fetch(url).then(function(r){if(!r.ok)throw 1;return r.blob()}).then(function(b){
    if(!b.type||b.type.indexOf("image/")!==0)throw 1;
    return (it&&it.sec==="بلاطات موكيت"&&window.__lab)?window.__lab(b,it).then(function(b2){return b2},function(){return b}):b;
  }).then(function(b){
    var f=new File([b],cd+".jpg",{type:b.type});
    if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){})}
    else{var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=cd+".jpg";document.body.appendChild(a);a.click();a.remove();toast("المشاركة المباشرة غير متاحة هنا، نزّلت الصورة — ابعتها من الاستوديو")}
  }).catch(function(){toast("تعذر تجهيز الصورة")});
}
function waAsk(it){
  var old=document.getElementById("p1ask");if(old)old.remove();
  var nm0=(it&&(it.name||it.label))||"";var cd=codeOfN(nm0);
  var rows=rowsForN(nm0);var nm=(rows&&rows[0]&&rows[0][1])||"";var st=stockOf(nm0);
  var ov=document.createElement("div");ov.id="p1ask";
  ov.style.cssText="position:fixed;inset:0;background:#000a;z-index:60;display:flex;align-items:center;justify-content:center;padding:16px";
  var bx=document.createElement("div");bx.style.cssText="background:#fff;border-radius:16px;padding:16px;width:100%;max-width:320px;text-align:center";
  var h=document.createElement("b");h.textContent="مشاركة واتساب";bx.appendChild(h);
  function btn(t,fn,primary){var b=document.createElement("button");b.type="button";b.innerHTML=t;b.style.cssText="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:10px;padding:13px;border:0;border-radius:12px;font:inherit;font-weight:700;background:"+(primary?"#25a244":"#1f4e3d")+";color:#fff";b.onclick=function(e){e.stopPropagation();ov.remove();fn()};bx.appendChild(b);return b}
  btn(ICO.image+" صورة فقط",function(){waShareImageOnly(it,cd)});
  btn(ICO.wa+" الصورة مع البيانات",function(){waShareImage(it,cd,nm,st)},true);
  var c=document.createElement("button");c.type="button";c.textContent="إلغاء";c.style.cssText="display:block;width:100%;margin-top:10px;padding:12px;border:0;border-radius:12px;background:#e5e0d3;color:#222;font:inherit";c.onclick=function(){ov.remove()};bx.appendChild(c);
  ov.onclick=function(e){if(e.target===ov)ov.remove()};
  ov.appendChild(bx);document.body.appendChild(ov);
}
/* ---------- بطاقة الصنف داخل العارض ---------- */
var panel=null,quoteAdd=null,viewerFooter=null;
function sizeViewer(){
  var ov=$('ov');if(!ov||!viewerFooter||!viewerFooter.offsetHeight)return;
  ov.style.setProperty('padding-bottom',(12+viewerFooter.offsetHeight)+'px','important');
}
function stockOf(name){
  var rows=rowsForN(name);if(!rows||!rows.length)return null;
  var q=0;rows.forEach(function(r){q+=(+r[2]||0)});
  return q;
}
function pdescL(d){d=String(d||"");var m=d.match(/(\d+)\s*باب/);if(m)return m[1]+" أبواب";m=d.match(/(\d{2,3})\s*[*xX×]\s*\d{2,3}/);if(m)return m[0];m=d.match(/(\d+)\s*كرسي/);if(m)return m[1]+" كراسي";m=d.match(/(\d{2,3})\s*(?:سم|cm)/i);if(m)return m[1];m=d.match(/(?<!\d)(100|120|140|160|180|200|220|240)(?!\d)/);return m?m[1]:""}
function qtyLines(name){
  var rows=rowsForN(name);if(!rows||!rows.length)return null;
  var g={},order=[];
  rows.forEach(function(r){var k=pdescL(r[1]);if(!(k in g)){g[k]=0;order.push(k)}g[k]+=(+r[2]||0)});
  order.sort(function(a,b){if(a==="")return 1;if(b==="")return -1;var na=parseInt(a)||0,nb=parseInt(b)||0;if(nb!==na)return nb-na;return a<b?-1:1});
  var tot=0;order.forEach(function(k){tot+=g[k]});
  return {total:tot,order:order,map:g,parts:order.map(function(k){return (k?k+": ":"")+g[k]})};
}
function buildPanel(){
  if(panel)return;
  panel=document.createElement("div");panel.id="p1card";
  var cap=$("ovCap");if(!cap)return;
  cap.insertAdjacentElement("afterend",panel);
  viewerFooter=$('ovDl').parentElement;
  quoteAdd=document.createElement('button');quoteAdd.type='button';quoteAdd.id='ovQuoteAdd';quoteAdd.hidden=true;
  quoteAdd.innerHTML=ICO.quote+' أضف لعرض سعر';viewerFooter.prepend(quoteAdd);
  if(window.ResizeObserver)new ResizeObserver(sizeViewer).observe(viewerFooter);
  else window.addEventListener('resize',sizeViewer);

}
function fillPanel(it){
  buildPanel();if(!panel)return;
  panel.innerHTML="";
  var oi=$("ovImg");
  if(!it||it.local){panel.style.display="none";if(quoteAdd){quoteAdd.hidden=true;quoteAdd.onclick=null}if(oi)oi.style.maxHeight="";sizeViewer();return}
  panel.scrollTop=0;
  if(oi)oi.style.maxHeight="42dvh";
  var name=it.name||it.label||"",cd=codeOfN(name),pc=pcodeOf(name);
  var rows=rowsForN(name);
  var nm=(rows&&rows[0]&&rows[0][1])||"";
  var head=document.createElement("div");head.className="p1c-h";
  var b=document.createElement("bdi");b.dir="ltr";b.className="p1c-code";b.textContent=cd;head.appendChild(b);
  if(nm){var n=document.createElement("span");n.className="p1c-name";n.textContent=nm;head.appendChild(n)}
  panel.appendChild(head);
  var sub=document.createElement("div");sub.className="p1c-sub";
  sub.textContent=(it.sec||"")+" / "+(it.cat||"");
  var st=it.monthHold?.length?null:stockOf(name);
  if(st!=null){var chip=document.createElement("i");chip.className="p1c-stock "+(st>0?"ok":"no");chip.textContent=st>0?("متوفر ("+st+")"):"غير متوفر";sub.appendChild(chip);
  var ql2=qtyLines(name);if(ql2&&ql2.order.length>1){var qd=document.createElement("div");qd.style.cssText="width:100%;font-size:12px;font-weight:700;color:#6b6657;margin-top:2px";qd.textContent="حسب المقاس: "+ql2.parts.join(" · ");sub.appendChild(qd)}}
  panel.appendChild(sub);
  var pl=(window.prLines?window.prLines(name,6):[])||[];
  if(pl.length){var ul=document.createElement("div");ul.className="p1c-specs";
    pl.slice(0,6).forEach(function(r){var d=document.createElement("div");var a=document.createElement("bdi");a.dir="auto";a.textContent=r.d||"";d.appendChild(a);if(r.d)d.appendChild(document.createTextNode(" : "));var bb=document.createElement("bdi");bb.dir="rtl";bb.textContent=r.t;d.appendChild(bb);ul.appendChild(d)});
    panel.appendChild(ul)}
  var row=document.createElement("div");row.className="p1c-btns";
  function mk(t,fn,cls){var x=document.createElement("button");x.type="button";x.className="p1b "+(cls||"");x.innerHTML=t;x.onclick=function(e){e.stopPropagation();fn(x)};row.appendChild(x);return x}
  mk(ICO.copy+" نسخ الكود",function(){
    var done=function(){toast("تم نسخ الكود: "+cd)};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(cd).then(done,function(){toast(cd)})}else{var ta=document.createElement("textarea");ta.value=cd;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(e){toast(cd)}ta.remove()}
  });
  var favB=mk(isFav(favKey(it))?ICO.star+" في المفضلة":ICO.starO+" مفضلة",function(x){var on=favToggle(it);x.innerHTML=on?ICO.star+" في المفضلة":ICO.starO+" مفضلة";x.classList.toggle("on",on)});
  favB.classList.toggle("on",isFav(favKey(it)));
  mk(ICO.image+" مشاركة بالسعر",function(x){waCard(it,true,x)});
  mk(ICO.image+" مشاركة من غير سعر",function(x){waCard(it,false,x)});
  mk(ICO.wa+" بيانات واتساب",function(){waShareText(waCaption({cd:cd,nm:nm,it:it,st:st}))});
  mk(ICO.link+" نسخ رابط الصنف",function(){
    var u="https://alsourayi.github.io/photos/?q="+encodeURIComponent(cd);
    var done=function(){toast("تم نسخ رابط الصنف")};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(done,function(){toast(u)})}else{var ta=document.createElement("textarea");ta.value=u;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");done()}catch(e){toast(u)}ta.remove()}
  });
  if(quoteAdd){quoteAdd.hidden=false;quoteAdd.onclick=function(e){
    e.stopPropagation();
    if(window.__qOpen)window.__qOpen([{id:it.id,name:it.name,cat:it.cat,label:it.label||cd}]);
    else toast("افتح عرض السعر من الشريط السفلي");
  }}
  panel.appendChild(row);
  panel.style.display="block";
  sizeViewer();
}
window.__p1Card=fillPanel;
/* ---------- عرض شبكي خاص (مفضلة / أقسام) ---------- */
function mkTile(o,listRef){
  var T=AG("T")||{};
  var it={src:T[o.i]||thumb(o.i,300),big:thumb(o.i,1200),cap:codeOfN(o.n)+" - "+o.c,id:o.i,label:codeOfN(o.n),name:o.n,cat:o.c,sec:o.s};
  var c=document.createElement("div");c.className="gi";
  var im=document.createElement("img");im.alt=it.label;im.loading="lazy";
  im.onerror=function(){if(!im.dataset.r){im.dataset.r=1;im.src=thumb(o.i,300)}else im.style.visibility="hidden"};
  im.src=it.src;c.appendChild(im);
  var sp=document.createElement("span");var d=AG("dispL");sp.textContent=(d?d(it.label):it.label);c.appendChild(sp);
  c._it=it;
  c.onclick=function(){
    var L=AG("LIST");if(L){L.length=0;listRef.forEach(function(x){L.push(x)})}
    var idx=listRef.indexOf(it);try{window.__p1v=idx;eval("IDX=window.__p1v")}catch(e){}
    var oo=AG("openOv")||window.openOv;oo(it);
  };
  return c;
}
function gridView(title,items,extra){
  var L=$("gList");
  if(!L.dataset.p1view){try{history.pushState({g:1,p1:"v"},"")}catch(e){}}
  L.innerHTML="";L.dataset.p1view="1";
  var bb=$("backBar");bb.hidden=false;$("backTitle").textContent=title+" ("+items.length+")";
  if(extra)L.appendChild(extra);
  var g=document.createElement("div");g.className="grid";
  var its=items.map(function(o){return {src:(AG("T")||{})[o.i]||thumb(o.i,300),big:thumb(o.i,1200),cap:codeOfN(o.n)+" - "+o.c,id:o.i,label:codeOfN(o.n),name:o.n,cat:o.c,sec:o.s}});
  items.forEach(function(o,i){g.appendChild(mkTile(o,its))});
  L.appendChild(g);
  if(!items.length){var d=document.createElement("div");d.className="card hint";d.style.cssText="text-align:center;padding:26px 12px";d.textContent="لا توجد أصناف هنا بعد.";L.appendChild(d)}
  window.scrollTo(0,0);
  var q=AG("__p1Quick");if(q)q();
}
/* ---------- صفحة المفضلة ---------- */
function favView(fq){
  var L=$("gList");
  if(!L.dataset.p1view){try{history.pushState({g:1,p1:"v"},"")}catch(e){}}
  L.innerHTML="";L.dataset.p1view="1";
  var bb=$("backBar");bb.hidden=false;$("backTitle").innerHTML=ICO.star+" المفضلة ("+F.length+")";
  var tools=document.createElement("div");tools.className="p1ft";
  if(F.length){
    var sh=document.createElement("button");sh.type="button";sh.className="p1chip";sh.innerHTML=ICO.wa+" مشاركة واتساب ("+F.length+")";
    sh.onclick=function(){
      var lines=["🛋 السريع الدولية للأثاث — أصناف مختارة ("+F.length+")",""];
      F.forEach(function(f,i){
        var pr=window.prLine?window.prLine(f.cd||""):"";
        var l=(i+1)+") "+f.cd+(f.nm?" — "+f.nm:"")+(pr?" — "+pr:"");
        l+="\nhttps://alsourayi.github.io/photos/?q="+encodeURIComponent(f.cd);
        lines.push(l)});
      waShareText(lines.join("\n"));
    };
    tools.appendChild(sh);
  }
  var si=document.createElement("input");si.className="p1fs";si.placeholder="ابحث داخل المفضلة";si.value=fq||"";
  si.oninput=function(){favView(si.value)};
  tools.appendChild(si);L.appendChild(tools);
  if(!F.length){var d=document.createElement("div");d.className="card hint";d.style.cssText="text-align:center;padding:26px 12px";d.textContent="لا توجد أصناف مفضلة بعد. افتح أي صنف واضغط زر المفضلة.";L.appendChild(d);return}
  var q=(fq||"").trim();
  var list=F.map(function(f,i){return {f:f,i:i}}).filter(function(x){
    if(!q)return true;var t=(x.f.cd+" "+x.f.nm+" "+x.f.cat).toLowerCase();return t.indexOf(q.toLowerCase())>-1});
  list.forEach(function(x){
    var f=x.f;
    var c=document.createElement("div");c.className="p1fv";
    var img=document.createElement("img");img.loading="lazy";
    if(f.id){img.src=(AG("T")||{})[f.id]||thumb(f.id,300);img.onerror=function(){if(!img.dataset.r){img.dataset.r=1;img.src=thumb(f.id,300)}else img.style.visibility="hidden"}}
    else{img.style.visibility="hidden";c.classList.add("noph")}
    c.appendChild(img);
    var tx=document.createElement("div");tx.className="p1fv-t";
    var b=document.createElement("bdi");b.dir="ltr";b.className="p1fv-c";b.textContent=f.cd;tx.appendChild(b);
    if(f.nm){var n=document.createElement("div");n.className="p1fv-n";n.textContent=f.nm;tx.appendChild(n)}
    var ct=document.createElement("div");ct.className="p1fv-cat";ct.textContent=(f.sec||"")+" / "+(f.cat||"");tx.appendChild(ct);
    c.appendChild(tx);
    var acts=document.createElement("div");acts.className="p1fv-a";
    function ab(t,fn){var b2=document.createElement("button");b2.type="button";b2.innerHTML=t;b2.onclick=function(e){e.stopPropagation();fn()};acts.appendChild(b2)}
    ab("▲",function(){if(x.i>0){var t=F[x.i-1];F[x.i-1]=F[x.i];F[x.i]=t;lsSet("p1_favs",F);favView(si.value)}});
    ab("▼",function(){if(x.i<F.length-1){var t=F[x.i+1];F[x.i+1]=F[x.i];F[x.i]=t;lsSet("p1_favs",F);favView(si.value)}});
    ab(ICO.trash,function(){F=F.filter(function(y){return y.k!==f.k});lsSet("p1_favs",F);favView(si.value);toast("أُزيل من المفضلة")});
    c.appendChild(acts);
    c.onclick=function(){
      if(f.id){var items=gItems(),o=null;for(var i=0;i<items.length;i++){if(items[i].i===f.id){o=items[i];break}}
        if(o){var it={src:(AG("T")||{})[o.i]||thumb(o.i,300),big:thumb(o.i,1200),cap:f.cd+" - "+o.c,id:o.i,label:codeOfN(o.n),name:o.n,cat:o.c,sec:o.s};
          var LL=AG("LIST");if(LL){LL.length=0;LL.push(it)}
          (AG("openOv")||window.openOv)(it);return}}
      toast(f.cd+(f.nm?" - "+f.nm:""));
    };
    L.appendChild(c);
  });
  window.scrollTo(0,0);
  var q2=AG("__p1Quick");if(q2)q2();
}
window.__p1FavView=favView;
/* ---------- أقسام الصفحة الرئيسية ---------- */
function uniqPK(arr){var seen={},out=[];arr.forEach(function(o){var k=o.s+"|"+o.c+"|"+codeOfN(o.n);if(seen[k])return;seen[k]=1;out.push(o)});return out}
function secRow(icon,title,count,fn){
  var d=document.createElement("div");d.className="rakd p1sec";
  d.innerHTML="<b></b><i></i>";d.firstChild.innerHTML=icon+" "+title;d.lastChild.textContent=count+" صنف";
  d.onclick=fn;return d;
}
function renderSecs(){
  var old=document.getElementById("p1secs");if(old)old.remove();
  var gq=AG("gQ")||"",gc=AG("gCat")||"",L=$("gList");
  if(gq||gc||!L||L.dataset.p1view)return;
  var g=AG("G")||{},items=(g.items||[]).filter(function(o){return !(AG("HID")||{has:function(){return false}}).has(o.i)});
  var secs=[];
  var _isD=function(t){return /^20\d\d-\d\d-\d\d$/.test(String(t||""))},_dated=items.filter(function(x){return _isD(x.t)}),_maxT=_dated.reduce(function(m,x){return x.t>m?x.t:m},"2000-01-01"),_p=_maxT.split("-"),_cut=new Date(+_p[0],+_p[1]-1,+_p[2]);_cut.setDate(_cut.getDate()-6);
  var _cutS=_cut.getFullYear()+"-"+String(_cut.getMonth()+1).padStart(2,"0")+"-"+String(_cut.getDate()).padStart(2,"0");
  var newest=uniqPK(_dated.filter(function(x){return x.t>=_cutS}).sort(function(a,b){return String(b.t).localeCompare(String(a.t))})).slice(0,40);
  if(newest.length)secs.push(secRow(ICO.spark,"أحدث الأصناف",newest.length,function(){gridView("أحدث الأصناف",newest)}));
  var OFF=(g.offers||[]).map(function(x){return String(x).trim()});
  if(OFF.length){var off=items.filter(function(o){var c=codeOfN(o.n);return OFF.some(function(x){return c===x||c.indexOf(x+"-")===0})});
    if(off.length)secs.push(secRow(ICO.tag,"العروض المميزة",off.length,function(){gridView("العروض المميزة",off)}))}
  if(!secs.length)return;
  var wrap=document.createElement("div");wrap.id="p1secs";
  secs.forEach(function(s){wrap.appendChild(s)});
  L.insertBefore(wrap,L.firstChild);
}
window.__p1Secs=renderSecs;
/* ---------- ربط التشغيل ---------- */
function css2(){
  if(document.getElementById("p1css2"))return;
  var s=document.createElement("style");s.id="p1css2";
  s.textContent=[
  "#ov{box-sizing:border-box;padding-bottom:84px}",
  "#ov > .row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:7px 10px calc(7px + env(safe-area-inset-bottom))}",
  "#ov > .row>#ovQuoteAdd{flex:0 0 100%;width:100%;min-height:44px;padding:8px 10px;border-radius:12px;background:#0b4a8f;color:#fff;font-size:16px;font-weight:800}",
  "#ov > .row>#ovQuoteAdd[hidden]{display:none}",
  "#ov > .row>button:not(#ovQuoteAdd){flex:1 1 auto;min-height:42px;width:auto;padding:7px 9px;font-size:13px;line-height:1.3}",
  "#ovImg{min-height:0;flex-shrink:1;object-fit:contain}",
  "#p1card{min-height:0;flex-shrink:1;overscroll-behavior:contain;background:#fff;border-radius:14px;padding:10px 12px;margin-top:6px;max-height:32dvh;overflow-y:auto;text-align:start;-webkit-overflow-scrolling:touch}",
  ".p1c-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
  ".p1c-code{font-weight:800;color:#1d3fc4;font-size:16px;unicode-bidi:isolate}",
  ".p1c-name{font-weight:700;color:#1f4e3d;font-size:15px}",
  ".p1c-sub{color:#666;font-size:13px;margin-top:2px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}",
  ".p1c-stock{font-style:normal;border-radius:999px;padding:1px 10px;font-size:12px;font-weight:700}",
  ".p1c-stock.ok{background:#e6f4ea;color:#137333}",
  ".p1c-stock.no{background:#fce8e6;color:#b3261e}",
  ".p1c-specs{margin-top:6px;font-size:13.5px;line-height:1.9;color:#222;border-top:1px dashed #e0dccc;padding-top:6px}",
  ".p1c-btns{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}",
  ".p1b{width:auto!important;flex:1;min-width:105px;background:#f1efe6!important;color:#1f4e3d!important;border:1px solid #d8d2bd!important;border-radius:10px!important;padding:8px 6px!important;font-size:13px!important;margin:0!important}",
  ".p1b.on{background:#1f4e3d!important;color:#fff!important}",
  ".p1b svg,.p1chip svg{width:15px;height:15px;vertical-align:-2px}",
  ".p1qc svg{width:14px;height:14px;vertical-align:-2px}",
  "#backTitle svg{width:18px;height:18px;vertical-align:-3px}",
  ".p1sec b svg{width:18px;height:18px;vertical-align:-3px}",
  ".p1b.q{background:#0b4a8f!important;color:#fff!important;border-color:#0b4a8f!important}",
  "#ov{padding-bottom:calc(84px + env(safe-area-inset-bottom))!important}",
  ".p1sec{background:#fff;border:1.5px solid #e0d9c4;color:#1f4e3d}",
  ".p1ft{padding:4px 0 8px}",
  ".p1fs{width:100%;border-radius:12px;background:#f6f3ec;border:1px solid #ddd5bf;padding:10px 12px;font-size:14px}",
  ".p1fv{display:flex;gap:10px;align-items:center;background:#fff;border-radius:14px;padding:8px;margin-bottom:8px;box-shadow:0 1px 4px #0002}",
  ".p1fv img{width:64px;height:64px;object-fit:cover;border-radius:10px;background:#ece9df;flex:none}",
  ".p1fv-t{flex:1;min-width:0}",
  ".p1fv-c{font-weight:800;color:#1d3fc4;unicode-bidi:isolate}",
  ".p1fv-n{font-size:13px;color:#222;font-weight:600}",
  ".p1fv-cat{font-size:12px;color:#777}",
  ".p1fv-a{display:flex;flex-direction:column;gap:4px}",
  ".p1fv-a button{width:34px!important;height:28px;padding:0!important;margin:0!important;border-radius:8px!important;background:#f1efe6!important;font-size:13px!important}"
  ].join("\n");
  document.head.appendChild(s);
}
css2();
var iv2=setInterval(function(){
  var cap=$("ovCap");
  if(!cap)return;
  clearInterval(iv2);
  buildPanel();
  var oo=AG("openOv")||window.openOv;
  if(oo&&!oo.__p1c){var w=function(it){var r=oo.apply(this,arguments);try{fillPanel(it)}catch(e){}return r};w.__p1c=1;w.__p1=oo.__p1;window.openOv=w}   var osb=$("ovShare");if(osb&&!osb.__p1ask){osb.__p1ask=1;osb.onclick=function(){var it=AG("curIt");if(it)waAsk(it)}}
  var rg=AG("renderGallery")||window.renderGallery;
  if(rg&&!rg.__p1s){var w2=function(){var r=rg.apply(this,arguments);if(r&&r.then)return r.then(function(x){try{renderSecs()}catch(e){}return x});try{renderSecs()}catch(e){};return r};w2.__p1s=1;w2.__p1=rg.__p1;window.renderGallery=w2}
  /* زر المفضلة ضمن الصفوف السريعة */
  var t=setInterval(function(){
    var qk=document.querySelector(".p1quick");
    if(!qk)return;
    if(false&&!document.getElementById("p1favChip")){
      var h=document.createElement("div");h.className="p1qh";h.textContent="المفضلة";
      var w3=document.createElement("div");w3.className="p1chips";
      var b=document.createElement("button");b.type="button";b.id="p1favChip";b.className="p1chip";b.innerHTML=ICO.star+" الأصناف المفضلة ("+F.length+")";
      b.onclick=function(){favView("")};
      w3.appendChild(b);qk.insertBefore(w3,qk.firstChild);qk.insertBefore(h,qk.firstChild);
    }
  },800);
  setTimeout(function(){clearInterval(t)},20000);
  /* رابط مباشر ?q= */
  try{
    var q0=new URLSearchParams(location.search).get("q");
    if(q0){var gi2=setInterval(function(){
      if((AG("G")||{}).items&&(AG("G").items.length)){clearInterval(gi2);
        document.getElementById("tabGal").click();
        setTimeout(function(){var inp=$("gq");inp.value=q0;inp.dispatchEvent(new Event("input",{bubbles:true}))},600);
      }},500);setTimeout(function(){clearInterval(gi2)},20000)}
  }catch(e){}
},300);
})();

/* ---------- زر رجوع عائم واضح في كل التطبيق ---------- */
(function(){
var fb=document.createElement("button");
fb.id="p1back";fb.type="button";fb.setAttribute("aria-label","رجوع");fb.title="رجوع";
fb.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:block"><path d="M4 12h15M12 5l7 7-7 7"/></svg><span style="font-size:13px;font-weight:700;margin-inline-start:5px">رجوع</span>';
fb.style.cssText="position:fixed;bottom:calc(92px + env(safe-area-inset-bottom));inset-inline-start:12px;z-index:14;height:48px;width:auto;min-width:0;max-width:150px;padding:0 16px;border-radius:24px;border:0;background:#1f4e3d;color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.4);display:none;align-items:center;justify-content:center;cursor:pointer;font-family:inherit";
document.body.appendChild(fb);
fb.onclick=function(){
  var bb=document.getElementById("backBar");
  if(bb&&!bb.hidden){if(window.goBack)window.goBack();else history.back();return}
  var tg=document.getElementById("tabGal");
  if(tg&&!tg.classList.contains("on")){tg.click();return}
};
function upd(){
  var bb=document.getElementById("backBar");
  var inSub=bb&&!bb.hidden;
  var tg=document.getElementById("tabGal");
  var notHome=tg&&!tg.classList.contains("on");
  var ov=document.getElementById("ov");
  var ovOpen=ov&&getComputedStyle(ov).display!=="none";
  fb.style.display=((inSub||notHome)&&!ovOpen)?"flex":"none";
}
setInterval(upd,350);
})();
