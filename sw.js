const CACHE='ssr-public-v1';
const STATIC=['offline.html','pwa.js','assets/icon-192.png','assets/icon-512.png','manifest.webmanifest'].map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(STATIC))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('ssr-public-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>caches.match(STATIC[0])));
  }else if(STATIC.includes(r.url)){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r)));
  }
});
