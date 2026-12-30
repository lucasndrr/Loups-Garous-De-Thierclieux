const C='meneur-f0989ee2',F=['./','manifest.json','icone-180.png','icone-512.png','favicon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const nav=e.request.mode==='navigate';
  e.respondWith(caches.match(nav?'./':e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request)))});
