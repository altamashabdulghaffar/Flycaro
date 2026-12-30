/* FlyCaro: logic shared by the server (require) and the browser (window.FLYCARO_SHARED).
   - diff / applyDiff: small change lists, so devices send and receive only what changed
   - merge rules for the shared marketplace and chats
   - applyAdminPatch: re-applies an admin change to the passenger/driver data (same rules everywhere) */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FLYCARO_SHARED=api})(typeof self!=='undefined'?self:this,function(){
  'use strict';
  const isObj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const clone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
  const same=(a,b)=>a===b||(a!==null&&b!==null&&typeof a==='object'&&typeof b==='object'&&JSON.stringify(a)===JSON.stringify(b));
  const idArr=a=>a.length>0&&a.every(x=>isObj(x)&&(typeof x.id==='string'||typeof x.id==='number'));

  /* ---------- diff ----------
     ops: ['s',path,value] set · ['d',path] delete · ['u',path,[[index,item]...]] upsert by id · ['r',path,[ids]] remove by id */
  function diff(a,b,path=[],ops=[]){
    if(a===b)return ops;
    if(isObj(a)&&isObj(b)){for(const k in b){if(b[k]===undefined)continue;if(!(k in a)||a[k]===undefined)ops.push(['s',path.concat(k),b[k]]);else diff(a[k],b[k],path.concat(k),ops)}
      for(const k in a)if(a[k]!==undefined&&(!(k in b)||b[k]===undefined))ops.push(['d',path.concat(k)]);return ops}
    if(Array.isArray(a)&&Array.isArray(b)){if(same(a,b))return ops;
      const ua=new Set(a.map(x=>isObj(x)&&x.id)),ub=new Set(b.map(x=>isObj(x)&&x.id));
      if(idArr(a)&&idArr(b)&&ua.size===a.length&&ub.size===b.length){
        const am=new Map(a.map(x=>[x.id,x])),rm=a.filter(x=>!ub.has(x.id)).map(x=>x.id),up=[];
        b.forEach((x,i)=>{const o=am.get(x.id);if(!o||!same(o,x))up.push([i,x])});
        /* only use the small form when it rebuilds b exactly (same order); otherwise send the whole list */
        if(up.length+rm.length<b.length){const t=applyArr(a.slice(),up,rm);if(t.length===b.length&&t.every((x,i)=>x.id===b[i].id)){if(rm.length)ops.push(['r',path,rm]);if(up.length)ops.push(['u',path,up]);return ops}}}
      ops.push(['s',path,b]);return ops}
    if(!same(a,b))ops.push(['s',path,b]);return ops}
  function applyArr(arr,up,rm){if(rm&&rm.length){const s=new Set(rm);arr=arr.filter(x=>!(isObj(x)&&s.has(x.id)))}
    for(const [i,x] of up||[]){const j=arr.findIndex(y=>isObj(y)&&y.id===x.id);if(j>=0)arr[j]=x;else arr.splice(Math.min(i,arr.length),0,x)}return arr}
  /* applies ops to obj in place (returns the new root, which only changes when a path is empty) */
  function applyDiff(obj,ops){
    for(const op of ops||[]){const [t,path]=op;if(!Array.isArray(path))continue;
      if(!path.length){if(t==='s')obj=clone(op[2]);else if(t==='u'||t==='r')obj=applyArr(Array.isArray(obj)?obj:[],t==='u'?clone(op[2]):null,t==='r'?op[2]:null);continue}
      if(path.some(k=>typeof k!=='string'||k==='__proto__'||k==='constructor'||k==='prototype'))continue;
      let o=obj;for(let i=0;i<path.length-1;i++){const k=path[i];if(o[k]===null||typeof o[k]!=='object')o[k]={};o=o[k]}
      const k=path[path.length-1];
      if(t==='s')o[k]=clone(op[2]);else if(t==='d'){if(Array.isArray(o))o.splice(+k,1);else delete o[k]}
      else if(t==='u')o[k]=applyArr(Array.isArray(o[k])?o[k]:[],clone(op[2]),null);
      else if(t==='r')o[k]=applyArr(Array.isArray(o[k])?o[k]:[],null,op[2])}
    return obj}

  /* ---------- merge rules ---------- */
  const unionById=(a,b)=>{const m=new Map();(a||[]).forEach(x=>x&&m.set(x.id,x));(b||[]).forEach(x=>x&&m.set(x.id,x));return[...m.values()]};
  function mergeChats(a,b,max,keep){const out={...(a||{})};for(const k in (b||{})){const m=new Map();(out[k]||[]).forEach(x=>x&&m.set(x.id,x));(b[k]||[]).forEach(x=>{if(x&&!m.has(x.id))m.set(x.id,x)});
    let l=[...m.values()];if(keep)l=l.filter(keep);out[k]=l.sort((x,y)=>(x.ts||0)-(y.ts||0)).slice(-max)}return out}
  /* marketplace: newest version (upd) of each record wins; old requests and offers expire */
  const EXPIRE={reqs:864e5,offers:864e5,rides:864e5,seats:14*864e5,posts:14*864e5,bids:14*864e5,rent:14*864e5};
  function mergeMarket(a,b,now=Date.now()){a=a||{};b=b||{};const out={...a,...b};
    for(const k of new Set([...Object.keys(a),...Object.keys(b)])){if(k==='chat')continue;const x=a[k],y=b[k];if(!isObj(x)||!isObj(y))continue;
      const m={...x};for(const id in y){const n=y[id];if(!m[id]||!n||(n.upd||0)>=(m[id].upd||0))m[id]=n}out[k]=m}
    for(const k in EXPIRE)if(isObj(out[k])){const lim=now-EXPIRE[k];for(const id in out[k]){const r=out[k][id];if(r&&(r.upd||0)<lim)delete out[k][id]}}
    out.chat=mergeChats(a.chat,b.chat,100);return out}

  /* ---------- admin patches ---------- */
  const getPath=(o,path)=>path.split('.').reduce((a,k)=>a==null?a:a[k],o);
  function setPath(o,path,v){const ks=path.split('.');if(ks.some(k=>k==='__proto__'||k==='constructor'||k==='prototype'))return;let a=o;for(let i=0;i<ks.length-1;i++){if(a[ks[i]]==null||typeof a[ks[i]]!=='object')a[ks[i]]={};a=a[ks[i]]}a[ks[ks.length-1]]=v}
  function applyAdminPatch(DB,p){const u=p.user?DB.users[p.user]:null;if(p.user&&!u)return false;
    if(u){u.admApplied=u.admApplied||[];if(u.admApplied.includes(p.id))return false}
    let done=false;
    for(const op of p.ops||[]){
      if(op.t==='mk'||op.t==='mkPut'){const M=DB.market=DB.market||{};const col=M[op.col]=M[op.col]||{};const e=col[op.key];if(!e&&op.t!=='mkPut')continue;if(e&&(e.upd||0)>=p.ts)continue;col[op.key]=Object.assign(e||{},op.v,{upd:p.ts});done=true;continue}
      if(op.t==='newUser'){if(!DB.users[op.v.id]&&!Object.values(DB.users).some(x=>x.phone===op.v.phone&&(x.mode==='driver')===(op.v.mode==='driver'))){DB.users[op.v.id]=clone(op.v);done=true}continue}
      if(op.t==='gmsg'){DB.gchat=DB.gchat||{};const g=DB.gchat[op.key]=DB.gchat[op.key]||[];if(!g.some(m=>m.id===op.msg.id)){g.push(op.msg);g.sort((a,b)=>a.ts-b.ts)}done=true;continue}
      if(op.t==='mkMsg'){const th=DB.market&&DB.market.support&&DB.market.support[op.key];if(!th)continue;th.msgs=th.msgs||[];if(!th.msgs.some(m=>m.id===op.msg.id)){th.msgs.push(op.msg);th.msgs.sort((a,b)=>a.ts-b.ts);if(th.msgs.length>100)th.msgs=th.msgs.slice(-100);Object.assign(th,op.v||{})}th.upd=Math.max(th.upd||0,p.ts);done=true;continue}
      if(!u)continue;
      if(op.t==='set')setPath(u,op.path,op.v);
      else if(op.t==='add')setPath(u,op.path,(+getPath(u,op.path)||0)+op.v);
      else if(op.t==='unshift'){let a=getPath(u,op.path);if(!Array.isArray(a)){a=[];setPath(u,op.path,a)}if(!a.some(x=>x&&x.id===op.v.id))a.unshift(op.v);if(op.max&&a.length>op.max)a.length=op.max}
      else if(op.t==='pull'){const a=getPath(u,op.path);if(Array.isArray(a)){const i=a.indexOf(op.v);if(i>=0)a.splice(i,1)}}
      else if(op.t==='arrSet'){const a=getPath(u,op.path)||[];const x=a.find(z=>z&&z.id===op.id);if(x)Object.assign(x,op.v)}
      else if(op.t==='del'){delete DB.users[p.user];if(DB.session===p.user)DB.session=null;return true}
      done=true}
    if(u){u.admApplied.push(p.id);if(u.admApplied.length>300)u.admApplied=u.admApplied.slice(-300)}
    return done}

  /* ---------- privacy ----------
     Other devices never receive a person's payment details or identity-document pictures. Their copy keeps
     empty values and a "_p" mark; the server restores the real values whenever such a copy is sent back. */
  const PRIVATE_DOCS=['cnicf','cnicb','lic','reg'];
  function stripPrivate(u){if(!isObj(u))return u;const has=(u.cards&&u.cards.length)||(u.mobiles&&u.mobiles.length)||(u.driver&&isObj(u.driver.docs)&&PRIVATE_DOCS.some(k=>u.driver.docs[k]));
    if(!has)return u;const c={...u,_p:1};if(c.cards)c.cards=[];if(c.mobiles)c.mobiles=[];
    if(c.driver&&isObj(c.driver.docs)){c.driver={...c.driver,docs:{...c.driver.docs}};PRIVATE_DOCS.forEach(k=>delete c.driver.docs[k])}return c}
  function restorePrivate(dst,src){if(!isObj(dst)||!isObj(src))return dst;dst.cards=src.cards;dst.mobiles=src.mobiles;
    if(src.driver&&isObj(src.driver.docs)){dst.driver=dst.driver||{};dst.driver.docs={...(dst.driver.docs||{})};PRIVATE_DOCS.forEach(k=>{if(src.driver.docs[k]!==undefined)dst.driver.docs[k]=src.driver.docs[k];else delete dst.driver.docs[k]})}
    if(dst.cards===undefined)delete dst.cards;if(dst.mobiles===undefined)delete dst.mobiles;delete dst._p;return dst}

  /* FNV-1a, used to notice whether the saved copy changed since the last sync */
  function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)+'.'+s.length}

  // Derive alerts from state transitions. Never put a phone, trip PIN, address or chat text on the lock screen.
  function rideAlerts(before,after){
    if(!before||!after)return [];
    const prev=before.market||{},m=after.market||{},events=[];
    function add(to,kind,body,bodyUr,pref='ride'){
      if(to)events.push({to,kind,body,bodyUr,pref});
    }
    for(const [id,q] of Object.entries(m.reqs||{})){
      const old=prev.reqs?.[id];
      if(!q||old?.status===q.status)continue;
      if(q.status==='open'){
        add('@drivers','request','A new ride request is available.','نئی رائیڈ کی درخواست آئی ہے۔');
        events.at(-1).request=id;
        add('@admin','booking','A new booking is waiting.','نئی بکنگ موصول ہوئی ہے۔');
      }
      if(q.status==='accepted')add(q.accDrv,'accepted','Your offer was accepted. Open the pickup details.','آپ کی پیشکش قبول ہوگئی ہے۔');
      if(q.status==='cancelled')add(old?.accDrv,'cancel','The passenger cancelled the ride.','مسافر نے رائیڈ منسوخ کر دی۔');
    }
    for(const [id,o] of Object.entries(m.offers||{})){
      const q=m.reqs?.[o?.req];
      if(q?.status==='open'&&o?.status==='sent'&&prev.offers?.[id]?.status!=='sent')
        add(q.pax,'offer','A driver has sent a fare offer.','ڈرائیور کی پیشکش موصول ہوئی ہے۔');
    }
    for(const [id,r] of Object.entries(m.rides||{})){
      if(!r||r.phase===prev.rides?.[id]?.phase)continue;
      const to=m.reqs?.[id]?.pax;
      if(r.phase==='to_pickup')add(to,'pickup','Your driver is on the way.','ڈرائیور راستے میں ہے۔');
      if(r.phase==='arrived')add(to,'arrived','Your driver has arrived.','ڈرائیور پہنچ گیا ہے۔');
      if(r.phase==='ongoing')add(to,'start','Your trip has started.','سفر شروع ہو گیا ہے۔');
      if(r.phase==='completed')add(to,'complete','Trip complete. View your fare in FlyCaro.','سفر مکمل ہوگیا۔ کرایہ دیکھیں۔');
      if(r.phase==='cancelled')add(to,'cancel','The driver cancelled the ride.','ڈرائیور نے رائیڈ منسوخ کر دی۔');
    }
    for(const [id,list] of Object.entries(m.chat||{})){
      const last=Array.isArray(list)&&list.at(-1),q=m.reqs?.[id];
      if(last?.id&&last.id!==prev.chat?.[id]?.at?.(-1)?.id)add(last.from==='p'?q?.accDrv:q?.pax,'chat','New trip message.','سفر کا نیا پیغام آیا ہے۔');
    }
    for(const [id,x] of Object.entries(m.support||{})){
      const last=x?.msgs?.at?.(-1);
      if(last?.id&&last.id!==prev.support?.[id]?.msgs?.at?.(-1)?.id)add(last.from==='a'?id:'@admin','support','New support message.','سپورٹ کا نیا پیغام آیا ہے۔');
    }
    for(const [id,x] of Object.entries(m.sos||{})){
      if(!x||prev.sos?.[id]?.status===x.status)continue;
      if(x.status==='active')add('@admin','sos','New SOS alert. Open the safety panel.','نیا ایمرجنسی الرٹ آیا ہے۔','safety');
      else if(prev.sos?.[id])add(x.user,'safety','Your SOS status has changed.','آپ کے ایمرجنسی الرٹ کی صورتحال بدل گئی ہے۔','safety');
    }
    for(const [id,u] of Object.entries(after.users||{})){
      const old=before.users?.[id];
      if(u?.driver?.status!==old?.driver?.status){
        if(u?.driver?.status==='pending')add('@admin','review','A driver application needs review.','ڈرائیور کی درخواست دیکھیں۔');
        else if(old&&u?.driver?.status)add(id,'driver','Your driver account status has changed.','ڈرائیور اکاؤنٹ کی صورتحال بدل گئی ہے۔');
      }
      const n=u?.notifs?.[0];
      if(old&&n?.id&&n.tk==='n_admin_t'&&!old.notifs?.some?.(i=>i.id===n.id))add(id,'notice','New message from FlyCaro.','فلائی کارو کا نیا پیغام۔','offers');
    }
    return events;
  }
  function wantsAlert(event,user,db){
    if(!user||user.suspended||user.prefs?.[event.pref]===false)return false;
    if(event.to!=='@drivers')return event.to===user.id;
    const d=user.driver,q=db.market?.reqs?.[event.request],v=d?.vehicle;
    if(!q||!d?.online||d.status!=='approved'||d.active||!v||q.pax===user.id||q.bad?.includes?.(user.id))return false;
    if((q.kind==='women'||q.wpref)&&user.gender!=='female')return false;
    if(q.kind==='pool'&&d.svc?.pool===false||d.svc?.women&&user.gender==='female'&&q.kind!=='women'&&!q.wpref)return false;
    const a=user.liveLoc,b=q.from;
    if(a&&b&&Math.hypot(a.x-b.x,a.y-b.y)>36)return false;
    if(q.kind==='van')return v.type==='van'&&(q.seats||1)<=(v.cap||12);
    if(v.type==='lux')return false;
    return v.type==='van'?q.veh==='xl':v.cat===q.veh||v.cat==='xl'&&['comfort','go'].includes(q.veh)||v.cat==='comfort'&&q.veh==='go';
  }
  return{rideAlerts,wantsAlert,isObj,clone,same,diff,applyDiff,unionById,mergeChats,mergeMarket,getPath,setPath,applyAdminPatch,stripPrivate,restorePrivate,PRIVATE_DOCS,hash};
});
