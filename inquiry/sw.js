var V='inq-v3';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png']).catch(function(){})}))});
self.addEventListener('activate',function(e){e.waitUntil((async function(){var ks=await caches.keys();await Promise.all(ks.filter(function(k){return k.indexOf('inq-')===0&&k!==V}).map(function(k){return caches.delete(k)}));await self.clients.claim()})())});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
  if(u.origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(function(m){
    if(m)return m;
    return fetch(r).then(function(resp){
      if(resp&&resp.ok){var cp=resp.clone();caches.open(V).then(function(c){c.put(r,cp)})}
      return resp;
    }).catch(function(){return caches.match('./')});
  }));
});
