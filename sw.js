// Simpan seluruh game di perangkat supaya bisa dimainkan tanpa internet.
const V='buntel-90ecfda4',ISI=["./", "index.html", "manifest.webmanifest", "bareng/kamar.js?v=6eb6ff2b", "font/m-plus-rounded-1c-latin-500-normal.woff2", "font/m-plus-rounded-1c-latin-800-normal.woff2", "font/mochiy-pop-one-latin-400-normal.woff2", "ikon/apple-180.png", "ikon/ikon-192.png", "ikon/ikon-512.png", "ikon/maskable-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ISI)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('buntel-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(a=>{if(a.ok&&/\/(index\.html)?$/.test(new URL(r.url).pathname)){const b=a.clone();caches.open(V).then(c=>c.put('index.html',b))}return a}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(a=>a||fetch(r)))});
