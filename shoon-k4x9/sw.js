const V='shoon-v2';
const CORE=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png'];
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(CORE);for(const u of CDN){try{await c.add(new Request(u,{mode:'no-cors'}))}catch(x){}}self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const ok=u.origin===location.origin||/cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(u.host);
  if(!ok)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(V).then(c=>c.put('./',cp));return x}).catch(()=>caches.match('./')||caches.match(r)));
    return;
  }
  e.respondWith(caches.match(r).then(m=>{
    const net=fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x}).catch(()=>m);
    return m||net;
  }));
});
