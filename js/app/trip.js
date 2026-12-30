'use strict';
/* ================= STRINGS: TRIP ================= */
L({
t_finding:['Finding your driver…','آپ کا ڈرائیور تلاش ہو رہا ہے…'],t_finding_s:['Matching you with the nearest {v}','قریب ترین {v} سے ملایا جا رہا ہے'],
t_arr:['{n} arrives in {m}','{n} {m} میں پہنچے گا'],t_here:['Your driver has arrived','آپ کا ڈرائیور پہنچ گیا ہے'],t_here_s:['Share your PIN with the driver. Verifying…','ڈرائیور کو اپنا پن بتائیں۔ تصدیق ہو رہی ہے…'],
t_on:['Heading to {d}','{d} کی طرف روانہ'],t_left:['{km} · {m} left','{km} · {m} باقی'],t_rent:['Rental in progress','کرایہ جاری ہے'],t_rent_left:['{m} of rental left','کرائے کے {m} باقی'],
pin_l:['Trip PIN','ٹرپ پن'],pin_h:['Tell this PIN to your driver to start the trip','ٹرپ شروع کرنے کے لیے یہ پن اپنے ڈرائیور کو بتائیں'],
drv_l:['Your driver','آپ کا ڈرائیور'],trips_n:['{n} trips','{n} ٹرپس'],yrs:['{n} yrs','{n} سال'],
call:['Call','کال'],chat:['Chat','چیٹ'],sos:['SOS','ایس او ایس'],cancel_ride:['Cancel ride','رائیڈ منسوخ کریں'],share_trip:['Share trip','ٹرپ شیئر'],
cr1:['Changed my plan','پلان بدل گیا'],cr2:['Driver is too far','ڈرائیور بہت دور ہے'],cr3:['Wrong pickup location','غلط پک اپ لوکیشن'],cr4:['Waiting too long','انتظار بہت لمبا ہے'],cr5:['Booked by mistake','غلطی سے بُک ہو گئی'],
cancel_h:['Cancel this ride?','یہ رائیڈ منسوخ کریں؟'],cancel_fee_note:['Your driver is already waiting. A {f} cancellation fee applies.','آپ کا ڈرائیور انتظار کر رہا ہے۔ {f} منسوخی فیس لگے گی۔'],cancel_free:['Cancelling is free right now.','ابھی منسوخی مفت ہے۔'],cancel_why:['Why are you cancelling?','منسوخ کیوں کر رہے ہیں؟'],keep_ride:['Keep ride','رائیڈ رکھیں'],cancelled_toast:['Ride cancelled','رائیڈ منسوخ ہو گئی'],pick_reason:['Choose a reason','وجہ منتخب کریں'],
chat_h:['Chat with {n}','{n} سے چیٹ'],chat_ph:['Type a message','پیغام لکھیں'],chat_empty:['Say hello to your driver','ڈرائیور کو سلام کریں'],
q1:['I am at the pickup point','میں پک اپ پوائنٹ پر ہوں'],q2:['Please wait 2 minutes','براہِ کرم 2 منٹ انتظار کریں'],q3:['Please call me','براہِ کرم مجھے کال کریں'],q4:['Thank you','شکریہ'],
chat_r1:['On my way, see you soon.','میں آ رہا ہوں، جلد ملتے ہیں۔'],chat_r2:['Okay, no problem.','ٹھیک ہے، کوئی مسئلہ نہیں۔'],chat_r3:['I can see you. Almost there.','مجھے آپ نظر آ رہے ہیں۔ بس پہنچ گیا۔'],chat_r4:['Sure, I will call you.','جی ضرور، میں کال کرتا ہوں۔'],
call_h:['Calling {n}…','{n} کو کال ہو رہی ہے…'],call_on:['Connected','کال جاری'],call_demo:['Demo call: no real phone call is placed.','ڈیمو کال: کوئی حقیقی فون کال نہیں کی جاتی۔'],end_call:['End call','کال ختم کریں'],
chk_t:['Safety check','حفاظتی چیک'],chk_s:['Your trip is halfway. Are you okay?','آپ کا سفر آدھا ہو چکا ہے۔ کیا آپ ٹھیک ہیں؟'],im_safe:['I am safe','میں محفوظ ہوں'],get_help:['Get help','مدد لیں'],safe_sent:['Check-in sent. Glad you are safe.','چیک اِن بھیج دیا گیا۔ آپ کے محفوظ ہونے کی خوشی ہے۔'],
share_txt:['I am on a Smart Safe Ride.\nDriver: {d}\nVehicle: {v} ({p})\nTrip code: {c}\nTo: {to}','میں سمارٹ سیف رائیڈ پر ہوں۔\nڈرائیور: {d}\nگاڑی: {v} ({p})\nٹرپ کوڈ: {c}\nمنزل: {to}'],
share_txt_searching:['I am on a Smart Safe Ride.\nTrip code: {c}\nTo: {to}\nDriver is being matched now.','میں سمارٹ سیف رائیڈ پر ہوں۔\nٹرپ کوڈ: {c}\nمنزل: {to}\nڈرائیور تلاش ہو رہا ہے۔'],
share_trip_p:['Send this to someone you trust so they know where you are.','یہ کسی قابلِ اعتماد شخص کو بھیجیں تاکہ انہیں معلوم ہو آپ کہاں ہیں۔'],
copy_text:['Copy text','متن کاپی کریں'],copy_failed:['Could not copy — long-press the text to copy it','کاپی نہیں ہو سکا — متن کاپی کرنے کے لیے دبا کر رکھیں'],
auto_shared:['Trip shared with {n} emergency contact(s)','ٹرپ {n} ایمرجنسی رابطے کے ساتھ شیئر ہو گیا'],
n_drv_t:['Driver on the way','ڈرائیور روانہ ہو گیا'],n_drv_b:['{d} is arriving in a {v}. Trip PIN: {p}','{d} {v} میں آ رہا ہے۔ ٹرپ پن: {p}'],
n_arr_t:['Your driver has arrived','آپ کا ڈرائیور پہنچ گیا'],n_arr_b:['{d} is waiting at {a}.','{d} {a} پر انتظار کر رہا ہے۔'],
n_done_t:['Trip completed','ٹرپ مکمل'],n_done_b:['Total {a}. Tap to rate your ride.','کل {a}۔ رائیڈ ریٹ کرنے کے لیے ٹیپ کریں۔'],
n_cxl_t:['Ride cancelled','رائیڈ منسوخ'],n_cxl_b:['Your booking for {d} was cancelled.','{d} کی آپ کی بکنگ منسوخ ہو گئی۔'],
n_book_t:['Ride scheduled','رائیڈ شیڈول ہو گئی'],n_book_b:['Pickup {w} from {a}.','{a} سے پک اپ {w}۔'],
n_sched_t:['Your scheduled ride is starting','آپ کی شیڈول رائیڈ شروع ہو رہی ہے'],n_sched_b:['We are finding a driver now.','ہم ڈرائیور تلاش کر رہے ہیں۔'],
n_today_t:['Today\u2019s the day!','آج کا دن!'],n_today_b:['Your booking for {d} is today at {w}.','{d} کی آپ کی بکنگ آج {w} پر ہے۔'],
n_soon_t:['Your ride starts soon','آپ کی رائیڈ جلد شروع ہو گی'],n_soon_b:['{d} starts in about {m} min.','{d} تقریباً {m} منٹ میں شروع ہو گی۔'],
pin_ok:['PIN verified. Trip started.','پن کی تصدیق ہو گئی۔ ٹرپ شروع ہو گیا۔'],
tx_ride:['Ride payment','رائیڈ کی ادائیگی'],tx_ride_card:['Ride charged to your payment method','رائیڈ کی رقم آپ کے ادائیگی طریقے سے کٹی'],tx_tip:['Driver tip','ڈرائیور کو ٹِپ'],tx_fee:['Cancellation fee','منسوخی فیس'],tx_refund:['Booking refund','بکنگ ریفنڈ'],
rate_h:['Rate your ride','اپنی رائیڈ کو ریٹ کریں'],rate_q:['How was your ride with {n}?','{n} کے ساتھ آپ کی رائیڈ کیسی رہی؟'],
rate_1:['Terrible','بہت بُری'],rate_2:['Bad','بُری'],rate_3:['Okay','ٹھیک'],rate_4:['Good','اچھی'],rate_5:['Excellent','شاندار'],
tg_clean:['Clean vehicle','صاف گاڑی'],tg_safe:['Safe driving','محفوظ ڈرائیونگ'],tg_polite:['Polite driver','خوش اخلاق'],tg_ontime:['On time','بروقت'],tg_route:['Good route','اچھا روٹ'],tg_rude:['Rude behaviour','بدتمیزی'],tg_unsafe:['Unsafe driving','غیر محفوظ ڈرائیونگ'],tg_late:['Late arrival','دیر سے پہنچا'],tg_dirty:['Dirty vehicle','گندی گاڑی'],tg_detour:['Longer route','لمبا راستہ'],
tip_l:['Add a tip for {n}','{n} کے لیے ٹِپ دیں'],tip_none:['No tip','بغیر ٹِپ'],cmt_ph:['Tell us more (optional)','مزید بتائیں (اختیاری)'],submit:['Submit','جمع کرائیں'],skip:['Skip','چھوڑیں'],thanks_rate:['Thanks for your feedback','آپ کی رائے کا شکریہ'],paid_with:['Paid with {p}','ادائیگی: {p}'],err_rate:['Choose a star rating first','پہلے ستاروں سے ریٹنگ دیں'],
});
/* ================= TRIP CREATION ================= */
const AUTO_KINDS=['normal','luggage','women','van','pool'];
const newCode=()=>'SSR'+(100000+Math.floor(Math.random()*899999));
function makeTrip(d,q,status){
  const tr={id:uid(),kind:d.kind,status,from:d.from,to:d.to,stops:(d.stops||[]).map(s=>({...s})),veh:d.vehicle,km:+q.km.toFixed(1),min:q.min,fare:q.f,disc:q.disc,promo:q.disc?d.promo:null,planDisc:q.planDisc||0,rec:q.rec,adj:q.adj||0,total:q.total,pay:d.pay,luggage:{...d.luggage},note:d.note||'',ts:q.ts,created:Date.now(),phaseT:0,progress:0,code:newCode(),rating:null,chat:[],remind:d.remind||15};
  tr.pathB=routePath(tr.from,tr.stops,tr.to,tr.id);
  tr.searchDur=SEARCH_AUTO;tr.offers=[];tr.offerT=offerTimes(tr.adj);
  if(status==='scheduled')tr.confirmAt=Date.now()+3500+Math.random()*3000;
  return tr;
}
const isRental=tr=>tr.kind==='luxury_car'||tr.kind==='luxury_bike';
const SEARCH_AUTO=40;
function offerTimes(adj){const k=adj>0?.7:adj<0?1.5:1;return[2.5,6,10.5,16,24].map(x=>+(x*k).toFixed(1))}
function beginSearch(tr){tr.status='searching';tr.phaseT=0;tr.progress=0;tr.searchDur=SEARCH_AUTO;tr.offers=[];tr.offerT=offerTimes(tr.adj||0);save();ensureEngine();publishReq(tr)}
function addOffer(tr){
  if(!U().demoKey)return;
  const used=(tr.offers||[]).map(o=>o.drv.id).concat(tr.declined||[]);
  const fOK=womenOK(U());
  let pool=DRV.filter(d=>d.cat===tr.veh&&(!womenOnly(tr)||d.g==='f')&&(fOK||d.g!=='f')&&!used.includes(d.id));
  if(!pool.length)pool=DRV.filter(d=>(!womenOnly(tr)||d.g==='f')&&(fOK||d.g!=='f')&&!used.includes(d.id));if(!pool.length)return;
  const d={...pool[hash(tr.id+(tr.offerN||0))%pool.length]};
  if(tr.kind==='van'){const v=VANV.find(x=>x.k===tr.van);if(v){d.car=v.model;d.plate='VAN-'+(200+hash(d.id)%700)}}
  const n=tr.offerN=(tr.offerN||0)+1,low=(tr.adj||0)<0;
  const counter=(n===2||n===4||(low&&n===1));
  const price=counter?r5(tr.total*(1+(n===2?.12:.06)+(low?.05:0))):tr.total;
  const off={id:uid(),drv:d,price,eta:2+hash(d.id+n)%6,ts:Date.now(),counter};tr.offers.unshift(off);
  if(tr.offers.length>4)tr.offers.length=4;
  save();
  if(tr.autoMatch&&price<=tr.total){acceptBid(tr,off,true);const c0=cur();if(c0.n==='trip'||c0.n==='home')render();return}
  const c=cur();if(c.n==='trip'&&c.p.id===tr.id){if(!S.sheet)render()}else toast(t('bid_new',{d:dn(d),a:money(price)}),{nt:1,icon:'car',go:()=>go('trip',{id:tr.id})});
}
function autoMatch(tr){
  const mine=(tr.offers||[]).filter(o=>o.price<=tr.total).sort((a,b)=>a.eta-b.eta)[0];
  if(mine){acceptBid(tr,mine,true);return}
  if(!U().demoKey){tr.searchDur=tr.phaseT+20;publishReq(tr);return}
  assignDriver(tr);
}
function acceptBid(tr,o,auto){
  if(o.real){tr.realDrv=o.drvUid;tr.realOffer=o.mkey}
  tr.drv={...o.drv};const delta=o.price-tr.total;tr.adj=(tr.adj||0)+delta;tr.total=o.price;tr.offers=[];tr.acceptedBid=o.price;
  try{assignDriver(tr)}finally{tr.etaMin=o.eta;tr.arriveDur=10+o.eta*1.5;save();
    reqUpdate(tr.id,{status:'accepted',accOffer:o.real?o.mkey:'bot',accDrv:o.real?o.drvUid:null,pin:tr.pin})}
  toast(t(auto?'bid_auto':'bid_ok',{d:dn(o.drv),a:money(o.price)}),{icon:'check'});
}
A.bidAcc=d=>{const tr=activeTrip();if(!tr||tr.status!=='searching')return;const o=(tr.offers||[]).find(x=>x.id===d.id);if(!o)return;
  if(tr.pay==='wallet'&&U().wallet<o.price){toast(t('pay_low'),{icon:'alert'});return}acceptBid(tr,o,false);render()};
A.bidDec=d=>{const tr=activeTrip();if(!tr)return;const o=(tr.offers||[]).find(x=>x.id===d.id);if(!o)return;tr.offers=tr.offers.filter(x=>x!==o);tr.declined=(tr.declined||[]).concat(o.drv.id);if(!tr.offerT.length)tr.offerT.push(tr.phaseT+4);save();render()};
A.srAuto=()=>{const tr=activeTrip();if(!tr||tr.status!=='searching')return;tr.autoMatch=!tr.autoMatch;save();if(tr.autoMatch){const best=(tr.offers||[]).filter(o=>o.price<=tr.total).sort((a,b)=>a.eta-b.eta)[0];if(best){acceptBid(tr,best,true)}else{tr.searchDur=tr.phaseT+SEARCH_AUTO}}render()};
L({sr_auto_l:['Auto-accept offers at my fare','میرے کرایے پر پیشکش خودکار قبول کریں'],sr_auto_on:['On — the first driver at your fare is matched instantly','آن — آپ کے کرایے پر پہلا ڈرائیور فوراً میچ ہو گا'],sr_auto_off:['Off — you choose the driver yourself','بند — ڈرائیور آپ خود منتخب کریں'],rides_n:['{n} rides','{n} رائیڈز']});
A.srAdj=d=>{const tr=activeTrip();if(!tr||tr.status!=='searching')return;const rec=tr.rec!=null?tr.rec:tr.total-(tr.adj||0),b=adjBounds(rec);
  const n=(tr.adj||0)+(+d.v);if(n<b.min){toast(t('adj_min'),{icon:'info',ms:1600});return}if(n>b.max){toast(t('adj_max'),{icon:'info',ms:1600});return}
  tr.adj=n;tr.total=Math.max(0,rec+n);reqUpdate(tr.id,{fare:tr.total});
  /* drivers already quoted a price — their offers stay fixed; only new offers use the new fare */
  if(+d.v>0){tr.offerT=[tr.phaseT+1.6,...(tr.offerT||[])];toast(t('bid_raised',{a:money(tr.total)}),{icon:'bolt',ms:1600})}
  save();render()};
L({bid_new:['New offer: {d} · {a}','نئی پیشکش: {d} · {a}'],bid_ok:['Offer accepted — {d} is on the way ({a})','پیشکش قبول — {d} آ رہے ہیں ({a})'],bid_auto:['Matched with {d} at your fare ({a})','آپ کے کرائے پر {d} سے میچ ({a})'],bid_raised:['Fare raised to {a} — drivers notified','کرایہ {a} کر دیا — ڈرائیورز کو اطلاع دی گئی'],
sr_time:['Searching','تلاش جاری'],sr_auto:['Auto-match at your fare in {t}','{t} میں آپ کے کرائے پر خودکار میچ'],sr_offer:['Your offer','آپ کی پیشکش'],sr_hint:['Raise your fare to get offers faster. Drivers can accept or counter.','جلد پیشکشوں کے لیے کرایہ بڑھائیں۔ ڈرائیور قبول یا کاؤنٹر کر سکتے ہیں۔'],
sr_offers:['Driver offers','ڈرائیور پیشکشیں'],sr_wait:['Waiting for nearby drivers to respond…','قریبی ڈرائیورز کے جواب کا انتظار…'],bid_yours:['Your fare','آپ کا کرایہ'],bid_below:['{a} below your fare','آپ کے کرایے سے {a} کم'],bid_counter:['Counter +{a}','کاؤنٹر +{a}'],bid_accept:['Accept','قبول'],bid_decline:['Decline','مسترد'],eta_away:['{n} min away','{n} منٹ دور']});

A.bookGo=()=>{
  if(SSR_SYNC.st!=='on'||!navigator.onLine){toast('Reconnect before booking.',{icon:'alert'});return}
  const d=S.draft,u=U();if(!d||!d.vehicle)return;d.pay='cash';
  if(d.kind==='women'&&!(u.gender==='female'&&u.womenVerified)){showSheet(womenInfoSheet);return}
  if(d.when==='now'&&activeBlock())return;
  if(d.when==='later'){const ts=d.ts;if(!ts||ts<Date.now()+19*60000||ts>Date.now()+7*864e5+6e4){setErr('sched',t('err_when'));const e=$('#sched');if(e){e.focus();e.scrollIntoView({block:'center',behavior:'smooth'})}toast(t('err_when'),{icon:'alert'});return}}
  const q=quote(d);
  if(d.pay==='wallet'&&u.wallet<q.total){toast(t('pay_low'),{icon:'alert'});return}
  const later=d.when==='later';
  const b=$('#bookbtn');busy(b,true);
  {
    const tr=makeTrip(d,q,later?'scheduled':'searching');
    u.dueFee=0;u.trips.unshift(tr);addRecent(d.to);S.draft=null;
    if(tr.planDisc)planUse(tr);
    if(later){notify('ride','n_book_t','n_book_b',{w:whenLabel(tr.ts),a:tr.from},{n:'detail',id:tr.id},true);save();reset('activity');go('detail',{id:tr.id});toast(t('bk_created'),{icon:'check'})}
    else{beginSearch(tr);reset('home');go('trip',{id:tr.id})}
  }
};
L({bk_created:['Booking created — we are confirming your driver','بکنگ ہو گئی — ڈرائیور کی تصدیق ہو رہی ہے'],err_when:['Choose a time between 20 minutes and 7 days from now','اب سے 20 منٹ سے 7 دن کے اندر کا وقت منتخب کریں'],
n_conf_t:['Booking confirmed','بکنگ کنفرم'],n_conf_b:['{d} will pick you up {w} in a {v} ({p}).','{d} آپ کو {w} {v} ({p}) میں لیں گے۔'],
al_soon_h:['Your ride starts {c}','آپ کی رائیڈ {c} شروع ہو گی'],al_due_h:['Your booking starts now','آپ کی بکنگ ابھی شروع ہو رہی ہے'],al_view:['View booking','بکنگ دیکھیں'],al_snooze:['Snooze 5 min','5 منٹ بعد یاد دلائیں'],al_start:['Start ride now','ابھی رائیڈ شروع کریں'],al_dismiss:['Dismiss','ٹھیک ہے'],al_track:['Start & track','شروع کریں اور ٹریک کریں'],
al_kicker:['Booking reminder','بکنگ یاد دہانی'],al_snoozed:['We will remind you again in 5 minutes','ہم آپ کو 5 منٹ بعد دوبارہ یاد دلائیں گے'],al_auto:['A driver is being dispatched automatically at pickup time.','پک اپ کے وقت ڈرائیور خودکار طور پر روانہ ہو گا۔']});
A.dispatchNow=d=>{const tr=U().trips.find(x=>x.id===d.id);if(!tr)return;if(activeTrip()){toast(t('have_active'),{icon:'alert'});return}tr.ts=Date.now();beginSearch(tr);closeSheet();go('trip',{id:tr.id})};

/* ================= ENGINE ================= */
const inSea=p=>(p.x<8.4&&p.y>19.5)||p.y>27.4+(p.x-13)*.18;
function pickDriver(tr){
  const fOK=womenOK(U());
  let c=DRV.filter(d=>d.cat===tr.veh&&(!womenOnly(tr)||d.g==='f')&&(fOK||d.g!=='f'));
  if(!c.length&&womenOnly(tr))c=DRV.filter(d=>d.g==='f');
  const list=c.length?c:DRV.filter(d=>fOK||d.g!=='f');const d={...list[hash(tr.id)%list.length]};
  if(tr.kind==='van'){const v=VANV.find(x=>x.k===tr.van);if(v){d.car=v.model;d.plate='VAN-'+(200+hash(tr.id)%700)}}
  return d;
}
function confirmDriver(tr){
  if(!tr.drv&&!U().demoKey)return;
  if(!tr.drv)tr.drv=pickDriver(tr);
  tr.status='confirmed';tr.confirmedAt=Date.now();save();
  const d=tr.drv;
  notify('ride','n_conf_t','n_conf_b',{d:{en:d.en,ur:d.ur},w:whenLabel(tr.ts),v:d.car,p:d.plate},{n:'detail',id:tr.id});
  if(tr.kind==='community')commApproved(tr);
  const c=cur();if(['home','activity','detail'].includes(c.n))render();
}
function assignDriver(tr){
  if(!tr.drv)tr.drv=pickDriver(tr);
  tr.pin=String(1000+crypto.getRandomValues(new Uint32Array(1))[0]%9000);
  const eta=AUTO_KINDS.includes(tr.kind)?VEH[tr.veh].eta+hash(tr.id)%3:6;tr.etaMin=eta;
  const r=Math.max(1.4,eta*.5);let st=tr.realDrv&&tr.drv&&tr.drv.loc?{...tr.drv.loc}:null;
  for(let i=0;!tr.realDrv&&i<10&&!st;i++){const a=((hash(tr.id+'a')%360)+i*36)*Math.PI/180;const c={x:clamp(tr.from.x+Math.cos(a)*r,1,33),y:clamp(tr.from.y+Math.sin(a)*r,1,26)};if(!inSea(c))st=c}
  st=st||{x:tr.from.x,y:tr.from.y};
  tr.pathA=roadPath(st,tr.from,tr.id+'A');tr.arriveDur=10+eta*1.5;tr.ongoingDur=clamp(tr.km*3+12,20,42);
  if(!tr.pathB||tr.pathB.length<2)tr.pathB=routePath(tr.from,tr.stops||[],tr.to,tr.id);
  setStatus(tr,'arriving');
}
function setStatus(tr,st){
  tr.status=st;tr.phaseT=0;tr.progress=st==='arrived'?1:0;if(tr.poolLeader)poolPub(tr);
  const u=U(),c=cur(),onTrip=c.n==='trip'&&c.p.id===tr.id,d=tr.drv;
  if(st==='arriving')notify('ride','n_drv_t','n_drv_b',{d:{en:d.en,ur:d.ur},v:d.car,p:tr.pin},{n:'trip',id:tr.id},onTrip);
  if(st==='arrived')notify('ride','n_arr_t','n_arr_b',{d:{en:d.en,ur:d.ur},a:tr.from},{n:'trip',id:tr.id},onTrip);
  if(st==='ongoing'){toast(t('pin_ok'),{icon:'check'});if(u.prefs.autoShare&&u.contacts.length)setTimeout(()=>openShare(tr.id),1200)}
  /* a drawing error must never stop the caller from sending the ride update to the driver */
  save();if(onTrip||['home','activity','detail'].includes(c.n))try{render()}catch(e){console.error('[trip] render failed:',e)}
}
function settle(tr){
  const u=U();const amt=tr.total;
  if(tr.pay==='wallet'){const w=Math.min(u.wallet,amt);u.wallet-=w;addTx('out',w,'tx_ride');if(w<amt)tr.cashDue=amt-w}
  else if(tr.pay!=='cash')addTx('info',amt,'tx_ride_card');
  if(tr.promo&&!u.promoUsed.includes(tr.promo))u.promoUsed.push(tr.promo);
}
function finishTrip(tr){
  reqUpdate(tr.id,{status:'done'});
  tr.status='completed';tr.progress=1;tr.doneAt=Date.now();tr.liveShare=false;if(tr.poolLeader)poolPub(tr);
  if(!tr.prepaid)settle(tr);
  addRecent(tr.to);
  if(tr.kind==='monthly'&&tr.days)nextMonthlyTrip(tr);
  const c=cur(),onTrip=c.n==='trip'&&c.p.id===tr.id;
  notify('ride','n_done_t','n_done_b',{a:money(tr.total)},{n:'rate',id:tr.id},onTrip);
  save();
  if(onTrip){S.rate=null;S.stack.pop();go('rate',{id:tr.id})}else if(['home','activity','detail'].includes(c.n))render();
}
/* ---------- reminders & alerts ---------- */
function beep(){setTimeout(beep0,0)}
function beep0(){
  const u=U();if(u&&u.prefs.sound===false)return;
  try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ac=S.ac||(S.ac=new AC());if(ac.state==='suspended')ac.resume();
    [0,.22,.44].forEach((o,i)=>{const os=ac.createOscillator(),g=ac.createGain();os.type='sine';os.frequency.value=i===2?1175:880;g.gain.setValueAtTime(0,ac.currentTime+o);g.gain.linearRampToValueAtTime(.18,ac.currentTime+o+.02);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+o+.2);os.connect(g).connect(ac.destination);os.start(ac.currentTime+o);os.stop(ac.currentTime+o+.22)})}catch(e){}
}
function sysNotify(title,body){try{if('Notification' in window&&Notification.permission==='granted'&&document.hidden)new Notification(title,{body})}catch(e){}}
function bookingAlert(tr,kind){
  if(S.dlg&&S.alertTr&&S.alertTr!==tr.id){S.alertQ=S.alertQ||[];if(!S.alertQ.find(x=>x.id===tr.id))S.alertQ.push({id:tr.id,kind});return}
  S.alertTr=tr.id;S.alertKind=kind;S.dlgWide=true;beep();
  const mins=Math.max(1,Math.round((tr.ts-Date.now())/60000));
  const title=kind==='due'?t('al_due_h'):t('al_soon_h',{c:cdText(tr.ts)});
  sysNotify(t('app_name')+' — '+title,pn(tr.from)+' → '+(isRental(tr)?luxName(tr.item):pn(tr.to)));
  S.dlg=()=>{
    const x=U().trips.find(z=>z.id===S.alertTr);if(!x)return'';
    const m2=Math.max(1,Math.round((x.ts-Date.now())/60000));
    const auto=AUTO_KINDS.includes(x.kind);
    return `<div class="row start" style="gap:14px"><span class="ic lg warn" style="animation:pop .4s">${ic('bellring','lg')}</span><div class="grow"><div class="tiny b" style="color:var(--warn);letter-spacing:.06em">${esc(t('al_kicker').toUpperCase())}</div><h2 class="h2" style="margin-top:2px">${esc(S.alertKind==='due'?t('al_due_h'):t('al_soon_h',{c:cdText(x.ts)}))}</h2><div class="small muted">${esc(whenLabel(x.ts))} · <span class="cdown" data-cd="${x.ts}">${esc(cdText(x.ts))}</span></div></div></div>
     <div class="card flat" style="text-align:start"><div class="row"><span class="ic sm ${KIND[x.kind].gold?'gold':''}">${ic(KIND[x.kind].icon,'sm')}</span><div class="grow"><div class="b small">${esc(t(KIND[x.kind].l))}${vehLabel(x)?' · '+esc(vehLabel(x)):''}</div><div class="tiny muted">${esc(t('code_l'))} <span class="ltr">${esc(x.code)}</span></div></div><b>${money(x.total)}</b></div>
      <div class="div" style="margin:10px 0"></div><div class="rt sm">${routeRows(x)}</div>
      ${x.drv?`<div class="div" style="margin:10px 0"></div>${driverCard(x)}`:''}</div>
     ${auto&&S.alertKind!=='due'?`<div class="banner info" style="text-align:start">${ic('info','sm')}<div>${esc(t('al_auto'))}</div></div>`:''}
     <div class="col">${auto||(!isRental(x)&&x.kind!=='intercity')||(isRental(x)&&!x.selfDrive)?`<button class="btn" data-a="alStart">${ic('nav','sm')}${esc(t(auto?'al_start':'al_track'))}</button>`:''}
     <div class="btnrow"><button class="btn line" data-a="alView">${esc(t('al_view'))}</button><button class="btn line" data-a="alShare">${ic('share','sm')}${esc(t('share'))}</button></div>
     <div class="btnrow">${S.alertKind!=='due'?`<button class="btn ghost" data-a="alSnooze">${ic('snooze','sm')}${esc(t('al_snooze'))}</button>`:''}<button class="btn ghost" data-a="alDismiss">${esc(t('al_dismiss'))}</button></div></div>`;
  };
  renderSheet();
}
function alertClose(){S.dlg=null;S.alertTr=null;S.dlgWide=false;renderSheet();const nx=S.alertQ&&S.alertQ.shift();if(nx){const x=U().trips.find(z=>z.id===nx.id);if(x&&(x.status==='scheduled'||x.status==='confirmed'))setTimeout(()=>bookingAlert(x,nx.kind),250)}}
A.alView=()=>{const id=S.alertTr;alertClose();go('detail',{id})};
A.alShare=()=>{const id=S.alertTr;alertClose();openShare(id)};
A.alSnooze=()=>{const x=U().trips.find(z=>z.id===S.alertTr);if(x){x.snoozeUntil=Date.now()+5*60000;x.alerted=false;save()}alertClose();toast(t('al_snoozed'),{icon:'snooze'})};
A.alDismiss=()=>alertClose();
A.alStart=()=>{const x=U().trips.find(z=>z.id===S.alertTr);alertClose();if(!x)return;if(AUTO_KINDS.includes(x.kind))A.dispatchNow({id:x.id});else A.trackTrip({id:x.id})};
A.testAlert=d=>{const x=U().trips.find(z=>z.id===d.id);if(x)bookingAlert(x,'remind')};
/* ---------- tick ---------- */
function tripTick(){if(document.hidden&&(S.hidT=(S.hidT||0)+1)%4)return;
  const u=U();if(!u){return}
  const now=Date.now(),dt=Math.min(1,(now-(S.lastTick||now))/1000);S.lastTick=now;
  for(const s of u.trips){
    if(s.status==='scheduled'&&s.confirmAt&&now>=s.confirmAt&&s.ts>now){s.confirmAt=0;confirmDriver(s)}
    if((s.status==='scheduled'||s.status==='confirmed')&&s.ts){
      const left=s.ts-now;
      if(left>0&&!s.alerted&&left<=(s.remind||15)*60000&&(!s.snoozeUntil||now>=s.snoozeUntil)){s.alerted=true;save();notify('ride','n_soon_t','n_soon_b',{d:tripTitle(s).replace(/<[^>]+>/g,''),m:Math.max(1,Math.round(left/60000))},{n:'detail',id:s.id},true);bookingAlert(s,'remind')}
      if(left<=0){
        if(AUTO_KINDS.includes(s.kind)&&!activeTrip()){beginSearch(s);s.autoMatch=true;notify('ride','n_sched_t','n_sched_b',{},{n:'trip',id:s.id});if(S.alertTr===s.id)alertClose();const c=cur();if(['home','activity','detail'].includes(c.n))render()}
        else if(!s.dueAlerted&&left>-3600000){s.dueAlerted=true;save();bookingAlert(s,'due')}
      }
    }
  }
  if(now-(S.lastReminderCheck||0)>20000){
    S.lastReminderCheck=now;planCheck();
    for(const s of u.trips){
      if(!(s.status==='scheduled'||s.status==='confirmed')||!s.ts||s.ts<now)continue;
      if(!s.remindedDay&&sameDay(s.ts,now)&&s.ts-now>(s.remind||15)*60000){s.remindedDay=true;save();notify('ride','n_today_t','n_today_b',{d:tripTitle(s).replace(/<[^>]+>/g,''),w:fmtTime(s.ts)},{n:'detail',id:s.id},true)}
    }
  }
  if(now-(S.lastCd||0)>=1000){S.lastCd=now;$$('[data-cd]').forEach(el=>{el.textContent=cdText(+el.dataset.cd)})}
  const tr=activeTrip();if(!tr)return;
  tr.phaseT=(tr.phaseT||0)+dt;
  if(tr.realDrv){applyRide(tr);if(activeTrip()===tr)paintTrip(tr);if(now-(S.lastSave||0)>1500){S.lastSave=now;save()}return}
  if(tr.status==='searching'&&tr.poolPhase){if(now-(S.lastPool||0)>700){S.lastPool=now;poolTick(tr)}if(tr.poolPhase){const pt=$('#pooltime');if(pt)pt.textContent=durClock(Math.max(0,(now-(tr.matchAt||now))/1000));return}}
  if(tr.status==='searching'&&now-(S.lastMro||0)>800){S.lastMro=now;mergeRealOffers(tr)}
  if(tr.status==='searching'){if(!tr.offers)tr.offers=[];if(!tr.offerT)tr.offerT=offerTimes(tr.adj||0);if(tr.offerT.length&&tr.phaseT>=tr.offerT[0]){tr.offerT.shift();addOffer(tr);if(!tr.offerT.length&&(tr.offerN||0)<12)tr.offerT.push(tr.phaseT+8)}if(activeTrip()===tr&&tr.status==='searching'&&tr.autoMatch&&tr.phaseT>=(tr.searchDur||SEARCH_AUTO))autoMatch(tr)}
  else if(tr.status==='arriving'){tr.progress=clamp(tr.phaseT/tr.arriveDur,0,1);if(tr.progress>=1)setStatus(tr,'arrived')}
  else if(tr.status==='arrived'){if(tr.phaseT>=6)setStatus(tr,'ongoing')}
  else if(tr.status==='ongoing'){
    tr.progress=clamp(tr.phaseT/tr.ongoingDur,0,1);
    if(!tr.chk&&tr.progress>.5&&u.prefs.safety!==false){tr.chk='show';const c=cur();if(c.n==='trip'&&c.p.id===tr.id)render()}
    if(tr.progress>=1)finishTrip(tr);
  }
  if(activeTrip()===tr)paintTrip(tr);
  if(now-(S.lastSave||0)>1500){S.lastSave=now;save()}
}
function nextMonthlyTrip(tr){const u=U();const n={...tr,id:uid(),status:'confirmed',ts:nextOcc(tr.days,tr.time),created:Date.now(),code:newCode(),rating:null,chat:[],phaseT:0,progress:0,pin:null,pathA:null,alerted:false,dueAlerted:false,remindedDay:false,doneAt:null,tip:0,sharedWith:[],liveShare:false};u.trips.unshift(n);const p=u.monthlyPosts.find(x=>x.id===tr.postId);if(p)p.bookingId=n.id}
function ensureEngine(){if(!S.timers.eng)S.timers.eng=setInterval(tripTick,250)}
function subPath(path,f){
  const tot=polyLen(path);const pts=[{x:path[0].x,y:path[0].y}];let d=clamp(f,0,1)*tot;
  for(let i=1;i<path.length;i++){const s=dist(path[i-1],path[i]);if(d>=s){pts.push({x:path[i].x,y:path[i].y});d-=s}else{const u=s?d/s:0;pts.push({x:path[i-1].x+(path[i].x-path[i-1].x)*u,y:path[i-1].y+(path[i].y-path[i-1].y)*u});break}}
  return pts;
}
function tripGeom(tr){
  if(tr.status==='arriving'||tr.status==='arrived')return{path:tr.pathA,f:tr.status==='arrived'?1:tr.progress};
  if(tr.status==='ongoing')return{path:tr.pathB,f:tr.progress};
  return null;
}
function liveRemain(tr){const l=tr&&tr.driverLoc;if(!l||Date.now()-(l.ts||0)>30000)return null;const target=tr.status==='arriving'||tr.status==='arrived'?tr.from:tr.to;if(!target)return null;const r=liveRoute(l,target);return r?{km:r.km,min:Math.max(1,Math.ceil(r.min))}:{km:Math.max(.1,dist(l,target)*1.25),min:Math.max(1,Math.ceil(dist(l,target)*2.8))}}
function tripEta(tr){
  const lr=liveRemain(tr);if(lr)return lr.min;
  if(tr.status==='arriving')return Math.max(1,Math.ceil(tr.etaMin*(1-tr.progress)));
  if(tr.status==='ongoing')return Math.max(1,Math.ceil(tr.min*(1-tr.progress)));
  return 0;
}
function paintTrip(tr){
  const c=cur();if(c.n!=='trip'||c.p.id!==tr.id)return;
  if(tr.status==='searching'){const a=$('#srtime');if(a)a.textContent=durClock(tr.phaseT)}
  const g=tripGeom(tr);
  if(g&&g.path){const p=tr.driverLoc&&Date.now()-(tr.driverLoc.ts||0)<30000?{x:tr.driverLoc.x,y:tr.driverLoc.y,a:tr.driverLoc.heading||0}:pointAt(g.path,g.f);const car=$('#carg');if(car)car.setAttribute('transform',`translate(${p.x} ${p.y})`+(car.dataset.k?` scale(${car.dataset.k})`:''));const r=$('#cargr');if(r)r.setAttribute('transform',`rotate(${p.a+90})`);
    if(tr.status==='ongoing'){const dl=$('#doneline');if(dl)dl.setAttribute('points',subPath(g.path,g.f).map(q=>q.x+','+q.y).join(' '))}}
  const e=$('#eta');if(e)e.textContent=etaText(tr);
  const s=$('#etasub');if(s)s.textContent=etaSub(tr);
  const em=$('#etamin');if(em)em.textContent=tripEta(tr);const np=$('.tl .ts.nextp');if(np)np.style.setProperty('--p',Math.round(tr.progress*100));
}
function etaText(tr){
  if(tr.status==='arriving')return t('t_arr',{n:LANG==='ur'?tr.drv.ur:tr.drv.en,m:durTxt(tripEta(tr))});
  if(tr.status==='arrived')return t('t_here');
  if(tr.status==='ongoing')return isRental(tr)?t('t_rent'):t('t_on',{d:pn(tr.to)});
  return t('t_finding');
}
function etaSub(tr){
  if(tr.kind==='pool'){const e=poolNext(tr);if(e)return t(e.type==='pick'?'pool_next_pick':'pool_next_drop',{n:e.c.name,p:pn(PL[e.type==='pick'?e.c.pick:e.c.drop])})}
  if(tr.status==='ongoing'){const m=tripEta(tr),lr=liveRemain(tr);return isRental(tr)?t('t_rent_left',{m:durTxt(lr?lr.min:tr.min*(1-tr.progress)||1)}):t('t_left',{km:t('km',{n:(lr?lr.km:tr.km*(1-tr.progress)).toFixed(1)}),m:durTxt(m)})}
  if(tr.status==='arrived')return t('t_here_s');
  return '';
}
function routeRows(x){
  if(isRental(x))return `<div class="rw"><span class="dt"></span><div class="grow small b ell">${esc(pn(x.from))}</div></div><div class="rw"><span class="sq"></span><div class="grow small muted ell">${esc(t('hourly_rt',{h:x.hrs===24?t('full_day'):t('hrs_n',{n:x.hrs})}))}</div></div>`;
  if(x.kind==='intercity')return `<div class="rw"><span class="dt"></span><div class="grow small b">${esc(x.cityFrom)}</div></div><div class="rw"><span class="sq"></span><div class="grow small b">${esc(x.cityTo)}</div></div>`;
  return `<div class="rw"><span class="dt"></span><div class="grow small b ell">${esc(pn(x.from))}</div></div>${(x.stops||[]).map((s,i)=>`<div class="rw"><span class="sn">${i+1}</span><div class="grow small ell">${esc(pn(s))}${s.type?` <span class="tiny muted">· ${esc(t(s.type==='pickup'?'stop_pick':'stop_drop'))}</span>`:''}</div></div>`).join('')}<div class="rw"><span class="sq"></span><div class="grow small b ell">${esc(pn(x.to))}</div></div>`;
}
L({hourly_rt:['Hourly rental · {h}','گھنٹہ وار کرایہ · {h}']});
/* ================= TRIP SCREEN ================= */
function tripMapHTML(tr,key='trip'){
  const ongo=tr.status==='ongoing',pre=tr.status==='arriving'||tr.status==='arrived';
  const route=pre?tr.pathA:tr.pathB;let marks=[];let pts=route.slice();
  marks.push({kind:'from',x:tr.from.x,y:tr.from.y});
  if(!pre){(tr.stops||[]).forEach((s,i)=>marks.push({kind:'stop',n:i+1,x:s.x,y:s.y}));if(tr.co)poolEvents(tr).forEach((e,i)=>{const p=PL[e.type==='pick'?e.c.pick:e.c.drop];marks.push({kind:'stop',n:i+1,x:p.x,y:p.y})});if(!isRental(tr))marks.push({kind:'to',x:tr.to.x,y:tr.to.y})}
  if(tr.status==='searching'){marks.push(...nearVeh(tr.from,tr.veh||tr.vehicle,8));pts=[{x:tr.from.x-2.5,y:tr.from.y-2},{x:tr.from.x+2.5,y:tr.from.y+2},...route]}
  const g=tripGeom(tr);let done=null;
  if(g){const p=tr.driverLoc&&Date.now()-(tr.driverLoc.ts||0)<30000?{x:tr.driverLoc.x,y:tr.driverLoc.y,a:tr.driverLoc.heading||0}:pointAt(g.path,g.f);marks.push({kind:'minicar',id:'carg',vt:vtOf(tr.veh||'go'),x:p.x,y:p.y,a:p.a,live:!!tr.driverLoc});pts.push(p);if(ongo)done=subPath(g.path,g.f)}
  return mapBox({pts,route,done,marks,aspect:1.5,cw:420,pad:.3,minW:6,flow:tr.status!=='searching'},'','height:100%',key);
}
function driverCard(tr,actions){
  const d=tr.drv;if(!d)return '';
  return `<div class="row" style="gap:12px"><span class="avatar" ${d.av?`style="background-image:url(${d.av})"`:''}>${d.av?'':esc(initials(dn(d)))}</span><div class="grow"><div class="b ell">${esc(dn(d))}</div><div class="small muted row" style="gap:6px">${stars(d.r).replace(/<svg.*<\/svg>/,starSVG)}<span>${rFmt(d.r)} · ${esc(t('trips_n',{n:NUM(d.n)}))}</span></div></div><span class="vthumb" style="background-image:url(${VASSET[d.cat]||VASSET.go});background-size:contain;background-repeat:no-repeat" role="img" aria-label="${esc(vn(d.cat||'go'))}"></span><div style="text-align:end;min-width:0"><div class="b small ell">${esc(d.car)}</div><span class="ltr badge gray" style="margin-top:2px">${esc(d.plate)}</span></div></div>${actions?`<div class="btnrow mt12"><button class="btn sm sec2" data-a="callDrvT" data-id="${tr.id}" style="flex:1">${ic('phone','sm')}${esc(t('call'))}</button><button class="btn sm sec2" data-a="chatDrvT" data-id="${tr.id}" style="flex:1">${ic('msg','sm')}${esc(t('chat'))}</button></div>`:''}`;
}
function tripSteps(tr){
  const order=['searching','arriving','arrived','ongoing'],i=order.indexOf(tr.status);
  const lab=['ts_find','ts_arr','ts_here','ts_ride'];
  return `<div class="tl mt12">${order.map((s,k)=>`<div class="ts ${k<i?'done':k===i?'cur':''} ${k===i+1&&tr.status==='arriving'?'nextp':''}" ${k===i+1&&tr.status==='arriving'?`style="--p:${Math.round(tr.progress*100)}"`:''}><i>${k<i?ic('check','xs'):''}</i><span>${esc(t(lab[k]))}</span></div>`).join('')}</div>`;
}
L({min_l:['min','منٹ'],ts_find:['Matching','میچنگ'],ts_arr:['On the way','راستے میں'],ts_here:['Arrived','پہنچ گیا'],ts_ride:['On trip','سفر میں'],live_with:['Live link active','لائیو لنک فعال ہے'],fare_final:['Final fare','حتمی کرایہ']});
SC.trip=(p)=>{
  const u=U(),tr=u.trips.find(x=>x.id===p.id);if(!tr||!ACTIVE.includes(tr.status)){return{html:'<div class="scr"></div>',mount:()=>setTimeout(()=>{if(cur().n==='trip'){S.stack.pop();if(!S.stack.length)S.stack=[{n:'home',p:{}}];render()}},0)}}
  const st=tr.status,pre=st==='arriving'||st==='arrived';
  let panel='';
  const fareRow=`<div class="row between mt12"><span class="small muted">${esc(t('fare_final'))} · ${esc(payInfo(u,tr.pay).name)}</span><b>${money(tr.total)}</b></div>`;
  if(st==='searching'&&tr.poolPhase){panel=poolMatchPanel(tr)+`<div class="card flat mt12"><div class="rt sm">${routeRows(tr)}</div>${fareRow}</div><div class="btnrow mt12"><button class="btn bad" data-a="cancelSheet">${esc(t('cancel_ride'))}</button></div>`}
  else if(st==='searching'){
    const rec=tr.rec!=null?tr.rec:tr.total-(tr.adj||0),bnd=adjBounds(rec),offers=tr.offers||[];
    panel=`<div class="row" style="gap:14px"><div class="radar sm"><i></i><i></i><i></i><div class="core">${ic(tr.kind==='van'?'van':'car','sm')}</div></div><div class="grow"><h2 class="h3">${esc(t('t_finding'))}</h2><div class="small muted">${esc(vehLabel(tr)||t('cat_normal'))} · ${esc(t('sr_time'))} <b class="num" id="srtime" style="color:var(--brand-text)">${durClock(tr.phaseT||0)}</b></div>${tr.kind==='women'?`<div class="tiny" style="color:#C8246E">${ic('woman','xs')} ${esc(t('wr_match'))}</div>`:''}</div></div>
      <button class="row card flat mt12" data-a="srAuto" role="switch" aria-checked="${!!tr.autoMatch}" style="width:100%;text-align:start;padding:12px 14px"><span class="ic sm ${tr.autoMatch?'ok':'plain'}">${ic('bolt','sm')}</span><div class="grow"><div class="b small">${esc(t('sr_auto_l'))}</div><div class="tiny muted" id="srauto">${esc(tr.autoMatch?t('sr_auto_on'):t('sr_auto_off'))}</div></div><span class="sw ${tr.autoMatch?'on':''}"></span></button>
      <div class="fareadj mt12"><div class="row between"><div><div class="b">${esc(t('sr_offer'))}</div><div class="tiny muted">${esc(t('offer_rec',{a:money(rec)}))}</div></div>${tr.adj>0?`<span class="badge ok">${ic('bolt','xs')}${esc(t('fx_fast'))}</span>`:tr.adj<0?`<span class="badge warn">${esc(t('fx_slow'))}</span>`:`<span class="badge gray">${esc(t('fx_fair'))}</span>`}</div>
       <div class="row mt8" style="justify-content:center;gap:14px"><button class="fbtn" data-a="srAdj" data-v="-10" ${(tr.adj||0)-10<bnd.min?'disabled':''} aria-label="−10">${ic('minus')}</button><div class="fv">${money(tr.total)}</div><button class="fbtn" data-a="srAdj" data-v="10" ${(tr.adj||0)+10>bnd.max?'disabled':''} aria-label="+10">${ic('plus')}</button></div>
       <div class="chips mt8" style="justify-content:center">${[20,50,100].map(v=>`<button class="chip" data-a="srAdj" data-v="${v}" ${(tr.adj||0)+v>bnd.max?'disabled style="opacity:.4"':''}>+${money(v)}</button>`).join('')}</div>
       <div class="tiny muted center mt8">${esc(t('sr_hint'))}</div></div>
      ${tr.kind==='pool'?poolBanner(tr):''}<div class="sec" style="margin-top:16px"><h2>${esc(t('sr_offers'))}</h2>${offers.length?`<span class="badge">${offers.length}</span>`:''}</div>
      ${offers.length?offers.map(o=>`<div class="bidcard"><div class="row"><span class="avatar sm" ${o.drv.av?`style="background-image:url(${o.drv.av})"`:''}>${o.drv.av?'':esc(initials(dn(o.drv)))}</span><div class="grow"><div class="b small ell">${esc(dn(o.drv))}${o.real?` <span class="badge solid" style="padding:0 6px;font-size:10px">${esc(t('drv_app'))}</span>`:''}${tr.kind==='women'?` <span class="badge" style="background:#FDE7F1;color:#C8246E;padding:0 6px">${ic('woman','xs')}</span>`:''}</div><div class="tiny muted ell">★ ${rFmt(o.drv.r)} · ${esc(t('rides_n',{n:NUM(o.drv.n||0)}))}</div><div class="tiny muted ell">${esc(o.drv.car)} · <span class="ltr">${esc(o.drv.plate)}</span></div></div><div style="text-align:end"><div class="b" style="font-size:17px">${money(o.price)}</div><div class="tiny muted">${esc(t('eta_away',{n:o.eta}))}</div></div></div>
        <div class="row between mt8"><span class="badge ${o.price>tr.total?'warn':'ok'}">${o.price>tr.total?esc(t('bid_counter',{a:money(o.price-tr.total)})):o.price<tr.total?esc(t('bid_below',{a:money(tr.total-o.price)})):esc(t('bid_yours'))}</span><div class="row" style="gap:6px"><button class="btn xs line" data-a="bidDec" data-id="${o.id}">${esc(t('bid_decline'))}</button><button class="btn xs ${o.price>tr.total?'':'ok'}" data-a="bidAcc" data-id="${o.id}">${ic('check','xs')}${esc(t('bid_accept'))} · ${money(o.price)}</button></div></div></div>`).join('')
        :`<div class="card flat center small muted row" style="justify-content:center;gap:8px"><span style="width:14px;height:14px;border:2px solid var(--brand);border-top-color:transparent;border-radius:50%;display:inline-block;animation:spin .8s linear infinite"></span>${esc(t('sr_wait'))}</div>`}
      <div class="card flat mt12"><div class="rt sm">${routeRows(tr)}</div>${fareRow}</div>
      <div class="btnrow mt12"><button class="btn line" data-a="shareTrip" data-id="${tr.id}">${ic('share','sm')}${esc(t('share_trip'))}</button><button class="btn bad" data-a="cancelSheet">${esc(t('cancel_ride'))}</button></div>`;
  }else{
    const pin=`<div class="card flat" style="background:var(--tint);border-color:var(--tint2)"><div class="row between wrapr"><div class="grow"><div class="b small" style="color:var(--brand-text)">${esc(t('pin_l'))}</div><div class="tiny muted">${esc(t('pin_h'))}</div></div><div class="pin">${tr.pin.split('').map(x=>`<b>${x}</b>`).join('')}</div></div></div>`;
    panel=`<div class="triphead"><div class="grow"><div class="h3 ell" id="eta">${esc(etaText(tr))}</div><div class="small muted ell" id="etasub">${esc(etaSub(tr))}</div></div>${st==='arrived'?`<div class="etapill ok">${ic('check','sm')}<span>${esc(t('ts_here'))}</span></div>`:`<div class="etapill"><b id="etamin">${tripEta(tr)}</b><span>${esc(t('min_l'))}</span></div>`}</div>
      ${tr.liveShare?`<div class="mt8"><span class="badge ok live"><span class="bdot"></span>${esc(t('live_with',{n:Math.max(1,(tr.sharedWith||[]).length)}))}</span></div>`:''}
      ${tripSteps(tr)}
      ${pre?`<div class="mt12">${pin}</div>`:''}
      ${tr.chk==='show'?`<div class="banner warn mt12" role="alert">${ic('shield','sm')}<div class="grow"><b>${esc(t('chk_t'))}</b><div>${esc(t('chk_s'))}</div><div class="row mt8" style="gap:8px"><button class="btn sm" data-a="chkOk">${esc(t('im_safe'))}</button><button class="btn sm bad" data-a="chkHelp">${esc(t('get_help'))}</button></div></div></div>`:''}
      <div class="div"></div>${tr.kind==='women'?`<div class="banner ok" style="margin-bottom:10px">${ic('shield','sm')}<div>${esc(t('women_trip_safe'))}</div></div>`:''}${tr.kind==='pool'?poolCard(tr):''}${driverCard(tr)}
      <div class="qa mt16"><button data-a="callDrv">${ic('phone','sm')}${esc(t('call'))}</button><button data-a="chatDrv">${ic('msg','sm')}${esc(t('chat'))}</button><button data-a="shareTrip" data-id="${tr.id}">${ic('share','sm')}${esc(t('share_trip'))}</button><button class="bad" data-a="sosOpen">${ic('alert','sm')}${esc(t('sos'))}</button></div>
      <div class="card flat mt12"><div class="rt sm">${routeRows(tr)}</div>${fareRow}</div>
      ${st!=='ongoing'?`<button class="btn ghost mt8" data-a="cancelSheet" style="color:var(--bad)">${esc(t('cancel_ride'))}</button>`:''}`;
  }
  return{html:`<div class="scr split"><div class="mapcol" style="position:relative;flex:1;min-height:170px">${tripMapHTML(tr)}<div style="position:absolute;top:12px;inset-inline-start:12px;inset-inline-end:12px;display:flex;justify-content:space-between;z-index:3;pointer-events:none"><button class="iconbtn" data-a="tripHome" aria-label="${esc(t('back'))}" style="box-shadow:var(--sh2);pointer-events:auto">${ic('back','flip')}</button><button class="iconbtn" data-a="nav" data-to="safety" aria-label="${esc(t('safety'))}" style="box-shadow:var(--sh2);color:var(--ok);pointer-events:auto">${ic('shield')}</button></div></div>
   <div class="panecol scroll" style="flex:none;max-height:64%;padding-top:16px;background:var(--surface);border-radius:26px 26px 0 0;margin-top:-22px;position:relative;box-shadow:0 -10px 30px rgba(22,12,40,.14);padding-inline:18px">${panel}</div></div>`};
};
A.tripHome=()=>{S.navDir='back';S.stack=[{n:'home',p:{}}];render()};
A.chkOk=()=>{const tr=activeTrip();if(tr){tr.chk='done';save();render();toast(t('safe_sent'),{icon:'shield'})}};
A.chkHelp=()=>{const tr=activeTrip();if(tr){tr.chk='done';save();render()}A.sosOpen()};

/* ================= SHARE TRIP ================= */
L({sh_modal_h:['Share trip','ٹرپ شیئر کریں'],sh_link:['Tracking link','ٹریکنگ لنک'],sh_copy_link:['Copy link','لنک کاپی کریں'],sh_more:['More','مزید'],sh_wa:['WhatsApp','واٹس ایپ'],sh_sms:['SMS','ایس ایم ایس'],sh_mail:['Email','ای میل'],sh_comm:['Community','کمیونٹی'],
sh_contacts:['Send to emergency contacts','ایمرجنسی رابطوں کو بھیجیں'],sh_send_sel:['Send to {n} selected','{n} منتخب کو بھیجیں'],sh_sent_ok:['Trip shared with {n} contact(s)','ٹرپ {n} رابطوں کے ساتھ شیئر ہو گیا'],sh_sent_at:['Sent {t}','بھیجا گیا {t}'],sh_pick_ct:['Select at least one contact','کم از کم ایک رابطہ منتخب کریں'],
sh_live:['Share live location','لائیو لوکیشن شیئر کریں'],sh_live_s:['Contacts can follow the car until the trip ends','ٹرپ ختم ہونے تک رابطے گاڑی کو دیکھ سکتے ہیں'],sh_live_on:['Live sharing turned on','لائیو شیئرنگ آن'],sh_live_off:['Live sharing turned off','لائیو شیئرنگ بند'],
sh_opening:['Opening {c}…','{c} کھل رہا ہے…'],sh_pick_comm:['Share to a community','کمیونٹی میں شیئر کریں'],sh_comm_none:['Join a community first to share trips there','ٹرپ شیئر کرنے کے لیے پہلے کمیونٹی جوائن کریں'],sh_comm_ok:['Shared in {n}','{n} میں شیئر ہو گیا'],open_chat:['Open chat','چیٹ کھولیں'],
sh_txt_h:['🚗 Smart Safe Ride — {s}','🚗 سمارٹ سیف رائیڈ — {s}'],sh_txt_code:['Booking: {c}','بکنگ: {c}'],sh_txt_when:['When: {w}','وقت: {w}'],sh_txt_from:['From: {p}','سے: {p}'],sh_txt_stop:['Stop {n}: {p}','اسٹاپ {n}: {p}'],sh_txt_to:['To: {p}','تک: {p}'],sh_txt_drv:['Driver: {d} · {v} ({p})','ڈرائیور: {d} · {v} ({p})'],sh_txt_fare:['Fare: {a}','کرایہ: {a}'],sh_txt_track:['Track live: {l}','لائیو ٹریک: {l}'],sh_txt_map:['Car is here now: {l}','گاڑی ابھی یہاں ہے: {l}'],
sh_no_drv:['Driver: being assigned','ڈرائیور: تفویض ہو رہا ہے'],no_contacts_sh:['Add emergency contacts to share with one tap.','ایک ٹیپ میں شیئر کرنے کے لیے ایمرجنسی رابطے شامل کریں۔']});
const shareLink=tr=>tr.liveShare&&tr.shareToken?location.origin+location.pathname+'#track='+tr.shareToken:'';
function tripNowLL(tr){const p=tr.driverLoc&&Date.now()-(tr.driverLoc.ts||0)<30000?tr.driverLoc:(()=>{const g=tripGeom(tr);return g&&g.path&&g.path.length?pointAt(g.path,g.f||0):(tr.status==='ongoing'?tr.to:tr.from)})();return p&&p.x!=null?ptLL(p):null}
function shareMsg(tr){
  const L2=[t('sh_txt_h',{s:t(BST[bState(tr)].l)}),t('sh_txt_code',{c:tr.code}),t('sh_txt_when',{w:whenLabel(tr.ts)})];
  if(tr.kind==='intercity'){L2.push(t('sh_txt_from',{p:tr.cityFrom}),t('sh_txt_to',{p:tr.cityTo}))}
  else{L2.push(t('sh_txt_from',{p:pn(tr.from)}));(tr.stops||[]).forEach((s,i)=>L2.push(t('sh_txt_stop',{n:i+1,p:pn(s)})));L2.push(isRental(tr)?t('hourly_rt',{h:tr.hrs===24?t('full_day'):t('hrs_n',{n:tr.hrs})}):t('sh_txt_to',{p:pn(tr.to)}))}
  L2.push(tr.drv?t('sh_txt_drv',{d:dn(tr.drv),v:tr.drv.car,p:tr.drv.plate}):t('sh_no_drv'));
  L2.push(t('sh_txt_fare',{a:money(tr.total)}));if(shareLink(tr))L2.push(t('sh_txt_track',{l:shareLink(tr)}));{const ll=tripNowLL(tr);if(ll&&['arriving','arrived','ongoing'].includes(tr.status))L2.push(t('sh_txt_map',{l:'https://www.google.com/maps/search/?api=1&query='+ll.lat.toFixed(6)+','+ll.lng.toFixed(6)}))}
  return L2.join('\n');
}
function openShare(id){S.shareId=id;S.shareSel=null;showSheet(shareSheet)}
/* public live view for people you share the trip with (opens without signing in) */
L({trk_h:['Live trip','لائیو ٹرپ'],trk_nf_h:['Trip not found','ٹرپ نہیں ملا'],trk_nf_s:['This trip has ended or the link is not correct. Ask the rider to share it again.','یہ ٹرپ ختم ہو چکا ہے یا لنک درست نہیں۔ مسافر سے دوبارہ شیئر کرنے کو کہیں۔'],trk_rider:['{n} is riding with Smart Safe Ride','{n} سمارٹ سیف رائیڈ کے ساتھ سفر کر رہی/رہے ہیں'],trk_upd:['Updated {t}','{t} اپڈیٹ ہوا'],trk_gmaps:['Open in Google Maps','گوگل میپس میں کھولیں'],trk_police:['Call Police 15','پولیس 15 کال کریں'],trk_eta:['Arrives in about {n} min','تقریباً {n} منٹ میں پہنچے گی'],trk_live:['Live','لائیو'],trk_note:['This page updates by itself every few seconds while the trip is running.','ٹرپ کے دوران یہ صفحہ ہر چند سیکنڈ میں خود اپڈیٹ ہوتا ہے۔']});
function watchSharedTrip(code){
  if(S.tracking===code)return;
  S.tracking=code;S.trackHit=null;clearTimeout(S.timers.trk);
  const update=async()=>{
    if(cur().n!=='track'||cur().p.code!==code){if(S.tracking===code)S.tracking=null;return}
    try{
      const r=await fetch('/api/track',{method:'POST',headers:{'content-type':'application/json','x-ssr':'1'},body:JSON.stringify({token:code}),signal:AbortSignal.timeout(9000)});
      S.trackHit=(await r.json()).hit||null;
    }catch{S.trackHit=null}
    if(cur().n==='track'&&cur().p.code===code){render();S.timers.trk=setTimeout(update,4000)}
  };
  update();
}
SC.track=p=>{watchSharedTrip(p.code);const hit=S.trackHit;
  if(!hit)return{html:`<div class="scr">${head(t('trk_h'),{noBack:true})}<div class="scroll">${emptyState('route',t('trk_nf_h'),t('trk_nf_s'))}</div></div>`};
  const {tr,u}=hit,car=tr.driverLoc,ll=car?ptLL(car):null,live=['arriving','arrived','ongoing'].includes(tr.status);
  const marks=[{kind:'from',x:tr.from.x,y:tr.from.y},{kind:'to',x:tr.to.x,y:tr.to.y}];if(car)marks.push({kind:'car',id:'trkcar',vt:vtOf(tr.veh||'go'),x:car.x,y:car.y,a:car.a});
  const route=realRoute(routeWaypoints(tr.from,tr.stops,tr.to))?.path||null,pts=car?[car,tr.status==='ongoing'?tr.to:tr.from]:[tr.from,tr.to];
  const eta=live?tripEta(tr):null;
  return{html:`<div class="scr">${head(t('trk_h'),{noBack:true,right:live?`<span class="badge ok live"><span class="bdot"></span>${esc(t('trk_live'))}</span>`:''})}<div class="scroll">
   <div class="mapcard" style="height:300px">${mapBox({pts,route,marks,aspect:1.4,cw:420,minW:2.5},'','height:100%','trk')}</div>
   <div class="card mt12"><div class="row between">${stBadge(tr)}<span class="tiny muted">${esc(t('code_l'))} <b class="ltr">${esc(tr.code)}</b></span></div>
    <div class="b mt8">${esc(t('trk_rider',{n:firstOf(u.name)}))}</div>${eta?`<div class="small mt4" style="color:var(--ok)">${esc(t('trk_eta',{n:eta}))}</div>`:''}
    <div class="rt sm mt12">${routeRows(tr)}</div>
    ${tr.drv?`<div class="row mt12" style="gap:10px"><span class="avatar xs">${esc(initials(dn(tr.drv)))}</span><div class="grow"><div class="small b">${esc(dn(tr.drv))}</div><div class="tiny muted">${esc(tr.drv.car||'')} · <span class="ltr">${esc(tr.drv.plate||'')}</span></div></div></div>`:''}
    <div class="tiny muted mt12">${esc(t('trk_upd',{t:fmtTime(Date.now())}))}</div></div>
   <div class="col mt12" style="gap:10px">${ll?`<a class="btn sec2" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${ll.lat.toFixed(6)},${ll.lng.toFixed(6)}">${ic('pin','sm')}${esc(t('trk_gmaps'))}</a>`:''}<a class="btn bad" href="tel:15">${ic('phone','sm')}${esc(t('trk_police'))}</a></div>
   <p class="tiny muted center mt12">${esc(t('trk_note'))}</p></div></div>`,
   mount:()=>watchSharedTrip(p.code)}};
const firstOf=n=>String(n||'').trim().split(/\s+/)[0]||'';
function shareSheet(){
  const u=U(),tr=u.trips.find(x=>x.id===S.shareId);if(!tr)return{title:'',body:''};
  if(!S.shareSel)S.shareSel=u.contacts.map(c=>normPhone(c.phone));
  const txt=shareMsg(tr),enc=encodeURIComponent(txt),link=shareLink(tr);
  const canLive=tr.realDrv&&['arriving','arrived','ongoing'].includes(tr.status),sent=[];
  const pending=S.shareSel.filter(p=>!sent.some(x=>x.p===p));
  const mp=tr.kind==='intercity'||!tr.pathB?'':mapBox({pts:tr.pathB,route:tr.pathB,marks:planMarks(tr),aspect:3.2,cw:420,pad:.3,minW:5},'','');
  const ch=(href,c,bg,icn,lab,act)=>{const inner=`<span class="ch" style="background:${bg}">${ic(icn,'sm')}</span><span class="ell" style="max-width:100%">${esc(lab)}</span>`;return href?`<a href="${href}" target="_blank" rel="noopener" data-sh="${c}">${inner}</a>`:`<button data-a="${act}">${inner}</button>`};
  return{title:t('sh_modal_h'),body:`<div class="sharecard">${mp}<div style="padding:12px 14px"><div class="row between">${stBadge(tr)}<span class="tiny muted">${esc(t('code_l'))} <b class="ltr">${esc(tr.code)}</b></span></div>
     <div class="small b mt8">${esc(t(KIND[tr.kind].l))}${vehLabel(tr)?' · '+esc(vehLabel(tr)):''}</div><div class="tiny muted">${esc(whenLabel(tr.ts))} · ${money(tr.total)}</div>
     <div class="rt sm mt8">${routeRows(tr)}</div>${tr.drv?`<div class="row mt8" style="gap:8px"><span class="avatar xs">${esc(initials(dn(tr.drv)))}</span><span class="small b ell grow">${esc(dn(tr.drv))}</span><span class="tiny muted ell">${esc(tr.drv.car)} · <span class="ltr">${esc(tr.drv.plate)}</span></span></div>`:''}</div></div>
   ${canLive?`<button class="row card flat mt12" data-a="shareLive" role="switch" aria-checked="${!!tr.liveShare}" style="width:100%;text-align:start"><span class="ic ok sm">${ic('live','sm')}</span><div class="grow"><div class="b small">${esc(t('sh_live'))}</div><div class="tiny muted">${esc(t('sh_live_s'))}</div></div><span class="sw ${tr.liveShare?'on':''}"></span></button>`:''}
   <div class="sec" style="margin-top:16px"><h2>${esc(t('sh_contacts'))}</h2>${u.contacts.length?`<button class="btn xs ${pending.length?'':'off'}" data-a="shareCtSend">${ic('send','xs')}${esc(pending.length?t('sh_send_n',{n:pending.length}):t('sh_all_sent'))}</button>`:''}</div>
   ${u.contacts.length?`<div class="group">${u.contacts.map(c=>{const ph=normPhone(c.phone),on=S.shareSel.includes(ph),s=sent.find(x=>x.p===ph);return `<button class="lrow" data-a="shareCt" data-p="${ph}"><span class="avatar sm">${esc(initials(c.name))}</span><div class="grow"><div class="b small ell">${esc(c.name)}</div><div class="tiny ${s?'':'muted'} ltr" style="text-align:start;${s?'color:var(--ok)':''}">${s?esc(t('sh_sent_at',{t:fmtTime(s.ts)})):esc(fmtPhone(c.phone))}</div></div><span class="radio ${on?'on':''}"></span></button>`}).join('')}</div>`:`<div class="card flat small muted">${esc(t('no_contacts_sh'))} <button class="link" data-a="nav" data-to="contacts">${esc(t('add_contact'))}</button></div>`}
   <div class="sec" style="margin-top:16px"><h2>${esc(t('sh_via'))}</h2></div>
   <div class="channels">${ch(null,'','#0B9A68','image',t('sh_img'),'shareImg')}${ch('https://wa.me/?text='+enc,'wa','#25D366','wa',t('sh_wa'))}${ch('sms:?&body='+enc,'sms','#2563EB','sms',t('sh_sms'))}${ch('mailto:?subject='+encodeURIComponent(t('app_name')+' · '+tr.code)+'&body='+enc,'mail','#EA580C','mail',t('sh_mail'))}${commOK()?ch(null,'','linear-gradient(135deg,#DB2777,#9B30FF)','chats',t('sh_comm'),'shareComm'):''}${ch(null,'','#15101E','copy',t('copy_text'),'shareCopyTxt')}${ch(null,'','#6E6680','share',t('sh_more'),'shareNative')}</div>
   ${link?`<div class="linkbox mt12"><code>${esc(link)}</code><button class="btn xs sec2" data-a="shareCopy">${ic('link','xs')}${esc(t('sh_copy_link'))}</button></div>`:''}`,
   foot:`<button class="btn" data-a="shareNative">${ic('share','sm')}${esc(t('sh_share_trip_btn'))}</button>`};
}
L({sh_via:['Share via','اس کے ذریعے شیئر کریں'],sh_send_n:['Send to {n}','{n} کو بھیجیں'],sh_all_sent:['Sent','بھیج دیا'],sh_share_trip_btn:['Share trip details','ٹرپ کی تفصیل شیئر کریں']});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-sh]');if(a){const c={wa:t('sh_wa'),sms:t('sh_sms'),mail:t('sh_mail')}[a.dataset.sh];toast(t('sh_opening',{c}),{icon:'share',ms:1800})}});
A.shareTrip=d=>openShare(d.id);
A.shareCopy=async()=>{const tr=U().trips.find(x=>x.id===S.shareId);if(!tr)return;const ok=await copyText(shareLink(tr));toast(ok?t('copied'):t('copy_failed'),{icon:ok?'check':'alert'})};
A.shareCopyTxt=async()=>{const tr=U().trips.find(x=>x.id===S.shareId);if(!tr)return;const ok=await copyText(shareMsg(tr));toast(ok?t('copied'):t('copy_failed'),{icon:ok?'check':'alert'})};
A.shareNative=async()=>{const tr=U().trips.find(x=>x.id===S.shareId);if(!tr)return;const text=shareMsg(tr);
  try{if(navigator.share){await navigator.share({title:t('app_name'),text,url:shareLink(tr)});return}}catch(e){if(e&&e.name==='AbortError')return}
  const ok=await copyText(text);toast(ok?t('copied'):t('copy_failed'),{icon:ok?'check':'alert'})};
A.shareCt=d=>{const a=S.shareSel,i=a.indexOf(d.p);if(i>=0)a.splice(i,1);else a.push(d.p);renderSheet()};
A.shareCtSend=()=>{
  const tr=U().trips.find(x=>x.id===S.shareId);if(!tr||!S.shareSel.length)return;
  location.href='sms:'+S.shareSel.join(',')+'?body='+encodeURIComponent(shareMsg(tr));
};
A.shareLive=async()=>{
  const tr=U().trips.find(x=>x.id===S.shareId);if(!tr)return;
  tr.liveShare=!tr.liveShare;
  if(tr.liveShare){
    tr.shareToken=Array.from(crypto.getRandomValues(new Uint8Array(20)),b=>b.toString(16).padStart(2,'0')).join('');
    tr.shareAt=Date.now();
  }else delete tr.shareToken;
  saveNow();
  if(!await SSR_SYNC.flush())return toast('Sharing change pending. Reconnect to confirm.',{icon:'alert'});
  renderSheet();toast(t(tr.liveShare?'sh_live_on':'sh_live_off'),{icon:'live'});if(cur().n==='trip')render();
};
A.shareComm=()=>{const u=U(),nets=myNets(u);if(!nets.length){toast(t('sh_comm_none'),{icon:'info'});return}
  const id=S.shareId;showSheet(()=>({title:t('sh_pick_comm'),body:`<div class="group">${nets.map(n=>`<button class="convo" data-a="shareCommGo" data-id="${n.id}" data-tr="${id}">${netAv(n,'sm')}<div class="grow"><div class="b small ell">${n.womenOnly?'♀ ':''}${esc(n.name)}</div><div class="tiny muted">${esc(t('members_n',{n:NUM(netMembers(n))}))}</div></div>${ic('send','sm')}</button>`).join('')}</div>`,foot:`<button class="btn line" data-a="shareBack" data-id="${id}">${esc(t('back'))}</button>`}))};
A.shareBack=d=>openShare(d.id);
A.shareCommGo=d=>{const n=netById(d.id);if(!n)return;postTripToNet(n.id,d.tr);closeSheet();toast(t('sh_comm_ok',{n:n.name}),{icon:'check',go:()=>go('net',{id:n.id,tab:'chat'})})};

/* ---------- cancel ---------- */
function cancelTrip(tr,reason){
  const u=U();let fee=0;try{poolCancel(tr)}catch(e){}
  if(tr.status==='arrived'&&AUTO_KINDS.includes(tr.kind)&&!planFreeCancel(u))fee=CFG().cancelFee!=null?+CFG().cancelFee:100;
  tr.status='cancelled';tr.cancelReason=reason;tr.fee=fee;tr.cancelledAt=Date.now();tr.liveShare=false;
  if(fee){if(u.wallet>=fee){u.wallet-=fee;addTx('out',fee,'tx_fee')}else u.dueFee=(u.dueFee||0)+fee}
  if(tr.prepaid&&tr.total>0&&tr.pay!=='cash'){u.wallet+=tr.total;addTx('in',tr.total,'tx_refund');tr.refunded=true}
  if(tr.planUsed)planRefund(tr);
  if(tr.kind==='community')commCancelled(tr);
  reqUpdate(tr.id,{status:'cancelled'});
  if(tr.seatId){const b=mk().seats[tr.seatId];if(b&&b.status==='booked'){b.status='cancelled';b.upd=Date.now()}}
  if(tr.creqId){const q=mk().creq[tr.creqId];if(q&&q.st!=='cancelled'){q.st='cancelled';q.upd=Date.now()}}
  if(tr.rentId&&reason!=='owner'){const r=mk().rent[tr.rentId];if(r&&['requested','confirmed'].includes(r.status)){r.status='cancelled';r.upd=Date.now()}}
  if(S.alertTr===tr.id)alertClose();
  save();
  notify('ride','n_cxl_t','n_cxl_b',{d:isRental(tr)?{en:tr.item.en,ur:tr.item.ur||tr.item.en}:tr.kind==='intercity'?tr.cityTo:tr.to},null,true);
}
A.cancelSheet=()=>{S.cxr=null;showSheet(()=>{
  const tr=activeTrip();if(!tr)return{title:'',body:''};
  const fee=tr.status==='arrived'&&AUTO_KINDS.includes(tr.kind)&&!planFreeCancel(U());
  return{title:t('cancel_h'),body:`<div class="banner ${fee?'warn':'info'}">${ic(fee?'alert':'info','sm')}<div>${esc(fee?t('cancel_fee_note',{f:money(100)}):t('cancel_free'))}</div></div><div class="sec" style="margin-top:14px"><h2>${esc(t('cancel_why'))}</h2></div><div class="col" style="gap:8px">${[1,2,3,4,5].map(i=>`<button class="chip ${S.cxr===i?'on':''}" style="border-radius:14px;padding:12px 14px;justify-content:flex-start;white-space:normal;text-align:start" data-a="cxr" data-i="${i}">${esc(t('cr'+i))}</button>`).join('')}</div><div class="ferr mt8" id="cxr-e" hidden>${esc(t('pick_reason'))}</div>`,
   foot:`<button class="btn solidbad" data-a="cxGo">${esc(t('cancel_ride'))}</button><button class="btn line" data-a="closeSheet">${esc(t('keep_ride'))}</button>`}})};
A.cxr=d=>{S.cxr=+d.i;renderSheet()};
A.cxGo=()=>{const tr=activeTrip();if(!tr)return;if(!S.cxr){const e=$('#cxr-e');if(e)e.hidden=false;return}
  cancelTrip(tr,S.cxr);closeSheet();S.stack=[{n:'home',p:{}}];render();toast(t('cancelled_toast'),{icon:'check'})};
/* ---------- chat with driver ---------- */
function chatTrip(){return S.chatTr?U().trips.find(x=>x.id===S.chatTr):activeTrip()}
function chatSheet(){
  const tr=chatTrip();if(!tr||!tr.drv)return{title:'',body:''};
  const list=tr.realDrv?(mk().chat[tr.id]||[]).map(m=>({w:m.from==='p'?'me':'dr',m:m.text})):(tr.chat||[]);
  const msgs=list.map(m=>`<div class="bubble ${m.w}">${esc(m.k?t(m.k):m.m)}</div>`).join('');
  return{title:t('chat_h',{n:dn(tr.drv)}),body:`<div class="col" id="chatlist" style="min-height:120px;gap:8px">${msgs||`<div class="muted small center" style="padding:24px 0">${esc(t('chat_empty'))}</div>`}${S.drvTyping?`<div class="typing"><i></i><i></i><i></i></div>`:''}</div>`,
    foot:`<div class="hs" style="margin:0 -18px">${[1,2,3,4].map(i=>`<button class="chip" data-a="quickMsg" data-i="${i}">${esc(t('q'+i))}</button>`).join('')}</div><form data-f="chat" class="row" style="gap:8px"><div class="inp grow" style="min-height:48px"><input id="cmsg" maxlength="200" placeholder="${esc(t('chat_ph'))}" autocomplete="off" aria-label="${esc(t('chat_ph'))}"></div><button class="iconbtn brand" type="submit" aria-label="${esc(t('send'))}">${ic('send','sm').replace('class="i sm"','class="i sm flip"')}</button></form>`,
    mount:()=>{const sb=$('.sheet .sb');if(sb)sb.scrollTop=sb.scrollHeight}};
}
L({send:['Send','بھیجیں'],women_trip_safe:['Female driver verified · trip auto-shared with your emergency contacts','خاتون ڈرائیور تصدیق شدہ · ٹرپ خودکار طور پر ایمرجنسی رابطوں سے شیئر ہے']});
A.chatDrv=()=>{S.chatTr=null;showSheet(chatSheet)};
A.chatDrvT=d=>{S.chatTr=d.id;showSheet(chatSheet)};
function sendChat(text){
  const tr=chatTrip();if(!tr)return;
  if(tr.realDrv){const M=mk();(M.chat[tr.id]=M.chat[tr.id]||[]).push({id:uid(),from:'p',text,ts:Date.now()});saveNow();renderSheet();const i0=$('#cmsg');if(i0)i0.focus();return}tr.chat=tr.chat||[];tr.chat.push({w:'me',m:text});save();S.drvTyping=true;renderSheet();
  const i=$('#cmsg');if(i)i.focus();
  setTimeout(()=>{const t2=chatTrip();S.drvTyping=false;if(!t2)return;t2.chat.push({w:'dr',k:'chat_r'+(1+hash(text+t2.chat.length)%4)});save();if(S.sheet===chatSheet)renderSheet()},1600);
}
F.chat=()=>{const v=val('cmsg');if(!v)return;sendChat(v)};
A.quickMsg=d=>sendChat(t('q'+d.i));
/* ---------- in-app call ---------- */
L({call_mute:['Mute','میوٹ'],call_spk:['Speaker','اسپیکر'],call_keys:['Keypad','کی پیڈ'],call_phone:['Call from my phone','اپنے فون سے کال کریں'],call_masked:['Number masked for privacy','رازداری کے لیے نمبر چھپایا گیا'],call_connecting:['Connecting to {n}…','{n} سے رابطہ ہو رہا ہے…']});
/* calls go through the phone's own dialer; the app never pretends a call is connected */
L({call_dial:['Opening your phone to call {n}…','{n} کو کال کے لیے آپ کا فون کھل رہا ہے…'],call_na:['No phone number is available for this person — use chat instead.','اس شخص کا فون نمبر دستیاب نہیں — چیٹ استعمال کریں۔']});
function openCall(o){const n=String(o&&o.num||'').replace(/[^\d+]/g,'');
  if(n.length<3||o.masked){toast(t('call_na'),{icon:'info',ms:4000});return}
  toast(t('call_dial',{n:o.name||n}),{icon:'phone'});location.href='tel:'+n}
/* the real account's number, from the shared data */
const phoneOf=id=>{const x=id&&DB.users[id];return x&&x.phone||''};
function callStatus(c){return c.sec<2?t('call_connecting',{n:c.name}):`${t('call_on')} · ${String(Math.floor((c.sec-2)/60)).padStart(2,'0')}:${String((c.sec-2)%60).padStart(2,'0')}`}
function callSheet(){
  const c=S.call;if(!c)return{title:'',body:''};
  return{title:t('call'),body:`<div class="callscr"><span class="avatar lg" style="${c.bg?`background:${c.bg};color:#fff`:''}">${c.icon?ic(c.icon,'lg'):esc(initials(c.name))}</span><h3 class="h2 mt8">${esc(c.name)}</h3>${c.sub?`<div class="small muted">${esc(c.sub)}</div>`:''}<div class="b" id="calltime" style="color:var(--brand-text)">${esc(callStatus(c))}</div>
    <div class="callbtns"><button class="${c.mute?'on':''}" data-a="callT" data-k="mute" aria-label="${esc(t('call_mute'))}">${ic(c.mute?'micoff':'mic')}</button><button class="${c.spk?'on':''}" data-a="callT" data-k="spk" aria-label="${esc(t('call_spk'))}">${ic('volume')}</button><button data-a="callT" data-k="keys" aria-label="${esc(t('call_keys'))}">${ic('keypad')}</button></div>
    <div class="banner info mt12" style="text-align:start">${ic('info','sm')}<div>${esc(c.num?t('call_demo_n',{p:c.num}):t('call_demo'))}${c.masked?' '+esc(t('call_masked')):''}</div></div>
    ${c.num&&!c.masked?`<a class="btn line mt8" href="tel:${esc(c.num)}" style="text-decoration:none">${ic('phone','sm')}${esc(t('call_phone'))} · <span class="ltr">${esc(c.num)}</span></a>`:''}</div>`,foot:`<button class="btn solidbad" data-a="endCall">${ic('phone','sm')}${esc(t('end_call'))}</button>`};
}
A.callT=d=>{const c=S.call;if(!c)return;if(d.k==='mute')c.mute=!c.mute;if(d.k==='spk')c.spk=!c.spk;renderSheet()};
A.callDrv=()=>{const tr=activeTrip();if(!tr||!tr.drv)return;openCall({name:dn(tr.drv),num:phoneOf(tr.realDrv)})};
A.callDrvT=d=>{const tr=U().trips.find(x=>x.id===d.id);if(!tr||!tr.drv)return;openCall({name:dn(tr.drv),num:phoneOf(tr.realDrv)})};
A.endCall=()=>{clearInterval(S.timers.call);S.call=null;closeSheet()};
/* ---------- rate ---------- */
const TAGS_POS=['tg_clean','tg_safe','tg_polite','tg_ontime','tg_route'],TAGS_NEG=['tg_rude','tg_unsafe','tg_late','tg_dirty','tg_detour'];
SC.rate=(p)=>{
  const u=U(),tr=u.trips.find(x=>x.id===p.id);if(!tr)return SC.home();
  if(!S.rate||S.rate.id!==tr.id)S.rate={id:tr.id,stars:tr.rating?tr.rating.stars:0,tags:[],tip:0,cmt:''};
  const r=S.rate,name=tr.drv?dn(tr.drv):(tr.item?luxName(tr.item):(tr.kind==='intercity'?tr.cityTo:'')),tags=r.stars>=4?TAGS_POS:r.stars>0?TAGS_NEG:[];
  const pi=payInfo(u,tr.pay);
  return{html:`<div class="scr">${head(t('rate_h'),{right:`<button class="link" data-a="rateSkip">${esc(t('skip'))}</button>`})}<div class="scroll"><div class="col center" style="align-items:center;gap:10px">
    <span class="avatar lg">${esc(initials(name))}</span><h2 class="h2">${esc(t('rate_q',{n:name}))}</h2>
    <div class="card flat" style="width:100%"><div class="kv"><span>${esc(t('total'))}</span><span>${money(tr.total)}</span></div><div class="kv"><span>${esc(t('pay_with'))}</span><span>${esc(pi.name)}</span></div></div>
    <div class="row" style="gap:2px;justify-content:center;direction:ltr" role="radiogroup" aria-label="${esc(t('rate_h'))}">${[1,2,3,4,5].map(n=>`<button class="rate-star ${r.stars>=n?'on':''}" data-a="star" data-n="${n}" role="radio" aria-checked="${r.stars===n}" aria-label="${n}">${starSVG}</button>`).join('')}</div>
    <div class="b" style="min-height:24px;color:var(--brand-text)">${r.stars?esc(t('rate_'+r.stars)):''}</div>
    ${tags.length?`<div class="chips" style="justify-content:center">${tags.map(g=>`<button class="chip ${r.tags.includes(g)?'on':''}" data-a="rtag" data-g="${g}">${esc(t(g))}</button>`).join('')}</div>`:''}
    <div class="fld" style="width:100%;text-align:start"><div class="inp" style="align-items:flex-start"><textarea id="rcmt" rows="3" maxlength="300" placeholder="${esc(t('cmt_ph'))}" data-i="rcmt" aria-label="${esc(t('cmt_ph'))}">${esc(r.cmt)}</textarea></div></div>
    ${tr.drv&&!tr.tip?`<div style="width:100%;text-align:start"><div class="b small" style="margin-bottom:8px">${esc(t('tip_l',{n:name}))}</div><div class="chips">${[0,50,100,200].map(a=>`<button class="chip ${r.tip===a?'on':''}" data-a="tip" data-a2="${a}">${a?money(a):esc(t('tip_none'))}</button>`).join('')}</div></div>`:''}
    <div class="ferr" id="rate-e" hidden>${esc(t('err_rate'))}</div>
  </div></div><div class="foot"><button class="btn" data-a="rateGo">${esc(t('submit'))}</button></div></div>`};
};
I.rcmt=el=>{S.rate.cmt=el.value};
A.star=d=>{S.rate.stars=+d.n;S.rate.tags=[];render()};
A.rtag=d=>{const a=S.rate.tags,i=a.indexOf(d.g);if(i>=0)a.splice(i,1);else a.push(d.g);render()};
A.tip=d=>{S.rate.tip=+d.a2;render()};
function rateExit(){S.rate=null;const prev=S.stack[S.stack.length-2];if(prev&&prev.n==='detail')back();else reset('home')}
A.rateSkip=()=>rateExit();
A.rateGo=()=>{
  const u=U(),r=S.rate,tr=u.trips.find(x=>x.id===r.id);if(!tr)return;
  if(!r.stars){$('#rate-e').hidden=false;return}
  tr.rating={stars:r.stars,tags:r.tags,cmt:r.cmt.trim()};
  /* the driver's phone picks up the stars and the tip from the shared ride record */
  if(tr.realDrv){const rr=mk().rides[tr.id];if(rr){rr.paxStars=r.stars;if(r.tip>0&&!tr.tip){rr.paxTip=r.tip;rr.tipPay=tr.pay}rr.upd=Date.now();saveNow()}}
  if(r.tip>0&&!tr.tip){tr.tip=r.tip;if(u.wallet>=r.tip&&tr.pay==='wallet'){u.wallet-=r.tip;addTx('out',r.tip,'tx_tip')}else addTx('info',r.tip,'tx_tip')}
  save();toast(t('thanks_rate'),{icon:'heart'});rateExit();
};
A.rate=d=>go('rate',{id:d.id});
