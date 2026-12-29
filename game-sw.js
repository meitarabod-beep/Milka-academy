const CACHE='milka-run-game-v12';
const CORE=[
 './game.html','./game-manifest.webmanifest','./assets/milka-app-icon.svg',
 './assets/milka-run-atlas.png','./assets/pamplona-bull.png','./assets/pamplona-street.png',
 './assets/milka-obstacles/milka_assets/barrel.png',
 './assets/milka-obstacles/milka_assets/market-cart.png',
 './assets/milka-obstacles/milka_assets/flag-barrier.png',
 './assets/milka-obstacles/milka_assets/crate-stack.png',
 './assets/milka-obstacles/milka_assets/stone-fountain.png',
 './assets/milka-obstacles/milka_assets/cafe-table.png',
 './assets/milka-obstacles/milka_assets/festival-drums.png',
 './assets/milka-obstacles/milka_assets/flower-planter.png'
];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 if(request.mode==='navigate'&&new URL(request.url).pathname.endsWith('/game.html')){
  event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./game.html',copy))}return response}).catch(()=>caches.match('./game.html')));return
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}return response})));
});
