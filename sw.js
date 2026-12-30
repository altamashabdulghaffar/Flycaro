const CACHE='flycaro-public-v6-'+self.registration.scope;
const STATIC=['offline.html','pwa.js','assets/icon-192.png?v=3','assets/icon-512.png?v=3','manifest.webmanifest'].map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(STATIC.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if((/^flycaro-public-v[1-4]$/.test(k)||k.endsWith('-'+self.registration.scope)&&k.startsWith('flycaro-public-'))&&k!==CACHE)await caches.delete(k);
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

self.addEventListener('push',e=>{
  let message;
  try{message=e.data.json()}catch{message={}}
  const {kind='update',admin=false,body='Open FlyCaro for your update.',silent=false}=message||{};
  e.waitUntil(self.registration.showNotification(admin?'FlyCaro Admin':'FlyCaro',{
    body,icon:new URL('assets/icon-192.png',self.registration.scope).href,
    tag:'flycaro-'+(admin?'admin-':'')+kind,silent,data:{admin,kind}
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const {admin,kind,role}=e.notification.data||{};
  const url=new URL(admin?'admin.html':'app.html',self.registration.scope);
  if(!admin&&['driver','passenger'].includes(role))url.searchParams.set('role',role);
  if(admin)url.hash=({sos:'safety',support:'support',review:'drivers',booking:'rides'})[kind]||'dashboard';
  e.waitUntil((async()=>{
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const client of windows){
      const open=new URL(client.url);
      if(open.origin!==url.origin||open.pathname!==url.pathname)continue;
      if(role&&!admin&&open.searchParams.get('role')!==role)continue;
      if(!admin&&open.hash.startsWith('#track='))continue;
      if(admin&&open.hash!==url.hash)await client.navigate(url.href);
      return client.focus();
    }
    return self.clients.openWindow(url.href);
  })());
});
