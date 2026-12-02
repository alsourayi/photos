var V='sw-v24';var SH=V+'-shell',IM=V+'-img',TH=V+'-thumbs',MAXIMG=300;
var SHELL=['./','index.html','manifest.webmanifest'];
var OFFLINE='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>صور السريع</title><style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:sans-serif;background:#fff;color:#1f4e3d;text-align:center;padding:24px}h2{margin:0 0 10px;font-size:20px}p{color:#555;margin:0 0 22px}button{background:#1f4e3d;color:#fff;border:0;border-radius:999px;padding:13px 40px;font-size:17px;font-family:inherit}</style></head><body><h2>تعذّر تحميل التطبيق</h2><p>تحقق من اتصال الإنترنت ثم أعد المحاولة</p><button onclick="location.reload()">إعادة المحاولة</button></body></html>';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(SH).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(u).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil((async function(){var ks=await caches.keys();await Promise.all(ks.filter(function(k){return k.indexOf('sw-')===0&&k.indexOf(V)!==0}).map(function(k){return caches.delete(k)}));await self.clients.claim();var cs=await self.clients.matchAll();cs.forEach(function(c){try{c.postMessage({t:'sw-active',v:V})}catch(_){}})})())});
async function trim(name,max){var c=await caches.open(name);var k=await c.keys();if(k.length>max){for(var i=0;i<k.length-max;i++)await c.delete(k[i])}}
function fto(req,ms){return new Promise(function(res,rej){var ctrl=new AbortController();var t=setTimeout(function(){try{ctrl.abort()}catch(_){}rej(new Error('timeout'))},ms);fetch(req,{signal:ctrl.signal}).then(function(r){clearTimeout(t);res(r)},function(e){clearTimeout(t);rej(e)})})}
function netFirst(req,name,ms){return new Promise(function(res){
  var done=false;
  function fin(r){if(!done){done=true;res(r||Response.error())}}
  var to=setTimeout(function(){caches.match(req,{ignoreSearch:true}).then(fin,function(){fin()})},ms);
  fto(req,ms+4000).then(function(r){
    clearTimeout(to);
    if(r&&r.ok){try{var cp=r.clone();caches.open(name).then(function(c){c.put(req,cp)}).catch(function(){})}catch(_){}}
    fin(r)
  },function(){clearTimeout(to);caches.match(req,{ignoreSearch:true}).then(fin,function(){fin()})});
})}
function cacheFirst(req,name,max){return caches.open(name).then(function(c){return c.match(req,{ignoreSearch:true}).then(function(m){if(m&&!(req.mode==='cors'&&m.type==='opaque'))return m;return fto(req,15000).then(function(r){if(r&&(r.ok||r.type==='opaque')){c.put(req,r.clone()).catch(function(){});if(max)trim(name,max)}return r},function(){return m||Response.error()})})}).catch(function(){return Response.error()})}
function offlineResp(){return new Response(OFFLINE,{status:200,headers:{'Content-Type':'text/html;charset=utf-8'}})}
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u;try{u=new URL(r.url)}catch(_){return}
if(u.origin===location.origin){
if(/thumbs\d+\.json$/.test(u.pathname)){e.respondWith(cacheFirst(r,TH,0));return}
if(r.mode==='navigate'){e.respondWith(netFirst(r,SH,6000).then(function(resp){if(resp&&resp.ok)return resp;return caches.match('./').then(function(m){return m||offlineResp()},function(){return offlineResp()})}));return}
if(/\.(json|webmanifest|html|js)$/.test(u.pathname)||u.pathname.slice(-1)==='/'){e.respondWith(netFirst(r,SH,6000));return}
return}
if(/(^|\.)googleusercontent\.com$/.test(u.hostname)||(u.hostname==='drive.google.com'&&u.pathname.indexOf('/thumbnail')===0)){e.respondWith(cacheFirst(r,IM,MAXIMG));return}
});
