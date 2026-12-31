const CACHE='milka-academy-v63';
const FILES=['./','./index.html','./academy-curriculum.js','./manifest.webmanifest','./tasks.html','./milka-real.webp','./milka-sprites.svg','./assets/milka-run-atlas.png','./assets/milka-atlas.webp','./assets/milka-photo-01.webp','./assets/milka-photo-02.webp','./assets/milka-photo-03.webp','./assets/academy-lesson-01.webp','./assets/academy-lesson-02.webp','./assets/academy-lesson-03.webp','./assets/academy-lesson-04.webp','./assets/academy-lesson-05.webp','./assets/academy-lesson-06.webp','./assets/academy-lesson-07.webp','./assets/academy-lesson-08.webp','./assets/academy-lesson-09.webp','./assets/academy-lesson-10.webp','./assets/pamplona-bull.png','./assets/pamplona-street.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 const isAppPage=event.request.mode==='navigate'||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/Milka-academy/')||url.pathname.endsWith('/tasks.html');
 if(isAppPage){
  event.respondWith(fetch(event.request,{cache:'no-store'}).catch(()=>new Response('אין חיבור לרשת. נא לרענן כשיש חיבור.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})));
  return;
 }
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
  if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
  return response;
 })));
});
