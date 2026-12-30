'use strict';
/* ================= STRINGS: ACTIVITY / WALLET ================= */
L({
act_h:['Activity','سرگرمی'],tab_up:['Upcoming','آنے والی'],tab_past:['Past','گزشتہ'],no_up:['No upcoming rides','کوئی آنے والی رائیڈ نہیں'],no_up_s:['Book a ride now or schedule one for later.','ابھی رائیڈ بُک کریں یا بعد کے لیے شیڈول کریں۔'],no_past:['No trips yet','ابھی تک کوئی ٹرپ نہیں'],no_past_s:['Your completed and cancelled trips will appear here.','آپ کے مکمل اور منسوخ شدہ ٹرپس یہاں نظر آئیں گے۔'],book_ride:['Book a ride','رائیڈ بُک کریں'],
detail_h:['Trip details','ٹرپ کی تفصیل'],code_l:['Booking code','بکنگ کوڈ'],driver_l:['Driver','ڈرائیور'],vehicle_l:['Vehicle','گاڑی'],fare_l:['Fare details','کرائے کی تفصیل'],rating_l:['Your rating','آپ کی ریٹنگ'],tip_given:['Tip: {a}','ٹِپ: {a}'],
seats_booked:['{n} seat(s) booked','{n} سیٹ بُک'],others_n:['{n} other riders on this route','اس روٹ پر {n} دیگر مسافر'],hours_l:['Duration','دورانیہ'],start_l:['Starts','آغاز'],
track_ride:['Track ride','رائیڈ ٹریک کریں'],ride_now:['Ride now instead','اس کے بجائے ابھی رائیڈ لیں'],cancel_booking:['Cancel booking','بکنگ منسوخ کریں'],rebook:['Book again','دوبارہ بُک کریں'],rate_ride:['Rate this trip','اس ٹرپ کو ریٹ کریں'],report_issue:['Report an issue','مسئلہ رپورٹ کریں'],share_receipt:['Share receipt','رسید شیئر کریں'],
cancel_up_h:['Cancel this booking?','یہ بکنگ منسوخ کریں؟'],cancel_up_m:['Prepaid amounts are refunded to your wallet.','پہلے سے ادا شدہ رقم آپ کے والیٹ میں واپس کر دی جائے گی۔'],
cxl_reason:['Cancelled','منسوخ'],cxl_fee:['Cancellation fee {a}','منسوخی فیس {a}'],refunded:['Refunded to wallet','والیٹ میں واپس'],recurring_l:['Repeats every weekday','ہر ہفتے کے دن دہرایا جاتا ہے'],
rp_h:['Report an issue','مسئلہ رپورٹ کریں'],rp1:['Driver behaviour','ڈرائیور کا رویہ'],rp2:['Vehicle condition','گاڑی کی حالت'],rp3:['Route or fare problem','روٹ یا کرائے کا مسئلہ'],rp4:['Safety concern','حفاظتی تشویش'],rp5:['Lost item','گمشدہ چیز'],rp6:['Other','دیگر'],
rp_msg:['Describe what happened','بتائیں کیا ہوا'],rp_ph:['Add details so our team can help','تفصیل لکھیں تاکہ ہماری ٹیم مدد کر سکے'],err_rp:['Write at least 10 characters','کم از کم 10 حروف لکھیں'],err_rp_cat:['Choose a category','قسم منتخب کریں'],rp_ok:['Report received. We will review it soon.','رپورٹ موصول ہو گئی۔ ہم جلد جائزہ لیں گے۔'],
n_rp_t:['Report received','رپورٹ موصول'],n_rp_b:['Reference {r}. Our safety team will review it.','حوالہ {r}۔ ہماری سیفٹی ٹیم جائزہ لے گی۔'],
receipt_txt:['Smart Safe Ride receipt\nCode: {c}\n{t}\nTotal: {a}\nPaid with: {p}','سمارٹ سیف رائیڈ رسید\nکوڈ: {c}\n{t}\nکل: {a}\nادائیگی: {p}'],
// wallet
wal_h:['Wallet','والیٹ'],bal_l:['Wallet balance','والیٹ بیلنس'],topup:['Top up','ٹاپ اپ'],pm_h:['Payment methods','ادائیگی کے طریقے'],add_pm:['Add card or account','کارڈ یا اکاؤنٹ شامل کریں'],default_l:['Default','ڈیفالٹ'],set_default:['Set as default','ڈیفالٹ بنائیں'],
tx_h:['Transactions','لین دین'],no_tx:['No transactions yet','ابھی کوئی لین دین نہیں'],no_tx_s:['Top ups and payments will show up here.','ٹاپ اپ اور ادائیگیاں یہاں نظر آئیں گی۔'],tx_topup:['Wallet top up','والیٹ ٹاپ اپ'],
promos_h:['Promo codes','پرومو کوڈز'],add_code:['Add a code','کوڈ شامل کریں'],code_ph:['Enter promo code','پرومو کوڈ لکھیں'],code_added:['Promo code added','پرومو کوڈ شامل ہو گیا'],code_dup:['This code is already in your wallet','یہ کوڈ پہلے سے آپ کے والیٹ میں ہے'],
ref_h:['Invite friends','دوستوں کو مدعو کریں'],ref_s:['Share your code. Friends get Rs 100 when they sign up with it.','اپنا کوڈ شیئر کریں۔ دوست اس سے سائن اپ کریں تو انہیں 100 روپے ملیں گے۔'],ref_share:['Join me on Smart Safe Ride! Use my referral code {c} at sign up.','سمارٹ سیف رائیڈ پر میرے ساتھ شامل ہوں! سائن اپ پر میرا ریفرل کوڈ {c} استعمال کریں۔'],
tu_h:['Top up wallet','والیٹ ٹاپ اپ'],tu_amt:['Amount','رقم'],tu_custom:['Custom amount','اپنی مرضی کی رقم'],tu_from:['Pay from','ادائیگی کا ذریعہ'],err_amt:['Enter an amount between Rs 100 and Rs 50,000','100 سے 50,000 روپے کے درمیان رقم لکھیں'],no_pm:['Add a card or mobile account first','پہلے کارڈ یا موبائل اکاؤنٹ شامل کریں'],tu_ok:['{a} added to your wallet','{a} آپ کے والیٹ میں شامل ہو گئے'],n_tu_t:['Wallet topped up','والیٹ ٹاپ اپ ہو گیا'],n_tu_b:['{a} was added. New balance {b}.','{a} شامل ہوئے۔ نیا بیلنس {b}۔'],tu_btn:['Add {a}','{a} شامل کریں'],tu_limits:['Min {a} · max {b} per top-up · current balance {c}','کم از کم {a} · زیادہ سے زیادہ {b} · موجودہ بیلنس {c}'],
ap_h:['Add payment method','ادائیگی کا طریقہ شامل کریں'],ap_card:['Card','کارڈ'],ap_mob:['Mobile account','موبائل اکاؤنٹ'],holder:['Name on card','کارڈ پر نام'],card_no:['Card number','کارڈ نمبر'],expiry:['Expiry (MM/YY)','میعاد (MM/YY)'],cvv:['CVV','سی وی وی'],
err_card:['Enter a valid card number','درست کارڈ نمبر لکھیں'],err_exp:['Enter a valid future expiry date','آئندہ کی درست میعاد لکھیں'],err_cvv:['Enter the 3 or 4 digit CVV','3 یا 4 ہندسوں کا سی وی وی لکھیں'],ap_demo:['Demo: try 4242 4242 4242 4242. Card details are never stored, only the last 4 digits.','ڈیمو: 4242 4242 4242 4242 آزمائیں۔ کارڈ کی تفصیل محفوظ نہیں ہوتی، صرف آخری 4 ہندسے۔'],
provider:['Provider','فراہم کنندہ'],acct_no:['Account number','اکاؤنٹ نمبر'],pm_added:['Payment method added','ادائیگی کا طریقہ شامل ہو گیا'],pm_removed:['Payment method removed','ادائیگی کا طریقہ ہٹا دیا گیا'],remove_pm_q:['Remove this payment method?','یہ ادائیگی کا طریقہ ہٹائیں؟'],
});
/* ================= ACTIVITY (MY BOOKINGS) ================= */
L({mb_h:['My Bookings','میری بکنگز'],mb_search:['Search place, code or driver','مقام، کوڈ یا ڈرائیور تلاش کریں'],mb_all:['All','سب'],mb_types:['All types','تمام اقسام'],
mb_sec_progress:['In progress','جاری'],mb_sec_up:['Upcoming & confirmed','آنے والی اور تصدیق شدہ'],mb_sec_past:['Past','گزشتہ'],
mb_total:['Bookings','بکنگز'],mb_upc:['Upcoming','آنے والی'],mb_spent:['Spent this month','اس ماہ خرچ'],
mb_none_t:['No bookings here','یہاں کوئی بکنگ نہیں'],mb_none_s:['Try another filter, or book a new ride.','دوسرا فلٹر آزمائیں یا نئی رائیڈ بُک کریں۔'],
drv_pending:['Driver will be confirmed shortly','ڈرائیور جلد کنفرم ہو گا'],details:['Details','تفصیل'],
tl_booked:['Booked','بُک'],tl_conf:['Confirmed','کنفرم'],tl_prog:['In progress','جاری'],tl_done:['Completed','مکمل'],tl_cxl:['Cancelled','منسوخ'],
when_l:['Date & time','تاریخ اور وقت'],booked_on:['Booked {w}','بکنگ {w}'],remind_h:['Reminder','یاد دہانی'],remind_set:['You will be alerted {n} min before pickup','پک اپ سے {n} منٹ پہلے آپ کو الرٹ کیا جائے گا'],preview_alert:['Preview alert','الرٹ دیکھیں'],remind_saved:['Reminder updated','یاد دہانی اپڈیٹ'],
starts_in:['Starts {c}','شروع {c}'],shared_with_n:['Shared with {n} contact(s)','{n} رابطوں کے ساتھ شیئر'],purpose_l:['Purpose','مقصد'],pax_l:['Passengers','مسافر'],trip_type:['Trip type','سفر کی قسم'],
start_now:['Start now','ابھی شروع کریں'],seat_price:['{n} × {a}','{n} × {a}'],monthly_price:['Monthly price per seat','فی سیٹ ماہانہ قیمت'],days_l:['Days','دن']});
const MB_ST=['all','upcoming','confirmed','progress','completed','cancelled'];
const MB_K=['all','normal','shared','women','luxury','van','intercity','community','monthly'];
function bkWhen(tr){const ts=tr.status==='completed'&&tr.doneAt?tr.doneAt:tr.ts;return{d:dayLabel(ts),t:fmtTime(ts)}}
function bkCard(tr){
  const k=KIND[tr.kind],st=bState(tr),w=bkWhen(tr),live=st==='progress'&&!tr.selfDrive&&tr.kind!=='intercity';
  let acts='';
  if(live)acts+=`<button class="btn xs" data-a="openTrip" data-id="${tr.id}">${ic('nav','xs')}${esc(t('track'))}</button>`;
  if((st==='upcoming'||st==='confirmed')&&AUTO_KINDS.includes(tr.kind))acts+=`<button class="btn xs sec2" data-a="dispatchNow" data-id="${tr.id}">${ic('bolt','xs')}${esc(t('start_now'))}</button>`;
  if(st!=='cancelled')acts+=`<button class="btn xs line" data-a="shareTrip" data-id="${tr.id}">${ic('share','xs')}${esc(t('share'))}</button>`;
  if((st==='upcoming'||st==='confirmed')&&!(tr.kind==='intercity'&&tr.status==='ongoing'))acts+=`<button class="btn xs bad" data-a="cancelUp" data-id="${tr.id}">${esc(t('cancel'))}</button>`;
  if(st==='completed'&&!tr.rating)acts+=`<button class="btn xs sec2" data-a="rate" data-id="${tr.id}">${ic('star','xs')}${esc(t('rate_ride'))}</button>`;
  if(st==='completed'||st==='cancelled')acts+=`<button class="btn xs line" data-a="rebook" data-id="${tr.id}">${ic('refresh','xs')}${esc(t('rebook'))}</button>`;
  const drv=tr.drv?`<span class="avatar xs">${esc(initials(dn(tr.drv)))}</span><div class="grow"><div class="small b ell">${esc(dn(tr.drv))}</div><div class="tiny muted ell">${esc(tr.drv.car)} · <span class="ltr">${esc(tr.drv.plate)}</span></div></div>`
    :tr.selfDrive?`<span class="ic sm plain">${ic('card','sm')}</span><div class="grow small muted">${esc(t('mode_self'))}</div>`:`<span class="ic sm plain">${ic('user','sm')}</span><div class="grow small muted">${esc(t('drv_pending'))}</div>`;
  return `<div class="bk st-${st}"><button class="bkm" data-a="${live?'openTrip':'openDetail'}" data-id="${tr.id}">
    <div class="bkh"><span class="ic sm ${k.gold?'gold':''}">${ic(k.icon,'sm')}</span><div class="grow"><div class="b small ell">${esc(t(k.l))}${vehLabel(tr)?' · '+esc(vehLabel(tr)):''}</div><div class="tiny muted ltr" style="text-align:start">${esc(tr.code)}</div></div>${stBadge(tr)}</div>
    <div class="bkw"><b>${esc(w.d)}</b><span class="muted">${esc(w.t)}</span>${(st==='upcoming'||st==='confirmed')&&tr.ts>Date.now()?`<span class="badge gray">${ic('clock','xs')}<span class="cdown" data-cd="${tr.ts}">${esc(cdText(tr.ts))}</span></span>`:''}</div>
    <div class="rt sm mt8">${routeRows(tr)}</div></button>
    <div class="bkd">${drv}<b style="white-space:nowrap">${money(tr.total)}</b></div>
    ${acts?`<div class="bka">${acts}</div>`:''}</div>`;
}
function bkSearchKey(tr){return [tr.code,tr.cityFrom,tr.cityTo,tr.from&&tr.from.en,tr.from&&tr.from.ur,tr.to&&tr.to.en,tr.to&&tr.to.ur,tr.drv&&tr.drv.en,tr.drv&&tr.drv.car,tr.item&&tr.item.en,...(tr.stops||[]).map(s=>s.en)].filter(Boolean).join(' ').toLowerCase()}
SC.activity=()=>{
  const u=U();if(!S.act)S.act={st:'all',k:'all',q:'',loading:true};const a=S.act;
  const cnt={};MB_ST.forEach(s=>cnt[s]=0);u.trips.forEach(x=>{cnt.all++;cnt[bState(x)]++});
  let list=u.trips.filter(x=>(a.st==='all'||bState(x)===a.st)&&(a.k==='all'||x.kind===a.k||(a.k==='luxury'&&isRental(x))));
  if(a.q)list=list.filter(x=>bkSearchKey(x).includes(a.q.toLowerCase()));
  const prog=list.filter(x=>bState(x)==='progress'),upc=list.filter(x=>['upcoming','confirmed'].includes(bState(x))).sort((x,y)=>x.ts-y.ts),past=list.filter(x=>['completed','cancelled'].includes(bState(x))).sort((x,y)=>(y.doneAt||y.cancelledAt||y.ts)-(x.doneAt||x.cancelledAt||x.ts));
  const m0=new Date();m0.setDate(1);m0.setHours(0,0,0,0);
  const spent=u.trips.filter(x=>x.status==='completed'&&(x.doneAt||x.ts)>=m0.getTime()).reduce((s,x)=>s+(x.total||0),0);
  const kinds=MB_K.filter(k=>k==='all'||u.trips.some(x=>k==='luxury'?isRental(x):x.kind===k));
  let body;
  if(a.loading)body=`<div class="bklist">${skel(4,170)}</div>`;
  else if(!list.length)body=emptyState('ticket',t('mb_none_t'),t('mb_none_s'),`<button class="btn sm" data-a="cat" data-c="normal">${esc(t('book_ride'))}</button>`);
  else{
    const sec=(h,arr)=>arr.length?`<div class="sec" style="margin-top:16px"><h2>${esc(h)} <span class="muted small">(${arr.length})</span></h2></div><div class="bklist">${arr.map(bkCard).join('')}</div>`:'';
    body=sec(t('mb_sec_progress'),prog)+sec(t('mb_sec_up'),upc)+sec(t('mb_sec_past'),past);
  }
  return{tab:'activity',html:`<div class="scr">${head(t('mb_h'),{noBack:true,right:`<button class="iconbtn" data-a="cat" data-c="normal" aria-label="${esc(t('book_ride'))}">${ic('plus')}</button>`})}
   <div class="scroll">
    <div class="grid3"><div class="stat"><b>${cnt.all}</b><span class="tiny muted">${esc(t('mb_total'))}</span></div><div class="stat"><b>${cnt.upcoming+cnt.confirmed}</b><span class="tiny muted">${esc(t('mb_upc'))}</span></div><div class="stat"><b class="num" style="font-size:16px">${money(spent)}</b><span class="tiny muted">${esc(t('mb_spent'))}</span></div></div>
    <div class="row mt12" style="gap:8px"><div class="inp grow" style="min-height:46px">${ic('search','sm')}<input id="mbq" type="search" value="${esc(a.q)}" placeholder="${esc(t('mb_search'))}" data-i="mbq" autocomplete="off" aria-label="${esc(t('mb_search'))}"></div><button class="iconbtn" data-a="actFilter" aria-label="${esc(t('mb_filter'))}" style="width:46px;height:46px;${a.k!=='all'?'background:var(--tint);color:var(--brand-text);border-color:var(--brand)':''}">${ic('sliders')}${a.k!=='all'?'<span class="dot">1</span>':''}</button></div>
    <div class="hs" role="tablist" style="margin-top:16px;margin-bottom:22px;padding-bottom:4px">${MB_ST.map(s=>`<button class="chip ${a.st===s?'on':''}" role="tab" aria-selected="${a.st===s}" data-a="actSt" data-s="${s}">${esc(s==='all'?t('mb_all'):t(BST[s].l))}<span class="cnt">${cnt[s]}</span></button>`).join('')}</div>
    ${a.k!=='all'?`<div class="row" style="gap:6px;margin-top:2px"><span class="tiny muted">${esc(t('mb_type_l'))}</span><button class="chip on" data-a="actK" data-k="all" style="padding:5px 10px;font-size:12.5px">${a.k==='luxury'?ic('crown','xs')+esc(t('cat_lux')):ic(KIND[a.k].icon,'xs')+esc(t(KIND[a.k].l))}${ic('x','xs')}</button></div>`:''}
    <div id="mblist">${body}</div></div></div>`,
   mount:()=>{if(S.act.loading){clearTimeout(S.timers.act);S.timers.act=setTimeout(()=>{S.act.loading=false;if(cur().n==='activity')render()},320)}}};
};
A.actSt=d=>{S.act.st=d.s;render()};A.actK=d=>{S.act.k=d.k;render()};
A.actFilter=()=>{const u=U(),a=S.act;const kinds=MB_K.filter(k=>k==='all'||u.trips.some(x=>k==='luxury'?isRental(x):x.kind===k));
  showSheet(()=>({title:t('mb_filter'),body:`<div class="group">${kinds.map(k=>{const n=k==='all'?u.trips.length:u.trips.filter(x=>k==='luxury'?isRental(x):x.kind===k).length;return `<button class="lrow" data-a="actKPick" data-k="${k}"><span class="ic sm ${k==='all'?'plain':''}">${ic(k==='all'?'ticket':k==='luxury'?'crown':KIND[k].icon,'sm')}</span><div class="grow b small">${esc(k==='all'?t('mb_types'):k==='luxury'?t('cat_lux'):t(KIND[k].l))}</div><span class="badge gray">${n}</span><span class="radio ${S.act.k===k?'on':''}"></span></button>`}).join('')}</div>`}))};
A.actKPick=d=>{S.act.k=d.k;closeSheet();render()};
L({mb_filter:['Filter by type','قسم کے لحاظ سے فلٹر'],mb_type_l:['Type:','قسم:']});
I.mbq=el=>{S.act.q=el.value;const c=cur();const r=SC.activity(c.p||{});const tmp=document.createElement('div');tmp.innerHTML=r.html;const nb=$('#mblist',tmp),ob=$('#mblist');if(nb&&ob)ob.innerHTML=nb.innerHTML};
/* ================= DETAIL ================= */
function receiptText(tr){return shareMsg(tr)}
function compactFare(total,km){return `${km?`<div class="kv"><span>${esc(t('distance'))}</span><span>${esc(t('km',{n:(+km).toFixed(1)}))}</span></div>`:''}<div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(total)}</span></div>`}
function detailFareHTML(tr){
  return compactFare(tr.total,tr.km);
  if(['normal','luggage','women'].includes(tr.kind))return fareLines({f:tr.fare,km:tr.km,disc:tr.disc,planDisc:tr.planDisc,adj:tr.adj,total:tr.total},tr.promo);
  if(tr.kind==='van')return vanFareHTML(tr.vq||{base:tr.fare.base,dist:tr.fare.dist,ac:0,wait:0,round:0,fee:0,rec:tr.total-(tr.adj||0)},tr.adj||0,tr.total,tr.km);
  if(tr.kind==='shared'||tr.kind==='community'||tr.kind==='pool')return `<div class="kv"><span>${esc(t('seat_price',{n:tr.seats,a:money(tr.fare.seat)}))}</span><span>${money(tr.fare.seat*tr.seats)}</span></div><div class="kv"><span>${esc(t('f_fee'))}</span><span>${money(tr.fare.fee)}</span></div>${tr.disc?`<div class="kv disc"><span>${esc(t('f_disc',{c:tr.promo}))}</span><span>−${money(tr.disc)}</span></div>`:''}<div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(tr.total)}</span></div>`;
  if(tr.kind==='monthly')return `<div class="kv"><span>${esc(t('monthly_price'))}</span><span>${money(tr.total)}</span></div><div class="kv"><span>${esc(t('days_l'))}</span><span>${esc((tr.days||[]).map(dd=>t('d_'+dd)).join(', '))}</span></div><div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(tr.total)}</span></div>`;
  if(tr.kind==='intercity')return `<div class="kv"><span>${esc(t('ic_'+tr.veh))} × ${tr.seats}</span><span>${money(tr.total)}</span></div><div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(tr.total)}</span></div>`;
  return `<div class="kv"><span>${esc(tr.hrs===24?t('full_day'):t('hrs_n',{n:tr.hrs}))}</span><span>${money(tr.fare.base)}</span></div>${tr.fare.ex?`<div class="kv"><span>${esc(t('extras'))}</span><span>${money(tr.fare.ex)}</span></div>`:''}${tr.fare.deposit?`<div class="kv"><span>${esc(t('deposit_l'))}</span><span>${money(tr.fare.deposit)}</span></div>`:''}${tr.disc?`<div class="kv disc"><span>${esc(t('f_disc',{c:tr.promo}))}</span><span>−${money(tr.disc)}</span></div>`:''}<div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(tr.total)}</span></div>`;
}
function bkTimeline(tr){
  const st=bState(tr);
  if(st==='cancelled')return `<div class="tl"><div class="ts done"><i>${ic('check','xs')}</i><span>${esc(t('tl_booked'))}</span></div>${tr.confirmedAt||tr.drv?`<div class="ts done"><i>${ic('check','xs')}</i><span>${esc(t('tl_conf'))}</span></div>`:''}<div class="ts bad"><i>${ic('x','xs')}</i><span>${esc(t('tl_cxl'))}</span></div></div>`;
  const steps=['upcoming','confirmed','progress','completed'],i=steps.indexOf(st),lab=['tl_booked','tl_conf','tl_prog','tl_done'];
  return `<div class="tl">${steps.map((s,k)=>`<div class="ts ${k<i||st==='completed'?'done':k===i?'cur':''}"><i>${k<i||st==='completed'?ic('check','xs'):''}</i><span>${esc(t(lab[k]))}</span></div>`).join('')}</div>`;
}
SC.detail=(p)=>{
  const u=U(),tr=u.trips.find(x=>x.id===p.id);if(!tr)return SC.activity();
  const rental=isRental(tr),icTrip=tr.kind==='intercity',selfRent=rental&&tr.selfDrive,k=KIND[tr.kind],pi=payInfo(u,tr.pay),st=tr.status,bs=bState(tr);
  const route=!rental&&!icTrip&&tr.pathB&&tr.pathB.length>1?tr.pathB:null;
  const map=icTrip?`<div class="card flat" style="height:170px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;background:linear-gradient(135deg,var(--tint),var(--tint2))"><div class="row" style="gap:14px;align-items:center"><b style="font-size:18px">${esc(tr.cityFrom)}</b><span style="color:var(--brand-text)">${ic('nav')}</span><b style="font-size:18px">${esc(tr.cityTo)}</b></div><div class="small muted">${esc(t('ic_dist',{n:NUM(tr.icDist)}))} · ${esc(t('ic_dur',{h:tr.icHrs}))}</div></div>`
    :`<div style="height:190px;border-radius:22px;overflow:hidden;border:1px solid var(--line);position:relative">${mapBox({pts:route||[tr.from],route,marks:rental?[{kind:'from',x:tr.from.x,y:tr.from.y}]:planMarks(tr),aspect:2.3,cw:420,pad:.35,minW:6,flow:bs!=='completed'&&bs!=='cancelled'},'','height:100%','detail')}</div>`;
  let acts='';
  if(ACTIVE.includes(st)&&!icTrip&&!selfRent)acts+=`<button class="btn" data-a="openTrip" data-id="${tr.id}">${ic('nav','sm')}${esc(t('track'))}</button>`;
  if(st==='confirmed'&&!icTrip&&!selfRent&&!AUTO_KINDS.includes(tr.kind)&&!tr.seatId&&!tr.rentId&&!tr.creqId)acts+=tr.ts-Date.now()>30*60000&&!rental?`<button class="btn off" disabled>${ic('clock','sm')}${esc(t('trk_soon'))}</button>`:`<button class="btn" data-a="trackTrip" data-id="${tr.id}">${ic('nav','sm')}${esc(t('track_ride'))}</button>`;
  if(st==='confirmed'&&selfRent)acts+=`<button class="btn" data-a="rentStart" data-id="${tr.id}">${ic('bolt','sm')}${esc(t('rent_start'))}</button>`;
  if((st==='scheduled'||st==='confirmed')&&AUTO_KINDS.includes(tr.kind))acts+=`<button class="btn" data-a="dispatchNow" data-id="${tr.id}">${ic('bolt','sm')}${esc(t('ride_now'))}</button>`;
  if(st==='completed'&&!tr.rating)acts+=`<button class="btn" data-a="rate" data-id="${tr.id}">${ic('star','sm')}${esc(t('rate_ride'))}</button>`;
  if(st!=='cancelled')acts+=`<button class="btn sec2" data-a="shareTrip" data-id="${tr.id}">${ic('share','sm')}${esc(t('share_trip'))}</button>`;
  if((st==='scheduled'||st==='confirmed'))acts+=`<button class="btn bad" data-a="cancelUp" data-id="${tr.id}">${esc(t('cancel_booking'))}</button>`;
  if(st==='completed'||st==='cancelled')acts+=`<button class="btn sec2" data-a="rebook" data-id="${tr.id}">${ic('refresh','sm')}${esc(t('rebook'))}</button>`;
  const icProgress=icTrip&&st==='ongoing'?`<div class="card flat mt12"><div class="row between"><b class="small">${esc(t('ic_on_way',{c:tr.cityTo}))}</b><span class="small muted" id="icrem">${esc(t('ic_remaining',{t:icDurTxt(tr)}))}</span></div><div class="prog mt8" id="icprog"><i style="width:${((tr.icPhase||0)/tr.icRealDur*100)}%"></i></div></div>`
    :selfRent&&st==='ongoing'?`<div class="card flat mt12"><div class="row between"><b class="small">${esc(t('rent_progress'))}</b><span class="small muted" id="rentrem">${esc(t('rent_remaining',{t:rentDurTxt(tr)}))}</span></div><div class="prog mt8" id="rentprog"><i style="width:${((tr.rentPhase||0)/tr.rentRealDur*100)}%"></i></div></div>`:'';
  const w=bkWhen(tr);
  const chips=[];
  if(tr.rentReq&&tr.status==='scheduled')chips.push(`<span class="badge warn">${ic('clock','xs')}${esc(t('rent_wait'))}</span>`);if(tr.rentLive&&tr.status==='confirmed')chips.push(`<span class="badge ok">${esc(t('rent_live'))}</span>`);if(tr.onboard&&tr.status==='confirmed')chips.push(`<span class="badge ok">${esc(t('rt_onboard'))}</span>`);
  if(tr.kind==='shared'||tr.kind==='community'||tr.kind==='pool')chips.push(`<span class="badge">${esc(t('seats_booked',{n:tr.seats}))}</span>`);
  if(tr.kind==='shared')chips.push(`<span class="badge gray">${esc(t('others_n',{n:tr.others||1}))}</span>`);
  if(tr.kind==='van'){chips.push(`<span class="badge gray">${ic('users','xs')}${esc(t('seats_n',{n:tr.seats}))}</span>`);if(tr.purpose)chips.push(`<span class="badge gray">${esc(t('vp_'+tr.purpose))}</span>`);if(tr.round)chips.push(`<span class="badge gray">${ic('repeat','xs')}${esc(t('van_round'))}</span>`);if(tr.ac)chips.push(`<span class="badge gray">${esc(t('van_ac'))}</span>`)}
  if(tr.kind==='intercity')chips.push(`<span class="badge gray">${esc(t('ic_'+tr.veh))}</span><span class="badge gray">${esc(t('seats_n',{n:tr.seats}))}</span>`);
  if(tr.recurring)chips.push(`<span class="badge gray">${ic('repeat','xs')}${esc(t('recurring_l'))}</span>`);
  if(lugCount(tr.luggage))chips.push(`<span class="badge gray">${ic('luggage','xs')}${esc(lugSummary(tr.luggage))}</span>`);
  if(rental&&tr.extras&&tr.extras.length)tr.extras.forEach(e=>chips.push(`<span class="badge gray">${esc(t(e))}</span>`));
  const remind=(bs==='upcoming'||bs==='confirmed')?`<div class="sec"><h2>${ic('bell','sm')} ${esc(t('remind_h'))}</h2><button class="link" data-a="testAlert" data-id="${tr.id}">${esc(t('preview_alert'))}</button></div><div class="card flat"><div class="chips">${remindChips(tr.remind||15,'detRemind')}</div><div class="tiny muted mt8">${esc(t('remind_set',{n:tr.remind||15}))}</div></div>`:'';
  return{html:`<div class="scr">${head(t('detail_h'),{right:st!=='cancelled'?`<button class="iconbtn" data-a="shareTrip" data-id="${tr.id}" aria-label="${esc(t('share_trip'))}">${ic('share')}</button>`:''})}<div class="scroll">
   ${map}${icProgress}
   <div class="card mt12"><div class="row between">${stBadge(tr)}<span class="small muted">${esc(t('code_l'))} <b class="ltr">${esc(tr.code)}</b></span></div>
    <div class="mt12">${bkTimeline(tr)}</div>
    ${(bs==='upcoming'||bs==='confirmed')&&tr.ts>Date.now()?`<div class="banner info mt12">${ic('clock','sm')}<div>${esc(t('starts_in',{c:''}))}<b class="cdown" data-cd="${tr.ts}">${esc(cdText(tr.ts))}</b></div></div>`:''}</div>
   <div class="card mt12"><div class="row start"><span class="ic ${k.gold?'gold':''}">${ic(k.icon)}</span><div class="grow"><div class="b">${esc(t(k.l))}${vehLabel(tr)?' · '+esc(vehLabel(tr)):''}</div><div class="small muted">${esc(t('when_l'))}: <b style="color:var(--ink)">${esc(w.d)} · ${esc(w.t)}</b></div><div class="tiny muted">${esc(t('booked_on',{w:whenLabel(tr.created||tr.ts)}))}</div></div>${rental?`<div style="width:86px;height:46px;flex:none">${vehPic(tr.item.k==='bike'?'bike':'comfort')}</div>`:''}</div>
    <div class="div"></div><div class="rt">${routeRows(tr)}</div>
    ${!rental&&!icTrip&&tr.km?`<div class="small muted mt8">${esc(t('trip_sum',{km:t('km',{n:(tr.km||0).toFixed(1)}),t:durTxt(tr.min)}))}</div>`:''}
    ${chips.length?`<div class="chips mt8">${chips.join('')}</div>`:''}${tr.note?`<div class="small muted mt8 wrap">“${esc(tr.note)}”</div>`:''}
    ${(tr.sharedWith||[]).length?`<div class="tiny mt8" style="color:var(--ok)">${ic('check','xs')} ${esc(t('shared_with_n',{n:tr.sharedWith.length}))}${tr.liveShare?' · '+esc(t('sh_live')):''}</div>`:''}</div>
   ${tr.license?`<div class="card flat mt12"><div class="row"><span class="ic plain">${ic('card','sm')}</span><div class="grow small"><div class="muted tiny">${esc(t('license_no'))}</div><div class="b ltr" style="text-align:start">${esc(tr.license.num)}</div></div></div></div>`:''}
   ${seatPinCard(tr)}${tr.seatId&&st==='confirmed'&&!tr.onboard?`<div class="banner info mt12">${ic('clock','sm')}<div>${esc(t('seat_info',{t:fmtTime(tr.ts)}))}</div></div>`:''}
   ${tr.drv?`<div class="card mt12"><div class="tiny muted b" style="margin-bottom:10px">${esc(t(rental?'drv_l':'driver_l'))} · ${esc(t('vehicle_l'))}</div>${driverCard(tr,bs==='confirmed'||bs==='progress')}</div>`:(bs==='upcoming'?`<div class="card flat mt12"><div class="row"><span class="ic plain">${ic('user')}</span><div class="grow small muted">${esc(t('drv_pending'))}</div><span class="spin" style="width:18px;height:18px;border:2.5px solid var(--line2);border-top-color:var(--brand);border-radius:50%;animation:spin .8s linear infinite"></span></div></div>`:'')}
   ${remind}
   <div class="sec"><h2>${esc(t('fare_l'))}</h2><span class="badge">${ic(pi.icon,'xs')} ${esc(pi.name)}</span></div><div class="card flat">${detailFareHTML(tr)}${st==='cancelled'&&tr.fee?`<div class="kv" style="color:var(--bad)"><span>${esc(t('cxl_fee',{a:money(tr.fee)}))}</span><span></span></div>`:''}${tr.refunded?`<div class="banner ok mt8">${ic('check','sm')}<div>${esc(t('refunded'))}</div></div>`:''}</div>
   ${tr.rating?`<div class="sec"><h2>${esc(t('rating_l'))}</h2></div><div class="card flat"><span class="stars" style="gap:3px">${Array.from({length:5},(_,i)=>`<span style="opacity:${i<tr.rating.stars?1:.25}">${starSVG}</span>`).join('')}</span>${tr.rating.tags.length?`<div class="chips mt8">${tr.rating.tags.map(g=>`<span class="badge gray">${esc(t(g))}</span>`).join('')}</div>`:''}${tr.rating.cmt?`<p class="small mt8 wrap">${esc(tr.rating.cmt)}</p>`:''}${tr.tip?`<div class="small muted mt8">${esc(t('tip_given',{a:money(tr.tip)}))}</div>`:''}</div>`:''}
   <div class="col mt16" style="gap:10px">${acts}<button class="btn ghost" data-a="reportIssue" data-id="${tr.id}">${ic('alert','sm')}${esc(t('report_issue'))}</button></div>
  </div></div>`};
};
A.detRemind=d=>{const tr=U().trips.find(x=>x.id===cur().p.id);if(!tr)return;tr.remind=+d.v;tr.alerted=false;tr.snoozeUntil=0;save();render();toast(t('remind_saved'),{icon:'bell'})};
A.shareReceipt=d=>openShare(d.id);
A.cancelUp=d=>{const tr=U().trips.find(x=>x.id===d.id);if(!tr)return;confirmDlg({icon:'alert',danger:1,title:t('cancel_up_h'),msg:tr.prepaid&&tr.pay!=='cash'?t('cancel_up_m'):'',ok:t('cancel_booking'),cancel:t('keep_ride'),onOk:()=>{cancelTrip(tr,1);render();toast(t('cancelled_toast'),{icon:'check'})}})};
A.rebook=d=>{
  const tr=U().trips.find(x=>x.id===d.id);if(!tr)return;
  if(['normal','luggage','women'].includes(tr.kind)){startDraft(tr.kind,{from:myLoc(),to:tr.to,stops:(tr.stops||[]).map(s=>({...s})),luggage:{...tr.luggage}});if(samePlace(S.draft.from,tr.to))S.draft.from=tr.from;render()}
  else if(tr.kind==='shared'||tr.kind==='pool'){S.sh=null;initSh();S.sh.from=tr.from;S.sh.to=tr.to;if(tr.kind==='pool'){S.sh.veh=tr.veh;S.sh.seats=tr.seats||1;S.sh.wpref=!!tr.wpref}go('shared')}
  else if(tr.kind==='van'){S.vanD=null;go('van');Object.assign(S.vanD,{from:tr.from,to:tr.to,seats:tr.seats||6,purpose:tr.purpose||'',round:!!tr.round,ac:tr.ac!==false});render()}
  else if(tr.kind==='intercity'){S.ic=null;go('intercity')}
  else if(tr.kind==='community'){go('net',{id:tr.netId,tab:'rides'})}
  else if(tr.kind==='monthly'){go('monthly')}
  else{S.lf=null;A.luxOpen({id:tr.item.id})}
};
A.reportIssue=d=>{S.rp={trip:d&&d.id||null,cat:0,msg:''};showSheet(reportSheet)};
function reportSheet(){
  const r=S.rp;
  return{title:t('rp_h'),body:`<div class="col" style="gap:8px">${[1,2,3,4,5,6].map(i=>`<button class="chip ${r.cat===i?'on':''}" style="border-radius:14px;padding:11px 14px;justify-content:flex-start;white-space:normal;text-align:start" data-a="rpCat" data-i="${i}">${esc(t('rp'+i))}</button>`).join('')}</div><div class="ferr mt8" id="rpc-e" hidden>${esc(t('err_rp_cat'))}</div>
  <div class="fld mt12"><label for="rpmsg">${esc(t('rp_msg'))}</label><div class="inp" id="rpmsg-w" style="align-items:flex-start"><textarea id="rpmsg" rows="4" maxlength="500" placeholder="${esc(t('rp_ph'))}" data-i="rpmsg">${esc(r.msg)}</textarea></div><div class="ferr" id="rpmsg-e" hidden></div></div>`,foot:`<button class="btn" data-a="rpSend">${esc(t('submit'))}</button>`};
}
A.rpCat=d=>{S.rp.cat=+d.i;const m=$('#rpmsg');if(m)S.rp.msg=m.value;renderSheet()};
I.rpmsg=el=>{S.rp.msg=el.value};
A.rpSend=()=>{
  const r=S.rp,u=U();let ok=true;$('#rpc-e').hidden=true;setErr('rpmsg','');
  if(!r.cat){$('#rpc-e').hidden=false;ok=false}
  if(r.msg.trim().length<10){setErr('rpmsg',t('err_rp'));ok=false}
  if(!ok)return;
  const ref='RP'+(10000+Math.floor(Math.random()*89999));
  u.tickets.unshift({id:uid(),ref,ts:Date.now(),trip:r.trip,cat:r.cat,msg:r.msg.trim(),kind:'report'});save();closeSheet();
  notify('safety','n_rp_t','n_rp_b',{r:ref},{n:'help'},true);toast(t('rp_ok'),{icon:'check'});
};
/* ================= WALLET ================= */
SC.wallet=()=>{
  const u=U(),txs=u.txs.slice(0,30);
  const pms=[];
  const codes=u.promos.filter(c=>PROMOS[c]);
  const txH=txs.length?`<div class="group">${txs.map(x=>`<div class="lrow" ${x.tk==='tx_topup'&&x.vars&&x.vars.ref?`data-a="txView" data-id="${esc(x.id)}" role="button" style="cursor:pointer"`:''}><span class="ic ${x.kind==='in'?'ok':x.kind==='out'?'bad':'plain'}">${ic(x.kind==='in'?'plus':x.kind==='out'?'minus':'card','sm')}</span><div class="grow"><div class="b small ell">${esc(t(x.tk,x.vars))}</div><div class="tiny muted">${esc(whenLabel(x.ts))}${x.tk==='tx_topup'&&x.vars&&x.vars.m?' · '+esc(x.vars.m)+(x.vars.st==='verified'?' · '+esc(t('tv_ok_short')):''):''}</div></div><b class="small" style="color:${x.kind==='in'?'var(--ok)':'var(--ink)'};white-space:nowrap">${x.kind==='in'?'+':x.kind==='out'?'−':''}${money(x.amount)}</b></div>`).join('')}</div>`:emptyState('receipt',t('no_tx'),t('no_tx_s'));
  return{tab:'wallet',html:`<div class="scr">${head(t('wal_h'),{noBack:true})}<div class="scroll">
   <div style="background:linear-gradient(135deg,var(--brand),#6A12A8);color:#fff;border-radius:24px;padding:20px;box-shadow:0 12px 28px rgba(140,30,210,.3)"><div class="small" style="opacity:.85">${esc(t('bal_l'))}</div><div style="font-size:34px;font-weight:700;line-height:1.3;margin:2px 0 14px">${money(u.wallet)}</div><button class="btn" data-a="nav" data-to="topup" style="background:#fff;color:#5B12A8;min-height:46px;box-shadow:0 6px 18px rgba(0,0,0,.18)">${ic('plus','sm')}${esc(t('topup'))}</button></div>
   <div class="sec"><h2>${esc(t('pm_h'))}</h2><button class="link" data-a="nav" data-to="addpay">${esc(t('add'))}</button></div>
   <div class="group"><div class="lrow"><span class="ic">${ic('cash')}</span><div class="grow"><div class="b">${esc(t('pay_cash'))}</div></div>${u.defPay==='cash'?`<span class="badge">${esc(t('default_l'))}</span>`:`<button class="link" data-a="defPay" data-id="cash">${esc(t('set_default'))}</button>`}</div>
   ${pms.map(m=>`<div class="lrow"><span class="ic">${ic(m.icon)}</span><div class="grow"><div class="b ell">${esc(m.name)}</div><div class="tiny muted ell">${esc(m.sub)}</div></div>${u.defPay===m.id?`<span class="badge">${esc(t('default_l'))}</span>`:`<button class="link" data-a="defPay" data-id="${esc(m.id)}">${esc(t('set_default'))}</button>`}<button class="iconbtn" style="width:36px;height:36px;border-radius:11px;color:var(--bad)" data-a="rmPay" data-id="${esc(m.id)}" aria-label="${esc(t('remove'))}">${ic('trash','sm')}</button></div>`).join('')}</div>
   <div class="sec"><h2>${esc(t('promos_h'))}</h2></div>
   <form data-f="walletPromo" class="row" style="align-items:flex-start;gap:8px"><div class="grow">${fld('wcode','',{ph:t('code_ph'),icon:'tag',dir:'ltr',max:14}).replace('<label for="wcode"></label>','')}</div><button class="btn sm" type="submit" style="min-height:52px">${esc(t('add'))}</button></form>
   ${codes.length?`<div class="group mt12">${codes.map(c=>{const used=u.promoUsed.includes(c);return `<div class="lrow"><span class="ic ok">${ic('tag')}</span><div class="grow"><div class="b ltr">${esc(c)}</div><div class="small muted">${esc(LANG==='ur'?PROMOS[c].d[1]:PROMOS[c].d[0])}</div></div>${used?`<span class="badge gray">${esc(t('promo_used_b'))}</span>`:''}</div>`}).join('')}</div>`:''}
   <div class="sec"><h2>${esc(t('tx_h'))}</h2></div>${txH}
  </div></div>`};
};
L({promo_used_b:['Used','استعمال شدہ']});
A.defPay=d=>{const u=U();u.defPay=d.id;save();render()};
A.rmPay=d=>confirmDlg({icon:'trash',danger:1,title:t('remove_pm_q'),ok:t('remove'),onOk:()=>{
  const u=U(),[k,id]=d.id.split(':');if(k==='card')u.cards=u.cards.filter(c=>c.id!==id);else u.mobiles=u.mobiles.filter(m=>m.id!==id);
  if(u.defPay===d.id)u.defPay='cash';save();render();toast(t('pm_removed'),{icon:'check'})}});
F.walletPromo=()=>{
  const u=U(),c=val('wcode').toUpperCase().replace(/\s/g,'');setErr('wcode','');
  if(!c){setErr('wcode',t('required'));return}
  if(!PROMOS[c]){setErr('wcode',t('promo_bad'));return}
  if(u.promos.includes(c)){setErr('wcode',t('code_dup'));return}
  u.promos.push(c);save();render();toast(t('code_added'),{icon:'check'});
};
A.copyRef=async()=>{const ok=await copyText(U().ref);toast(ok?t('copied'):U().ref,{icon:'check'})};
A.shareRef=()=>shareText(t('app_name'),t('ref_share',{c:U().ref}));
/* ---------- top up ---------- */
SC.topup=()=>{
  const u=U();if(!S.tu)S.tu={custom:'1000',from:null};const s=S.tu;
  const pm=onlineAccts(u);if(!pm.some(m=>m.id===s.from))s.from=pm.length?pm[0].id:null;
  const amt=+s.custom||0,mn=+CFG().topMin||100,mx=+CFG().topMax||50000;
  const radio=on=>`<span style="width:24px;height:24px;border-radius:50%;border:2px solid ${on?'var(--brand)':'var(--line2)'};display:grid;place-items:center;flex:none">${on?'<span style="width:12px;height:12px;border-radius:50%;background:var(--brand)"></span>':''}</span>`;
  return{html:`<div class="scr">${head(t('tu_h'))}<div class="scroll">
   <div class="card flat row" style="gap:12px"><span class="ic">${ic('wallet')}</span><div class="grow"><div class="tiny muted">${esc(t('tu_now'))}</div><div class="b" style="font-size:18px">${money(u.wallet)}</div></div><div style="text-align:end"><div class="tiny muted">${esc(t('tuc_after'))}</div><div class="b" style="font-size:18px;color:var(--ok)" id="tuafter">${money(u.wallet+amt)}</div></div></div>
   <div class="fld mt16"><label>${esc(t('tu_amt'))}</label><div class="chips">${[500,1000,2000,5000].map(a=>`<button class="chip ${amt===a?'on':''}" data-a="tuAmt" data-v="${a}">${money(a)}</button>`).join('')}</div></div>
   <div class="mt12">${fld('tucust',t('tu_custom'),{val:s.custom,ph:'0',im:'numeric',dir:'ltr',max:6,icon:'cash'})}<div class="tiny muted mt4">${esc(t('tu_lim2',{a:money(mn),b:money(mx)}))}</div></div>
   <div class="sec"><h2>${esc(t('tu_from'))}</h2>${pm.length?`<button class="link" data-a="nav" data-to="addpay">${esc(t('add'))}</button>`:''}</div>
   ${pm.length?`<div class="group">${pm.map(m=>`<button class="lrow" data-a="tuFrom" data-id="${esc(m.id)}"><span class="ic">${ic(m.icon)}</span><div class="grow"><div class="b ell">${esc(m.name)}</div><div class="tiny muted ell">${esc(m.sub)}</div></div>${radio(s.from===m.id)}</button>`).join('')}</div>`
     :`<div class="card flat center" style="padding:20px"><span class="ic lg" style="margin:0 auto">${ic('card','lg')}</span><div class="b mt12">${esc(t('tu_none_h'))}</div><p class="small muted mt4" style="line-height:1.5">${esc(t('tu_none_s'))}</p>
       <div class="col mt12" style="gap:8px"><button class="btn" data-a="tuAddMob" data-p="jazzcash">${ic('mobile','sm')}${esc(t('tu_add_jc'))}</button><button class="btn sec2" data-a="tuAddMob" data-p="easypaisa">${ic('mobile','sm')}${esc(t('tu_add_ep'))}</button><button class="btn line" data-a="tuAddCard">${ic('card','sm')}${esc(t('tu_add_card'))}</button></div></div>`}
   <div class="row mt16 small muted" style="gap:8px;align-items:flex-start">${ic('shield','sm')}<span style="line-height:1.5">${esc(t('tu_how'))}</span></div></div>
   <div class="foot"><button class="btn ${pm.length?'':'off'}" data-a="tuGo" id="tubtn">${esc(pm.length?t('tu_btn',{a:money(amt||0)}):t('tu_need'))}</button></div></div>`};
};
I.tucust=el=>{const v=el.value.replace(/\D/g,'');el.value=v;S.tu.custom=v;setErr('tucust','');const b=$('#tubtn');if(b&&onlineAccts(U()).length)b.textContent=t('tu_btn',{a:money(+v||0)});const af=$('#tuafter');if(af)af.textContent=money(U().wallet+(+v||0));$$('.chip[data-a="tuAmt"]').forEach(c=>c.classList.toggle('on',+c.dataset.v===+v))};
document.addEventListener('input',e=>{if(e.target&&e.target.id==='tucust')I.tucust(e.target)});
A.tuAmt=d=>{S.tu.custom=String(d.v);const i=$('#tucust');if(i)I.tucust(Object.assign(i,{value:String(d.v)}));else render()};A.tuFrom=d=>{S.tu.from=d.id;render()};
A.tuAddMob=d=>{S.ap={tab:'mob',prov:d.p};go('addpay')};A.tuAddCard=()=>{S.ap={tab:'card',prov:'easypaisa'};go('addpay')};
L({tu_now:['Wallet balance','والیٹ بیلنس'],tu_lim2:['From {a} to {b} per top-up','ہر ٹاپ اپ {a} سے {b} تک'],tu_none_h:['Add a payment account first','پہلے ادائیگی کا اکاؤنٹ شامل کریں'],tu_none_s:['Top-up money comes from your own JazzCash, Easypaisa or bank card. Add one once — it stays saved for next time.','ٹاپ اپ کی رقم آپ کے اپنے جاز کیش، ایزی پیسہ یا بینک کارڈ سے آتی ہے۔ ایک بار شامل کریں — اگلی بار کے لیے محفوظ رہے گا۔'],
 tu_add_jc:['Add JazzCash account','جاز کیش اکاؤنٹ شامل کریں'],tu_add_ep:['Add Easypaisa account','ایزی پیسہ اکاؤنٹ شامل کریں'],tu_add_card:['Add debit / credit card','ڈیبٹ / کریڈٹ کارڈ شامل کریں'],tu_need:['Add an account to top up','ٹاپ اپ کے لیے اکاؤنٹ شامل کریں'],
 tu_how:['Every top-up is verified: you approve it with a code from JazzCash, Easypaisa or your bank, and you get a receipt with a transaction ID.','ہر ٹاپ اپ کی تصدیق ہوتی ہے: آپ جاز کیش، ایزی پیسہ یا اپنے بینک کے کوڈ سے منظوری دیتے ہیں، اور ٹرانزیکشن آئی ڈی کے ساتھ رسید ملتی ہے۔'],
 pm_need:['Cash is not accepted here. Add a JazzCash, Easypaisa or card account to continue.','یہاں نقد قبول نہیں۔ جاری رکھنے کے لیے جاز کیش، ایزی پیسہ یا کارڈ اکاؤنٹ شامل کریں۔'],pm_nocash:['Cash is not accepted here — choose your wallet or one of your accounts.','یہاں نقد قبول نہیں — اپنا والیٹ یا کوئی اکاؤنٹ منتخب کریں۔'],pm_add_one:['Add a payment account','ادائیگی کا اکاؤنٹ شامل کریں'],
 tuc_h:['Confirm top-up','ٹاپ اپ کی تصدیق'],tuc_from:['From','سے'],tuc_to:['To','میں'],tuc_wallet:['Smart Safe Ride wallet','سمارٹ سیف رائیڈ والیٹ'],tuc_after:['Balance after top-up','ٹاپ اپ کے بعد بیلنس'],
 tv_mob_h:['Approve in {p}','{p} میں منظوری دیں'],tv_mob_p:['We sent a payment request of {a} to {n}. Enter the 6-digit code {p} sent you by SMS.','ہم نے {n} پر {a} کی ادائیگی کی درخواست بھیجی ہے۔ {p} کی طرف سے SMS میں آیا 6 ہندسوں کا کوڈ لکھیں۔'],
 tv_card_h:['Bank verification','بینک تصدیق'],tv_card_p:['Your bank sent a one-time code to the phone linked to card •••• {n}. Enter it to approve {a}.','آپ کے بینک نے کارڈ •••• {n} سے منسلک فون پر ایک بار کا کوڈ بھیجا ہے۔ {a} کی منظوری کے لیے لکھیں۔'],
 tv_code:['6-digit code','6 ہندسوں کا کوڈ'],tv_demo:['Demo — your code is {c}. No real money is moved.','ڈیمو — آپ کا کوڈ {c} ہے۔ کوئی حقیقی رقم منتقل نہیں ہوتی۔'],tv_send:['Send payment request','ادائیگی کی درخواست بھیجیں'],tv_verify:['Verify & add {a}','تصدیق کریں اور {a} شامل کریں'],tv_resend:['Send a new code','نیا کوڈ بھیجیں'],
 tv_bad:['Wrong code — {n} tries left','غلط کوڈ — {n} کوششیں باقی'],tv_fail:['Top-up cancelled after 3 wrong codes. No money was taken.','3 غلط کوڈز کے بعد ٹاپ اپ منسوخ۔ کوئی رقم نہیں کٹی۔'],tv_err:['Enter the 6-digit code','6 ہندسوں کا کوڈ لکھیں'],tv_checking:['Confirming with {p}…','{p} سے تصدیق ہو رہی ہے…'],
 tud_h:['Top-up verified','ٹاپ اپ کی تصدیق ہو گئی'],tud_ref:['App reference','ایپ حوالہ'],tud_pref:['{p} transaction ID','{p} ٹرانزیکشن آئی ڈی'],tud_new:['New balance','نیا بیلنس'],tud_when:['Time','وقت'],tud_status:['Status','صورتحال'],tv_ok_short:['Verified','تصدیق شدہ'],tud_acct:['Account','اکاؤنٹ'],tud_share:['Share receipt','رسید شیئر کریں'],done_l:['Done','ہو گیا'],tud_note:['Keep this receipt. If the money does not show in your wallet, send the transaction ID to support.','یہ رسید سنبھال کر رکھیں۔ اگر رقم والیٹ میں نظر نہ آئے تو ٹرانزیکشن آئی ڈی سپورٹ کو بھیجیں۔']});
const provOf=(u,id)=>{if(id.startsWith('card:')){const c=u.cards.find(x=>'card:'+x.id===id);return{k:'card',name:t('tp_card'),bank:(c&&c.brand)||'Card',acct:'•••• '+((c&&c.last4)||''),last4:(c&&c.last4)||'',code:'BK'}}const m=u.mobiles.find(x=>'mob:'+x.id===id);const ep=m&&m.type==='easypaisa';return{k:'mob',name:ep?t('pay_ep'):t('pay_jc'),acct:(m&&m.num)||'',code:ep?'EP':'JC'}};
const otpCode=()=>String(100000+Math.floor(Math.random()*900000));
A.tuGo=()=>{
  const s=S.tu,u=U(),amt=+s.custom||0,mn=+CFG().topMin||100,mx=+CFG().topMax||50000;setErr('tucust','');
  if(!onlineAccts(u).length){toast(t('pm_need'),{icon:'alert'});return}
  if(!(amt>=mn&&amt<=mx)){setErr('tucust',t('tu_lim2',{a:money(mn),b:money(mx)}));return}
  if(!s.from){toast(t('pm_need'),{icon:'alert'});return}
  S.tuc={amt,from:s.from,step:'confirm',tries:3,code:null};showSheet(tuSheet);
};
function tuSheet(){const u=U(),c=S.tuc;if(!c)return{title:'',body:''};const pv=provOf(u,c.from);
  if(c.step==='confirm')return{title:t('tuc_h'),body:`<div class="center" style="padding:6px 0 4px"><div class="tiny muted b">${esc(t('tu_amt').toUpperCase())}</div><div style="font-size:32px;font-weight:800">${money(c.amt)}</div></div>
    <div class="card flat"><div class="kv"><span>${esc(t('tuc_from'))}</span><span class="b">${esc(pv.name)} · <span class="ltr">${esc(pv.acct)}</span></span></div><div class="kv"><span>${esc(t('tuc_to'))}</span><span>${esc(t('tuc_wallet'))}</span></div><div class="kv"><span>${esc(t('tuc_after'))}</span><b>${money(u.wallet+c.amt)}</b></div></div>
    <div class="row mt12 small muted" style="gap:8px;align-items:flex-start">${ic('shield','sm')}<span style="line-height:1.5">${esc(t('tu_how'))}</span></div>`,
    foot:`<button class="btn" data-a="tuSend" id="tusend">${ic('lock','sm')}${esc(t('tv_send'))}</button>`};
  if(c.step==='code')return{title:pv.k==='card'?t('tv_card_h'):t('tv_mob_h',{p:pv.name}),body:`<p class="small" style="line-height:1.55;margin-top:-4px">${esc(pv.k==='card'?t('tv_card_p',{n:pv.last4,a:money(c.amt)}):t('tv_mob_p',{a:money(c.amt),n:pv.acct,p:pv.name}))}</p>
    <div class="mt12">${fld('tvcode',t('tv_code'),{icon:'lock',im:'numeric',dir:'ltr',max:6,ph:'••••••'})}</div>
    <div class="banner info mt12">${ic('info','sm')}<div>${esc(t('tv_demo',{c:c.code}))}</div></div>
    <div class="center mt12"><button class="link small" data-a="tuResend">${esc(t('tv_resend'))}</button></div>`,
    foot:`<button class="btn" data-a="tuVerify" id="tuverify">${ic('check','sm')}${esc(t('tv_verify',{a:money(c.amt)}))}</button>`};
  return{title:'',body:`<div class="center" style="padding:30px 0"><span class="spin" style="width:34px;height:34px;display:inline-block"></span><div class="b mt16">${esc(t('tv_checking',{p:pv.k==='card'?pv.bank:pv.name}))}</div></div>`}}
A.tuSend=async()=>{const c=S.tuc;if(!c)return;busy($('#tusend'),true);await sleep(900);c.code=otpCode();c.step='code';showSheet(tuSheet);setTimeout(()=>{const i=$('#tvcode');if(i)i.focus()},60)};
A.tuResend=()=>{const c=S.tuc;if(!c)return;c.code=otpCode();c.tries=3;renderSheet();toast(t('tv_resend'),{icon:'check'})};
A.tuVerify=async()=>{const u=U(),c=S.tuc;if(!c)return;const v=(val('tvcode')||'').replace(/\D/g,'');setErr('tvcode','');
  if(v.length!==6){setErr('tvcode',t('tv_err'));return}
  if(v!==c.code){c.tries--;if(c.tries<=0){S.tuc=null;closeSheet();toast(t('tv_fail'),{icon:'alert',ms:5000});return}setErr('tvcode',t('tv_bad',{n:c.tries}));return}
  c.step='checking';showSheet(tuSheet);await sleep(1400);
  const pv=provOf(u,c.from),ref='TU'+Date.now().toString(36).toUpperCase().slice(-7),pref=pv.code+String(Date.now()).slice(-10);
  const tx={id:uid(),ts:Date.now(),kind:'in',amount:c.amt,tk:'tx_topup',vars:{m:pv.name,acct:pv.acct,ref,pref,st:'verified',from:c.from}};
  u.wallet+=c.amt;u.txs.unshift(tx);if(u.txs.length>100)u.txs.length=100;save();S.tu=null;S.tuc=null;
  notify('offer','n_tu_t','n_tu_b',{a:money(c.amt),b:money(u.wallet)},{n:'wallet'},true);
  S.txv={id:tx.id,fresh:1};showSheet(txReceipt)};
function txReceipt(){const u=U(),v=S.txv,x=v&&u.txs.find(z=>z.id===v.id);if(!x)return{title:'',body:''};const r=x.vars||{};
  return{title:v.fresh?'':t('tud_h'),body:`<div class="center" style="padding:6px 0"><span style="width:64px;height:64px;border-radius:50%;background:var(--ok);color:#fff;display:inline-grid;place-items:center">${ic('check','lg')}</span>${v.fresh?`<div class="h2 mt12">${esc(t('tud_h'))}</div>`:''}<div style="font-size:30px;font-weight:800;color:var(--ok)" class="mt4">+${money(x.amount)}</div></div>
   <div class="card flat mt12"><div class="kv"><span>${esc(t('tud_status'))}</span><span class="badge ok">${ic('check','xs')}${esc(t('tv_ok_short'))}</span></div><div class="kv"><span>${esc(t('tud_acct'))}</span><span>${esc(r.m||'')} · <span class="ltr">${esc(r.acct||'')}</span></span></div><div class="kv"><span>${esc(t('tud_pref',{p:r.m||''}))}</span><span class="ltr b">${esc(r.pref||'—')}</span></div><div class="kv"><span>${esc(t('tud_ref'))}</span><span class="ltr b">${esc(r.ref||'—')}</span></div><div class="kv"><span>${esc(t('tud_when'))}</span><span>${esc(whenLabel(x.ts))}</span></div>${v.fresh?`<div class="kv"><span>${esc(t('tud_new'))}</span><b>${money(u.wallet)}</b></div>`:''}</div>
   <p class="tiny muted mt12" style="line-height:1.5">${esc(t('tud_note'))}</p>`,
   foot:`<button class="btn line" data-a="txShare">${ic('share','sm')}${esc(t('tud_share'))}</button><button class="btn" data-a="tudDone">${esc(t('done_l'))}</button>`}}
A.txView=d=>{S.txv={id:d.id};showSheet(txReceipt)};
/* draws a receipt like a bank slip and shares it as a picture (download when the browser cannot share files) */
function receiptPNG(o){
  const W=720,P=48,rows=o.rows||[],H=330+rows.length*64+(o.note?110:40)+120;
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const F='Outfit,"Noto Sans Arabic",system-ui,sans-serif';
  const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
  g.fillStyle='#F4F1FA';g.fillRect(0,0,W,H);
  const hd=g.createLinearGradient(0,0,W,180);hd.addColorStop(0,'#9B30FF');hd.addColorStop(1,'#5B12A8');rr(24,24,W-48,H-48,32);g.fillStyle='#fff';g.fill();
  g.save();rr(24,24,W-48,190,32);g.clip();g.fillStyle=hd;g.fillRect(24,24,W-48,190);g.restore();
  g.fillStyle='#fff';g.font='700 30px '+F;g.textAlign='left';g.fillText(t('app_name'),P+16,82);g.font='500 22px '+F;g.globalAlpha=.85;g.fillText(o.title,P+16,116);g.globalAlpha=1;
  g.textAlign='right';g.font='800 46px '+F;g.fillText(o.amount,W-P-16,170);g.textAlign='left';
  const sy=250;g.fillStyle=o.ok===false?'#FDE8EC':'#E3F7EE';rr(P+16,sy-30,W-2*P-32,52,26);g.fill();g.fillStyle=o.ok===false?'#D92D45':'#0B8A5C';g.font='700 22px '+F;g.textAlign='center';g.fillText((o.ok===false?'':'✓  ')+o.status,W/2,sy+4);g.textAlign='left';
  let y=sy+70;rows.forEach(([k,v],i)=>{g.fillStyle='#6E6680';g.font='500 20px '+F;g.fillText(String(k),P+16,y);g.fillStyle='#17111F';g.font='700 21px '+F;g.textAlign='right';let tv=String(v==null?'—':v);while(g.measureText(tv).width>W-2*P-260&&tv.length>4)tv=tv.slice(0,-2);if(tv!==String(v==null?'—':v))tv+='…';g.fillText(tv,W-P-16,y);g.textAlign='left';
    if(i<rows.length-1){g.strokeStyle='#E6E0F0';g.setLineDash([6,6]);g.beginPath();g.moveTo(P+16,y+26);g.lineTo(W-P-16,y+26);g.stroke();g.setLineDash([])}y+=64});
  if(o.note){g.fillStyle='#6E6680';g.font='400 18px '+F;const words=o.note.split(' ');let line='',ly=y+16;for(const w of words){const tl=line?line+' '+w:w;if(g.measureText(tl).width>W-2*P-32){g.fillText(line,P+16,ly);line=w;ly+=26}else line=tl}if(line)g.fillText(line,P+16,ly);y=ly+20}
  g.fillStyle='#9B30FF';g.font='600 18px '+F;g.textAlign='center';g.fillText(o.foot||('smartsaferide.pk · '+whenLabel(Date.now())),W/2,H-58);
  return new Promise(res=>c.toBlob(res,'image/png'))}
async function shareImage(blob,name,text){if(!blob){toast(t('img_fail'),{icon:'alert'});return}
  const file=new File([blob],name,{type:'image/png'});
  const phone=window.matchMedia&&matchMedia('(pointer:coarse)').matches;
  try{if(phone&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:t('app_name'),text});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast(t('img_saved'),{icon:'check',ms:3500})}
L({img_saved:['Receipt image downloaded — you can send it on WhatsApp or email from your Downloads folder','رسید کی تصویر محفوظ ہو گئی — ڈاؤن لوڈز سے بھیجیں'],img_fail:['Could not make the image','تصویر نہیں بن سکی'],sh_img:['Receipt image','رسید کی تصویر'],rc_ride:['Ride receipt','رائیڈ کی رسید'],rc_trip:['Trip details','ٹرپ کی تفصیل'],rc_topup:['Wallet top-up receipt','والیٹ ٹاپ اپ رسید'],rc_code:['Booking code','بکنگ کوڈ'],rc_svc:['Service','سروس'],rc_from:['From','سے'],rc_to:['To','تک'],rc_when:['Date & time','تاریخ اور وقت'],rc_drv:['Driver','ڈرائیور'],rc_car:['Vehicle','گاڑی'],rc_pay:['Payment','ادائیگی'],rc_km:['Distance','فاصلہ'],rc_note:['This receipt was made by the Smart Safe Ride app. Check the booking code in the app if anything looks wrong.','یہ رسید سمارٹ سیف رائیڈ ایپ نے بنائی ہے۔ کوئی بات غلط لگے تو ایپ میں بکنگ کوڈ چیک کریں۔']});
A.txShare=async()=>{const u=U(),x=u.txs.find(z=>z.id===S.txv.id);if(!x)return;const r=x.vars||{};
  const blob=await receiptPNG({title:t('rc_topup'),amount:'+'+money(x.amount),status:t('tv_ok_short'),rows:[[t('tud_acct'),(r.m||'')+' '+(r.acct||'')],[t('tud_pref',{p:r.m||''}),r.pref],[t('tud_ref'),r.ref],[t('tud_when'),whenLabel(x.ts)],[t('tuc_to'),t('tuc_wallet')]],note:t('tud_note')});
  shareImage(blob,'top-up-'+(r.ref||x.id)+'.png',t('tud_h')+' · '+money(x.amount)+' · '+(r.pref||''))};
A.shareImg=async()=>{const u=U(),tr=u.trips.find(x=>x.id===S.shareId);if(!tr)return;const st=bState(tr),done=st==='completed';
  const rows=[[t('rc_code'),tr.code],[t('rc_svc'),t(KIND[tr.kind].l)+(vehLabel(tr)?' · '+vehLabel(tr):'')],[t('rc_from'),tr.kind==='intercity'?tr.cityFrom:pn(tr.from)],[t('rc_to'),tr.kind==='intercity'?tr.cityTo:pn(tr.to)],[t('rc_when'),whenLabel(tr.ts)]];
  if(tr.drv){rows.push([t('rc_drv'),dn(tr.drv)]);rows.push([t('rc_car'),(tr.drv.car||'')+' · '+(tr.drv.plate||'')])}
  if(tr.km)rows.push([t('rc_km'),t('km',{n:(+tr.km).toFixed(1)})]);rows.push([t('rc_pay'),payInfo(u,tr.pay||'cash').name]);
  const blob=await receiptPNG({title:t(done?'rc_ride':'rc_trip'),amount:money(tr.total),status:t(BST[st]?BST[st].l:'st_'+tr.status),ok:st!=='cancelled',rows,note:t('rc_note')});
  shareImage(blob,'ride-'+(tr.code||tr.id)+'.png',t('app_name')+' · '+tr.code)};
A.tudDone=()=>{const fresh=S.txv&&S.txv.fresh;S.txv=null;closeSheet();if(fresh&&cur().n==='topup')back();else render()};
/* ---------- add payment ---------- */
SC.addpay=()=>{
  const s=S.ap||(S.ap={tab:'card',prov:'easypaisa'});
  return{html:`<div class="scr">${head(t('ap_h'))}<div class="scroll"><div class="seg"><button data-a="apTab" data-t="card" class="${s.tab==='card'?'on':''}">${esc(t('ap_card'))}</button><button data-a="apTab" data-t="mob" class="${s.tab==='mob'?'on':''}">${esc(t('ap_mob'))}</button></div>
  ${s.tab==='card'?`<form data-f="addcard" novalidate class="col mt16" style="gap:14px"><div class="banner info">${ic('info','sm')}<div>${esc(t('ap_demo'))}</div></div>
   ${fld('cname',t('holder'),{icon:'user',ac:'cc-name',max:40})}${fld('cnum',t('card_no'),{icon:'card',ac:'cc-number',im:'numeric',dir:'ltr',max:23,ph:'0000 0000 0000 0000'})}
   <div class="row" style="align-items:flex-start;gap:10px"><div class="grow">${fld('cexp',t('expiry'),{ac:'cc-exp',im:'numeric',dir:'ltr',max:5,ph:'MM/YY'})}</div><div class="grow">${fld('ccvv',t('cvv'),{ac:'cc-csc',im:'numeric',dir:'ltr',max:4,ph:'123',type:'password'})}</div></div>
   <button class="btn" type="submit">${esc(t('save'))}</button></form>`
  :`<form data-f="addmob" novalidate class="col mt16" style="gap:14px"><div class="fld"><label>${esc(t('provider'))}</label><div class="seg"><button type="button" data-a="apProv" data-p="easypaisa" class="${s.prov==='easypaisa'?'on':''}">${esc(t('pay_ep'))}</button><button type="button" data-a="apProv" data-p="jazzcash" class="${s.prov==='jazzcash'?'on':''}">${esc(t('pay_jc'))}</button></div></div>
   ${fld('mnum',t('acct_no'),{icon:'mobile',im:'tel',dir:'ltr',max:16,ph:'03XX XXXXXXX'})}<button class="btn" type="submit">${esc(t('save'))}</button></form>`}</div></div>`};
};
A.apTab=d=>{S.ap.tab=d.t;render()};A.apProv=d=>{S.ap.prov=d.p;render()};
document.addEventListener('input',e=>{
  const i=e.target;if(!i||!i.id)return;
  if(i.id==='cnum'){const v=i.value.replace(/\D/g,'').slice(0,19);i.value=v.replace(/(.{4})/g,'$1 ').trim()}
  if(i.id==='cexp'){let v=i.value.replace(/\D/g,'').slice(0,4);if(v.length>2)v=v.slice(0,2)+'/'+v.slice(2);i.value=v}
  if(i.id==='ccvv')i.value=i.value.replace(/\D/g,'').slice(0,4);
});
F.addcard=async()=>{
  const u=U(),name=val('cname'),num=val('cnum').replace(/\s/g,''),exp=val('cexp'),cvv=val('ccvv');let ok=true;['cname','cnum','cexp','ccvv'].forEach(i=>setErr(i,''));
  if(!okName(name)){setErr('cname',t('err_name'));ok=false}
  if(!/^\d{13,19}$/.test(num)||!luhn(num)){setErr('cnum',t('err_card'));ok=false}
  const m=/^(\d{2})\/(\d{2})$/.exec(exp);let eok=false;if(m){const mm=+m[1],yy=2000+ +m[2];eok=mm>=1&&mm<=12&&(yy>new Date().getFullYear()||(yy===new Date().getFullYear()&&mm>=new Date().getMonth()+1))}
  if(!eok){setErr('cexp',t('err_exp'));ok=false}
  if(!/^\d{3,4}$/.test(cvv)){setErr('ccvv',t('err_cvv'));ok=false}
  if(!ok){focusFirstErr();return}
  const brand=num[0]==='4'?'Visa':/^(5[1-5]|2[2-7])/.test(num)?'Mastercard':'Card';
  const nc={id:uid(),brand,last4:num.slice(-4),exp,name};u.cards.push(nc);if(S.tu)S.tu.from='card:'+nc.id;save();S.ap=null;back();toast(t('pm_added'),{icon:'check'});
};
F.addmob=()=>{
  const u=U(),n=val('mnum');setErr('mnum','');
  if(!okPhone(n)){setErr('mnum',t('err_phone'));return}
  const nm={id:uid(),type:S.ap.prov,num:fmtPhone(n)};u.mobiles.push(nm);if(S.tu)S.tu.from='mob:'+nm.id;save();S.ap=null;back();toast(t('pm_added'),{icon:'check'});
};
/* ================= STRINGS: PROFILE / SETTINGS / SAFETY ================= */
L({
prof_h:['Profile','پروفائل'],edit_profile:['Edit profile','پروفائل ترمیم کریں'],my_places:['My places','میرے مقامات'],payments_l:['Payments & promos','ادائیگیاں اور پرومو'],safety_l:['Safety','حفاظت'],settings_l:['Settings','ترتیبات'],help_l:['Help & support','مدد اور معاونت'],logout_l:['Log out','لاگ آؤٹ'],logout_q:['Log out of your account?','اپنے اکاؤنٹ سے لاگ آؤٹ کریں؟'],delete_acc:['Delete account','اکاؤنٹ حذف کریں'],
member_since:['Member since {y}','{y} سے رکن'],
ep_h:['Edit profile','پروفائل ترمیم کریں'],photo_l:['Photo','تصویر'],change_photo:['Change photo','تصویر تبدیل کریں'],remove_photo:['Remove photo','تصویر ہٹائیں'],gender_l:['Gender','صنف'],g_female:['Female','خاتون'],g_male:['Male','مرد'],
change_mobile:['Change mobile number','موبائل نمبر تبدیل کریں'],profile_saved:['Profile updated','پروفائل اپڈیٹ ہو گیا'],
cm_h:['Change mobile number','موبائل نمبر تبدیل کریں'],cm_cur:['Current number','موجودہ نمبر'],cm_new:['New mobile number','نیا موبائل نمبر'],err_same_phone:['This is already your number','یہ پہلے سے آپ کا نمبر ہے'],
places_h:['My places','میرے مقامات'],fav_places:['Favourite places','پسندیدہ مقامات'],no_fav:['No favourite places yet','ابھی کوئی پسندیدہ مقام نہیں'],add_fav:['Add a place','مقام شامل کریں'],fav_name:['Name this place','اس مقام کا نام'],fav_name_ph:['e.g. Gym, Office, Mom\u2019s house','مثلاً جم، دفتر، امی کا گھر'],remove_place_q:['Remove this place?','یہ مقام ہٹائیں؟'],place_removed:['Place removed','مقام ہٹا دیا گیا'],place_added:['Place added','مقام شامل ہو گیا'],
notifs_h:['Notifications','اطلاعات'],no_notifs:['No notifications yet','ابھی کوئی اطلاع نہیں'],no_notifs_s:['Updates about your rides and account will show up here.','آپ کی رائیڈز اور اکاؤنٹ سے متعلق اطلاعات یہاں نظر آئیں گی۔'],mark_read:['Mark all read','سب پڑھا ہوا نشان زد کریں'],
set_h:['Settings','ترتیبات'],language_l:['Language','زبان'],theme_l:['Appearance','ظاہری شکل'],th_system:['System','سسٹم'],th_light:['Light','لائٹ'],th_dark:['Dark','ڈارک'],
notif_prefs:['Notification preferences','اطلاعات کی ترجیحات'],np_ride:['Ride updates','رائیڈ کی اطلاعات'],np_offer:['Offers & promotions','پیشکشیں اور پرومو'],np_safety:['Safety alerts','حفاظتی الرٹس'],np_share:['Auto-share trip with contacts','رابطوں کے ساتھ ٹرپ خودکار شیئر'],
about_l:['About Smart Safe Ride','سمارٹ سیف رائیڈ کے بارے میں'],version_l:['App version','ایپ ورژن'],terms_l:['Terms of Service','سروس کی شرائط'],privacy_l:['Privacy Policy','پرائیویسی پالیسی'],
danger_zone:['Account','اکاؤنٹ'],del_h:['Delete your account?','اپنا اکاؤنٹ حذف کریں؟'],del_p:['This permanently deletes your profile, trip history and saved places from this device. This cannot be undone.','یہ آپ کی پروفائل، ٹرپ ہسٹری اور محفوظ مقامات اس ڈیوائس سے مستقل طور پر حذف کر دے گا۔ اسے واپس نہیں لایا جا سکتا۔'],type_delete:['Type DELETE to confirm','تصدیق کے لیے DELETE لکھیں'],del_mismatch:['Type DELETE exactly to confirm','تصدیق کے لیے بالکل DELETE لکھیں'],acc_deleted:['Your account has been deleted','آپ کا اکاؤنٹ حذف ہو گیا'],
help_h:['Help & support','مدد اور معاونت'],faq_h:['Frequently asked questions','اکثر پوچھے گئے سوالات'],contact_us:['Contact support','معاونت سے رابطہ'],call_support:['Call support line','معاونت لائن پر کال کریں'],chat_support:['Chat with support','معاونت سے چیٹ کریں'],my_reports:['My reports','میری رپورٹس'],no_reports:['You have not reported anything yet','آپ نے ابھی تک کچھ رپورٹ نہیں کیا'],
faq_q1:['How does Shared Route work?','شیئرڈ روٹ کیسے کام کرتا ہے؟'],faq_a1:['We match your pickup and destination with a driver already on that route who has empty seats, so you book one seat instead of the whole car for a lower fare.','ہم آپ کے پک اپ اور منزل کو اس روٹ پر پہلے سے موجود ڈرائیور سے ملاتے ہیں جس کی سیٹیں خالی ہیں، تاکہ آپ کم کرائے میں پوری گاڑی کے بجائے ایک سیٹ بُک کریں۔'],
faq_q2:['Why is Women Route disabled?','ویمن روٹ غیر فعال کیوں ہے؟'],faq_a2:['Women Route is a dedicated safer commuting feature we are still building. It will be enabled here once it is ready, and you can ask to be notified at launch from the home screen.','ویمن روٹ ایک مخصوص محفوظ سفر کی خصوصیت ہے جس پر ہم ابھی کام کر رہے ہیں۔ تیار ہونے پر یہ یہاں فعال ہو جائے گی، اور آپ ہوم اسکرین سے لانچ پر اطلاع کی درخواست دے سکتے ہیں۔'],
faq_q3:['What is the Trip PIN for?','ٹرپ پن کس لیے ہے؟'],faq_a3:['The PIN confirms you are getting into the right vehicle. Share it with your driver only after you have checked the car, plate and photo match your app.','پن اس بات کی تصدیق کرتا ہے کہ آپ درست گاڑی میں سوار ہو رہے ہیں۔ گاڑی، نمبر پلیٹ اور تصویر ایپ سے ملانے کے بعد ہی یہ ڈرائیور کو بتائیں۔'],
faq_q4:['How do refunds work?','ریفنڈ کیسے کام کرتا ہے؟'],faq_a4:['If you cancel a prepaid luxury or shared booking before it starts, the amount is refunded to your wallet immediately.','اگر آپ شروع ہونے سے پہلے پہلے سے ادا شدہ لگژری یا شیئرڈ بکنگ منسوخ کریں تو رقم فوراً آپ کے والیٹ میں واپس کر دی جاتی ہے۔'],
faq_q5:['How is luggage capacity decided?','سامان کی گنجائش کیسے طے ہوتی ہے؟'],faq_a5:['Each bag size counts as space units — small 1, medium 2, large 3. We only show vehicles whose luggage capacity covers your total.','ہر بیگ کا سائز جگہ کی اکائیوں میں شمار ہوتا ہے — چھوٹا 1، درمیانہ 2، بڑا 3۔ ہم صرف وہ گاڑیاں دکھاتے ہیں جن کی گنجائش آپ کے کل کے برابر یا زیادہ ہو۔'],
faq_q6:['Is cancelling free?','کیا منسوخی مفت ہے؟'],faq_a6:['Cancelling before a driver arrives is free. Once the driver has arrived at pickup, a small cancellation fee may apply.','ڈرائیور کے پہنچنے سے پہلے منسوخی مفت ہے۔ ڈرائیور کے پک اپ پر پہنچنے کے بعد تھوڑی سی منسوخی فیس لگ سکتی ہے۔'],
support_h:['Calling support…','معاونت کو کال ہو رہی ہے…'],support_line:['Smart Safe Ride Support','سمارٹ سیف رائیڈ سپورٹ'],cs_h:['Support chat','سپورٹ چیٹ'],cs_r1:['Thanks for reaching out! A support agent will review your message shortly.','رابطے کا شکریہ! سپورٹ ایجنٹ جلد آپ کے پیغام کا جائزہ لے گا۔'],
report_n:['Report #{r}','رپورٹ #{r}'],
// safety
safety_h:['Safety','حفاظت'],sos_h:['Emergency SOS','ایمرجنسی ایس او ایس'],sos_p:['This alerts your emergency contacts with your live location and trip details.','یہ آپ کے ایمرجنسی رابطوں کو آپ کی لائیو لوکیشن اور ٹرپ کی تفصیل کے ساتھ الرٹ کرتا ہے۔'],sos_confirm:['Send SOS alert','ایس او ایس الرٹ بھیجیں'],sos_hold:['Hold to confirm SOS','ایس او ایس کی تصدیق کے لیے دبائے رکھیں'],sos_sent:['SOS sent to {n} contact(s)','ایس او ایس {n} رابطوں کو بھیج دیا گیا'],sos_none:['Add an emergency contact first','پہلے ایمرجنسی رابطہ شامل کریں'],sos_police:['Call 15 (Police)','15 پر کال کریں (پولیس)'],
n_sos_t:['SOS alert sent','ایس او ایس الرٹ بھیج دیا گیا'],n_sos_b:['Your emergency contacts were notified with your location.','آپ کے ایمرجنسی رابطوں کو آپ کے مقام کے ساتھ مطلع کر دیا گیا۔'],
ec_h:['Emergency contacts','ایمرجنسی رابطے'],ec_p:['Add up to 5 people to alert during SOS.','ایس او ایس کے دوران الرٹ کرنے کے لیے 5 تک لوگ شامل کریں۔'],no_ec:['No emergency contacts yet','ابھی کوئی ایمرجنسی رابطہ نہیں'],add_contact:['Add contact','رابطہ شامل کریں'],contact_name:['Name','نام'],contact_phone:['Mobile number','موبائل نمبر'],max_ec:['You can add up to 5 contacts','آپ زیادہ سے زیادہ 5 رابطے شامل کر سکتے ہیں'],remove_contact_q:['Remove this contact?','یہ رابطہ ہٹائیں؟'],contact_added:['Contact added','رابطہ شامل ہو گیا'],contact_removed:['Contact removed','رابطہ ہٹا دیا گیا'],err_dup_contact:['This number is already added','یہ نمبر پہلے سے شامل ہے'],
safety_tools:['Safety tools','حفاظتی ٹولز'],st_trip:['Trip PIN & verification','ٹرپ پن اور تصدیق'],st_trip_s:['Every ride has a PIN so you know it is the right driver.','ہر رائیڈ کا ایک پن ہوتا ہے تاکہ آپ کو معلوم ہو یہ درست ڈرائیور ہے۔'],st_track:['Live GPS tracking','لائیو جی پی ایس ٹریکنگ'],st_track_s:['Track every trip on the map in real time.','ہر ٹرپ کو حقیقی وقت میں نقشے پر ٹریک کریں۔'],st_share:['Share trip status','ٹرپ کی صورتحال شیئر کریں'],st_share_s:['Send live trip details to anyone in one tap.','ایک ٹیپ میں کسی کو بھی لائیو ٹرپ کی تفصیل بھیجیں۔'],st_verify:['Verified drivers & vehicles','تصدیق شدہ ڈرائیور اور گاڑیاں'],st_verify_s:['All drivers pass ID and vehicle checks.','تمام ڈرائیورز شناخت اور گاڑی کی جانچ سے گزرتے ہیں۔'],
sos_tap:['SOS is available on every trip screen.','ایس او ایس ہر ٹرپ اسکرین پر دستیاب ہے۔'],
quick_dial:['Quick dial','فوری ڈائل'],qd_police:['Police','پولیس'],qd_edhi:['Edhi','ایدھی'],qd_rescue:['Rescue','ریسکیو'],
call_demo_n:['Demo mode: no real call is placed to {p}.','ڈیمو موڈ: {p} پر کوئی حقیقی کال نہیں کی جاتی۔'],
sos_sent_h:['SOS Sent','ایس او ایس بھیج دیا گیا'],sos_sent_t:['Your emergency alert was sent','آپ کا ایمرجنسی الرٹ بھیج دیا گیا'],
sos_sent_p:['Sent at {t}. Stay where you are if it is safe to do so.','{t} پر بھیجا گیا۔ اگر محفوظ ہو تو وہیں رہیں۔'],
sos_alerted:['Alerted','مطلع کر دیا گیا'],sos_notified:['Notified','مطلع'],
sos_location_note:['Your live location and trip details were included in the alert.','آپ کا لائیو مقام اور ٹرپ کی تفصیلات الرٹ میں شامل تھیں۔'],
sos_cancel:['I\u2019m safe now, cancel','میں اب محفوظ ہوں، منسوخ کریں'],sos_cancelled:['SOS cancelled — your contacts will be notified you are safe','ایس او ایس منسوخ — آپ کے رابطوں کو بتا دیا جائے گا کہ آپ محفوظ ہیں'],
});
/* ================= PROFILE ================= */
SC.profile=()=>{
  const u=U(),p=planState(u);
  const item=(icon,label,act,sub,extra,cls='plain')=>`<button class="lrow" ${act}><span class="ic sm ${cls}">${ic(icon,'sm')}</span><div class="grow"><div class="b ell">${esc(label)}</div>${sub?`<div class="tiny muted ell">${esc(sub)}</div>`:''}</div>${extra||''}${ic('chev','chev sm flip')}</button>`;
  const nav=to=>`data-a="nav" data-to="${to}"`;
  return{tab:'profile',html:`<div class="scr">${head(t('prof_h'),{noBack:true,right:`<button class="iconbtn" data-a="nav" data-to="settings" aria-label="${esc(t('settings_l'))}">${ic('gear')}</button>`})}<div class="scroll">
   <div class="card" style="background:linear-gradient(135deg,var(--tint),var(--surface))"><div class="row"><span class="avatar lg" ${u.avatar?`style="background-image:url(${u.avatar})"`:''}>${u.avatar?'':esc(initials(u.name))}</span><div class="grow"><div class="h2 ell">${esc(u.name)}</div><div class="small muted ell ltr" style="text-align:start">${esc(fmtPhone(u.phone))}</div>${u.email?`<div class="small muted ell ltr" style="text-align:start">${esc(u.email)}</div>`:''}<div class="chips mt8" style="gap:6px">${u.womenVerified?`<span class="badge ok">${ic('shield','xs')}${esc(t('cat_women'))}</span>`:''}${p&&p.status==='active'?`<span class="badge">${ic('ticket','xs')}${esc(planName(p.planId))}</span>`:''}<span class="badge gray">${esc(t('member_since',{y:new Date(u.created).getFullYear()}))}</span></div></div></div>
    <button class="btn sm line mt12" data-a="nav" data-to="edit-profile" style="width:100%">${ic('edit','sm')}${esc(t('edit_profile'))}</button></div>
   <div class="grid3 mt12"><button class="stat" data-a="tab" data-id="activity"><b>${u.trips.filter(x=>x.status==='completed').length}</b><span class="tiny muted">${esc(t('mb_total'))}</span></button><button class="stat" data-a="tab" data-id="wallet"><b class="num" style="font-size:16px">${money(u.wallet)}</b><span class="tiny muted">${esc(t('bal_l'))}</span></button>${commOK()?'':`<button class="stat" data-a="tab" data-id="activity"><b>${upcomingTrips().length}</b><span class="tiny muted">${esc(t('mb_upc'))}</span></button>`}${!commOK()?'':`<button class="stat" data-a="tab" data-id="community"><b>${(u.communities||[]).length}</b><span class="tiny muted">${esc(t('comm_networks'))}</span></button>`}</div>
   <div class="sec"><h2>${esc(t('prof_rides'))}</h2></div>
   <div class="group">${item('ticket',t('mb_h'),'data-a="tab" data-id="activity"',t('mb_upc')+': '+upcomingTrips().length,'','')}${item('calendar',t('mon_h'),nav('monthly'),t('mon_post_s'),'','blue')}${commOK()?item('chats',t('comm_h'),'data-a="tab" data-id="community"',t('members_n',{n:(u.communities||[]).length}).replace(/members|ممبرز/,t('comm_networks').toLowerCase()),'','ok'):''}${item('pin',t('my_places'),nav('places'))}</div>
   <div class="sec"><h2>${esc(t('safety_l'))}</h2></div>
   <div class="group">${item('alert',t('sos_h'),'data-a="sosOpen"',t('sos_inc_svc'),'','bad')}${item('siren',t('open_em'),nav('emergency'),'15 · 115 · 1122','','warn')}${item('shield',t('safety_l'),nav('safety'),t('ec_h')+': '+u.contacts.length,'','ok')}</div>
   <div class="sec"><h2>${esc(t('settings_l'))}</h2></div>
   <div class="group">${item('wallet',t('payments_l'),'data-a="tab" data-id="wallet"')}${item('gear',t('settings_l'),nav('settings'))}${item('book',t('pol_h'),nav('policies'))}${item('help',t('help_l'),nav('help'))}</div>
   <button class="btn line mt16" data-a="logout" style="color:var(--bad);border-color:var(--bad-bg)">${ic('logout','sm')}${esc(t('logout_l'))}</button>
   <p class="tiny muted center mt12">Smart Safe Ride · v3.0</p>
  </div></div>`};
};
L({prof_rides:['Rides & community','رائیڈز اور کمیونٹی'],np_sound:['Alert sound','الرٹ کی آواز'],np_browser:['Browser notifications','براؤزر اطلاعات'],np_browser_s:['Get booking reminders even when this tab is in the background','ٹیب پس منظر میں ہو تب بھی بکنگ یاد دہانیاں حاصل کریں'],np_on:['Enabled','فعال'],np_enable:['Enable','فعال کریں'],np_denied:['Blocked in browser settings','براؤزر سیٹنگز میں بند'],np_unsup:['Not supported','معاون نہیں'],test_sound:['Test','ٹیسٹ']});
A.logout=()=>confirmDlg({icon:'logout',title:t('logout_q'),ok:t('logout_l'),cancel:t('cancel'),onOk:phoneLogout});
/* ---------- edit profile ---------- */
SC['edit-profile']=()=>{
  const u=U();
  return{html:`<div class="scr">${head(t('ep_h'))}<div class="scroll">
   <div class="center col" style="align-items:center;gap:10px"><span class="avatar lg" ${u.avatar?`style="background-image:url(${u.avatar})"`:''}>${u.avatar?'':esc(initials(u.name))}</span>
   <div class="row" style="gap:16px"><label class="link" style="cursor:pointer">${esc(t('change_photo'))}<input type="file" accept="image/*" id="avfile" style="display:none"></label>${u.avatar?`<button class="link" data-a="rmAvatar" style="color:var(--bad)">${esc(t('remove_photo'))}</button>`:''}</div></div>
   <form data-f="editprof" novalidate class="col mt16" style="gap:14px">
    ${fld('ename',t('full_name'),{val:u.name,icon:'user',max:60})}
    ${fld('eemail',t('email'),{val:u.email,icon:'mail',im:'email',dir:'ltr'})}
    <div class="fld"><label>${esc(t('gender_l'))}</label>${u.gender?`<div class="inp" style="background:var(--surface2)">${ic(u.gender==='female'?'woman':'user','sm')}<span class="grow b">${esc(t('g_'+u.gender))}</span><span class="badge gray">${ic('lock','xs')}${esc(t('gender_locked'))}</span></div><div class="tiny muted">${esc(t('gender_locked_s'))}</div>`:`<div class="chips">${[['female','g_female'],['male','g_male'],['other','g_other']].map(([v,l])=>`<button type="button" class="chip" data-a="setGenderOnce" data-v="${v}">${esc(t(l))}</button>`).join('')}</div><div class="tiny muted">${esc(t('gender_once_s'))}</div>`}</div>
    <button class="btn" type="submit">${esc(t('save'))}</button>
   </form>
   <div class="div"></div>
   <div class="group"><button class="lrow" data-a="nav" data-to="change-mobile"><span class="ic plain">${ic('phone','sm')}</span><div class="grow b">${esc(t('change_mobile'))}</div>${ic('chev','chev sm flip')}</button></div>
  </div></div>`,mount:()=>{const f=$('#avfile');if(f)f.addEventListener('change',onAvatar)}};
};
function onAvatar(e){
  const file=e.target.files[0];if(!file)return;
  if(file.size>15*1024*1024){toast(t('err_photo_big'),{icon:'alert'});return}
  imgThumb(file,320,.82).then(a=>{U().avatar=a;if(U().driver)setDriverPhoto(a);return imgThumb(file,96,.75)}).then(sm=>{U().avatarS=sm;save();saveNow();render();toast(t('photo_ok'),{icon:'check'})}).catch(()=>toast(t('media_bad'),{icon:'alert'}));
}
L({err_photo_big:['Photo is too large (max 3MB)','تصویر بہت بڑی ہے (زیادہ سے زیادہ 3MB)']});
A.rmAvatar=()=>{U().avatar=null;save();render()};
A.setGenderOnce=d=>{const u=U();if(u.gender)return;confirmDlg({icon:'lock',title:t('gender_once_q',{g:t('g_'+d.v)}),msg:t('gender_locked_s'),ok:t('confirm'),onOk:()=>{u.gender=d.v;save();render();toast(t('profile_saved'),{icon:'check'})}})};
L({gender_locked:['Locked','مقفل'],gender_locked_s:['Gender is set at sign-up and can\u2019t be changed. It keeps Women Route safe for everyone.','صنف سائن اپ پر طے ہوتی ہے اور تبدیل نہیں ہو سکتی۔ اس سے ویمن روٹ سب کے لیے محفوظ رہتا ہے۔'],gender_once_s:['Choose carefully — this can only be set once.','احتیاط سے منتخب کریں — یہ صرف ایک بار طے ہو سکتی ہے۔'],gender_once_q:['Set gender to {g}?','صنف {g} طے کریں؟']});
F.editprof=()=>{
  const u=U(),name=val('ename'),mail=val('eemail');setErr('ename','');setErr('eemail','');let ok=true;
  if(!okName(name)){setErr('ename',t('err_name'));ok=false}
  if(mail&&!okEmail(mail)){setErr('eemail',t('err_email'));ok=false}
  else if(mail&&mail.toLowerCase()!==u.email.toLowerCase()){const ex=findUser(mail,roleOf(u));if(ex&&ex.id!==u.id){setErr('eemail',t('err_email_used'));ok=false}}
  if(!ok)return;u.name=name.trim();u.email=mail;save();back();toast(t('profile_saved'),{icon:'check'});
};
SC['change-mobile']=()=>{const u=U();return{html:`<div class="scr">${head(t('cm_h'))}<div class="scroll"><form data-f="chmobile" novalidate class="col gap14">
  <div class="fld"><label>${esc(t('cm_cur'))}</label><div class="inp"><span class="pre ltr">${esc(fmtPhone(u.phone))}</span></div></div>
  ${fld('nphone',t('cm_new'),{ph:'03XX XXXXXXX',icon:'phone',im:'tel',dir:'ltr',max:16})}
  <button class="btn" type="submit">${esc(t('send_code'))}</button></form></div></div>`}};
F.chmobile=()=>{
  const u=U(),p=val('nphone');setErr('nphone','');
  if(!okPhone(p)){setErr('nphone',t('err_phone'));return}
  if(normPhone(p)===normPhone(u.phone)){setErr('nphone',t('err_same_phone'));return}
  if(findUser(p,roleOf(U()))){setErr('nphone',t('err_phone_used'));return}
  sendOtp('phone',normPhone(p),{phone:normPhone(p)});
};
/* ---------- places ---------- */
SC.places=()=>{
  const u=U();
  const row=(w,label,icon)=>`<button class="lrow" data-a="editSaved" data-w="${w}"><span class="ic">${ic(icon,'sm')}</span><div class="grow"><div class="b">${esc(label)}</div><div class="small muted ell">${u.places[w]?esc(pn(u.places[w])):t('set_dest')}</div></div>${ic('chev','chev sm flip')}</button>`;
  const favs=u.places.fav||[];
  return{html:`<div class="scr">${head(t('places_h'))}<div class="scroll"><div class="group">${row('home',t('home_l'),'home')}${row('work',t('work_l'),'flag')}</div>
   <div class="sec"><h2>${esc(t('fav_places'))}</h2><button class="link" data-a="addFav">${esc(t('add'))}</button></div>
   ${favs.length?`<div class="group">${favs.map((f,i)=>`<div class="lrow"><span class="ic">${ic('heart','sm')}</span><div class="grow"><div class="b ell">${esc(f.name)}</div><div class="tiny muted ell">${esc(pn(f.place))}</div></div><button class="iconbtn" style="width:36px;height:36px;border-radius:11px;color:var(--bad)" data-a="rmFav" data-i="${i}" aria-label="${esc(t('remove'))}">${ic('trash','sm')}</button></div>`).join('')}</div>`:emptyState('heart',t('no_fav'))}</div></div>`};
};
A.editSaved=d=>{S.pickCb=p=>{U().places[d.w]=p;save()};go('pick',{field:'to'})};
A.addFav=()=>{S.pickCb=p=>{S.favPending=p;showSheet(favNameSheet)};go('pick',{field:'to'})};
function favNameSheet(){
  return{title:t('fav_name'),body:fld('favname','',{ph:t('fav_name_ph'),icon:'heart',max:24}).replace('<label for="favname"></label>',''),foot:`<button class="btn" data-a="favSave">${esc(t('save'))}</button>`};
}
A.favSave=()=>{
  const n=val('favname').trim();setErr('favname','');if(!n){setErr('favname',t('required'));return}
  const u=U();u.places.fav=u.places.fav||[];u.places.fav.push({name:n,place:S.favPending});save();S.favPending=null;closeSheet();render();toast(t('place_added'),{icon:'check'});
};
A.rmFav=d=>confirmDlg({icon:'trash',danger:1,title:t('remove_place_q'),ok:t('remove'),onOk:()=>{U().places.fav.splice(+d.i,1);save();render();toast(t('place_removed'),{icon:'check'})}});
/* ---------- notifications ---------- */
SC.notifs=()=>{
  const u=U();
  const rows=u.notifs.map(n=>`<button class="lrow" data-a="openNotif" data-id="${n.id}" style="background:${n.read?'transparent':'var(--tint)'};border-radius:14px;margin-bottom:2px;padding-inline:8px"><span class="ic ${n.type==='safety'?'ok':n.type==='offer'?'gold':''}">${ic(n.type==='safety'?'shield':n.type==='offer'?'gift':'bell','sm')}</span><div class="grow"><div class="b small clamp2">${esc(t(n.tk,n.vars))}</div><div class="tiny muted clamp2">${esc(t(n.bk,n.vars))}</div><div class="tiny muted mt4">${esc(relTime(n.ts))}</div></div>${!n.read?'<span style="width:8px;height:8px;border-radius:50%;background:var(--brand);flex:none"></span>':''}</button>`).join('');
  return{html:`<div class="scr">${head(t('notifs_h'),{right:u.notifs.some(n=>!n.read)?`<button class="link small" data-a="markRead">${esc(t('mark_read'))}</button>`:''})}<div class="scroll">${u.notifs.length?rows:emptyState('bell',t('no_notifs'),t('no_notifs_s'))}</div></div>`};
};
A.markRead=()=>{U().notifs.forEach(n=>n.read=true);save();render()};
A.openNotif=d=>{const u=U(),n=u.notifs.find(x=>x.id===d.id);if(!n)return;n.read=true;save();
  if(n.link){const tr=n.link.id?u.trips.find(x=>x.id===n.link.id):null;
    if(n.link.n==='trip'&&tr&&ACTIVE.includes(tr.status))go('trip',{id:tr.id});
    else if(n.link.n==='rate'&&tr)go('rate',{id:tr.id});
    else if(tr)go('detail',{id:tr.id});
    else go(n.link.n,n.link.id?{id:n.link.id}:{});
  }else render();
};
/* ---------- settings ---------- */
SC.settings=()=>{
  const u=U();
  const sw=(id,label,val,act)=>`<button class="lrow" data-a="${act}" role="switch" aria-checked="${val}"><div class="grow b">${esc(label)}</div><span class="sw ${val?'on':''}"></span></button>`;
  return{html:`<div class="scr">${head(t('set_h'))}<div class="scroll">
   <div class="sec"><h2>${esc(t('language_l'))}</h2></div><div class="card flat">${langSeg()}</div>
   <div class="sec"><h2>${esc(t('theme_l'))}</h2></div><div class="seg">${[['system','th_system'],['light','th_light'],['dark','th_dark']].map(([v,l])=>`<button data-a="setTheme" data-v="${v}" class="${DB.theme===v?'on':''}">${esc(t(l))}</button>`).join('')}</div>
   <div class="sec"><h2>${esc(t('notif_prefs'))}</h2></div><div class="group">${sw(1,t('np_ride'),u.prefs.ride,'prefRide')}${sw(2,t('np_offer'),u.prefs.offers,'prefOffers')}${sw(3,t('np_safety'),u.prefs.safety,'prefSafety')}${sw(4,t('np_share'),u.prefs.autoShare,'prefShare')}${sw(5,t('np_sound'),u.prefs.sound!==false,'prefSound')}<div class="lrow"><div class="grow"><div class="b">${esc(t('np_browser'))}</div><div class="tiny muted">${esc(t('np_browser_s'))}</div></div>${!('Notification' in window)?`<span class="badge gray">${esc(t('np_unsup'))}</span>`:Notification.permission==='granted'?`<span class="badge ok">${esc(t('np_on'))}</span>`:Notification.permission==='denied'?`<span class="badge bad">${esc(t('np_denied'))}</span>`:`<button class="btn xs" data-a="notifPerm">${esc(t('np_enable'))}</button>`}</div></div>
   <div class="sec"><h2>${esc(t('about_l'))}</h2></div><div class="group"><div class="lrow"><span class="ic plain">${ic('info','sm')}</span><div class="grow b">${esc(t('version_l'))}</div><span class="muted small">2.4.0</span></div>
   <button class="lrow" data-a="showTerms" data-k="terms"><span class="ic plain">${ic('book','sm')}</span><div class="grow b">${esc(t('terms_l'))}</div>${ic('chev','chev sm flip')}</button>
   <button class="lrow" data-a="showTerms" data-k="privacy"><span class="ic plain">${ic('shield','sm')}</span><div class="grow b">${esc(t('privacy_l'))}</div>${ic('chev','chev sm flip')}</button></div>
   <div class="sec"><h2>${esc(t('danger_zone'))}</h2></div><button class="btn line mt4" data-a="delAcc" style="color:var(--bad);border-color:var(--bad-bg)">${ic('trash','sm')}${esc(t('delete_acc'))}</button>
  </div></div>`};
};
A.setTheme=d=>{DB.theme=d.v;if(U())U().theme=d.v;save();applyTheme();render()};
A.prefRide=()=>{const u=U();u.prefs.ride=!u.prefs.ride;save();render()};
A.prefOffers=()=>{const u=U();u.prefs.offers=!u.prefs.offers;save();render()};
A.prefSafety=()=>{const u=U();u.prefs.safety=!u.prefs.safety;save();render()};
A.prefSound=()=>{const u=U();u.prefs.sound=u.prefs.sound===false;save();render();if(u.prefs.sound)beep()};
A.notifPerm=async()=>{try{await Notification.requestPermission()}catch(e){}render()};
A.prefShare=()=>{const u=U();u.prefs.autoShare=!u.prefs.autoShare;save();render()};
L({tos_body:['By using Smart Safe Ride you agree to ride respectfully, pay applicable fares, and follow local traffic and safety laws. Drivers and vehicles are verified, but always confirm your Trip PIN and vehicle details before boarding. This demo app stores all data only on your device.','سمارٹ سیف رائیڈ استعمال کرتے ہوئے آپ باعزت سفر، مقررہ کرائے کی ادائیگی اور مقامی ٹریفک و حفاظتی قوانین کی پابندی پر متفق ہوتے ہیں۔ ڈرائیورز اور گاڑیاں تصدیق شدہ ہیں، لیکن سوار ہونے سے پہلے ہمیشہ اپنا ٹرپ پن اور گاڑی کی تفصیلات چیک کریں۔ یہ ڈیمو ایپ تمام ڈیٹا صرف آپ کی ڈیوائس پر محفوظ کرتی ہے۔'],
priv_body:['We store your account, trip and payment-method details locally on your device to run this demo. We do not sell your data. Emergency contacts are only alerted through SOS or trip sharing that you trigger yourself.','ہم اس ڈیمو کو چلانے کے لیے آپ کا اکاؤنٹ، ٹرپ اور ادائیگی کے طریقے کی تفصیلات مقامی طور پر آپ کی ڈیوائس پر محفوظ کرتے ہیں۔ ہم آپ کا ڈیٹا فروخت نہیں کرتے۔ ایمرجنسی رابطے صرف آپ کے خود شروع کردہ ایس او ایس یا ٹرپ شیئرنگ کے ذریعے مطلع کیے جاتے ہیں۔']});
A.showTerms=d=>infoDlg(d.k==='terms'?'book':'shield',t(d.k==='terms'?'terms_l':'privacy_l'),t(d.k==='terms'?'tos_body':'priv_body'));
A.delAcc=()=>{S.delc='';showSheet(()=>({title:t('del_h'),body:`<p class="small muted" style="line-height:1.6">${esc(t('del_p'))}</p><div class="fld mt12">${fld('delconf',t('type_delete'),{ph:'DELETE',dir:'ltr'})}</div>`,foot:`<button class="btn solidbad" data-a="delGo">${esc(t('delete_acc'))}</button><button class="btn line" data-a="closeSheet">${esc(t('cancel'))}</button>`}))};
A.delGo=()=>{
  const v=val('delconf');setErr('delconf','');
  if(v!=='DELETE'){setErr('delconf',t('del_mismatch'));return}
  const u=U();DEL_USERS.add(u.id);delete DB.users[u.id];setSession(null);save();closeSheet();S.stack=[{n:'welcome',p:{}}];S.tab='home';render();toast(t('acc_deleted'),{icon:'check'});
};
/* ---------- safety ---------- */
L({em_h:['Emergency','ایمرجنسی'],em_sub:['Help is one tap away — 24/7, anywhere in Pakistan.','مدد صرف ایک ٹیپ دور — 24/7، پاکستان میں کہیں بھی۔'],
em_police_d:['Police emergency · crime, harassment, threats','پولیس ایمرجنسی · جرم، ہراسانی، دھمکی'],em_edhi_d:['Edhi ambulance · medical emergencies','ایدھی ایمبولینس · طبی ایمرجنسی'],em_rescue_d:['Rescue 1122 · accidents, fire, rescue','ریسکیو 1122 · حادثہ، آگ، ریسکیو'],
em_loc:['Your current location','آپ کا موجودہ مقام'],em_share_loc:['Share my location','میرا مقام شیئر کریں'],em_tips:['Safety tips','حفاظتی تجاویز'],
tip1_q:['Before you board','سوار ہونے سے پہلے'],tip1_a:['Match the plate, car model and driver photo with the app, and only share your Trip PIN after checking.','نمبر پلیٹ، گاڑی کا ماڈل اور ڈرائیور کی تصویر ایپ سے ملائیں، اور جانچ کے بعد ہی ٹرپ پن بتائیں۔'],
tip2_q:['During the trip','سفر کے دوران'],tip2_a:['Keep live sharing on with a trusted contact. If anything feels wrong, press SOS — it alerts services and contacts together.','کسی قابلِ اعتماد رابطے کے ساتھ لائیو شیئرنگ آن رکھیں۔ کچھ غلط لگے تو ایس او ایس دبائیں — یہ سروسز اور رابطوں کو ایک ساتھ الرٹ کرتا ہے۔'],
tip3_q:['In a medical emergency','طبی ایمرجنسی میں'],tip3_a:['Call Edhi 115 or Rescue 1122. Stay on the line and share your exact location from this screen.','ایدھی 115 یا ریسکیو 1122 پر کال کریں۔ لائن پر رہیں اور اس اسکرین سے اپنا درست مقام شیئر کریں۔'],
sos_cd_h:['Sending SOS in','ایس او ایس بھیجا جا رہا ہے'],sos_cd_s:['Your live location and trip go to the Smart Safe Ride safety team. Call emergency services yourself with one tap.','آپ کا لائیو مقام اور ٹرپ اسمارٹ سیف رائیڈ سیفٹی ٹیم کو جائے گا۔ ایمرجنسی سروسز کو ایک ٹیپ سے خود کال کریں۔'],sos_send_now:['Send SOS now','ابھی ایس او ایس بھیجیں'],sos_cancel_cd:['Cancel — I pressed by mistake','منسوخ — غلطی سے دب گیا'],
sos_inc:['This alert includes','اس الرٹ میں شامل'],sos_inc_loc:['Live GPS location','لائیو جی پی ایس لوکیشن'],sos_inc_trip:['Trip, driver & vehicle details','ٹرپ، ڈرائیور اور گاڑی کی تفصیل'],sos_inc_ct:['{n} emergency contact(s)','{n} ایمرجنسی رابطے'],sos_inc_svc:['One tap to call Police 15 · Edhi 115 · Rescue 1122','ایک ٹیپ سے کال: پولیس 15 · ایدھی 115 · ریسکیو 1122'],sos_team_c:['Smart Safe Ride safety team','اسمارٹ سیف رائیڈ سیفٹی ٹیم'],sos_team_on:['The safety team is handling your alert','سیفٹی ٹیم آپ کے الرٹ پر کام کر رہی ہے'],sos_help_sent:['Help is on the way','مدد روانہ ہو چکی ہے'],sos_team:['Safety team alerted with your live location','سیفٹی ٹیم کو آپ کے لائیو مقام کے ساتھ الرٹ کر دیا گیا'],sos_team_wait:['Sending the alert to the safety team…','سیفٹی ٹیم کو الرٹ بھیجا جا رہا ہے…'],cs_tap:['Not messaged automatically — tap to call','خودکار پیغام نہیں جاتا — کال کے لیے ٹیپ کریں'],sos_inc_audio:['Audio recording for evidence','ثبوت کے لیے آڈیو ریکارڈنگ'],
sos_active_h:['SOS is active','ایس او ایس فعال ہے'],sos_active_tap:['Help is being coordinated — tap to view','مدد کا انتظام ہو رہا ہے — دیکھنے کے لیے ٹیپ کریں'],sos_elapsed:['Active for {t}','{t} سے فعال'],
sos_live_loc:['Live location','لائیو لوکیشن'],sos_upd:['Updated {s}s ago · ±{m} m','{s} سیکنڈ پہلے اپڈیٹ · ±{m} میٹر'],sos_services:['Emergency services','ایمرجنسی سروسز'],sos_contacts:['Emergency contacts','ایمرجنسی رابطے'],
ss_connecting:['Tap the phone button to call now','ابھی کال کرنے کے لیے فون بٹن دبائیں'],ss_received:['Alert received','الرٹ موصول'],ss_dispatched:['Unit dispatched · ETA {m} min','یونٹ روانہ · {m} منٹ میں'],
cs_sending:['Sending','بھیجا جا رہا ہے'],cs_delivered:['Delivered','پہنچ گیا'],cs_seen:['Seen · calling you','دیکھ لیا · آپ کو کال کر رہے ہیں'],
sos_no_ct:['No emergency contacts yet. Add someone you trust so you can reach them in one tap.','ابھی کوئی ایمرجنسی رابطہ نہیں۔ کسی بھروسے والے کو شامل کریں تاکہ ایک ٹیپ میں رابطہ ہو سکے۔'],sos_rec:['Recording audio','آڈیو ریکارڈ ہو رہی ہے'],sos_trip_l:['Trip attached','منسلک ٹرپ'],
sos_safe:['I’m safe — end SOS','میں محفوظ ہوں — ایس او ایس ختم کریں'],sos_safe_q:['End SOS alert?','ایس او ایس الرٹ ختم کریں؟'],sos_safe_m:['We will tell the safety team that you are safe.','ہم سیفٹی ٹیم کو بتا دیں گے کہ آپ محفوظ ہیں۔'],sos_safe_ok:['Yes, I’m safe','جی ہاں، میں محفوظ ہوں'],
sos_ended_h:['You’re marked safe','آپ کو محفوظ نشان زد کر دیا گیا'],sos_ended_p:['SOS ended after {t}. The safety team has been told you are safe.','ایس او ایس {t} بعد ختم ہوا۔ سیفٹی ٹیم کو بتا دیا گیا ہے کہ آپ محفوظ ہیں۔'],sos_done:['Done','مکمل'],
sos_hist:['SOS history','ایس او ایس ہسٹری'],sos_hist_row:['SOS · {d}','ایس او ایس · {d}'],sos_hist_s:['{t} · {n} contacts alerted','{t} · {n} رابطے الرٹ'],sos_cd_cancel:['SOS cancelled','ایس او ایس منسوخ'],
sos_share_loc:['Share location','مقام شیئر کریں'],em_loc_txt:['My current location (Smart Safe Ride): {p} — {g}\nhttps://www.google.com/maps/search/?api=1&query={q}','میرا موجودہ مقام (سمارٹ سیف رائیڈ): {p} — {g}\nhttps://www.google.com/maps/search/?api=1&query={q}'],
n_sos_safe_t:['You are marked safe','آپ محفوظ نشان زد'],n_sos_safe_b:['Your contacts were told the SOS has ended.','آپ کے رابطوں کو بتا دیا گیا کہ ایس او ایس ختم ہو گیا۔'],open_em:['Emergency helplines','ایمرجنسی ہیلپ لائنز']});
const EMS=[
 {k:'police',num:'15',l:'qd_police',d:'em_police_d',icon:'shield',cls:'blue',sv:'sv-police',bg:'linear-gradient(135deg,#2563EB,#1E3A8A)',eta:9},
 {k:'edhi',num:'115',l:'qd_edhi',d:'em_edhi_d',icon:'ambulance',cls:'ok',sv:'sv-edhi',bg:'linear-gradient(135deg,#10A36B,#065F46)',eta:12},
 {k:'rescue',num:'1122',l:'qd_rescue',d:'em_rescue_d',icon:'siren',cls:'warn',sv:'sv-rescue',bg:'linear-gradient(135deg,#F97316,#C2410C)',eta:7},
];
const QUICK_DIAL=EMS;
function geo(p){if(p&&p.lat!=null&&p.lng!=null)return{lat:p.lat,lng:p.lng,txt:p.lat.toFixed(4)+'° N, '+p.lng.toFixed(4)+'° E'};const{lat,lng}=xy2ll(p.x,p.y);return{lat,lng,txt:`${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`}}
A.callSvc=d=>{const e=EMS.find(x=>x.k===d.k);if(!e)return;openCall({name:t(e.l)+' · '+e.num,sub:t(e.d),num:e.num,icon:e.icon,bg:e.bg})};
A.callNum=d=>{const e=EMS.find(x=>x.num===d.n);if(e)A.callSvc({k:e.k});else openCall({name:d.l||d.n,num:d.n})};
A.callPolice=()=>A.callSvc({k:'police'});
A.shareLoc=async()=>{const p=sosLoc();if(!p)return toast(t('gps_unavailable'),{icon:'alert'});const g=geo(p);const txt=t('em_loc_txt',{p:pn(nearestPlace(p)),g:g.txt,q:g.lat.toFixed(5)+','+g.lng.toFixed(5)});
  try{if(navigator.share){await navigator.share({title:t('app_name'),text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}
  const ok=await copyText(txt);toast(ok?t('copied'):txt,{icon:'check'})};
SC.emergency=()=>{
  const u=U(),me=myLoc(),g=geo(me);
  return{html:`<div class="scr">${head(t('em_h'))}<div class="scroll">
   <p class="muted small">${esc(t('em_sub'))}</p>
   <button class="svcard mt12" data-a="sosOpen" style="background:linear-gradient(135deg,#F0435A,#9F1239)"><span class="sic">${ic('alert','lg')}</span><div class="grow" style="z-index:1"><div class="n">SOS</div><div class="small" style="opacity:.9">${esc(t('sos_p'))}</div></div><span class="callb" style="color:#9F1239">${ic('chev','flip')}</span></button>
   <div class="col mt12" style="gap:10px">${EMS.map(e=>`<button class="svcard ${e.sv}" data-a="callSvc" data-k="${e.k}"><span class="sic">${ic(e.icon,'lg')}</span><div class="grow" style="z-index:1"><div class="row" style="gap:8px;align-items:baseline"><span class="n ltr">${e.num}</span><b>${esc(t(e.l))}</b></div><div class="small" style="opacity:.88">${esc(t(e.d))}</div></div><span class="callb">${ic('phone')}</span></button>`).join('')}</div>
   <div class="sec"><h2>${esc(t('em_loc'))}</h2></div>
   <div class="card flat" style="padding:0;overflow:hidden"><div style="height:130px">${mapBox({pts:[{x:me.x-1.5,y:me.y-.8},{x:me.x+1.5,y:me.y+.8}],marks:[{kind:'me',x:me.x,y:me.y}],aspect:3,cw:420,minW:3.5},'','height:100%')}</div><div class="row" style="padding:12px 14px"><div class="grow"><div class="b small">${esc(pn(me))}</div><div class="tiny muted ltr" style="text-align:start">${g.txt}</div></div><button class="btn xs sec2" data-a="shareLoc">${ic('share','xs')}${esc(t('em_share_loc'))}</button></div></div>
   <div class="sec"><h2>${esc(t('ec_h'))}</h2><button class="link" data-a="nav" data-to="contacts">${esc(t('edit'))}</button></div>
   ${u.contacts.length?`<div class="group">${u.contacts.map(c=>`<div class="lrow"><span class="avatar sm">${esc(initials(c.name))}</span><div class="grow"><div class="b small ell">${esc(c.name)}</div><div class="tiny muted ltr" style="text-align:start">${esc(fmtPhone(c.phone))}</div></div><button class="iconbtn sm" data-a="callNum" data-n="${esc(normPhone(c.phone))}" data-l="${esc(c.name)}" aria-label="${esc(t('call'))}">${ic('phone','sm')}</button></div>`).join('')}</div>`:`<div class="card flat small muted">${esc(t('no_ec'))} <button class="link" data-a="nav" data-to="contacts">${esc(t('add_contact'))}</button></div>`}
   <div class="sec"><h2>${esc(t('em_tips'))}</h2></div>
   <div class="group faq">${[1,2,3].map(i=>`<details><summary>${esc(t('tip'+i+'_q'))}${ic('chev','sm flip')}</summary><p>${esc(t('tip'+i+'_a'))}</p></details>`).join('')}</div>
  </div></div>`};
};
SC.safety=()=>{
  const u=U(),log=u.sosLog||[];
  return{html:`<div class="scr">${head(t('safety_h'))}<div class="scroll">
   <button class="svcard" data-a="sosOpen" style="background:linear-gradient(135deg,#F0435A,#9F1239)"><span class="sic">${ic('alert','lg')}</span><div class="grow" style="z-index:1"><div class="b" style="font-size:18px">${esc(t('sos_h'))}</div><div class="small" style="opacity:.9">${esc(t('sos_p'))}</div></div><span class="callb" style="color:#9F1239">${ic('chev','flip')}</span></button>
   <div class="sec"><h2>${esc(t('quick_dial'))}</h2><button class="link" data-a="nav" data-to="emergency">${esc(t('see_all'))}</button></div>
   <div class="emstrip">${EMS.map(e=>`<button data-a="callSvc" data-k="${e.k}"><span class="ic sm ${e.cls}">${ic(e.icon,'sm')}</span><span><span class="n ltr">${e.num}</span><br><span class="l">${esc(t(e.l))}</span></span></button>`).join('')}</div>
   <div class="sec"><h2>${esc(t('ec_h'))}</h2><button class="link" data-a="nav" data-to="contacts">${esc(t('edit'))}</button></div>
   ${u.contacts.length?`<div class="group">${u.contacts.map(c=>`<div class="lrow"><span class="avatar sm">${esc(initials(c.name))}</span><div class="grow"><div class="b ell">${esc(c.name)}</div><div class="small muted ell ltr" style="text-align:start">${esc(fmtPhone(c.phone))}</div></div></div>`).join('')}</div>`:`<div class="card flat center small muted" style="line-height:1.6">${esc(t('no_ec'))}<div class="mt8"><button class="btn sm" data-a="nav" data-to="contacts">${esc(t('add_contact'))}</button></div></div>`}
   <div class="sec"><h2>${esc(t('safety_tools'))}</h2></div>
   <div class="group">${[['st_trip','shield'],['st_track','nav'],['st_share','share'],['st_verify','check']].map(([k,ic_])=>`<div class="lrow"><span class="ic">${ic(ic_,'sm')}</span><div class="grow"><div class="b small">${esc(t(k))}</div><div class="tiny muted">${esc(t(k+'_s'))}</div></div></div>`).join('')}</div>
   ${log.length?`<div class="sec"><h2>${esc(t('sos_hist'))}</h2></div><div class="group">${log.slice(0,10).map(l=>`<div class="lrow"><span class="ic bad sm">${ic('alert','sm')}</span><div class="grow"><div class="b small">${esc(t('sos_hist_row',{d:whenLabel(l.ts)}))}</div><div class="tiny muted">${esc(t('sos_hist_s',{t:secTxt(l.dur),n:l.n}))}</div></div><span class="badge ok">${esc(t('sos_notified'))}</span></div>`).join('')}</div>`:''}
   <p class="tiny muted center mt12">${esc(t('sos_tap'))}</p>
  </div></div>`};
};
const secTxt=s=>{s=Math.max(0,Math.round(s));const m=Math.floor(s/60),x=s%60;return m?`${m}:${String(x).padStart(2,'0')} min`:`${x}s`};
/* ---------- SOS flow ---------- */
const SOS_CD=5;
A.sosOpen=()=>{
  if(S.sos&&S.sos.phase==='active'){if(cur().n!=='sos')go('sos');return}
  const u=U(),tr=activeTrip();
  /* an alert still open on the server (the app was closed or reloaded): go back to it, never start a second one */
  const open=Object.values(mk().sos||{}).find(x=>x&&x.user===u.id&&x.status!=='resolved');
  if(open){S.sos={phase:'active',n:0,trip:open.trip||null,contacts:u.contacts.map(c=>({name:c.name,phone:c.phone})),svc:{},start:open.ts,inc:open.id,sent:true};closeSheet();go('sos');sosTimer();return}
  S.sos={phase:'countdown',n:SOS_CD,trip:tr?tr.id:null,contacts:u.contacts.map(c=>({name:c.name,phone:c.phone,st:'wait'})),svc:{},start:0};
  closeSheet();go('sos');sosTimer();
};
function sosTimer(){
  clearInterval(S.timers.sos);
  S.timers.sos=setInterval(()=>{
    const s=S.sos;if(!s){clearInterval(S.timers.sos);return}
    if(s.phase==='countdown'){s.n--;if(s.n<=0){sosActivate();return}const e=$('#soscd');if(e)e.textContent=s.n;const r=$('#sosarc');if(r)r.setAttribute('stroke-dashoffset',String(565*(1-s.n/SOS_CD)));return}
    if(s.phase==='active'){sosProgress();if(cur().n==='sos'&&!S.sheet)render()}
  },1000);
}
function sosActivate(){
  const s=S.sos,u=U();if(!s)return;s.phase='active';s.start=Date.now();
  {const p=sosLoc(),g=p?geo(p):{},id='S'+uid();s.inc=id;mk().sos[id]={id,user:u.id,name:u.name,phone:u.phone,role:u.mode==='driver'?'driver':'passenger',place:p?pn(p):'GPS unavailable',lat:g.lat??null,lng:g.lng??null,x:p?.x??null,y:p?.y??null,trip:s.trip||null,contacts:(s.contacts||[]).length,ts:Date.now(),status:'active',upd:Date.now()};saveNow()}
  s.svc={police:{st:'connecting'},edhi:{st:'connecting'},rescue:{st:'connecting'}};
  s.contacts.forEach(c=>c.st='sending');
  notify('safety','n_sos_t','n_sos_b',{},{n:'sos'},true);beep();
  if(navigator.vibrate)try{navigator.vibrate([200,100,200])}catch(e){}
  if(cur().n==='sos')render();sosTimer();
}
function sosProgress(){
  const s=S.sos,el=(Date.now()-s.start)/1000,SY=window.SSR_SYNC;
  /* "alerted" only once the server has taken a change made after the SOS started */
  if(!s.sent&&SY&&SY.hasSOS(s.inc))s.sent=true;
  if(s.inc&&el-(s.locAt||0)>=10){s.locAt=el;const p=sosLoc();if(!p)return;const g=geo(p),x=mk().sos[s.inc];
    if(x&&x.status==='active'&&(x.lat!==g.lat||x.lng!==g.lng)){x.lat=g.lat;x.lng=g.lng;x.x=p.x;x.y=p.y;x.place=pn(p);x.upd=Date.now();saveNow()}}
}
function sosLoc(){
  const p=LIVE.st==='ok'?LIVE.p:null;
  return p&&Number.isFinite(p.lat)&&Number.isFinite(p.lng)&&Date.now()-p.ts<60000?p:null;
}
L({
 distance:['Distance','فاصلہ'],err_lock:['Try again in {n} seconds','{n} سیکنڈ بعد دوبارہ کوشش کریں'],
 gps_unavailable:['No recent GPS fix. Tell the operator your location.','تازہ مقام دستیاب نہیں۔ آپریٹر کو اپنا مقام بتائیں۔'],
 sos_team_c:['Safety team','حفاظتی ٹیم'],sos_team_wait:['Waiting for the server to receive your alert','سرور پر الرٹ موصول ہونے کا انتظار ہے'],
 sos_team:['Alert saved on the server. Waiting for a response.','الرٹ سرور پر محفوظ ہے۔ جواب کا انتظار ہے۔'],
 sos_team_on:['The safety team opened your alert','حفاظتی ٹیم نے آپ کا الرٹ دیکھا'],
 sos_help_sent:['Team marked help as dispatched','ٹیم کے مطابق مدد روانہ ہوئی'],
 cs_tap:['Tap to call','کال کرنے کے لیے دبائیں'],
 sos_p:['Send an alert to the admin panel. Call your contacts directly.','ایڈمن کو الرٹ بھیجیں۔ اپنے رابطوں کو خود کال کریں۔'],
 sos_inc_loc:['Recent GPS if available','دستیاب ہونے پر تازہ مقام'],
 n_sos_t:['SOS activated','ایس او ایس فعال'],n_sos_b:['Check alert status. Call emergency services and contacts directly.','الرٹ کی حالت دیکھیں۔ ایمرجنسی سروسز اور رابطوں کو خود کال کریں۔'],
 sos_ended_p:['SOS ended on this device after {t}.','اس ڈیوائس پر ایس او ایس {t} بعد ختم ہوا۔'],
 n_sos_safe_b:['SOS ended on this device.','اس ڈیوائس پر ایس او ایس ختم ہوا۔']
});
/* what the safety team has really done, from the shared alert record */
function sosTeamCard(s){const x=s.inc&&mk().sos[s.inc],st=x&&x.status,last=x&&(x.log||[]).slice(-1)[0];
  const k=st==='dispatched'?'sos_help_sent':st==='seen'?'sos_team_on':s.sent?'sos_team':'sos_team_wait';
  return `<div class="card small mt8" style="color:#fff">${ic(st==='dispatched'||st==='seen'||s.sent?'check':'shield','sm')} <b>${esc(t(k))}</b>${(st==='dispatched'||st==='seen')&&last&&last.text?`<div class="tiny mt4" style="opacity:.8">${esc(last.text)}</div>`:''}</div>`}
SC.sos=()=>{
  const s=S.sos,u=U();if(!s)return SC.safety();
  const tr=s.trip?u.trips.find(x=>x.id===s.trip):null;
  if(s.phase==='countdown'){
    return{html:`<div class="scr sosscr">${head('',{right:''}).replace('data-a="back"','data-a="sosCancelCd"')}<div class="scroll" style="text-align:center">
      <div class="small b" style="letter-spacing:.1em;color:#FF8C99">${esc(t('sos_h').toUpperCase())}</div>
      <h1 class="h2 mt8" style="color:#fff">${esc(t('sos_cd_h'))}</h1>
      <div class="sosring"><i></i><i></i><i></i><svg class="ring" viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="8"/><circle id="sosarc" cx="100" cy="100" r="90" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-dasharray="565" stroke-dashoffset="${565*(1-s.n/SOS_CD)}" style="transition:stroke-dashoffset 1s linear"/></svg><div class="core" id="soscd">${s.n}</div></div>
      <p class="small" style="color:rgba(255,255,255,.75);max-width:340px;margin:0 auto;line-height:1.6">${esc(t('sos_cd_s'))}</p>
      <div class="card mt16" style="text-align:start"><div class="tiny b" style="opacity:.7;letter-spacing:.06em">${esc(t('sos_inc').toUpperCase())}</div>
       ${[['live','sos_inc_loc'],['shield','sos_team_c'],['siren','sos_inc_svc'],...(tr?[['car','sos_inc_trip']]:[])].map(([i,k])=>`<div class="row mt8">${ic(i,'sm')}<span class="small">${esc(k.includes(' ')?k:t(k))}</span></div>`).join('')}</div>
     </div><div class="foot"><button class="btn solidbad" data-a="sosNow">${ic('alert','sm')}${esc(t('sos_send_now'))}</button><button class="btn line" data-a="sosCancelCd" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.3)">${esc(t('sos_cancel_cd'))}</button></div></div>`};
  }
  if(s.phase==='ended'){
    return{html:`<div class="scr">${head('',{noBack:true})}<div class="scroll center" style="padding-top:30px">
      <span class="ic ok" style="width:96px;height:96px;border-radius:50%;margin:0 auto">${ic('check','xl')}</span>
      <h1 class="h2 mt16">${esc(t('sos_ended_h'))}</h1><p class="muted small mt8" style="max-width:320px;margin-inline:auto;line-height:1.6">${esc(t('sos_ended_p',{t:secTxt(s.dur),n:s.contacts.length}))}</p>
     </div><div class="foot"><button class="btn" data-a="sosDone">${esc(t('sos_done'))}</button></div></div>`};
  }
  const el=(Date.now()-s.start)/1000,p=sosLoc(),g=p?geo(p):null;
  /* the app cannot reach emergency services itself: say so, and make calling one tap */
  const svcSt=()=>`<span class="small" style="opacity:.8">${esc(t('ss_connecting'))}</span>`;
  const ctSt=()=>`<span class="small" style="opacity:.8">${esc(t('cs_tap'))}</span>`;
  return{html:`<div class="scr sosscr"><header class="top"><button class="iconbtn" data-a="tripHome" aria-label="${esc(t('back'))}">${ic('back','flip')}</button><div class="grow"><div class="row" style="gap:8px"><span class="badge" style="background:#E0344B;color:#fff"><span class="bdot" style="animation:blink 1s infinite"></span>SOS</span><b style="color:#fff">${esc(t('sos_active_h'))}</b></div><div class="tiny" style="color:rgba(255,255,255,.65)">${esc(t('sos_elapsed',{t:secTxt(el)}))}</div></div></header>
   <div class="scroll">
    ${p?`<div class="card" style="padding:0;overflow:hidden"><div style="height:140px">${mapBox({pts:[{x:p.x-1.3,y:p.y-.7},{x:p.x+1.3,y:p.y+.7}],marks:[{kind:'sos',x:p.x,y:p.y}],aspect:3,cw:420,minW:3.2},'','height:100%')}</div>
     <div style="padding:12px 14px"><div class="row"><span class="ic sm" style="background:rgba(255,59,85,.2);color:#FF8C99">${ic('live','sm')}</span><div class="grow"><div class="b small">${esc(t('sos_live_loc'))} · ${esc(pn(nearestPlace(p)))}</div><div class="tiny ltr" style="opacity:.7;text-align:start">${g.txt} · ${p.acc?esc('±'+Math.round(p.acc)+' m'):''}</div></div></div><button class="btn sm white mt8" data-a="shareLoc" style="width:100%">${ic('share','sm')}${esc(t('sos_share_loc'))}</button></div></div>`:`<div class="card">${esc(t('gps_unavailable'))}</div>`}
    ${sosTeamCard(s)}
    <div class="sec" style="color:#fff"><h2>${esc(t('sos_services'))}</h2></div>
    <div class="group">${EMS.map(e=>`<div class="sosst"><span class="si" style="background:${e.bg};color:#fff">${ic(e.icon,'sm')}</span><div class="grow"><div class="b">${esc(t(e.l))} <span class="ltr" style="opacity:.7">${e.num}</span></div>${svcSt(e.k)}</div><button class="iconbtn sm" data-a="callSvc" data-k="${e.k}" aria-label="${esc(t('call'))}">${ic('phone','sm')}</button></div>`).join('')}</div>
    <div class="sec" style="color:#fff"><h2>${esc(t('sos_contacts'))}</h2></div>
    ${s.contacts.length?`<div class="group">${s.contacts.map(c=>`<div class="sosst"><span class="avatar sm">${esc(initials(c.name))}</span><div class="grow"><div class="b">${esc(c.name)}</div>${ctSt(c)}</div><button class="iconbtn sm" data-a="callNum" data-n="${esc(normPhone(c.phone))}" data-l="${esc(c.name)}" aria-label="${esc(t('call'))}">${ic('phone','sm')}</button></div>`).join('')}</div>`:`<div class="card small" style="color:#FFD27A">${ic('info','sm')} ${esc(t('sos_no_ct'))} <button class="link" data-a="nav" data-to="contacts" style="color:#fff">${esc(t('add_contact'))}</button></div>`}
    ${tr&&tr.drv?`<div class="sec" style="color:#fff"><h2>${esc(t('sos_trip_l'))}</h2></div><div class="card">${driverCard(tr)}<div class="div" style="background:rgba(255,255,255,.12)"></div><div class="rt sm">${routeRows(tr)}</div><div class="tiny mt8" style="opacity:.7">${esc(t('code_l'))} <span class="ltr">${esc(tr.code)}</span></div></div>`:''}
   </div>
   <div class="foot"><div class="qa" style="grid-template-columns:repeat(3,1fr)">${EMS.map(e=>`<button data-a="callSvc" data-k="${e.k}" style="background:rgba(255,255,255,.08);color:#fff">${ic('phone','sm')}<span class="ltr">${e.num}</span></button>`).join('')}</div><button class="btn ok" data-a="sosSafe">${ic('shield','sm')}${esc(t('sos_safe'))}</button></div></div>`};
};
A.sosNow=()=>sosActivate();
A.sosCancelCd=()=>{clearInterval(S.timers.sos);S.sos=null;back();toast(t('sos_cd_cancel'),{icon:'check'})};
A.sosSafe=()=>confirmDlg({icon:'shield',title:t('sos_safe_q'),msg:t('sos_safe_m'),ok:t('sos_safe_ok'),cancel:t('cancel'),onOk:()=>{
  const s=S.sos,u=U();if(!s)return;s.dur=(Date.now()-s.start)/1000;s.phase='ended';clearInterval(S.timers.sos);
  if(s.inc){const x=mk().sos[s.inc];if(x&&x.status!=='resolved'){x.status='resolved';x.by='user';x.upd=Date.now();saveNow()}}
  u.sosLog=u.sosLog||[];u.sosLog.unshift({ts:s.start,dur:s.dur,n:s.contacts.length,trip:s.trip});save();
  notify('safety','n_sos_safe_t','n_sos_safe_b',{},null,true);if(cur().n==='sos')render();else go('sos')}});
A.sosDone=()=>{S.sos=null;reset('home')};
A.sosSend=()=>A.sosOpen();A.sosCancel=()=>A.sosSafe();
/* ---------- emergency contacts ---------- */
SC.contacts=()=>{
  const u=U();
  return{html:`<div class="scr">${head(t('ec_h'))}<div class="scroll"><p class="muted small" style="line-height:1.6">${esc(t('ec_p'))}</p>
   ${u.contacts.length?`<div class="group mt12">${u.contacts.map((c,i)=>`<div class="lrow"><span class="ic ok">${ic('user','sm')}</span><div class="grow"><div class="b ell">${esc(c.name)}</div><div class="small muted ell ltr" style="text-align:start">${esc(fmtPhone(c.phone))}</div></div><button class="iconbtn" style="width:36px;height:36px;border-radius:11px;color:var(--bad)" data-a="rmContact" data-i="${i}" aria-label="${esc(t('remove'))}">${ic('trash','sm')}</button></div>`).join('')}</div>`:`<div class="mt12">${emptyState('user',t('no_ec'))}</div>`}
   ${u.contacts.length>=5?`<div class="banner info mt12">${ic('info','sm')}<div>${esc(t('max_ec'))}</div></div>`:`<button class="btn sec2 mt12" data-a="addContact">${ic('plus','sm')}${esc(t('add_contact'))}</button>`}</div></div>`};
};
A.addContact=()=>showSheet(()=>({title:t('add_contact'),body:`${fld('ecname',t('contact_name'),{icon:'user',max:40})}${fld('ecphone',t('contact_phone'),{ph:'03XX XXXXXXX',icon:'phone',im:'tel',dir:'ltr',max:16})}`,foot:`<button class="btn" data-a="ecSave">${esc(t('save'))}</button>`}));
A.ecSave=()=>{
  const u=U(),n=val('ecname'),p=val('ecphone');let ok=true;setErr('ecname','');setErr('ecphone','');
  if(!okName(n)){setErr('ecname',t('err_name'));ok=false}
  if(!okPhone(p)){setErr('ecphone',t('err_phone'));ok=false}
  else if(u.contacts.some(c=>normPhone(c.phone)===normPhone(p))){setErr('ecphone',t('err_dup_contact'));ok=false}
  if(!ok)return;
  u.contacts.push({name:n.trim(),phone:fmtPhone(p)});save();closeSheet();render();toast(t('contact_added'),{icon:'check'});
};
A.rmContact=d=>confirmDlg({icon:'trash',danger:1,title:t('remove_contact_q'),ok:t('remove'),onOk:()=>{U().contacts.splice(+d.i,1);save();render();toast(t('contact_removed'),{icon:'check'})}});
/* ---------- help ---------- */
SC.help=()=>{
  const u=U();
  return{html:`<div class="scr">${head(t('help_h'))}<div class="scroll">
   <div class="group">${CFG().supportPhone?`<button class="lrow" data-a="callSupport"><span class="ic">${ic('phone','sm')}</span><div class="grow b">${esc(t('call_support'))}</div>${ic('chev','chev sm flip')}</button>`:''}<button class="lrow" data-a="chatSupport"><span class="ic">${ic('msg','sm')}</span><div class="grow b">${esc(t('chat_support'))}</div>${ic('chev','chev sm flip')}</button></div>
   <div class="sec"><h2>${esc(t('faq_h'))}</h2></div>
   <div class="faq">${[1,2,3,4,6].map(i=>`<details><summary>${esc(t('faq_q'+i))}${ic('chev','sm flip')}</summary><p>${esc(t('faq_a'+i))}</p></details>`).join('')}</div>
   <div class="sec"><h2>${esc(t('my_reports'))}</h2></div>
   ${u.tickets.length?`<div class="group">${u.tickets.map(r=>`<div class="lrow"><span class="ic plain">${ic('alert','sm')}</span><div class="grow"><div class="b small ell">${esc(t('report_n',{r:r.ref}))}</div><div class="tiny muted clamp2">${esc(r.msg)}</div><div class="tiny muted mt4">${esc(relTime(r.ts))}</div>${r.reply?`<div class="banner info mt8" style="padding:8px 10px">${ic('msg','xs')}<div class="tiny"><b>${esc(t('cs_agent'))}:</b> ${esc(r.reply)}</div></div>`:''}</div><span class="badge ${r.status==='resolved'?'ok':'warn'}">${esc(t(r.status==='resolved'?'tk_resolved':'tk_review'))}</span></div>`).join('')}</div>`:`<div class="card flat center muted small">${esc(t('no_reports'))}</div>`}
  </div></div>`};
};
/* only a support number set by an admin is ever dialled; until then the help page offers chat */
A.callSupport=()=>{const n=String(CFG().supportPhone||'').trim();if(n)openCall({name:t('support_line'),num:n});else A.chatSupport()};
const supThread=()=>{const u=U();return mk().support[u.id]||null};
A.chatSupport=()=>{const th=supThread();if(th&&th.unread){th.unread=0;th.upd=Date.now();saveNow()}S.csOpen=1;showSheet(supportSheet)};
const supportSheet=()=>({title:t('cs_h'),body:`<div class="col" id="chatlist" style="min-height:100px;gap:8px"><div class="bubble dr">${esc(t('cs_r1'))}</div>${((supThread()||{}).msgs||[]).map(m=>`<div class="bubble ${m.from==='a'?'dr':'me'}">${m.from==='a'?`<b class="tiny" style="display:block;opacity:.7">${esc(t('cs_agent'))}</b>`:''}${esc(m.text)}</div>`).join('')}</div>`,
  foot:`<form data-f="csend" class="row" style="gap:8px"><div class="inp grow" style="min-height:48px"><input id="csmsg" maxlength="200" placeholder="${esc(t('chat_ph'))}" autocomplete="off"></div><button class="iconbtn" type="submit" style="background:var(--brand);color:#fff;border-color:var(--brand)">${ic('send','sm').replace('class="i sm"','class="i sm flip"')}</button></form>`,
  mount:()=>{const sb=$('.sheet .sb');if(sb)sb.scrollTop=sb.scrollHeight}});
F.csend=()=>{const v=val('csmsg');if(!v)return;const u=U(),M=mk();const th=M.support[u.id]||{id:u.id,user:u.id,name:u.name,phone:u.phone,role:u.mode==='driver'?'driver':'passenger',msgs:[],status:'open',created:Date.now()};th.msgs=[...(th.msgs||[]),{id:uid(),from:'u',text:v.slice(0,500),ts:Date.now()}].slice(-100);th.status='open';th.adminUnread=(th.adminUnread||0)+1;th.upd=Date.now();M.support[u.id]=th;saveNow();renderSheet()};
function supportSync(){const u=U();if(!u)return;const th=mk().support[u.id];if(!th)return;const last=(th.msgs||[]).slice(-1)[0];if(!last||last.from!=='a'||last.id===u.lastAgentMsg)return;u.lastAgentMsg=last.id;save();if(S.sheet===supportSheet){renderSheet();return}notify('offer','n_sup_t','n_sup_b',{m:last.text.slice(0,80)},{n:'help'})}
