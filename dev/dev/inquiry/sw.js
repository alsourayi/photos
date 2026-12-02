var V='sw-v25-killswitch';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){
e.waitUntil((async function(){
try{var ks=await caches.keys();await Promise.all(ks.map(function(k){return caches.delete(k)}))}catch(_){}
try{await self.clients.claim()}catch(_){}
try{var cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});cs.forEach(function(c){try{var p=c.navigate(c.url);if(p&&p.catch)p.catch(function(){})}catch(_){}})}catch(_){}
try{await self.registration.unregister()}catch(_){}
})())});
