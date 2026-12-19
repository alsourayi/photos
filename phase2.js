/* Phase 2 - فلترة الفئة/المتوفر + مشاركة واتساب بضغطة واحدة من غير سعر
   + تنبيه الأصناف الجديدة منذ آخر زيارة.
   يُحمَّل بعد phase1.js. لا يغيّر أي وظيفة قائمة: يضيف شريط فلترة تحت
   شريط البحث، ويجعل زر «مشاركة من غير سعر» في العارض يرسل بطاقة
   الصورة وحدها دون نص مرافق (الكود والاسم مطبوعان على البطاقة أصلًا)،
   ويعرض شريط «وصل X صنف جديد» إن ظهرت أكواد لم يرها هذا الجهاز. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  function AG(n) { try { return eval("typeof " + n + "!=='undefined'?" + n + ":undefined"); } catch (e) { return undefined; } }

  /* ---------- أدوات ---------- */
  function codeOfN(n) { var f = AG("codeOf"); return f ? f(n) : String(n || "").replace(/\.[^.]+$/, ""); }
  function rowsForN(n) { var f = AG("rowsFor"); try { return f ? f(n) : null; } catch (e) { return null; } }
  function stockOf(name) {
    var rows = rowsForN(name);
    if (!rows || !rows.length) return null;
    var q = 0; rows.forEach(function (r) { q += (+r[2] || 0); });
    return q;
  }
  function toast(m) {
    var t = AG("toast"); if (t) { t(m); return; }
    var d = $("toast"); if (d) { d.textContent = m; d.className = "show"; setTimeout(function () { d.className = ""; }, 1800); }
  }
  /* ---------- 1) مشاركة البطاقة المصممة وحدها، من غير أي نص ---------- */
  // كل مشاركة تخرج كبطاقة __card (الكود والاسم مطبوعان عليها) دون نص
  // مرافق. لا نرسل الصورة الخام أبدًا: إن غابت دالة البطاقات نتوقف.
  function shareCard(it, btn, wp) {
    if (!it) return;
    var cd = codeOfN(it.name || it.label || "") || "item";
    var old = btn ? btn.innerHTML : "";
    if (btn) { btn.disabled = true; btn.textContent = "جاري التجهيز..."; }
    var fin = function () { if (btn) { btn.disabled = false; btn.innerHTML = old; } };
    var url = it.id && typeof window.gUrl === "function" ? window.gUrl(it.id, "s2048") : (it.big || "");
    if (!url || !window.__card) { toast("تعذر تجهيز البطاقة، تأكد من الإنترنت وحاول تاني"); fin(); return; }
    fetch(url).then(function (r) { if (!r.ok) throw 1; return r.blob(); }).then(function (b) {
      if (!b.type || b.type.indexOf("image/") !== 0) throw 1;
      return window.__card(b, it, !!wp);
    }).then(function (b) {
      var f = new File([b], cd + ".jpg", { type: b.type || "image/jpeg" });
      if (navigator.canShare && navigator.canShare({ files: [f] })) {
        return navigator.share({ files: [f] });
      }
      // بديل عند غياب المشاركة المباشرة: تنزيل البطاقة نفسها
      var u = URL.createObjectURL(b), a = document.createElement("a");
      a.href = u; a.download = f.name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
      toast("تم تنزيل البطاقة");
    }).then(fin, function (e) {
      fin();
      if (!e || e.name !== "AbortError") toast("تعذر تجهيز البطاقة، تأكد من الإنترنت وحاول تاني");
    });
  }
  function hookShare() {
    var b = $("ovShare");
    if (!b) return;
    // phase1 يربط ovShare بحوار «صورة فقط / الصورة مع البيانات» (صورة خام
    // + نص) إن لم يجد __p1ask، وفترته قد تعمل بعدنا فتطغى علينا. نعلّم
    // الزر ونعيد الربط عند كل render حتى لا يعود الحوار أبدًا.
    b.__p1ask = 1;
    b.__p2 = 1;
    b.onclick = function () { var it = AG("curIt"); if (it) shareCard(it, b, false); };
  }

  /* ---------- 2) فلترة بالفئة / المتوفر ---------- */
  var fStock = false, bar = null, sel = null, chip = null, info = null, catsKey = "";
  function visibleItems() {
    var g = AG("G"), hidden = AG("HID");
    return ((g && g.items) || []).filter(function (o) { return o && o.s && o.c && !(hidden && hidden.has(o.i)); });
  }
  function selectedCategory() {
    var c = AG("gCat"), s = AG("gCatS");
    return c && s && s.indexOf("__") !== 0 ? s + "|" + c : "";
  }
  function noCategoryStock(cat, sec) {
    if (!cat || !sec || !AG("PRN") || sec.indexOf("__") === 0) return false;
    var found = false, tracked = visibleItems().some(function (o) {
      if (o.s !== sec || o.c !== cat) return false;
      found = true;
      return stockOf(o.n) !== null;
    });
    return found && !tracked;
  }
  window.__p2AvailableOnly = function (cat, sec) { return fStock && !noCategoryStock(cat, sec); };
  function syncBar() {
    if (!sel || !chip) return;
    var keys = Array.from(new Set(visibleItems().map(function (o) { return o.s + "|" + o.c; }))).sort(function (a,b) { return a.localeCompare(b,"ar"); });
    var sig = JSON.stringify(keys);
    if (catsKey !== sig) {
      catsKey = sig;
      sel.replaceChildren(new Option("كل الفئات", ""));
      keys.forEach(function (k) { sel.add(new Option(k.replace("|", " / "),k)); });
    }
    var key = selectedCategory(); sel.value = keys.indexOf(key) >= 0 ? key : "";
    var unavailable = noCategoryStock(AG("gCat"),AG("gCatS"));
    var active = fStock && !unavailable;
    chip.disabled = unavailable;
    chip.style.opacity = unavailable ? ".52" : "1";
    chip.setAttribute("aria-pressed",String(active));
    chip.style.background = active ? "#205442" : "#fff";
    chip.style.color = active ? "#fff" : "#205442";
    info.hidden = !unavailable;
  }
  function openCategory(value) {
    var split = value.indexOf("|"), section = split < 0 ? "" : value.slice(0,split), cat = split < 0 ? "" : value.slice(split+1);
    if (section && section !== "بلاطات موكيت" && gSec && gSec !== section) {
      gSec = "";
      ["gAll","gHome","gOff"].forEach(function (id) { $(id).className = id === "gAll" ? "" : "sec"; });
    }
    gCat = cat; gCatS = section;
    history.pushState(cat ? {g:1,c:cat,s:section} : {g:1}, "");
    window.renderGallery(); window.scrollTo(0,0);
  }
  function buildBar() {
    if (bar) { syncBar(); return; }
    var sbar = document.querySelector(".sbar");
    if (!sbar) return;
    bar = document.createElement("div");
    bar.id = "p2bar";
    bar.style.cssText = "display:flex;gap:8px;align-items:stretch;margin:8px 0 2px;direction:rtl;width:100%;max-width:100%;box-sizing:border-box";
    sel = document.createElement("select");
    sel.id = "p2cat"; sel.setAttribute("aria-label", "فلترة بالفئة");
    sel.style.cssText = "flex:1 1 auto;width:auto;min-width:0;max-width:none;box-sizing:border-box;padding:10px;border:1px solid #d8d2bd;border-radius:10px;background:#fff;font:inherit;font-size:14px";
    sel.onchange = function () { openCategory(sel.value); };
    chip = document.createElement("button");
    chip.type = "button"; chip.id = "p2stock"; chip.textContent = "المتوفر فقط";
    chip.style.cssText = "flex:0 0 auto;width:auto;min-width:0;box-sizing:border-box;white-space:nowrap;margin:0;padding:10px 14px;border:1px solid #205442;border-radius:999px;background:#fff;color:#205442;font:inherit;font-size:14px;font-weight:700;cursor:pointer";
    chip.onclick = function () { fStock = !fStock; window.renderGallery(); };
    bar.appendChild(sel); bar.appendChild(chip);
    sbar.insertAdjacentElement("afterend", bar);
    info = document.createElement("p");info.id = "p2stockinfo";
    info.textContent = "المخزون غير مسجل لهذه الفئة؛ الصور معروضة دون تأكيد التوفر.";
    info.style.cssText = "font-size:12px;margin:6px 0;color:#4b6057;line-height:1.5";
    bar.insertAdjacentElement("afterend", info);
    syncBar();
  }
  function hookRender() {
    var rg = window.renderGallery;
    if (!rg || rg.__p2) return;
    var w = function () {
      var r = rg.apply(this, arguments);
      try { buildBar(); hookShare(); } catch (e) {}
      return r;
    };
    w.__p2 = 1;
    window.renderGallery = w;
  }

  /* ---------- 3) تنبيه الأصناف الجديدة ---------- */
  var SEEN_KEY = "p2seenCodes", newChecked = false;
  function codesFrom(items) {
    var seen = {}, out = [];
    (items || []).forEach(function (o) {
      if (!o || !o.n) return;
      var cd = codeOfN(o.n);
      if (cd && !seen[cd]) { seen[cd] = 1; out.push(cd); }
    });
    return out;
  }
  // منطق المقارنة: أول زيارة = أساس بلا تنبيه؛ بعدها الجديد = غير المحفوظ
  function newCodes(seenList, curList) {
    if (!seenList) return null;
    var seen = {};
    seenList.forEach(function (c) { seen[c] = 1; });
    return curList.filter(function (c) { return !seen[c]; });
  }
  function saveSeen(codes) {
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(codes)); } catch (e) {}
  }
  function openNewest() {
    // صف القسم نفسه (.p1sec) هو صاحب onclick في phase1، وعنوانه داخل
    // <b> يحتوي أيقونة SVG، فالبحث عن عنصر ورقي بالنص لا يجده أبدًا.
    var rows = document.querySelectorAll("#gList .p1sec");
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].textContent.indexOf("أحدث الأصناف") > -1) { rows[i].click(); return true; }
    }
    return false;
  }
  function showNewBanner(count, codes) {
    if ($("p2new") || !bar) return;
    var b = document.createElement("button");
    b.type = "button"; b.id = "p2new";
    b.textContent = "✨ وصل " + count + (count === 1 ? " صنف جديد" : " أصناف جديدة") + " منذ آخر زيارة — اضغط للعرض";
    b.style.cssText = "display:block;width:100%;max-width:100%;box-sizing:border-box;margin:8px 0 2px;padding:11px 14px;border:1px solid #205442;border-radius:12px;background:#205442;color:#fff;font:inherit;font-size:14px;font-weight:700;cursor:pointer;text-align:center";
    b.onclick = function () {
      // لا نصفّر التنبيه إلا بعد نجاح الفتح، حتى لا يضيع إن فشل
      if (openNewest()) { saveSeen(codes); b.remove(); }
    };
    bar.insertAdjacentElement("afterend", b);
  }
  function checkNew(items) {
    if (newChecked) return;
    var codes = codesFrom(items);
    if (!codes.length) return;
    newChecked = true;
    var seenList = null;
    try { seenList = JSON.parse(localStorage.getItem(SEEN_KEY) || "null"); } catch (e) {}
    var fresh = newCodes(seenList, codes);
    if (fresh === null) { saveSeen(codes); return; } // أول زيارة: أساس فقط
    if (fresh.length) showNewBanner(fresh.length, codes);
    else saveSeen(codes);
  }
  function pollNew() {
    var tries2 = 0;
    var iv2 = setInterval(function () {
      tries2++;
      var g = AG("G");
      if (g && g.items && g.items.length) { checkNew(g.items); clearInterval(iv2); }
      else if (tries2 === 20 && window.fetch) {
        fetch("gallery.json?v=" + Date.now()).then(function (r) { return r.json(); })
          .then(function (d) { checkNew(d && d.items); }).catch(function () {});
      } else if (tries2 > 120) clearInterval(iv2);
    }, 500);
  }

  /* ---------- 4) المقاسات المتوفرة على البطاقة ---------- */
  // البطاقة تُرسم في index.html (__card): بطاقة «بالسعر» تعرض سطرًا لكل
  // مقاس بسعره (prLines)، لكن بطاقة «من غير سعر» لا تعرض المقاسات أصلًا.
  // نغلّف __card هنا دون لمس index: بعد رسم البطاقة نضيف شريطًا أسفلها
  // بالمقاسات المتوفرة من صفوف الصنف (rowsFor)، إلا إن كانت معروضة أصلًا.
  function sizeOf(desc) {
    var d = String(desc || ""), m;
    if ((m = d.match(/(\d+)\s*باب/))) return m[1] + " أبواب";
    if ((m = d.match(/(\d{2,3})\s*[*xX×]\s*\d{2,3}/))) return m[0].replace(/\s+/g, "");
    if ((m = d.match(/(\d+)\s*كرسي/))) return m[1] + " كراسي";
    if ((m = d.match(/(\d{2,3})\s*(?:سم|cm)/i))) return m[1] + " سم";
    if ((m = d.match(/(?<!\d)(100|120|140|160|180|200|220|240)(?!\d)/))) return m[1] + " سم";
    return "";
  }
  // [{s:"150 سم", p:145}, ...] مرتبة تصاعديًا، بلا تكرار؛ p=null إن اختلف
  function sizesFromRows(rows) {
    var map = {}, order = [];
    (rows || []).forEach(function (r) {
      var s = sizeOf(r && r[1]);
      if (!s) return;
      if (!(s in map)) { map[s] = (r[3] > 0 ? r[3] : null); order.push(s); }
      else if (map[s] !== r[3]) map[s] = null;
    });
    order.sort(function (a, b) { return (parseInt(a, 10) || 0) - (parseInt(b, 10) || 0); });
    return order.map(function (s) { return { s: s, p: map[s] }; });
  }
  function sizesLine(rows, wp) {
    var sz = sizesFromRows(rows);
    if (!sz.length) return "";
    return "المقاسات المتوفرة: " + sz.map(function (o) {
      return o.s + (wp && o.p ? " (" + o.p + " ريال)" : "");
    }).join(" / ");
  }
  function cardShowsSizes(it) {
    // بطاقة بالسعر تعرض المقاسات أصلًا إن أعطى prLines أكثر من سطر موصوف
    var f = AG("prLines");
    try {
      var lines = f ? f(it.name || it.label || "", 5) : [];
      return lines.length > 1 && lines.every(function (l) { return l.d; });
    } catch (e) { return false; }
  }
  function appendStrip(blob, text) {
    return createImageBitmap(blob).then(function (bm) {
      var W = bm.width, strip = 96;
      var cv = document.createElement("canvas");
      cv.width = W; cv.height = bm.height + strip;
      var x = cv.getContext("2d");
      x.fillStyle = "#F3F2ED"; x.fillRect(0, 0, W, cv.height);
      x.drawImage(bm, 0, 0);
      x.fillStyle = "#d9d7cf"; x.fillRect(54, bm.height + 6, W - 108, 3);
      x.textBaseline = "middle"; x.textAlign = "right";
      try { x.direction = "rtl"; } catch (e) {}
      x.fillStyle = "#14213d";
      var fs = 44, F = '"Noto Sans Arabic","Segoe UI",Tahoma,Arial,sans-serif';
      x.font = "700 " + fs + "px " + F;
      while (x.measureText(text).width > W - 108 && fs > 26) { fs -= 2; x.font = "700 " + fs + "px " + F; }
      x.fillText(text, W - 54, bm.height + strip / 2 + 6);
      return new Promise(function (r) { cv.toBlob(function (b) { r(b || blob); }, "image/jpeg", 0.93); });
    }).catch(function () { return blob; });
  }
  function hookCard() {
    if (!window.__card || window.__card.__p2) return;
    var orig = window.__card;
    var wrapped = function (bl, it, wp) {
      return Promise.resolve(orig(bl, it, wp)).then(function (card) {
        try {
          if (it && it.sec === "بلاطات موكيت") return card;
          if (wp && cardShowsSizes(it)) return card;
          var rows = rowsForN((it && (it.name || it.label)) || "");
          var text = sizesLine(rows, !!wp);
          return text ? appendStrip(card, text) : card;
        } catch (e) { return card; }
      });
    };
    wrapped.__p2 = 1;
    window.__card = wrapped;
  }

  /* ---------- تشغيل ---------- */
  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    if ($("gq") && window.renderGallery) {
      hookRender(); buildBar(); hookShare(); hookCard(); pollNew();
      clearInterval(iv);
    } else if (tries > 60) clearInterval(iv);
  }, 200);

  // للاختبار فقط
  window.__p2 = { stockOf: stockOf, newCodes: newCodes, codesFrom: codesFrom, sizesFromRows: sizesFromRows, sizesLine: sizesLine };
})();
