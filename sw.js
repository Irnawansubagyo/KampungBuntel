// Simpan seluruh game di perangkat supaya bisa dimainkan tanpa internet.
// Halaman Inggris baru disimpan kalau memang dipakai, biar unduhan pertama tetap ringan.
const V='buntel-2810b8d6',ISI=["./", "index.html", "manifest.webmanifest", "bareng/kamar.js?v=6eb6ff2b", "font/cherry-bomb-one-latin-400-normal.woff2", "font/fredoka-latin-500-normal.woff2", "font/fredoka-latin-600-normal.woff2", "ikon/apple-180.png", "ikon/ikon-192.png", "ikon/ikon-512.png", "ikon/maskable-512.png"],EN='en/index.html',diEN=u=>/\/en\/(index\.html)?$/.test(u);
const pulang=()=>new Response("<!DOCTYPE html><script>try{localStorage.setItem('buntel'+'-bahasa','id')}catch(e){}location.replace('../')</script>",{headers:{'content-type':'text/html'}});
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(ISI);for(const k of await caches.keys())if(k!==V&&k.startsWith('buntel-')&&await(await caches.open(k)).match(EN)){await c.add(EN);break}await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('buntel-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='en')e.waitUntil(caches.open(V).then(c=>c.match(EN).then(a=>a||c.add(EN))))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){const p=new URL(r.url).pathname,h=diEN(p)?EN:'index.html';e.respondWith(fetch(r).then(a=>{if(a.ok&&/\/(index\.html)?$/.test(p)){const b=a.clone();caches.open(V).then(c=>c.put(h,b))}return a}).catch(()=>caches.match(h).then(a=>a||pulang())));return}
  e.respondWith(caches.match(r).then(a=>a||fetch(r).then(a=>{if(a.ok&&diEN(new URL(r.url).pathname)){const b=a.clone();caches.open(V).then(c=>c.put(EN,b))}return a})))});
