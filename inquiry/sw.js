var V='inq-v4';
var SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
var OFFLINE='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>استفسارات العملاء</title><style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:sans-serif;background:#fff;color:#1f3864;text-align:center;padding:24px}h2{margin:0 0 10px;font-size:20px}p{color:#555;margin:0 0 22px}button{background:#1f3864;color:#fff;border:0;border-radius:999px;padding:13px 40px;font-size:17px;font-family:inherit}</style></head><body><h2>تعذّر تحميل الصفحة</h2><p>تحقق من اتصال الإنترنت ثم أعد المحاولة</p><button onclick="location.reload()">إعادة المحاولة</button></body></html>';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(u).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil((async function(){var ks=await caches.keys();await Promise.all(ks.filter(function(k){return k.indexOf('inq-')===0&&k!==V}).map(function(k){return caches.delete(k)}));await self.clients.claim()})())});
function fto(req,ms){return new Promise(function(res,rej){var ctrl=new AbortController();var t=setTimeout(function(){try{ctrl.abort()}catch(_){}rej(new Error('timeout'))},ms);fetch(req,{signal:ctrl.signal}).then(function(r){clearTimeout(t);res(r)},function(e){clearTimeout(t);rej(e)})})}
function offlineResp(){return new Response(OFFLINE,{status:200,headers:{'Content-Type':'text/html;charset=utf-8'}})}
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;var u;try{u=new URL(r.url)}catch(_){return}
  if(u.origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(m){
    if(m)return m;
    return fto(r,10000).then(function(resp){
      if(resp&&resp.ok){var cp=resp.clone();caches.open(V).then(function(c){c.put(r,cp)}).catch(function(){})}
      return resp;
    },function(){
      if(r.mode==='navigate')return caches.match('./').then(function(m2){return m2||offlineResp()},function(){return offlineResp()});
      return Response.error();
    });
  },function(){return fto(r,10000).then(function(resp){return resp},function(){return r.mode==='navigate'?offlineResp():Response.error()})}));
});
