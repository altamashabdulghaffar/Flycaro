'use strict';
/* ================= STRINGS: BOOKING ================= */
L({
plan_h:['Plan your ride','اپنی رائیڈ پلان کریں'],pickup:['Pickup','پک اپ'],dest:['Destination','منزل'],cur_loc:['Current location','موجودہ مقام'],set_dest:['Choose destination','منزل منتخب کریں'],set_pickup:['Choose pickup','پک اپ منتخب کریں'],swap:['Swap pickup and destination','پک اپ اور منزل بدلیں'],
lug_l:['Luggage','سامان'],lug_none:['No luggage','کوئی سامان نہیں'],lug_small:['Small','چھوٹا'],lug_medium:['Medium','درمیانہ'],lug_large:['Large','بڑا'],lug_multi:['Multiple bags','کئی بیگ'],
lug_sum:['{n} bags','{n} بیگ'],lug_edit:['Edit luggage','سامان تبدیل کریں'],lug_h:['Your luggage','آپ کا سامان'],lug_s_l:['Small bags (backpack)','چھوٹے بیگ (بیک پیک)'],lug_m_l:['Medium bags (cabin)','درمیانے بیگ (کیبن)'],lug_l_l:['Large bags (suitcase)','بڑے بیگ (سوٹ کیس)'],
err_same:['Pickup and destination are too close. Choose a different place.','پک اپ اور منزل بہت قریب ہیں۔ کوئی اور جگہ منتخب کریں۔'],see_options:['See ride options','رائیڈ آپشنز دیکھیں'],
pick_pu:['Pickup location','پک اپ لوکیشن'],pick_de:['Destination','منزل'],pick_pl:['Choose a place','مقام منتخب کریں'],search_ph:['Search house, street, area, shop or landmark','گھر، گلی، علاقہ، دکان یا مشہور جگہ تلاش کریں'],use_cur:['Use current location','موجودہ مقام استعمال کریں'],on_map:['Choose on map','نقشے پر منتخب کریں'],
tap_map:['Tap the map to drop a pin','پن لگانے کے لیے نقشے پر ٹیپ کریں'],confirm_pin:['Use this pin','یہ پن استعمال کریں'],all_places:['Popular places','مشہور مقامات'],no_places:['No places found','کوئی مقام نہیں ملا'],no_places_s:['Try another name, or drop a pin on the map.','دوسرا نام آزمائیں یا نقشے پر پن لگائیں۔'],list_view:['Show list','فہرست دکھائیں'],
zoom_in:['Zoom in','بڑا کریں'],zoom_out:['Zoom out','چھوٹا کریں'],near:['Near {p}','{p} کے قریب'],
book_h:['Choose a ride','رائیڈ منتخب کریں'],trip_sum:['{km} · about {t}','{km} · تقریباً {t}'],eta_min:['{n} min away','{n} منٹ دور'],no_fit:['Not enough luggage space','سامان کے لیے جگہ کم ہے'],best_lug:['Best for your luggage','سامان کے لیے بہترین'],fastest:['Fastest','تیز ترین'],
seats_up:['Up to {n} riders','{n} سواروں تک'],bags_cap:['Luggage space {n}','سامان کی گنجائش {n}'],surge_note:['High demand: fares are {x}× right now','طلب زیادہ ہے: ابھی کرایہ {x} گنا ہے'],
now:['Now','ابھی'],later:['Later','بعد میں'],sched_at:['Pickup time','پک اپ کا وقت'],err_when:['Choose a time between 30 minutes and 7 days from now','اب سے 30 منٹ سے 7 دن کے اندر کا وقت منتخب کریں'],
pay_with:['Payment','ادائیگی'],promo_l:['Promo code','پرومو کوڈ'],add_promo:['Add promo code','پرومو کوڈ لگائیں'],note_l:['Note for driver','ڈرائیور کے لیے پیغام'],note_ph:['e.g. Wait at the blue gate','مثلاً نیلے گیٹ پر انتظار کریں'],
total:['Total','کل'],book_veh:['Book {v}','{v} بُک کریں'],sched_btn:['Schedule {v}','{v} شیڈول کریں'],too_much:['Your luggage is too much for one vehicle. Reduce the bags or book two rides.','آپ کا سامان ایک گاڑی کے لیے زیادہ ہے۔ بیگ کم کریں یا دو رائیڈز بُک کریں۔'],
f_base:['Base fare','بنیادی کرایہ'],f_dist:['Distance','فاصلہ'],f_min:['Minimum fare top-up','کم از کم کرایہ'],f_surge:['High demand','زیادہ طلب'],f_lug:['Luggage handling','سامان کی ہینڈلنگ'],f_stops:['Extra stops','اضافی اسٹاپس'],f_fee:['Booking fee','بکنگ فیس'],f_disc:['Promo {c}','پرومو {c}'],f_total:['Total','کل'],f_due:['Earlier cancellation fee','پچھلی منسوخی کی فیس'],
stop_n:['Stop {n}','اسٹاپ {n}'],add_stop:['Add stop','اسٹاپ شامل کریں'],
pay_cash:['Cash','نقد'],pay_wallet:['Wallet','والیٹ'],pay_bal:['Balance {a}','بیلنس {a}'],pay_low:['Insufficient balance','بیلنس ناکافی ہے'],pay_card:['Card •••• {n}','کارڈ •••• {n}'],pay_ep:['Easypaisa','ایزی پیسہ'],pay_jc:['JazzCash','جاز کیش'],pay_add:['Add payment method','ادائیگی کا طریقہ شامل کریں'],pay_h:['Payment method','ادائیگی کا طریقہ'],pay_cash_s:['Pay the driver','ڈرائیور کو ادا کریں'],
promo_h:['Promo codes','پرومو کوڈز'],promo_enter:['Enter code','کوڈ درج کریں'],promo_bad:['This promo code is not valid','یہ پرومو کوڈ درست نہیں'],promo_used:['You have already used this code','آپ یہ کوڈ پہلے استعمال کر چکے ہیں'],promo_kind:['This code does not apply to this ride type','یہ کوڈ اس قسم کی رائیڈ پر لاگو نہیں'],promo_first:['This code is only for your first ride','یہ کوڈ صرف آپ کی پہلی رائیڈ کے لیے ہے'],promo_min:['Minimum fare of {n} required','کم از کم {n} کرایہ ضروری ہے'],
promo_ok:['Promo applied: −{a}','پرومو لگ گیا: −{a}'],promo_none:['No promo applied','کوئی پرومو نہیں'],promo_remove:['Remove promo','پرومو ہٹائیں'],promo_avail:['Your codes','آپ کے کوڈز'],promo_saved:['Code added','کوڈ شامل ہو گیا'],promo_use:['Use','استعمال'],
});
const PROMOS0={
WELCOME50:{pct:50,cap:200,first:1,kinds:'all',d:['50% off your first ride (up to Rs 200)','پہلی رائیڈ پر 50% رعایت (200 روپے تک)']},
SAVE100:{flat:100,min:600,kinds:'all',d:['Rs 100 off orders over Rs 600','600 روپے سے زائد پر 100 روپے رعایت']},
SHARE20:{pct:20,cap:100,kinds:['shared'],d:['20% off shared seats (up to Rs 100)','شیئرڈ سیٹ پر 20% رعایت (100 روپے تک)']},
LUXE10:{pct:10,cap:3000,kinds:['luxury_car','luxury_bike'],d:['10% off luxury bookings (up to Rs 3,000)','لگژری بکنگ پر 10% رعایت (3,000 روپے تک)']},
};
function allPromos(){const c=CFG(),off=c.promoOff||[],out={};for(const k in PROMOS0)if(!off.includes(k))out[k]=PROMOS0[k];for(const k in (c.promos||{})){const p=c.promos[k];if(p.active===false)continue;if(p.exp&&new Date(p.exp+'T23:59:59').getTime()<Date.now())continue;if(p.start&&new Date(p.start+'T00:00:00').getTime()>Date.now())continue;if(p.limit&&Object.values(DB.users||{}).filter(x=>(x.promoUsed||[]).includes(k)).length>=p.limit)continue;out[k]={...p,d:p.d||[p.desc||k,p.desc||k]}}return out}
const PROMOS=new Proxy({},{get:(_,k)=>allPromos()[k],has:(_,k)=>k in allPromos(),ownKeys:()=>Object.keys(allPromos()),getOwnPropertyDescriptor:(_,k)=>{const v=allPromos()[k];return v?{value:v,enumerable:true,configurable:true}:undefined}});
function promoCheck(code,kind,sub,u){
  const p=PROMOS[code];if(!p)return{ok:false,err:'promo_bad'};
  if(u.promoUsed.includes(code))return{ok:false,err:'promo_used'};
  if(p.kinds!=='all'&&!p.kinds.includes(kind))return{ok:false,err:'promo_kind'};
  if(p.first&&u.trips.some(x=>x.status!=='cancelled'&&x.promo!==code))return{ok:false,err:'promo_first'};
  if(p.min&&sub<p.min)return{ok:false,err:'promo_min',v:{n:money(p.min)}};
  let amt=p.flat?p.flat:Math.min(p.cap,Math.round(sub*p.pct/100));amt=Math.min(amt,sub);
  return{ok:true,amt};
}
/* ---------- payment ---------- */
function payOptions(){
  // Cash is the only supported settlement method in this pilot.
  return [{id:'cash',icon:'cash',name:t('pay_cash'),sub:t('pay_cash_s')}];
}
/* accounts added in Wallet (cards, JazzCash, Easypaisa) — needed wherever cash is not accepted */
const onlineAccts=u=>payOptions(u).filter(o=>o.id.startsWith('card:')||o.id.startsWith('mob:'));
function payInfo(u,id){const o=payOptions(u);const f=o.find(x=>x.id===id);if(f)return f;
  if(id&&id.startsWith('q:'))return{id,icon:id==='q:card'?'card':'mobile',name:id==='q:ep'?t('pay_ep'):id==='q:card'?t('tp_card'):t('pay_jc'),sub:''};return o[0]}
function openPaySheet(get,set,total,noCash){
  if(noCash)return cashNotice();
  showSheet(()=>{
    const u=U(),cur=get();
    const rows=payOptions(u).filter(o=>!noCash||o.id!=='cash').map(o=>{
      const low=o.id==='wallet'&&total&&u.wallet<total;
      return `<button class="lrow" data-a="paySel" data-id="${esc(o.id)}" ${low?'disabled style="opacity:.5"':''}><span class="ic">${ic(o.icon)}</span><div class="grow"><div class="b ell">${esc(o.name)}</div><div class="small muted ${low?'':'ell'}" style="${low?'color:var(--bad)':''}">${esc(low?t('pay_low'):o.sub)}</div></div><span class="radio ${cur===o.id?'on':''}"></span></button>`}).join('');
    const none=noCash&&!onlineAccts(u).length;
    return{title:t('pay_h'),body:`${noCash?`<div class="banner info" style="margin-bottom:10px">${ic('info','sm')}<div>${esc(t(none?'pm_need':'pm_nocash'))}</div></div>`:''}<div class="group" style="padding:0 14px">${rows}</div>`,foot:''};
  });
  S.paySet=set;
}
A.paySel=d=>{const s=S.paySet;closeSheet();if(s)s(d.id)};
A.payAdd=()=>{closeSheet();go('addpay')};
/* ---------- promo sheet ---------- */
function openPromoSheet(getCode,setCode,kind,subtotal){
  S.promoCtx={getCode,setCode,kind,subtotal};
  showSheet(()=>{
    const u=U(),c=S.promoCtx,cur=c.getCode();
    const list=u.promos.map(code=>{
      const p=PROMOS[code];if(!p)return '';const chk=promoCheck(code,c.kind,c.subtotal,u);
      return `<div class="lrow"><span class="ic">${ic('tag')}</span><div class="grow"><div class="b ltr">${esc(code)}</div><div class="small muted">${esc(LANG==='ur'?p.d[1]:p.d[0])}</div>${!chk.ok?`<div class="tiny" style="color:var(--warn)">${esc(t(chk.err,chk.v))}</div>`:''}</div>${cur===code?`<button class="btn sm bad" data-a="promoOff">${esc(t('remove'))}</button>`:`<button class="btn sm sec2 ${chk.ok?'':'off'}" data-a="promoUse" data-code="${esc(code)}">${esc(t('promo_use'))}</button>`}</div>`}).join('');
    return{title:t('promo_h'),body:`<form data-f="promo" class="row" style="align-items:flex-start;gap:8px"><div class="grow">${fld('pcode','',{ph:t('promo_enter'),icon:'tag',dir:'ltr',max:14}).replace('<label for="pcode"></label>','')}</div><button class="btn sm" type="submit" style="margin-top:0;min-height:52px">${esc(t('apply'))}</button></form>
      ${u.promos.length?`<div class="sec" style="margin-top:14px"><h2>${esc(t('promo_avail'))}</h2></div><div class="group">${list}</div>`:''}`};
  });
}
F.promo=()=>{
  const u=U(),c=S.promoCtx;let code=val('pcode').toUpperCase().replace(/\s/g,'');setErr('pcode','');
  if(!code){setErr('pcode',t('required'));return}
  const chk=promoCheck(code,c.kind,c.subtotal,u);
  if(!chk.ok){setErr('pcode',t(chk.err,chk.v));return}
  if(!u.promos.includes(code))u.promos.push(code);save();closeSheet();c.setCode(code);toast(t('promo_ok',{a:money(chk.amt)}),{icon:'check'});
};
A.promoUse=d=>{const u=U(),c=S.promoCtx;const chk=promoCheck(d.code,c.kind,c.subtotal,u);if(!chk.ok){toast(t(chk.err,chk.v),{icon:'alert'});return}closeSheet();c.setCode(d.code);toast(t('promo_ok',{a:money(chk.amt)}),{icon:'check'})};
A.promoOff=()=>{closeSheet();S.promoCtx.setCode(null)};
/* ---------- luggage sheet ---------- */
function lugSummary(l){const n=lugCount(l);return n?t('lug_sum',{n}):t('lug_none')}
function lugPresetOn(l,k){
  const s=l.s||0,m=l.m||0,g=l.l||0,n=s+m+g;
  return k==='none'?n===0:k==='small'?(s===1&&!m&&!g):k==='medium'?(m===1&&!s&&!g):k==='large'?(g===1&&!s&&!m):(n>1);
}
function luggageBlock(l,mode){
  const pre=[['none','lug_none'],['small','lug_small'],['medium','lug_medium'],['large','lug_large'],['multi','lug_multi']];
  const step=(k,lbl)=>`<div class="lrow"><span class="ic">${ic('luggage','sm')}</span><div class="grow b small">${esc(t(lbl))}<div class="tiny muted">${k==='s'?'1':k==='m'?'2':'3'} ${esc(t('lug_unit'))}</div></div><div class="stepper"><button data-a="lug" data-t="${k}" data-v="-1" aria-label="−" ${!(l[k]>0)?'disabled':''}>${ic('minus','sm')}</button><span>${l[k]||0}</span><button data-a="lug" data-t="${k}" data-v="1" aria-label="+" ${(l[k]||0)>=6?'disabled':''}>${ic('plus','sm')}</button></div></div>`;
  return `<div class="chips">${pre.map(([k,lb])=>`<button class="chip ${lugPresetOn(l,k)?'on':''}" data-a="lugPre" data-k="${k}">${esc(t(lb))}</button>`).join('')}</div><div class="group mt12">${step('s','lug_s_l')}${step('m','lug_m_l')}${step('l','lug_l_l')}</div>`;
}
L({lug_unit:['space unit','جگہ کی اکائی'],lug_ex:['Example: 2 large bags + 1 small bag → we suggest an XL vehicle.','مثال: 2 بڑے بیگ + 1 چھوٹا بیگ ← ہم ایکس ایل گاڑی تجویز کرتے ہیں۔']});
function getLug(){return S.lugTarget==='draft'?S.draft.luggage:S.lugTmp}
function openLugSheet(target){
  S.lugTarget=target;showSheet(()=>{const l=getLug();return{title:t('lug_h'),body:luggageBlock(l)+`<p class="tiny muted mt12">${esc(t('lug_ex'))}</p>`,foot:`<button class="btn" data-a="closeSheet">${esc(t('done'))}</button>`}});
}
A.lug=d=>{const l=getLug();l[d.t]=clamp((l[d.t]||0)+(+d.v),0,6);lugChanged()};
A.lugPre=d=>{const l=getLug();const p={none:[0,0,0],small:[1,0,0],medium:[0,1,0],large:[0,0,1],multi:[2,1,1]}[d.k];if(d.k==='multi'&&lugCount(l)>1)return;l.s=p[0];l.m=p[1];l.l=p[2];lugChanged()};
function lugChanged(){
  const d=S.draft;
  if(S.lugTarget==='draft'&&d&&d.kind!=='luggage'&&lugUnits(d.luggage)>0&&d.vehicle&&VEH[d.vehicle].cap<lugUnits(d.luggage))d.vehicle=null;
  renderSheet();if(S.lugTarget==='draft'){render()}else{render()}
}
/* ---------- luggage screen ---------- */
L({lug_page_h:['Luggage Ride','لگیج رائیڈ'],lug_page_p:['Tell us what you are carrying. We will show vehicles with enough space and skip the ones that cannot fit it.','بتائیں آپ کے پاس کتنا سامان ہے۔ ہم مناسب جگہ والی گاڑیاں دکھائیں گے اور جن میں سامان نہ آئے انہیں ہٹا دیں گے۔'],lug_need:['Space needed: {n}','درکار جگہ: {n}'],lug_fits:['These vehicles fit your luggage','یہ گاڑیاں آپ کے سامان کے لیے موزوں ہیں'],lug_add_one:['Add at least one bag to continue','جاری رکھنے کے لیے کم از کم ایک بیگ شامل کریں'],lug_cont:['Choose pickup & destination','پک اپ اور منزل منتخب کریں'],cap_n:['fits {n}','گنجائش {n}']});
SC.luggage=()=>{
  if(!S.lugTmp)S.lugTmp={s:0,m:0,l:0};
  const l=S.lugTmp,u=lugUnits(l),fit=VKEYS.filter(k=>VEH[k].cap>=u&&u>0);
  return{html:`<div class="scr">${head(t('lug_page_h'))}<div class="scroll"><p class="muted small" style="line-height:1.6">${esc(t('lug_page_p'))}</p><div class="mt12">${luggageBlock(l)}</div>
  <div class="sec"><h2>${esc(u?t('lug_fits'):t('lug_need',{n:0}))}</h2>${u?`<span class="badge">${esc(t('lug_need',{n:u}))}</span>`:''}</div>
  ${!u?`<div class="banner info">${ic('info','sm')}<div>${esc(t('lug_add_one'))}</div></div>`:fit.length?fit.map((k,i)=>`<div class="veh ${i===0?'on':''}" style="cursor:default"><div class="vi">${vehPic(k)}</div><div class="grow"><div class="b">${esc(vn(k))}</div><div class="small muted">${esc(t('bags_cap',{n:VEH[k].cap}))} · ${esc(t('seats_up',{n:VEH[k].seats}))}</div></div>${i===0?`<span class="badge">${esc(t('best_lug'))}</span>`:''}</div>`).join(''):`<div class="banner err">${ic('alert','sm')}<div>${esc(t('too_much'))}</div></div>`}</div>
  <div class="foot"><button class="btn ${u&&fit.length?'':'off'}" data-a="lugGo">${esc(t('lug_cont'))}</button></div></div>`};
};
A.lugGo=()=>{const l={...S.lugTmp};S.lugTmp=null;startDraft('luggage',{luggage:l})};

/* ---------- plan screen (multi-stop) ---------- */
const MAX_STOPS=4;
L({plan_stops_h:['Route','روٹ'],stop_pick:['Pickup','پک اپ'],stop_drop:['Drop-off','ڈراپ'],stop_n2:['Stop {n}','اسٹاپ {n}'],move_up:['Move up','اوپر کریں'],move_down:['Move down','نیچے کریں'],drag_stop:['Drag to reorder','ترتیب بدلنے کے لیے کھینچیں'],
est_from:['from {a}','{a} سے'],stops_max:['You can add up to {n} stops','آپ زیادہ سے زیادہ {n} اسٹاپس شامل کر سکتے ہیں'],
stop_added:['Stop added — fare updated','اسٹاپ شامل — کرایہ اپڈیٹ'],stop_removed:['Stop removed','اسٹاپ ہٹا دیا گیا'],stops_reordered:['Stops reordered','اسٹاپس کی ترتیب بدل گئی'],change_loc:['Change location','مقام تبدیل کریں'],
multi_note:['Add stops to pick up friends or drop off on the way. Each stop adds {a}.','راستے میں دوستوں کو لینے یا اتارنے کے لیے اسٹاپس شامل کریں۔ ہر اسٹاپ پر {a}۔']});
function planMarks(d){return[d.from?{kind:'from',x:d.from.x,y:d.from.y}:null,...(d.stops||[]).map((s,i)=>({kind:'stop',n:i+1,x:s.x,y:s.y})),d.to?{kind:'to',x:d.to.x,y:d.to.y}:null].filter(Boolean)}
function womenBanner(){return `<div class="wbanner mt12"><span class="ic sm" style="background:rgba(255,255,255,.22);color:#fff">${ic('woman','sm')}</span><div class="grow"><div class="b small">${esc(t('wr_only_h'))}</div><div class="tiny" style="opacity:.9">${esc(t('wr_only_s'))}</div></div>${ic('shield','sm')}</div>`}
L({wr_only_h:['Women Route · women only','ویمن روٹ · صرف خواتین'],wr_only_s:['Verified female drivers and female passengers only. Trip is auto-shared with your contacts.','صرف تصدیق شدہ خاتون ڈرائیورز اور خاتون مسافر۔ ٹرپ خودکار طور پر آپ کے رابطوں سے شیئر ہوتا ہے۔'],wr_drv_b:['Verified female driver','تصدیق شدہ خاتون ڈرائیور'],wr_match:['Matching you with verified female drivers only','صرف تصدیق شدہ خاتون ڈرائیورز سے میچ کیا جا رہا ہے']});
function planEstimate(d){
  if(!d.from||!d.to||dist(d.from,d.to)<.3)return null;
  const units=lugUnits(d.luggage);const ks=VKEYS.filter(k=>VEH[k].cap>=units);if(!ks.length)return null;
  const prices=ks.map(k=>quote({...d,vehicle:k,adj:0}).rec);
  const q=quote({...d,vehicle:d.vehicle&&ks.includes(d.vehicle)?d.vehicle:(units?ks[0]:'go'),adj:0});
  return{min:Math.min(...prices),q};
}
SC.plan=()=>{
  const d=S.draft;if(!d){return SC.home()}
  if(!d.stops)d.stops=[];
  const u=U(),same=d.from&&d.to&&dist(d.from,d.to)<.3,ok=d.from&&d.to&&!same;
  const route=ok?routePath(d.from,d.stops,d.to,'x'):null;
  /* Show only real online drivers with a fresh GPS fix around the selected pickup. */
  const marks=[...(d.from?nearVeh(d.from,null,12):[]),...planMarks(d)];
  const pts=route||[d.from||myLoc()];
  const est=ok?planEstimate(d):null;
  const n=d.stops.length;
  const stopRow=(s,i)=>`<div class="pstop" data-si="${i}"><span class="mk"><span class="sn">${i+1}</span></span>
    <div class="pbody"><button class="pname" data-a="editStop" data-i="${i}" aria-label="${esc(t('change_loc'))}"><div class="tiny muted">${esc(t('stop_n2',{n:i+1}))}</div><div class="b ell">${esc(pn(s))}</div></button>
    <span class="stoptype" role="group"><button class="${s.type!=='pickup'?'on':''}" data-a="stopType" data-i="${i}" data-v="drop">${esc(t('stop_drop'))}</button><button class="${s.type==='pickup'?'on':''}" data-a="stopType" data-i="${i}" data-v="pickup">${esc(t('stop_pick'))}</button></span></div>
    <span class="pact"><button data-a="stopMove" data-i="${i}" data-v="-1" ${i===0?'disabled':''} aria-label="${esc(t('move_up'))}">${ic('up','sm')}</button><button data-a="stopMove" data-i="${i}" data-v="1" ${i===n-1?'disabled':''} aria-label="${esc(t('move_down'))}">${ic('down','sm')}</button><button class="handle" data-drag="${i}" aria-label="${esc(t('drag_stop'))}">${ic('grip','sm')}</button><button data-a="rmStop" data-i="${i}" aria-label="${esc(t('remove'))}" style="color:var(--bad)">${ic('x','sm')}</button></span></div>`;
  const ends=(kind,label,p,act)=>`<div class="pstop"><span class="mk">${kind==='from'?'<span class="dt"></span>':'<span class="sq"></span>'}</span><button class="pbody" data-a="${act}"><div class="tiny muted">${esc(label)}</div><div class="b ell" style="font-size:16px">${p?esc(pn(p)):`<span class="muted">${esc(kind==='from'?t('set_pickup'):t('set_dest'))}</span>`}</div></button>${kind==='to'?`<span class="pact"><button data-a="swapPlan" aria-label="${esc(t('swap'))}">${ic('swap','sm')}</button></span>`:''}</div>`;
  const rec=(u.recents||[]).slice(0,5);
  const title=t(d.kind==='luggage'?'lug_page_h':d.kind==='women'?'cat_women':'plan_h');
  return{html:`<div class="scr split">
   <div class="mapcol" style="flex:none;height:230px;position:relative">${mapBox({pts,route,marks,aspect:1.9,cw:420,pad:.3,minW:6,flow:true},'','height:100%','plan')}
    <div style="position:absolute;top:12px;inset-inline-start:12px;z-index:3"><button class="iconbtn" data-a="back" aria-label="${esc(t('back'))}" style="box-shadow:var(--sh2)">${ic('back','flip')}</button></div>
    ${est?`<span class="mapchip" style="bottom:12px;inset-inline-start:12px">${ic('route','xs')}${esc(t('km',{n:est.q.km.toFixed(1)}))} · ${esc(durTxt(est.q.min))}${n?` · ${esc(t('stops_n',{n}))}`:''}</span>`:''}</div>
   <div class="panecol" style="flex:1;min-height:0;display:flex;flex-direction:column">
   <div class="scroll" style="padding-top:14px">
    <div class="row between"><h1 class="h2">${esc(title)}</h1>${d.kind==='normal'?`<span class="badge">${ic('car','xs')}${esc(t('cat_normal'))}</span>`:''}</div>${d.kind==='women'?womenBanner():''}
    <div class="plan-card mt12" id="stoplist">${ends('from',t('pickup'),d.from,'pickFrom')}${d.stops.map(stopRow).join('')}${ends('to',t('dest'),d.to,'pickTo')}</div>
    <div class="row between mt8"><button class="link ${n>=MAX_STOPS?'off':''}" data-a="addStop" ${n>=MAX_STOPS?'disabled style="opacity:.45"':''}>${ic('plus','sm')}${esc(t('add_stop'))} <span class="tiny muted">(${n}/${MAX_STOPS})</span></button>${n>1?`<span class="tiny muted">${ic('grip','xs')} ${esc(t('drag_stop'))}</span>`:''}</div>
    ${!n?`<p class="tiny muted mt4">${esc(t('multi_note',{a:money(25)}))}</p>`:''}
    ${same?`<div class="banner err mt12">${ic('alert','sm')}<div>${esc(t('err_same'))}</div></div>`:''}
    <div class="sec"><h2>${esc(t('saved_places'))}</h2></div><div class="chips"><button class="chip" data-a="planSet" data-w="home">${ic('home','sm')}${esc(u.places.home?pn(u.places.home):t('add_home'))}</button><button class="chip" data-a="planSet" data-w="work">${ic('building','sm')}${esc(u.places.work?pn(u.places.work):t('add_work'))}</button></div>
    ${rec.length?`<div class="sec"><h2>${esc(t('recent'))}</h2></div><div class="group">${rec.map(p=>`<button class="lrow" data-a="planRecent" data-id="${esc(p.id)}"><span class="ic plain sm">${ic('clock','sm')}</span><div class="grow b ell">${esc(pn(p))}</div>${ic('chev','chev sm flip')}</button>`).join('')}</div>`:''}
   </div><div class="foot"><button class="btn ${ok?'':'off'}" data-a="planGo">${esc(t('see_options'))}</button></div></div></div>`,
   mount:()=>{if(S.flashEst){S.flashEst=false;const e=$('#estval');if(e){e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash')}}initStopDrag()}};
};
function stopsChanged(msg){S.flashEst=true;render();if(msg)toast(msg,{icon:'route',ms:1600})}
A.pickFrom=()=>{S.pickCb=p=>{S.draft.from=p;S.flashEst=true};go('pick',{field:'from'})};
A.pickTo=()=>{S.pickCb=p=>{S.draft.to=p;S.flashEst=true};go('pick',{field:'to'})};
A.swapPlan=()=>{const d=S.draft;[d.from,d.to]=[d.to,d.from];d.stops.reverse();stopsChanged()};
A.lugEdit=()=>openLugSheet('draft');
A.addStop=()=>{if(S.draft.stops.length>=MAX_STOPS){toast(t('stops_max',{n:MAX_STOPS}),{icon:'info'});return}S.pickCb=p=>{S.draft.stops.push({...p,type:'drop'});S.flashEst=true;setTimeout(()=>toast(t('stop_added'),{icon:'route',ms:1600}),60)};go('pick',{field:'stop'})};
A.editStop=d=>{const i=+d.i;S.pickCb=p=>{const old=S.draft.stops[i];S.draft.stops[i]={...p,type:old?old.type:'drop'};S.flashEst=true};go('pick',{field:'stop'})};
A.rmStop=d=>{S.draft.stops.splice(+d.i,1);stopsChanged(t('stop_removed'))};
A.stopMove=d=>{const a=S.draft.stops,i=+d.i,j=i+(+d.v);if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];stopsChanged(t('stops_reordered'))};
A.stopType=d=>{const s=S.draft.stops[+d.i];if(s){s.type=d.v;render()}};
A.planSet=d=>{const u=U(),p=u.places[d.w];if(p){S.draft.to=p;stopsChanged()}else{S.pickCb=pl=>{u.places[d.w]=pl;S.draft.to=pl;save()};go('pick',{field:'to'})}};
A.planRecent=d=>{const p=(U().recents||[]).find(x=>x.id===d.id);if(p){S.draft.to=p;stopsChanged()}};
A.planGo=()=>{const d=S.draft;if(!d.from||!d.to||dist(d.from,d.to)<.3)return;go('book')};
/* pointer drag-to-reorder for stops (touch + mouse) */
function initStopDrag(){
  const list=$('#stoplist');if(!list)return;
  $$('.handle[data-drag]',list).forEach(h=>{
    if(h._drag)return;h._drag=1;
    h.addEventListener('pointerdown',e=>{
      e.preventDefault();const from=+h.dataset.drag;const row=h.closest('.pstop');const rows=$$('.pstop[data-si]',list);
      const y0=e.clientY;const mids=rows.map(r=>{const b=r.getBoundingClientRect();return b.top+b.height/2});let to=from;
      row.classList.add('drag');h.setPointerCapture(e.pointerId);
      const mv=ev=>{const dy=ev.clientY-y0;row.style.transform=`translateY(${dy}px)`;const y=mids[from]+dy;to=from;
        for(let k=0;k<mids.length;k++){if(k<from&&y<mids[k]){to=k;break}if(k>from&&y>mids[k])to=k}
        rows.forEach((r,k)=>{if(k===from)return;const sh=row.getBoundingClientRect().height;let off=0;if(from<to&&k>from&&k<=to)off=-sh;if(from>to&&k<from&&k>=to)off=sh;r.style.transition='transform .15s';r.style.transform=off?`translateY(${off}px)`:''})};
      const upf=()=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',upf);h.removeEventListener('pointercancel',upf);
        rows.forEach(r=>{r.style.transform='';r.style.transition=''});row.classList.remove('drag');
        if(to!==from){const a=S.draft.stops;const [it]=a.splice(from,1);a.splice(to,0,it);stopsChanged(t('stops_reordered'))}};
      h.addEventListener('pointermove',mv);h.addEventListener('pointerup',upf);h.addEventListener('pointercancel',upf);
    });
  });
}

/* ---------- place picker ---------- */
SC.pick=(p)=>{
  const u=U(),field=p.field,q=(S.pq||'').toLowerCase().trim();
  const title=field==='from'?t('pick_pu'):field==='to'?t('pick_de'):t('pick_pl');
  const mapMode=S.pickMap;
  let body='';
  if(mapMode){
    /* the pin follows every new GPS fix (Wi-Fi locations drift) until the person drags or taps the map */
    if(S.pickFollow&&LIVE.st==='ok'&&LIVE.p){const first=S.pickFollow===1,w0=(S.pickView||{}).w||1.6;S.pickFollow=2;S.pickView={cx:LIVE.p.x,cy:LIVE.p.y,w:first?Math.min(w0,1.6):w0};
      const pp=S.pickPin;if(!pp||!pp.live||pp.x!==LIVE.p.x||pp.y!==LIVE.p.y){S.pickPin={x:LIVE.p.x,y:LIVE.p.y,name:LIVE.p.en||null,busy:!LIVE.p.en,live:1};if(!LIVE.p.en)pinName(S.pickPin)}else if(LIVE.p.en&&!pp.busy)pp.name=LIVE.p.en}
    const me0=myLoc(),v=S.pickView||(S.pickView={cx:me0.x,cy:me0.y,w:1.6});
    if(!S.pickPin){const lv=LIVE.st==='ok'&&LIVE.p;S.pickPin={x:v.cx,y:v.cy,name:lv&&dist(LIVE.p,{x:v.cx,y:v.cy})<.05?LIVE.p.en:null,busy:!(lv&&dist(LIVE.p,{x:v.cx,y:v.cy})<.05&&LIVE.p.en),live:lv?1:0};if(S.pickPin.busy)pinName(S.pickPin)}
    const h=v.w/1.35,fit={x:v.cx-v.w/2,y:v.cy-h/2,w:v.w,h};
    const marks=LIVE.st==='ok'&&LIVE.p?[{kind:'me',x:LIVE.p.x,y:LIVE.p.y}]:[];
    const accW=LIVE.st==='ok'&&LIVE.p&&(LIVE.p.acc||0)>50?`<div class="banner warn" style="margin-bottom:10px">${ic('info','sm')}<div>${esc(t('acc_low',{m:Math.round(LIVE.p.acc)}))}</div></div>`:'';
    body=accW+`<div class="map" id="pickmap" style="height:min(48vh,340px);border-radius:22px;border:1px solid var(--line);cursor:grab;touch-action:none;position:relative">${mapSVG({fit,marks,cw:380,labels:v.w<20?Object.keys(PL):MAPLBL})}<div class="cpin" aria-hidden="true"><svg viewBox="0 0 32 44" width="34" height="46"><path d="M16 43c-1-6-14-16-14-27a14 14 0 0 1 28 0c0 11-13 21-14 27z" fill="#9B30FF" stroke="#fff" stroke-width="2.5"/><circle cx="16" cy="16" r="5.5" fill="#fff"/></svg><i></i></div></div>
      <div class="row mt12"><button class="iconbtn" data-a="pickZoom" data-v="-1" aria-label="${esc(t('zoom_out'))}">${ic('minus')}</button><button class="iconbtn" data-a="pickZoom" data-v="1" aria-label="${esc(t('zoom_in'))}">${ic('plus')}</button><button class="iconbtn" data-a="pickMe" aria-label="${esc(t('use_cur'))}">${ic('locate')}</button><div class="grow small center" style="min-width:0">${S.pickPin?(S.pickPin.busy?`<span class="muted">${esc(t('pin_finding'))}</span>`:`<b class="ell" style="display:block">${esc(S.pickPin.name||t('near',{p:pn(nearestPlace(S.pickPin))}))}</b>`):`<span class="muted">${esc(t('tap_map2'))}</span>`}<div class="tiny muted">${esc(t(S.pickFollow===1?'pin_wait_gps':'pin_move'))}</div></div></div>`;
  }else{
    /* no preset/approximate areas: only provider results, saved places, nearby, map pin or manual entry */
    const list=[];
    const geo=q?geoSearch(S.pq):null,gl=geo&&geo.st==='ok'?geo.list:[];
    const geoRows=geo?(geo.st==='load'?`<div class="group"><div class="lrow"><span class="ic plain"><span class="spin" style="width:18px;height:18px"></span></span><div class="grow small muted">${esc(t('geo_loading'))}</div></div></div>`
      :gl.length?`<div class="sec"><h2>${esc(t(geo.approx?'geo_h2':'geo_h'))}</h2></div>${geo.approx?`<div class="tiny muted" style="margin:-6px 0 10px;line-height:1.5">${esc(t('geo_approx'))}</div>`:''}<div class="group">${gl.map(x=>`<button class="lrow" data-a="pickGeo" data-id="${esc(x.id)}"><span class="ic" style="${x.typed?'background:var(--tint);color:var(--brand-text)':''}">${ic(x.typed?'home':'pin','sm')}</span><div class="grow"><div class="b ell">${esc(x.en)}</div>${x.sub?`<div class="tiny muted ell">${esc(x.sub)}</div>`:''}</div><span class="tiny muted" style="white-space:nowrap">${x.dkm!=null||x.x!=null?esc(t('km',{n:(x.dkm!=null?x.dkm:dist(myLoc(),x)).toFixed(1)})):''}</span></button>`).join('')}</div>`
      :geo.st==='err'?`<div class="banner warn mt8">${ic('info','sm')}<div>${esc(t('geo_err'))}</div></div>`:''):'';
    const freeRow=q&&!gl.length&&!(geo&&geo.st==='load')?`<div class="group" style="margin-top:4px"><button class="lrow" data-a="pickManual"><span class="ic">${ic('pin','sm')}</span><div class="grow"><div class="b ell">${esc(t('px_h'))}</div><div class="tiny muted ell">${esc(t('px_s'))}</div></div>${ic('chev','chev sm flip')}</button></div>`:'';
    const saved=[];if(!q){if(u.places.home)saved.push({...u.places.home,_t:'home'});if(u.places.work)saved.push({...u.places.work,_t:'work'});(u.places.fav||[]).forEach(f=>saved.push({...f.place,_t:'fav',_n:f.name}))}
    const near=!q?nearbySearch():null,nearRows=near?(near.st==='load'?`<div class="group"><div class="lrow"><span class="ic plain"><span class="spin" style="width:18px;height:18px"></span></span><div class="grow small muted">${esc(t('geo_loading'))}</div></div></div>`:near.list.length?`<div class="sec"><h2>${esc(t('nearby_h'))}</h2></div><div class="group">${near.list.map((x,i)=>`<button class="lrow" data-a="pickNearby" data-i="${i}"><span class="ic">${ic('pin','sm')}</span><div class="grow"><div class="b ell">${esc(x.en)}</div><div class="tiny muted ell">${esc(x.sub||'')}</div></div><span class="tiny muted">${esc(t('km',{n:x.dkm.toFixed(1)}))}</span></button>`).join('')}</div>`:''):'';
    const row=(x,icn,sub)=>`<button class="lrow" data-a="pickSel" data-id="${esc(x.id)}" data-pin="${x.pin?1:0}" data-x="${x.x}" data-y="${x.y}"><span class="ic ${icn==='home'||icn==='flag'||icn==='heart'?'':'plain'}">${ic(icn,'sm')}</span><div class="grow"><div class="b ell">${esc(x._n||pn(x))}</div>${sub?`<div class="tiny muted ell">${esc(sub)}</div>`:''}</div></button>`;
    body=`${field==='from'&&!q?`<div class="group"><button class="lrow" data-a="pickCur"><span class="ic">${ic('locate','sm')}</span><div class="grow"><div class="b">${esc(t('use_cur'))}</div><div class="tiny muted ell">${esc(pn(myLoc()))}</div></div></button></div>`:''}
      ${saved.length?`<div class="sec"><h2>${esc(t('saved_places'))}</h2></div><div class="group">${saved.map(x=>row(x,x._t==='home'?'home':x._t==='work'?'flag':'heart',x._t==='home'?t('home_l'):x._t==='work'?t('work_l'):pn(x))).join('')}</div>`:''}${nearRows}
      ${geoRows}${list.length?`<div class="sec"><h2>${esc(q?t('pop_areas'):t('all_places'))}</h2></div><div class="group">${list.map(x=>row(x,'pin')).join('')}</div>`:''}${freeRow}${q&&!list.length&&!gl.length&&!(geo&&geo.st==='load')?emptyState('search',t('no_places'),t('no_places_s')):''}
      ${!q?`<div class="tiny muted center mt16">${esc(t('geo_hint'))}</div>`:''}`;
  }
  return{html:`<div class="scr">${head(title)}<div class="pad" style="padding-bottom:8px"><div class="row"><div class="inp grow" style="min-height:48px">${ic('search','sm')}<input id="pq" type="search" placeholder="${esc(t('search_ph'))}" value="${esc(S.pq||'')}" data-i="pq" autocomplete="off" aria-label="${esc(t('search_ph'))}"></div><button class="iconbtn" data-a="pickMapToggle" aria-pressed="${!!mapMode}" aria-label="${esc(t(mapMode?'list_view':'on_map'))}" style="${mapMode?'background:var(--tint);color:var(--brand-text);border-color:var(--brand)':''}">${ic(mapMode?'search':'pin')}</button></div></div>
   <div class="scroll" id="pickbody">${body}${mapMode?pinExtra():''}</div>${mapMode?`<div class="foot"><button class="btn ${S.pickPin&&!S.pickPin.busy?'':'off'}" data-a="pickPinOk">${esc(t('confirm_pin'))}</button></div>`:''}</div>`,
   mount:()=>{const m=$('#pickmap');if(m&&!m._b){m._b=1;bindPickMap(m)}}};
};
L({search:['Search results','نتائج'],geo_h:['Places in Karachi','کراچی میں مقامات'],pop_areas:['Popular areas','مشہور علاقے'],geo_loading:['Searching real places…','حقیقی مقامات تلاش ہو رہے ہیں…'],geo_err:['Live search is not available right now. You can still pick an area or use the map.','لائیو تلاش ابھی دستیاب نہیں۔ آپ علاقہ منتخب کر سکتے ہیں یا نقشہ استعمال کریں۔'],geo_hint:['Type any address, shop, school or landmark in Karachi — or tap the pin button to choose on the map.','کراچی کا کوئی بھی پتہ، دکان، اسکول یا مشہور جگہ لکھیں — یا نقشے پر منتخب کرنے کے لیے پن کا بٹن دبائیں۔'],pin_finding:['Finding the address…','پتہ تلاش ہو رہا ہے…'],tap_map2:['Move the map to put the pin on the exact spot','پن کو درست جگہ پر لانے کے لیے نقشہ کھسکائیں'],pin_move:['Drag the map — the pin stays in the middle','نقشہ کھسکائیں — پن درمیان میں رہتی ہے'],pin_wait_gps:['Finding your live location…','آپ کی لائیو لوکیشن تلاش ہو رہی ہے…']});
L({geo_h:['Places in Pakistan','پاکستان میں مقامات'],nearby_h:['Nearby places','قریبی مقامات'],geo_hint:['Type any address, shop, school or landmark in Pakistan — or tap the pin button to choose on the map.','پاکستان کا کوئی بھی پتہ، دکان، اسکول یا مشہور جگہ لکھیں — یا نقشے پر منتخب کرنے کے لیے پن کا بٹن دبائیں۔']});
/* ---- Google Places API (New): autocomplete as you type, nearby places, details on selection — Pakistan only, biased to live GPS ---- */
const GEO={};let GEO_T=0;const NEAR={st:'idle',list:[],at:0,key:''};
function gPlaces(path,body,mask){if(!GMAPS_KEY)return Promise.resolve(null);return fetchT('https://places.googleapis.com/v1/'+path,9000,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-Goog-Api-Key':GMAPS_KEY,'X-Goog-FieldMask':mask},body:body?JSON.stringify(body):undefined}).then(r=>r.ok?r.json():null).catch(()=>null)}
/* one session token covers the autocomplete requests and the details request that ends them */
let GSESS='';const gSess=()=>GSESS||(GSESS=window.crypto&&crypto.randomUUID?crypto.randomUUID():'s'+Date.now().toString(36)+Math.random().toString(36).slice(2));
const gNearMe=()=>LIVE.st==='ok'&&LIVE.p?LIVE.p:{lat:24.88,lng:67.07};
const gCircle=(me,radius)=>({circle:{center:{latitude:+me.lat,longitude:+me.lng},radius}});
function gPlace(p,me,prefix='gp'){const lo=p&&p.location;if(!lo)return null;const lat=+lo.latitude,lng=+lo.longitude,a=gBuild(gComp(p.addressComponents),p.formattedAddress,lat,lng,p.displayName&&p.displayName.text);if(!a)return null;const xy=ll2xy(lat,lng),name=a.name||a.short||a.full;
  return{id:prefix+p.id,gid:p.id,x:xy.x,y:xy.y,lat:+lat.toFixed(6),lng:+lng.toFixed(6),en:name,ur:name,sub:a.full,full:a.full,dkm:me?dM(a,me.lat,me.lng)/1000:null,geo:1,exact:a.exact,components:a.components}}
function nearbySearch(){if(LIVE.st!=='ok'||!LIVE.p||!netOK())return null;const key=LIVE.p.lat.toFixed(3)+','+LIVE.p.lng.toFixed(3);if(NEAR.key===key&&(NEAR.st==='load'||Date.now()-NEAR.at<300000))return NEAR;NEAR.key=key;NEAR.st='load';NEAR.list=[];
  const me=LIVE.p;
  gPlaces('places:searchNearby',{maxResultCount:15,languageCode:'en',regionCode:'PK',locationRestriction:gCircle(me,2000)},'places.id,places.displayName,places.formattedAddress,places.location').then(j=>{if(!j)throw 0;const seen=new Set();NEAR.list=(j.places||[]).map(p=>gPlace(p,me,'np')).filter(x=>x&&!seen.has(x.id)&&(seen.add(x.id),1)).sort((a,b)=>a.dkm-b.dkm).slice(0,10);NEAR.st='ok';NEAR.at=Date.now();refreshPick()}).catch(()=>{NEAR.st='err';NEAR.at=Date.now();refreshPick()});return NEAR}
L({acc_low:['This device knows your location only to about ±{m} m (computers use Wi-Fi, not GPS). Drag the map so the pin sits exactly on your door.','یہ ڈیوائس آپ کی لوکیشن صرف تقریباً ±{m} میٹر تک جانتی ہے (کمپیوٹر GPS کے بجائے Wi-Fi استعمال کرتا ہے)۔ نقشہ کھسکا کر پن بالکل اپنے دروازے پر رکھیں۔']});
A.pickNearby=d=>{const p=NEAR.list[+d.i];if(p)finishPick({...p})};
const geoNorm=q=>String(q||'').trim().toLowerCase().replace(/\s+/g,' ').slice(0,80);
const GEO_RAW={};
/* "993/3 Hussainabad, Federal B Area Hussainabad Block 3 Gulberg Town, Karachi" → the full text, then without the house number, then each area name */
function geoVariants(k){const raw=String(GEO_RAW[k]||k).replace(/\s+/g,' ').trim();
  const noHouse=raw.replace(/^\s*(house|h\.?\s*no\.?|plot|flat|shop|apt\.?)?\s*#?\s*[a-z]?-?\d+[a-z]?(\s*[\/\-]\s*\d+[a-z]?)*\s*,?\s*/i,'').replace(/(^|[\s,])\d+\s*\/\s*\d+[a-z]?(?=[\s,]|$)/gi,' ').replace(/\s+/g,' ').trim();
  const parts=noHouse.split(',').map(x=>x.replace(/\b(karachi|pakistan|sindh)\b/gi,'').trim()).filter(x=>x.length>=3);
  const v=[raw,noHouse];for(let i=0;i<parts.length;i++){v.push(parts.slice(i,i+2).join(', '));v.push(parts[i])}
  parts.forEach(p=>{const m=/(.*?\bblock\s*\w+)/i.exec(p);if(m)v.push(m[1]);const w=p.split(' ');if(w.length>2)v.push(w.slice(0,2).join(' '))});
  return [...new Set(v.map(x=>x.trim()).filter(x=>x.length>=3))].slice(0,10)}
function fetchT(url,ms,opt){const c=new AbortController();const tm=setTimeout(()=>c.abort(),ms||9000);return fetch(url,{...(opt||{}),signal:c.signal}).finally(()=>clearTimeout(tm))}
/* Autocomplete rows show at once; coordinates are fetched with Place Details when one is chosen (gDetails). */
async function geoQuery(q){const me=gNearMe();
  const j=await gPlaces('places:autocomplete',{input:q,sessionToken:gSess(),includedRegionCodes:['pk'],languageCode:'en',regionCode:'pk',origin:{latitude:+me.lat,longitude:+me.lng},locationBias:gCircle(me,50000)},'suggestions.placePrediction.placeId,suggestions.placePrediction.text,suggestions.placePrediction.structuredFormat,suggestions.placePrediction.distanceMeters');
  if(!j)return null;
  return (j.suggestions||[]).map(s=>s.placePrediction).filter(p=>p&&p.placeId).map(p=>{const sf=p.structuredFormat||{},main=(sf.mainText&&sf.mainText.text)||(p.text&&p.text.text)||'',sec=(sf.secondaryText&&sf.secondaryText.text)||'';
    return{id:'ac'+p.placeId,gid:p.placeId,en:main,ur:main,sub:sec,dkm:p.distanceMeters!=null?p.distanceMeters/1000:null,geo:1,pending:1}}).filter(x=>x.en)}
/* full-text search for long typed addresses autocomplete cannot match */
async function geoText(q){const me=gNearMe();
  const j=await gPlaces('places:searchText',{textQuery:q,regionCode:'pk',languageCode:'en',pageSize:8,locationBias:gCircle(me,50000)},'places.id,places.displayName,places.formattedAddress,places.location,places.addressComponents');
  return j?(j.places||[]).map(p=>gPlace(p,me)).filter(Boolean):null}
function gDetails(g){const me=gNearMe();
  return gPlaces('places/'+encodeURIComponent(g.gid)+'?'+new URLSearchParams({languageCode:'en',regionCode:'pk',sessionToken:gSess()}),null,'id,displayName,formattedAddress,location,addressComponents').then(p=>{GSESS='';const x=p&&gPlace(p,me);if(!x)return null;x.id=g.id;x.en=x.ur=g.en||x.en;return x})}
async function geoFetch(k){if(GEO[k]&&GEO[k].st!=='err')return;GEO[k]={st:'load',list:[]};
  let L=null,used=null,failed=0;const vs=geoVariants(k);
  const tries=vs.slice(0,4);for(const q of tries){let r=await geoQuery(q);if(r&&!r.length&&q===tries[0])r=await geoText(q);if(r===null){failed++;continue}if(r.length){L=r;used=q;break}}
  if(!L){GEO[k]={st:failed===tries.length?'err':'ok',list:[]};refreshPick();return}
  const seen=new Set();L=L.filter(p=>{const key=p.en+'|'+p.sub;if(seen.has(key))return false;seen.add(key);return true}).slice(0,8);
  const raw=String(GEO_RAW[k]||k).trim(),approx=used.toLowerCase()!==raw.toLowerCase();
  GEO[k]={st:'ok',list:L,approx};refreshPick()}
function geoSearch(q){const k=geoNorm(q);if(k.length<3||!netOK())return null;GEO_RAW[k]=String(q).trim();if(GEO[k]&&GEO[k].st!=='err')return GEO[k];clearTimeout(GEO_T);GEO_T=setTimeout(()=>geoFetch(k),300);return{st:'load',list:[]}}
function geoFind(id){for(const k in GEO){const x=(GEO[k].list||[]).find(p=>p.id===id);if(x)return x}return null}
function refreshPick(){const c=cur();if(!c||c.n!=='pick'||S.pickMap)return;const b=$('#pickbody');if(!b)return;const keep=b.scrollTop;const r=SC.pick(c.p||{});const tmp=document.createElement('div');tmp.innerHTML=r.html;const nb=$('#pickbody',tmp);if(nb){b.innerHTML=nb.innerHTML;b.scrollTop=keep}}
A.pickGeo=async d=>{const g=geoFind(d.id);if(!g)return;
  /* autocomplete rows carry only a place id; the coordinates and full address come from Place Details */
  if(g.pending){if(g.busy)return;g.busy=1;const det=await gDetails(g);g.busy=0;if(!det){toast(t('geo_err'),{icon:'alert'});return}Object.assign(g,det,{pending:0})}if(!inGrid(g)){toast(t('loc_out_h'),{icon:'info'});return}const geo=GEO[geoNorm(S.pq)];if(geo&&geo.approx){S.pickMap=true;S.pickTyped=null;S.pickView={cx:g.x,cy:g.y,w:1.2};S.pickPin={x:g.x,y:g.y,name:g.en+(g.sub?', '+g.sub:''),full:g.full||'',busy:false};render();toast(t('geo_check'),{icon:'pin',ms:4500});return}finishPick({...g})};
L({geo_h2:['Closest places to your address','آپ کے پتے کے قریب ترین مقامات'],geo_approx:['We could not find the exact house, so these are the nearest matches. Pick one, then move the pin to your exact door if needed.','ہمیں بالکل یہی گھر نہیں ملا، اس لیے یہ قریب ترین مقامات ہیں۔ ایک منتخب کریں، پھر ضرورت ہو تو پن اپنے دروازے پر لے جائیں۔'],geo_near:['Pinned near {p}','{p} کے قریب پن'],geo_check:['Check the pin — tap the exact spot if it is not right, then press “Use this pin”','پن چیک کریں — اگر درست نہ ہو تو صحیح جگہ پر ٹیپ کریں، پھر “Use this pin” دبائیں']});
/* drag to pan, wheel to zoom, tap to drop the pin */
function bindPickMap(m){let st=null;
  m.addEventListener('pointerdown',e=>{if(e.button>0)return;try{m.setPointerCapture(e.pointerId)}catch(_){}const svg=m.querySelector('svg');st={x:e.clientX,y:e.clientY,cx:S.pickView.cx,cy:S.pickView.cy,vb:readVB(svg),moved:0}});
  m.addEventListener('pointermove',e=>{if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;st.moved=Math.max(st.moved,Math.hypot(dx,dy));if(st.moved<6)return;const svg=m.querySelector('svg'),r=m.getBoundingClientRect(),sc=Math.min(st.vb.w/r.width,st.vb.h/r.height),v=S.pickView;v.cx=st.cx-dx*sc;v.cy=st.cy-dy*sc;setVB(svg,{x:st.vb.x-dx*sc,y:st.vb.y-dy*sc,w:st.vb.w,h:st.vb.h})});
  const up=e=>{if(!st)return;const moved=st.moved;st=null;if(moved>=6){S.pickFollow=0;pinAtCentre();return}if(e.type==='pointerup')mapTap(e)};
  m.addEventListener('pointerup',up);m.addEventListener('pointercancel',()=>{st=null});
  m.addEventListener('wheel',e=>{e.preventDefault();const v=S.pickView;v.w=clamp(v.w*(e.deltaY>0?1.25:.8),.8,60);clearTimeout(m._wt);m._wt=setTimeout(render,120)},{passive:false})}
function pinName(pin){const ll=xy2ll(pin.x,pin.y);if(!netOK()){pin.busy=false;pin.name=pin.full=t('addr_unavailable');pin.addrUnavailable=1;render();return}
  geoAddress(ll.lat,ll.lng).then(r=>{if(S.pickPin!==pin)return;pin.busy=false;
    if(r){pin.name=r.short;pin.full=r.full;pin.addrUnavailable=0}else{pin.name=pin.full=t('addr_unavailable');pin.addrUnavailable=1}
    if(cur().n==='pick')render()}).catch(()=>{if(S.pickPin===pin){pin.busy=false;render()}})}
I.pq=(el)=>{S.pq=el.value;if(S.pickMap){S.pickMap=false;render();const i=$('#pq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)};return}
  const b=$('#pickbody');if(!b)return;const keep=b.scrollTop;const c=cur();const r=SC.pick(c.p||{});const tmp=document.createElement('div');tmp.innerHTML=r.html;const nb=$('#pickbody',tmp);if(nb){b.innerHTML=nb.innerHTML;b.scrollTop=keep}};
function pinAtCentre(){const v=S.pickView,keep=S.pickTyped,pin={x:+clampX(v.cx).toFixed(4),y:+clampY(v.cy).toFixed(4),name:keep||null,busy:!keep};S.pickPin=pin;render();if(!keep)pinName(pin)}
function mapTap(ev){
  const svg=$('#pickmap svg');if(!svg)return;
  const pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());
  S.pickFollow=0;S.pickView.cx=clampX(q.x);S.pickView.cy=clampY(q.y);pinAtCentre();
}
A.pickZoom=d=>{const v=S.pickView;v.w=clamp(v.w*(d.v==='1'?.6:1.6),.4,60);render()};
A.pickMe=()=>{if(LIVE.st==='ok'&&LIVE.p){S.pickFollow=1;render();return}if(LIVE.st==='denied'){showSheet(locHelpSheet);return}S.pickFollow=1;LIVE.watch=null;startLive(true);toast(t('loc_weak_h'),{icon:'locate'});render()};
A.pickMapToggle=()=>{S.pickMap=!S.pickMap;S.pickTyped=null;S.pickPin=null;const m=myLoc();S.pickView={cx:m.x,cy:m.y,w:1.6};S.pickFollow=S.pickMap&&LIVE.st!=='denied'?1:0;if(S.pickMap&&LIVE.st!=='ok'&&LIVE.st!=='denied'){LIVE.watch=null;startLive(true)}render()};
L({px_h:['Add exact details (optional)','درست تفصیل لکھیں (اختیاری)'],px_s:['If the house or plot number is missing, move the pin to your door and type it here.','اگر گھر یا پلاٹ نمبر نہیں ہے تو پن اپنے دروازے پر رکھیں اور یہاں لکھیں۔'],px_house:['House / Plot no.','گھر / پلاٹ نمبر'],px_street:['Street / Block','گلی / بلاک'],px_land:['Nearby landmark','قریبی نشانی']});
S.pinX=S.pinX||{h:'',s:'',l:''};
function pinExtra(){const x=S.pinX;return `<div class="card mt12" style="padding:14px"><div class="b small">${esc(t('px_h'))}</div><div class="tiny muted mt4" style="line-height:1.45">${esc(t('px_s'))}</div>
  <div class="col mt8" style="gap:8px"><input class="inp" id="px_h" data-i="pxh" maxlength="30" placeholder="${esc(t('px_house'))}" value="${esc(x.h)}"><input class="inp" id="px_s" data-i="pxs" maxlength="60" placeholder="${esc(t('px_street'))}" value="${esc(x.s)}"><input class="inp" id="px_l" data-i="pxl" maxlength="60" placeholder="${esc(t('px_land'))}" value="${esc(x.l)}"></div></div>`}
I.pxh=el=>{S.pinX.h=el.value};I.pxs=el=>{S.pinX.s=el.value};I.pxl=el=>{S.pinX.l=el.value};
A.pickPinOk=()=>{const p=S.pickPin;if(!p||p.busy)return;const x=S.pinX,h=x.h.trim(),st=x.s.trim(),lm=x.l.trim();
  const typed=[h?(/^\d/.test(h)?'House/Plot '+h:h):'',st,lm?'near '+lm:''].filter(Boolean);const base=p.name||'';
  const name=typed.length?typed.concat(base?[base]:[]).join(', '):base;S.pinX={h:'',s:'',l:''};const pl=pinPlace(p.x,p.y,name);if(p.full&&!typed.length)pl.full=p.full;finishPick(pl)};
A.pickCur=()=>{if(LIVE.st==='ok'&&LIVE.p)return finishPick({...LIVE.p});if(LIVE.st==='denied'){showSheet(locHelpSheet);return}LIVE.watch=null;startLive(true);toast(t('loc_weak_h'),{icon:'locate'});const t0=Date.now(),iv=setInterval(()=>{if(LIVE.st==='ok'&&LIVE.p){clearInterval(iv);if(cur().n==='pick')finishPick({...LIVE.p})}else if(Date.now()-t0>15000||LIVE.st==='denied'){clearInterval(iv);if(cur().n==='pick')toast(t('loc_cur_fail'),{icon:'alert',ms:4000})}},500)};
L({loc_cur_fail:['Could not get your location — type your address or pick it on the map','لوکیشن نہیں مل سکی — اپنا پتہ لکھیں یا نقشے پر منتخب کریں']});
A.pickManual=()=>{const m=myLoc();S.pickMap=true;S.pickTyped=null;S.pickPin=null;S.pickView={cx:m.x,cy:m.y,w:1.6};S.pickFollow=LIVE.st!=='denied'?1:0;render()};
A.pickFree=A.pickManual;
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='pq'&&cur().n==='pick'){const g=GEO[geoNorm(S.pq)];if(g&&g.st==='ok'&&g.list.length)return A.pickGeo({id:g.list[0].id});A.pickManual()}});
A.pickSel=d=>{const p=d.pin==='1'?null:PL[d.id];if(p)return finishPick({...p});
  const u=U();const all=[u.places.home,u.places.work,...(u.places.fav||[]).map(f=>f.place),...(u.recents||[])].filter(Boolean);const f=all.find(x=>x.id===d.id&&Math.abs(x.x-(+d.x))<.01);if(f)finishPick({...f})};
function finishPick(p){const cb=S.pickCb;S.pickCb=null;S.pq='';S.pickMap=false;S.pickPin=null;S.pickTyped=null;if(cb)cb(p);back()}

/* ---------- book screen ---------- */
L({stops_n:['{n} stops','{n} اسٹاپس'],offer_h:['Offer your fare','اپنا کرایہ پیش کریں'],offer_rec:['Recommended {a}','تجویز کردہ {a}'],
fx_fast:['Faster pickup','جلد پک اپ'],fx_slow:['Slower match','میچ میں دیر'],fx_fair:['Fair price','مناسب کرایہ'],
fx_fast_h:['Higher offers are shown to drivers first — pickup in about {n} min.','زیادہ پیشکش ڈرائیورز کو پہلے دکھائی جاتی ہے — تقریباً {n} منٹ میں پک اپ۔'],fx_slow_h:['Lower offers can take longer to be accepted.','کم پیشکش قبول ہونے میں وقت لگ سکتا ہے۔'],fx_fair_h:['Based on distance, stops, demand and vehicle.','فاصلہ، اسٹاپس، طلب اور گاڑی کی بنیاد پر۔'],
adj_rec:['Recommended','تجویز کردہ'],f_adj_up:['Your fare increase','آپ کا اضافی کرایہ'],f_adj_dn:['Your fare reduction','آپ کی کرایہ کمی'],f_plan:['Monthly plan {p}','ماہانہ پلان {p}'],
adj_min:['That is the lowest fare you can offer','یہ کم سے کم کرایہ ہے جو آپ پیش کر سکتے ہیں'],adj_max:['That is the highest fare you can offer','یہ زیادہ سے زیادہ کرایہ ہے'],
q_30:['In 30 min','30 منٹ میں'],q_60:['In 1 hour','1 گھنٹے میں'],q_tm8:['Tomorrow 8 AM','کل صبح 8 بجے'],q_tm18:['Tomorrow 6 PM','کل شام 6 بجے'],
remind_l:['Remind me','یاد دہانی'],remind_n:['{n} min before','{n} منٹ پہلے'],est_sel:['Fare for {v}','{v} کا کرایہ'],
route_l:['Route','روٹ'],edit_route:['Edit route','روٹ تبدیل کریں']});
function defaultVeh(d){const u=lugUnits(d.luggage);if(u>0){return VKEYS.find(k=>VEH[k].cap>=u)||null}return'go'}
function planDiscFor(kind,sub){const u=U(),p=planState(u);if(!p||p.status!=='active'||p.left<=0)return 0;const P=PLANS[p.planId];if(!P.kinds.includes(kind))return 0;return Math.min(P.cap,Math.round(sub*P.pct/100))}
function adjBounds(rec){return{min:-Math.max(10,Math.floor(rec*.1/10)*10),max:Math.max(50,Math.ceil(rec*.5/10)*10)}}
function quote(d){
  const u=U(),stops=d.stops||[],km=routeKm(d.from,stops,d.to),ts=(d.when==='later'&&d.ts)?d.ts:Date.now(),road=realRoute(routeWaypoints(d.from,stops,d.to)),min=(road?Math.max(1,Math.ceil(road.min)):tripMin(km,ts))+stops.length*2;
  const f=fareCalc(d.vehicle||'go',km,ts,d.luggage,u.dueFee||0);
  if(stops.length){f.stopsFee=stops.length*25;f.total+=f.stopsFee;f.sub+=f.stopsFee}
  const planDisc=planDiscFor(d.kind,f.sub);
  let disc=0,perr=null;if(d.promo){const c=promoCheck(d.promo,d.kind,f.sub-planDisc,u);if(c.ok)disc=c.amt;else perr=c.err}
  const rec=Math.max(0,f.total-planDisc-disc),bounds=adjBounds(rec),adj=clamp(d.adj||0,bounds.min,bounds.max);
  return{road:!!road,km,min,ts,f,disc,planDisc,rec,adj,bounds,total:Math.max(0,rec+adj),perr};
}
function fareLines(q,promo,extra=''){
  const f=q.f;let h=`<div class="kv"><span>${esc(t('f_base'))}</span><span>${money(f.base)}</span></div><div class="kv"><span>${esc(t('f_dist'))} (${esc(t('km',{n:(+q.km).toFixed(1)}))})</span><span>${money(f.dist)}</span></div>`;
  if(f.minTop)h+=`<div class="kv"><span>${esc(t('f_min'))}</span><span>${money(f.minTop)}</span></div>`;
  if(f.surgeAmt)h+=`<div class="kv"><span>${esc(t('f_surge'))} ×${f.surgeX}</span><span>${money(f.surgeAmt)}</span></div>`;
  if(f.luggage)h+=`<div class="kv"><span>${esc(t('f_lug'))}</span><span>${money(f.luggage)}</span></div>`;
  if(f.stopsFee)h+=`<div class="kv"><span>${esc(t('f_stops'))}</span><span>${money(f.stopsFee)}</span></div>`;
  if(f.fee)h+=`<div class="kv"><span>${esc(t('f_fee'))}</span><span>${money(f.fee)}</span></div>`;
  if(f.extra)h+=f.extra;
  if(f.due)h+=`<div class="kv"><span>${esc(t('f_due'))}</span><span>${money(f.due)}</span></div>`;
  if(q.planDisc)h+=`<div class="kv disc"><span>${esc(t('f_plan',{p:q.planName||planName((planState(U())||{}).planId)||''}))}</span><span>−${money(q.planDisc)}</span></div>`;
  if(q.disc)h+=`<div class="kv disc"><span>${esc(t('f_disc',{c:promo}))}</span><span>−${money(q.disc)}</span></div>`;
  if(q.adj)h+=`<div class="kv ${q.adj>0?'up':'disc'}"><span>${esc(t(q.adj>0?'f_adj_up':'f_adj_dn'))}</span><span>${q.adj>0?'+':'−'}${money(Math.abs(q.adj))}</span></div>`;
  return h+extra+`<div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(q.total)}</span></div>`;
}
function fareAdjBox(q,etaBase,act='adj'){
  const a=q.adj,b=q.bounds,step=10;
  const fx=a>0?['ok','fx_fast',etaBase?t('fx_fast_h',{n:Math.max(1,etaBase-(a>=q.rec*.15?2:1))}):t('fx_fair_h')]:a<0?['warn','fx_slow',t('fx_slow_h')]:['gray','fx_fair',t('fx_fair_h')];
  const pct=p=>clamp(Math.round(q.rec*p/100/10)*10,b.min,b.max);
  const chips=[[-10,pct(-10)],[0,0],[10,pct(10)],[20,pct(20)]];
  return `<div class="fareadj mt16" id="fareadj"><div class="row between"><div><div class="b">${esc(t('offer_h'))}</div><div class="tiny muted">${esc(t('offer_rec',{a:money(q.rec)}))}</div></div><span class="badge ${fx[0]}">${esc(t(fx[1]))}</span></div>
   <div class="row mt12" style="justify-content:center;gap:14px"><button class="fbtn" data-a="${act}" data-v="-${step}" ${a<=b.min?'disabled':''} aria-label="−${step}">${ic('minus')}</button><div class="fv" id="fareval">${money(q.total)}</div><button class="fbtn" data-a="${act}" data-v="${step}" ${a>=b.max?'disabled':''} aria-label="+${step}">${ic('plus')}</button></div>
   <div class="chips mt12" style="justify-content:center">${chips.map(([p,v])=>`<button class="chip ${a===v?'on':''}" data-a="${act}Set" data-v="${v}">${p===0?esc(t('adj_rec')):(p>0?'+':'')+p+'%'}</button>`).join('')}</div>
   <div class="tiny muted center mt8">${esc(fx[2])}</div></div>`;
}
function schedQuick(set){
  const d0=new Date();const tm=new Date(d0);tm.setDate(tm.getDate()+1);
  const at=(d,h)=>{const x=new Date(d);x.setHours(h,0,0,0);return x.getTime()};
  const r15=v=>Math.ceil(v/300000)*300000;
  return [['q_30',r15(Date.now()+30*60000)],['q_60',r15(Date.now()+60*60000)],['q_tm8',at(tm,8)],['q_tm18',at(tm,18)]].map(([k,v])=>`<button class="chip ${set===v?'on':''}" data-a="schedQ" data-v="${v}">${esc(t(k))}</button>`).join('');
}
const REMINDS=[5,10,15,30,60];
function remindChips(cur,act){return REMINDS.map(m=>`<button class="chip ${cur===m?'on':''}" data-a="${act}" data-v="${m}">${esc(t('remind_n',{n:m}))}</button>`).join('')}
SC.book=()=>{
  const d=S.draft,u=U();if(!d||!d.from||!d.to)return SC.plan();
  const units=lugUnits(d.luggage);
  if(!d.vehicle||!VEH[d.vehicle]||(units>0&&VEH[d.vehicle].cap<units))d.vehicle=defaultVeh(d);
  const q=quote(d),ts=q.ts,best=defaultVeh(d),route=routePath(d.from,d.stops,d.to,'x');
  d.adj=q.adj;
  const vehs=VKEYS.map(k=>{
    const fits=VEH[k].cap>=units,vq=quote({...d,vehicle:k,adj:0}),eta=realEta(d.from,k,d.kind==='women');
    const on=d.vehicle===k;
    return `<button class="veh ${on?'on':''} ${fits?'':'dis'}" data-a="pickVeh" data-k="${k}" aria-pressed="${on}"><div class="vi">${vehPic(k,d.kind==='women')}</div><div class="grow"><div class="row gap6 wrapr" style="gap:6px"><b>${esc(d.kind==='women'&&k==='bike'?t('scooty'):vn(k))}</b><span class="tiny muted row" style="gap:3px">${ic('user','xs')}${VEH[k].seats}</span>${units>0&&fits&&k===best?`<span class="badge">${esc(t('best_lug'))}</span>`:''}${k==='bike'&&!units?`<span class="badge ok">${esc(t('fastest'))}</span>`:''}</div>
      <div class="small muted ${fits?'ell':''}">${fits?esc(eta?t('eta_min',{n:eta}):t('eta_none'))+' · '+esc(d.kind==='women'&&k==='bike'?t('scooty_s'):LANG==='ur'?VEH[k].sub[1]:VEH[k].sub[0]):`<span style="color:var(--bad)">${esc(t('no_fit'))}</span>`}</div></div><div class="vp">${money(on?q.total:vq.rec)}${on&&q.adj?`<small><s>${money(vq.rec)}</s></small>`:vq.planDisc||vq.disc?`<small><s>${money(vq.f.total)}</s></small>`:''}</div></button>`}).join('');
  const later=d.when==='later';
  const p=payInfo(u,d.pay);
  const noFit=units>0&&!VKEYS.some(k=>VEH[k].cap>=units);
  const canBook=!!d.vehicle&&!noFit&&!d.from.needPick;
  const pmarks=[...nearVeh(d.from,d.vehicle||'go'),...planMarks(d)];
  const etaSel=d.vehicle?realEta(d.from,d.vehicle,d.kind==='women'):null;
  return{html:`<div class="scr split"><div class="mapcol" style="position:relative;flex:none;height:210px">${mapBox({pts:route,route,marks:pmarks,aspect:2.1,cw:420,pad:.32,minW:6,flow:true},'','height:100%','book')}<div style="position:absolute;top:12px;inset-inline-start:12px;z-index:3"><button class="iconbtn" data-a="back" aria-label="${esc(t('back'))}" style="box-shadow:var(--sh2)">${ic('back','flip')}</button></div>
    <span class="mapchip" style="bottom:12px;inset-inline-start:12px">${ic('route','xs')}${esc(t('km',{n:q.km.toFixed(1)}))} · ${esc(durTxt(q.min))}${q.road?'':(LANG==='ur'?' · تخمینہ':' · Estimated')}</span></div>
   <div class="panecol" style="flex:1;min-height:0;display:flex;flex-direction:column"><div class="scroll" style="padding-top:14px">
    <div class="card flat"><div class="row between start"><div class="rt sm grow"><div class="rw"><span class="dt"></span><div class="b small ell grow">${esc(pn(d.from))}</div></div>${(d.stops||[]).map((s,i)=>`<div class="rw"><span class="sn">${i+1}</span><div class="small ell grow">${esc(pn(s))} <span class="tiny muted">· ${esc(t(s.type==='pickup'?'stop_pick':'stop_drop'))}</span></div></div>`).join('')}<div class="rw"><span class="sq"></span><div class="b small ell grow">${esc(pn(d.to))}</div></div></div><button class="link" data-a="bookEdit">${ic('edit','xs')}${esc(t('edit'))}</button></div></div>
    ${d.kind==='women'?womenBanner():''}
    ${q.f.surgeX>1?`<div class="banner warn mt12">${ic('bolt','sm')}<div>${esc(t('surge_note',{x:q.f.surgeX}))}</div></div>`:''}
    ${noFit?`<div class="banner err mt12">${ic('alert','sm')}<div>${esc(t('too_much'))}</div></div>`:''}
    <div class="sec" style="margin-top:18px"><h2>${esc(t('book_h'))}</h2></div><div>${vehs}</div>
    ${canBook?fareAdjBox(q,etaSel):''}
    <div class="seg mt16" role="group"><button data-a="when" data-w="now" class="${!later?'on':''}">${ic('bolt','sm')} ${esc(t('now'))}</button><button data-a="when" data-w="later" class="${later?'on':''}">${ic('calendar','sm')} ${esc(t('later'))}</button></div>
    ${later?`<div class="chips mt12">${schedQuick(d.ts)}</div><div class="fld mt12"><label for="sched">${esc(t('sched_at'))}</label><div class="inp" id="sched-w">${ic('clock','sm')}<input id="sched" type="datetime-local" value="${localISO(d.ts||Date.now()+3600000)}" min="${localISO(Date.now()+20*60000)}" max="${localISO(Date.now()+7*864e5)}" data-c="sched" style="direction:ltr;text-align:start"></div><div class="ferr" id="sched-e" hidden></div></div>
      <div class="fld mt12"><label>${ic('bell','xs')} ${esc(t('remind_l'))}</label><div class="chips">${remindChips(d.remind||15,'bookRemind')}</div></div>`:''}
    <div class="group mt16"><button class="lrow" data-a="bookPay"><span class="ic">${ic(p.icon)}</span><div class="grow"><div class="tiny muted">${esc(t('pay_with'))}</div><div class="b ell">${esc(p.name)}</div></div>${ic('chev','chev sm flip')}</button>
      <button class="lrow" data-a="bookPromo"><span class="ic ok">${ic('tag')}</span><div class="grow"><div class="tiny muted">${esc(t('promo_l'))}</div><div class="b ell">${d.promo&&!q.perr?`<span class="ltr">${esc(d.promo)}</span> · −${money(q.disc)}`:esc(t('add_promo'))}</div></div>${ic('chev','chev sm flip')}</button></div>
    <div class="fld mt16"><label for="note">${esc(t('note_l'))}</label><div class="inp" style="min-height:50px">${ic('msg','sm')}<input id="note" maxlength="120" value="${esc(d.note||'')}" placeholder="${esc(t('note_ph'))}" data-i="note"></div></div>
    <div class="sec"><h2>${esc(t('fare_l'))}</h2></div><div class="card flat">${compactFare(q.total,q.km)}</div>
   </div>
   <div class="foot"><div class="row between"><span class="muted small">${esc(d.vehicle?t('est_sel',{v:vn(d.vehicle)}):t('total'))}</span><span class="row" style="gap:8px">${q.total!==q.f.total?`<s class="muted small">${money(q.f.total)}</s>`:''}<b style="font-size:21px" class="num">${money(q.total)}</b></span></div>
   <button class="btn ${canBook?'':'off'}" data-a="bookGo" id="bookbtn">${esc(d.vehicle?t(later?'sched_btn':'book_veh',{v:vn(d.vehicle)}):t('no_fit'))}</button></div></div></div>`};
};
I.note=el=>{S.draft.note=el.value};
I.sched=el=>{const v=new Date(el.value).getTime();if(!isNaN(v)){S.draft.ts=v;setErr('sched','');render()}};
A.schedQ=d=>{S.draft.ts=+d.v;render()};
A.bookRemind=d=>{S.draft.remind=+d.v;render()};
A.bookEdit=()=>back();
A.pickVeh=d=>{S.draft.vehicle=d.k;render()};
A.adj=d=>{const dr=S.draft,q=quote(dr);const n=q.adj+(+d.v);if(n<q.bounds.min){toast(t('adj_min'),{icon:'info',ms:1800});return}if(n>q.bounds.max){toast(t('adj_max'),{icon:'info',ms:1800});return}dr.adj=n;render();const e=$('#fareval');if(e)e.classList.add('flash')};
A.adjSet=d=>{S.draft.adj=+d.v;render();const e=$('#fareval');if(e)e.classList.add('flash')};
A.when=d=>{S.draft.when=d.w;if(d.w==='later'&&!S.draft.ts)S.draft.ts=Math.ceil((Date.now()+3600000)/900000)*900000;render()};
A.bookPay=()=>{const q=quote(S.draft);openPaySheet(()=>S.draft.pay,id=>{S.draft.pay=id;render()},q.total)};
A.bookPromo=()=>{const q=quote(S.draft);openPromoSheet(()=>S.draft.promo,c=>{S.draft.promo=c;render()},S.draft.kind,q.f.sub-q.planDisc)};
/* minutes until the nearest free, online driver of this type (fresh GPS only); null when there is none */
L({eta_none:['No driver nearby right now','ابھی قریب کوئی ڈرائیور نہیں']});
function realEta(p,k,women){if(!p||p.x==null||!DB||!DB.users)return null;const now=Date.now(),want=vtOf(k);let best=null;
  for(const u of Object.values(DB.users)){const d=u&&u.driver,l=u&&u.liveLoc;
    if(!d||d.status!=='approved'||!d.online||d.active||u.suspended||!l||now-(l.ts||u.lastSeen||0)>120000)continue;
    if(women&&u.gender!=='female')continue;const v=d.vehicle||{},cat=v.cat||({bike:'bike',rickshaw:'rickshaw',van:'xl'}[v.type]||'go');
    if(cat!==k&&!(VEH[cat]==null&&vtOf(cat)===want))continue;const g=l.x!=null?l:ll2xy(l.lat,l.lng),km=dist(p,g)*1.25;if(best==null||km<best)best=km}
  return best==null?null:Math.max(1,Math.round(km2min(best)))}
function km2min(km){return 2+km*2.4}
