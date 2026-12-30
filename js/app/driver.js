'use strict';
/* ================= DRIVER MODE ================= */
L({role_h:['Are you a passenger or a driver?','آپ مسافر ہیں یا ڈرائیور؟'],role_s:['You can change the mode later','آپ بعد میں موڈ تبدیل کر سکتے ہیں'],role_pax:['Passenger','مسافر'],role_drv:['Driver','ڈرائیور'],
mode_pax_ok:['Passenger mode','مسافر موڈ'],mode_drv_ok:['Driver mode','ڈرائیور موڈ'],sw_to_drv:['Switch to Driver mode','ڈرائیور موڈ پر جائیں'],sw_to_drv_s:['Drive with FlyCaro and earn on your schedule','FlyCaro کے ساتھ گاڑی چلائیں اور اپنی مرضی سے کمائیں'],sw_to_pax:['Switch to Passenger mode','مسافر موڈ پر جائیں'],
dv_car:['Car','کار'],dv_bike:['Bike','بائیک'],dv_rick:['Rickshaw','رکشہ'],dv_car_s:['Go, Comfort AC or XL','گو، کمفرٹ اے سی یا ایکس ایل'],dv_bike_s:['Fast single-rider trips','تیز سنگل سوار ٹرپس'],dv_rick_s:['Affordable 3-seat rides','کم خرچ 3 سیٹ رائیڈز'],
dr_h:['Become a driver','ڈرائیور بنیں'],dr_step:['Step {a} of {b}','مرحلہ {a} از {b}'],dr_s1:['Choose your vehicle','اپنی گاڑی منتخب کریں'],dr_s2:['Vehicle details','گاڑی کی تفصیل'],dr_s3:['Your identity','آپ کی شناخت'],dr_s4:['Upload documents','دستاویزات اپلوڈ کریں'],
dr_cat:['Car category','کار کیٹیگری'],dr_make:['Make & model','کمپنی اور ماڈل'],dr_make_ph:['e.g. Suzuki Cultus','مثلاً سوزوکی کلٹس'],dr_color:['Colour','رنگ'],dr_color_ph:['e.g. White','مثلاً سفید'],dr_year:['Model year','ماڈل سال'],dr_plate:['Number plate','نمبر پلیٹ'],dr_plate_ph:['e.g. AVM-482','مثلاً AVM-482'],
dr_cnic:['CNIC number','شناختی کارڈ نمبر'],dr_cnic_ph:['42101-1234567-1','42101-1234567-1'],dr_lic:['Driving licence number','ڈرائیونگ لائسنس نمبر'],dr_lic_ph:['e.g. KHI-123456','مثلاً KHI-123456'],dr_gender_note:['Gender from your account: {g}. Female drivers also receive Women Route requests.','اکاؤنٹ کی صنف: {g}۔ خاتون ڈرائیورز کو ویمن روٹ کی درخواستیں بھی ملتی ہیں۔'],
dd_cnicf:['CNIC front','شناختی کارڈ (سامنے)'],dd_cnicb:['CNIC back','شناختی کارڈ (پیچھے)'],dd_lic:['Driving licence','ڈرائیونگ لائسنس'],dd_reg:['Vehicle registration','گاڑی کی رجسٹریشن'],dd_selfie:['Profile selfie','پروفائل سیلفی'],dd_tap:['Tap to upload','اپلوڈ کے لیے ٹیپ کریں'],dd_ok:['Uploaded','اپلوڈ ہو گیا'],
dr_next:['Continue','جاری رکھیں'],dr_submit:['Submit for review','جائزے کے لیے جمع کرائیں'],dr_err_req:['Please fill in all fields','براہِ کرم تمام خانے پُر کریں'],dr_err_cnic:['Enter a valid 13-digit CNIC','درست 13 ہندسوں کا شناختی کارڈ نمبر لکھیں'],dr_err_year:['Enter a year between 2005 and {y}','2005 سے {y} کے درمیان سال لکھیں'],dr_err_docs:['Upload all 5 documents','تمام 5 دستاویزات اپلوڈ کریں'],
dp_h:['Application under review','درخواست زیرِ جائزہ'],dp_s:['We’re checking your documents. The automatic checks take a few seconds.','ہم آپ کی دستاویزات کی جانچ کر رہے ہیں۔ خودکار جانچ میں چند سیکنڈ لگتے ہیں۔'],dp1:['Documents received','دستاویزات موصول'],dp2:['Identity verified','شناخت کی تصدیق'],dp3:['Vehicle approved','گاڑی منظور'],dp4:['Account activated','اکاؤنٹ فعال'],n_dapp_t:['You’re approved to drive!','آپ کو ڈرائیونگ کی منظوری مل گئی!'],n_dapp_b:['Go online to start receiving ride requests.','رائیڈ درخواستیں وصول کرنے کے لیے آن لائن ہوں۔'],
nav_drive:['Drive','ڈرائیو'],nav_earn:['Earnings','کمائی'],nav_drides:['Rides','رائیڈز'],nav_account:['Account','اکاؤنٹ'],
d_online:['Online','آن لائن'],d_offline:['Offline','آف لائن'],d_go_on:['Go online','آن لائن ہوں'],d_go_off:['Go offline','آف لائن ہوں'],d_off_h:['You’re offline','آپ آف لائن ہیں'],d_off_s:['Go online to start receiving ride requests near you.','قریبی رائیڈ درخواستیں وصول کرنے کے لیے آن لائن ہوں۔'],d_on_toast:['You’re online — requests will appear here','آپ آن لائن ہیں — درخواستیں یہاں نظر آئیں گی'],d_off_toast:['You’re offline','آپ آف لائن ہیں'],
d_today:['Today','آج'],d_earn_today:['Earned today','آج کی کمائی'],d_rides_today:['Rides today','آج کی رائیڈز'],d_acc:['Acceptance','قبولیت'],d_reqs:['Ride requests','رائیڈ درخواستیں'],d_wait:['Looking for passengers near you…','آپ کے قریب مسافر تلاش ہو رہے ہیں…'],
d_live:['Live passenger','لائیو مسافر'],d_away:['{n} km away','{n} کلومیٹر دور'],d_accept:['Accept for {a}','{a} میں قبول کریں'],d_offer:['Offer {a}','{a} پیش کریں'],d_skip:['Skip','چھوڑیں'],d_sent:['Offer sent · {a}','پیشکش بھیجی · {a}'],d_sent_s:['Waiting for the passenger to choose…','مسافر کے انتخاب کا انتظار…'],d_withdraw:['Withdraw','واپس لیں'],
d_lost:['Passenger chose another driver','مسافر نے دوسرا ڈرائیور منتخب کیا'],d_pax_cxl:['The passenger cancelled the request','مسافر نے درخواست منسوخ کر دی'],d_won:['Offer accepted — head to pickup','پیشکش قبول — پک اپ کی طرف چلیں'],d_counter_l:['Counter offer','کاؤنٹر آفر'],
dt_pick:['Pick up {n}','{n} کو لیں'],dt_wait:['Waiting for {n}','{n} کا انتظار'],dt_drop:['Drop off at {p}','{p} پر اتاریں'],dt_left:['{km} · {m}','{km} · {m}'],dt_arrived:['I’ve arrived','میں پہنچ گیا'],dt_start:['Start ride','رائیڈ شروع کریں'],dt_complete:['Complete ride','رائیڈ مکمل کریں'],
dt_pin_h:['Enter passenger’s PIN','مسافر کا پن درج کریں'],dt_pin_s:['Ask {n} for their 4-digit trip PIN before starting.','شروع کرنے سے پہلے {n} سے 4 ہندسوں کا ٹرپ پن پوچھیں۔'],dt_pin_demo:['Demo passenger PIN: {p}','ڈیمو مسافر پن: {p}'],dt_pin_bad:['Wrong PIN — check with the passenger','غلط پن — مسافر سے دوبارہ پوچھیں'],dt_pin_ok:['PIN verified — ride started','پن کی تصدیق — رائیڈ شروع'],
dt_waiting:['Waiting {t}','انتظار {t}'],dt_reach:['You’ve reached the pickup point','آپ پک اپ پوائنٹ پر پہنچ گئے'],dt_end_early:['End the ride before reaching the destination?','منزل پر پہنچنے سے پہلے رائیڈ ختم کریں؟'],dt_end:['End ride','رائیڈ ختم کریں'],
dt_cancel:['Cancel ride','رائیڈ منسوخ کریں'],dt_cancel_q:['Why are you cancelling?','آپ منسوخ کیوں کر رہے ہیں؟'],dcr1:['Passenger not at pickup','مسافر پک اپ پر نہیں'],dcr2:['Passenger asked to cancel','مسافر نے منسوخی کا کہا'],dcr3:['Vehicle problem','گاڑی میں مسئلہ'],dcr4:['Pickup too far','پک اپ بہت دور'],dt_cancelled:['Ride cancelled','رائیڈ منسوخ'],
dt_pay:['Payment','ادائیگی'],dt_fare:['Trip fare','ٹرپ کرایہ'],dt_steps1:['Pickup','پک اپ'],dt_steps2:['On ride','رائیڈ میں'],dt_steps3:['Done','مکمل'],
dd_h:['Ride completed','رائیڈ مکمل'],dd_collect:['Collect {a} in cash','{a} نقد وصول کریں'],dd_paid:['{a} paid in the app','{a} ایپ میں ادا ہو گئے'],dd_comm:['Platform fee (10%)','پلیٹ فارم فیس (10%)'],dd_earn:['Your earning','آپ کی کمائی'],dd_rate:['Rate {n}','{n} کو ریٹ کریں'],dd_done:['Done','مکمل'],dd_thanks:['Earning added to your balance','کمائی آپ کے بیلنس میں شامل'],
de_h:['Earnings','کمائی'],de_week:['This week','اس ہفتے'],de_bal:['Balance','بیلنس'],de_bal_s:['Card & wallet earnings minus fees on cash rides','کارڈ اور والیٹ کی کمائی منفی نقد رائیڈز کی فیس'],de_out:['Cash out','رقم نکالیں'],de_out_h:['Cash out to','رقم نکالیں بذریعہ'],de_out_min:['Minimum cash-out is {a}','کم از کم {a} نکال سکتے ہیں'],de_out_ok:['{a} sent to {m}','{a} {m} کو بھیج دیے'],de_bank:['Bank account','بینک اکاؤنٹ'],
de_trips:['Trips','ٹرپس'],de_online:['Online time','آن لائن وقت'],de_hist:['Recent earnings','حالیہ کمائی'],de_none:['No completed rides yet — go online to start earning.','ابھی کوئی رائیڈ مکمل نہیں — کمانے کے لیے آن لائن ہوں۔'],de_cash:['Cash','نقد'],de_app:['In-app','ایپ میں'],
dh_h:['Ride history','رائیڈ ہسٹری'],dh_all:['All','سب'],dh_done:['Completed','مکمل'],dh_cxl:['Cancelled','منسوخ'],dh_none:['No rides here yet','یہاں ابھی کوئی رائیڈ نہیں'],
da_h:['Account','اکاؤنٹ'],da_vehicle:['Vehicle','گاڑی'],da_docs:['Documents','دستاویزات'],da_docs_ok:['All verified','سب تصدیق شدہ'],da_rating:['Rating','ریٹنگ'],da_rides:['Rides','رائیڈز'],da_since:['Driving since {y}','{y} سے ڈرائیونگ'],
d_chat_r1:['Okay, I’m coming out now','ٹھیک ہے، میں ابھی آ رہا ہوں'],d_chat_r2:['I’m at the gate','میں گیٹ پر ہوں'],d_chat_r3:['Thank you!','شکریہ!'],d_q1:['I’ve arrived','میں پہنچ گیا ہوں'],d_q2:['I’m 2 minutes away','میں 2 منٹ دور ہوں'],d_q3:['Please share your exact location','براہِ کرم درست مقام بتائیں'],
n_dmsg:['New message from {n}','{n} کا نیا پیغام'],demo_drv_btn:['Try the driver app','ڈرائیور ایپ آزمائیں'],demo_drv_hi:['Demo driver ready — go online to receive requests','ڈیمو ڈرائیور تیار — درخواستوں کے لیے آن لائن ہوں'],
drv_live_off:['Live driver offer','لائیو ڈرائیور پیشکش'],drv_cxl_pax:['Your driver cancelled — finding another driver','آپ کے ڈرائیور نے منسوخ کیا — دوسرا ڈرائیور تلاش ہو رہا ہے'],drv_app:['App driver','ایپ ڈرائیور']});
if(!DB.market)DB.market={reqs:{},offers:{},rides:{},chat:{}};
const DRV_SCREENS=['dtopup','dreg','dpending','dhome','dtrip','ddone','dearn','drides','dprof','droutes','droute','drouted','dfleet','dluxed','ddocs','ddoc'];
const DVEH={bike:{icon:'bike',img:VASSET.bike},rickshaw:{icon:'route',img:VASSET.rickshaw},go:{icon:'car',img:VASSET.go},comfort:{icon:'car',img:VASSET.comfort},xl:{icon:'van',img:VASSET.xl}};
const driverTypeForCat=k=>k==='bike'?'bike':k==='rickshaw'?'rickshaw':'car';
let COMMISSION=.10;
function D(){const u=U();return u&&u.driver}
function isDriverMode(){const u=U();return !!u&&u.mode==='driver'}
function homeFor(){const u=U();if(!u)return'welcome';if(roleOf(u)==='driver'){const d=u.driver;return !d||!d.status?'dreg':d.status==='pending'||d.status==='rejected'?'dpending':'dhome'}return'home'}
function drvServes(v,req){if(!v||v.type==='lux')return false;if(v.type==='van')return req==='xl';const c=v.cat;if(c==='xl')return['xl','comfort','go'].includes(req);if(c==='comfort')return['comfort','go'].includes(req);return c===req}
function drvLoc(){if(FLYCARO_SYNC.preview)return {...PL.gulshan,ts:Date.now()};const u=U();if(LIVE.st==='ok'&&LIVE.p&&Date.now()-(LIVE.p.ts||0)<120000)return LIVE.p;const l=u&&u.liveLoc;if(l&&l.x!=null&&Date.now()-(l.ts||0)<120000)return l;return null}
function drvRides(d){return(d.ridesBase||0)+(d.history||[]).filter(h=>h.status==='completed').length}
function drvCarName(d){return d.vehicle?((d.vehicle.make||'')+' ').trim():''}
/* ---------- marketplace shared between passengers & drivers (all tabs on this device) ---------- */
function mergeMarket(a,b){return FLYCARO_SHARED.mergeMarket(a,b)}
const MK_KEYS=['reqs','offers','rides','chat','routes','seats','posts','bids','lux','rent','cnets','crides','creq','sos','support','payreq','pools'];
function mk(){if(!DB.market)DB.market={};MK_KEYS.forEach(k=>{if(!DB.market[k])DB.market[k]={}});return DB.market}
function publishReq(tr){const u=U();if(!u||!tr)return;const M=mk(),old=M.reqs[tr.id];
  M.reqs[tr.id]={id:tr.id,paxN:tr.kind==='pool'?1+(tr.co||[]).length:1,coNames:tr.kind==='pool'?(tr.co||[]).map(c=>c.name):[],pax:u.id,paxName:u.name,paxRating:null,paxRides:u.trips.filter(x=>x.status==='completed').length,from:tr.from,to:tr.to,stops:tr.stops||[],veh:tr.veh,kind:tr.kind,seats:tr.seats||1,wpref:!!tr.wpref,van:tr.van||null,purpose:tr.purpose||null,round:!!tr.round,ac:tr.ac!==false,wait:tr.wait||0,fare:tr.total,pay:tr.pay,km:tr.km,min:tr.min,ts:old&&old.status==='open'?old.ts:Date.now(),status:'open',bad:tr.badDrv||[],upd:Date.now()};saveNow()}
function reqUpdate(id,patch){const r=mk().reqs[id];if(!r)return;Object.assign(r,patch,{upd:Date.now()});saveNow()}
function mergeRealOffers(tr){
  const M=mk();let added=null,ch=false;tr.offers=tr.offers||[];
  for(const k in M.offers){const o=M.offers[k];if(o.req!==tr.id||(tr.badDrv||[]).includes(o.drv))continue;if(womenOnly(tr)&&o.info&&o.info.g!=='female')continue;if(!womenOK(U())&&o.info&&o.info.g==='female')continue;const oid='m:'+k,ex=tr.offers.find(x=>x.id===oid);
    if(o.status==='sent'){if(!ex){const off={id:oid,real:true,mkey:k,drvUid:o.drv,drv:{id:'u:'+o.drv,en:o.info.name,ur:o.info.name,car:o.info.car,plate:o.info.plate,r:o.info.r,n:o.info.n,g:o.info.g,av:o.info.av||null,cat:o.info.cat||'go',loc:o.info.loc||null},price:o.price,eta:o.eta,ts:o.ts,counter:o.price>tr.total};tr.offers.unshift(off);added=off;ch=true}else if(ex.price!==o.price){ex.price=o.price;ch=true}}
    else if(ex){tr.offers=tr.offers.filter(x=>x!==ex);ch=true}}
  if(!ch)return;save();
  if(added&&tr.autoMatch&&added.price<=tr.total){acceptBid(tr,added,true);render();return}
  const c=cur();if(c.n==='trip'&&c.p.id===tr.id){if(!S.sheet)render()}else if(added)toast(t('bid_new',{d:added.drv.en,a:money(added.price)}),{nt:1,icon:'car',go:()=>go('trip',{id:tr.id})});
}
function applyRide(tr){
  const r=mk().rides[tr.id];if(!r||r.drv!==tr.realDrv)return;
  if(r.loc&&Date.now()-(r.loc.ts||r.upd||0)<30000)tr.driverLoc={...r.loc};
  if(r.phase==='to_pickup'){tr.progress=r.progress||0}
  else if(r.phase==='arrived'){if(tr.status!=='arrived')setStatus(tr,'arrived')}
  else if(r.phase==='ongoing'){if(tr.status!=='ongoing')setStatus(tr,'ongoing');tr.progress=r.progress||0}
  else if(r.phase==='completed'){if(tr.status!=='completed'){finishTrip(tr)}}
  else if(r.phase==='cancelled'){const bad=tr.realDrv;tr.badDrv=(tr.badDrv||[]).concat(bad);tr.realDrv=null;tr.drv=null;tr.pin=null;tr.chk=null;beginSearch(tr);toast(t('drv_cxl_pax'),{icon:'alert',ms:4000});const c=cur();if(c.n==='trip'||c.n==='home')render()}
}
function onMarketSync(){
  const u=U();if(!u)return;
  const tr=activeTrip();
  if(tr&&tr.status==='searching')mergeRealOffers(tr);
  if(tr&&tr.realDrv)applyRide(tr);
  if(S.sheet===chatSheet||S.sheet===dChatSheet)renderSheet();
  else{const ct=tr&&tr.realDrv?(mk().chat[tr.id]||[]):[];const last=ct[ct.length-1];if(last&&last.from==='d'&&last.id!==S.lastDrvMsg&&Date.now()-last.ts<6000){S.lastDrvMsg=last.id;toast(t('n_dmsg',{n:dn(tr.drv)})+': '+last.text,{nt:1,icon:'msg',go:()=>A.chatDrv()})}}
  supportSync();
  if(isDriverMode()){driverSync();driverServiceSync()}else{paxServiceSync();if(commSync()){save();const c=cur();if(['net','community','detail','activity','home'].includes(c.n)&&!S.sheet)render()}}
}
/* ---------- role chooser ---------- */
function roleArt(){return `<svg viewBox="0 0 320 240" role="img" aria-hidden="true" style="width:100%;max-width:320px;height:auto">
  <g transform="rotate(-14 160 120)"><rect x="52" y="52" width="118" height="112" rx="16" fill="var(--tint2)"/><rect x="150" y="34" width="122" height="124" rx="16" fill="#9B30FF" opacity=".9"/><rect x="96" y="124" width="160" height="84" rx="16" fill="#C08BFF" opacity=".75"/><rect x="40" y="128" width="70" height="66" rx="14" fill="#E4CCFF"/></g>
  <g stroke="#15101E" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
   <path d="M64 214c2-40 18-64 46-64s40 22 44 64z" fill="#fff"/><circle cx="108" cy="104" r="22" fill="#fff"/><path d="M84 98c-6-22 10-38 26-36s30 14 24 34c-6-10-14-14-24-14s-18 6-26 16z" fill="#15101E"/><path d="M100 110c4 4 12 4 16 0" fill="none"/>
   <path d="M120 178c-6-8-4-20 6-24l10 2c4 8 0 18-6 24z" fill="#fff"/>
   <path d="M168 214c2-44 20-74 54-74s50 28 52 74z" fill="#fff"/><circle cx="222" cy="94" r="24" fill="#fff"/><path d="M198 88c-2-18 12-30 26-30s30 10 24 30c-4-6-10-8-18-8-10 0-20 2-32 8z" fill="#15101E"/><path d="M212 112c6 6 16 6 22 0" fill="none"/><path d="M206 104h.1M232 102h.1"/>
   <path d="M196 214c4-30 20-48 46-48s40 18 44 48" fill="none" stroke-width="9"/><path d="M190 166l44 26M260 150l-22 40" fill="none"/>
  </g></svg>`}
/* ---------- document verification ---------- */
const DOCSPEC={cnicf:{min:480,card:1},cnicb:{min:480,card:1},lic:{min:480,card:1},reg:{min:480},selfie:{min:320,face:1}};
const todayISO=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function imgStats(img){
  const k=Math.min(1,256/Math.max(img.width,img.height)),w=Math.max(8,Math.round(img.width*k)),h=Math.max(8,Math.round(img.height*k));
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,w,h);const d=x.getImageData(0,0,w,h).data;
  const g=new Float32Array(w*h);let sum=0;for(let i=0;i<w*h;i++){const v=.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2];g[i]=v;sum+=v}
  const mean=sum/g.length;let vs=0;for(let i=0;i<g.length;i++)vs+=(g[i]-mean)**2;const sd=Math.sqrt(vs/g.length);
  let ls=0,lq=0,n=0;for(let y=1;y<h-1;y++)for(let q=1;q<w-1;q++){const i=y*w+q,l=4*g[i]-g[i-1]-g[i+1]-g[i-w]-g[i+w];ls+=l;lq+=l*l;n++}
  const sharp=n?lq/n-(ls/n)**2:0;
  const c2=document.createElement('canvas');c2.width=9;c2.height=8;const x2=c2.getContext('2d',{willReadFrequently:true});x2.drawImage(img,0,0,9,8);const e=x2.getImageData(0,0,9,8).data;let hash='';
  for(let y=0;y<8;y++)for(let q=0;q<8;q++){const a=(y*9+q)*4,b=a+4;hash+=(e[a]+e[a+1]+e[a+2])>(e[b]+e[b+1]+e[b+2])?'1':'0'}
  return{mean:Math.round(mean),sd:Math.round(sd),sharp:Math.round(sharp),hash};
}
const hamming=(a,b)=>{let n=0;for(let i=0;i<a.length;i++)if(a[i]!==b[i])n++;return n};
/* checks one photo; others = {docKey: meta} already accepted, used for duplicate detection */
function checkDoc(file,kind,others){return new Promise(res=>{
  const spec=DOCSPEC[kind]||{min:320},bad=(k,v)=>res({ok:false,err:t(k,v)});
  if(!file||!/^image\/(jpeg|png|webp)$/.test(file.type))return bad('dv_e_type');
  if(file.size>10*1024*1024)return bad('dv_e_big');
  if(file.size<12*1024)return bad('dv_e_small');
  const img=new Image(),url=URL.createObjectURL(file);
  img.onerror=()=>{URL.revokeObjectURL(url);bad('dv_e_type')};
  img.onload=async()=>{
    URL.revokeObjectURL(url);const W=img.naturalWidth,H=img.naturalHeight,lo=Math.min(W,H),ar=Math.max(W,H)/lo;
    if(lo<spec.min)return bad('dv_e_res',{n:spec.min,w:W,h:H});
    if(spec.card&&(W<H||ar<1.3||ar>1.95))return bad('dv_e_card');
    if(spec.face&&H/W<.9)return bad('dv_e_portrait');
    const st=imgStats(img);
    if(st.mean<45)return bad('dv_e_dark');
    if(st.mean>235)return bad('dv_e_bright');
    if(st.sd<18)return bad('dv_e_blank');
    if(st.sharp<30)return bad('dv_e_blur');
    for(const [k,m] of Object.entries(others||{}))if(k!==kind&&m&&m.hash&&hamming(m.hash,st.hash)<=6)return bad('dv_e_dup',{d:t('dd_'+k)});
    if(spec.face&&'FaceDetector' in window){try{const f=await new window.FaceDetector({maxDetectedFaces:2}).detect(img);if(!f.length)return bad('dv_e_face');if(f.length>1)return bad('dv_e_faces')}catch(e){}}
    const s2=Math.min(1,(spec.thumb||240)/Math.max(W,H)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(W*s2));c.height=Math.max(1,Math.round(H*s2));c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    res({ok:true,thumb:c.toDataURL('image/jpeg',.75),meta:{w:W,h:H,size:file.size,...st,at:Date.now()}});
  };img.src=url;
})}
const CNIC_RE=/^[1-7]\d{4}-\d{7}-\d$/;
/* Pakistani CNIC: first digit = province (1-7), last digit odd = male, even = female */
function cnicErr(c,gender){c=fmtCnic(c);if(!/^\d{5}-\d{7}-\d$/.test(c))return'dr_err_cnic';if(!CNIC_RE.test(c))return'dr_err_cnic_prov';const odd=+c.slice(-1)%2===1;if(gender==='male'&&!odd)return'dr_err_cnic_g';if(gender==='female'&&odd)return'dr_err_cnic_g';return''}
const PLATE_RE=/^[A-Z]{2,4}-?\d{1,4}(-\d{2})?$/;
const LIC_RE=/^(?=.*\d)[A-Z0-9][A-Z0-9\/-]{4,19}$/i;
const futureDate=v=>!!v&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&v>todayISO();
/* full re-check used at review time */
function verifyDriver(d,u){
  const meta=d.docMeta||{},out=[],why=[];
  const miss=DDOCS.filter(k=>!d.docs||!d.docs[k]||!meta[k]);
  out.push({k:'vc_docs',ok:!miss.length,why:miss.length?t('vc_missing',{d:miss.map(k=>t('dd_'+k)).join(', ')}):''});
  const q=[];DDOCS.forEach((k,i)=>{const m=meta[k];if(!m)return;const sp=DOCSPEC[k];if(Math.min(m.w,m.h)<sp.min||m.mean<45||m.mean>235||m.sd<18||m.sharp<30)q.push(t('dd_'+k));DDOCS.slice(i+1).forEach(k2=>{const m2=meta[k2];if(m2&&hamming(m.hash,m2.hash)<=6)q.push(t('dd_'+k)+' = '+t('dd_'+k2))})});
  out.push({k:'vc_quality',ok:!miss.length&&!q.length,why:q.length?t('vc_badq',{d:q.join(', ')}):''});
  const ce=cnicErr(d.cnic,u.gender);const idw=[];if(ce)idw.push(t(ce));if(!futureDate(d.cnicExp))idw.push(t('dr_err_cexp'));if(!LIC_RE.test(d.license||''))idw.push(t('dr_err_lic'));if(!futureDate(d.licExp))idw.push(t('dr_err_lexp'));
  out.push({k:'vc_id',ok:!idw.length,why:idw.join(' · ')});
  const v=d.vehicle||{},vw=[];if(!PLATE_RE.test(String(v.plate||'').toUpperCase()))vw.push(t('dr_err_plate'));const y=+v.year,cy=new Date().getFullYear();if(!(y>=2005&&y<=cy+1))vw.push(t('dr_err_year',{y:cy+1}));
  out.push({k:'vc_veh',ok:!vw.length,why:vw.join(' · ')});
  const bad=OCR_KINDS.filter(k=>meta[k]&&meta[k].ocr&&meta[k].ocr.status==='mismatch');out.push({k:'vc_ocr',ok:!bad.length,why:bad.map(k=>t('dd_'+k)).join(', ')});
  return out;
}
/* ---------- registration ---------- */
function dFld(k,label,ph,o={}){const v=S.dr[k]||'';return `<div class="fld"><label for="dr_${k}">${esc(label)}</label><div class="inp" id="dr_${k}-w">${o.icon?ic(o.icon,'sm'):''}<input id="dr_${k}" type="${o.type||'text'}" ${o.type==='date'?`min="${todayISO()}"`:''} value="${esc(v)}" placeholder="${esc(ph||'')}" data-i="drf" data-k="${k}" ${o.im?`inputmode="${o.im}"`:''} ${o.max?`maxlength="${o.max}"`:''} dir="${o.dir||'auto'}" autocomplete="off"></div><div class="ferr" id="dr_${k}-e" hidden></div></div>`}
const DDOCS=['cnicf','cnicb','lic','reg','selfie'];
SC.dreg=()=>{
  const u=U();if(!S.dr){const cat=DVEH[u.dvType]?u.dvType:'go';S.dr={step:1,type:driverTypeForCat(cat),cat,make:'',color:'',year:'',plate:'',cnic:u.cnic||'',cnicExp:'',license:'',licExp:'',docs:{},docMeta:{},docErr:{}}}const r=S.dr,N=4;
  let body='';
  if(r.step===1){
    body=`<h2 class="h2">${esc(t('dr_s1'))}</h2><div class="col mt12" style="gap:10px">${Object.entries(DVEH).map(([k,v])=>`<button class="veh ${r.cat===k?'on':''}" data-a="drType" data-k="${k}"><div class="vi"><img class="vehicle-photo" data-veh="${k}" src="${v.img}" alt="" loading="lazy"></div><div class="grow"><b>${esc(vn(k))}</b><div class="small muted">${esc(VEH[k].sub[LANG==='ur'?1:0])}</div></div><span class="radio ${r.cat===k?'on':''}"></span></button>`).join('')}</div>${r.cat==='bike'?`<div class="banner info mt16">${ic('bike','sm')}<div>${esc(t('bk_reg'))}</div></div>`:''}`;
  }else if(r.step===2){
    body=`<h2 class="h2">${esc(t('dr_s2'))}</h2><div class="col mt12" style="gap:12px">${dFld('make',t('dr_make'),t('dr_make_ph'),{icon:(DVEH[r.cat]||DVEH.go).icon,max:40})}<div class="dtrow">${dFld('color',t('dr_color'),t('dr_color_ph'),{max:20})}${dFld('year',t('dr_year'),'2021',{im:'numeric',max:4,dir:'ltr'})}</div>${dFld('plate',t('dr_plate'),t('dr_plate_ph'),{icon:'card',max:12,dir:'ltr'})}</div>`;
  }else if(r.step===3){
    body=`<h2 class="h2">${esc(t('dr_s3'))}</h2><div class="col mt12" style="gap:12px">${dFld('cnic',t('dr_cnic'),t('dr_cnic_ph'),{icon:'card',im:'numeric',max:15,dir:'ltr'})}${dFld('cnicExp',t('dr_cexp'),'',{type:'date',dir:'ltr'})}${dFld('license',t('dr_lic'),t('dr_lic_ph'),{icon:'ticket',max:20,dir:'ltr'})}${dFld('licExp',t('dr_lexp'),'',{type:'date',dir:'ltr'})}
     <div class="banner info">${ic('info','sm')}<div>${esc(t('dr_cnic_rule',{g:t('g_'+(u.gender||'other'))}))}</div></div></div>`;
  }else{
    const dz=r.docErr||{};body=`<h2 class="h2">${esc(t('dr_s4'))}</h2><div class="banner info mt8">${ic('shield','sm')}<div>${esc(t('dv_info'))}</div></div><div class="docgrid mt12">${DDOCS.map(k=>{const v=r.docs[k],m=(r.docMeta||{})[k],e=dz[k],busyK=r.checking===k;return `<button class="doct ${v&&m?'ok':''} ${e?'bad':''}" data-a="drDoc" data-k="${k}" ${busyK?'disabled':''}>${busyK?`<span class="ic"><span class="spin"></span></span>`:v?`<span class="dimg" style="background-image:url(${v})"></span>`:`<span class="ic">${ic(k==='selfie'?'camera':'image')}</span>`}<b class="small">${esc(t('dd_'+k))}</b>${busyK?`<span class="tiny muted">${esc(t(r.ocring===k?'ocr_reading':'dv_checking'))}</span>`:e?`<span class="derr">${esc(e)}</span>`:v&&m?`<span class="tiny" style="color:var(--ok)">${ic('check','xs')} ${esc(t('dv_ok'))} · ${m.ocr?esc(ocrTag(m)):m.w+'×'+m.h}</span>`:`<span class="dhint muted">${esc(t(DOCSPEC[k].card?'dv_h_card':k==='selfie'?'dv_h_selfie':'dv_h_doc'))}</span>`}</button>`}).join('')}</div><input type="file" id="drfile" accept="image/jpeg,image/png,image/webp" hidden><div class="ferr mt8" id="drdocs-e" hidden>${esc(t('dr_err_docs'))}</div>${r.type!=='lux'?`<div class="sec"><h2>${esc(t('vp_h'))}</h2><span class="badge warn">${esc(t('required'))}</span></div><p class="tiny muted" style="margin:-4px 0 8px">${esc(t('vp_s'))}</p>${vphotoGrid(r.vphotos,'dr')}`:''}`;
  }
  return{html:`<div class="scr">${head(t('dr_h'),{right:`<span class="badge gray">${esc(t('dr_step',{a:r.step,b:N}))}</span>`}).replace('data-a="back"','data-a="drBack"')}
   <div class="pad"><div class="row" style="gap:6px">${[1,2,3,4].map(i=>`<span style="flex:1;height:5px;border-radius:3px;background:${i<=r.step?'var(--brand)':'var(--line)'}"></span>`).join('')}</div></div>
   <div class="scroll" style="padding-top:16px">${body}</div><div class="foot"><button class="btn" data-a="drNext">${esc(r.step<N?t('dr_next'):t('dr_submit'))}</button></div></div>`,
   mount:()=>{const f=$('#drfile');if(f&&!f._b){f._b=1;f.addEventListener('change',()=>{const file=f.files&&f.files[0];f.value='';if(file)drUpload(S.drDocK,file)})}cnicInput('dr_cnic');bindVph('lx');bindVph('dr')}};
};
async function drUpload(k,file){
  const r=S.dr;if(!r||!DDOCS.includes(k))return;r.docMeta=r.docMeta||{};r.docErr=r.docErr||{};r.checking=k;render();
  let res=await checkDoc(file,k,r.docMeta);
  if(S.dr!==r)return;
  if(res.ok&&OCR_KINDS.includes(k)){r.ocring=k;render();const o=await ocrVerify(k,file,{cnic:r.cnic,license:r.license});if(S.dr!==r)return;r.ocring=null;if(!o.ok)res={ok:false,err:o.err};else{res.meta.ocr=o.ocr;if(o.ocr&&o.ocr.expiry&&o.ocr.expiry>todayISO()){if(k==='lic'&&!r.licExp)r.licExp=o.ocr.expiry;if(k==='cnicf'&&!r.cnicExp)r.cnicExp=o.ocr.expiry}}}
  r.checking=null;
  if(res.ok){r.docs[k]=res.thumb;r.docMeta[k]=res.meta;delete r.docErr[k];toast(t('dv_ok_t',{d:t('dd_'+k)}),{icon:'check'})}
  else{delete r.docs[k];delete r.docMeta[k];r.docErr[k]=res.err;toast(res.err,{icon:'alert',ms:4500})}
  render();
}
function thumbOf(file){return new Promise((res,rej)=>{if(!/^image\//.test(file.type))return rej();const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const s2=Math.min(1,160/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*s2));c.height=Math.max(1,Math.round(img.height*s2));c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.7))};img.onerror=rej;img.src=u})}
I.drf=el=>{S.dr[el.dataset.k]=el.value;if(el.dataset.k==='cnic'){let v=el.value.replace(/\D/g,'').slice(0,13);if(v.length>12)v=v.slice(0,5)+'-'+v.slice(5,12)+'-'+v.slice(12);else if(v.length>5)v=v.slice(0,5)+'-'+v.slice(5);el.value=v;S.dr.cnic=v}if(el.dataset.k==='plate'){el.value=el.value.toUpperCase();S.dr.plate=el.value}};
A.drType=d=>{const r=S.dr;if(!r||!DVEH[d.k])return;r.cat=d.k;r.type=driverTypeForCat(d.k);render()};
A.drDoc=d=>{S.drDocK=d.k;const f=$('#drfile');if(f)f.click()};
A.drBack=()=>{if(S.dr&&S.dr.step>1){S.dr.step--;render()}else A.logout()};
A.drNext=()=>{
  const r=S.dr,u=U();const err=(k,m)=>{const e=$('#dr_'+k+'-e'),w=$('#dr_'+k+'-w');if(e){e.textContent=m;e.hidden=false}if(w)w.classList.add('err')};let ok=true;
  const cy=new Date().getFullYear();
  if(r.step===2){['make','color','plate'].forEach(k=>{if(!(r[k]||'').trim()){err(k,t('required'));ok=false}});if((r.make||'').trim().length===1){err('make',t('dr_err_make'));ok=false}if((r.plate||'').trim()&&!PLATE_RE.test(r.plate.trim().toUpperCase())){err('plate',t('dr_err_plate'));ok=false}const y=+r.year;if(!(y>=2005&&y<=cy+1)){err('year',t('dr_err_year',{y:cy+1}));ok=false}}
  if(r.step===3){r.cnic=fmtCnic(r.cnic);const ce=cnicErr(r.cnic,u.gender);if(ce){err('cnic',t(ce));ok=false}if(!futureDate(r.cnicExp)){err('cnicExp',t('dr_err_cexp'));ok=false}if(!LIC_RE.test((r.license||'').trim())){err('license',t('dr_err_lic'));ok=false}if(!futureDate(r.licExp)){err('licExp',t('dr_err_lexp'));ok=false}}
  if(r.step===4&&DDOCS.some(k=>!r.docs[k]||!(r.docMeta||{})[k])){$('#drdocs-e').hidden=false;ok=false}
  if(r.step===4&&(r.vphotos||[]).length<2){const e=$('#vph_dr-e');if(e){e.textContent=t('vp_err');e.hidden=false}ok=false}
  if(!ok){toast(t('dr_err_req'),{icon:'alert'});return}
  if(r.step<4){r.step++;render();return}
  const cat=DVEH[r.cat]?r.cat:'go',type=driverTypeForCat(cat);
  u.driver={status:'pending',vehicle:{type,cat,make:r.make.trim(),color:r.color.trim(),year:+r.year,plate:r.plate.trim().toUpperCase()},cnic:r.cnic,license:r.license.trim(),docs:{...r.docs},docMeta:{...r.docMeta},cnicExp:r.cnicExp,licExp:r.licExp,vphotos:[...(r.vphotos||[])],submitted:Date.now(),online:false,bal:0,history:[],rating:null,ratings:0,rSum:0,ridesBase:0,sent:0,won:0,onlineSec:0,loc:u.area||'gulshan',payouts:[]};
  if(r.docs.selfie)setDriverPhoto(r.docs.selfie);refreshVphS();
  S.dr=null;save();reset('dpending');
};
SC.dpending=()=>{const d=D(),u=U();const res=d?verifyDriver(d,u):[];const rej=d&&d.status==='rejected',st=d&&d.status==='approved'?9:rej||(d&&d.review==='admin')?9:S.dpStep||0;
  const rows=res.map((x,i)=>{const done=i<st,okx=done&&x.ok,fail=done&&!x.ok;return `<div class="vchk" style="opacity:${done||i===st?1:.45}"><span class="ic sm ${okx?'ok':fail?'bad':'plain'}">${i===st&&!rej?'<span class="spin"></span>':ic(okx?'check':fail?'x':'clock','sm')}</span><div class="grow"><div class="small b">${esc(t(x.k))}</div>${fail&&x.why?`<div class="why">${esc(x.why)}</div>`:''}</div></div>`}).join('');
  return{html:`<div class="scr"><div class="scroll center" style="padding-top:28px">${rej?`<span class="ic lg bad" style="margin:0 auto;width:72px;height:72px;border-radius:24px">${ic('alert','lg')}</span>`:`<div class="radar"><i></i><i></i><i></i><div class="core">${ic('shield','lg')}</div></div>`}
   <h1 class="h2 mt16">${esc(t(rej?'dp_rej_h':d&&d.review==='admin'?'dp_adm_h':'dp_h'))}</h1><p class="muted small mt8" style="max-width:340px;margin-inline:auto">${esc(t(rej?'dp_rej_s':d&&d.review==='admin'?'dp_adm_s':'dp_s'))}</p>${rej&&d.rejReason?`<div class="banner err mt12" style="text-align:start">${ic('alert','sm')}<div><b>${esc(t('dp_adm_reason'))}</b> ${esc(d.rejReason)}</div></div>`:''}
   <div class="col mt24" style="gap:10px;text-align:start">${rows}</div></div>
   <div class="foot">${rej?`<button class="btn" data-a="dFix">${ic('edit','sm')}${esc(t('dp_fix'))}</button>`:''}<button class="btn line" data-a="logout" style="color:var(--bad);border-color:var(--bad-bg)">${ic('logout','sm')}${esc(t('logout_l'))}</button></div></div>`,
   mount:()=>{if(S.dpRun||!d||d.status!=='pending'||d.review==='admin')return;S.dpRun=1;S.dpStep=0;
     const step=()=>{if(cur().n!=='dpending'){S.dpRun=0;return}const d2=D();if(!d2){S.dpRun=0;return}const r2=verifyDriver(d2,U());S.dpStep++;
       if(S.dpStep>=r2.length){S.dpRun=0;if(r2.every(x=>x.ok)&&CFG().autoApprove!==true){d2.checks=r2;d2.review='admin';d2.reviewAt=Date.now();save();saveNow();render();return}if(r2.every(x=>x.ok)){d2.status='approved';d2.approvedAt=Date.now();d2.checks=r2;save();if(isLux(d2))(d2.lux||[]).forEach(publishLux);notify('ride','n_dapp_t','n_dapp_b',{},null,true);S.tab='dhome';render();toast(t('n_dapp_t'),{icon:'check'});setTimeout(()=>{if(cur().n==='dpending')reset('dhome')},700)}else{d2.status='rejected';d2.checks=r2;save();notify('ride','n_drej_t','n_drej_b',{},null,true);render()}return}
       render();setTimeout(step,900)};setTimeout(step,900)}};
};
A.dFix=()=>{const u=U(),d=D();if(!d)return;const v=d.vehicle||{},res=verifyDriver(d,u);const firstBad=res.findIndex(x=>!x.ok);
  S.dr={step:firstBad===3?2:firstBad===2?3:4,type:v.type||'car',cat:v.cat||'go',make:v.make||'',color:v.color||'',year:String(v.year||''),plate:v.plate||'',cnic:d.cnic||'',cnicExp:d.cnicExp||'',license:d.license||'',licExp:d.licExp||'',docs:{...(d.docs||{})},docMeta:{...(d.docMeta||{})},docErr:{},vphotos:[...(d.vphotos||[])],lphotos:[]};
  d.status=null;save();reset('dreg')};
/* ================= DRIVER SERVICES: shared routes · women route · van · luxury rentals · monthly · city to city ================= */
const isLux=d=>!!(d&&d.vehicle&&d.vehicle.type==='lux');
const isVan=d=>!!(d&&d.vehicle&&d.vehicle.type==='van');
const isBike=d=>!!(d&&d.vehicle&&(d.vehicle.type==='bike'||d.vehicle.cat==='bike'));
function dSvc(d){if(!d.svc)d.svc={pool:true,women:false};return d.svc}
function seatCap(d){const v=(d&&d.vehicle)||{};if(v.type==='van')return Math.max(1,(v.cap||12)-1);return{bike:1,rickshaw:2,go:3,comfort:3,xl:5}[v.cat]||3}
const dayKey=ts=>{const x=new Date(ts);return x.getFullYear()+'-'+(x.getMonth()+1)+'-'+x.getDate()};
const DOW=['sun','mon','tue','wed','thu','fri','sat'];
const rtDaysTxt=days=>!days||!days.length?'':days.length===7?t('daily'):WD.filter(([k])=>days.includes(k)).map(([,l])=>t(l)).join(', ');
const rtTitle=r=>r.type==='city'?esc(r.cityFrom)+' '+arrow()+' '+esc(r.cityTo):esc(pn(r.from))+' '+arrow()+' '+esc(pn(r.to));
/* next departure of a route (grace keeps a just-started departure "current" for the driver) */
function routeNext(r,from=Date.now(),grace=30*60000){
  if(!r||!r.time)return null;
  if(r.type==='city'){const ts=new Date(r.date+'T'+r.time).getTime();return ts>from-grace?ts:null}
  const [h,m]=r.time.split(':').map(Number);
  for(let i=-1;i<8;i++){const d=new Date(from);d.setDate(d.getDate()+i);d.setHours(h,m,0,0);if((r.days||[]).includes(DOW[d.getDay()])&&d.getTime()>from-grace)return d.getTime()}return null}
const seatsTaken=list=>list.filter(b=>b.status!=='cancelled'&&b.status!=='noshow').reduce((s,b)=>s+(b.seats||1),0);
function routeBookings(r,ts){const k=dayKey(ts),M=mk(),out=[...(((r.bk||{})[k])||[])];for(const id in M.seats){const b=M.seats[id];if(b.route===r.id&&b.day===k&&b.status!=='cancelled')out.push({...b,real:true,name:b.paxName})}return out}
function mktRouteLeft(r,ts){const k=dayKey(ts),M=mk();let n=(r.taken||{})[k]||0;for(const id in M.seats){const b=M.seats[id];if(b.route===r.id&&b.day===k&&b.status!=='cancelled')n+=b.seats||1}return Math.max(0,r.seats-n)}
function drvInfo(){const u=U(),d=D();return{name:u.name,car:drvCarName(d)||'',plate:(d.vehicle||{}).plate||'',r:d.rating?+(+d.rating).toFixed(1):null,n:drvRides(d),g:u.gender,av:u.avatarS||null,vph:d.vphS||null,cat:(d.vehicle||{}).cat||'comfort'}}
function publishRoute(r){const u=U(),M=mk(),taken={};Object.entries(r.bk||{}).forEach(([k,l])=>taken[k]=seatsTaken(l));
  M.routes[r.id]={id:r.id,type:r.type,from:r.from,to:r.to,cityFrom:r.cityFrom,cityTo:r.cityTo,date:r.date,time:r.time,days:r.days,seats:r.seats,fare:r.fare,womenOnly:!!r.womenOnly,note:r.note||'',status:r.paused||r.deleted?'off':'on',drv:u.id,info:drvInfo(),taken,upd:Date.now()};saveNow()}
const LUXCOL=c=>{c=String(c||'').toLowerCase();return /white|pearl/.test(c)?'#F1EDF8':/black/.test(c)?'#15101E':/silver|grey|gray/.test(c)?'#B9B4C8':/red|maroon/.test(c)?'#D2262B':/blue/.test(c)?'#2D5CB0':/green/.test(c)?'#2F5A48':/gold|beige/.test(c)?'#C9A45C':'#2A2340'};
function publishLux(L){const u=U(),d=D(),M=mk();M.lux[L.id]={...L,owner:u.id,ownerName:u.name,orating:d.rating?+(+d.rating).toFixed(1):null,status:L.paused||L.deleted||d.online===false?'off':'on',upd:Date.now()};saveNow()}
function luxAll(){const u=U(),live=mk().lux;return Object.values(live).filter(l=>!l.deleted&&l.owner&&l.status==='on'&&(!u||l.owner!==u.id)).map(l=>({id:'m:'+l.id,mid:l.id,k:l.k,ty:l.ty,en:l.en,ur:l.en,yr:l.yr,seats:l.seats,bags:l.bags,cc:l.cc,hp:l.hp,rate:l.rate,art:l.art,col:l.col,ft:(l.ft&&l.ft.length?l.ft:['ft_insured']),owner:l.owner,ownerName:l.ownerName,mode:l.mode,photos:l.photos||[]}))}
/* luxury listing form — shared by registration (state S.dr) and the fleet editor (state S.lxe) */
const LUX_FT={car:['ft_leather','ft_ac','ft_wifi','ft_water','ft_tint','ft_sun','ft_cabin','ft_ribbon','ft_insured','ft_gps'],bike:['ft_helmet','ft_abs','ft_insured','ft_gps','ft_rider']};
const lxState=s=>s==='dr'?S.dr:S.lxe;
function lxFld(st,s,k,label,ph,o={}){const v=st[k]==null?'':st[k];return `<div class="fld"><label for="lx_${k}">${esc(label)}</label><div class="inp" id="lx_${k}-w">${o.icon?ic(o.icon,'sm'):''}${o.pre?`<span class="pre">${o.pre}</span>`:''}<input id="lx_${k}" value="${esc(v)}" placeholder="${esc(ph||'')}" data-i="lxf" data-s="${s}" data-k="${k}" ${o.im?`inputmode="${o.im}"`:''} ${o.max?`maxlength="${o.max}"`:''} dir="${o.dir||'auto'}" autocomplete="off"></div><div class="ferr" id="lx_${k}-e" hidden></div></div>`}
I.lxf=el=>{const st=lxState(el.dataset.s);if(!st)return;let v=el.value;if(el.dataset.k==='plate'){v=v.toUpperCase();el.value=v}st[el.dataset.k]=v};
function luxForm(st,s){
  const bike=st.lk==='bike',cats=bike?['sport','cruiser','touring','classic']:['sedan','suv','exec','van','occ'];
  return `<div class="seg">${['car','bike'].map(k=>`<button data-a="lxSet" data-s="${s}" data-f="lk" data-v="${k}" class="${(st.lk||'car')===k?'on':''}">${ic(k==='bike'?'bike':'car','sm')}${esc(t(k==='bike'?'lux_bikes':'lux_cars'))}</button>`).join('')}</div>
  <div class="fld mt12"><span class="flabel">${esc(t('lx_cat'))}</span><div class="chips">${cats.map(c=>`<button class="chip ${st.lty===c?'on':''}" data-a="lxSet" data-s="${s}" data-f="lty" data-v="${c}">${esc(t('ty_'+c))}</button>`).join('')}</div></div>
  <div class="col mt12" style="gap:12px">${lxFld(st,s,'make',t('lx_model'),bike?'e.g. Kawasaki Ninja 400':'e.g. Toyota Land Cruiser V8',{icon:bike?'bike':'car',max:40})}
   <div class="dtrow">${lxFld(st,s,'color',t('dr_color'),t('dr_color_ph'),{max:20})}${lxFld(st,s,'year',t('dr_year'),'2022',{im:'numeric',max:4,dir:'ltr'})}</div>
   ${lxFld(st,s,'plate',t('dr_plate'),t('dr_plate_ph'),{icon:'card',max:12,dir:'ltr'})}
   ${bike?lxFld(st,s,'lcc',t('sp_cc'),'650',{im:'numeric',max:4,dir:'ltr'}):`<div class="dtrow">${lxFld(st,s,'lseats',t('sp_seats'),'4',{im:'numeric',max:2,dir:'ltr'})}${lxFld(st,s,'lbags',t('sp_bags'),'3',{im:'numeric',max:2,dir:'ltr'})}</div>`}
   ${lxFld(st,s,'rate',t('lx_rate'),bike?'2500':'6000',{pre:'Rs',im:'numeric',max:6,dir:'ltr'})}<div class="tiny muted" style="margin-top:-6px">${esc(t('lx_rate_s'))}</div></div>
  <div class="fld mt12"><span class="flabel">${esc(t('lx_mode'))}</span><div class="chips">${['chauffeur','self','both'].map(m=>`<button class="chip ${(st.lmode||'chauffeur')===m?'on':''}" data-a="lxSet" data-s="${s}" data-f="lmode" data-v="${m}">${esc(t('lm_'+m+(bike?'_b':'')))}</button>`).join('')}</div></div>
  <div class="fld mt12" id="lx_photos-w"><span class="flabel">${esc(t('vp_h'))} · ${esc(t('required'))}</span><div class="tiny muted" style="margin-bottom:6px">${esc(t('vp_s'))}</div>${vphotoGrid(st.lphotos,'lx')}<div class="ferr" id="lx_photos-e" hidden></div></div>
  <div class="fld mt12"><span class="flabel">${esc(t('lx_ft'))}</span><div class="chips">${LUX_FT[bike?'bike':'car'].map(k=>`<button class="chip ${(st.lft||[]).includes(k)?'on':''}" data-a="lxFt" data-s="${s}" data-k="${k}">${(st.lft||[]).includes(k)?ic('check','sm'):''}${esc(t(k))}</button>`).join('')}</div></div>`;
}
A.lxSet=d=>{const st=lxState(d.s);if(!st)return;st[d.f]=d.v;if(d.f==='lk'){st.lty=d.v==='bike'?'sport':'sedan';st.lft=[]}render()};
A.lxFt=d=>{const st=lxState(d.s);if(!st)return;st.lft=st.lft||[];const i=st.lft.indexOf(d.k);if(i>=0)st.lft.splice(i,1);else st.lft.push(d.k);render()};
function luxErrs(st){const e={},cy=new Date().getFullYear(),bike=st.lk==='bike';
  if((st.make||'').trim().length<3)e.make=t('dr_err_make');if(!(st.color||'').trim())e.color=t('required');
  const y=+st.year;if(!(y>=2000&&y<=cy+1))e.year=t('dr_err_year',{y:cy+1});
  if(!PLATE_RE.test(String(st.plate||'').trim().toUpperCase()))e.plate=t('dr_err_plate');
  if(bike){const c=+st.lcc;if(!(c>=100&&c<=2500))e.lcc=t('lx_err_cc')}else{const se=+st.lseats,b=+st.lbags;if(!(se>=2&&se<=15))e.lseats=t('lx_err_seats');if(!(b>=0&&b<=12)||st.lbags==='')e.lbags=t('lx_err_bags')}
  const r=+st.rate;if(!(r>=500&&r<=100000))e.rate=t('lx_err_rate');if((st.lphotos||[]).length<2)e.photos=t('vp_err');return e}
function showLxErrs(e){$$('[id^="lx_"][id$="-e"]').forEach(x=>{x.hidden=true});$$('[id^="lx_"][id$="-w"]').forEach(x=>x.classList.remove('err'));Object.entries(e).forEach(([k,m])=>{const el=$('#lx_'+k+'-e'),w=$('#lx_'+k+'-w');if(el){el.textContent=m;el.hidden=false}if(w)w.classList.add('err')});const f=Object.keys(e)[0];if(f){const w=$('#lx_'+f+'-w');if(w)w.scrollIntoView({block:'center',behavior:'smooth'})}}
function mkListing(st,id){const bike=st.lk==='bike',cc=+st.lcc||0;return{id:id||'L'+uid(),k:bike?'bike':'car',ty:st.lty||(bike?'sport':'sedan'),en:st.make.trim(),yr:+st.year,color:st.color.trim(),col:LUXCOL(st.color),plate:String(st.plate).trim().toUpperCase(),seats:bike?1:+st.lseats,bags:bike?0:+st.lbags,cc:bike?cc:0,hp:bike?Math.round(cc/6.5):0,rate:+st.rate,mode:st.lmode||'chauffeur',ft:[...(st.lft||[])],photos:[...(st.lphotos||[])],art:bike?'bike':st.lty==='suv'?'suv':st.lty==='van'?'van':'sedan',paused:false,created:Date.now()}}
/* ---------- driver: shared routes & city-to-city trips ---------- */
SC.droutes=()=>{const u=U(),d=D();if(!d||d.status!=='approved'||isLux(d))return SC.dhome();const svc=dSvc(d),routes=(d.routes||[]).filter(r=>!r.deleted),posts=dPosts(),cons=d.contracts||[];
  if(isBike(d))return{tab:'droutes',html:`<div class="scr">${head(t('nav_monthly'),{noBack:true,right:bellBtn()})}<div class="scroll">
   <div class="card"><div class="row" style="gap:12px;align-items:flex-start"><span class="ic">${ic('bike')}</span><div class="grow"><div class="b">${esc(t('bk_h'))}</div><div class="small muted mt4" style="line-height:1.55">${esc(t('bk_s'))}</div></div></div>
    <div class="div"></div><div class="tiny b muted">${esc(t('bk_get'))}</div><div class="col mt8" style="gap:8px">${[['bike','bk_g1'],...(u.gender==='female'?[['woman','bk_g2']]:[]),['calendar','bk_g3']].map(([i,k])=>`<div class="row" style="gap:10px"><span class="ic sm ok">${ic(i,'sm')}</span><div class="small">${esc(t(k))}</div></div>`).join('')}</div></div>
   <div class="sec"><h2>${esc(t('mo_req_h'))}</h2>${posts.length?`<span class="badge">${posts.length}</span>`:''}</div><p class="tiny muted" style="margin:-4px 0 10px">${esc(t('bk_mo_s'))}</p>
   ${posts.map(postCard).join('')||`<div class="card flat small muted center">${esc(t('mo_none'))}</div>`}
   ${cons.length?`<div class="sec"><h2>${esc(t('mo_contracts'))}</h2></div>${cons.map(c=>`<div class="card flat" style="margin-bottom:10px"><div class="row between start"><div class="grow" style="min-width:0"><div class="b ell">${esc(pn(c.from))} ${arrow()} ${esc(pn(c.to))}</div><div class="small muted">${esc(rtDaysTxt(c.days))} · ${esc(c.time)} · ${esc(c.paxName)}</div></div><div style="text-align:end"><div class="b">${money(c.price)}</div><div class="tiny muted">${esc(t('per_month'))}</div></div></div></div>`).join('')}`:''}
  </div></div>`};
  const rcard=r=>{const ts=r.run?r.run.ts:routeNext(r),bk=ts?routeBookings(r,ts):[],tk=seatsTaken(bk);return `<button class="card tap" data-a="drOpen" data-id="${r.id}" style="margin-bottom:10px;text-align:start;width:100%;display:block"><div class="row between start"><div class="grow" style="min-width:0"><div class="tiny b" style="color:${r.paused?'var(--muted)':'var(--ok)'}">${esc(t(r.paused?'rt_paused':'rt_active'))}${r.womenOnly?' · '+esc(t('rt_women')):''}</div><div class="b ell">${rtTitle(r)}</div><div class="small muted ell">${ts?esc(dayLabel(ts))+' · '+esc(fmtTime(ts)):esc(t('rt_none_next'))}${r.type==='city'?'':' · '+esc(rtDaysTxt(r.days))}</div></div><div style="text-align:end;flex:none"><div class="b">${money(r.fare)}</div><div class="tiny muted">${esc(t('per_seat'))}</div></div></div><div class="row mt8" style="gap:6px"><span class="badge ${tk?'ok':'gray'}">${ic('users','xs')}${esc(t('rt_booked',{a:tk,b:r.seats}))}</span>${r.run?`<span class="badge solid">${esc(t('rt_running'))}</span>`:''}</div></button>`};
  return{tab:'droutes',html:`<div class="scr">${head(t('nav_routes'),{noBack:true,right:bellBtn()})}<div class="scroll">
   <div class="card flat" style="background:linear-gradient(135deg,var(--ok-bg),var(--surface))"><div class="b small">${esc(t('rt_how_h'))}</div><div class="col mt8" style="gap:8px">${[1,2,3,4].map(i=>`<div class="row" style="gap:10px;align-items:flex-start"><span class="ic sm ok" style="font-weight:800;flex:none">${i}</span><div class="small" style="line-height:1.45">${esc(t('rt_g'+i))}</div></div>`).join('')}</div></div>
   <button class="row card flat mt12" data-a="dSvcPool" role="switch" aria-checked="${svc.pool!==false}" style="width:100%;text-align:start"><span class="ic sm ok">${ic('route','sm')}</span><div class="grow"><div class="b small">${esc(t('svc_pool'))}</div><div class="tiny muted">${esc(t('svc_pool_s'))}</div></div><span class="sw ${svc.pool!==false?'on':''}"></span></button>
   <div class="sec"><h2>${esc(t('rt_mine'))}</h2><button class="btn xs" data-a="drNew" data-k="local">${ic('plus','xs')}${esc(t('rt_new'))}</button></div>
   ${routes.filter(r=>r.type==='local').map(rcard).join('')||`<div class="card flat small muted center">${esc(t('rt_empty'))}</div>`}
   <div class="sec"><h2>${esc(t('rt_city_h'))}</h2><button class="btn xs line" data-a="drNew" data-k="city">${ic('plus','xs')}${esc(t('rt_new_city'))}</button></div>
   ${routes.filter(r=>r.type==='city').map(rcard).join('')||`<div class="card flat small muted center">${esc(t('rt_city_empty'))}</div>`}
   <div class="sec"><h2>${esc(t('mo_req_h'))}</h2>${posts.length?`<span class="badge">${posts.length}</span>`:''}</div><p class="tiny muted" style="margin:-4px 0 10px">${esc(t('mo_req_s'))}</p>
   ${posts.map(postCard).join('')||`<div class="card flat small muted center">${esc(t('mo_none'))}</div>`}
   ${cons.length?`<div class="sec"><h2>${esc(t('mo_contracts'))}</h2></div>${cons.map(c=>`<div class="card flat" style="margin-bottom:10px"><div class="row between start"><div class="grow" style="min-width:0"><div class="b ell">${esc(pn(c.from))} ${arrow()} ${esc(pn(c.to))}</div><div class="small muted">${esc(rtDaysTxt(c.days))} · ${esc(c.time)} · ${esc(c.paxName)}</div></div><div style="text-align:end"><div class="b">${money(c.price)}</div><div class="tiny muted">${esc(t('per_month'))}</div></div></div></div>`).join('')}`:''}
  </div></div>`}};
A.dSvcPool=()=>{const s=dSvc(D());s.pool=s.pool===false;save();render();toast(t(s.pool?'svc_pool_on':'svc_pool_off'),{icon:'route'})};
A.dSvcWomen=()=>{const u=U();if(u.gender!=='female')return;const s=dSvc(D());s.women=!s.women;S.botReqs=[];save();render();toast(t(s.women?'svc_w_on':'svc_w_off'),{icon:'woman'})};
A.drNew=d=>{if(isBike(D())){showSheet(()=>({title:t('bk_h'),body:`<p class="small" style="line-height:1.6">${esc(t('bk_s'))}</p>`,foot:`<button class="btn line" data-a="closeSheet">${esc(t('ok'))}</button>`}));return}const dv=D(),n0=new Date(Math.ceil((Date.now()+60000)/(5*60000))*5*60000);S.drf={type:d.k,from:d.k==='local'?{...drvLoc()}:null,to:null,cityFrom:'Karachi',cityTo:'Hyderabad',date:localISO(n0.getTime()).slice(0,10),time:String(n0.getHours()).padStart(2,'0')+':'+String(n0.getMinutes()).padStart(2,'0'),days:[],seats:Math.min(3,seatCap(dv)),fare:0,womenOnly:false,note:''};go('droute')};
SC.droute=()=>{const f=S.drf,d=D(),u=U();if(!f)return SC.droutes();const city=f.type==='city',cap=seatCap(d);
  const km=city?(CITY_DIST[f.cityFrom+'|'+f.cityTo]||0):(f.from&&f.to?roadKm(f.from,f.to):0),sug=city?r5(Math.max(500,km*6)):km?seatFare(km):0;if(!f.fare&&sug)f.fare=sug;
  const prow=(k,label,p,act)=>`<div class="pstop"><span class="mk">${k==='f'?'<span class="dt"></span>':'<span class="sq"></span>'}</span><button class="pbody" data-a="${act}"><div class="tiny muted">${esc(label)}</div><div class="b ell" style="font-size:16px">${p?esc(pn(p)):`<span class="muted">${esc(t('set_dest'))}</span>`}</div></button></div>`;
  const cchips=(sel,act)=>`<div class="chips" style="flex-wrap:nowrap;overflow-x:auto;margin:0 -18px;padding:2px 18px;scrollbar-width:none">${CITIES.map(c=>`<button class="chip ${sel===c?'on':''}" data-a="${act}" data-c="${c}">${c}</button>`).join('')}</div>`;
  return{html:`<div class="scr">${head(t(city?'rt_new_city':'rt_new'))}<div class="scroll">
   ${city?`<div class="fld"><label>${esc(t('ic_from'))}</label>${cchips(f.cityFrom,'drCF')}</div><div class="fld mt12"><label>${esc(t('ic_to'))}</label>${cchips(f.cityTo,'drCT')}</div>${km?`<div class="tiny muted mt8">${esc(t('ic_dist',{n:NUM(km)}))}</div>`:''}`
     :`<div class="plan-card">${prow('f',t('pickup'),f.from,'drFrom')}${prow('t',t('dest'),f.to,'drTo')}</div>${km?`<div class="tiny muted mt8">${esc(t('km',{n:km.toFixed(1)}))}</div>`:''}<div class="ferr" id="drroute-e" hidden></div>`}
   <div class="row mt12" style="gap:10px;align-items:flex-start">${city?`<div class="fld grow"><label for="drdate">${esc(t('start_date'))}</label><div class="inp" id="drdate-w"><input id="drdate" type="date" value="${f.date}" min="${localISO(Date.now()).slice(0,10)}" data-c="drdate" style="direction:ltr;text-align:start"></div><div class="ferr" id="drdate-e" hidden></div></div>`:''}<div class="fld grow"><label for="drtime">${esc(t('rt_dep'))}</label><div class="inp">${ic('clock','sm')}<input id="drtime" type="time" value="${f.time}" data-c="drtime" style="direction:ltr;text-align:start"></div></div></div>
   ${city?'':`<div class="fld mt12"><label>${esc(t('mp_days'))}</label><div class="chips">${WD.map(([k,l])=>`<button class="chip ${f.days.includes(k)?'on':''}" data-a="drDay" data-k="${k}">${esc(t(l))}</button>`).join('')}</div><div class="tiny muted mt4">${esc(f.days.length?t('rt_days_sel',{d:rtDaysTxt(f.days)}):t('rt_days_hint',{d:t('d_'+DOW[new Date().getDay()])}))}</div></div>`}
   <div class="card flat mt12"><div class="row between"><div><div class="b">${esc(t('rt_seats'))}</div><div class="tiny muted">${esc(t('rt_seats_s',{n:cap}))}</div></div><div class="stepper"><button data-a="drSeats" data-v="-1" ${f.seats<=1?'disabled':''} aria-label="−">${ic('minus','sm')}</button><span>${f.seats}</span><button data-a="drSeats" data-v="1" ${f.seats>=cap?'disabled':''} aria-label="+">${ic('plus','sm')}</button></div></div></div>
   <div class="fld mt12"><label for="drfare">${esc(t('rt_fare'))}</label><div class="inp" id="drfare-w">${ic('cash','sm')}<span class="pre">Rs</span><input id="drfare" type="number" inputmode="numeric" value="${f.fare||''}" placeholder="${sug||''}" data-i="drfare" style="direction:ltr;text-align:start"></div>${sug?`<div class="tiny muted">${esc(t('offer_rec',{a:money(sug)}))} <button class="link tiny" data-a="drSug" data-v="${sug}">${esc(t('apply'))}</button></div>`:''}<div class="ferr" id="drfare-e" hidden></div></div>
   ${u.gender==='female'?`<button class="row card flat mt12" data-a="drWomen" role="switch" aria-checked="${!!f.womenOnly}" style="width:100%;text-align:start"><span class="ic sm" style="background:#FDE7F1;color:#C8246E">${ic('woman','sm')}</span><div class="grow"><div class="b small">${esc(t('rt_women_t'))}</div><div class="tiny muted">${esc(t('rt_women_s'))}</div></div><span class="sw ${f.womenOnly?'on':''}"></span></button>`:''}
  </div><div class="foot"><button class="btn" data-a="drSave">${ic('check','sm')}${esc(t('rt_publish'))}</button></div></div>`};
};
A.drFrom=()=>{S.pickCb=p=>{S.drf.from=p};go('pick',{field:'from'})};
A.drTo=()=>{S.pickCb=p=>{S.drf.to=p};go('pick',{field:'to'})};
A.drCF=d=>{S.drf.cityFrom=d.c;S.drf.fare=0;render()};A.drCT=d=>{S.drf.cityTo=d.c;S.drf.fare=0;render()};
A.drDay=d=>{const a=S.drf.days,i=a.indexOf(d.k);if(i>=0)a.splice(i,1);else a.push(d.k);render()};
A.drSeats=d=>{const f=S.drf;f.seats=clamp(f.seats+(+d.v),1,seatCap(D()));render()};
A.drSug=d=>{S.drf.fare=+d.v;render()};A.drWomen=()=>{S.drf.womenOnly=!S.drf.womenOnly;render()};
I.drfare=el=>{S.drf.fare=+el.value||0};I.drtime=el=>{if(el.value)S.drf.time=el.value};I.drdate=el=>{if(el.value)S.drf.date=el.value};
A.drSave=()=>{
  const f=S.drf,d=D();if(!f)return;let ok=true;const city=f.type==='city';
  if(city){if(f.cityFrom===f.cityTo){toast(t('rt_err_city'),{icon:'alert'});return}const ts=new Date(f.date+'T'+f.time).getTime();if(!(ts>Date.now()-5*60000)){setErr('drdate',t('rt_err_past'));ok=false}}
  else{if(!f.from||!f.to||dist(f.from,f.to)<.5){const e=$('#drroute-e');if(e){e.textContent=t('rt_err_route');e.hidden=false}ok=false}if(!f.days.length)f.days=[DOW[new Date().getDay()]];}
  const min=city?300:50;if(!(f.fare>=min&&f.fare<=(city?20000:5000))){setErr('drfare',t('rt_err_fare',{a:money(min)}));ok=false}
  if(!ok){toast(t('dr_err_req'),{icon:'alert'});return}
  const r={id:'R'+uid(),type:f.type,from:city?null:{...f.from},to:city?null:{...f.to},cityFrom:city?f.cityFrom:null,cityTo:city?f.cityTo:null,date:city?f.date:null,time:f.time,days:city?[]:[...f.days],seats:f.seats,fare:Math.round(f.fare),womenOnly:!!(f.womenOnly&&U().gender==='female'),created:Date.now(),bk:{},paused:false,botAt:Date.now()+6000};
  d.routes=d.routes||[];d.routes.unshift(r);S.drf=null;save();publishRoute(r);S.tab='droutes';reset('droutes');go('drouted',{id:r.id});toast(t('rt_published'),{icon:'check'});
};
A.drOpen=d=>go('drouted',{id:d.id});
SC.drouted=p=>{const d=D(),r=(d.routes||[]).find(x=>x.id===p.id);if(!r)return SC.droutes();const ts=r.run?r.run.ts:routeNext(r),bk=ts?routeBookings(r,ts):[],tk=seatsTaken(bk);
  const brow=b=>`<div class="lrow" style="cursor:default"><span class="avatar sm">${esc(initials(b.name||'P'))}</span><div class="grow" style="min-width:0"><div class="b small ell">${esc(b.name||'')}${b.real?` <span class="badge solid" style="padding:0 6px;font-size:10px">${esc(t('d_live'))}</span>`:''}</div><div class="tiny muted">${esc(t('seats_booked',{n:b.seats||1}))} · ${esc(b.pay==='cash'?t('pay_cash'):t('de_app'))}</div></div>${b.status==='picked'?`<span class="badge ok">${ic('check','xs')}${esc(t('rt_onboard'))}</span>`:b.status==='done'?`<span class="badge gray">${esc(t('dh_done'))}</span>`:r.run?`<button class="btn xs ok" data-a="drPick" data-r="${r.id}" data-id="${b.id}">${esc(t('rt_pick'))}</button>`:`<span class="badge gray">${esc(t('rt_booked_l'))}</span>`}</div>`;
  return{html:`<div class="scr">${head(t(r.type==='city'?'rt_city':'rt_local'))}<div class="scroll">
   <div class="card"><div class="tiny b" style="color:${r.paused?'var(--muted)':'var(--ok)'}">${esc(t(r.paused?'rt_paused':'rt_active'))}${r.womenOnly?' · '+esc(t('rt_women')):''}</div><div class="h3 mt4">${rtTitle(r)}</div>
    <div class="small muted mt4">${esc(r.type==='city'?r.date:rtDaysTxt(r.days))} · ${esc(r.time)} · ${money(r.fare)} ${esc(t('per_seat'))}</div>
    ${ts?`<div class="row mt12" style="gap:8px"><span class="badge">${ic('clock','xs')}${esc(dayLabel(ts))} · ${esc(fmtTime(ts))}</span><span class="badge ${tk?'ok':'gray'}">${ic('users','xs')}${esc(t('rt_booked',{a:tk,b:r.seats}))}</span></div>`:`<div class="small muted mt12">${esc(t('rt_none_next'))}</div>`}</div>
   <div class="sec"><h2>${esc(t('rt_pax'))}</h2></div>
   ${bk.length?`<div class="group">${bk.map(brow).join('')}</div>`:`<div class="card flat small muted center">${esc(t('rt_no_pax'))}</div>`}
   ${r.run?`<div class="banner info mt12">${ic('nav','sm')}<div>${esc(t('rt_run_s'))}</div></div>`:''}
   <div class="row mt16" style="gap:8px">${r.run?'':`<button class="btn sm line grow" data-a="drPause" data-id="${r.id}">${esc(t(r.paused?'rt_resume':'rt_pause'))}</button><button class="btn sm line grow" data-a="drDel" data-id="${r.id}" style="color:var(--bad)">${esc(t('rt_delete'))}</button>`}</div>
  </div><div class="foot">${r.run?`<button class="btn ok" data-a="drFinish" data-id="${r.id}">${ic('flag','sm')}${esc(t('rt_finish'))}</button>`:`<button class="btn ${tk&&!r.paused?'':'off'}" data-a="drStart" data-id="${r.id}">${ic('nav','sm')}${esc(t('rt_start'))}</button>`}</div></div>`};
};
const myRoute=id=>(D().routes||[]).find(x=>x.id===id);
A.drPause=d=>{const r=myRoute(d.id);if(!r)return;r.paused=!r.paused;save();publishRoute(r);render()};
A.drDel=d=>{const r=myRoute(d.id);if(!r)return;confirmDlg({icon:'alert',title:t('rt_del_q'),ok:t('rt_delete'),cancel:t('cancel'),onOk:()=>{r.deleted=true;const ts=routeNext(r);if(ts){const M=mk();routeBookings(r,ts).filter(b=>b.real).forEach(b=>{const x=M.seats[b.id];if(x){x.status='driver_cxl';x.upd=Date.now()}})}save();publishRoute(r);reset('droutes')}})};
A.drStart=d=>{const r=myRoute(d.id),dv=D();if(!r)return;if(needTopup(dv)){toast(t('tp_need_h',{a:money(MIN_BAL)}),{icon:'wallet'});go('dtopup');return}if(dv.active){toast(t('have_active'),{icon:'alert'});return}const ts=routeNext(r);if(!ts||!seatsTaken(routeBookings(r,ts))){toast(t('rt_no_pax'),{icon:'info'});return}r.run={ts,startedAt:Date.now()};save();render();toast(t('rt_started'),{icon:'nav'})};
A.drFinish=d=>{const r=myRoute(d.id),dv=D();if(!r||!r.run)return;const k=dayKey(r.run.ts),bk=routeBookings(r,r.run.ts),M=mk();
  const done=bk.filter(b=>b.status==='picked');if(!done.length){confirmDlg({icon:'alert',title:t('rt_none_picked'),ok:t('rt_finish'),cancel:t('cancel'),onOk:()=>finishRoute(r,bk,k)});return}finishRoute(r,bk,k)};
function finishRoute(r,bk,k){const dv=D(),M=mk();let seats=0,names=[];
  bk.forEach(b=>{const st=b.status==='picked'?'done':'noshow';if(st==='done'){seats+=b.seats||1;names.push(b.name)}if(b.real){const x=M.seats[b.id];if(x){x.status=st;x.upd=Date.now()}}else b.status=st});
  const fare=seats*r.fare,comm=Math.round(fare*COMMISSION),earn=fare-comm;
  if(fare){dv.bal=(dv.bal||0)-comm;dv.history=dv.history||[];const city=r.type==='city',F0=city?{en:r.cityFrom,ur:r.cityFrom,x:0,y:0}:r.from,T0=city?{en:r.cityTo,ur:r.cityTo,x:0,y:0}:r.to,km=city?(CITY_DIST[r.cityFrom+'|'+r.cityTo]||0):+roadKm(r.from,r.to).toFixed(1);
    bk.filter(b=>b.status==='done'||b.status==='picked').forEach(b=>{const f=(b.seats||1)*r.fare,c=Math.round(f*COMMISSION);dv.history.unshift({id:'rt'+uid(),ts:Date.now(),pax:b.name||'—',from:F0,to:T0,fare:f,earn:f-c,comm:c,pay:b.pay||'cash',status:'completed',km,kind:city?'city':'route',seats:b.seats||1,real:!!b.real,rating:null})})}
  r.run=null;r.lastRun=Date.now();save();saveNow();publishRoute(r);render();notify('ride','rt_fin_t','rt_done',{a:money(earn)},{n:'dearn'},true);toast(t('rt_done',{a:money(earn)}),{icon:'check'});
}
function dPosts(){const u=U(),d=D(),M=mk(),out=[];for(const id in (M.posts||{})){const p=M.posts[id];if(p.status==='open'&&p.pax!==u.id&&DB.users[p.pax]&&!isDemoAccount(DB.users[p.pax])&&(!p.veh||drvServes(d.vehicle,p.veh)))out.push({...p,real:true})}return out}
function myBid(p){if(p.real){const b=mk().bids[p.id+':'+U().id];return b&&b.status==='pending'?b:null}return p.myBid||null}
function postCard(p){const b=myBid(p);return `<div class="card flat" style="margin-bottom:10px"><div class="row between start"><div class="grow" style="min-width:0"><div class="b ell">${esc(pn(p.from))} ${arrow()} ${esc(pn(p.to))}</div><div class="small muted">${esc(rtDaysTxt(p.days))} · ${esc(p.time)} · ${esc(t('km',{n:(+p.km).toFixed(1)}))}</div><div class="tiny muted mt4">${esc(p.paxName)}${p.real?` <span class="badge solid" style="padding:0 6px;font-size:10px">${esc(t('d_live'))}</span>`:''}</div></div><div style="text-align:end"><div class="b">${money(p.budget)}</div><div class="tiny muted">${esc(t('mo_budget'))}</div></div></div>
  ${b?`<div class="banner info mt8">${ic('clock','sm')}<div class="grow"><b>${esc(t('d_sent',{a:money(b.price)}))}</b><div class="tiny">${esc(t('mo_wait'))}</div></div></div>`:`<button class="btn sm mt8" data-a="moBid" data-id="${p.id}" style="width:100%">${esc(t('mo_bid'))}</button>`}</div>`}
A.moBid=d=>{const p=dPosts().find(x=>x.id===d.id);if(!p)return;S.mb={id:p.id};showSheet(moBidSheet)};
function moBidSheet(){const p=dPosts().find(x=>x.id===S.mb.id);if(!p)return{title:'',body:''};return{title:t('mo_bid'),body:`<div class="b">${esc(pn(p.from))} ${arrow()} ${esc(pn(p.to))}</div><div class="small muted mt4">${esc(rtDaysTxt(p.days))} · ${esc(p.time)} · ${esc(t('mo_budget'))} ${money(p.budget)}</div><div class="mt12"></div>${fld('mbamt',t('mo_amt'),{ph:String(p.budget),val:String(p.budget),icon:'cash',im:'numeric',dir:'ltr'})}<div class="chips mt8">${[0,500,1000].map(v=>`<button class="chip" data-a="moQuick" data-v="${p.budget+v}">${money(p.budget+v)}</button>`).join('')}</div>`,foot:`<button class="btn" data-a="moBidGo">${esc(t('send_offer'))}</button>`}}
A.moQuick=d=>{const i=$('#mbamt');if(i)i.value=d.v};
A.moBidGo=()=>{const v=+val('mbamt');setErr('mbamt','');if(!(v>=500&&v<=200000)){setErr('mbamt',t('err_budget'));return}const p=dPosts().find(x=>x.id===S.mb.id),u=U();if(!p)return;
  if(p.real){const k=p.id+':'+u.id;mk().bids[k]={id:k,post:p.id,drv:u.id,price:v,info:drvInfo(),status:'pending',upd:Date.now()};saveNow()}
  else{const bp=S.botPosts.find(x=>x.id===p.id);bp.myBid={price:v,at:Date.now()+3000}}
  closeSheet();render();toast(t('offer_sent',{d:{en:p.paxName,ur:p.paxName}}),{icon:'check'})};
function addContract(p,price){const d=D();d.contracts=d.contracts||[];if(d.contracts.some(c=>c.post===p.id))return;d.contracts.unshift({id:'c'+uid(),post:p.id,paxName:p.paxName,from:p.from,to:p.to,days:p.days,time:p.time,price,since:Date.now()});save();notify('ride','mo_won_t','mo_won_b',{n:{en:p.paxName,ur:p.paxName},a:money(price)},{n:'droutes'});beep()}
/* ---------- driver: luxury rental partner ---------- */
SC.dlux=()=>{const u=U(),d=D(),L=(d.lux||[]).filter(x=>!x.deleted),R=d.rentals||[];const by=s=>R.filter(x=>x.status===s);
  const m0=new Date();m0.setDate(1);m0.setHours(0,0,0,0);const earn=(d.history||[]).filter(h=>h.kind==='rental'&&h.ts>=m0.getTime()).reduce((a,h)=>a+h.earn,0);
  const rcard=x=>`<div class="card flat" style="margin-bottom:10px"><div class="row"><div style="width:70px;height:40px;flex:none">${vehPic(x.item.k==='bike'?'bike':'comfort')}</div><div class="grow" style="min-width:0"><div class="b ell">${esc(x.item.en)}</div><div class="tiny muted ell">${esc(x.paxName)}${x.real?` <span class="badge solid" style="padding:0 6px;font-size:10px">${esc(t('d_live'))}</span>`:''}</div></div><div style="text-align:end"><div class="b">${money(x.total)}</div><div class="tiny muted">${esc(x.pay==='cash'?t('pay_cash'):t('de_app'))}</div></div></div>
   <div class="chips mt8" style="gap:6px"><span class="badge gray">${ic('calendar','xs')}${esc(dayLabel(x.ts))} · ${esc(fmtTime(x.ts))}</span><span class="badge gray">${ic('clock','xs')}${esc(x.hrs===24?t('full_day'):t('hrs_n',{n:x.hrs}))}</span><span class="badge">${esc(t(x.mode==='self'?'lm_self':'lm_chauffeur'))}</span></div>
   <div class="small muted mt8 ell">${ic('pin','xs')} ${esc(pn(x.from))}</div>
   ${x.status==='requested'?`<div class="row mt12" style="gap:8px"><button class="btn sm line grow" data-a="lrDec" data-id="${x.id}">${esc(t('bid_decline'))}</button><button class="btn sm ok grow" data-a="lrAcc" data-id="${x.id}">${ic('check','xs')}${esc(t('bid_accept'))}</button></div>`:x.status==='confirmed'?`<button class="btn sm mt12" data-a="lrStart" data-id="${x.id}" style="width:100%">${ic('lock','xs')}${esc(t(x.mode==='self'?'lr_handover':'lr_start'))}</button>`:x.status==='ongoing'?`<button class="btn sm ok mt12" data-a="lrDone" data-id="${x.id}" style="width:100%">${ic('flag','xs')}${esc(t('lr_complete'))}</button>`:''}</div>`;
  const sect=(k,list)=>list.length?`<div class="sec"><h2>${esc(t(k))}</h2><span class="badge">${list.length}</span></div>${list.map(rcard).join('')}`:'';
  return{tab:'dhome',html:`<div class="scr">
   <header class="homehead"><button class="row grow" data-a="tab" data-id="dprof" style="text-align:start;min-width:0"><span class="avatar" ${u.avatar?`style="background-image:url(${u.avatar})"`:''}>${u.avatar?'':esc(initials(u.name))}</span><span class="grow"><span class="tiny muted" style="display:block">${esc(t('lx_partner'))}</span><span class="b ell" style="display:block;font-size:17px">${esc(firstName())} <span class="tiny muted">★ ${rFmt2(d.rating)}</span></span></span></button>
    <button class="onpill ${d.online!==false?'on':''}" data-a="lxAvail" role="switch" aria-checked="${d.online!==false}"><span class="k"></span>${esc(t(d.online!==false?'lx_open':'lx_closed'))}</button>${bellBtn()}</header>
   <div class="scroll"><div class="grid3"><div class="stat"><b class="num" style="font-size:16px">${money(earn)}</b><span class="tiny muted">${esc(t('lx_month'))}</span></div><div class="stat"><b>${by('requested').length+by('confirmed').length}</b><span class="tiny muted">${esc(t('lx_upcoming'))}</span></div><div class="stat"><b>${L.filter(x=>!x.paused).length}/${L.length}</b><span class="tiny muted">${esc(t('lx_listed'))}</span></div></div>
    ${docBanner(d)}${d.online===false?`<div class="banner warn mt12">${ic('info','sm')}<div>${esc(t('lx_closed_s'))}</div></div>`:''}
    ${sect('lr_req',by('requested'))}${sect('lr_now',by('ongoing'))}${sect('lr_up',by('confirmed'))}
    ${!by('requested').length&&!by('ongoing').length&&!by('confirmed').length?`<div class="card center mt12" style="padding:22px"><span class="ic lg" style="margin:0 auto">${ic('crown','lg')}</span><div class="h3 mt12">${esc(t('lr_empty_h'))}</div><p class="small muted mt4">${esc(t('lr_empty_s'))}</p><button class="btn sm line mt12" data-a="tab" data-id="dfleet">${esc(t('nav_fleet'))}</button></div>`:''}
    ${sect('lr_done',R.filter(x=>x.status==='completed').slice(0,3))}
   </div></div>`}};
const myRent=id=>(D().rentals||[]).find(x=>x.id===id);
function rentSet(x,st){x.status=st;x.upd=Date.now();if(x.real){const m=mk().rent[x.id];if(m){m.status=st;m.upd=Date.now();saveNow()}}save()}
A.lrAcc=d=>{const x=myRent(d.id);if(!x)return;rentSet(x,'confirmed');render();toast(t('lr_acc_t'),{icon:'check'})};
A.lrDec=d=>{const x=myRent(d.id);if(!x)return;rentSet(x,'declined');render();toast(t('lr_dec_t'),{icon:'info'})};
A.lrStart=d=>{const x=myRent(d.id);if(!x)return;x.startedAt=Date.now();rentSet(x,'ongoing');render();toast(t('lr_started'),{icon:'lock'})};
A.lrDone=d=>{const x=myRent(d.id),dv=D();if(!x)return;rentSet(x,'completed');const comm=Math.round(x.total*COMMISSION),earn=x.total-comm;
  if(x.pay==='cash')dv.bal=(dv.bal||0)-comm;else dv.bal=(dv.bal||0)+earn;
  dv.history=dv.history||[];dv.history.unshift({id:x.id,ts:Date.now(),pax:x.paxName,from:x.from,to:x.from,fare:x.total,earn,comm,pay:x.pay,status:'completed',km:0,kind:'rental',item:x.item.en,rating:null});if(!x.real)botRateLater(x.id,x.paxName);notify('ride','rt_fin_t','rt_done',{a:money(earn)},{n:'dearn'},true);save();render();toast(t('rt_done',{a:money(earn)}),{icon:'check'})};
A.lxAvail=()=>{const d=D();if(d.online===false&&docsExpired(d)){toast(t('dx_block'),{icon:'alert'});go('ddocs');return}d.online=d.online===false;save();(d.lux||[]).forEach(publishLux);render();toast(t(d.online?'lx_open':'lx_closed'),{icon:'crown'})};
function rentBots(now){const d=D();if(d.online===false)return;const L=(d.lux||[]).filter(x=>!x.paused&&!x.deleted);if(!L.length)return;const R=d.rentals=d.rentals||[];
  if(R.filter(x=>x.status==='requested'&&!x.real).length>=2||now<(S.nextRent||0))return;
  if(!S.nextRent){S.nextRent=now+4000;return}
  const l=L[Math.floor(Math.random()*L.length)],hrs=l.k==='car'?[4,6,8][Math.floor(Math.random()*3)]:[2,4][Math.floor(Math.random()*2)],st=new Date();st.setDate(st.getDate()+1+Math.floor(Math.random()*3));st.setHours(9+Math.floor(Math.random()*10),0,0,0);
  const keys=Object.keys(PL),from=PL[keys[Math.floor(Math.random()*keys.length)]],mode=l.mode==='both'?(Math.random()<.5?'self':'chauffeur'):l.mode;
  R.unshift({id:'r'+uid(),listing:l.id,item:{en:l.en,k:l.k,ty:l.ty,art:l.art,col:l.col},paxName:BOT_NAMES[Math.floor(Math.random()*BOT_NAMES.length)],ts:st.getTime(),endTs:st.getTime()+hrs*3600e3,hrs,mode,from:{...from},total:l.rate*hrs+(mode==='self'?DEPOSIT[l.k]:0),pay:Math.random()<.5?'cash':'card',status:'requested',created:now});
  S.nextRent=now+20000+Math.random()*20000;save();notify('ride','lr_new','lr_new_n',{n:{en:R[0].paxName,ur:R[0].paxName}},{n:'dhome'});beep();const c=cur();if(c.n==='dhome'&&!S.sheet)render()}
SC.dfleet=()=>{const d=D();if(!isLux(d))return SC.dhome();const L=(d.lux||[]).filter(x=>!x.deleted);
  return{tab:'dfleet',html:`<div class="scr">${head(t('nav_fleet'),{noBack:true,right:`<button class="btn xs" data-a="lxNew">${ic('plus','xs')}${esc(t('lx_add'))}</button>`})}<div class="scroll">
   <p class="small muted" style="margin-bottom:12px">${esc(t('lx_fleet_s'))}</p>
   ${L.map(l=>`<div class="card" style="margin-bottom:12px;padding:0;overflow:hidden"><div style="background:linear-gradient(135deg,var(--gold-bg),var(--tint));height:104px;display:grid;place-items:center;position:relative"><div style="width:170px;height:88px">${vehPic(l.k==='bike'?'bike':'comfort')}</div><span class="badge ${l.paused?'gray':'ok'}" style="position:absolute;top:10px;inset-inline-start:10px">${esc(t(l.paused?'lx_paused':'lx_live'))}</span></div>
    <div style="padding:12px 14px"><div class="row between start"><div class="grow" style="min-width:0"><div class="b ell">${esc(l.en)}</div><div class="small muted">${esc(t('ty_'+l.ty))} · ${l.yr} · <span class="ltr">${esc(l.plate)}</span></div></div><div style="text-align:end"><div class="b" style="color:var(--brand-text)">${money(l.rate)}</div><div class="tiny muted">${esc(t('per_hr'))}</div></div></div>
    <div class="chips mt8" style="gap:6px"><span class="badge gray">${esc(t('lm_'+l.mode+(l.k==='bike'?'_b':'')))}</span>${l.k==='car'?`<span class="badge gray">${ic('users','xs')}${l.seats}</span><span class="badge gray">${ic('luggage','xs')}${l.bags}</span>`:`<span class="badge gray">${esc(t('cc_n',{n:NUM(l.cc)}))}</span>`}${l.ft.slice(0,2).map(k=>`<span class="badge gray">${esc(t(k))}</span>`).join('')}</div>
    <div class="row mt12" style="gap:8px"><button class="btn sm line grow" data-a="lxPause" data-id="${l.id}">${esc(t(l.paused?'rt_resume':'rt_pause'))}</button><button class="btn sm line grow" data-a="lxEdit" data-id="${l.id}">${ic('edit','xs')}${esc(t('lx_edit'))}</button></div></div></div>`).join('')||`<div class="card flat small muted center">${esc(t('lx_none'))}</div>`}
  </div></div>`}};
A.lxPause=d=>{const l=(D().lux||[]).find(x=>x.id===d.id);if(!l)return;l.paused=!l.paused;save();publishLux(l);render()};
A.lxNew=()=>{S.lxe={lk:'car',lty:'sedan',make:'',color:'',year:'',plate:'',lseats:'4',lbags:'3',lcc:'',rate:'',lmode:'chauffeur',lft:[],lphotos:[],edit:null};go('dluxed')};
A.lxEdit=d=>{const l=(D().lux||[]).find(x=>x.id===d.id);if(!l)return;S.lxe={lk:l.k,lty:l.ty,make:l.en,color:l.color||'',year:String(l.yr),plate:l.plate,lseats:String(l.seats),lbags:String(l.bags),lcc:String(l.cc||''),rate:String(l.rate),lmode:l.mode,lft:[...l.ft],lphotos:[...(l.photos||[])],edit:l.id};go('dluxed')};
SC.dluxed=()=>{const st=S.lxe;if(!st)return SC.dfleet();return{html:`<div class="scr">${head(t(st.edit?'lx_edit':'lx_add'))}<div class="scroll">${luxForm(st,'lx')}${st.edit?`<button class="btn line mt16" data-a="lxDel" style="color:var(--bad);border-color:var(--bad-bg);width:100%">${esc(t('rt_delete'))}</button>`:''}</div><div class="foot"><button class="btn" data-a="lxSave">${ic('check','sm')}${esc(t(st.edit?'save':'lx_publish'))}</button></div></div>`,mount:()=>bindVph('lx')}};
A.lxSave=()=>{const st=S.lxe,d=D();const e=luxErrs(st);if(Object.keys(e).length){showLxErrs(e);toast(t('dr_err_req'),{icon:'alert'});return}
  const L=mkListing(st,st.edit||null);d.lux=d.lux||[];const i=d.lux.findIndex(x=>x.id===L.id);if(i>=0){L.paused=d.lux[i].paused;L.created=d.lux[i].created;d.lux[i]=L}else d.lux.unshift(L);
  S.lxe=null;save();publishLux(L);S.tab='dfleet';reset('dfleet');toast(t('lx_saved'),{icon:'check'})};
A.lxDel=()=>{const st=S.lxe,l=(D().lux||[]).find(x=>x.id===st.edit);if(!l)return;confirmDlg({icon:'alert',title:t('lx_del_q'),ok:t('rt_delete'),cancel:t('cancel'),onOk:()=>{l.deleted=true;S.lxe=null;save();publishLux(l);reset('dfleet')}})};
/* driver side: pick up market changes for routes, monthly bids and rentals */
function driverServiceSync(){const u=U(),d=D();if(!d||d.status!=='approved')return;const M=mk();let ch=false;d.seen=d.seen||[];
  for(const h of (d.history||[]).slice(0,40)){if(!h.real)continue;const rr=M.rides[h.id];if(!rr)continue;
    if(!h.rating&&rr.paxStars){addDrvRating(d,rr.paxStars,h,h.pax);ch=true}
    /* a tip is all the driver's: cash is handed over, a wallet or card tip is added to the balance */
    if(!h.tip&&rr.paxTip>0){const tp=Math.min(5000,Math.round(+rr.paxTip)||0);if(tp>0){h.tip=tp;h.earn=(h.earn||0)+tp;if(rr.tipPay&&rr.tipPay!=='cash')d.bal=(d.bal||0)+tp;notify('ride','n_tip_t','n_tip_b',{a:money(tp),n:{en:h.pax,ur:h.pax}},{n:'dearn'});ch=true}}}
  for(const id in M.seats){const b=M.seats[id];if(b.drv!==u.id||d.seen.includes('s:'+id))continue;d.seen.push('s:'+id);ch=true;if(b.status==='booked'){notify('ride','rt_new_bk','rt_new_bk_n',{n:{en:b.paxName,ur:b.paxName}},{n:'drouted',id:b.route});beep()}}
  for(const id in M.bids){const b=M.bids[id];if(b.drv!==u.id)continue;if(b.status==='accepted'&&!(d.contracts||[]).some(c=>c.post===b.post)){const p=M.posts[b.post];if(p)addContract({...p,paxName:p.paxName},b.price);ch=true}}
  if(isLux(d)){d.rentals=d.rentals||[];for(const id in M.rent){const r=M.rent[id];if(r.owner!==u.id)continue;const x=d.rentals.find(z=>z.id===id);
    if(!x){d.rentals.unshift({...r,real:true});ch=true;if(r.status==='requested'){notify('ride','lr_new','lr_new_n',{n:{en:r.paxName,ur:r.paxName}},{n:'dhome'});beep()}}
    else if(r.status==='cancelled'&&x.status!=='cancelled'){x.status='cancelled';ch=true;notify('ride','n_cxl_t','lr_cxl_n',{n:{en:r.paxName,ur:r.paxName}},{n:'dhome'})}}}
  if(d.seen.length>300)d.seen=d.seen.slice(-200);
  if(ch){save();const c=cur();if(['dhome','droutes','drouted','dfleet'].includes(c.n)&&!S.sheet)render()}}
/* passenger side: seat bookings, monthly bids and rental requests coming back from drivers */
function paxServiceSync(){const u=U();if(!u||u.mode==='driver')return;const M=mk();let ch=false,rr=false;
  for(const tr of u.trips){
    if(tr.seatId){const b=M.seats[tr.seatId];if(!b||tr.status!=='confirmed')continue;
      if(b.status==='picked'&&!tr.onboard){tr.onboard=true;ch=true;notify('ride','rt_onb_t','rt_onb_b',{d:{en:tr.drv.en,ur:tr.drv.ur}},{n:'detail',id:tr.id})}
      else if(b.status==='done'){tr.status='completed';tr.doneAt=Date.now();ch=true;notify('ride','rt_fin_t','rt_fin_b',{d:{en:tr.drv.en,ur:tr.drv.ur}},{n:'detail',id:tr.id})}
      else if(b.status==='noshow'||b.status==='driver_cxl'){tr.status='cancelled';tr.cancelReason=b.status;tr.cancelledAt=Date.now();if(tr.prepaid&&tr.pay!=='cash'&&b.status==='driver_cxl'){u.wallet+=tr.total;addTx('in',tr.total,'tx_refund')}ch=true;notify('ride',b.status==='noshow'?'rt_ns_t':'rt_dcx_t','rt_dcx_b',{},{n:'detail',id:tr.id})}}
    if(tr.rentId){const r=M.rent[tr.rentId];if(!r)continue;
      if(r.status==='confirmed'&&tr.status==='scheduled'){tr.status='confirmed';tr.confirmedAt=Date.now();ch=true;notify('ride','lr_ok_t','lr_ok_b',{n:{en:tr.item.en,ur:tr.item.en}},{n:'detail',id:tr.id})}
      else if(r.status==='declined'&&tr.status==='scheduled'){cancelTrip(tr,'owner');tr.ownerDeclined=true;ch=true;notify('ride','lr_no_t','lr_no_b',{n:{en:tr.item.en,ur:tr.item.en}},{n:'detail',id:tr.id})}
      else if(r.status==='ongoing'&&!tr.rentLive){tr.rentLive=true;if(tr.status==='scheduled')tr.status='confirmed';ch=true}
      else if(r.status==='completed'&&tr.status!=='completed'&&tr.status!=='cancelled'){tr.status='completed';tr.doneAt=Date.now();tr.rentLive=false;ch=true;notify('ride','rt_fin_t','lr_fin_b',{d:{en:tr.item.en,ur:tr.item.en}},{n:'detail',id:tr.id})}}
  }
  for(const p of (u.monthlyPosts||[])){if(p.status!=='searching')continue;for(const k in M.bids){const b=M.bids[k];if(b.post!==p.id||b.status!=='pending')continue;const id='m:'+k,ex=p.bids.find(x=>x.id===id);
    if(!ex){p.bids.unshift({id,real:true,mkey:k,drv:{id:'u:'+b.drv,en:b.info.name,ur:b.info.name,car:b.info.car,plate:b.info.plate,r:b.info.r||5,n:b.info.n||0,cat:'comfort',col:['','']},price:b.price,status:'pending'});ch=true;rr=true;toast(t('bid_new',{d:b.info.name,a:money(b.price)}),{nt:1,icon:'car',go:()=>go('post-detail',{id:p.id})})}
    else if(ex.price!==b.price){ex.price=b.price;ch=true}}}
  if(ch){save();const c=cur();if(['detail','activity','home','post-detail','monthly'].includes(c.n)&&!S.sheet)render()}}
/* ---------- passenger: book seats on app drivers' published routes ---------- */
function realRouteSearch(sh){const M=mk(),u=U(),out=[];for(const id in (M.routes||{})){const r=M.routes[id];if(r.type!=='local'||r.status!=='on'||r.drv===u.id)continue;if(r.womenOnly&&!womenOK(u))continue;
  const da=dist(sh.from,r.from),db=dist(sh.to,r.to);if(da>3||db>3)continue;const ts=routeNext(r,Date.now(),0);if(!ts)continue;out.push({r,ts,left:mktRouteLeft(r,ts),walk:Math.round(da*1000)})}return out.sort((a,b)=>a.ts-b.ts)}
function realCitySearch(ic){const M=mk(),u=U(),out=[];for(const id in (M.routes||{})){const r=M.routes[id];if(r.type!=='city'||r.status!=='on'||r.drv===u.id||r.cityFrom!==ic.from||r.cityTo!==ic.to||r.date!==ic.date)continue;if(r.womenOnly&&!womenOK(u))continue;const ts=routeNext(r,Date.now(),0);if(!ts)continue;out.push({r,ts,left:mktRouteLeft(r,ts),walk:0})}return out}
function realRouteCard(x){const r=x.r,full=x.left<1;return `<div class="rideoff" style="border-color:color-mix(in srgb,var(--brand) 55%,var(--line))"><div class="row between start"><div class="grow"><div class="tiny b" style="color:var(--brand-text)">${ic('bolt','xs')} ${esc(t('drv_app'))}${r.womenOnly?' · '+esc(t('rt_women')):''}</div><div class="b" style="font-size:16px">${esc(dayLabel(x.ts))} · ${esc(fmtTime(x.ts))}</div></div><div style="text-align:end"><div class="b" style="font-size:17px">${money(r.fare)}</div><div class="tiny muted">${esc(t('per_seat'))}</div></div></div>
  <div class="rt sm mt8"><div class="rw"><span class="dt"></span><div class="grow small b ell">${r.type==='city'?esc(r.cityFrom):esc(pn(r.from))}</div></div><div class="rw"><span class="sq"></span><div class="grow small b ell">${r.type==='city'?esc(r.cityTo):esc(pn(r.to))}</div></div></div>
  ${x.walk>150?`<div class="tiny muted mt4">${ic('pin','xs')} ${esc(t('walk_m',{n:x.walk}))}</div>`:''}
  <div class="row mt8"><span class="avatar sm">${esc(initials(r.info.name))}</span><div class="grow" style="min-width:0"><div class="small b ell">${esc(r.info.name)}${r.info.g==='female'?` <span class="badge" style="background:#FDE7F1;color:#C8246E;padding:0 6px;font-size:10px">${ic('woman','xs')}</span>`:''}</div><div class="tiny muted ell">★ ${rFmt(r.info.r)} · ${esc(r.info.car)} · <span class="ltr">${esc(r.info.plate)}</span></div></div><span class="badge ${full?'bad':'ok'}">${esc(full?t('full'):t('seats_left',{n:x.left}))}</span></div>
  <div class="row between mt8"><span class="tiny muted">${esc(r.type==='city'?r.date:rtDaysTxt(r.days))}</span><button class="btn sm ${full?'off':''}" data-a="rtSel" data-id="${r.id}">${esc(t('sh_book_h'))}</button></div></div>`}
A.rtSel=d=>{const r=mk().routes[d.id];if(!r)return;const ts=routeNext(r,Date.now(),0);if(!ts||mktRouteLeft(r,ts)<1){toast(t('full'),{icon:'alert'});return}S.rb={id:r.id,ts,seats:Math.min(S.ic&&r.type==='city'?S.ic.seats||1:1,mktRouteLeft(r,ts)),pay:U().defPay||'cash'};showSheet(rtBookSheet)};
function rtBookSheet(){const rb=S.rb,r=mk().routes[rb.id],u=U();if(!r)return{title:'',body:''};const left=mktRouteLeft(r,rb.ts),p=payInfo(u,rb.pay),tot=r.fare*rb.seats;
  return{title:t('sh_book_h'),body:`<div class="row"><span class="avatar">${esc(initials(r.info.name))}</span><div class="grow"><div class="b ell">${esc(r.info.name)}</div><div class="small muted ell">${esc(r.info.car)} · <span class="ltr">${esc(r.info.plate)}</span> · ${rFmt(r.info.r)}★</div></div></div>
   <div class="card flat mt12"><div class="b small">${esc(dayLabel(rb.ts))} · ${esc(fmtTime(rb.ts))}</div><div class="rt sm mt8"><div class="rw"><span class="dt"></span><div class="grow small b ell">${r.type==='city'?esc(r.cityFrom):esc(pn(r.from))}</div></div><div class="rw"><span class="sq"></span><div class="grow small b ell">${r.type==='city'?esc(r.cityTo):esc(pn(r.to))}</div></div></div>${r.note?`<div class="tiny muted mt8">${esc(r.note)}</div>`:''}</div>
   <div class="row between mt12"><div class="b">${esc(t('seats_l'))}</div><div class="stepper"><button data-a="rbSeats" data-v="-1" ${rb.seats<=1?'disabled':''} aria-label="−">${ic('minus','sm')}</button><span>${rb.seats}</span><button data-a="rbSeats" data-v="1" ${rb.seats>=Math.min(4,left)?'disabled':''} aria-label="+">${ic('plus','sm')}</button></div></div>
   <div class="group mt12"><button class="lrow" data-a="rbPay"><span class="ic">${ic(p.icon)}</span><div class="grow"><div class="tiny muted">${esc(t('pay_with'))}</div><div class="b ell">${esc(p.name)}</div></div>${ic('chev','chev sm flip')}</button></div>
   <div class="card flat mt12"><div class="kv"><span>${esc(t('seat_price',{n:rb.seats,a:money(r.fare)}))}</span><span>${money(tot)}</span></div><div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(tot)}</span></div></div>`,
   foot:`<button class="btn" data-a="rbConfirm">${esc(t('sh_confirm',{a:money(tot)}))}</button>`}}
A.rbSeats=d=>{const rb=S.rb,r=mk().routes[rb.id];if(!r)return;rb.seats=clamp(rb.seats+(+d.v),1,Math.min(4,mktRouteLeft(r,rb.ts)));renderSheet()};
A.rbPay=()=>{const rb=S.rb,r=mk().routes[rb.id];openPaySheet(()=>rb.pay,id=>{rb.pay=id;showSheet(rtBookSheet)},r?r.fare*rb.seats:0)};
A.rbConfirm=()=>{const rb=S.rb,r=mk().routes[rb.id],u=U();if(!r)return;const left=mktRouteLeft(r,rb.ts);if(rb.seats>left){toast(t('err_seats',{n:left}),{icon:'alert'});return}
  const tot=r.fare*rb.seats;if(rb.pay==='wallet'&&u.wallet<tot){toast(t('pay_low'),{icon:'alert'});return}
  const sid=r.id+':'+uid(),M=mk(),city=r.type==='city';
  const pin=String(1000+Math.floor(Math.random()*9000));M.seats[sid]={id:sid,route:r.id,drv:r.drv,pax:u.id,paxName:u.name,paxG:u.gender,pin,seats:rb.seats,day:dayKey(rb.ts),ts:rb.ts,fare:r.fare,pay:rb.pay,status:'booked',upd:Date.now()};
  const km=city?(CITY_DIST[r.cityFrom+'|'+r.cityTo]||0):+roadKm(r.from,r.to).toFixed(1);
  const tr={id:uid(),kind:city?'intercity':'shared',status:'confirmed',seatId:sid,realRoute:r.id,from:city?{...myLoc(),en:r.cityFrom,ur:r.cityFrom}:{...r.from},to:city?{...myLoc(),en:r.cityTo,ur:r.cityTo}:{...r.to},cityFrom:r.cityFrom,cityTo:r.cityTo,icDist:km,icHrs:Math.max(2,Math.round(km/70)),
    veh:city?'economy':(r.info.cat||'comfort'),km,min:city?Math.max(2,Math.round(km/70))*60:tripMin(km),fare:{seat:r.fare,fee:0,base:tot},seats:rb.seats,disc:0,total:tot,pay:rb.pay,luggage:{s:0,m:0,l:0},ts:rb.ts,dayTs:dayStart?rb.ts:rb.ts,created:Date.now(),confirmedAt:Date.now(),
    drv:{id:'u:'+r.drv,en:r.info.name,ur:r.info.name,car:r.info.car,plate:r.info.plate,r:r.info.r||5,n:r.info.n||0,g:r.info.g,col:['',''],cat:r.info.cat||'comfort'},code:newCode(),pin,rating:null,chat:[],phaseT:0,progress:0,others:1,pathB:city?null:routePath(r.from,[],r.to,sid)};
  if(rb.pay==='wallet'){u.wallet-=tot;addTx('out',tot,'tx_ride');tr.prepaid=true}
  u.trips.unshift(tr);if(!city)addRecent(r.to);save();saveNow();closeSheet();toast(t('sh_ok_t'),{icon:'check'});go('detail',{id:tr.id})};

function dSvcHTML(d,u){if(d.active)return'';const s=dSvc(d),v=d.vehicle||{},fem=u.gender==='female',rs=(d.routes||[]).filter(r=>!r.deleted&&!r.paused),city=rs.filter(r=>r.type==='city').length,van=isVan(d);
  const tile=(icon,title,sub,on,act,cls,col)=>`<button class="svct" ${act||'disabled'}><span class="ic sm ${cls||''}" ${col?`style="${col}"`:''}>${ic(icon,'sm')}</span><span class="b small">${esc(title)}</span><span class="tiny muted">${esc(sub)}</span>${on!=null?`<span class="badge ${on?'ok':'gray'}" style="position:absolute;top:10px;inset-inline-end:10px;padding:0 7px;font-size:10.5px">${esc(t(on?'svc_on':'svc_off'))}</span>`:''}</button>`;
  return `<div class="sec" style="margin-top:16px"><h2>${esc(t('svc_h'))}</h2></div><div class="svcgrid">
   ${tile('car',t('cat_normal'),van?t('svc_std_van'):vn(v.cat||'go'),!van,'data-a="svcInfo" data-k="std"')}
   ${tile('route',t('cat_shared'),s.pool===false?t('svc_sh_off'):t('svc_sh_s',{n:rs.length-city}),s.pool!==false,'data-a="tab" data-id="droutes"','ok')}
   ${fem?tile('woman',t('cat_women'),t(s.women?'svc_w_only':'svc_w_inc'),true,'data-a="dSvcWomen"','','background:#FDE7F1;color:#C8246E'):tile('woman',t('cat_women'),t('svc_w_f'),false,'data-a="svcInfo" data-k="women"','','background:#FDE7F1;color:#C8246E')}
   ${tile('van',t('cat_van'),van?vvn(v.van)+' · '+t('upto_n',{n:v.cap||12}):t('svc_van_only'),van,'data-a="svcInfo" data-k="van"')}
   ${tile('calendar',t('cat_monthly'),t('svc_mo_s',{n:(d.contracts||[]).length}),null,'data-a="tab" data-id="droutes"')}
   ${tile('nav',t('cat_intercity'),t('svc_ic_s',{n:city}),null,'data-a="tab" data-id="droutes"')}
  </div>`}
A.svcInfo=d=>showSheet(()=>({title:t('svci_'+d.k+'_t'),body:`<p class="small" style="line-height:1.6">${esc(t('svci_'+d.k))}</p>`,foot:`<button class="btn line" data-a="closeSheet">${esc(t('ok'))}</button>`}));
function botPostTick(now){(S.botPosts||[]).forEach(p=>{if(p.status!=='open'||!p.myBid||now<p.myBid.at)return;const won=p.myBid.price<=p.budget*1.1||Math.random()<.4;if(won){p.status='closed';addContract(p,p.myBid.price)}else{p.myBid=null;toast(t('d_lost'),{icon:'info'})}const c=cur();if(c.n==='droutes'&&!S.sheet)render()})}

/* ---------- ratings: start empty, built only from passengers' ratings ---------- */
const rFmt=v=>v?(+v).toFixed(1):t('r_new');
const rFmt2=v=>v?(+v).toFixed(2):t('r_new');
const botStars=()=>{const r=Math.random();return r<.72?5:r<.95?4:3};
function addDrvRating(d,stars,h,who){if(!d||!stars)return;const base=d.rSum!=null?d.rSum:(d.rating||0)*(d.ratings||0);d.rSum=base+stars;d.ratings=(d.ratings||0)+1;d.rating=+(d.rSum/d.ratings).toFixed(3);if(h)h.rating=stars;save();notify('ride','n_rated_t','n_rated_b',{n:{en:who||'',ur:who||''},s:stars},{n:'drides'})}
function botRateLater(hid,who){const uid0=U()&&U().id;setTimeout(()=>{const u=U();if(!u||u.id!==uid0)return;const d=D(),h=d&&(d.history||[]).find(x=>x.id===hid);if(h&&!h.rating)addDrvRating(d,botStars(),h,who);const c=cur();if(['dhome','drides','dprof','dearn'].includes(c.n)&&!S.sheet)render()},3500+Math.random()*2500)}
/* acceptance = requests you sent an offer on ÷ requests you were shown */
function trackShown(d,reqs){let ch=false;d.shownIds=d.shownIds||[];reqs.forEach(r=>{if(!d.shownIds.includes(r.id)){d.shownIds.push(r.id);d.shown=(d.shown||0)+1;ch=true}});if(d.shownIds.length>300)d.shownIds=d.shownIds.slice(-200);if(ch)save()}
const accTxt=a=>a==null?'—':a+'%';
/* ---------- driver documents: OCR + expiry ---------- */
let OCRP=null,OCRW=null;
function ocrReady(){if(OCRP)return OCRP;OCRP=new Promise((res,rej)=>{if(window.Tesseract)return res();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';s.integrity='sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR/D3A991F';s.crossOrigin='anonymous';s.onload=res;s.onerror=()=>rej(new Error('offline'));document.head.appendChild(s)}).then(async()=>{if(!OCRW)OCRW=await Tesseract.createWorker('eng');return OCRW}).catch(e=>{OCRP=null;throw e});return OCRP}
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))]);
async function ocrRead(file){try{const w=await withTimeout(ocrReady(),30000);let src=file;try{const bm=await createImageBitmap(file),k=Math.min(1,1600/Math.max(bm.width,bm.height));if(k<1){const c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);src=c}}catch(e){}
  const r=await withTimeout(w.recognize(src),30000);return{ok:true,text:(r.data&&r.data.text)||''}}catch(e){return{ok:false,err:e.message}}}
const OCR_KINDS=['cnicf','cnicb','lic'];
function ocrCheck(kind,text,exp){
  const raw=String(text||''),fix=raw.replace(/[Oo]/g,'0').replace(/[Il|]/g,'1');
  const cn=[...new Set((fix.match(/\d{5}[-\s.]?\d{7}[-\s.]?\d/g)||[]).map(fmtCnic))];
  const dates=[...raw.matchAll(/(\d{1,2})[.\/-](\d{1,2})[.\/-]((?:19|20)\d{2})/g)].map(m=>m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0')).filter(x=>!isNaN(new Date(x).getTime())).sort();
  const res={cnics:cn,expiry:dates.length?dates[dates.length-1]:null,status:'review'};
  {const kw=raw.split(/\n/).filter(l=>/expir|valid|exp\b|till|upto/i.test(l)).join(' ');const kd=[...kw.matchAll(/(\d{1,2})[.\/-](\d{1,2})[.\/-]((?:19|20)\d{2})/g)].map(m=>m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0')).sort();res.kwExpiry=kd.length?kd[kd.length-1]:null}
  if(kind==='cnicf'||kind==='cnicb'){const want=fmtCnic(exp.cnic||'').replace(/\D/g,'');if(cn.length){const best=Math.min(...cn.map(c=>{const a=c.replace(/\D/g,'');let x=0;for(let i=0;i<13;i++)if(a[i]!==want[i])x++;return x}));res.status=best===0?'match':best<=2?'review':'mismatch'}}
  else if(kind==='lic'){const L=String(exp.license||'').toUpperCase().replace(/[^A-Z0-9]/g,''),T=fix.toUpperCase().replace(/[^A-Z0-9]/g,'');if(L.length>=5&&(T.includes(L)||T.includes(L.replace(/^[A-Z]+/,''))))res.status='match'}
  return res}
/* run OCR on an accepted photo; returns {ok,err?,ocr} */
async function ocrVerify(kind,file,exp){if(!OCR_KINDS.includes(kind))return{ok:true,ocr:null};const r=await ocrRead(file);if(!r.ok)return{ok:true,ocr:{status:'offline'}};const c=ocrCheck(kind,r.text,exp);
  if(c.status==='mismatch')return{ok:false,err:t('dv_e_ocr_cnic',{c:c.cnics[0]})};
  if(c.kwExpiry&&c.kwExpiry<=todayISO()&&kind!=='cnicb')return{ok:false,err:t('dv_e_ocr_exp',{d:c.kwExpiry})};if(c.kwExpiry)c.expiry=c.kwExpiry;
  return{ok:true,ocr:{status:c.status,expiry:c.expiry,at:Date.now()}}}
function docDays(v){if(!v)return null;return Math.ceil((new Date(v+'T23:59:59').getTime()-Date.now())/DAY)}
function docAlerts(d){const out=[];[['cnic','cnicExp','dx_cnic'],['lic','licExp','dx_lic']].forEach(([k,f,l])=>{const n=docDays(d[f]);if(n!=null&&n<=15)out.push({k,f,l,n})});return out}
const docMissing=d=>!!d&&d.status==='approved'&&(!d.cnicExp||!d.licExp);
const docsExpired=d=>!!d&&docAlerts(d).some(x=>x.n<0);
function docReminderTick(now){const d=D();if(!d||d.status!=='approved'||now-(S.lastDocChk||0)<20000)return;S.lastDocChk=now;const today=dayKey(now);d.remind=d.remind||{};let ch=false;
  docAlerts(d).forEach(x=>{if(d.remind[x.k]===today)return;d.remind[x.k]=today;ch=true;if(x.n<0)notify('safety','n_dexpd_t','n_dexpd_b',{d:t(x.l)},{n:'ddocs'});else notify('safety','n_dexp_t','n_dexp_b',{d:t(x.l),n:x.n},{n:'ddocs'})});
  if(docsExpired(d)){if(!isLux(d)&&d.online&&!d.active){d.online=false;S.botReqs=[];ch=true}if(isLux(d)&&d.online!==false){d.online=false;(d.lux||[]).forEach(publishLux);ch=true}}
  if(ch){save();const c=cur();if(['dhome','ddocs','dprof'].includes(c.n)&&!S.sheet)render()}}
function docBanner(d){const al=docAlerts(d);if(!al.length){if(!docMissing(d))return'';return `<button class="banner warn mt12" data-a="nav" data-to="ddocs" style="width:100%;text-align:start;align-items:center">${ic('calendar','sm')}<div class="grow"><b>${esc(t('dx_need_b',{d:t(!d.licExp?'dx_lic':'dx_cnic')}))}</b><div class="tiny">${esc(t('dx_soon_s'))}</div></div>${ic('chev','chev sm flip')}</button>`}const x=al.sort((a,b)=>a.n-b.n)[0];const exp=x.n<0;
  return `<button class="banner ${exp?'err':'warn'} mt12" data-a="nav" data-to="ddocs" style="width:100%;text-align:start;align-items:center">${ic('alert','sm')}<div class="grow"><b>${esc(exp?t('dx_expired_b',{d:t(x.l)}):t('dx_soon_b',{d:t(x.l),n:x.n}))}</b><div class="tiny">${esc(t(exp?'dx_block':'dx_soon_s'))}</div></div>${ic('chev','chev sm flip')}</button>`}
const docExpField=k=>k==='cnicf'||k==='cnicb'?'cnicExp':k==='lic'?'licExp':null;
function ocrTag(m){if(!m||!m.ocr)return'';const s=m.ocr.status;return s==='match'?t('ocr_match'):s==='review'?t('ocr_review'):t('ocr_offline')}
SC.ddocs=()=>{const d=D();if(!d)return SC.dhome();const meta=d.docMeta||{},needPh=isVan(d);
  const rows=DDOCS.map(k=>{const f=docExpField(k),n=f?docDays(d[f]):null,m=meta[k];const st=f&&!d[f]?'warn':n!=null&&n<0?'bad':n!=null&&n<=15?'warn':'ok';const lab=f&&!d[f]?t('dx_need'):n!=null&&n<0?t('dx_expired'):n!=null&&n<=15?t('dx_in',{n}):t('dv_ok');
    return `<div class="card flat" style="margin-bottom:10px"><div class="docrow"><span class="docimg" style="${d.docs&&d.docs[k]?`background-image:url(${d.docs[k]})`:''}"></span><div class="grow" style="min-width:0"><div class="b small">${esc(t('dd_'+k))}</div><div class="tiny muted ell">${f&&d[f]?esc(t('dx_valid',{d:d[f]})):k==='selfie'?esc(t('dx_selfie')):esc(t('dx_noexp'))}${m&&m.ocr?' · '+esc(ocrTag(m)):''}</div></div><span class="badge ${st}">${esc(lab)}</span></div>
     <button class="btn sm ${n!=null&&n<=15?'':'line'} mt8" data-a="ddRenew" data-k="${k}" style="width:100%">${ic(n!=null&&n<0?'refresh':'camera','xs')}${esc(t(f?(n!=null&&n<=15?'dx_renew_now':'dx_renew'):'dx_replace'))}</button></div>`}).join('');
  const ph=d.vphotos||[];
  return{html:`<div class="scr">${head(t('da_docs'))}<div class="scroll">
   ${docBanner(d)}
   <div class="card flat ${docAlerts(d).length?'mt12':''}"><div class="kv"><span>${esc(t('dr_cnic'))}</span><span class="ltr">${esc(d.cnic||'—')}</span></div><div class="kv"><span>${esc(t('dr_lic'))}</span><span class="ltr">${esc(d.license||'—')}</span></div><div class="tiny muted mt8">${esc(t('dx_info'))}</div></div>
   <div class="sec"><h2>${esc(t('da_docs'))}</h2></div>${rows}
   ${isLux(d)?'':`<div class="sec"><h2>${esc(t('vp_h'))}</h2>${true?`<span class="badge warn">${esc(t('required'))}</span>`:''}</div><p class="tiny muted" style="margin:-4px 0 8px">${esc(t('vp_s'))}</p>${vphotoGrid(ph,'d')}`}
  </div></div>`,mount:()=>bindVph('d')}};
A.ddRenew=d=>{S.dren={k:d.k,thumb:null,meta:null,exp:'',err:'',busy:''};go('ddoc',{k:d.k})};
SC.ddoc=p=>{const d=D(),r=S.dren;if(!d||!r)return SC.ddocs();const k=r.k,f=docExpField(k),showExp=k==='cnicf'||k==='lic';
  return{html:`<div class="scr">${head(t('dd_'+k))}<div class="scroll">
   <div class="card flat"><div class="tiny muted b">${esc(t('dx_current'))}</div><div class="docrow mt8"><span class="docimg" style="${d.docs&&d.docs[k]?`background-image:url(${d.docs[k]})`:''}"></span><div class="small muted">${f&&d[f]?esc(t('dx_valid',{d:d[f]})):''}</div></div></div>
   <div class="sec"><h2>${esc(t('dx_new'))}</h2></div>
   <button class="doct ${r.thumb?'ok':''} ${r.err?'bad':''}" data-a="ddPick" style="width:100%;min-height:150px" ${r.busy?'disabled':''}>${r.busy?`<span class="ic"><span class="spin"></span></span><span class="tiny muted">${esc(t(r.busy==='ocr'?'ocr_reading':'dv_checking'))}</span>`:r.thumb?`<span class="dimg" style="background-image:url(${r.thumb})"></span><span class="tiny" style="color:var(--ok)">${ic('check','xs')} ${esc(t('dv_ok'))}${r.meta&&r.meta.ocr?' · '+esc(ocrTag(r.meta)):''}</span>`:`<span class="ic">${ic(k==='selfie'?'camera':'image')}</span><span class="small b">${esc(t('dx_upload'))}</span>`}${r.err?`<span class="derr">${esc(r.err)}</span>`:''}</button>
   <input type="file" id="ddfile" accept="image/jpeg,image/png,image/webp" hidden>
   ${showExp?`<div class="mt12">${fld('ddexp',t(k==='lic'?'dr_lexp':'dr_cexp'),{type:'date',val:r.exp,dir:'ltr'})}</div>`:''}
   <div class="banner info mt12">${ic('shield','sm')}<div>${esc(t('dx_ocr_info'))}</div></div>
  </div><div class="foot"><button class="btn ${r.thumb?'':'off'}" data-a="ddSave">${esc(t('dx_save'))}</button></div></div>`,
  mount:()=>{const fi=$('#ddfile');if(fi&&!fi._b){fi._b=1;fi.addEventListener('change',()=>{const file=fi.files&&fi.files[0];fi.value='';if(file)ddUpload(file)})}const e=$('#ddexp');if(e){e.min=todayISO();e.addEventListener('input',()=>{S.dren.exp=e.value})}}};
};
A.ddPick=()=>{const f=$('#ddfile');if(f)f.click()};
async function ddUpload(file){const r=S.dren,d=D();if(!r)return;r.busy='check';r.err='';render();const others={...(d.docMeta||{})};delete others[r.k];
  const c=await checkDoc(file,r.k,others);if(S.dren!==r)return;if(!c.ok){r.busy='';r.err=c.err;r.thumb=null;render();return}
  r.busy='ocr';render();const o=await ocrVerify(r.k,file,{cnic:d.cnic,license:d.license});if(S.dren!==r)return;r.busy='';
  if(!o.ok){r.err=o.err;r.thumb=null;render();return}r.thumb=c.thumb;r.meta={...c.meta,ocr:o.ocr};if(o.ocr&&o.ocr.expiry&&!r.exp&&o.ocr.expiry>todayISO())r.exp=o.ocr.expiry;render()}
A.ddSave=()=>{const r=S.dren,d=D();if(!r||!r.thumb)return;const k=r.k,f=docExpField(k);const ex=$('#ddexp');if(ex)r.exp=ex.value;
  if((k==='cnicf'||k==='lic')&&!futureDate(r.exp)){setErr('ddexp',t(k==='lic'?'dr_err_lexp':'dr_err_cexp'));return}
  d.docs=d.docs||{};d.docMeta=d.docMeta||{};d.docs[k]=r.thumb;d.docMeta[k]=r.meta;if(k==='cnicf'||k==='lic'){d[f]=r.exp;d.remind=d.remind||{};delete d.remind[k==='lic'?'lic':'cnic']}if(k==='selfie')setDriverPhoto(r.thumb);
  S.dren=null;save();notify('safety','n_drenew_t','n_drenew_b',{d:t('dd_'+k)},{n:'ddocs'},true);back();toast(t('n_drenew_t'),{icon:'check'})};
/* ---------- vehicle photos (required for van drivers and every luxury listing) ---------- */
DOCSPEC.vphoto={min:400,thumb:480};
function vphotoGrid(list,s){list=list||[];return `<div class="vphotos">${[0,1,2].map(i=>{const p=list[i];return p?`<div class="vph ok" style="background-image:url(${p})"><button class="rm" data-a="vphRm" data-s="${s}" data-i="${i}" aria-label="${esc(t('remove'))}">${ic('x','xs')}</button></div>`:`<button class="vph" data-a="vphAdd" data-s="${s}" ${S.vphBusy===s?'disabled':''}>${S.vphBusy===s&&i===list.length?'<span class="spin"></span>':ic(i===0?'camera':'plus')}<span class="tiny" style="position:absolute;bottom:6px">${esc(t(['vp_front','vp_side','vp_inside'][i]))}</span></button>`}).join('')}</div><div class="ferr" id="vph_${s}-e" hidden></div><input type="file" id="vphfile_${s}" accept="image/jpeg,image/png,image/webp" hidden>`}
const vphList=s=>s==='d'?(D().vphotos=D().vphotos||[]):s==='dr'?(S.dr.vphotos=S.dr.vphotos||[]):(S.lxe?S.lxe.lphotos=S.lxe.lphotos||[]:S.dr.lphotos=S.dr.lphotos||[]);
function bindVph(s){const f=$('#vphfile_'+s);if(f&&!f._b){f._b=1;f.addEventListener('change',async()=>{const file=f.files&&f.files[0];f.value='';if(!file)return;S.vphBusy=s;render();const c=await checkDoc(file,'vphoto',{});S.vphBusy=null;
  if(!c.ok){render();const e=$('#vph_'+s+'-e');if(e){e.textContent=c.err;e.hidden=false}toast(c.err,{icon:'alert'});return}const L=vphList(s);if(L.length<3)L.push(c.thumb);if(s==='d'){save();refreshVphS()}render()})}}
A.vphAdd=d=>{const f=$('#vphfile_'+d.s);if(f)f.click()};
A.vphRm=d=>{const L=vphList(d.s);L.splice(+d.i,1);if(d.s==='d'){save();refreshVphS()}render()};
function publishInfoPhoto(){}
/* ---------- shared ride: co-riders along the route ---------- */
function pathPoint(path,f){const pts=subPath(path,f);return pts[pts.length-1]}

function poolEvents(tr){const ev=[];(tr.co||[]).forEach(c=>{ev.push({f:c.pf,type:'pick',c});ev.push({f:c.df,type:'drop',c})});return ev.sort((a,b)=>a.f-b.f)}
function poolNext(tr){if(tr.status!=='ongoing')return null;return poolEvents(tr).find(e=>e.f>tr.progress)||null}
function poolCard(tr){if(!tr.co||!tr.co.length)return'';const ev=poolEvents(tr),on=tr.status==='ongoing';
  const rows=[`<div class="rw"><span class="dt"></span><div class="grow small b ell">${esc(t('pool_you_pick',{p:pn(tr.from)}))}</div>${on?`<span class="tiny" style="color:var(--ok)">${ic('check','xs')}</span>`:''}</div>`]
    .concat(ev.map(e=>{const done=on&&tr.progress>=e.f;return `<div class="rw" style="opacity:${done?.55:1}"><span class="pstopn" style="background:${e.type==='pick'?'var(--ok)':'var(--brand)'}">${ev.indexOf(e)+1}</span><div class="grow small ell">${esc(t(e.type==='pick'?'pool_co_pick':'pool_co_drop',{n:e.c.name,p:pn(PL[e.type==='pick'?e.c.pick:e.c.drop])}))}</div>${done?`<span class="tiny" style="color:var(--ok)">${ic('check','xs')}</span>`:''}</div>`}))
    .concat([`<div class="rw"><span class="sq"></span><div class="grow small b ell">${esc(t('pool_you_drop',{p:pn(tr.to)}))}</div></div>`]);
  return `<div class="card flat" style="margin-bottom:12px;border-color:color-mix(in srgb,var(--ok) 45%,var(--line))"><div class="b small">${ic('users','xs')} ${esc(t('pool_riding',{n:tr.co.length}))}</div><span class="badge ok mt4" style="white-space:normal">${esc(t('pool_v',{v:vn(tr.veh)}))} · ${esc(t('seats_booked',{n:tr.seats||1}))}</span><div class="rt sm mt8">${rows.join('')}</div><div class="tiny muted mt8">${esc(t('pool_note'))}</div></div>`}
function poolBanner(tr){const save=Math.max(0,r5((tr.fare&&tr.fare.seat?tr.fare.seat/.55-tr.fare.seat:0)*(tr.seats||1)));return `<div class="banner ok mt12">${ic('route','sm')}<div><b>${esc(t('pool_search_t',{v:t('pool_v',{v:vn(tr.veh)}),n:tr.seats||1}))}</b><div class="tiny">${esc(t('pool_search_s',{a:money(save)}))}${tr.wpref?' · '+esc(t('pool_wpref_on')):''}</div></div></div>`}
