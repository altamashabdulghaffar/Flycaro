'use strict';
/* ================= WELCOME STRINGS ================= */
L({w_f1:['Rides in minutes','منٹوں میں رائیڈ'],w_f1s:['Standard, luxury & vans','اسٹینڈرڈ، لگژری اور وینز'],w_f2:['Community carpools','کمیونٹی کارپول'],w_f2s:['Campus & office networks','کیمپس اور دفتری نیٹ ورکس'],w_f3:['Women Route','ویمن روٹ'],w_f3s:['Verified female drivers','تصدیق شدہ خاتون ڈرائیورز'],w_f4:['SOS & helplines','ایس او ایس اور ہیلپ لائنز'],w_f4s:['15 · 115 · 1122','15 · 115 · 1122']});
/* ================= WELCOME ================= */
const fcWordmark=()=>`<div class="fc-wordmark" dir="ltr"><img class="fc-mark" src="assets/icon-192.png?v=3" alt="" width="40" height="40"><b>FlyCaro</b></div>`;
function fcCity(title,copy,badge,mode=''){
  return `<div class="fc-city ${mode}">
    <div class="fc-copy">${badge ? `<span class="fc-label">${ic(mode==='driver'?'car':'user','sm')}${esc(badge)}</span>` : ''}
      <h1>${esc(title)}</h1><p>${esc(copy)}</p>
    </div>
    <div class="fc-view" aria-hidden="true"><img src="assets/ac.webp?v=3" alt="" width="660" height="440" decoding="async" fetchpriority="high"></div>
  </div>`;
}
SC.welcome=()=>({html:`<div class="scr fc-welcome"><div class="scroll">
  <div class="fc-shell">
    <header class="fc-bar">${fcWordmark()}${langSeg()}</header>
    <div class="fc-grid">
      ${fcCity(t('w_h'),t('w_p2'))}
      <section class="fc-choices">
        <h2>${esc(t('cont_as'))}</h2>
        ${[['passenger','user','role_pax'],['driver','car','role_drv']].map(([role,icon,key])=>`
          <button class="fc-choice ${role}" data-a="pickRole" data-r="${role}">
            <span class="fc-role-icon">${ic(icon)}</span>
            <span><b>${esc(t(key))}</b><small>${esc(t(key+'_s'))}</small></span>${ic('chev','flip')}
          </button>`).join('')}
        <div class="fc-benefits">${[['car','wc1'],['chats','wc2'],['woman','wc3'],['siren','wc4']].map(([i,k])=>`<div>${ic(i,'sm')}<span>${esc(t(k))}</span></div>`).join('')}</div>
        <button hidden data-install class="btn line">${ic('download','sm')}${LANG==="ur"?"FlyCaro انسٹال کریں":"Install FlyCaro"}</button>
      </section>
    </div>
  </div>
</div></div>`});
A.pickRole=d=>{S.authRole=d.r==='driver'?'driver':'passenger';go('authrole')};
SC.authrole=()=>{const dr=authRole()==='driver';
  const perks=dr?[['wallet','ar_d1'],['clock','ar_d2'],['shield','ar_d3']]:[['shield','ar_p1'],['woman','ar_p2'],['wallet','ar_p3']];
  const extra=dr?`<div><div class="small b">${esc(t('ar_how'))}</div><div class="dauth mt8" style="padding:4px 14px 14px">${'<div class="dsteps">'+['ds_acc','ds_veh','ds_doc'].map((k,i)=>`<div><i>${i+1}</i><span class="ell">${esc(t(k))}</span></div>`).join('')+'</div>'}<div class="tiny mt8" style="opacity:.8">${esc(t('ar_how_s'))}</div></div></div>
  <div><div class="small b">${esc(t('ar_need'))}</div><div class="dneed mt8">${[['card','dd_cnicf'],['ticket','dr_lic'],['image','dd_reg'],['camera','dd_selfie']].map(([i,k])=>`<div><span class="ic sm plain">${ic(i,'sm')}</span><span class="ell">${esc(t(k))}</span></div>`).join('')}</div></div>`:'';
  return{html:`<div class="scr fc-role">${head(t('app_name'),{right:langSeg()})}<div class="scroll"><div class="col gap18">
  ${fcCity(t(dr?'ar_drv_h':'ar_pax_h'),t(dr?'ar_drv_p':'ar_pax_p'),t(dr?'acc_drv':'acc_pax'),dr?'driver':'passenger')}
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
  if(!u.ref)u.ref='FlyCaro'+uid().slice(0,5).toUpperCase();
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
  if(FLYCARO_SYNC.preview){
    L({sos_team:['Practice alert stored in this browser only.','یہ ٹیسٹ الرٹ صرف اس براؤزر میں محفوظ ہے۔'],
      sos_p:['Practice only. No emergency services will be contacted.','صرف ٹیسٹ ہے۔ کسی ہنگامی سروس سے رابطہ نہیں ہوگا۔']});
    startLive();
  }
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
  openCommunityInvite();
  window.finishFlyCaroIntro?.();
  window.addEventListener('beforeunload',saveNow);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
}
if(FLYCARO_SYNC.ready)FLYCARO_SYNC.ready.then(boot);
