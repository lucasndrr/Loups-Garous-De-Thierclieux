/* La page vient toujours du réseau quand il y en a : une nouvelle version s'affiche dès l'ouverture. Le cache ne sert que hors ligne ou si le réseau traîne. */
const C='meneur-c0ae0a11',F=['./','manifest.json','icone-180.png','icone-512.png','favicon.png','film-blanc.webp','film-chasseur.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('meneur-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode!=='navigate'){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request)));return}
  e.respondWith((async()=>{const c=await caches.open(C),garde=await c.match('./');
    const net=fetch('./',{cache:'no-cache'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});
    if(!garde)return net;
    return Promise.race([net.then(r=>r.ok?r:garde),new Promise(ok=>setTimeout(()=>ok(garde),4000))]).catch(()=>garde)})())});
