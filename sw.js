// Offline cache for Lovelle's Game Box. Bump VERSION whenever any file changes.
const VERSION='gamebox-v19';
const FILES=['./','index.html','art.js','grandstander.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
// Real animal clips and their still pictures.
FILES.push('real/bg.jpg',...'cat dog duck pig cow sheep bird rabbit fish panda tiger elephant'.split(' ').flatMap(n=>['real/'+n+'.mp4','real/'+n+'.jpg']));
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// The page itself: try the internet first (so updates show up), fall back to the saved copy when offline or slow.
function pageFirst(r){
  const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put('index.html',copy))}return res});
  const slow=new Promise(ok=>setTimeout(ok,4000)).then(()=>caches.match('index.html'));
  return Promise.race([net.catch(()=>caches.match('index.html')),slow]).then(res=>res||net).catch(()=>caches.match('index.html'));
}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){e.respondWith(pageFirst(r));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok&&new URL(r.url).origin===location.origin){const copy=res.clone();caches.open(VERSION).then(c=>c.put(r,copy))}
    return res;
  })));
});
