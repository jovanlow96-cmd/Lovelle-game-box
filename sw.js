// Offline cache for Lovelle's Game Box. Bump VERSION whenever any file changes.
const VERSION='gamebox-v21';
const FILES=['./','index.html','art.js','grandstander.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
// Real animal clips and their still pictures. They stay in their own cache across updates: to change a clip, give it a new file name.
const MEDIA='gamebox-media';
const CLIPS=['real/bg.jpg',...'bird cat cow dog duck elephant fish p-black p-brown p-calico p-ginger p-grey p-siamese p-tabby p-white panda pig rabbit s-cat s-cat-eat s-cow-eat s-dog s-dog-eat s-elephant-eat s-giraffe s-giraffe-eat s-horse s-horse-eat s-monkey s-monkey-eat s-parrot s-parrot-eat s-rabbit s-sheep-eat s-squirrel s-squirrel-eat s-zebra s-zebra-eat sc-dream sc-field sc-meadow sc-night sc-palace sc-room sc-snow sc-theatre sheep tiger'.split(' ').flatMap(n=>['real/'+n+'.mp4','real/'+n+'.jpg']),
  ...'a-bunb a-chick a-corgi a-cow a-duck a-pig a-sheep a-tab a-turtle k-black-i k-black-o k-blue-i k-blue-o k-cream-i k-cream-o k-ginger-i k-ginger-o k-grey-i k-grey-o k-lilac-i k-lilac-o k-pink-i k-pink-o k-silver-eat k-silver-happy k-silver-sleep k-white-i k-white-o'.split(' ').map(n=>'real/'+n+'.webp')];
async function saveClips(){
  const c=await caches.open(MEDIA);
  // one at a time per lane; a clip that fails is fetched again the first time a game asks for it
  const todo=CLIPS.slice(),lane=async()=>{for(let f;f=todo.shift();){try{if(!await c.match(f))await c.add(f)}catch(e){}}};
  await Promise.all([lane(),lane(),lane(),lane()]);
}
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(saveClips).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==MEDIA).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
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
    if(res.ok&&new URL(r.url).origin===location.origin){const copy=res.clone();caches.open(r.url.includes('/real/')?MEDIA:VERSION).then(c=>c.put(r,copy))}
    return res;
  })));
});
