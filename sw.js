// Garde l'application disponible sans réseau
const C="parc-v1",SDK="https://www.gstatic.com/firebasejs/10.12.2/firebase-";
const F=["./",SDK+"app-compat.js",SDK+"auth-compat.js",SDK+"firestore-compat.js"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(new Request(u,{mode:u.startsWith("http")?"no-cors":"same-origin"}))))))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=r.url;if(r.method!=="GET")return;
 if(u.startsWith(SDK))e.respondWith(caches.match(u).then(x=>x||fetch(r)));
 else if(r.mode==="navigate")e.respondWith(fetch(r,{cache:"no-cache"}).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put("./",y))}return x}).catch(()=>caches.match("./")))});
