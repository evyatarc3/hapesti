const V="hapesti-v18";
const CH=["aviya","matan","yosh","sabag","tal","osh","evyatar","yuda","roi","galosh","aviya2","yossi","eliana"];
const A=["./","index.html","manifest.webmanifest","img/icon-192.png","img/icon-512.png",
 ...Array.from({length:22},(_,i)=>i+1).flatMap(i=>[`img/t${i}.jpg`,`img/m${i}.webp`,`img/s${i}.jpg`]),
 ...CH.flatMap(c=>[1,2,3,4].map(i=>`img/${c}${i}.png`))];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(async c=>{for(const u of A)if(!/\.(jpg|png|webp)$/.test(u)||!(await c.match(u)))await c.add(new Request(u,/\.(jpg|png|webp)$/.test(u)?{}:{cache:"no-cache"}))}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 const fresh=e.request.mode==="navigate"||/\.(html|js|webmanifest)$/.test(u.pathname)||u.pathname.endsWith("/");
 if(fresh){e.respondWith(fetch(e.request,{cache:"no-store"}).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n}).catch(()=>caches.match(e.request,{ignoreSearch:true})));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})))});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){d={body:e.data?e.data.text():""}}
 e.waitUntil(self.registration.showNotification(d.title||"חפש׳תי",{body:d.body||"",icon:"img/icon-192.png",badge:"img/icon-192.png",tag:d.tag||"hapesti",renotify:true,dir:"rtl",lang:"he",data:{url:"./#feed"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||"./";
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)&&"focus" in c){c.postMessage({go:"feed"});return c.focus()}}return clients.openWindow(url)}))});
