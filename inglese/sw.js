// App per l'uso senza internet. VERSIONE la scrive strumenti/versione.mjs: file e versione cambiano sempre insieme.
const V='inglese-70903b',F=['./','prova.html','app.js','dati.js','confronto.js','orecchio.js','manifest.webmanifest','icona-180.png','icona-192.png','icona-512.png','../figtree-latin-400-normal.woff2','../figtree-latin-600-normal.woff2','../figtree-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('inglese-')&&x!==V&&!['inglese-voci','inglese-orecchio'].includes(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  if(q.url.endsWith('.m4a')){e.respondWith(audio(q));return}
  if(q.url.includes('/inglese/orecchio/')){e.respondWith(caches.open('inglese-orecchio').then(c=>c.match(q.url)).then(r=>r||fetch(q)));return}
  e.respondWith(caches.open(V).then(c=>c.match(q.mode==='navigate'&&!q.url.includes('/prova.html')?'./':q)).then(r=>r||fetch(q)));
});
// Audio: si scarica una volta, poi si risponde a pezzi come chiede Safari.
async function audio(q){
  const c=await caches.open('inglese-voci');let r=await c.match(q.url);
  if(!r){r=await fetch(q.url);if(r.status!==200)return r;await c.put(q.url,r.clone()).catch(()=>{})}
  const m=/^bytes=(\d*)-(\d*)$/.exec(q.headers.get('range')||'');if(!m)return r;
  const b=await r.arrayBuffer(),n=b.byteLength;let s=m[1]?+m[1]:Math.max(0,n-m[2]),z=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
  if(s>=n)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${n}`}});
  return new Response(b.slice(s,z+1),{status:206,headers:{'Content-Type':'audio/mp4','Accept-Ranges':'bytes','Content-Range':`bytes ${s}-${z}/${n}`,'Content-Length':String(z-s+1)}});
}
