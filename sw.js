var V='sw-v23';var SH=V+'-shell',IM=V+'-img',TH=V+'-thumbs',MAXIMG=300;
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(SH).then(function(c){return c.addAll(['./','manifest.webmanifest']).catch(function(){})}))});
self.addEventListener('activate',function(e){e.waitUntil((async function(){var ks=await caches.keys();await Promise.all(ks.filter(function(k){return k.indexOf(V)!==0}).map(function(k){return caches.delete(k)}));await self.clients.claim();var cs=await self.clients.matchAll();cs.forEach(function(c){c.postMessage({t:'sw-active',v:V})})})())});
async function trim(name,max){var c=await caches.open(name);var k=await c.keys();if(k.length>max){for(var i=0;i<k.length-max;i++)await c.delete(k[i])}}
function netFirst(req,name,ms){return new Promise(function(res){var done=false;var to=setTimeout(function(){if(done)return;caches.match(req,{ignoreSearch:true}).then(function(m){if(m&&!done){done=true;res(m)}})},ms);fetch(req).then(function(r){clearTimeout(to);if(r&&r.ok){var cp=r.clone();caches.open(name).then(function(c){c.put(req,cp)})}if(!done){done=true;res(r)}}).catch(function(){clearTimeout(to);caches.match(req,{ignoreSearch:true}).then(function(m){if(!done){done=true;res(m||Response.error())}})})})}
function cacheFirst(req,name,max){return caches.open(name).then(function(c){return c.match(req,{ignoreSearch:true}).then(function(m){if(m&&!(req.mode==="cors"&&m.type==="opaque"))return m;return fetch(req).then(function(r){if(r&&(r.ok||r.type==='opaque')){c.put(req,r.clone());if(max)trim(name,max)}return r})})})}
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
if(u.origin===location.origin){
if(/thumbs\d+\.json$/.test(u.pathname)){e.respondWith(cacheFirst(r,TH,0));return}
if(r.mode==='navigate'||/\.(json|webmanifest|html|js)$/.test(u.pathname)||u.pathname.slice(-1)==='/'){e.respondWith(netFirst(r,SH,9000));return}
return}
if(/(^|\.)googleusercontent\.com$/.test(u.hostname)||u.hostname==='drive.google.com'&&u.pathname.indexOf('/thumbnail')===0){e.respondWith(cacheFirst(r,IM,MAXIMG));return}
});
