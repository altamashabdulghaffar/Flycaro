const CACHE='flycaro-public-v4';
const STATIC=['offline.html','pwa.js','assets/icon-192.png?v=3','assets/icon-512.png?v=3','manifest.webmanifest'].map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(STATIC.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('flycaro-public-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>caches.match(STATIC[0],{cacheName:CACHE})));
  }else if(u.origin+u.pathname===STATIC[1]){
    // HTML includes a content hash on the script URL. Keep Retry available offline.
    e.respondWith(fetch(r).catch(()=>caches.match(STATIC[1],{cacheName:CACHE})));
  }else if(STATIC.includes(r.url)){
    e.respondWith(caches.match(r,{cacheName:CACHE}).then(hit=>hit||fetch(r)));
  }
});
