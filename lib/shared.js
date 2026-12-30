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

  return{isObj,clone,same,diff,applyDiff,unionById,mergeChats,mergeMarket,getPath,setPath,applyAdminPatch,stripPrivate,restorePrivate,PRIVATE_DOCS,hash};
});
