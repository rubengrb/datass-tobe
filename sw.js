/* DATASS PWA · guarda la app para abrirla sin conexión */
const V='datass-v57',CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 const u=new URL(q.url);
 if(q.mode==='navigate'){e.respondWith(fetch(q.url,{cache:'no-store'}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
 /* resto (tipos de letra, mapa, mosaicos, íconos): primero lo guardado y se actualiza de fondo */
 e.respondWith(caches.match(q).then(h=>{const n=fetch(q).then(r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}return r}).catch(()=>h);return h||n}))});
