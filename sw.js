// Conserva il sito per l'uso senza internet; con la rete prende sempre la versione nuova.
const V='tasca-b75d78bf',F=['./','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png','figtree-latin-400-normal.woff2','figtree-latin-600-normal.woff2','figtree-latin-700-normal.woff2','marcellus-latin-400-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tasca-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(q.mode==='navigate'){
    const net=fetch(q).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put('./',c)))}return r});
    const slow=new Promise(z=>setTimeout(z,4000)).then(()=>caches.match('./')).then(r=>r||net);
    e.respondWith(Promise.race([net,slow]).catch(()=>caches.match('./')));return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q)));
});
