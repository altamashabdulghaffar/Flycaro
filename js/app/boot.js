'use strict';
/* ================= WELCOME STRINGS ================= */
L({w_f1:['Rides in minutes','منٹوں میں رائیڈ'],w_f1s:['Standard, luxury & vans','اسٹینڈرڈ، لگژری اور وینز'],w_f2:['Community carpools','کمیونٹی کارپول'],w_f2s:['Campus & office networks','کیمپس اور دفتری نیٹ ورکس'],w_f3:['Women Route','ویمن روٹ'],w_f3s:['Verified female drivers','تصدیق شدہ خاتون ڈرائیورز'],w_f4:['SOS & helplines','ایس او ایس اور ہیلپ لائنز'],w_f4s:['15 · 115 · 1122','15 · 115 · 1122']});
/* ================= WELCOME ================= */
SC.welcome=()=>({html:`<div class="scr"><div class="scroll" style="padding-top:12px">
  <div class="row between" style="flex-wrap:wrap;row-gap:8px"><div class="row" style="gap:8px"><span class="logo" style="width:34px;height:34px;border-radius:11px">${ic('route','sm')}</span><b style="font-size:15px;white-space:nowrap">${esc(t('app_name'))}</b></div>${langSeg()}</div>
  <div class="authhero wel mt12"><i class="bub" style="width:180px;height:180px;top:-80px;inset-inline-start:-50px"></i>
   <div class="ahart">${art('suv','#FFFFFF')}</div>
   <div class="wtx"><span class="badge" style="background:rgba(255,255,255,.18);color:#fff">${ic('shield','xs')}${esc(t('tagline'))}</span><h1 class="h1 mt8" style="color:#fff">${esc(t('w_h'))}</h1><p class="small mt4" style="opacity:.9;line-height:1.5">${esc(t('w_p2'))}</p></div></div>
  <div class="welchips mt12">${[['car','wc1'],['chats','wc2'],['woman','wc3'],['siren','wc4']].map(([i,k])=>`<div><span class="wi">${ic(i,'sm')}</span><span class="ell" style="max-width:100%">${esc(t(k))}</span></div>`).join('')}</div>
  <button hidden data-install class="btn line mt12">${LANG==="ur"?"ایپ انسٹال کریں":"Install Smart Safe Ride"}</button>
 </div><div class="foot"><div class="tiny muted b center" style="letter-spacing:.06em">${esc(t('cont_as').toUpperCase())}</div><div class="rolepick">
  <button class="rolebtn" data-a="pickRole" data-r="passenger"><span class="ri">${ic('user')}</span><span style="min-width:0"><b>${esc(t('role_pax'))}</b><span class="xs muted">${esc(t('role_pax_s'))}</span></span></button>
  <button class="rolebtn drv" data-a="pickRole" data-r="driver"><span class="ri">${ic('car')}</span><span style="min-width:0"><b>${esc(t('role_drv'))}</b><span class="xs muted">${esc(t('role_drv_s'))}</span></span></button></div></div></div>`});
A.pickRole=d=>{S.authRole=d.r==='driver'?'driver':'passenger';go('authrole')};
SC.authrole=()=>{const dr=authRole()==='driver';
  const perks=dr?[['wallet','ar_d1'],['clock','ar_d2'],['shield','ar_d3']]:[['shield','ar_p1'],['woman','ar_p2'],['wallet','ar_p3']];
  const extra=dr?`<div><div class="small b">${esc(t('ar_how'))}</div><div class="dauth mt8" style="padding:4px 14px 14px">${'<div class="dsteps">'+['ds_acc','ds_veh','ds_doc'].map((k,i)=>`<div><i>${i+1}</i><span class="ell">${esc(t(k))}</span></div>`).join('')+'</div>'}<div class="tiny mt8" style="opacity:.8">${esc(t('ar_how_s'))}</div></div></div>
  <div><div class="small b">${esc(t('ar_need'))}</div><div class="dneed mt8">${[['card','dd_cnicf'],['ticket','dr_lic'],['image','dd_reg'],['camera','dd_selfie']].map(([i,k])=>`<div><span class="ic sm plain">${ic(i,'sm')}</span><span class="ell">${esc(t(k))}</span></div>`).join('')}</div></div>`:'';
  return{html:`<div class="scr">${head('',{right:langSeg()})}<div class="scroll"><div class="col gap18">
  <div class="authhero ${dr?'drv':''}" style="min-height:210px"><i class="bub" style="width:200px;height:200px;top:-80px;inset-inline-start:-60px"></i>
   <div class="ahart">${art('suv','#FFFFFF')}</div>
   <div style="position:relative;z-index:1;margin-top:96px"><span class="badge" style="background:rgba(255,255,255,.18);color:#fff">${ic(dr?'car':'user','xs')}${esc(t(dr?'acc_drv':'acc_pax'))}</span><h1 class="h1 mt8" style="color:#fff">${esc(t(dr?'ar_drv_h':'ar_pax_h'))}</h1><p class="small mt8" style="opacity:.9;line-height:1.6">${esc(t(dr?'ar_drv_p':'ar_pax_p'))}</p></div></div>
  <div class="group">${perks.map(([i,k])=>`<div class="lrow"><span class="ic sm plain">${ic(i,'sm')}</span><div class="grow small b">${esc(t(k))}</div></div>`).join('')}</div>
  ${extra}
 </div></div><div class="foot"><button class="btn" data-a="nav" data-to="signup">${esc(t(dr?'su_btn_drv':'su_btn_pax'))}</button><button class="btn line" data-a="nav" data-to="login">${esc(t('login'))}</button></div></div>`}};
/* ================= MIGRATION ================= */
function geoFixPl(p){if(!p||typeof p!=='object'||p.geo)return false;if(p.id&&PL[p.id]){const b=PL[p.id];if(p.x!==b.x||p.y!==b.y){p.x=b.x;p.y=b.y;p.lat=b.lat;p.lng=b.lng;return true}return false}if(p.lat!=null&&p.lng!=null&&(p.live||p.id==='live')){const g=ll2xy(p.lat,p.lng);if(Math.abs(g.x-p.x)>.01||Math.abs(g.y-p.y)>.01){p.x=g.x;p.y=g.y;return true}}return false}
function geoMigrate(u){if(u.geoV>=2)return;
  const P=u.places||{};geoFixPl(P.home);geoFixPl(P.work);(P.fav||[]).forEach(f=>geoFixPl(f.place));(u.recents||[]).forEach(geoFixPl);geoFixPl(u.liveLoc);(u.monthlyPosts||[]).forEach(p=>{geoFixPl(p.from);geoFixPl(p.to)});
  (u.trips||[]).forEach(tr=>{let ch=geoFixPl(tr.from);ch=geoFixPl(tr.to)||ch;(tr.stops||[]).forEach(x=>{ch=geoFixPl(x)||ch});if(ch&&tr.from&&tr.to&&tr.from.x!=null){delete tr.pathA;delete tr.realA;delete tr.realB;if(tr.kind!=='intercity')tr.pathB=routePath(tr.from,tr.stops||[],tr.to,tr.id)}});
  if(u.driver){(u.driver.routes||[]).forEach(r=>{geoFixPl(r.from);geoFixPl(r.to)});(u.driver.history||[]).forEach(h=>{geoFixPl(h.from);geoFixPl(h.to)});if(u.driver.active){const a=u.driver.active;if(geoFixPl(a.from)|geoFixPl(a.to)){a.pathA=roadPath(PL[u.driver.loc]||a.from,a.from,a.id+'d');a.pathB=routePath(a.from,a.stops||[],a.to,a.id)}}}
  u.geoV=2}
/* drop saved places / recents that were preset areas (approximate points), keep real GPS / searched / pinned ones */
function presetDrop(u){if(u.geoV3)return;const fake=p=>!p||(p.id&&PL[p.id]&&!p.geo&&!p.live&&!p.pin);const P=u.places||(u.places={home:null,work:null,fav:[]});
  if(fake(P.home))P.home=null;if(fake(P.work))P.work=null;P.fav=(P.fav||[]).filter(f=>f&&!fake(f.place));u.recents=(u.recents||[]).filter(p=>!fake(p));u.geoV3=1}
/* v3 grid (Web Mercator): every stored point that knows its real coordinates is re-projected once */
function geoReproj(o,d=0){if(!o||typeof o!=='object'||d>9)return false;let ch=false;
  if(typeof o.lat==='number'&&typeof o.lng==='number'&&typeof o.x==='number'&&typeof o.y==='number'){const g=ll2xy(o.lat,o.lng);if(Math.abs(g.x-o.x)>.01||Math.abs(g.y-o.y)>.01){o.x=g.x;o.y=g.y;ch=true}}
  for(const k in o){const v=o[k];if(v&&typeof v==='object')ch=geoReproj(v,d+1)||ch}return ch}
function geoMigrate3(u){if(u.geoV>=3)return;
  (u.trips||[]).forEach(tr=>{let ch=geoReproj(tr.from)|geoReproj(tr.to);(tr.stops||[]).forEach(x=>{ch=geoReproj(x)|ch});if(ch&&tr.from&&tr.to&&tr.from.x!=null){delete tr.pathA;delete tr.realA;delete tr.realB;if(tr.kind!=='intercity')tr.pathB=routePath(tr.from,tr.stops||[],tr.to,tr.id)}});
  if(u.driver&&u.driver.active){const a=u.driver.active;if(geoReproj(a.from)|geoReproj(a.to)){delete a.realA;delete a.realB;a.pathB=routePath(a.from,a.stops||[],a.to,a.id)}}
  geoReproj(u);if(DB.market&&!DB.mkGeo3){geoReproj(DB.market);DB.mkGeo3=1}u.geoV=3}
function migrateUser(u){
  geoMigrate(u);geoMigrate3(u);presetDrop(u);
  if(u.driver&&u.driver.vehicle){const v=u.driver.vehicle;let c=v.cat;if(!DVEH[c])c=v.type==='bike'?'bike':v.type==='rickshaw'?'rickshaw':v.type==='van'?'xl':v.type==='lux'?'comfort':'go';v.cat=c;v.type=driverTypeForCat(c);delete v.van;delete v.cap;u.dvType=c}
  if(u.driver&&!u.driver.ratings&&u.driver.rating===5)u.driver.rating=null;
  if(!('mode' in u))u.mode='passenger';
  if(!Array.isArray(u.monthlyPosts))u.monthlyPosts=[];
  if(!Array.isArray(u.communities))u.communities=[];
  if(!Array.isArray(u.customNets))u.customNets=[];
  if(!Array.isArray(u.sosLog))u.sosLog=[];
  if(typeof u.womenVerified!=='boolean')u.womenVerified=false;
  if(typeof u.gender!=='string'||!['female','male','other'].includes(u.gender))u.gender='';
  if(!Array.isArray(u.notifs))u.notifs=[];
  if(!Array.isArray(u.txs))u.txs=[];
  if(!Array.isArray(u.tickets))u.tickets=[];
  if(!Array.isArray(u.trips))u.trips=[];
  if(!Array.isArray(u.recents))u.recents=[];
  if(!Array.isArray(u.contacts))u.contacts=[];
  if(!Array.isArray(u.cards))u.cards=[];
  if(!Array.isArray(u.mobiles))u.mobiles=[];
  if(!Array.isArray(u.promos))u.promos=['WELCOME50'];
  if(!Array.isArray(u.promoUsed))u.promoUsed=[];
  if(!u.places)u.places={home:null,work:null,fav:[]};
  if(!Array.isArray(u.places.fav))u.places.fav=[];
  if(!u.prefs)u.prefs={ride:true,offers:true,safety:true,autoShare:false};
  if(u.prefs.sound===undefined)u.prefs.sound=true;
  if(typeof u.wallet!=='number')u.wallet=0;
  if(typeof u.defPay!=='string')u.defPay='cash';
  if(!u.ref)u.ref='SSR'+uid().slice(0,5).toUpperCase();
  if(typeof u.dueFee!=='number')u.dueFee=0;
  if(!u.area)u.area='gulshan';
  u.trips.forEach(tr=>{
    if(!Array.isArray(tr.chat))tr.chat=[];
    if(tr.luggage===undefined)tr.luggage={s:0,m:0,l:0};
    if(tr.disc===undefined)tr.disc=0;
    if(!tr.remind)tr.remind=15;
    (tr.stops||[]).forEach(s=>{if(!s.type)s.type='drop'});
    if(tr.kind==='van'&&tr.van==='mini')tr.van='apv';
    if(tr.status==='scheduled'&&!tr.confirmAt&&tr.ts>Date.now())tr.confirmAt=Date.now()+3000;
    if(!tr.code)tr.code=newCode();
  });
}
function migrateAll(){if(U())migrateUser(U());const M=DB.market||{};if(M.geoV!==2){['routes','posts','reqs','crides'].forEach(c=>Object.values(M[c]||{}).forEach(x=>{geoFixPl(x.from);geoFixPl(x.to);(x.stops||[]).forEach(geoFixPl)}));M.geoV=2}}
/* ================= BOOT ================= */
function applyCfg(){const c=(ADM&&ADM.settings)||{};COMMISSION=(c.commission!=null?+c.commission:10)/100;MIN_BAL=c.minBal!=null?+c.minBal:200}
const CFG=()=>(ADM&&ADM.settings)||{};
function cashNotice(){toast(LANG==='ur'?'فی الحال صرف نقد ادائیگی دستیاب ہے':'Only cash rides are available. Contact support for balance adjustments.',{icon:'info',ms:5000})}
function cashInfo(){return {html:'<div class="scr">'+head(t('pay_cash'))+'<div class="scroll"><div class="card">'+(LANG==='ur'?'فی الحال صرف نقد ادائیگی دستیاب ہے۔':'Pay your driver in cash. Online payments are unavailable. Drivers can contact support to record a cash deposit.')+'</div><button class="btn mt12" data-a="chatSupport">'+esc(t('help_h'))+'</button></div></div>'}}
SC.topup=SC.addpay=SC.dtopup=cashInfo;
A.dCashout=A.dCoGo=A.dtpGo=A.tuGo=A.tuVerify=A.planBuy=cashNotice;
function boot(){
  DB=readDisk()||DB;
  ADM=readAdm();applyCfg();if(applyAdmPatches())save();migrateAll();
  LANG=DB.lang||'en';document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ur'?'rtl':'ltr';
  applyTheme();document.title=t('app_name');renderSide();
  if(!DB.session||!DB.users[DB.session]){setSession(null);S.stack=[{n:'welcome',p:{}}]}
  else{setSession(DB.session);const pu=U();if(pu.lang){LANG=pu.lang;document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ur'?'rtl':'ltr'}applyTheme();S.tab=isDriverMode()?'dhome':'home';S.stack=[{n:homeFor(),p:{}}];planCheck()}
  const mode=new URLSearchParams(location.search).get('role');if(!U()&&['driver','passenger'].includes(mode)){S.authRole=mode;S.stack.push({n:'authrole',p:{}})}
  {const mh=/^#track=([A-Za-z0-9]+)/.exec(location.hash);if(mh)S.stack=[{n:'track',p:{code:decodeURIComponent(mh[1])}}]}
  window.addEventListener('hashchange',()=>{const mh=/^#track=([A-Za-z0-9]+)/.exec(location.hash);if(mh){S.stack=[{n:'track',p:{code:mh[1]}}];render()}});
  render();renderSheet();ensureEngine();ensureDriverLoop();S.lastTick=Date.now();
  window.addEventListener('beforeunload',saveNow);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
}
if(SSR_SYNC.ready)SSR_SYNC.ready.then(boot);
