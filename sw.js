// Offline cache for Lovelle's Game Box. Bump VERSION whenever any file changes.
const VERSION='gamebox-v1';
const FILES=['./','index.html','grandstander.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    if(hit)return hit;
    return fetch(r).then(res=>{
      if(res.ok&&new URL(r.url).origin===location.origin){const copy=res.clone();caches.open(VERSION).then(c=>c.put(r,copy))}
      return res;
    }).catch(()=>r.mode==='navigate'?caches.match('index.html'):Response.error());
  }));
});
