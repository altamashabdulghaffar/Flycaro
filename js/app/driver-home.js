'use strict';
/* ---------- driver home & requests ---------- */
const BOT_NAMES=['Sana Khan','Usman Ali','Hira Baig','Ahmed Raza','Maryam Siddiqui','Bilal Sheikh','Ayesha Malik','Hamza Qureshi','Zainab Hussain','Saad Mirza','Laiba Javed','Omar Farooq'];
function dReqs(){
  const u=U(),d=D(),here=drvLoc();if(!d||!d.online||!here)return[];const now=Date.now(),M=mk(),hid=d.hidden||[],out=[];
  for(const id in M.reqs){const r=M.reqs[id];if(r.status!=='open'||r.pax===u.id||!DB.users[r.pax]||isDemoAccount(DB.users[r.pax])||now-r.upd>15*60e3||hid.includes(id)||(r.bad||[]).includes(u.id))continue;if(isLux(d)||dist(here,r.from)>35)continue;if(r.kind==='van'){if(!isVan(d)||(r.seats||1)>(d.vehicle.cap||12))continue}else if(!drvServes(d.vehicle,r.veh))continue;if((r.kind==='women'||r.wpref)&&u.gender!=='female')continue;const sv=dSvc(d);if(r.kind==='pool'&&sv.pool===false)continue;if(sv.women&&u.gender==='female'&&!(r.kind==='women'||r.wpref))continue;out.push({...r,real:true})}
  return out.sort((a,b)=>b.ts-a.ts);
}
function myOfferFor(r){const u=U();if(r.real){const o=mk().offers[r.id+':'+u.id];return o&&o.status==='sent'?o:null}return r.myOffer||null}
function reqCard(r){
  const loc=drvLoc(),away=loc?roadKm(loc,r.from):null,mo=myOfferFor(r),f=r.fare,pay=r.pay==='cash'?t('pay_cash'):r.pay==='wallet'?t('pay_wallet'):t('de_app');
  const left=r.real?null:Math.max(0,Math.round((r.exp-Date.now())/1000));
  return `<div class="reqcard ${r.real?'live':''}" data-req="${r.id}"><div class="row"><span class="avatar sm">${esc(initials(r.paxName))}</span><div class="grow"><div class="b small ell">${esc(r.paxName)} ${r.real?`<span class="badge solid" style="padding:0 7px;font-size:10.5px"><span class="bdot" style="animation:blink 1.2s infinite"></span>${esc(t('d_live'))}</span>`:''}</div><div class="tiny muted">★ ${rFmt(r.paxRating)} · ${esc(t('rides_n',{n:NUM(r.paxRides||0)}))}</div></div><div style="text-align:end"><div class="b" style="font-size:19px">${money(f)}</div><div class="tiny muted">${esc(pay)}</div></div></div>
   <div class="chips mt8" style="gap:6px">${r.paxN>1?`<span class="badge ok">${ic('users','xs')}${esc(t('pool_pax_n',{n:r.paxN}))}</span>`:''}${away!=null?`<span class="badge gray">${ic('pin','xs')}${esc(t('d_away',{n:away.toFixed(1)}))}</span>`:''}<span class="badge gray">${ic('route','xs')}${esc(t('km',{n:(+r.km).toFixed(1)}))} · ${esc(durTxt(r.min))}</span>${r.kind==='women'?`<span class="badge" style="background:#FDE7F1;color:#C8246E">${ic('woman','xs')}${esc(t('cat_women'))}</span>`:''}${r.kind==='van'?`<span class="badge blue">${ic('van','xs')}${esc(t('cat_van'))}</span>`:''}${r.kind==='pool'?`<span class="badge ok">${ic('route','xs')}${esc(t('d_pool',{n:r.seats||1}))}</span>`:''}${r.wpref?`<span class="badge" style="background:#FDE7F1;color:#C8246E">${ic('woman','xs')}${esc(t('d_wpref'))}</span>`:''}${(r.stops||[]).length?`<span class="badge">${esc(t('stops_n',{n:r.stops.length}))}</span>`:''}</div>${r.kind==='van'?`<div class="tiny muted mt8">${ic('van','xs')} ${esc(vvn(r.van))} · ${esc(t('d_van_info',{n:r.seats||1,p:t('vp_'+(r.purpose||'other'))}))}${r.round?' · '+esc(t('d_round')):''}${r.wait?' · '+esc(t('d_wait_h',{n:r.wait})):''}</div>`:''}
   <div class="rt sm mt8"><div class="rw"><span class="dt"></span><div class="grow small b ell">${esc(pn(r.from))}</div></div>${(r.stops||[]).map((s,i)=>`<div class="rw"><span class="sn">${i+1}</span><div class="grow small ell">${esc(pn(s))}</div></div>`).join('')}<div class="rw"><span class="sq"></span><div class="grow small b ell">${esc(pn(r.to))}</div></div></div>
   ${left!=null&&!mo?`<div class="prog mt8 ${left<10?'warn':''}"><i style="width:${Math.round(100*left/45)}%"></i></div>`:''}
   ${mo?`<div class="banner info mt8" style="align-items:center">${ic('clock','sm')}<div class="grow"><b>${esc(t('d_sent',{a:money(mo.price)}))}</b><div class="tiny">${esc(t('d_sent_s'))}</div></div><button class="btn xs line" data-a="dWithdraw" data-id="${r.id}">${esc(t('d_withdraw'))}</button></div>`
     :`<div class="row mt12" style="gap:6px"><button class="btn xs line" data-a="dSkip" data-id="${r.id}">${esc(t('d_skip'))}</button><button class="btn sm ok grow" data-a="dOffer" data-id="${r.id}" data-p="${f}">${ic('check','xs')}${esc(t('d_accept',{a:money(f)}))}</button></div>
       <div class="row mt8" style="gap:6px;flex-wrap:wrap"><span class="tiny muted">${esc(t('d_counter_l'))}:</span>${[20,50,100].map(v=>`<button class="chip" data-a="dOffer" data-id="${r.id}" data-p="${f+v}" style="padding:5px 10px;font-size:12.5px">${esc(t('d_offer',{a:money(f+v)}))}</button>`).join('')}</div>`}</div>`;
}
function dStats(d){const s0=new Date();s0.setHours(0,0,0,0);const td=(d.history||[]).filter(h=>h.status==='completed'&&h.ts>=s0.getTime());return{earn:td.reduce((a,h)=>a+h.earn,0),rides:td.length,acc:d.shown?Math.min(100,Math.round(100*(d.offered||0)/d.shown)):null}}
SC.dhome=()=>{
  const u=U(),d=D();if(!d||d.status!=='approved')return SC.dpending();if(isLux(d))return SC.dlux();
  const loc=drvLoc(),center=loc||PL.gulshan,reqs=d.online&&!d.active&&loc?dReqs():[];trackShown(d,reqs);const st=dStats(d);
  const mapc=`<div class="mapcard" style="height:${d.online?170:200}px">${mapBox({pts:[{x:center.x-2.6,y:center.y-1.4},{x:center.x+2.6,y:center.y+1.4}],marks:loc?[{kind:'minicar',id:'dcarH',vt:vtOf((d.vehicle||{}).cat||'go'),x:loc.x,y:loc.y,a:loc.heading||0}]:[],aspect:2.2,cw:420,minW:5.5},'','height:100%','dmap')}<span class="mapchip" style="top:12px;inset-inline-start:12px"><span class="badge ${d.online&&loc?'ok':'gray'} live" style="padding:0;background:none"><span class="bdot"></span></span>${esc(loc?pn(loc):t('loc_finding'))}</span></div>`;
  let main='';
  if(d.active)main=`<button class="livecard" data-a="nav" data-to="dtrip"><span class="ui">${ic('nav')}</span><span class="grow"><span class="b" style="display:block">${esc(d.active.phase==='ongoing'?t('dt_drop',{p:pn(d.active.to)}):t('dt_pick',{n:d.active.paxName.split(' ')[0]}))}</span><span class="small" style="opacity:.9">${money(d.active.fare)} · ${esc(pn(d.active.from))}</span></span>${ic('chev','flip')}</button>`;
  else if(!d.online)main=`<div class="card center" style="padding:22px"><span class="ic lg" style="margin:0 auto">${ic('car','lg')}</span><div class="h3 mt12">${esc(t('d_off_h'))}</div><p class="small muted mt4">${esc(t('d_off_s'))}</p><button class="btn ok mt16" data-a="dOnline">${ic('bolt','sm')}${esc(t('d_go_on'))}</button></div>`;
  else main=`<div class="sec" style="margin-top:4px"><h2>${esc(t('d_reqs'))}</h2>${reqs.length?`<span class="badge solid">${reqs.length}</span>`:''}</div>${reqs.length?`<div class="col" style="gap:10px">${reqs.map(reqCard).join('')}</div>`:`<div class="card flat center small muted row" style="justify-content:center;gap:8px;padding:22px"><span style="width:14px;height:14px;border:2px solid var(--brand);border-top-color:transparent;border-radius:50%;display:inline-block;animation:spin .8s linear infinite"></span>${esc(t('d_wait'))}</div>`}`;
  return{tab:'dhome',html:`<div class="scr">
   <header class="homehead dhead"><button class="row grow" data-a="tab" data-id="dprof" style="text-align:start;min-width:0;gap:9px"><span class="avatar" ${u.avatar?`style="background-image:url(${u.avatar})"`:''}>${u.avatar?'':esc(initials(u.name))}</span><span class="grow" style="min-width:0"><span class="b ell" style="display:block;font-size:16.5px;line-height:1.2">${esc(firstName())}</span><span class="tiny muted ell" style="display:block;margin-top:2px"><b style="color:#F59E0B">★</b> ${rFmt2(d.rating)} · ${d.rating?esc(t('rides_n',{n:NUM(drvRides(d))})):esc(greeting())}</span></span></button>
    <button class="onpill ${d.online?'on':''}" data-a="${d.online?'dOffline':'dOnline'}" role="switch" aria-checked="${!!d.online}"><span class="k"></span>${esc(t(d.online?'d_online':'d_offline'))}</button>
    ${bellBtn()}<button class="iconbtn" data-a="sosOpen" aria-label="${esc(t('sos_h'))}" style="color:var(--bad)">${ic('alert')}</button></header>
   <div class="scroll"><div class="grid3"><div class="stat"><b class="num" style="font-size:16px">${money(st.earn)}</b><span class="tiny muted">${esc(t('d_earn_today'))}</span></div><div class="stat"><b>${st.rides}</b><span class="tiny muted">${esc(t('d_rides_today'))}</span></div><div class="stat"><b>${accTxt(st.acc)}</b><span class="tiny muted">${esc(t('d_acc'))}</span></div></div>
    ${annBanner()}${docBanner(d)}${topupBanner(d)}${liveBanner()}<div class="mt12">${mapc}</div><div class="mt12">${main}</div></div></div>`};
};
A.dOnline=()=>{const d=D();if(docsExpired(d)){toast(t('dx_block'),{icon:'alert'});go('ddocs');return}if(needTopup(d)){toast(t('tp_need_h',{a:money(MIN_BAL)}),{icon:'wallet'});go('dtopup');return}if(!drvLoc()){LIVE.watch=null;startLive(true);toast(t('loc_off_h'),{icon:'locate',ms:5000});return}d.online=true;S.nextBot=Date.now()+2500;save();render();toast(t('d_on_toast'),{icon:'bolt'});ensureDriverLoop()};
A.dOffline=()=>{const d=D();if(d.active){toast(t('have_active'),{icon:'alert'});return}d.online=false;S.botReqs=[];const u=U(),M=mk();for(const k in M.offers){const o=M.offers[k];if(o.drv===u.id&&o.status==='sent'){o.status='withdrawn';o.upd=Date.now()}}save();saveNow();render();toast(t('d_off_toast'),{icon:'info'})};
function findReq(id){return dReqs().find(r=>r.id===id)||null}
A.dOffer=d=>{
  const u=U(),dv=D(),r=findReq(d.id);if(!r){render();return}if(needTopup(dv)){toast(t('tp_need_h',{a:money(MIN_BAL)}),{icon:'wallet'});go('dtopup');return}const loc=drvLoc();if(!loc){toast(t('loc_off_h'),{icon:'locate'});return}const price=+d.p,eta=Math.max(2,Math.round(roadKm(loc,r.from)*2.2));dv.sent=(dv.sent||0)+1;if(!(dv.offIds||[]).includes(r.id)){dv.offIds=(dv.offIds||[]).concat(r.id).slice(-300);dv.offered=(dv.offered||0)+1}
  if(r.real){const k=r.id+':'+u.id;mk().offers[k]={id:k,req:r.id,drv:u.id,price,eta,info:{name:u.name,car:drvCarName(dv),plate:dv.vehicle.plate,r:dv.rating?+(+dv.rating).toFixed(1):null,n:drvRides(dv),g:u.gender,av:u.avatarS||null,cat:dv.vehicle.cat||'go',loc:{x:loc.x,y:loc.y,lat:loc.lat,lng:loc.lng,acc:loc.acc,heading:loc.heading,ts:loc.ts||Date.now()}},status:'sent',ts:Date.now(),upd:Date.now()};saveNow()}
  else{r.myOffer={price,ts:Date.now()};r.decideAt=Date.now()+2200+Math.random()*2200;r.exp=Math.max(r.exp,Date.now()+15000);save()}
  render();
};
A.dWithdraw=d=>{const u=U(),r=findReq(d.id);if(!r)return;if(r.real){const o=mk().offers[r.id+':'+u.id];if(o){o.status='withdrawn';o.upd=Date.now();saveNow()}}else{r.myOffer=null}render()};
A.dSkip=d=>{const dv=D();dv.hidden=(dv.hidden||[]).concat(d.id).slice(-60);save();render()};
function startDriverTrip(r,price){
  const d=D(),u=U(),loc=drvLoc();
  d.won=(d.won||0)+1;
  d.active={id:r.id,real:!!r.real,pax:r.pax||null,paxName:r.paxName,paxRating:r.paxRating,from:r.from,to:r.to,stops:r.stops||[],veh:r.veh,kind:r.kind,seats:r.seats||1,van:r.van||null,wpref:!!r.wpref,fare:price,pay:r.pay,km:r.km,min:r.min,phase:'to_pickup',progress:0,acceptedAt:Date.now(),pin:r.real?null:String(1000+Math.floor(Math.random()*9000)),chat:[],
    pathA:roadPath(loc,r.from,r.id+'d'),pathB:routePath(r.from,r.stops||[],r.to,r.id)};
  if(dist(loc,r.from)<.35)d.active.pathA=[{x:loc.x,y:loc.y},{x:r.from.x,y:r.from.y}];
  S.botReqs=(S.botReqs||[]).filter(b=>b.id!==r.id);
  if(r.real){mk().rides[r.id]={id:r.id,drv:u.id,phase:'to_pickup',progress:0,fare:price,upd:Date.now()};saveNow()}else save();
  notify('ride','d_won','n_dwon_b',{n:{en:r.paxName,ur:r.paxName},a:money(price)},{n:'dtrip'},true);toast(t('d_won'),{icon:'check'});beep();S.tab='dhome';reset('dhome');go('dtrip');
}
function rideWrite(){const d=D(),a=d&&d.active;if(!a||!a.real)return;const M=mk(),rr=M.rides[a.id]||{id:a.id,drv:U().id},l=drvLoc();Object.assign(rr,{phase:a.phase,progress:+(a.progress||0).toFixed(3),fare:a.fare,loc:l?{x:l.x,y:l.y,lat:l.lat,lng:l.lng,acc:l.acc,heading:l.heading,speed:l.speed,ts:l.ts||Date.now()}:null,upd:Date.now()});M.rides[a.id]=rr}
/* ---------- driver background loop ---------- */
function ensureDriverLoop(){if(!S.timers.drv)S.timers.drv=setInterval(driverTick,500)}
function driverSync(){
  const u=U(),d=D();if(!d||d.status!=='approved')return;const M=mk();
  if(!d.active){
    for(const k in M.offers){const o=M.offers[k];if(o.drv!==u.id||o.status!=='sent')continue;const r=M.reqs[o.req];if(!r)continue;
      if(r.status==='accepted'&&r.accOffer===k){o.status='won';o.upd=Date.now();startDriverTrip({...r,real:true},o.price);return}
      if(r.status!=='open'){o.status='lost';o.upd=Date.now();saveNow();toast(t(r.status==='cancelled'?'d_pax_cxl':'d_lost'),{icon:'info'})}}
  }else if(d.active.real){
    const r=M.reqs[d.active.id];
    if(r&&r.status==='cancelled'){d.history.unshift({id:d.active.id,ts:Date.now(),pax:d.active.paxName,from:d.active.from,to:d.active.to,fare:d.active.fare,earn:0,comm:0,pay:d.active.pay,status:'cancelled',by:'pax',km:d.active.km,real:true});d.active=null;save();notify('ride','d_pax_cxl','n_dpaxcxl_b',{},null,true);toast(t('d_pax_cxl'),{icon:'alert'});const c=cur();if(c.n==='dtrip'){S.stack=[{n:'dhome',p:{}}];render()}return}
  }
  const c=cur();if(c.n==='dhome'&&!S.sheet)render();
}
function driverTick(){if(document.hidden&&(S.hidD=(S.hidD||0)+1)%2)return;
  const u=U();if(!u||u.mode!=='driver'){return}const d=D();if(!d||d.status!=='approved')return;const now=Date.now(),c=cur();
  if(d.online)d.onlineSec=(d.onlineSec||0)+.5;
  docReminderTick(now);
  if(isLux(d)){driverServiceSync();return}
  S.botReqs=[];
  const a=d.active;
  if(a){
    if(!a.real&&a.phase==='to_pickup'&&a.progress<1){a.progress=Math.min(1,a.progress+.5/20)}
    else if(!a.real&&a.phase==='ongoing'&&a.progress<1){a.progress=Math.min(1,a.progress+.5/30)}
    /* real rides: progress comes from the phone's GPS (distance left to the pickup or destination) */
    if(a.real&&(a.phase==='to_pickup'||a.phase==='ongoing')){const l=drvLoc(),tg=a.phase==='to_pickup'?a.from:a.to;
      if(l&&tg&&tg.x!=null){const rem=dist(l,tg)*1.25,tot=Math.max(rem,a.phase==='ongoing'?(a.km||rem):(a.pickKm=a.pickKm||rem));a.progress=rem<.25?1:tot>0?clamp(1-rem/tot,0,1):0}}
    if(a.phase==='arrived'){const w=$('#dwait');if(w)w.textContent=t('dt_waiting',{t:durClock((now-(a.arrivedAt||now))/1000)})}
    if(a.real&&now-(S.lastRideW||0)>900){S.lastRideW=now;rideWrite();saveNow()}else if(!a.real&&now-(S.lastSave||0)>2000){S.lastSave=now;save()}
    paintDriver();
    if(a.real)driverSync();
    if(a.phase==='to_pickup'&&a.progress>=1&&!a.reachedToast){a.reachedToast=1;toast(t('dt_reach'),{icon:'pin'});if(c.n==='dtrip'&&!S.sheet)render()}
    if(a.phase==='ongoing'&&a.progress>=1&&!a.destToast){a.destToast=1;if(c.n==='dtrip'&&!S.sheet)render()}
    return;
  }
  if(!d.online)return;
  if(c.n==='dhome'&&!S.sheet&&now-(S.lastDhR||0)>1500){S.lastDhR=now;driverSync()}
}
function dPath(a){return a.phase==='to_pickup'?a.pathA:a.pathB}
function paintDriver(){const d=D(),a=d&&d.active;if(!a)return;const c=cur();if(c.n!=='dtrip')return;const path=dPath(a);if(!path||path.length<2)return;const l=a.real&&drvLoc(),p=l?{x:l.x,y:l.y,a:l.heading||0}:pointAt(path,a.phase==='arrived'?1:a.progress);
  const car=$('#dcarT');if(car)car.setAttribute('transform',`translate(${p.x} ${p.y})`+(car.dataset.k?` scale(${car.dataset.k})`:''));const r=$('#dcarTr');if(r)r.setAttribute('transform',`rotate(${p.a+90})`);
  const done=$('#doneline');if(done&&a.phase==='ongoing')done.setAttribute('points',subPath(path,a.progress).map(q=>q.x+','+q.y).join(' '));
  const left=$('#dleft');if(left){const target=a.phase==='to_pickup'?a.from:a.to,rr=l&&target?liveRoute(l,target):null,km=rr?rr.km:l&&target?Math.max(.1,dist(l,target)*1.25):(a.phase==='to_pickup'?polyLen(a.pathA)*1.3:a.km)*(1-a.progress);left.textContent=t('dt_left',{km:t('km',{n:km.toFixed(1)}),m:durTxt(Math.max(1,rr?rr.min:km*2.4))})}
  const np=$('.tl .ts.nextp');if(np)np.style.setProperty('--p',Math.round((a.progress||0)*100));
}
/* ---------- driver trip ---------- */
SC.dtrip=()=>{
  const d=D(),a=d&&d.active;if(!a)return{html:'<div class="scr"></div>',mount:()=>setTimeout(()=>{if(cur().n==='dtrip')reset('dhome')},0)};
  const path=dPath(a),live=a.real&&drvLoc(),p=live?{x:live.x,y:live.y,a:live.heading||0}:pointAt(path,a.phase==='arrived'?1:a.progress),first=a.paxName.split(' ')[0];
  const navTo=a.phase==='to_pickup'?a.from:a.to,navLL=navTo?ptLL(navTo):null;S.dNavUrl=navLL?'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+navLL.lat.toFixed(6)+','+navLL.lng.toFixed(6):null;
  const marks=[{kind:'from',x:a.from.x,y:a.from.y}];if(a.phase!=='to_pickup'){(a.stops||[]).forEach((s,i)=>marks.push({kind:'stop',n:i+1,x:s.x,y:s.y}));marks.push({kind:'to',x:a.to.x,y:a.to.y})}
  marks.push({kind:'car',id:'dcarT',vt:vtOf((d.vehicle||{}).cat||({bike:'bike',rickshaw:'rickshaw',van:'xl'}[(d.vehicle||{}).type]||'go')),x:p.x,y:p.y,a:p.a});
  const map=mapBox({pts:path,route:path,done:a.phase==='ongoing'?subPath(path,a.progress):null,marks,aspect:1.5,cw:420,pad:.3,minW:5,flow:true},'','height:100%','dtrip'+a.phase);
  const stepI=a.phase==='ongoing'?1:0;
  const title=a.phase==='to_pickup'?t('dt_pick',{n:first}):a.phase==='arrived'?t('dt_wait',{n:first}):t('dt_drop',{p:pn(a.to)});
  let act='';
  if(a.phase==='to_pickup')act=`<button class="btn ok" data-a="dArrive">${ic('pin','sm')}${esc(t('dt_arrived'))}</button><button class="btn ghost" data-a="dCancel" style="color:var(--bad)">${esc(t('dt_cancel'))}</button>`;
  else if(a.phase==='arrived')act=`<div class="card flat" style="background:var(--tint);border-color:var(--tint2)"><div class="b small" style="color:var(--brand-text)">${esc(t('dt_pin_h'))}</div><div class="tiny muted">${esc(t('dt_pin_s',{n:first}))}</div>
     <div class="otp mt12" id="dpin">${[0,1,2,3].map(i=>`<input inputmode="numeric" maxlength="1" data-i="dpind" data-x="${i}" aria-label="${i+1}">`).join('')}</div><div class="ferr center mt8" id="dpin-e" hidden>${esc(t('dt_pin_bad'))}</div>
     ${a.real?'':`<div class="tiny center mt8" style="color:var(--warn)">${ic('info','xs')} ${esc(t('dt_pin_demo',{p:a.pin}))}</div>`}</div>
     <button class="btn" data-a="dStart">${ic('bolt','sm')}${esc(t('dt_start'))}</button><button class="btn ghost" data-a="dCancel" style="color:var(--bad)">${esc(t('dt_cancel'))}</button>`;
  else act=`<button class="btn ${a.progress>=.85?'ok':''}" data-a="dComplete">${ic('check','sm')}${esc(t('dt_complete'))}</button>`;if(S.dNavUrl)act=`<a class="btn line" href="${S.dNavUrl}" target="_blank" rel="noopener" style="margin-bottom:8px">${ic('nav','sm')}${esc(t('dt_nav'))}</a>`+act;
  return{html:`<div class="scr split"><div class="mapcol" style="position:relative;flex:1;min-height:170px">${map}<div style="position:absolute;top:12px;inset-inline-start:12px;inset-inline-end:12px;display:flex;justify-content:space-between;z-index:3;pointer-events:none"><button class="iconbtn" data-a="tab" data-id="dhome" aria-label="${esc(t('back'))}" style="box-shadow:var(--sh2);pointer-events:auto">${ic('back','flip')}</button><button class="iconbtn" data-a="sosOpen" aria-label="${esc(t('sos_h'))}" style="box-shadow:var(--sh2);color:var(--bad);pointer-events:auto">${ic('alert')}</button></div></div>
   <div class="panecol scroll" style="flex:none;max-height:66%;padding-top:16px;background:var(--surface);border-radius:26px 26px 0 0;margin-top:-22px;position:relative;box-shadow:0 -10px 30px rgba(22,12,40,.14);padding-inline:18px">
    <div class="triphead"><div class="grow"><div class="h3 ell">${esc(title)}</div><div class="small muted ell" id="${a.phase==='arrived'?'dwait':'dleft'}">${a.phase==='arrived'?esc(t('dt_waiting',{t:durClock((Date.now()-(a.arrivedAt||Date.now()))/1000)})):''}</div></div><div class="etapill"><b>${NUM(a.fare)}</b><span>${LANG==='ur'?'روپے':'Rs'}</span></div></div>
    <div class="tl mt16">${['dt_steps1','dt_steps2','dt_steps3'].map((k,i)=>`<div class="ts ${i<stepI?'done':i===stepI?'cur':''}${i===stepI+1&&a.phase!=='arrived'?' nextp':''}" ${i===stepI+1?`style="--p:${Math.round((a.progress||0)*100)}"`:''}><i>${i<stepI?ic('check','xs'):''}</i><span>${esc(t(k))}</span></div>`).join('')}</div>
    ${a.kind==='women'?`<div class="wbanner mt12"><span class="ic sm" style="background:rgba(255,255,255,.22);color:#fff">${ic('woman','sm')}</span><div class="grow small b">${esc(t('wr_only_h'))}</div></div>`:''}
    <div class="div"></div>
    <div class="row"><span class="avatar">${esc(initials(a.paxName))}</span><div class="grow"><div class="b">${esc(a.paxName)}</div><div class="small muted">★ ${rFmt(a.paxRating)}${a.real?` · <span style="color:var(--brand-text)">${esc(t('d_live'))}</span>`:''}</div></div><button class="iconbtn" data-a="dCall" aria-label="${esc(t('call'))}">${ic('phone','sm')}</button><button class="iconbtn" data-a="dChat" aria-label="${esc(t('chat'))}">${ic('msg','sm')}</button></div>
    <div class="card flat mt12"><div class="rt sm"><div class="rw"><span class="dt"></span><div class="grow small b ell">${esc(pn(a.from))}</div></div>${(a.stops||[]).map((s,i)=>`<div class="rw"><span class="sn">${i+1}</span><div class="grow small ell">${esc(pn(s))}</div></div>`).join('')}<div class="rw"><span class="sq"></span><div class="grow small b ell">${esc(pn(a.to))}</div></div></div>
     <div class="row between mt12"><span class="small muted">${esc(t('dt_fare'))} · ${esc(a.pay==='cash'?t('pay_cash'):t('de_app'))}</span><b>${money(a.fare)}</b></div></div>
    <div class="col mt12">${act}</div></div></div>`,
   mount:()=>{paintDriver();const f=$('#dpin input');if(f&&!f._f){f._f=1;f.focus({preventScroll:true})}}};
};
I.dpind=el=>{const ins=$$('#dpin input'),i=+el.dataset.x;el.value=el.value.replace(/\D/g,'').slice(-1);if(el.value&&i<3)ins[i+1].focus();const e=$('#dpin-e');if(e)e.hidden=true;if(ins.every(x=>x.value))A.dStart()};
A.dArrive=()=>{const a=D().active;if(!a||a.phase!=='to_pickup')return;a.phase='arrived';a.progress=1;a.arrivedAt=Date.now();rideWrite();saveNow();render()};
A.dStart=async()=>{const a=D().active;if(!a||a.phase!=='arrived')return;const code=$$('#dpin input').map(x=>x.value).join('');
  if(S.checkingPin)return;
  let ok=false;
  if(a.real&&code.length===4){
    S.checkingPin=true;
    try{
      saveNow();if(!await FLYCARO_SYNC.flush())return;
      const r=FLYCARO_SYNC.preview?await FLYCARO_SYNC.practice.start({id:a.id,code}):await fetch('/api/ride/start',{method:'POST',headers:{'x-flycaro':'1','content-type':'application/json'},body:JSON.stringify({id:a.id,code})});
      ok=r.ok;
    }catch{toast('Reconnect to verify the PIN',{icon:'alert'});return}
    finally{S.checkingPin=false}
  }else ok=!a.real&&code===String(a.pin);
  if(!ok){const e=$('#dpin-e');if(e)e.hidden=false;$$('#dpin input').forEach(x=>x.value='');const f=$('#dpin input');if(f)f.focus();return}
  if(D()?.active?.id!==a.id)return;Object.assign(D().active,{phase:'ongoing',progress:0,startedAt:Date.now()});rideWrite();saveNow();toast(t('dt_pin_ok'),{icon:'check'});render()};
A.dComplete=()=>{const a=D().active;if(!a||a.phase!=='ongoing')return;if(a.progress<.85){confirmDlg({icon:'flag',title:t('dt_end_early'),ok:t('dt_end'),onOk:dFinish});return}dFinish()};
function dFinish(){
  const d=D(),a=d.active;if(!a)return;const comm=Math.round(a.fare*COMMISSION),earn=a.fare-comm;
  if(a.pay==='cash')d.bal=(d.bal||0)-comm;else d.bal=(d.bal||0)+earn;
  if(needTopup(d)&&d.online){d.online=false;S.botReqs=[];setTimeout(()=>notify('offer','tp_low_t','tp_low_b',{a:money(MIN_BAL)},{n:'dtopup'}),600)}
  const h={id:a.id,ts:Date.now(),pax:a.paxName,paxRating:a.paxRating,from:a.from,to:a.to,stops:a.stops,fare:a.fare,earn,comm,pay:a.pay,status:'completed',km:a.km,real:a.real,kind:a.kind,rating:null};
  d.history.unshift(h);if(d.history.length>200)d.history.length=200;if(!a.real)botRateLater(h.id,a.paxName);
  d.loc=(nearestPlace(a.to)||PL.gulshan).id;
  a.phase='completed';a.progress=1;rideWrite();d.active=null;save();saveNow();
  S.tab='dhome';reset('dhome');go('ddone',{id:h.id});
}
SC.ddone=p=>{const d=D(),h=d&&(d.history||[]).find(x=>x.id===p.id);if(!h)return SC.dhome();const r=S.dRate&&S.dRate.id===h.id?S.dRate:(S.dRate={id:h.id,stars:h.rating||0});
  return{html:`<div class="scr"><div class="scroll center" style="padding-top:28px"><span class="ic ok" style="width:84px;height:84px;border-radius:50%;margin:0 auto">${ic('check','xl')}</span><h1 class="h2 mt12">${esc(t('dd_h'))}</h1>
   <div class="card mt16" style="text-align:start"><div class="banner ${h.pay==='cash'?'warn':'ok'}" style="align-items:center">${ic(h.pay==='cash'?'cash':'wallet','sm')}<b>${esc(h.pay==='cash'?t('dd_collect',{a:money(h.fare)}):t('dd_paid',{a:money(h.fare)}))}</b></div>
    <div class="kv mt8"><span>${esc(t('dt_fare'))}</span><span>${money(h.fare)}</span></div><div class="kv"><span>${esc(t('dd_comm'))}</span><span>−${money(h.comm)}</span></div><div class="kv tot"><span>${esc(t('dd_earn'))}</span><span style="color:var(--ok)">${money(h.earn)}</span></div>
    <div class="div"></div><div class="rt sm"><div class="rw"><span class="dt"></span><div class="grow small b ell">${esc(pn(h.from))}</div></div><div class="rw"><span class="sq"></span><div class="grow small b ell">${esc(pn(h.to))}</div></div></div></div>
   <div class="card flat mt16 small muted row" style="text-align:start;gap:10px"><span class="ic sm gold">${ic('star','sm')}</span><div class="grow">${esc(t('dd_wait_rate',{n:h.pax.split(' ')[0]}))}</div></div>
  </div><div class="foot"><button class="btn" data-a="dDone">${esc(t('dd_done'))}</button></div></div>`};
};
A.dRate=d=>{S.dRate.stars=+d.n;render()};
A.dDone=()=>{S.dRate=null;reset('dhome');toast(t('dd_thanks'),{icon:'wallet'})};
A.dCancel=()=>{S.dcr=null;showSheet(()=>({title:t('dt_cancel'),body:`<div class="sec" style="margin-top:0"><h2>${esc(t('dt_cancel_q'))}</h2></div><div class="col" style="gap:8px">${[1,2,3,4].map(i=>`<button class="chip ${S.dcr===i?'on':''}" style="border-radius:14px;padding:12px 14px;justify-content:flex-start;white-space:normal;text-align:start" data-a="dcr" data-i="${i}">${esc(t('dcr'+i))}</button>`).join('')}</div>`,foot:`<button class="btn solidbad ${S.dcr?'':'off'}" data-a="dCancelGo">${esc(t('dt_cancel'))}</button><button class="btn line" data-a="closeSheet">${esc(t('keep_ride'))}</button>`}))};
A.dcr=d=>{S.dcr=+d.i;renderSheet()};
A.dCancelGo=()=>{const d=D(),a=d.active;if(!a||!S.dcr)return;a.phase='cancelled';rideWrite();d.history.unshift({id:a.id,ts:Date.now(),pax:a.paxName,from:a.from,to:a.to,fare:a.fare,earn:0,comm:0,pay:a.pay,status:'cancelled',by:'driver',km:a.km,real:a.real});d.active=null;save();saveNow();closeSheet();reset('dhome');toast(t('dt_cancelled'),{icon:'check'})};
A.dCall=()=>{const a=D().active;if(!a)return;openCall({name:a.paxName,num:a.real?phoneOf(a.pax):''})};
function dChatList(a){return a.real?(mk().chat[a.id]||[]).map(m=>({w:m.from==='d'?'me':'dr',m:m.text})):(a.chat||[])}
function dChatSheet(){const a=D()&&D().active;if(!a)return{title:'',body:''};const msgs=dChatList(a).map(m=>`<div class="bubble ${m.w}">${esc(m.k?t(m.k):m.m)}</div>`).join('');
  return{title:t('chat_h',{n:a.paxName.split(' ')[0]}),body:`<div class="col" style="min-height:120px;gap:8px">${msgs||`<div class="muted small center" style="padding:24px 0">${esc(t('chat_empty'))}</div>`}</div>`,
   foot:`<div class="hs" style="margin:0 -18px">${[1,2,3].map(i=>`<button class="chip" data-a="dQuick" data-i="${i}">${esc(t('d_q'+i))}</button>`).join('')}</div><form data-f="dchat" class="row" style="gap:8px"><div class="inp grow" style="min-height:48px"><input id="dcmsg" maxlength="200" placeholder="${esc(t('chat_ph'))}" autocomplete="off" aria-label="${esc(t('chat_ph'))}"></div><button class="iconbtn brand" type="submit" aria-label="${esc(t('send'))}">${ic('send','sm').replace('class="i sm"','class="i sm flip"')}</button></form>`,
   mount:()=>{const sb=$('.sheet .sb');if(sb)sb.scrollTop=sb.scrollHeight}}}
A.dChat=()=>showSheet(dChatSheet);
function dSend(text){const a=D().active;if(!a)return;
  if(a.real){const M=mk();(M.chat[a.id]=M.chat[a.id]||[]).push({id:uid(),from:'d',text,ts:Date.now()});saveNow();renderSheet();return}
  a.chat.push({w:'me',m:text});save();renderSheet();setTimeout(()=>{const a2=D()&&D().active;if(!a2)return;a2.chat.push({w:'dr',k:'d_chat_r'+(1+hash(text)%3)});save();if(S.sheet===dChatSheet)renderSheet()},1500)}
F.dchat=()=>{const v=val('dcmsg');if(!v)return;dSend(v)};
A.dQuick=d=>dSend(t('d_q'+d.i));
/* ---------- earnings, history, account ---------- */
SC.dearn=()=>{
  const d=D();if(!d)return SC.dhome();const hist=(d.history||[]).filter(h=>h.status==='completed');
  const days=Array.from({length:7},(_,i)=>{const s0=new Date();s0.setHours(0,0,0,0);s0.setDate(s0.getDate()-6+i);const e=s0.getTime()+864e5;const hs=hist.filter(h=>h.ts>=s0.getTime()&&h.ts<e);return{ts:s0.getTime(),earn:hs.reduce((a,h)=>a+h.earn,0),n:hs.length}});
  const max=Math.max(1,...days.map(x=>x.earn)),wk=days.reduce((a,x)=>a+x.earn,0),wn=days.reduce((a,x)=>a+x.n,0),st=dStats(d);
  return{tab:'dearn',html:`<div class="scr">${head(t('de_h'),{noBack:true})}<div class="scroll">
   <div class="myplan" style="padding:18px"><div class="tiny" style="opacity:.8;font-weight:700;letter-spacing:.06em">${esc(t('de_bal').toUpperCase())}</div><div style="font-size:32px;font-weight:750;position:relative">${money(d.bal||0)}</div><div class="tiny" style="opacity:.85;position:relative">${esc(t('de_bal_s'))}</div><div class="row mt12" style="gap:8px;position:relative"><button class="btn white sm grow" data-a="nav" data-to="dtopup">${ic('plus','sm')}${esc(t('tp_btn'))}</button><button class="btn white sm grow" data-a="dCashout">${ic('wallet','sm')}${esc(t('de_out'))}</button></div></div>${topupBanner(d)}${(d.txs||[]).length||(d.payouts||[]).length?`<div class="sec"><h2>${esc(t('de_txs'))}</h2></div><div class="group">${[...(d.txs||[]).map(x=>({ts:x.ts,a:x.amt,k:x.type==='admin'?'tx_admin_d':'tx_topup_d'})),...(d.payouts||[]).map(x=>({ts:x.ts,a:-x.amt,k:'tx_payout_d',st:x.status}))].sort((a,b)=>b.ts-a.ts).slice(0,6).map(x=>`<div class="lrow" style="cursor:default"><span class="ic sm ${x.a>0?'ok':'plain'}">${ic(x.a>0?'plus':'wallet','sm')}</span><div class="grow"><div class="b small">${esc(t(x.k))}${x.st==='pending'?` <span class="badge warn">${esc(t('po_pending'))}</span>`:x.st==='rejected'?` <span class="badge">${esc(t('po_rejected'))}</span>`:''}</div><div class="tiny muted">${esc(whenLabel(x.ts))}</div></div><b class="small" style="color:${x.a>0?'var(--ok)':'inherit'}">${x.a>0?'+':'−'}${money(Math.abs(x.a))}</b></div>`).join('')}</div>`:''}
   <div class="grid3 mt12"><div class="stat"><b class="num" style="font-size:16px">${money(st.earn)}</b><span class="tiny muted">${esc(t('d_today'))}</span></div><div class="stat"><b class="num" style="font-size:16px">${money(wk)}</b><span class="tiny muted">${esc(t('de_week'))}</span></div><div class="stat"><b>${wn}</b><span class="tiny muted">${esc(t('de_trips'))}</span></div></div>
   <div class="card mt12"><div class="row between"><b class="small">${esc(t('de_week'))}</b><span class="tiny muted">${esc(t('de_online'))}: ${esc(durTxt((d.onlineSec||0)/60))}</span></div><div class="bars mt12">${days.map(x=>`<div class="bar"><span class="tiny b">${x.earn?NUM(Math.round(x.earn/100)/10)+'k':''}</span><i style="height:${Math.max(4,Math.round(100*x.earn/max))}%"></i><span class="xs muted">${esc(fmtDate(x.ts,{weekday:'short'}))}</span></div>`).join('')}</div></div>
   <div class="sec"><h2>${esc(t('de_hist'))}</h2></div>${hist.length?`<div class="group">${hist.slice(0,15).map(h=>`<div class="lrow"><span class="ic sm ${h.pay==='cash'?'warn':'ok'}">${ic(h.pay==='cash'?'cash':'wallet','sm')}</span><div class="grow"><div class="b small ell">${esc(pn(h.from))} ${arrow()} ${esc(pn(h.to))}</div><div class="tiny muted">${esc(whenLabel(h.ts))} · ${esc(h.pay==='cash'?t('de_cash'):t('de_app'))}</div></div><div style="text-align:end"><b class="small" style="color:var(--ok)">+${money(h.earn)}</b><div class="xs muted">${money(h.fare)}</div></div></div>`).join('')}</div>`:`<div class="card flat small muted center">${esc(t('de_none'))}</div>`}
  </div></div>`};
};
A.dCashout=()=>{const d=D(),cmin=CFG().cashoutMin!=null?+CFG().cashoutMin:500;if((d.bal||0)-(isLux(d)?0:MIN_BAL)<cmin){toast(t('de_out_min',{a:money(cmin)}),{icon:'info'});return}S.dco='ep';
  showSheet(()=>({title:t('de_out_h'),body:`<div class="b" style="font-size:26px">${money(D().bal)}</div><div class="group mt12">${[['ep','pay_ep','mobile'],['jc','pay_jc','mobile'],['bank','de_bank','card']].map(([k,l,i])=>`<button class="lrow" data-a="dCoSel" data-k="${k}"><span class="ic sm">${ic(i,'sm')}</span><div class="grow b small">${esc(t(l))}</div><span class="radio ${S.dco===k?'on':''}"></span></button>`).join('')}</div>`,foot:`<button class="btn" data-a="dCoGo">${esc(t('de_out'))}</button>`}))};
A.dCoSel=d=>{S.dco=d.k;renderSheet()};
A.dCoGo=()=>{const d=D(),keep=isLux(d)?0:MIN_BAL,amt=Math.max(0,(d.bal||0)-keep);const appr=CFG().payoutApproval!==false,pid='PO'+uid(),u=U();d.payouts=d.payouts||[];d.payouts.unshift({id:pid,ts:Date.now(),amt,to:S.dco,status:appr?'pending':'paid'});d.bal=(d.bal||0)-amt;mk().payreq[pid]={id:pid,drv:u.id,name:u.name,phone:u.phone,amt,to:S.dco,ts:Date.now(),status:appr?'pending':'paid',upd:Date.now()};save();saveNow();closeSheet();render();toast(appr?t('de_out_req',{a:money(amt)}):t('de_out_ok',{a:money(amt),m:t({ep:'pay_ep',jc:'pay_jc',bank:'de_bank'}[S.dco])}),{icon:'check'})};
L({de_out_req:['Cash-out of {a} requested. Our team will send it soon.','{a} نکالنے کی درخواست بھیج دی گئی۔ ٹیم جلد بھیج دے گی۔'],po_pending:['Processing','زیرِ کارروائی'],po_rejected:['Returned to balance','بیلنس میں واپس'],tx_admin_d:['Adjustment by FlyCaro','FlyCaro کی جانب سے تبدیلی']});
SC.drides=()=>{const d=D();if(!d)return SC.dhome();if(!S.dh)S.dh='all';const list=(d.history||[]).filter(h=>S.dh==='all'||h.status===S.dh);
  return{tab:'drides',html:`<div class="scr">${head(t('dh_h'),{noBack:true})}<div class="pad" style="padding-bottom:8px"><div class="seg">${[['all','dh_all'],['completed','dh_done'],['cancelled','dh_cxl']].map(([k,l])=>`<button data-a="dhF" data-k="${k}" class="${S.dh===k?'on':''}">${esc(t(l))}</button>`).join('')}</div></div>
   <div class="scroll">${list.length?`<div class="bklist">${list.map(h=>`<div class="bk"><div class="bkm"><div class="bkh"><span class="avatar xs">${esc(initials(h.pax))}</span><div class="grow"><div class="b small ell">${esc(h.pax)}</div><div class="tiny muted">${esc(whenLabel(h.ts))}</div></div><span class="badge ${h.status==='completed'?'ok':'bad'}">${esc(t(h.status==='completed'?'dh_done':'dh_cxl'))}</span></div><div class="rt sm mt8"><div class="rw"><span class="dt"></span><div class="grow small b ell">${esc(pn(h.from))}</div></div><div class="rw"><span class="sq"></span><div class="grow small b ell">${esc(pn(h.to))}</div></div></div></div><div class="bkd"><span class="small muted grow">${esc(t('km',{n:(+h.km||0).toFixed(1)}))}${h.rating?' · '+'★'.repeat(h.rating):''}</span><b>${h.status==='completed'?money(h.fare):'—'}</b></div></div>`).join('')}</div>`:emptyState('ticket',t('dh_none'),'')}</div></div>`}};
A.dhF=d=>{S.dh=d.k;render()};
SC.dprof=()=>{const u=U(),d=D();if(!d)return SC.dhome();const v=d.vehicle||{};
  const item=(icon,label,act,sub,cls='plain')=>`<button class="lrow" ${act}><span class="ic sm ${cls}">${ic(icon,'sm')}</span><div class="grow"><div class="b ell">${esc(label)}</div>${sub?`<div class="tiny muted ell">${esc(sub)}</div>`:''}</div>${ic('chev','chev sm flip')}</button>`;
  return{tab:'dprof',html:`<div class="scr">${head(t('da_h'),{noBack:true})}<div class="scroll">
   <div class="card" style="background:linear-gradient(135deg,var(--tint),var(--surface))"><div class="row"><span class="avatar lg" ${u.avatar?`style="background-image:url(${u.avatar})"`:''}>${u.avatar?'':esc(initials(u.name))}</span><div class="grow"><div class="h2 ell">${esc(u.name)}</div><div class="small muted">${esc(t('da_since',{y:new Date(d.approvedAt||d.submitted||Date.now()).getFullYear()}))}</div><div class="chips mt8" style="gap:6px"><span class="badge ok">${ic('shield','xs')}${esc(t('da_docs_ok'))}</span>${u.gender==='female'?`<span class="badge" style="background:#FDE7F1;color:#C8246E">${ic('woman','xs')}${esc(t('cat_women'))}</span>`:''}</div></div></div></div>
   <div class="grid3 mt12"><div class="stat"><b>★ ${rFmt2(d.rating)}</b><span class="tiny muted">${esc(t('da_rating'))}</span></div><div class="stat"><b>${NUM(drvRides(d))}</b><span class="tiny muted">${esc(t('da_rides'))}</span></div><div class="stat"><b>${accTxt(dStats(d).acc)}</b><span class="tiny muted">${esc(t('d_acc'))}</span></div></div>
   <div class="sec"><h2>${esc(t('da_vehicle'))}</h2></div><div class="card flat"><div class="row"><span class="vthumb" style="background-image:url(${VASSET[v.cat]||VASSET.go});background-size:contain;background-repeat:no-repeat"></span><div class="grow"><div class="b">${esc(v.make||'')}</div><div class="small muted">${esc(v.color||'')} · ${v.year||''} · ${esc(vn(v.cat||'go'))}</div></div><span class="badge gray ltr">${esc(v.plate||'')}</span></div></div>
   <div class="sec"><h2>${esc(t('da_services'))}</h2></div><div class="group">${u.gender==='female'?item('woman',t('svc_w'),'data-a="dSvcWomen"',t('da_w_ok')+' · '+t(dSvc(d).women?'svc_w_on':'svc_w_off'),'ok'):`<div class="lrow" style="cursor:default"><span class="ic sm plain">${ic('woman','sm')}</span><div class="grow small muted">${esc(t('svc_w_male'))}</div></div>`}${isLux(d)?item('car',t('nav_fleet'),'data-a="tab" data-id="dfleet"',t('da_listings',{n:(d.lux||[]).filter(x=>!x.deleted).length})):isBike(d)?item('calendar',t('nav_monthly'),'data-a="tab" data-id="droutes"',t('bk_short'),'plain'):item('route',t('svc_routes'),'data-a="tab" data-id="droutes"',t('svc_routes_s',{n:(d.routes||[]).filter(r=>!r.deleted&&!r.paused).length}),'ok')}</div>
   <div class="sec"><h2>${esc(t('da_docs'))}</h2></div>${docBanner(d)}<div class="group" style="margin-top:8px"><button class="lrow" data-a="nav" data-to="ddocs"><span class="ic sm ${docsExpired(d)?'bad':docAlerts(d).length||docMissing(d)?'warn':'ok'}">${ic('shield','sm')}</span><div class="grow"><div class="b">${esc(t(isLux(d)?'da_docs':'da_docs_v'))}</div><div class="tiny muted">${esc(docsExpired(d)?t('dx_expired'):docAlerts(d).length?t('dx_soon_b',{d:t(docAlerts(d)[0].l),n:docAlerts(d)[0].n}):t('da_docs_ok'))}${isLux(d)?'':' · '+esc((d.vphotos||[]).length?t('n_photos',{n:d.vphotos.length}):t('vp_none'))}</div></div>${ic('chev','chev sm flip')}</button></div>
   <div class="sec"><h2>${esc(t('settings_l'))}</h2></div><div class="group">${item('user',t('da_edit'),'data-a="nav" data-to="edit-profile"')}${item('wallet',t('de_h'),'data-a="tab" data-id="dearn"')}${item('ticket',t('dh_h'),'data-a="tab" data-id="drides"')}${item('shield',t('safety_l'),'data-a="nav" data-to="safety"','','ok')}${item('gear',t('settings_l'),'data-a="nav" data-to="settings"')}${item('book',t('pol_h'),'data-a="nav" data-to="policies"')}${item('help',t('help_l'),'data-a="nav" data-to="help"')}</div>
   <button class="btn line mt16" data-a="logout" style="color:var(--bad);border-color:var(--bad-bg)">${ic('logout','sm')}${esc(t('logout_l'))}</button>
  </div></div>`}};
