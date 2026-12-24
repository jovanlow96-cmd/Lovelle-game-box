// Offline cache for Lovelle's Game Box. Bump VERSION whenever any file changes.
const VERSION='gamebox-v39';
const FILES=['./','index.html','art.js','grandstander.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
// Real animal clips and their still pictures. They stay in their own cache across updates: to change a clip, give it a new file name.
const MEDIA='gamebox-media';
const CLIPS=[
  // the recorded voice and the tunes of the games: first, because no game makes sense without them
  ...'en1.bin zh1.bin rosalie1.bin tune-kitten.mp3 tune-lullaby.mp3 tune-puppy.mp3 tune-market.mp3 tune-trace.mp3 tune-link.mp3 tune-princess.mp3 tune-waltz.mp3'.split(' ').map(n=>'voice/'+n),
  'real/bg.jpg',...'bird cat cow dog duck elephant fish m-kit m-play m-sil p-black p-brown p-calico p-ginger p-grey p-siamese p-tabby p-white panda pig rabbit s-cat s-cat-eat s-cow-eat s-dog s-dog-eat s-elephant-eat s-giraffe s-giraffe-eat s-horse s-horse-eat s-monkey s-monkey-eat s-parrot s-parrot-eat s-rabbit s-sheep-eat s-squirrel s-squirrel-eat s-zebra s-zebra-eat sc-dream sc-field sc-meadow sc-night sc-palace sc-room sc-snow sc-theatre sc-world sheep tiger'.split(' ').flatMap(n=>['real/'+n+'.mp4','real/'+n+'.jpg']),
  // My Kitten: her body, her room, her food and her voice
  ...'cat3.bin day.jpg food-fish-1.jpg food-fish-5.jpg food-kibble-1.jpg food-kibble-5.jpg food-milk-1.jpg food-milk-5.jpg i-blue.webp i-fish.webp i-kibble.webp i-milk.webp i-moon.webp i-red.webp i-sun.webp i-yellow.webp meow1.mp3 meow2.mp3 night.jpg room.bin'.split(' ').map(n=>'kitten/'+n),
  // Princess Dress-Up: her body, her gowns, the palace and the pictures of her things
  ...'ball.bin ball.jpg damask.png env-ball.bin env-room.bin flower.bin girl2.bin i-back.webp i-ball.webp i-c-blue.webp i-c-green.webp i-c-pink.webp i-c-purple.webp i-c-red.webp i-c-yellow.webp i-dance2.webp i-flower.webp i-k-flower.webp i-k-gold.webp i-k-silver.webp i-n-heart.webp i-n-pearl.webp i-n-star.webp i-palace2.webp i-room.webp i-rose.webp i-s-blue.webp i-s-green.webp i-s-pink.webp i-s-purple.webp i-s-red.webp i-s-yellow.webp i-snow.webp i-star.webp i-wardrobe.webp lace.png room.jpg snow.bin star.bin tile3.jpg tile3.mp4'.split(' ').map(n=>'princess/'+n),
  // 小狗数一数: the puppy, its garden and the food
  ...'b-bone.webp b-carrot.webp b-strawberry.webp bark.mp3 garden.bin garden.jpg i-bone.webp i-carrot.webp i-strawberry.webp items.bin puppy3.bin tile3.jpg tile3.mp4'.split(' ').map(n=>'puppy/'+n),
  // 听一听: the market stall and the fruit (the kitten is My Kitten's)
  ...'goods.bin stall.bin stall.jpg tile3.jpg tile3.mp4'.split(' ').map(n=>'market/'+n),
  // Trace and go: the tiger cub, the meadow and the tile film
  ...'cub3.bin flowers.jpg grass.jpg sand.jpg tile3.jpg tile3.mp4'.split(' ').map(n=>'trace/'+n),
  // Link the Same: the animals, toys and numbers, and the garden
  ...'garden.jpg models3.bin tile3.jpg tile3.mp4'.split(' ').map(n=>'link/'+n),
  // starting page: the room, the kitten who waves, and the moving pictures
  ...'box.webp count.jpg g-animals.jpg g-chinese.jpg g-draw.jpg g-kitty3.jpg g-princess.jpg hello3-tall.jpg hello3-tall.mp4 hello3-wide.jpg hello3-wide.mp4 kitten3.jpg kitten3.mp4 link.jpg listen.jpg princess.jpg princess.mp4 room.jpg title-line.webp title.webp trace.jpg wave3-tall.mp4 wave3-wide.mp4'.split(' ').map(n=>'home/'+n)];
async function saveClips(){
  const c=await caches.open(MEDIA);
  // one at a time per lane; a clip that fails is fetched again the first time a game asks for it
  const todo=CLIPS.slice(),lane=async()=>{for(let f;f=todo.shift();){try{if(!await c.match(f))await c.add(f)}catch(e){}}};
  await Promise.all([lane(),lane(),lane(),lane()]);
}
// Files that were replaced under a new name. They are cleared when the new page opens, never while an older page may still be running.
const GONE='kitten/cat.bin puppy/puppy.bin trace/cub.bin link/models.bin puppy/tile.jpg puppy/tile.mp4 market/tile.jpg market/tile.mp4 trace/tile.jpg trace/tile.mp4 link/tile.jpg link/tile.mp4 home/hello-tall.jpg home/hello-tall.mp4 home/hello-wide.jpg home/hello-wide.mp4 home/wave-tall.mp4 home/wave-wide.mp4 home/kitten.jpg home/kitten.mp4 home/g-kitty.jpg kitten/cat2.bin puppy/puppy2.bin trace/cub2.bin link/models2.bin princess/girl.bin princess/i-palace.webp princess/i-dance.webp puppy/tile2.jpg puppy/tile2.mp4 market/tile2.jpg market/tile2.mp4 trace/tile2.jpg trace/tile2.mp4 link/tile2.jpg link/tile2.mp4 princess/tile.jpg princess/tile.mp4 home/hello2-tall.jpg home/hello2-tall.mp4 home/hello2-wide.jpg home/hello2-wide.mp4 home/wave2-tall.mp4 home/wave2-wide.mp4 home/kitten2.jpg home/kitten2.mp4 home/g-kitty2.jpg princess/brows.png princess/eyes.png princess/hair-a.png princess/lashes.png princess/skin.jpg princess/teeth.jpg'.split(' ');
const tidy=()=>caches.open(MEDIA).then(c=>Promise.all(GONE.map(f=>c.delete(f)))).catch(()=>{});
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
  if(r.mode==='navigate'){e.respondWith(pageFirst(r));e.waitUntil(tidy());return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok&&new URL(r.url).origin===location.origin){const copy=res.clone();caches.open(/\/(real|princess|kitten|puppy|market|trace|link|home|voice)\//.test(r.url)?MEDIA:VERSION).then(c=>c.put(r,copy))}
    return res;
  })));
});
