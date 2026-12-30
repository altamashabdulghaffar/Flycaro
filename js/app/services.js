'use strict';
/* ================= STRINGS: SHARED + LUXURY ================= */
L({
sh_h:['Shared Route','شیئرڈ روٹ'],sh_sub:['Same route → smart match → shared seat → lower fare','ایک ہی روٹ ← سمارٹ میچ ← شیئرڈ سیٹ ← کم کرایہ'],
date_l:['Date','تاریخ'],time_l:['Time','وقت'],seats_l:['Seats','سیٹیں'],search_routes:['Search routes','روٹس تلاش کریں'],
res_h:['{n} matching route(s)','{n} مماثل روٹ'],res_none:['No matching routes','کوئی مماثل روٹ نہیں'],res_none_s:['Try another date or time, or choose nearby areas. You can also book a Standard Ride.','دوسری تاریخ یا وقت آزمائیں یا قریبی علاقے منتخب کریں۔ آپ اسٹینڈرڈ رائیڈ بھی بُک کر سکتے ہیں۔'],
book_normal:['Book a Standard Ride','اسٹینڈرڈ رائیڈ بُک کریں'],sh_left:['{n} left','{n} باقی'],sh_full:['Full','بھر گئی'],per_seat:['per seat','فی سیٹ'],walk_m:['Walk {n} m to pickup','پک اپ تک {n} میٹر پیدل'],
runs:['Runs {d}','چلتی ہے: {d}'],wd_all:['Mon–Fri','پیر تا جمعہ'],daily:['Daily','روزانہ'],mon_sat:['Mon–Sat','پیر تا ہفتہ'],pick_time:['Pickup about {t}','پک اپ تقریباً {t}'],
sh_book_h:['Book your seat','اپنی سیٹ بُک کریں'],repeat_wk:['Repeat every weekday','ہر ہفتے کے دن دہرائیں'],repeat_s:['Keep this seat on the same days each week','ہر ہفتے انہی دنوں میں یہی سیٹ رکھیں'],
sh_confirm:['Confirm seat · {a}','سیٹ کنفرم کریں · {a}'],err_seats:['Only {n} seat(s) left','صرف {n} سیٹیں باقی ہیں'],
sh_ok_t:['Seat confirmed','سیٹ کنفرم'],sh_ok_b:['{d} confirmed your seat, pickup {w}.','{d} نے آپ کی سیٹ کنفرم کر دی، پک اپ {w}۔'],
sh_pick:['Choose pickup and destination','پک اپ اور منزل منتخب کریں'],stops_l:['Route stops','روٹ کے اسٹاپس'],riders_n:['{n} riders on board','{n} مسافر سوار'],
sh_far:['Your pickup or destination is more than 3 km from this route','آپ کا پک اپ یا منزل اس روٹ سے 3 کلومیٹر سے زیادہ دور ہے'],
tx_shared:['Shared seat','شیئرڈ سیٹ'],repeating:['Repeats weekdays','ہفتے کے دنوں میں دہرایا جاتا ہے'],
lux_avail_on:['Availability on','دستیابی بتاریخ'],available:['Available','دستیاب'],booked:['Booked','بُک ہے'],per_hr:['/ hour','فی گھنٹہ'],all:['All','سب'],
ty_sedan:['Premium Sedan','پریمیم سیڈان'],ty_suv:['Luxury SUV','لگژری ایس یو وی'],ty_exec:['Executive Car','ایگزیکٹو کار'],ty_van:['Premium Van','پریمیم وین'],ty_occ:['Special Occasion','خصوصی موقع'],
ty_sport:['Sport','اسپورٹ'],ty_cruiser:['Cruiser','کروزر'],ty_touring:['Touring','ٹورنگ'],ty_classic:['Classic','کلاسک'],
with_chauf:['Chauffeur included','ڈرائیور شامل'],photos:['Photos','تصاویر'],specs:['Specifications','تفصیلات'],sp_seats:['Seats','سیٹیں'],sp_bags:['Luggage','سامان'],sp_year:['Model year','ماڈل سال'],sp_cc:['Engine','انجن'],sp_hp:['Power','پاور'],sp_type:['Type','قسم'],features:['Features','خصوصیات'],
start_date:['Start date','شروع کی تاریخ'],start_time:['Start time','شروع کا وقت'],duration:['Duration','دورانیہ'],hrs_n:['{n} h','{n} گھنٹے'],full_day:['Full day','پورا دن'],pickup_loc:['Pickup location','پک اپ لوکیشن'],extras:['Extras','اضافی سہولیات'],
ex_deco:['Occasion decoration','موقع کی سجاوٹ'],ex_meet:['Airport meet & greet','ایئرپورٹ میٹ اینڈ گریٹ'],ex_helmet:['Extra helmet','اضافی ہیلمٹ'],ex_gear:['Riding gear set','رائیڈنگ گیئر سیٹ'],
mode_rider:['With rider','رائیڈر کے ساتھ'],mode_self:['Self-ride','خود چلائیں'],soon:['Soon','جلد'],self_note:['Self-ride rental will arrive in a future update.','خود چلانے کا کرایہ آئندہ اپڈیٹ میں دستیاب ہوگا۔'],
err_start:['Choose a start time at least 2 hours from now','اب سے کم از کم 2 گھنٹے بعد کا وقت منتخب کریں'],err_booked:['Not available at this time. Try another date.','اس وقت دستیاب نہیں۔ دوسری تاریخ آزمائیں۔'],err_conflict:['You already have a booking at this time','اس وقت آپ کی پہلے سے ایک بکنگ ہے'],err_pickup:['Choose a pickup location','پک اپ لوکیشن منتخب کریں'],
lux_confirm:['Confirm booking · {a}','بکنگ کنفرم کریں · {a}'],ends:['Ends {w}','اختتام {w}'],lux_ok_t:['Booking confirmed','بکنگ کنفرم'],lux_ok_b:['{n} is booked for {w}.','{n} {w} کے لیے بُک ہو گئی۔'],
tx_lux:['Luxury booking','لگژری بکنگ'],pay_pickup:['Cash: pay at pickup','نقد: پک اپ پر ادا کریں'],no_items:['No vehicles match','کوئی گاڑی نہیں ملی'],hp_n:['{n} hp','{n} ہارس پاور'],cc_n:['{n} cc','{n} سی سی'],
ft_leather:['Leather seats','چمڑے کی سیٹیں'],ft_ac:['Dual-zone AC','ڈوئل زون اے سی'],ft_wifi:['Wi-Fi & charging','وائی فائی اور چارجنگ'],ft_water:['Complimentary water','مفت پانی'],ft_chauf:['Professional chauffeur','پیشہ ور ڈرائیور'],ft_tint:['Privacy glass','پرائیویسی گلاس'],ft_sun:['Panoramic sunroof','پینورامک سن روف'],ft_ribbon:['Wedding-ready styling','شادی کے لیے تیار'],ft_helmet:['Premium helmet','پریمیم ہیلمٹ'],ft_rider:['Experienced rider','تجربہ کار رائیڈر'],ft_insured:['Insured ride','بیمہ شدہ رائیڈ'],ft_abs:['ABS & traction control','اے بی ایس اور ٹریکشن کنٹرول'],ft_gps:['GPS tracked','جی پی ایس ٹریکنگ'],ft_cabin:['Spacious cabin','کشادہ کیبن'],
});
/* ================= SHARED ROUTES ================= */
const ALLD=[0,1,2,3,4,5,6],WK=[1,2,3,4,5];
const SR=[];
const drvById=id=>DRV.find(d=>d.id===id);
const hm=s=>{const[a,b]=s.split(':').map(Number);return a*60+b};
function dayStart(off){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+off);return d.getTime()}
function stopIdx(r,pt){let bi=-1,bd=1e9;r.stops.forEach((s,i)=>{const d=dist(pt,PL[s]);if(d<bd){bd=d;bi=i}});return bd<=3?{i:bi,d:bd}:null}
function routeOffsetMin(r,i){let km=0;for(let k=1;k<=i;k++)km+=roadKm(PL[r.stops[k-1]],PL[r.stops[k]]);return Math.round(km*2.4)}
function seatFare(km){return Math.max(70,r5(25+17*km))}
function seatsLeft(r,dayTs){
  const u=U();const booked=u.trips.filter(x=>x.kind==='shared'&&x.routeId===r.id&&x.status!=='cancelled'&&sameDay(x.dayTs||x.ts,dayTs)).reduce((s,x)=>s+(x.seats||0),0);
  return Math.max(0,r.total-1-(hash(r.id+new Date(dayTs).toDateString())%3)-booked);
}
function nextDeparture(r,stopI){
  const off=routeOffsetMin(r,stopI),now=Date.now();
  for(let d=0;d<8;d++){const dayTs=dayStart(d),dow=new Date(dayTs).getDay();if(!r.days.includes(dow))continue;const pmin=hm(r.dep)+off,ts=dayTs+pmin*60000;if(ts>now+10*60000)return{dayTs,pmin,ts}}
  return null;
}
function sharedSearch(sh){
  const out=[];
  for(const r of SR){
    const a=stopIdx(r,sh.from),b=stopIdx(r,sh.to);
    if(!a||!b||b.i<=a.i)continue;
    const nx=nextDeparture(r,a.i);if(!nx)continue;
    const sA=PL[r.stops[a.i]],sB=PL[r.stops[b.i]],km=roadKm(sA,sB);
    out.push({r,a,b,sA,sB,km,pmin:nx.pmin,ts:nx.ts,fare:seatFare(km),left:seatsLeft(r,nx.dayTs),dayTs:nx.dayTs,walk:Math.round(a.d*1000),arrive:hm(r.dep)+routeOffsetMin(r,b.i)});
  }
  return out.sort((x,y)=>x.ts-y.ts);
}
const minTxt=m=>{const d=new Date();d.setHours(Math.floor(m/60)%24,m%60,0,0);return fmtTime(d.getTime())};
const daysTxt=r=>r.days.length===7?t('daily'):r.days.length===6?t('mon_sat'):t('wd_all');
function initSh(){if(S.sh)return;S.sh={from:myLoc(),to:null,seats:1,veh:'go',wpref:false,pay:null,res:null,loading:false}}
L({sh_how:['How Shared Route works','شیئرڈ روٹ کیسے کام کرتا ہے'],sh_s1:['Pick where you start and end','شروع اور اختتام منتخب کریں'],sh_s2:['We find drivers already on that route','ہم اسی روٹ پر موجود ڈرائیور تلاش کرتے ہیں'],sh_s3:['Book one seat, pay less','ایک سیٹ بُک کریں، کم ادا کریں'],
sh_next:['Next departure','اگلی روانگی'],sh_find:['Find shared rides','شیئرڈ رائیڈز تلاش کریں'],sh_pop:['Popular shared routes','مقبول شیئرڈ روٹس'],sh_seats_of:['{a} of {b} seats free','{b} میں سے {a} سیٹیں خالی'],sh_arrive:['Arrives about {t}','تقریباً {t} پہنچے گی'],sh_stops_n:['{n} stops on route','روٹ پر {n} اسٹاپس']});
const POOLV={rickshaw:2,go:3,comfort:3,xl:5};
const womenOnly=tr=>tr.kind==='women'||(tr.kind==='pool'&&!!tr.wpref);
function poolQuote(sh,k){
  const km=routeKm(sh.from,[],sh.to),f=fareCalc(k,km,Date.now(),null,0),solo=f.sub,seat=r5(solo*.55),seats=clamp(sh.seats||1,1,POOLV[k]),fee=10;
  return{km,min:tripMin(km)+4,solo,seat,seats,fee,total:seat*seats+fee,save:Math.max(0,solo-seat),eta:VEH[k].eta+1};
}
SC.shared=()=>{
  initSh();const sh=S.sh,u=U(),ready=sh.from&&sh.to&&dist(sh.from,sh.to)>=.3,tab=sh.tab||'now';
  const shTabs=`<div class="seg mt12"><button data-a="shTab" data-t="now" class="${tab==='now'?'on':''}">${ic('bolt','sm')}${esc(t('sh_tab_now'))}</button><button data-a="shTab" data-t="sched" class="${tab==='sched'?'on':''}">${ic('calendar','sm')}${esc(t('sh_tab_sched'))}</button></div><p class="tiny muted mt8" style="line-height:1.5">${esc(t(tab==='now'?'sh_tab_now_s':'sh_tab_sched_s'))}</p>`;
  const row=(k,label,p,act)=>`<div class="pstop"><span class="mk">${k==='f'?'<span class="dt"></span>':'<span class="sq"></span>'}</span><button class="pbody" data-a="${act}"><div class="tiny muted">${esc(label)}</div><div class="b ell" style="font-size:16px">${p?esc(pn(p)):`<span class="muted">${esc(t('set_dest'))}</span>`}</div></button>${k==='t'?`<button class="iconbtn" data-a="shSwap" aria-label="${esc(t('swap'))}" style="width:36px;height:36px;border:0;background:transparent">${ic('swap','sm')}</button>`:''}</div>`;
  let choose='';
  if(ready){
    if(!POOLV[sh.veh])sh.veh='go';sh.seats=clamp(sh.seats||1,1,POOLV[sh.veh]);
    const q=poolQuote(sh,sh.veh),p=payInfo(u,sh.pay||u.defPay||'cash'),fem=womenOK(u);
    choose=`<div class="sec"><h2>${esc(t('choose_ride'))}</h2><span class="tiny muted">${esc(t('km',{n:q.km.toFixed(1)}))} · ${esc(durTxt(q.min))}</span></div>
    <div class="col" style="gap:10px">${Object.keys(POOLV).map(k=>{const x=poolQuote({...sh,seats:1},k);return `<button class="veh ${sh.veh===k?'on':''}" data-a="shVeh" data-k="${k}"><div class="vi">${vehPic(k)}</div><div class="grow" style="min-width:0"><b>${esc(t('pool_v',{v:vn(k)}))}</b> <span class="tiny muted">${ic('user','xs')} ${t('upto_n',{n:POOLV[k]})}</span><div class="small muted ell">${esc(t('eta_away',{n:x.eta}))} · ${esc(t('pool_save',{a:money(x.save)}))}</div></div><div style="text-align:end;flex:none"><div class="b">${money(x.seat)}</div><div class="tiny muted">${esc(t('per_seat'))}</div></div></button>`}).join('')}</div>
    <div class="card flat mt12"><div class="row between"><div><div class="b">${esc(t('seats_l'))}</div><div class="tiny muted">${esc(t('pool_seats_s'))}</div></div><div class="stepper"><button data-a="shSeats" data-v="-1" ${sh.seats<=1?'disabled':''} aria-label="−">${ic('minus','sm')}</button><span id="shseats">${sh.seats}</span><button data-a="shSeats" data-v="1" ${sh.seats>=POOLV[sh.veh]?'disabled':''} aria-label="+">${ic('plus','sm')}</button></div></div><div class="tiny mt8" id="shrule" style="display:flex;gap:6px;align-items:flex-start;color:${sh.seats>=poolMinN()?'var(--ok)':'var(--muted)'}">${ic(sh.seats>=poolMinN()?'check':'users','xs')}<span>${esc(sh.seats>=poolMinN()?t('pool_seats_go',{n:sh.seats}):t('pool_seats_wait'))}</span></div></div>
    ${fem?`<button class="row card flat mt12" data-a="shWpref" role="switch" aria-checked="${!!sh.wpref}" style="width:100%;text-align:start;${sh.wpref?'border-color:#E0479E;background:#FDE7F122':''}"><span class="ic sm" style="background:#FDE7F1;color:#C8246E">${ic('woman','sm')}</span><div class="grow"><div class="b small">${esc(t('pool_wpref'))}</div><div class="tiny muted">${esc(t(sh.wpref?'pool_wpref_on':'pool_wpref_off'))}</div></div><span class="sw ${sh.wpref?'on':''}"></span></button>`:''}
    <div class="group mt12"><button class="lrow" data-a="shPay"><span class="ic">${ic(p.icon)}</span><div class="grow"><div class="tiny muted">${esc(t('pay_with'))}</div><div class="b ell">${esc(p.name)}</div></div>${ic('chev','chev sm flip')}</button></div>
    <div class="card flat mt12"><div class="kv"><span>${esc(t('seat_price',{n:q.seats,a:money(q.seat)}))}</span><span>${money(q.seat*q.seats)}</span></div><div class="kv"><span>${esc(t('f_fee'))}</span><span>${money(q.fee)}</span></div><div class="kv disc"><span>${esc(t('pool_vs_solo'))}</span><span>−${money(Math.max(0,q.solo-q.seat))}</span></div><div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(q.total)}</span></div></div>
    <button class="btn mt12" data-a="shBook" id="shbook">${ic('route','sm')}${esc(t('pool_book',{a:money(q.total)}))}</button>`;
  }
  let res='';
  if(ready){
    const real=sh.res?realRouteSearch(sh):[];
    if(sh.loading)res=`<div class="sec"><h2>${esc(t('sh_fixed'))}</h2></div>${skel(2,120)}`;
    else if(sh.res){const all=sh.res,cnt=all.length+real.length;
      res=`<div class="sec"><h2>${esc(t('sh_fixed'))}</h2>${cnt?`<span class="badge">${cnt}</span>`:''}</div><p class="tiny muted" style="margin:-4px 0 10px">${esc(t('sh_fixed_s'))}</p>`+(cnt?real.map(realRouteCard).join('')+all.map((x,i)=>{
      const d=drvById(x.r.drv),full=x.left<1,free=Math.max(0,x.left);
      return `<div class="rideoff"><div class="row between start"><div class="grow"><div class="tiny muted b">${esc(t('sh_next'))}</div><div class="b" style="font-size:16px">${esc(dayLabel(x.ts))} · ${esc(fmtTime(x.ts))}</div></div><div style="text-align:end"><div class="b" style="font-size:17px">${money(x.fare)}</div><div class="tiny muted">${esc(t('per_seat'))}</div></div></div>
      <div class="rt sm mt8"><div class="rw"><span class="dt"></span><div class="grow small b ell">${esc(pn(x.sA))}</div></div><div class="rw"><span class="sq"></span><div class="grow small b ell">${esc(pn(x.sB))}</div></div></div>
      <div class="row mt8"><span class="avatar sm">${esc(initials(dn(d)))}</span><div class="grow"><div class="small b ell">${esc(dn(d))}</div><div class="tiny muted ell">★ ${rFmt(d.r)} · ${esc(d.car)}</div></div><span class="badge ${full?'bad':'ok'}">${esc(full?t('full'):t('seats_left',{n:free}))}</span></div>
      <div class="row between mt8"><span class="tiny muted">${esc(t('runs',{d:daysTxt(x.r)}))}</span><button class="btn sm ${full?'off':''}" data-a="shSelect" data-i="${i}">${esc(t('sh_book_h'))}</button></div></div>`}).join(''):`<div class="card flat small muted center">${esc(t('sh_fixed_none'))}</div>`);}
  }else{
    res=`<div class="sec"><h2>${esc(t('sh_pop'))}</h2></div><div class="group">${SR.slice(0,6).map(r=>{const a=PL[r.stops[0]],b=PL[r.stops[r.stops.length-1]];return `<button class="lrow" data-a="shPop" data-id="${r.id}"><span class="ic sm ok">${ic('route','sm')}</span><div class="grow"><div class="b small ell">${esc(pn(a))} ${arrow()} ${esc(pn(b))}</div><div class="tiny muted">${esc(t('stops_on',{n:r.stops.length}))}</div></div>${ic('chev','chev sm flip')}</button>`}).join('')}</div>`;
  }
  return{html:`<div class="scr">${head(t('sh_h'))}<div class="scroll">
   <div class="card flat" style="background:linear-gradient(135deg,var(--ok-bg),var(--surface))"><div class="b small">${esc(t('sh_how'))}</div><div class="row mt8" style="gap:6px;align-items:flex-start">${[1,2,3].map(i=>`<div class="grow center"><span class="ic sm ok" style="margin:0 auto;font-weight:800">${i}</span><div class="tiny mt4" style="line-height:1.35">${esc(t((tab==='now'?'pool_s':'sch_s')+i))}</div></div>`).join('')}</div></div>
   <div class="plan-card mt12">${row('f',t('pickup'),sh.from,'shFrom')}${row('t',t('dest'),sh.to,'shTo')}</div>
   ${shTabs}${tab==='now'?(choose||`<div class="card flat center small muted mt12">${esc(t('sh_pick_dest'))}</div>`):res}</div></div>`,mount:()=>{if(ready&&!sh.res&&!sh.loading&&!sh.auto){sh.auto=1;setTimeout(()=>{if(cur().n==='shared')A.shGo()},50)}}};
};
A.shTab=d=>{S.sh.tab=d.t==='sched'?'sched':'now';render()};
A.shVeh=d=>{S.sh.veh=d.k;S.sh.seats=clamp(S.sh.seats||1,1,POOLV[d.k]);render()};
A.shSeats=d=>{const s=S.sh;s.seats=clamp((s.seats||1)+(+d.v),1,POOLV[s.veh]||3);render()};
A.shWpref=()=>{S.sh.wpref=!S.sh.wpref;render()};
A.shPay=()=>{const s=S.sh;openPaySheet(()=>s.pay||U().defPay||'cash',id=>{s.pay=id;closeSheet();render()},poolQuote(s,s.veh).total)};
A.shBook=()=>{
  const s=S.sh,u=U();if(!s.from||!s.to)return;if(dist(s.from,s.to)<.3){toast(t('err_same'),{icon:'alert'});return}
  if(activeBlock())return;
  const q=poolQuote(s,s.veh),pay=s.pay||u.defPay||'cash';if(pay==='wallet'&&u.wallet<q.total){toast(t('pay_low'),{icon:'alert'});return}
  busy($('#shbook'),true);
  setTimeout(()=>{
    const tr=makeTrip({kind:'pool',from:{...s.from},to:{...s.to},stops:[],vehicle:s.veh,luggage:{s:0,m:0,l:0},pay,promo:null,note:'',remind:15},{km:q.km,min:q.min,ts:Date.now(),f:{seat:q.seat,fee:q.fee,base:q.seat*q.seats,dist:0,minTop:0,surgeAmt:0,surgeX:1,luggage:0,due:0},disc:0,planDisc:0,rec:q.total,adj:0,total:q.total},'searching');
    tr.seats=q.seats;tr.wpref=!!(s.wpref&&u.gender==='female');tr.co=[];tr.others=0;
    u.trips.unshift(tr);addRecent(s.to);S.sh=null;save();poolStart(tr);reset('home');go('trip',{id:tr.id});
  },400);
};
A.shPop=d=>{const r=SR.find(x=>x.id===d.id);if(!r)return;S.sh.tab='sched';S.sh.from={...PL[r.stops[0]]};S.sh.to={...PL[r.stops[r.stops.length-1]]};S.sh.res=null;A.shGo()};
A.shFrom=()=>{S.pickCb=p=>{S.sh.from=p;S.sh.res=null;S.sh.auto=0};go('pick',{field:'from'})};
A.shTo=()=>{S.pickCb=p=>{S.sh.to=p;S.sh.res=null;S.sh.auto=0};go('pick',{field:'to'})};
A.shSwap=()=>{const s=S.sh;if(!s.to)return;[s.from,s.to]=[s.to,s.from];s.res=null;s.auto=0;render()};
A.shNormal=()=>{const s=S.sh;startDraft('normal',{from:s.from,to:s.to});if(s.from&&s.to&&dist(s.from,s.to)>=.3)go('book')};
A.shGo=async()=>{
  const s=S.sh;if(!s.from||!s.to)return;
  if(dist(s.from,s.to)<.3){toast(t('err_same'),{icon:'alert'});s.res=[];render();return}
  s.loading=true;s.res=null;render();await sleep(600);s.loading=false;s.res=sharedSearch(s);
  if(cur().n==='shared')render();
};
A.shSelect=d=>{const x=S.sh.res[+d.i];if(!x||x.left<1)return;S.sb={x,seats:1,repeat:false,pay:U().defPay||'cash',promo:null};showSheet(shBookSheet)};
function shQuote(){
  const sb=S.sb,u=U();const base=sb.x.fare*sb.seats,fee=10,sub=base+fee;let disc=0;
  if(sb.promo){const c=promoCheck(sb.promo,'shared',sub,u);if(c.ok)disc=c.amt;else sb.promo=null}
  return{base,fee,sub,disc,total:sub-disc};
}
function shBookSheet(){
  const sb=S.sb,x=sb.x,u=U(),d=drvById(x.r.drv),q=shQuote(),p=payInfo(u,sb.pay);
  const stopsH=x.r.stops.map((id,i)=>{const on=i>=x.a.i&&i<=x.b.i;return `<div class="rw" style="min-height:32px;opacity:${on?1:.45}">${i===x.a.i?'<span class="dt"></span>':i===x.b.i?'<span class="sq"></span>':'<span style="width:16px;height:16px;display:grid;place-items:center"><span style="width:8px;height:8px;border-radius:50%;background:var(--tint2)"></span></span>'}<div class="grow small ${on?'b':''} ell">${esc(pn(PL[id]))}</div><span class="tiny muted">${esc(minTxt(hm(x.r.dep)+routeOffsetMin(x.r,i)))}</span></div>`}).join('');
  return{title:t('sh_book_h'),body:`<div class="row"><span class="avatar">${esc(initials(dn(d)))}</span><div class="grow"><div class="b ell">${esc(dn(d))}</div><div class="small muted ell">${esc(d.car)} · <span class="ltr">${esc(d.plate)}</span> · ${rFmt(d.r)}★</div></div></div>
   <div class="card flat mt12"><div class="b small" style="margin-bottom:6px">${esc(dayLabel(x.dayTs))} · ${esc(t('pick_time',{t:minTxt(x.pmin)}))}</div><div class="rt">${stopsH}</div></div>
   <div class="row between mt12"><div class="b">${esc(t('seats_l'))}</div><div class="stepper"><button data-a="sbSeats" data-v="-1" ${sb.seats<=1?'disabled':''} aria-label="−">${ic('minus','sm')}</button><span>${sb.seats}</span><button data-a="sbSeats" data-v="1" ${(sb.seats>=Math.min(3,x.left))?'disabled':''} aria-label="+">${ic('plus','sm')}</button></div></div>
   <button class="row card flat mt12" data-a="sbRepeat" role="switch" aria-checked="${sb.repeat}" style="width:100%;text-align:start"><div class="grow"><div class="b small">${esc(t('repeat_wk'))}</div><div class="tiny muted">${esc(t('repeat_s'))}</div></div><span class="sw ${sb.repeat?'on':''}"></span></button>
   <div class="group mt12"><button class="lrow" data-a="sbPay"><span class="ic">${ic(p.icon)}</span><div class="grow"><div class="tiny muted">${esc(t('pay_with'))}</div><div class="b ell">${esc(p.name)}</div></div>${ic('chev','chev sm flip')}</button>
   <button class="lrow" data-a="sbPromo"><span class="ic ok">${ic('tag')}</span><div class="grow"><div class="tiny muted">${esc(t('promo_l'))}</div><div class="b ell">${sb.promo?`<span class="ltr">${esc(sb.promo)}</span> · −${money(q.disc)}`:esc(t('add_promo'))}</div></div>${ic('chev','chev sm flip')}</button></div>
   <div class="card flat mt12"><div class="kv"><span>${sb.seats} × ${money(x.fare)}</span><span>${money(q.base)}</span></div><div class="kv"><span>${esc(t('f_fee'))}</span><span>${money(q.fee)}</span></div>${q.disc?`<div class="kv disc"><span>${esc(t('f_disc',{c:sb.promo}))}</span><span>−${money(q.disc)}</span></div>`:''}<div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(q.total)}</span></div></div>`,
   foot:`<button class="btn" data-a="sbConfirm">${esc(t('sh_confirm',{a:money(q.total)}))}</button>`};
}
A.sbSeats=d=>{const sb=S.sb;sb.seats=clamp(sb.seats+(+d.v),1,Math.min(3,sb.x.left));renderSheet()};
A.sbRepeat=()=>{S.sb.repeat=!S.sb.repeat;renderSheet()};
A.sbPay=()=>{const sb=S.sb;const prev=S.sheet;openPaySheet(()=>sb.pay,id=>{sb.pay=id;showSheet(shBookSheet)},shQuote().total)};
A.sbPromo=()=>{const sb=S.sb;openPromoSheet(()=>sb.promo,c=>{sb.promo=c;showSheet(shBookSheet)},'shared',shQuote().sub);};
A.sbConfirm=()=>{
  const sb=S.sb,x=sb.x,u=U(),q=shQuote(),d=drvById(x.r.drv);
  const left=seatsLeft(x.r,x.dayTs);if(sb.seats>left){toast(t('err_seats',{n:left}),{icon:'alert'});return}
  if(sb.pay==='wallet'&&u.wallet<q.total){toast(t('pay_low'),{icon:'alert'});return}
  const ts=x.dayTs+x.pmin*60000;
  if(ts<Date.now()-5*60000){toast(t('err_when'),{icon:'alert'});return}
  let path=[];for(let i=x.a.i;i<x.b.i;i++){const seg=roadPath(PL[x.r.stops[i]],PL[x.r.stops[i+1]],x.r.id+i);path=path.length?path.concat(seg.slice(1)):seg}
  const tr={id:uid(),kind:'shared',status:'confirmed',routeId:x.r.id,from:{...x.sA},to:{...x.sB},veh:'comfort',km:+x.km.toFixed(1),min:Math.max(6,x.arrive-x.pmin),
    fare:{seat:x.fare,fee:q.fee},seats:sb.seats,disc:q.disc,promo:q.disc?sb.promo:null,total:q.total,pay:sb.pay,luggage:{s:0,m:0,l:0},ts,dayTs:x.dayTs,created:Date.now(),
    recurring:sb.repeat,drv:{...d},pin:String(1000+Math.floor(Math.random()*9000)),phaseT:0,progress:0,code:'FlyCaro'+(100000+Math.floor(Math.random()*899999)),rating:null,chat:[],pathB:path,others:hash(x.r.id+x.dayTs)%3+1};
  u.trips.unshift(tr);addRecent(x.sB);save();closeSheet();
  toast(t('sh_ok_t'),{icon:'check'});go('detail',{id:tr.id});
  setTimeout(()=>{const t2=U()&&U().trips.find(z=>z.id===tr.id);if(t2&&t2.status==='confirmed')notify('ride','sh_ok_t','sh_ok_b',{d:{en:d.en,ur:d.ur},w:whenLabel(ts)},{n:'detail',id:tr.id})},2500);
};
A.trackTrip=d=>{
  const tr=U().trips.find(z=>z.id===d.id);if(!tr)return;if(activeTrip()){toast(t('have_active'),{icon:'alert'});go('trip',{id:activeTrip().id});return}
  assignDriver(tr);ensureEngine();go('trip',{id:tr.id});
};
/* ================= LUXURY CATALOG ================= */
const luxName=x=>LANG==='ur'?x.ur:x.en;
const luxPhoto=x=>(x.photos&&x.photos[0])||VASSET[x.k==='bike'?'bike':'comfort'];
const luxFallback=x=>VASSET[x.k==='bike'?'bike':'comfort'];
function luxPrice(x,hrs){return hrs>=24?x.rate*16:x.rate*hrs}
function busyOn(x,ts){return hash(x.id+new Date(ts).toDateString())%5===0}
function luxOverlap(u,x,s,e){return u.trips.find(z=>z.item&&z.item.id===x.id&&(z.status==='confirmed'||z.status==='scheduled'||ACTIVE.includes(z.status))&&s<z.endTs&&e>z.ts)}
SC.lux=(p)=>{
  const kind=p.kind,u=U();if(!S.lf||S.lf.kind!==kind)S.lf={kind,type:'all',date:localISO(dayStart(1)+10*3600e3).slice(0,10),loading:true,shown:false};
  const f=S.lf;
  const types=kind==='car'?['all','sedan','suv','exec','van','occ']:['all','sport','cruiser','touring','classic'];
  const ts=new Date(f.date+'T12:00:00').getTime();
  const list=luxAll().filter(x=>x.k===kind&&(f.type==='all'||x.ty===f.type));
  let body;
  if(f.loading)body=skel(3,150);
  else if(!list.length)body=emptyState('search',t('no_items'));
  else body=list.map(x=>{
    const busy=busyOn(x,ts);
    return `<button class="card tap" data-a="luxOpen" data-id="${x.id}" style="margin-bottom:12px;padding:0;overflow:hidden"><div style="background:linear-gradient(135deg,var(--gold-bg),var(--tint));height:118px;padding:10px 24px 0;display:grid;place-items:center;position:relative"><div style="width:190px;max-width:70%;height:100px"><img class="vehicle-photo" data-veh="${x.k==='bike'?'bike':'comfort'}" src="${esc(luxPhoto(x))}" data-fallback="${luxFallback(x)}" alt="${esc(luxName(x))}" style="width:100%;height:100%;object-fit:contain"></div><span class="badge ${busy?'bad':'ok'}" style="position:absolute;top:10px;inset-inline-end:10px">${esc(t(busy?'booked':'available'))}</span></div>
    <div style="padding:12px 14px"><div class="row between" style="align-items:flex-start;gap:10px"><div class="grow"><div class="b" style="font-size:16.5px;line-height:1.3">${esc(luxName(x))}</div><div class="small muted">${esc(t('ty_'+x.ty))} · ${x.yr}</div>${x.owner?`<div class="tiny mt4" style="color:var(--brand-text)">${ic('bolt','xs')} ${esc(t('lx_by',{n:x.ownerName}))}</div>`:''}</div><div style="text-align:end;flex:none"><div class="b" style="color:var(--brand-text)">${money(x.rate)}</div><div class="tiny muted">${esc(t('per_hr'))}</div></div></div>
    <div class="row mt8 wrapr small muted" style="gap:14px">${x.k==='car'?`<span class="row" style="gap:5px">${ic('users','sm')}${x.seats}</span><span class="row" style="gap:5px">${ic('luggage','sm')}${x.bags}</span><span class="row" style="gap:5px">${ic('user','sm')}${esc(t('with_chauf'))}</span>`:`<span>${esc(t('cc_n',{n:NUM(x.cc)}))}</span><span>${esc(t('hp_n',{n:x.hp}))}</span><span class="row" style="gap:5px">${ic('user','sm')}${esc(t('mode_rider'))}</span>`}</div></div></button>`}).join('');
  return{html:`<div class="scr">${head(t('cat_lux'))}<div class="scroll"><div class="seg" style="margin-bottom:12px"><button data-a="luxKind" data-k="car" class="${kind==='car'?'on':''}">${ic('car','sm')}${esc(t('lux_cars'))}</button><button data-a="luxKind" data-k="bike" class="${kind==='bike'?'on':''}">${ic('bike','sm')}${esc(t('lux_bikes'))}</button></div><div class="chips" style="flex-wrap:nowrap;overflow-x:auto;margin:0 -18px;padding:2px 18px 8px;scrollbar-width:none">${types.map(k=>`<button class="chip ${f.type===k?'on':''}" data-a="luxType" data-k="${k}">${esc(k==='all'?t('all'):t('ty_'+k))}</button>`).join('')}</div>
   <div class="fld mt8"><label for="ldate">${esc(t('lux_avail_on'))}</label><div class="inp">${ic('calendar','sm')}<input id="ldate" type="date" value="${f.date}" min="${localISO(Date.now()).slice(0,10)}" data-c="ldate" style="direction:ltr;text-align:start"></div></div>
   <div class="mt16">${body}</div></div></div>`,
   mount:()=>{if(S.lf.loading){clearTimeout(S.timers.lx);S.timers.lx=setTimeout(()=>{if(S.lf){S.lf.loading=false;if(cur().n==='lux')render()}},550)}}};
};
A.luxType=d=>{S.lf.type=d.k;render()};
A.luxKind=d=>{const c=cur();if(c.n!=='lux'||c.p.kind===d.k)return;c.p.kind=d.k;if(S.lf){S.lf.kind=d.k;S.lf.type='all'}render()};
I.ldate=el=>{if(el.value){S.lf.date=el.value;render()}};
A.luxOpen=d=>{const x=luxAll().find(z=>z.id===d.id);const ts=new Date((S.lf&&S.lf.date||localISO(dayStart(1)).slice(0,10))+'T10:00:00').getTime();
  S.lb={id:x.id,date:localISO(ts).slice(0,10),time:'10:00',hrs:x.k==='car'?4:2,from:null,extras:[],pay:U().defPay||'cash',promo:null};if(x.mode==='self')S.lb.mode='self';go('luxitem',{id:x.id})};
const EXTRAS={car:[['ex_deco',5000],['ex_meet',2000]],bike:[['ex_helmet',500],['ex_gear',1500]]};
const DEPOSIT={car:5000,bike:3000};
function lbQuote(x){
  const lb=S.lb,u=U();const base=luxPrice(x,lb.hrs);const ex=lb.extras.reduce((s,k)=>s+(EXTRAS[x.k].find(e=>e[0]===k)||[0,0])[1],0);
  const deposit=lb.mode==='self'?DEPOSIT[x.k]:0;const sub=base+ex+deposit;
  let disc=0;if(lb.promo){const c=promoCheck(lb.promo,'luxury_'+x.k,base+ex,u);if(c.ok)disc=c.amt;else lb.promo=null}
  return{base,ex,deposit,sub,disc,total:sub-disc};
}
SC.luxitem=(p)=>{
  const x=luxAll().find(z=>z.id===p.id);if(!x||!S.lb||S.lb.id!==x.id)return SC.home();
  const lb=S.lb,u=U(),q=lbQuote(x),pi=payInfo(u,lb.pay),durs=x.k==='car'?[4,6,8,12,24]:[2,4,8,12];
  const start=new Date(lb.date+'T'+lb.time).getTime();const self=lb.mode==='self';
  const specs=x.k==='car'?[['sp_seats',x.seats],['sp_bags',x.bags],['sp_year',x.yr],['sp_type',t('ty_'+x.ty)]]:[['sp_cc',t('cc_n',{n:NUM(x.cc)})],['sp_hp',t('hp_n',{n:x.hp})],['sp_year',x.yr],['sp_type',t('ty_'+x.ty)]];
  const bgs=['linear-gradient(135deg,var(--gold-bg),var(--tint))','linear-gradient(160deg,#F8B36B,#B133FF)','linear-gradient(160deg,#241638,#5A1C8C)'];
  return{html:`<div class="scr">${head(luxName(x))}<div class="scroll">
   <div class="hs" style="scroll-snap-type:x mandatory;gap:10px;padding-bottom:4px" aria-label="${esc(t('photos'))}">${bgs.map((b,i)=>`<div style="flex:0 0 100%;scroll-snap-align:center;height:190px;border-radius:24px;background:${b};display:grid;place-items:center;padding:14px 30px" role="img" aria-label="${esc(t('photos'))} ${i+1}/3"><img class="vehicle-photo" data-veh="${x.k==='bike'?'bike':'comfort'}" src="${esc((x.photos&&x.photos[i])||luxPhoto(x))}" data-fallback="${luxFallback(x)}" alt="${esc(luxName(x))}" style="width:100%;max-width:290px;height:150px;object-fit:contain"></div>`).join('')}</div>
   <div class="row between mt12" style="align-items:flex-start"><div class="grow"><h1 class="h2">${esc(luxName(x))}</h1><div class="small muted">${esc(t('ty_'+x.ty))}${!self?' · '+esc(t('with_chauf')):''}</div>${x.owner?`<div class="tiny mt4" style="color:var(--brand-text)">${ic('bolt','xs')} ${esc(t('lx_by',{n:x.ownerName}))}</div>`:''}</div><div style="text-align:end"><div class="b" style="font-size:18px;color:var(--brand-text)">${money(x.rate)}</div><div class="tiny muted">${esc(t('per_hr'))}</div></div></div>
   <div class="cats mt12" style="grid-template-columns:repeat(4,minmax(0,1fr));gap:8px">${specs.map(([k,v])=>`<div class="card flat" style="padding:10px 6px;text-align:center"><div class="tiny muted">${esc(t(k))}</div><div class="b small" style="overflow-wrap:anywhere">${esc(v)}</div></div>`).join('')}</div>
   <div class="chips mt12">${x.ft.filter(k=>!self||k!=='ft_chauf').map(k=>`<span class="badge gray">${esc(t(k))}</span>`).join('')}</div>
   <div class="sec"><h2>${esc(t('book_h2'))}</h2></div>
   ${x.mode==='chauffeur'||x.mode==='self'?`<span class="badge gray">${esc(t(x.mode==='self'?'mode_self':'mode_rider'))}</span>`:`<div class="seg"><button data-a="lbMode" data-m="chauffeur" class="${!self?'on':''}">${esc(t('mode_rider'))}</button><button data-a="lbMode" data-m="self" class="${self?'on':''}">${esc(t('mode_self'))}</button></div>`}
   ${self?`<div class="banner info mt8">${ic('info','sm')}<div>${esc(t('self_deposit_note',{a:money(DEPOSIT[x.k])}))}</div></div>
     <div class="fld mt12">${fld('lblic',t('license_no'),{ph:t('license_ph'),icon:'card',max:20,val:lb.licNum||''})}</div>
     <button type="button" class="card tap flat mt8" data-a="lbLicPhoto"><div class="row"><span class="lrow" style="padding:0;width:auto"><span class="ic ${lb.licPhoto?'ok':''}">${ic(lb.licPhoto?'check':'camera','sm')}</span></span><div class="grow small b">${esc(lb.licPhoto?t('license_uploaded'):t('license_upload'))}</div></div></button>
     <div class="ferr mt4" id="lblic-e" hidden></div>`:''}
   <div class="row mt12" style="align-items:flex-start"><div class="fld grow"><label for="lbd">${esc(t('start_date'))}</label><div class="inp"><input id="lbd" type="date" value="${lb.date}" min="${localISO(Date.now()).slice(0,10)}" data-c="lbd" style="direction:ltr;text-align:start"></div></div><div class="fld grow"><label for="lbt">${esc(t('start_time'))}</label><div class="inp"><input id="lbt" type="time" value="${lb.time}" data-c="lbt" style="direction:ltr;text-align:start"></div></div></div>
   <div class="fld mt12"><label>${esc(t('duration'))}</label><div class="chips">${durs.map(h=>`<button class="chip ${lb.hrs===h?'on':''}" data-a="lbHrs" data-h="${h}">${esc(h===24?t('full_day'):t('hrs_n',{n:h}))}</button>`).join('')}</div></div>
   <button class="card tap flat mt12" data-a="lbFrom"><div class="row"><span class="lrow" style="padding:0;width:auto"><span class="ic">${ic('pin')}</span></span><div class="grow"><div class="tiny muted">${esc(t('pickup_loc'))}</div><div class="b ell">${lb.from?esc(pn(lb.from)):`<span class="muted">${esc(t('set_pickup'))}</span>`}</div></div>${ic('chev','chev flip')}</div></button>
   <div class="fld mt12"><label>${esc(t('extras'))}</label><div class="chips">${EXTRAS[x.k].map(([k,a])=>`<button class="chip ${lb.extras.includes(k)?'on':''}" data-a="lbEx" data-k="${k}">${lb.extras.includes(k)?ic('check','sm'):ic('plus','sm')}${esc(t(k))} · ${money(a)}</button>`).join('')}</div></div>
   <div class="ferr mt8" id="lb-e" hidden></div>
   <div class="group mt12"><button class="lrow" data-a="lbPay"><span class="ic">${ic(pi.icon)}</span><div class="grow"><div class="tiny muted">${esc(t('pay_with'))}</div><div class="b ell">${esc(pi.name)}</div>${lb.pay==='cash'?`<div class="tiny muted">${esc(t('pay_pickup'))}</div>`:''}</div>${ic('chev','chev sm flip')}</button>
   <button class="lrow" data-a="lbPromo"><span class="ic ok">${ic('tag')}</span><div class="grow"><div class="tiny muted">${esc(t('promo_l'))}</div><div class="b ell">${lb.promo?`<span class="ltr">${esc(lb.promo)}</span> · −${money(q.disc)}`:esc(t('add_promo'))}</div></div>${ic('chev','chev sm flip')}</button></div>
   <div class="card flat mt12"><div class="kv"><span>${esc(lb.hrs===24?t('full_day'):t('hrs_n',{n:lb.hrs}))}</span><span>${money(q.base)}</span></div>${q.ex?`<div class="kv"><span>${esc(t('extras'))}</span><span>${money(q.ex)}</span></div>`:''}${q.deposit?`<div class="kv"><span>${esc(t('deposit_l'))}</span><span>${money(q.deposit)}</span></div>`:''}${q.disc?`<div class="kv disc"><span>${esc(t('f_disc',{c:lb.promo}))}</span><span>−${money(q.disc)}</span></div>`:''}<div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(q.total)}</span></div><div class="tiny muted mt4">${esc(t('ends',{w:whenLabel(start+lb.hrs*3600e3)}))}</div></div>
  </div><div class="foot"><button class="btn" data-a="lbConfirm">${esc(t('lux_confirm',{a:money(q.total)}))}</button></div></div>`};
};
L({book_h2:['Book this vehicle','یہ گاڑی بُک کریں'],
self_deposit_note:['Self-drive includes a refundable security deposit of {a}, returned after the rental ends undamaged.','خود چلانے میں {a} کا قابلِ واپسی سیکیورٹی ڈپازٹ شامل ہے، جو کرائے کے بغیر نقصان کے ختم ہونے پر واپس ہوتا ہے۔'],
license_no:['Driving license number','ڈرائیونگ لائسنس نمبر'],license_ph:['e.g. KHI-123456','مثلاً KHI-123456'],
license_upload:['Upload license photo','لائسنس کی تصویر اپلوڈ کریں'],license_uploaded:['License photo selected','لائسنس کی تصویر منتخب ہو گئی'],
deposit_l:['Refundable deposit','قابلِ واپسی ڈپازٹ'],err_license:['Enter your license number','اپنا لائسنس نمبر لکھیں'],err_license_photo:['Upload a photo of your license','اپنے لائسنس کی تصویر اپلوڈ کریں'],
rent_h:['Self-drive rental','سیلف ڈرائیو کرایہ'],rent_start:['Start Rental','کرایہ شروع کریں'],rent_progress:['Rental in progress','کرایہ جاری ہے'],rent_remaining:['{t} remaining','{t} باقی'],
});
I.lbd=el=>{if(el.value){S.lb.date=el.value;render()}};I.lbt=el=>{if(el.value){S.lb.time=el.value;render()}};
document.addEventListener('input',e=>{if(e.target&&e.target.id==='lblic'&&S.lb)S.lb.licNum=e.target.value});
A.lbHrs=d=>{S.lb.hrs=+d.h;render()};
A.lbEx=d=>{const a=S.lb.extras,i=a.indexOf(d.k);if(i>=0)a.splice(i,1);else a.push(d.k);render()};
A.lbMode=d=>{const li=$('#lblic');if(li)S.lb.licNum=li.value;S.lb.mode=d.m;render()};
A.lbLicPhoto=()=>{
  const input=document.createElement('input');input.type='file';input.accept='image/jpeg,image/png,image/webp';
  const listing=S.lb;
  input.onchange=async()=>{
    const file=input.files[0];if(!file)return;
    try{
      const photo=await imgThumb(file,1000,.77);
      if(listing!==S.lb)return;
      S.lb.licPhoto=photo;render();toast(t('license_uploaded'),{icon:'check'});
    }catch{toast(t('err_license_photo'),{icon:'alert'})}
  };input.click();
};
A.lbFrom=()=>{S.pickCb=p=>{S.lb.from=p};go('pick',{field:'from'})};
A.lbPay=()=>{const x=luxAll().find(z=>z.id===S.lb.id);openPaySheet(()=>S.lb.pay,id=>{S.lb.pay=id;render()},lbQuote(x).total)};
A.lbPromo=()=>{const x=luxAll().find(z=>z.id===S.lb.id);openPromoSheet(()=>S.lb.promo,c=>{S.lb.promo=c;render()},'luxury_'+x.k,lbQuote(x).base+lbQuote(x).ex)};
A.lbConfirm=()=>{
  const lb=S.lb,x=luxAll().find(z=>z.id===lb.id),u=U(),q=lbQuote(x),self=lb.mode==='self';const e=$('#lb-e');const err=m=>{e.textContent=m;e.hidden=false;e.scrollIntoView({block:'center',behavior:'smooth'})};
  e.hidden=true;setErr('lblic','');
  const start=new Date(lb.date+'T'+lb.time).getTime(),end=start+lb.hrs*3600e3;
  if(isNaN(start)||start<Date.now()+2*3600e3)return err(t('err_start'));
  if(!lb.from)return err(t('err_pickup'));
  if(self&&!val('lblic')){setErr('lblic',t('err_license'));return}
  if(self&&!lb.licPhoto)return err(t('err_license_photo'));
  if(x.owner?Object.values(mk().rent||{}).some(z=>z.listing===x.mid&&['requested','confirmed','ongoing'].includes(z.status)&&start<z.endTs&&end>z.ts):busyOn(x,start))return err(t('err_booked'));
  if(luxOverlap(u,x,start,end))return err(t('err_conflict'));
  if(lb.pay==='wallet'&&u.wallet<q.total){toast(t('pay_low'),{icon:'alert'});return}
  const kind='luxury_'+x.k;
  let drv=null,path=null;
  if(!x.owner)return err(t('err_booked'));
  const to=self?{...lb.from}:{...lb.from,x:clampX(lb.from.x+2.2),y:clampY(lb.from.y-1.6),id:'loop',en:lb.from.en,ur:lb.from.ur};
  const tr={id:uid(),kind,status:'confirmed',selfDrive:self,item:{id:x.id,en:x.en,ur:x.ur,art:x.art,col:x.col,k:x.k,ty:x.ty},from:{...lb.from},to,km:0,min:lb.hrs*60,fare:{base:q.base,ex:q.ex,deposit:q.deposit},hrs:lb.hrs,extras:[...lb.extras],disc:q.disc,promo:q.disc?lb.promo:null,total:q.total,pay:lb.pay,luggage:{s:0,m:0,l:0},ts:start,endTs:end,created:Date.now(),
    license:self?{num:val('lblic'),photo:lb.licPhoto}:null,drv,phaseT:0,progress:0,code:'FlyCaro'+(100000+Math.floor(Math.random()*899999)),rating:null,chat:[],pathB:path};
  if(x.owner){tr.status='scheduled';tr.rentReq=true;tr.owner=x.owner;tr.item.owner=x.ownerName;if(!self)tr.drv={id:'u:'+x.owner,en:x.ownerName,ur:x.ownerName,car:x.en,plate:'',col:['',''],r:5,n:0,y:1,cat:'comfort'};const rid='RT'+uid();tr.rentId=rid;mk().rent[rid]={id:rid,listing:x.mid,item:{en:x.en,k:x.k,ty:x.ty,art:x.art,col:x.col},owner:x.owner,pax:u.id,paxName:u.name,ts:start,endTs:end,hrs:lb.hrs,mode:self?'self':'chauffeur',from:{...lb.from},total:q.total,pay:lb.pay,status:'requested',upd:Date.now()};saveNow()}
  if(lb.pay!=='cash'){tr.prepaid=true;if(lb.pay==='wallet'){u.wallet-=q.total;addTx('out',q.total,'tx_lux')}else addTx('info',q.total,'tx_lux')}
  if(tr.promo)u.promoUsed.push(tr.promo);
  u.trips.unshift(tr);save();S.lb=null;
  notify('ride','lux_ok_t','lux_ok_b',{n:{en:x.en,ur:x.ur},w:whenLabel(start)},{n:'detail',id:tr.id},true);
  reset('home');go('detail',{id:tr.id});toast(t(x.owner?'rent_req_t':'lux_ok_t'),{icon:'check'});
};
/* ---------- self-drive rental timer ---------- */
function rentDurTxt(tr){const left=Math.max(0,tr.hrs*3600-(tr.rentPhase||0));const h=Math.floor(left/3600),m=Math.floor((left%3600)/60);return durTxt(h*60+m)}
A.rentStart=d=>{
  const u=U(),tr=u.trips.find(x=>x.id===d.id);if(!tr)return;
  tr.status='ongoing';tr.rentPhase=0;tr.rentRealDur=clamp(tr.hrs*3,16,40);save();render();
  clearInterval(S.timers['rent'+tr.id]);
  S.timers['rent'+tr.id]=setInterval(()=>{
    const t2=U()&&U().trips.find(x=>x.id===tr.id);if(!t2||t2.status!=='ongoing'){clearInterval(S.timers['rent'+tr.id]);return}
    t2.rentPhase=(t2.rentPhase||0)+1;const frac=t2.rentPhase/t2.rentRealDur;
    if(frac>=1){t2.status='completed';t2.doneAt=Date.now();clearInterval(S.timers['rent'+tr.id]);save();
      notify('ride','n_done_t','n_done_b',{a:money(t2.total)},{n:'rate',id:t2.id},cur().n==='detail'&&cur().p.id===t2.id);
      if(cur().n==='detail'&&cur().p.id===tr.id)go('rate',{id:tr.id});else render();
      return;
    }
    save();const el=$('#rentrem');if(el)el.textContent=t('rent_remaining',{t:rentDurTxt(t2)});
    const pr=$('#rentprog i');if(pr)pr.style.width=(frac*100)+'%';
  },1000);
};
