'use strict';
/* ================= STRINGS: CITY TO CITY ================= */
L({
ic_h:['City to City','شہر تا شہر'],ic_from:['From city','کس شہر سے'],ic_to:['To city','کس شہر تک'],
ic_date:['Travel date','سفر کی تاریخ'],ic_search:['Search rides','رائیڈز تلاش کریں'],
ic_results_h:['Available options','دستیاب آپشنز'],ic_dur:['~{h} hrs','~{h} گھنٹے'],ic_dist:['{n} km','{n} کلومیٹر'],
ic_economy:['Economy Car','اکانومی کار'],ic_business:['Business Car','بزنس کار'],ic_coaster:['Van / Coaster','وین / کوسٹر'],
ic_dep:['Departures','روانگی کے اوقات'],ic_select:['Select','منتخب کریں'],ic_book_h:['Confirm booking','بکنگ کنفرم کریں'],
ic_same_city:['Pick two different cities','دو مختلف شہر منتخب کریں'],ic_confirm:['Confirm · {a}','کنفرم کریں · {a}'],
ic_confirmed_t:['Intercity ride confirmed','بین الشہری رائیڈ کنفرم'],ic_confirmed_b:['{d} will take you from {a} to {b}.','{d} آپ کو {a} سے {b} تک لے جائیں گے۔'],
ic_start:['Start Trip','سفر شروع کریں'],ic_on_way:['On the way to {c}','{c} کی طرف روانہ'],ic_remaining:['{t} remaining','{t} باقی'],
ic_route_l:['Route','روٹ'],tx_intercity:['Intercity booking','بین الشہری بکنگ'],
});
const CITIES=['Karachi','Lahore','Islamabad','Hyderabad','Multan','Faisalabad','Peshawar','Quetta','Sukkur','Rawalpindi'];
const CITY_DIST={};
(function(){
  const coord={Karachi:[24.86,67.01],Lahore:[31.55,74.34],Islamabad:[33.68,73.05],Hyderabad:[25.4,68.37],Multan:[30.2,71.47],Faisalabad:[31.42,73.09],Peshawar:[34.0,71.54],Quetta:[30.18,66.99],Sukkur:[27.7,68.86],Rawalpindi:[33.6,73.07]};
  CITIES.forEach(a=>CITIES.forEach(b=>{if(a===b)return;const[a1,a2]=coord[a],[b1,b2]=coord[b];const d=Math.hypot(a1-b1,a2-b2)*111;CITY_DIST[a+'|'+b]=Math.round(d)}));
})();
const IC_VEH=[{k:'economy',en:'Economy Car','icon':'sedan',seats:4,rate:9,base:800},{k:'business',en:'Business Car',icon:'sedan',seats:4,rate:15,base:1500},{k:'coaster',en:'Van / Coaster',icon:'van',seats:20,rate:22,base:2500}];
SC.intercity=()=>{
  if(!S.ic)S.ic={from:'Karachi',to:'Lahore',date:localISO(dayStart(1)).slice(0,10),seats:1};const d=S.ic;
  return{html:`<div class="scr">${head(t('ic_h'))}<div class="scroll">
   <div class="fld"><label>${esc(t('ic_from'))}</label><div class="chips" style="flex-wrap:nowrap;overflow-x:auto;margin:0 -18px;padding:2px 18px;scrollbar-width:none">${CITIES.map(c=>`<button class="chip ${d.from===c?'on':''}" data-a="icFrom" data-c="${c}">${c}</button>`).join('')}</div></div>
   <div class="fld mt12"><label>${esc(t('ic_to'))}</label><div class="chips" style="flex-wrap:nowrap;overflow-x:auto;margin:0 -18px;padding:2px 18px;scrollbar-width:none">${CITIES.map(c=>`<button class="chip ${d.to===c?'on':''}" data-a="icTo" data-c="${c}">${c}</button>`).join('')}</div></div>
   ${d.from===d.to?`<div class="banner err mt8">${ic('alert','sm')}<div>${esc(t('ic_same_city'))}</div></div>`:''}
   <div class="fld mt12"><label for="icdate">${esc(t('ic_date'))}</label><div class="inp">${ic('calendar','sm')}<input id="icdate" type="date" value="${d.date}" min="${localISO(Date.now()).slice(0,10)}" data-c="icdate" style="direction:ltr;text-align:start"></div></div>
   <div class="row between mt12"><div class="b">${esc(t('seats_l'))}</div><div class="stepper"><button data-a="icSeats" data-v="-1" ${d.seats<=1?'disabled':''}>${ic('minus','sm')}</button><span>${d.seats}</span><button data-a="icSeats" data-v="1" ${d.seats>=6?'disabled':''}>${ic('plus','sm')}</button></div></div>
  </div><div class="foot"><button class="btn ${d.from!==d.to?'':'off'}" data-a="icSearch">${ic('search','sm')}${esc(t('ic_search'))}</button></div></div>`};
};
A.icFrom=d=>{S.ic.from=d.c;render()};A.icTo=d=>{S.ic.to=d.c;render()};
I.icdate=el=>{if(el.value)S.ic.date=el.value};
A.icSeats=d=>{S.ic.seats=clamp(S.ic.seats+(+d.v),1,6);render()};
A.icSearch=()=>{if(S.ic.from===S.ic.to)return;go('intercity-results')};
SC['intercity-results']=()=>{
  const d=S.ic,km=CITY_DIST[d.from+'|'+d.to]||400,hrs=Math.max(2,Math.round(km/70));
  return{html:`<div class="scr">${head(t('ic_results_h'))}<div class="scroll">
   <div class="card flat"><div class="row"><div class="grow"><div class="b">${d.from} ${arrow()} ${d.to}</div><div class="small muted">${esc(t('ic_dist',{n:NUM(km)}))} · ${esc(t('ic_dur',{h:hrs}))} · ${esc(dayLabel(new Date(d.date).getTime()))}</div></div></div></div>
   ${(()=>{const list=realCitySearch(d).filter(x=>x.left>=(d.seats||1));return list.length?list.map(realRouteCard).join(''):emptyState('route',t('res_none'),t('ic_app_drv'))})()}
  </div></div>`};
};
function icDurTxt(tr){const left=Math.max(0,tr.icHrs*3600-((tr.icPhase||0)));const h=Math.floor(left/3600),m=Math.floor((left%3600)/60);return durTxt(h*60+m)}
