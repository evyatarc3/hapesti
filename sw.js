const V="hapesti-v7";
const CH=["aviya","matan","yosh","sabag","tal","osh","evyatar","yuda","roi","galosh","aviya2","yossi","eliana"];
const A=["./","index.html","manifest.webmanifest","img/icon-192.png","img/icon-512.png",
 ...Array.from({length:13},(_,i)=>i+1).flatMap(i=>[`img/s${i}.jpg`,`img/t${i}.jpg`]),
 ...CH.flatMap(c=>[1,2,3,4].map(i=>`img/${c}${i}.png`))];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 const fresh=e.request.mode==="navigate"||/\.(html|js|webmanifest)$/.test(u.pathname)||u.pathname.endsWith("/");
 if(fresh){e.respondWith(fetch(e.request,{cache:"no-store"}).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n}).catch(()=>caches.match(e.request,{ignoreSearch:true})));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})))});
