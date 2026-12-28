// Conserva il sito per l'uso senza internet; con la rete prende sempre la versione nuova.
const V='tasca-97cfebd9',F=['./','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png','figtree-latin-400-normal.woff2','figtree-latin-600-normal.woff2','figtree-latin-700-normal.woff2','marcellus-latin-400-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tasca-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(new URL(q.url).pathname.startsWith(new URL('inglese/',location).pathname))return; // l'app di inglese ha il suo sw.js
  if(q.mode==='navigate'){
    const net=fetch(q.url,{cache:'no-store'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put('./',c)))}return r});
    const slow=new Promise(z=>setTimeout(z,4000)).then(()=>caches.match('./')).then(r=>r||net);
    e.respondWith(Promise.race([net,slow]).catch(()=>caches.match('./')));return}
  if(q.url.endsWith('.m4a')){e.respondWith(audio(q));return}
  if(q.url.includes('/foto/')){e.respondWith(caches.open('foto').then(async c=>{let r=await c.match(q.url);if(!r){r=await fetch(q);if(r.ok)e.waitUntil(c.put(q.url,r.clone()).catch(()=>{}))}return r}));return}
  e.respondWith(caches.match(q).then(r=>r||fetch(q)));
});
// Audio: un solo scaricamento per racconto, poi risposte parziali come le chiede Safari.
async function audio(q){
  const c=await caches.open('voci');let r=await c.match(q.url);
  if(!r){r=await fetch(q.url);if(r.status!==200)return r;await c.put(q.url,r.clone()).catch(()=>{})}
  const m=/^bytes=(\d*)-(\d*)$/.exec(q.headers.get('range')||'');if(!m)return r;
  const b=await r.arrayBuffer(),n=b.byteLength;let s=m[1]?+m[1]:Math.max(0,n-m[2]),z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
  if(s>=n)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${n}`}});
  return new Response(b.slice(s,z+1),{status:206,headers:{'Content-Type':'audio/mp4','Accept-Ranges':'bytes','Content-Range':`bytes ${s}-${z}/${n}`,'Content-Length':String(z-s+1)}});
}
