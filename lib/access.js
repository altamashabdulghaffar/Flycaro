'use strict';
const server=typeof module==='object'&&!!module.exports;
const SH=server?require('./shared'):window.FLYCARO_SHARED;
const role=server?require('./phone').role:u=>u.mode;
const {PAX,ADM}=server?require('./store'):{PAX:'flycaro_pax_v1',ADM:'flycaro_admin_v1'};
const approved=u=>role(u)==='driver'&&u.driver?.status==='approved'&&!u.suspended;
const eligible=(u,q)=>approved(u)&&(!(q.kind==='women'||q.wpref)||u.gender==='female');
const member=(u,k)=>u.gender==='female'&&Array.isArray(u.communities)&&u.communities.includes(k);
const fields=(obj,names)=>Object.fromEntries(names.split(' ').filter(k=>obj?.[k]!==undefined).map(k=>[k,obj[k]]));
const driverFor=(m,id)=>m.reqs?.[id]?.accDrv;
const participant=(m,k,id)=>m.reqs?.[k]?.pax===id||driverFor(m,k)===id;
const safeKey=k=>typeof k==='string'&&/^[a-zA-Z0-9:._-]{1,160}$/.test(k)&&!(k in Object.prototype)&&k!=='prototype';

function appView(store,key,user){
  if(key===ADM){
    const v=store.view(key,false);
    return {settings:fields(v.settings,'commission minBal bookingFee cancelFee surge fareMult svcOff maint banner promos promoOff plans supportPhone hiddenMsgs commAuto poolMin poolWait poolRadius realMap'),hasAdmins:v.hasAdmins,anyTfa:v.anyTfa};
  }
  const db=store.S().v[PAX]||{},m=db.market||{};
  const out={users:{},market:{},gchat:{},session:user?.id||null};
  if(!user)return out;
  const id=user.id,d=approved(user),ref='u:'+id;
  out.users[id]=user;
  const peer=uid=>{
    const u=db.users[uid];
    if(!u||uid===id)return;
    out.users[uid]=fields(u,'id name mode gender avatarS');
  };
  for(const u of Object.values(db.users)){
    if(u.id===id||u.suspended)continue;
    if(!d&&approved(u)&&u.driver.online&&!u.driver.active&&u.liveLoc&&Date.now()-u.liveLoc.ts<120000){
      const {x,y,ts}=u.liveLoc;
      if(Number.isFinite(x)&&Number.isFinite(y))out.users[u.id]={id:u.id,mode:'driver',gender:u.gender,
        driver:{status:'approved',online:true,vehicle:fields(u.driver.vehicle,'type cat')},
        liveLoc:{x:Math.round(x*4)/4,y:Math.round(y*4)/4,ts}};
    }
    const shared=(user.communities||[]).filter(k=>member(user,k)&&member(u,k));
    if(shared.length){peer(u.id);out.users[u.id].communities=shared}
  }
  const show=(k,filter,project=x=>x)=>{
    const col=out.market[k]={};
    for(const [key,x] of Object.entries(m[k]||{}))if(x&&filter(x,key))col[key]=project(x);
  };
  show('reqs',q=>q.pax===id||eligible(user,q)&&(q.status==='open'&&user.driver.online||q.accDrv===id||m.offers?.[q.id+':'+id]),q=>{
    if(q.pax===id)return q;
    peer(q.pax);const {pin,...rest}=q;return rest;
  });
  for(const q of Object.values(out.market.reqs)){
    if(q.status!=='accepted'||!participant(m,q.id,id))continue;
    const other=q.pax===id?q.accDrv:q.pax;
    if(db.users[other]){
      peer(other);
      out.users[other].phone=db.users[other].phone;
    }
  }
  show('offers',o=>o.drv===id||m.reqs?.[o.req]?.pax===id);
  show('rides',(x,k)=>participant(m,k,id));
  show('chat',(x,k)=>participant(m,k,id));
  show('sos',x=>x.user===id);
  show('support',(x,k)=>k===id);
  show('payreq',x=>x.drv===id);
  show('routes',r=>r.drv===id||!r.womenOnly||user.gender==='female');
  show('seats',x=>x.pax===id||x.drv===id);
  show('lux',()=>true);
  show('rent',x=>x.owner===id||x.pax===id);
  show('posts',x=>x.pax===id||d,x=>{peer(x.pax);return x});
  show('bids',x=>x.drv===id||m.posts?.[x.post]?.pax===id);
  show('pools',x=>x.pax===id||(!d&&(!x.wpref||user.gender==='female')&&Object.values(m.pools||{}).some(p=>p.pax===id&&(p.status==='waiting'||p.mates?.includes(x.id)))));
  show('cnets',x=>x.admin===ref||x.status==='on'&&user.gender==='female');
  show('crides',x=>member(user,x.net));
  show('creq',x=>x.owner===ref||x.who===ref);
  for(const [k,arr] of Object.entries(db.gchat||{}))if(member(user,k)){
    out.gchat[k]=arr;
    for(const msg of arr)if(msg.from?.startsWith('u:'))peer(msg.from.slice(2));
  }
  return out;
}

function checkedBody(text){
  return JSON.parse(text,(key,v)=>{
    if(['__proto__','prototype','constructor'].includes(key))throw Error('invalid key');
    if(typeof v==='string'&&/["<>]/.test(v)&&/^(id|drv|pax|owner|who|avatarS?|plate|cat|key|by|from|color|icon|photo|selfie|cnicf|cnicb|lic|reg)$/i.test(key))throw Error('invalid field');
    return v;
  });
}
function check(ok){if(!ok)throw Error('Invalid change')}
function appWrite(store,user,ops){
  const db=store.S().v[PAX],m=db.market||{},id=user.id,d=approved(user);
  check(Array.isArray(ops)&&ops.length<5000);
  for(const [type,path] of ops){
    check(['s','d','u','r'].includes(type)&&Array.isArray(path)&&path.length&&path.length<30&&path.every(safeKey));
    if(path[0]==='users')check(path[1]===id);
  }
  const before=appView(store,PAX,user),next=SH.applyDiff(SH.clone(before),ops);
  if(next.gone?.includes(id)){store.write(PAX,{gone:[id]},{admin:false});return}
  const u=next.users[id];
  check(SH.isObj(u)&&u.id===id&&Array.isArray(u.trips)&&Array.isArray(u.communities));
  for(const k of ['phone','gender','mode','cnic','created','admApplied','suspended','wallet','ref','womenVerified'])u[k]=user[k];
  u.rev=(+user.rev||0)+1;u.lastSeen=Date.now();u.defPay='cash';
  delete u.demo;delete u.demoKey;delete u.demoBike;delete u.demoDriver;
  if(role(user)!=='driver')delete u.driver;
  else if(u.driver){
    check(SH.isObj(u.driver));
    const old=user.driver;
    u.driver.bal=old?.bal||0;
    if(!d&&u.driver.status==='approved')u.driver.status=old?.status||'pending';
    if(d&&(!SH.same(old.docs,u.driver.docs)||!SH.same(old.vehicle,u.driver.vehicle)))u.driver.status='pending';
    if(u.driver.status==='pending')u.driver.review='admin';
    if(u.driver.status!=='approved')u.driver.online=false;
  }
  const market={},gchat={};
  for(const [col,records] of Object.entries(next.market||{})){
    if(!SH.isObj(records))continue;
    for(const [k,x] of Object.entries(records)){
      if(SH.same(before.market[col]?.[k],x))continue;
      check(safeKey(k));
      const prev=m[col]?.[k],q=m.reqs?.[k],ref='u:'+id;
      const own=field=>x[field]===id&&(!prev||prev[field]===id);
      let value=x,ok=false;
      if(col!=='chat')check(SH.isObj(x)&&x.id===k);
      switch(col){
        case 'reqs':{
          ok=role(user)==='passenger'&&own('pax')&&x.pay==='cash'&&Number.isFinite(x.fare)&&x.fare>=0&&x.from&&x.to;
          if(x.status==='open')check(u.trips.some(t=>t.id===k&&t.status==='searching'));
          if(x.kind==='women'||x.wpref)check(user.gender==='female'&&user.womenVerified);
          if(x.status==='accepted'){
            const o=m.offers?.[x.accOffer];
            check(o&&eligible(db.users[o.drv]||{},x)&&o.req===k&&o.drv===x.accDrv&&['sent','won'].includes(o.status)&&/^\d{4}$/.test(x.pin));
            check(!Object.values(m.reqs||{}).some(other=>other.id!==k&&other.status==='accepted'&&other.accDrv===x.accDrv&&!['completed','cancelled'].includes(m.rides?.[other.id]?.phase)));
            if(prev?.status==='accepted')check(x.accDrv===prev.accDrv&&x.pin===prev.pin);
          }else if(x.status==='open'){delete x.accDrv;delete x.accOffer;delete x.pin}
          else {check(['cancelled','done'].includes(x.status));x.accDrv=prev?.accDrv}
          break;
        }
        case 'offers':{
          const r=m.reqs?.[x.req];
          ok=r&&eligible(user,r)&&own('drv')&&k===x.req+':'+id&&SH.isObj(x.info)&&Number.isFinite(x.price)&&x.price>0;
          if(x.status==='sent')check(r?.status==='open'&&user.driver?.online&&user.driver.bal>=(store.adminDoc().settings?.minBal??200));
          if(x.status==='won')check(r?.accOffer===k);
          break;
        }
        case 'rides':{
          ok=d&&q?.status==='accepted'&&q.accDrv===id&&x.drv===id&&m.offers?.[q.accOffer]?.price===x.fare;
          const phase=prev?.drv===id?prev.phase:'to_pickup';
          check(x.phase===phase||({to_pickup:['arrived','cancelled'],arrived:['cancelled'],ongoing:['completed','cancelled']})[phase]?.includes(x.phase));
          if(phase==='ongoing'&&x.phase==='completed')u.driver.bal-=Math.round(x.fare*(store.adminDoc().settings?.commission??10)/100);
          break;
        }
        case 'chat':{
          check(Array.isArray(x)&&participant(m,k,id));
          const from=q.pax===id?'p':'d';
          value=x.filter(a=>!prev?.some(z=>z.id===a.id)).map(a=>{
            check(a.from===from&&safeKey(a.id)&&typeof a.text==='string');
            return {id:a.id,from,text:a.text.slice(0,2000),ts:Date.now()};
          });
          ok=true;break;
        }
        case 'support':ok=k===id&&own('user');break;
        case 'sos':ok=own('user');x.phone=user.phone;x.name=user.name;x.status=x.status==='resolved'?'resolved':prev?.status||'active';x.log=prev?.log||[];break;
        case 'routes':ok=d&&own('drv');break;
        case 'lux':ok=d&&own('owner');break;
        case 'posts':ok=own('pax');break;
        case 'seats':{
          const route=m.routes?.[x.route];
          if(!prev){
            check(route?.status==='on'&&route.drv===x.drv&&own('pax')&&x.pay==='cash');
            check(!route.womenOnly||user.gender==='female'&&user.womenVerified);
            const taken=Object.values(m.seats||{}).filter(b=>b.route===x.route&&b.day===x.day&&b.status!=='cancelled').reduce((s,b)=>s+b.seats,0);
            check(Number.isInteger(x.seats)&&x.seats>0&&x.seats+taken<=route.seats);
            ok=true;
          }else ok=(own('pax')&&x.status==='cancelled'||d&&own('drv'))&&x.seats===prev.seats&&x.pax===prev.pax&&x.drv===prev.drv&&x.route===prev.route;
          break;
        }
        case 'rent':ok=own('pax')||d&&prev&&own('owner')&&x.pax===prev.pax;break;
        case 'bids':ok=d&&own('drv')||prev&&m.posts?.[prev.post]?.pax===id&&x.drv===prev.drv;break;
        case 'pools':ok=own('pax')||prev&&before.market.pools?.[k]&&x.pax===prev.pax;break;
        case 'cnets':ok=x.admin===ref&&(!prev||prev.admin===ref);x.status=prev?.status||'pending';break;
        case 'crides':ok=x.by===ref&&(!prev||prev.by===ref)&&member(user,x.net);break;
        case 'creq':ok=x.who===ref&&(!prev||prev.who===ref)||prev&&prev.owner===ref&&x.owner===ref;break;
        default:continue;
      }
      check(ok);
      if(col!=='chat')value.upd=Date.now();
      (market[col]??={})[k]=value;
    }
  }
  for(const [k,list] of Object.entries(next.gchat||{})){
    if(!member(user,k)||!safeKey(k)||!Array.isArray(list))continue;
    gchat[k]=list.filter(x=>x.from==='u:'+id&&safeKey(x.id)&&!db.gchat?.[k]?.some(y=>y.id===x.id));
  }
  store.write(PAX,{users:{[id]:u},market,gchat},{admin:false});
}

function startRide(store,user,b){
  const m=store.S().v[PAX]?.market,q=m?.reqs?.[b.id],ride=m?.rides?.[b.id];
  if(!user||!approved(user)||q?.status!=='accepted'||q.accDrv!==user.id||ride?.drv!==user.id||ride.phase!=='arrived'||!/^\d{4}$/.test(b.code)||q.pin!==b.code)return false;
  const record=SH.clone(user);
  if(record.driver.active?.id===b.id){record.driver.active.phase='ongoing';record.driver.active.progress=0}
  record.rev=(user.rev||0)+1;
  store.write(PAX,{users:{[user.id]:record},market:{rides:{[b.id]:{...ride,phase:'ongoing',progress:0,upd:Date.now()}}}},{admin:false});
  return true;
}
// A shared trip is available only while the passenger explicitly allows it.
function sharedTrip(store,token){
  if(!/^[a-f0-9]{40}$/.test(token))return null;
  const db=store.S().v[PAX];
  for(const u of Object.values(db?.users||{})){
    if(u.suspended||!Array.isArray(u.trips))continue;
    const t=u.trips.find(x=>x?.liveShare&&x.shareToken===token&&Date.now()-x.shareAt<86400000);
    if(!t||!['arriving','arrived','ongoing'].includes(t.status))continue;
    const ride=db.market?.rides?.[t.id];
    if(!ride||['completed','cancelled'].includes(ride.phase)||ride.drv!==t.realDrv)continue;
    const point=p=>fields(p,'x y lat lng en ur ts');
    const tr=fields(t,'kind status veh min etaMin progress code');
    tr.from=point(t.from);tr.to=point(t.to);
    tr.drv=fields(t.drv,'en ur car plate');
    tr.stops=(t.stops||[]).map(point);
    if(ride.loc&&Date.now()-ride.loc.ts<30000)tr.driverLoc=point(ride.loc);
    return {tr,u:{name:u.name.split(' ')[0]}};
  }
  return null;
}
const access={appView,appWrite,checkedBody,startRide,sharedTrip};
if(server)module.exports=access;
else window.FLYCARO_PRACTICE_RULES=access;
