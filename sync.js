/* One canonical community catalog used by the Passenger App and Admin Panel.
   Membership, messages and custom groups come from live shared data; `members` here is only the starting
   count shown before real members join (0 = count real members only). */
window.FLYCARO_COMMUNITIES=Object.freeze([
  {id:'nw1',name:'Karachi Women Commuters',short:'KWC',type:'company',city:'Karachi',members:0,verified:0,color:'#C8246E',campus:'saddar',womenOnly:1},
  {id:'nw2',name:'Women of KU & NED',short:'WKN',type:'uni',city:'Karachi',members:0,verified:0,color:'#DB2777',campus:'ku',womenOnly:1},
  {id:'n3',name:'Karachi University Commuters',short:'KU',type:'uni',city:'Karachi',members:0,verified:1,color:'#1D4ED8',campus:'ku',domain:'uok.edu.pk',womenOnly:1},
  {id:'n10',name:'NED University Rides',short:'NED',type:'uni',city:'Karachi',members:0,verified:1,color:'#15803D',campus:'ku',domain:'neduet.edu.pk',womenOnly:1},
  {id:'n2',name:'SSUET Riders',short:'SSU',type:'uni',city:'Karachi',members:0,verified:1,color:'#0E7490',campus:'gulshan',domain:'ssuet.edu.pk',womenOnly:1},
  {id:'n9',name:'IBA Karachi Carpool',short:'IBA',type:'uni',city:'Karachi',members:0,verified:1,color:'#B91C1C',campus:'ku',domain:'iba.edu.pk',womenOnly:1},
  {id:'n1',name:'IVS Art & Architecture',short:'IVS',type:'uni',city:'Karachi',members:0,verified:1,color:'#DB2777',campus:'clifton',domain:'ivs.edu.pk',womenOnly:1},
  {id:'n6',name:'Bahria College Karsaz',short:'BCK',type:'college',city:'Karachi',members:0,verified:0,color:'#0F766E',campus:'pechs',womenOnly:1},
  {id:'n8',name:'PECHS Govt College',short:'PGC',type:'college',city:'Karachi',members:0,verified:0,color:'#9333EA',campus:'pechs',womenOnly:1},
  {id:'n4',name:'Beaconhouse Parents Network',short:'BSS',type:'school',city:'Karachi',members:0,verified:1,color:'#7C3AED',campus:'pechs',domain:'beaconhouse.net',womenOnly:1},
  {id:'n5',name:'The City School — Bahadurabad',short:'TCS',type:'school',city:'Karachi',members:0,verified:0,color:'#EA580C',campus:'bahadurabad',womenOnly:1},
  {id:'n7',name:'Systems Limited — Karachi',short:'SYS',type:'company',city:'Karachi',members:0,verified:1,color:'#2563EB',campus:'clifton',domain:'systemsltd.com',womenOnly:1},
  {id:'n11',name:'10Pearls Commute Club',short:'10P',type:'company',city:'Karachi',members:0,verified:1,color:'#0891B2',campus:'pechs',domain:'10pearls.com',womenOnly:1}
]);

/* Server-authorized documents live in this tab only. */
(()=>{
  const SH=window.FLYCARO_SHARED,PAX='flycaro_pax_v1',ADM='flycaro_admin_v1',keys=[PAX,ADM];
  const preview=location.hostname.endsWith('.github.io')||location.hostname==='127.0.0.1'&&location.pathname.startsWith('/practice/');
  const app=!location.pathname.endsWith('admin.html');
  const endpoint='/api/sync?v=2'+(app?'&scope=app':'');
  const data={},base={},timers={},rev={},queue={};
  let source,generation=0,ready=false;
  const SY=window.FLYCARO_SYNC={preview,st:'connecting',at:0,refresh,flush,hasSOS:id=>!!base[PAX]?.market?.sos?.[id]};
  window.FLYCARO_DATA={
    getItem:k=>data[k]??null,
    setItem(k,v){
      data[k]=v;
      if(!ready||!keys.includes(k)||(!SY.admin&&!(app&&SY.uid&&k===PAX)))return;
      if(!timers[k])timers[k]=setTimeout(()=>flush(k),180);
    }
  };
  const parse=k=>JSON.parse(data[k]||'{}');
  function changes(k,from,to){
    const p=SH.diff(from,to);
    if(!app)return p;
    return p.filter(([,path])=>['market','gchat','gone'].includes(path[0])||path[0]==='users'&&path[1]===SY.uid);
  }
  async function api(url,body,keep){
    if(preview)return SY.practice.sync(new URL(url,location.origin).searchParams.get('k'),body);
    const r=await fetch(url,{method:body?'POST':'GET',body:body&&JSON.stringify(body),
      headers:body?{'content-type':'application/json','x-flycaro':'1'}:{},cache:'no-store',
      signal:AbortSignal.timeout(20000),keepalive:!!keep});
    if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))throw Object.assign(Error('Sync unavailable'),{status:r.ok?404:r.status});
    return r.json();
  }
  function apply(k,d,previous,quiet){
    if(!quiet&&app&&k===PAX&&typeof saveT!=='undefined'&&saveT)saveNow();
    const old=data[k],cur=parse(k),incoming=d.o[k]||{};
    if(app&&k===PAX){
      incoming.lang=cur.lang||localStorage.getItem('flycaro_language')||null;
      incoming.theme=cur.theme||'system';
    }
    const mine=previous?changes(k,previous,cur):[];
    base[k]=incoming;rev[k]=d.kr[k];
    data[k]=JSON.stringify(mine.length?SH.applyDiff(SH.clone(incoming),mine):incoming);
    if(!quiet&&old!==data[k])dispatchEvent(new StorageEvent('storage',{key:k,oldValue:old,newValue:data[k]}));
  }
  function status(st){
    SY.st=st;if(st==='on')SY.at=Date.now();
    document.documentElement.classList.toggle('disconnected',st==='off');
  }
  function run(k,send,keep){
    const n=generation;
    const work=async()=>{
      if(n!==generation||!ready)return false;
      if(send&&!SY.admin&&!(app&&SY.uid&&k===PAX))return false;
      let prev=base[k],body;
      if(send){
        const cur=parse(k),p=changes(k,prev,cur);
        if(!p.length)return true;
        body={k,p,uid:SY.uid};prev=cur;
      }
      try{
        const d=await api(endpoint+'&k='+k,body,keep);
        if(n!==generation)return false;
        if(d.uid!==SY.uid||d.admin!==SY.admin){location.reload();return false}
        status('on');apply(k,d,prev,false);return true;
      }catch(e){
        if(n!==generation)return false;
        if([400,401,403,413].includes(e.status)){
          const msg=e.status===413?'Upload too large. Use smaller images.':'Change not saved. Reloading server data.';
          if(typeof toast==='function')toast(msg);
          setTimeout(()=>location.reload(),1500);return false;
        }
        status('off');
        if(send)setTimeout(()=>{if(n===generation)run(k,true)},3500);return false;
      }
    };
    return queue[k]=(queue[k]||Promise.resolve()).then(work,work);
  }
  function flush(k=PAX,keep=false){clearTimeout(timers[k]);timers[k]=null;return run(k,true,keep)}
  function listen(n){
    if(preview){
      SY.practice.onchange=k=>{if(n===generation&&keys.includes(k))run(k,false)};
      return;
    }
    if(!window.EventSource)return;
    source=new EventSource('/api/events?'+new URLSearchParams(rev));
    source.onmessage=e=>{
      const {k,r}=JSON.parse(e.data);
      if(n===generation&&keys.includes(k)&&rev[k]!==r)run(k,false);
    };
    source.onopen=()=>status('on');
    // Some proxies block streams. Check the API before reporting a disconnect.
    source.onerror=()=>{if(n===generation&&ready)poll()};
  }
  let polling=false;
  async function poll(){
    if(!ready||polling)return;
    polling=true;
    try{await Promise.all(keys.map(k=>run(k,false)))}finally{polling=false}
  }
  function stopLoading(message){
    const box=document.querySelector('.fc-splash');
    status('setup');
    if(box){
      const label=box.querySelector('small');
      label.textContent=message;
      label.style.cssText='white-space:normal;max-width:340px;padding:0 16px;text-align:center;line-height:1.5';
      box.querySelector('.fc-reload').hidden=false;
    }
    return new Promise(()=>{}); // Boot must wait for an authenticated view.
  }
  async function refresh(){
    const n=++generation;
    ready=false;source?.close();
    for(const k of keys){clearTimeout(timers[k]);timers[k]=null}
    for(;;){
      try{
        const d=await api(endpoint);
        if(document.readyState==='loading')await new Promise(r=>addEventListener('DOMContentLoaded',r,{once:true}));
        if(n!==generation)return false;
        SY.admin=d.admin;SY.uid=d.uid;
        for(const k of keys)apply(k,d,null,true);
        ready=true;status('on');listen(n);setTimeout(()=>dispatchEvent(new Event('flycaro-session')),100);return true;
      }catch(e){
        if(n!==generation)return false;
        if(preview)return stopLoading('Practice data unavailable. Allow browser storage and reload.');
        if([404,405].includes(e.status))return stopLoading('FlyCaro API missing. Run npm run dev and open the app on port 5510.');
        status('off');await new Promise(r=>setTimeout(r,3000));
        if(n!==generation)return false;
      }
    }
  }
  addEventListener('pagehide',()=>keys.forEach(k=>{if(timers[k])flush(k,true)}));
  addEventListener('offline',()=>{if(!preview)status('off')});
  addEventListener('online',poll);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll()});
  setInterval(()=>{if(!preview&&ready&&!document.hidden&&(SY.st==='off'||!source||source.readyState!==1||Date.now()-SY.at>60000))poll()},5000);
  if(location.protocol!=='file:')SY.ready=preview?startPractice():refresh();
  async function startPractice(){
    const mode=app?new URLSearchParams(location.search).get('role'):'admin';
    if(!['passenger','driver','admin'].includes(mode)||app&&mode==='admin'){
      if(!location.hash.startsWith('#track=')){
        location.replace('./index.html');return new Promise(()=>{});
      }
    }
    try{
      const init=await import('./js/practice.js');
      SY.practice=await init.createPractice(mode||'passenger',SH,PAX,ADM);
    }catch{return stopLoading('Practice requires browser storage and an up-to-date browser. Check the uploaded files and reload.')}
    return refresh();
  }
})();
