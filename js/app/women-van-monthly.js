'use strict';
/* ================= STRINGS: WOMEN VERIFICATION ================= */
L({
ver_h:['Identity Verification','شناختی تصدیق'],ver_sub:['Quick & secure','تیز اور محفوظ'],
ver_title:['Verify Your Identity','اپنی شناخت کی تصدیق کریں'],
ver_desc:['Your CNIC and selfie will be sent to an administrator for manual review.','آپ کا شناختی کارڈ نمبر اور سیلفی دستی جانچ کے لیے ایڈمن کو بھیجے جائیں گے۔'],
ver_how:['How it works','یہ کیسے کام کرتا ہے'],
ver_1_t:['Find a brightly-lit spot','ایک روشن جگہ تلاش کریں'],ver_1_s:['Indoor light or daylight works best','اندرونی روشنی یا دن کی روشنی بہترین ہے'],
ver_2_t:['Hold your phone at eye level','فون کو آنکھوں کی سطح پر رکھیں'],ver_2_s:['Center your face in the oval frame','اپنے چہرے کو بیضوی فریم کے درمیان رکھیں'],
ver_3_t:['Take a selfie and enter your CNIC','سیلفی لیں اور شناختی کارڈ نمبر لکھیں'],ver_3_s:['Just one selfie — you take it yourself','بس ایک سیلفی — آپ خود لیتی ہیں'],
ver_start:['Start Verification','تصدیق شروع کریں'],
ver_cam_h:['Center your face','اپنا چہرہ درمیان میں رکھیں'],ver_cam_p:['Make sure your face is well lit and fully visible','یقینی بنائیں چہرہ روشن اور مکمل نظر آئے'],
ver_take:['Take Photo','تصویر لیں'],ver_retake:['Retake','دوبارہ لیں'],ver_use:['Use Photo','یہ تصویر استعمال کریں'],
ver_captured:['Photo captured','تصویر لے لی گئی'],
ver_proc_h:['Verifying your identity…','آپ کی شناخت کی تصدیق ہو رہی ہے…'],ver_proc_p:['This usually takes a few seconds','عام طور پر چند سیکنڈ لگتے ہیں'],
ver_step_1:['Checking photo quality','تصویر کا معیار چیک ہو رہا ہے'],ver_step_2:['Checking CNIC details','شناختی کارڈ کی تفصیلات چیک ہو رہی ہیں'],ver_step_3:['Confirming with safety team','حفاظتی ٹیم سے تصدیق ہو رہی ہے'],
ver_done_h:['You\u2019re verified!','آپ کی تصدیق ہو گئی!'],ver_done_p:['Women Route, women-only shared routes, the female-driver option and Community are now open for you.','ویمن روٹ، خواتین کے شیئرڈ روٹس، خاتون ڈرائیور کا آپشن اور کمیونٹی اب آپ کے لیے کھل گئے ہیں۔'],wlock_h:['Women Route & Community','ویمن روٹ اور کمیونٹی'],wlock_s:['Verify once with a quick selfie and your CNIC to open Women Route, women-only shared routes, female drivers and Community.','ایک بار سیلفی اور شناختی کارڈ سے تصدیق کریں اور ویمن روٹ، خواتین کے شیئرڈ روٹس، خاتون ڈرائیورز اور کمیونٹی کھولیں۔'],
ver_start_riding:['Start riding','سفر شروع کریں'],
ver_demo:['Demo mode: this simulates the scan — no photo is uploaded or stored.','ڈیمو موڈ: یہ اسکین کی نقالی ہے — کوئی تصویر اپلوڈ یا محفوظ نہیں ہوتی۔'],
n_ver_t:['Women Route unlocked','ویمن روٹ کھل گیا'],n_ver_b:['You can now book verified, female-driver rides.','اب آپ تصدیق شدہ خاتون ڈرائیور رائیڈز بُک کر سکتی ہیں۔'],
});
function verSteps(n){return `<div class="row" style="justify-content:center;gap:6px">${[1,2,3,4].map(i=>`<span style="height:5px;border-radius:3px;flex:1;max-width:44px;background:${i<=n?'var(--brand)':'var(--line)'}"></span>`).join('')}</div>`}
SC['verify-intro']=()=>({html:`<div class="scr">${head(t('ver_h'))}<div class="scroll">
  <p class="muted center small mt4">${esc(t('ver_sub'))}</p><div class="mt8">${verSteps(1)}</div>
  <div style="display:grid;place-items:center;padding:30px 0 16px"><div style="position:relative;width:132px;height:132px;display:grid;place-items:center"><div style="position:absolute;inset:0;border-radius:50%;background:var(--tint)"></div><div style="position:absolute;inset:16px;border-radius:50%;background:var(--tint2)"></div><span class="logo" style="width:76px;height:76px;border-radius:50%;position:relative">${ic('shield','lg')}</span></div></div>
  <h1 class="h2 center">${esc(t('ver_title'))}</h1>
  <p class="muted center mt8" style="line-height:1.6">${esc(t('ver_desc'))}</p>
  <div class="card mt24"><div class="tiny muted b" style="letter-spacing:.04em">${esc(t('ver_how').toUpperCase())}</div>
    ${[1,2,3].map(i=>`<div class="row mt16" style="gap:12px;align-items:flex-start"><span style="width:30px;height:30px;border-radius:50%;border:2px solid var(--brand);color:var(--brand-text);display:grid;place-items:center;flex:none;font-weight:700">${i}</span><div class="grow"><div class="b">${esc(t('ver_'+i+'_t'))}</div><div class="small muted">${esc(t('ver_'+i+'_s'))}</div></div></div>`).join('')}</div>
  </div><div class="foot"><button class="btn" data-a="nav" data-to="verify-camera">${esc(t('ver_start'))}<span class="flip">→</span></button></div></div>`});
SC['verify-camera']=()=>{
  const cap=S.verCap,u=U();
  return{html:`<div class="scr">${head(t('ver_h'))}<div class="scroll">
  <div class="mt8">${verSteps(2)}</div>
  <h2 class="h2 center mt16">${esc(t('ver_cam_h'))}</h2><p class="muted center small mt4">${esc(t('ver_cam_p'))}</p>
  <div style="display:grid;place-items:center;padding:18px 0">
    <button style="position:relative;width:200px;height:250px" data-a="verTake" aria-label="${esc(t('ver_take'))}">
      <div style="position:absolute;inset:0;border-radius:50% / 42%;background:linear-gradient(160deg,var(--tint),var(--tint2));display:grid;place-items:center;overflow:hidden">
        ${cap?`<span style="position:absolute;inset:0;background:url(${cap}) center/cover"></span>`:S.verBusy?`<span class="spin"></span>`:`<span style="color:var(--brand-text);opacity:.5">${ic('camera','lg').replace('class="i lg"','class="i lg" style="width:70px;height:70px"')}</span>`}
      </div>
      <div style="position:absolute;inset:0;border-radius:50% / 42%;border:3px dashed ${cap?'var(--ok)':S.verErr?'var(--bad)':'var(--brand)'}"></div>
    </button>
  </div>
  ${cap?`<div class="banner ok">${ic('check','sm')}<div>${esc(t('ver_captured'))}</div></div>`:S.verErr?`<div class="banner err">${ic('alert','sm')}<div>${esc(S.verErr)}</div></div>`:''}
  <div class="mt16">${fld('vcnic',t('dr_cnic'),{ph:t('dr_cnic_ph'),icon:'card',im:'numeric',dir:'ltr',max:15,val:S.verCnic||''})}<div class="tiny muted mt4">${esc(t('ver_cnic_note'))}</div></div>
  <div class="banner info mt16">${ic('shield','sm')}<div>${esc(t('ver_checks'))}</div></div>
  <input type="file" id="verfile" accept="image/jpeg,image/png,image/webp" capture="user" hidden>
  </div><div class="foot">${cap?`<button class="btn" data-a="verUse">${esc(t('ver_use'))}</button><button class="btn line" data-a="verRetake">${esc(t('ver_retake'))}</button>`:`<button class="btn" data-a="verTake" id="vertakebtn">${ic('camera','sm')}${esc(t('ver_take'))}</button>`}</div></div>`,
  mount:()=>{cnicInput('vcnic');const i=$('#vcnic');if(i&&!i._v){i._v=1;i.addEventListener('input',()=>{S.verCnic=i.value})}const f=$('#verfile');if(f&&!f._b){f._b=1;f.addEventListener('change',()=>{const file=f.files&&f.files[0];f.value='';if(file)verPhoto(file)})}}};
};
async function verPhoto(file){S.verBusy=true;S.verErr='';render();const r=await checkDoc(file,'selfie',{});S.verBusy=false;if(r.ok){S.verCap=r.thumb;S.verMeta=r.meta}else{S.verCap=null;S.verErr=r.err}render()}
A.verTake=()=>{const f=$('#verfile');if(f)f.click()};
A.verRetake=()=>{S.verCap=null;S.verErr='';render();A.verTake()};
A.verUse=()=>{const c=fmtCnic(val('vcnic')||S.verCnic||'');S.verCnic=c;setErr('vcnic','');
  const e=cnicErr(c,'female');if(e){setErr('vcnic',t(e==='dr_err_cnic_g'?'ver_cnic_f':e));return}
  if(!S.verCap){S.verErr=t('ver_need_photo');render();return}
  const u=U();u.womenVer={cnic:c,selfie:S.verCap,meta:S.verMeta,at:Date.now()};saveNow();go('verify-processing')};
SC['verify-processing']=()=>U().womenVerified?SC['verify-done']():({html:`<div class="scr">${head(t('ver_h'))}<div class="scroll"><div class="card">
  <h2>${LANG==='ur'?'جائزہ باقی ہے':'Awaiting admin review'}</h2>
  <p class="muted mt8">${LANG==='ur'?'منظوری کے بعد ویمن روٹ کھلے گا۔':'Keep your connection active until upload finishes. Women Route opens after approval.'}</p>
  <button class="btn mt16" data-a="tab" data-id="home">${esc(t('nav_home'))}</button>
  </div></div></div>`});
SC['verify-done']=()=>({html:`<div class="scr"><div class="scroll">
  <div class="mt24">${verSteps(4)}</div>
  <div style="display:grid;place-items:center;padding:40px 0 16px"><div style="position:relative;width:132px;height:132px;display:grid;place-items:center"><div style="position:absolute;inset:0;border-radius:50%;background:var(--ok-bg)"></div><span style="width:76px;height:76px;border-radius:50%;background:var(--ok);color:#fff;display:grid;place-items:center;position:relative">${ic('check','lg')}</span></div></div>
  <h1 class="h2 center">${esc(t('ver_done_h'))}</h1>
  <p class="muted center mt8" style="line-height:1.6;max-width:320px;margin-inline:auto">${esc(t('ver_done_p'))}</p>
  </div><div class="foot"><button class="btn" data-a="verDone">${esc(t('ver_start_riding'))}</button></div></div>`});
A.verDone=()=>{S.tab='home';reset('home');startDraft('women')};
/* ---------- Book a Van ---------- */
L({van_h:['Book a Van','وین بُک کریں'],van_p:['Group trips made easy — tell us where, when and how many people. We’ll suggest the right vehicle.','گروپ سفر آسان — بتائیں کہاں، کب اور کتنے لوگ۔ ہم مناسب گاڑی تجویز کریں گے۔'],
van_oneway:['One way','یک طرفہ'],van_round:['Round trip','آنے جانے'],van_pax:['Passengers','مسافر'],van_pax_s:['Including you','آپ سمیت'],van_when:['When','کب'],
van_purpose:['What’s the trip for?','یہ سفر کس لیے ہے؟'],vp_picnic:['Picnic','پکنک'],vp_airport:['Airport transfer','ایئرپورٹ ٹرانسفر'],vp_wedding:['Wedding','شادی'],vp_office:['Office outing','آفس آؤٹنگ'],vp_school:['School trip','اسکول ٹرپ'],vp_other:['Other','دیگر'],
van_opts:['Options','آپشنز'],van_ac:['Air-conditioned','ایئر کنڈیشنڈ'],van_ac_s:['+8% for AC vehicles','اے سی گاڑی پر +8%'],van_wait:['Driver waiting','ڈرائیور کا انتظار'],van_wait_s:['Hours the driver waits at destination','منزل پر ڈرائیور کے انتظار کے گھنٹے'],
van_suggested:['Suitable vehicles','موزوں گاڑیاں'],van_seats:['{n} seats','{n} سیٹیں'],van_bags:['{n} bags','{n} بیگ'],van_too_small:['Too small for {n}','{n} کے لیے چھوٹی'],best_fit:['Best fit','بہترین موزوں'],van_roomy:['Extra room','زیادہ جگہ'],van_util:['{a} of {b} seats used','{b} میں سے {a} سیٹیں'],
van_more:['Need more than 45 seats? Book multiple vehicles — e.g. 2 × Coaster for 52 people.','45 سے زیادہ سیٹیں؟ کئی گاڑیاں بُک کریں — مثلاً 52 لوگوں کے لیے 2 × کوسٹر۔'],
f_van_base:['Base ({v})','بنیادی ({v})'],f_van_ac:['Air-conditioning','ایئر کنڈیشننگ'],f_van_wait:['Waiting ({n} h)','انتظار ({n} گھنٹے)'],f_van_round:['Return journey','واپسی کا سفر'],
van_err_to:['Choose a destination','منزل منتخب کریں'],van_err_purpose:['Choose what the trip is for','سفر کا مقصد منتخب کریں'],van_book:['Book {v} · {a}','{v} بُک کریں · {a}'],van_sched:['Schedule {v} · {a}','{v} شیڈول کریں · {a}'],van_ok:['Van booked — confirming your driver','وین بُک ہو گئی — ڈرائیور کی تصدیق ہو رہی ہے']});
const VANV=[
 {k:'apv',en:'Suzuki APV',ur:'سوزوکی اے پی وی',model:'Suzuki APV',cap:7,bags:4,rate:55,base:900,art:'van',col:'#ECE8F2',wait:250},
 {k:'hiace',en:'Toyota Hiace',ur:'ٹویوٹا ہائی ایس',model:'Toyota Hiace',cap:12,bags:8,rate:75,base:1300,art:'van',col:'#FFFFFF',wait:350},
 {k:'grand',en:'Hiace Grand Cabin',ur:'ہائی ایس گرینڈ کیبن',model:'Toyota Hiace Grand Cabin',cap:15,bags:10,rate:90,base:1600,art:'van',col:'#B9B4C8',wait:400},
 {k:'coaster',en:'Toyota Coaster',ur:'ٹویوٹا کوسٹر',model:'Toyota Coaster',cap:26,bags:16,rate:130,base:2600,art:'van',col:'#7C3AED',wait:550},
 {k:'bus',en:'Luxury Coach',ur:'لگژری کوچ',model:'Yutong Luxury Coach',cap:45,bags:30,rate:190,base:4500,art:'van',col:'#1E3A8A',wait:800},
];
const vvn=k=>{const v=VANV.find(x=>x.k===k)||VANV.find(x=>x.k==='hiace');return LANG==='ur'?v.ur:v.en};
const VAN_PURPOSE=['picnic','airport','wedding','office','school','other'];
function vanQuote(d,v){
  const one=d.to?routeKm(d.from,[],d.to):0,km=one*(d.round?2:1);
  const base=v.base,distA=Math.round(v.rate*one),ret=d.round?Math.round(v.rate*one*.8):0;
  const ac=d.ac?Math.round((base+distA+ret)*.08):0,wait=(d.wait||0)*v.wait,fee=50;
  const rec=r5(base+distA+ret+ac+wait+fee),bounds=adjBounds(rec),adj=clamp(d.adj||0,bounds.min,bounds.max);
  return{km,one,base,dist:distA,ret,ac,wait,waitH:d.wait||0,fee,rec,bounds,adj,total:rec+adj,min:tripMin(km)+(d.wait||0)*60,v:v.k};
}
function vanFareHTML(q,adj,total,km){
  let h=`<div class="kv"><span>${esc(t('f_van_base',{v:vvn(q.v)}))}</span><span>${money(q.base)}</span></div><div class="kv"><span>${esc(t('f_dist'))} (${esc(t('km',{n:(+(q.one||km||0)).toFixed(1)}))})</span><span>${money(q.dist)}</span></div>`;
  if(q.ret)h+=`<div class="kv"><span>${esc(t('f_van_round'))}</span><span>${money(q.ret)}</span></div>`;
  if(q.ac)h+=`<div class="kv"><span>${esc(t('f_van_ac'))}</span><span>${money(q.ac)}</span></div>`;
  if(q.wait)h+=`<div class="kv"><span>${esc(t('f_van_wait',{n:q.waitH}))}</span><span>${money(q.wait)}</span></div>`;
  if(q.fee)h+=`<div class="kv"><span>${esc(t('f_fee'))}</span><span>${money(q.fee)}</span></div>`;
  if(adj)h+=`<div class="kv ${adj>0?'up':'disc'}"><span>${esc(t(adj>0?'f_adj_up':'f_adj_dn'))}</span><span>${adj>0?'+':'−'}${money(Math.abs(adj))}</span></div>`;
  return h+`<div class="kv tot"><span>${esc(t('f_total'))}</span><span>${money(total)}</span></div>`;
}
SC.van=()=>{
  const u=U();if(!S.vanD)S.vanD={purpose:'',seats:10,type:null,from:myLoc(),to:null,when:'now',ts:null,round:false,ac:true,wait:0,adj:0,pay:u.defPay||'cash',remind:30};const d=S.vanD;
  const fit=VANV.filter(v=>v.cap>=d.seats);
  if(!d.type||!fit.some(v=>v.k===d.type))d.type=fit[0]?fit[0].k:VANV[VANV.length-1].k;
  const selV=VANV.find(v=>v.k===d.type),q=vanQuote(d,selV);d.adj=q.adj;
  const later=d.when==='later',pi=payInfo(u,d.pay);
  const row=(k,label,p,act)=>`<div class="pstop"><span class="mk">${k==='f'?'<span class="dt"></span>':'<span class="sq"></span>'}</span><button class="pbody" data-a="${act}"><div class="tiny muted">${esc(label)}</div><div class="b ell" style="font-size:16px">${p?esc(pn(p)):`<span class="muted">${esc(t('set_dest'))}</span>`}</div></button>${k==='t'?`<span class="pact"><button data-a="vanSwap" aria-label="${esc(t('swap'))}">${ic('swap','sm')}</button></span>`:''}</div>`;
  const route=d.to?roadPath(d.from,d.to,'van'):null;
  const vehs=VANV.map(v=>{const ok=v.cap>=d.seats,on=d.type===v.k,vq=d.to?vanQuote({...d,adj:0},v):null,util=Math.min(1,d.seats/v.cap);
    const tag=!ok?`<span class="badge bad">${esc(t('van_too_small',{n:d.seats}))}</span>`:fit[0]&&fit[0].k===v.k?`<span class="badge ok">${esc(t('best_fit'))}</span>`:util<.5?`<span class="badge gray">${esc(t('van_roomy'))}</span>`:'';
    return `<button class="veh ${on?'on':''} ${ok?'':'dis'}" data-a="vanPick" data-k="${v.k}" aria-pressed="${on}"><div class="vi">${vehPic('xl')}</div><div class="grow"><div class="row gap6 wrapr" style="gap:6px"><b>${esc(vvn(v.k))}</b>${tag}</div><div class="small muted">${esc(t('van_seats',{n:v.cap}))} · ${esc(t('van_bags',{n:v.bags}))}</div>${ok?`<div class="capbar ${util>.9?'warn':''}"><i style="width:${Math.round(util*100)}%"></i></div><div class="xs muted">${esc(t('van_util',{a:d.seats,b:v.cap}))}</div>`:''}</div><div class="vp">${vq?money(on?q.total:vq.rec):''}</div></button>`}).join('');
  const canBook=!!d.to&&fit.length;
  return{html:`<div class="scr">${head(t('van_h'))}<div class="scroll">
   <p class="muted small" style="line-height:1.6">${esc(t('van_p'))}</p>
   <div class="seg mt12"><button data-a="vanRound" data-v="0" class="${!d.round?'on':''}">${ic('route','sm')}${esc(t('van_oneway'))}</button><button data-a="vanRound" data-v="1" class="${d.round?'on':''}">${ic('repeat','sm')}${esc(t('van_round'))}</button></div>
   <div class="plan-card mt12">${row('f',t('pickup'),d.from,'vanFrom')}${row('t',t('dest'),d.to,'vanTo')}</div>
   ${route?`<div class="mt12" style="height:150px;border-radius:20px;overflow:hidden;border:1px solid var(--line);position:relative">${mapBox({pts:route,route,marks:[{kind:'from',x:d.from.x,y:d.from.y},{kind:'to',x:d.to.x,y:d.to.y}],aspect:2.6,cw:420,pad:.3,minW:5,flow:true},'','height:100%','van')}<span class="mapchip" style="bottom:10px;inset-inline-start:10px">${ic('route','xs')}${esc(t('km',{n:q.km.toFixed(1)}))} · ${esc(durTxt(q.min))}</span></div>`:''}
   <div class="ferr mt4" id="vanto-e" hidden>${esc(t('van_err_to'))}</div>
   <div class="card flat mt12"><div class="row between"><div class="row"><span class="ic">${ic('users')}</span><div><div class="b">${esc(t('van_pax'))}</div><div class="tiny muted">${esc(t('van_pax_s'))}</div></div></div><div class="stepper"><button data-a="vanSeats" data-v="-1" ${d.seats<=1?'disabled':''} aria-label="−">${ic('minus','sm')}</button><span>${d.seats}</span><button data-a="vanSeats" data-v="1" ${d.seats>=45?'disabled':''} aria-label="+">${ic('plus','sm')}</button></div></div>
    <div class="chips mt12">${[4,7,12,15,20,26,40].map(n=>`<button class="chip ${d.seats===n?'on':''}" data-a="vanSeatsSet" data-v="${n}" style="padding:5px 11px;font-size:12.5px">${n}</button>`).join('')}</div>${d.seats>=45?`<div class="banner info mt8">${ic('info','sm')}<div>${esc(t('van_more'))}</div></div>`:''}</div>
   <div class="sec"><h2>${esc(t('van_when'))}</h2></div>
   <div class="seg"><button data-a="vanWhen" data-w="now" class="${!later?'on':''}">${ic('bolt','sm')} ${esc(t('now'))}</button><button data-a="vanWhen" data-w="later" class="${later?'on':''}">${ic('calendar','sm')} ${esc(t('later'))}</button></div>
   ${later?`<div class="chips mt12">${schedQuick(d.ts).replace(/data-a="schedQ"/g,'data-a="vanSchedQ"')}</div><div class="fld mt12"><label for="vsched">${esc(t('sched_at'))}</label><div class="inp" id="vsched-w">${ic('clock','sm')}<input id="vsched" type="datetime-local" value="${localISO(d.ts||Date.now()+3600000)}" min="${localISO(Date.now()+20*60000)}" max="${localISO(Date.now()+7*864e5)}" data-c="vsched" style="direction:ltr;text-align:start"></div><div class="ferr" id="vsched-e" hidden></div></div>
     <div class="fld mt12"><label>${ic('bell','xs')} ${esc(t('remind_l'))}</label><div class="chips">${remindChips(d.remind||30,'vanRemind')}</div></div>`:''}
   <div class="sec"><h2>${esc(t('van_purpose'))}</h2></div>
   <div class="chips">${VAN_PURPOSE.map(k=>`<button class="chip ${d.purpose===k?'on':''}" data-a="vanPurpose" data-k="${k}">${esc(t('vp_'+k))}</button>`).join('')}</div><div class="ferr mt4" id="vanp-e" hidden>${esc(t('van_err_purpose'))}</div>
   <div class="sec"><h2>${esc(t('van_opts'))}</h2></div>
   <div class="group"><button class="lrow" data-a="vanAc" role="switch" aria-checked="${d.ac}"><span class="ic sm blue">${ic('sparkle','sm')}</span><div class="grow"><div class="b small">${esc(t('van_ac'))}</div><div class="tiny muted">${esc(t('van_ac_s'))}</div></div><span class="sw ${d.ac?'on':''}"></span></button>
    <div class="lrow"><span class="ic sm warn">${ic('clock','sm')}</span><div class="grow"><div class="b small">${esc(t('van_wait'))}</div><div class="tiny muted">${esc(t('van_wait_s'))}</div></div><div class="stepper"><button data-a="vanWait" data-v="-1" ${!d.wait?'disabled':''} aria-label="−">${ic('minus','sm')}</button><span>${d.wait}h</span><button data-a="vanWait" data-v="1" ${d.wait>=8?'disabled':''} aria-label="+">${ic('plus','sm')}</button></div></div></div>
   <div class="sec"><h2>${esc(t('van_suggested'))}</h2></div><div>${vehs}</div>
   ${d.to?fareAdjBox(q,VANV.indexOf(selV)+6,'vanAdj'):''}
   <div class="group mt16"><button class="lrow" data-a="vanPay"><span class="ic">${ic(pi.icon)}</span><div class="grow"><div class="tiny muted">${esc(t('pay_with'))}</div><div class="b ell">${esc(pi.name)}</div></div>${ic('chev','chev sm flip')}</button></div>
   ${d.to?`<div class="sec"><h2>${esc(t('fare_l'))}</h2></div><div class="card flat">${compactFare(q.total,q.km)}</div>`:''}
   </div><div class="foot">${d.to?`<div class="row between"><span class="muted small">${esc(t('est_sel',{v:vvn(d.type)}))}</span><b style="font-size:21px" class="num">${money(q.total)}</b></div>`:''}<button class="btn ${canBook?'':'off'}" data-a="vanGo" id="vanbtn">${d.to?esc(t(later?'van_sched':'van_book',{v:vvn(d.type),a:money(q.total)})):esc(t('van_err_to'))}</button></div></div>`};
};
A.vanPurpose=d=>{S.vanD.purpose=d.k;render()};
A.vanPick=d=>{const v=VANV.find(x=>x.k===d.k);if(v.cap<S.vanD.seats)return;S.vanD.type=d.k;render()};
A.vanFrom=()=>{S.pickCb=p=>{S.vanD.from=p};go('pick',{field:'from'})};
A.vanTo=()=>{S.pickCb=p=>{S.vanD.to=p};go('pick',{field:'to'})};
A.vanSwap=()=>{const d=S.vanD;if(!d.to)return;[d.from,d.to]=[d.to,d.from];render()};
A.vanSeats=d=>{S.vanD.seats=clamp(S.vanD.seats+(+d.v),1,45);render()};
A.vanSeatsSet=d=>{S.vanD.seats=+d.v;render()};
A.vanRound=d=>{S.vanD.round=d.v==='1';render()};
A.vanAc=()=>{S.vanD.ac=!S.vanD.ac;render()};
A.vanWait=d=>{S.vanD.wait=clamp((S.vanD.wait||0)+(+d.v),0,8);render()};
A.vanWhen=d=>{const v=S.vanD;v.when=d.w;if(d.w==='later'&&!v.ts)v.ts=Math.ceil((Date.now()+3*3600000)/900000)*900000;render()};
A.vanSchedQ=d=>{S.vanD.ts=+d.v;render()};
A.vanRemind=d=>{S.vanD.remind=+d.v;render()};
I.vsched=el=>{const v=new Date(el.value).getTime();if(!isNaN(v)){S.vanD.ts=v;render()}};
A.vanPay=()=>{const d=S.vanD;const v=VANV.find(x=>x.k===d.type);openPaySheet(()=>d.pay,id=>{d.pay=id;render()},vanQuote(d,v).total)};
A.vanGo=()=>{
  const d=S.vanD,u=U();
  if(!d.to){$('#vanto-e').hidden=false;toast(t('van_err_to'),{icon:'alert'});return}
  if(!d.purpose){$('#vanp-e').hidden=false;$('#vanp-e').scrollIntoView({block:'center',behavior:'smooth'});toast(t('van_err_purpose'),{icon:'alert'});return}
  const later=d.when==='later';
  if(later&&(!d.ts||d.ts<Date.now()+19*60000||d.ts>Date.now()+7*864e5+6e4)){setErr('vsched',t('err_when'));toast(t('err_when'),{icon:'alert'});return}
  if(!later&&activeBlock())return;
  const v=VANV.find(x=>x.k===d.type),q=vanQuote(d,v);
  if(d.pay==='wallet'&&u.wallet<q.total){toast(t('pay_low'),{icon:'alert'});return}
  busy($('#vanbtn'),true);
  setTimeout(()=>{
    const ts=later?d.ts:Date.now();
    const tr=makeTrip({kind:'van',from:d.from,to:d.to,stops:[],vehicle:'xl',luggage:{s:0,m:0,l:0},pay:d.pay,promo:null,note:'',remind:d.remind||30},{km:q.km,min:q.min,ts,f:{base:q.base,dist:q.dist,minTop:0,surgeAmt:0,surgeX:1,luggage:0,fee:q.fee,due:0,total:q.rec,sub:q.rec},disc:0,planDisc:0,rec:q.rec,adj:q.adj,total:q.total},later?'scheduled':'searching');
    Object.assign(tr,{van:d.type,seats:d.seats,purpose:d.purpose,round:d.round,ac:d.ac,wait:d.wait,vq:q});
    u.trips.unshift(tr);addRecent(d.to);S.vanD=null;save();
    if(later){notify('ride','n_book_t','n_book_b',{w:whenLabel(ts),a:tr.from},{n:'detail',id:tr.id},true);reset('activity');go('detail',{id:tr.id});toast(t('van_ok'),{icon:'check'})}
    else{beginSearch(tr);reset('home');go('trip',{id:tr.id})}
  },450);
};
A.vanAdj=d=>{const dv=S.vanD,v=VANV.find(x=>x.k===dv.type),q=vanQuote(dv,v);const n=q.adj+(+d.v);if(n<q.bounds.min){toast(t('adj_min'),{icon:'info',ms:1800});return}if(n>q.bounds.max){toast(t('adj_max'),{icon:'info',ms:1800});return}dv.adj=n;render();const e=$('#fareval');if(e)e.classList.add('flash')};
A.vanAdjSet=d=>{S.vanD.adj=+d.v;render();const e=$('#fareval');if(e)e.classList.add('flash')};

/* ================= MONTHLY PLAN ================= */
L({mon_h:['Monthly Ride Booking','ماہانہ رائیڈ بکنگ'],np_tag:['No plan yet','ابھی کوئی پلان نہیں'],pb_t_up:['Upgrade to {p}','{p} پر اپگریڈ کریں'],pb_t_down:['Downgrade to {p}','{p} پر منتقل ہوں'],pb_t_ext:['Add 30 days to {p}','{p} میں 30 دن شامل کریں'],pb_t_renew:['Renew {p}','{p} کی تجدید کریں'],pb_nocash:['Plans are paid online — wallet, card, JazzCash or Easypaisa. Cash is not accepted.','پلان کی ادائیگی آن لائن ہوتی ہے — والیٹ، کارڈ، جاز کیش یا ایزی پیسہ۔ نقد قبول نہیں۔'],pb_pay_now:['You pay now','ابھی ادائیگی'],pb_back:['Back to your wallet','والیٹ میں واپس'],pb_btn_sw:['Pay {a} & change plan','{a} ادا کریں اور پلان بدلیں'],pb_btn_ext:['Pay {a} & add 30 days','{a} ادا کریں اور 30 دن شامل کریں'],pb_btn_free:['Change plan — nothing to pay','پلان بدلیں — کوئی ادائیگی نہیں'],np_h:['Save on every ride with a monthly plan','ماہانہ پلان سے ہر رائیڈ پر بچت کریں'],np_s0:['Pay once for 30 days and get up to 25% off Standard, Women and Luggage rides. Pick a plan below — it starts straight away.','30 دن کے لیے ایک بار ادائیگی کریں اور اسٹینڈرڈ، ویمن اور لگیج رائیڈز پر 25% تک رعایت پائیں۔ نیچے پلان منتخب کریں — یہ فوراً شروع ہو جاتا ہے۔'],np_s:['You took {n} rides in the last 30 days. With {p} you would have saved about {a}.','پچھلے 30 دنوں میں آپ نے {n} رائیڈز لیں۔ {p} کے ساتھ تقریباً {a} کی بچت ہوتی۔'],np_1:['The discount is added automatically when you book','بکنگ پر رعایت خود بخود لگتی ہے'],np_2:['Upgrade, extend or cancel any time — unused days come back to your wallet','کسی بھی وقت اپگریڈ، توسیع یا منسوخ کریں — بچے دنوں کی رقم والیٹ میں واپس'],np_3:['Pay with wallet, card, JazzCash or Easypaisa','والیٹ، کارڈ، جاز کیش یا ایزی پیسہ سے ادائیگی'],downgrade:['Downgrade','کم پلان لیں'],switch_note:['Your {p} plan stops today and {q} starts right away for 30 days. The days you have not used on {p} are worth {a} — we take that off the price, and anything left over goes back to your wallet.','{p} ابھی ختم ہو گا اور {q} آج شروع ہو گا۔ {p} کا بچا حصہ ({a}) قیمت سے کم کر دیا گیا ہے۔'],mon_tab_plans:['Plans','پلانز'],mon_tab_route:['Route & driver bids','روٹ اور ڈرائیور بولیاں'],
mp_choose:['Choose your plan','اپنا پلان منتخب کریں'],mp_sub:['30-day passes for Standard, Women & Luggage rides. Discounts apply automatically at checkout.','اسٹینڈرڈ، ویمن اور لگیج رائیڈز کے لیے 30 دن کے پاس۔ چیک آؤٹ پر رعایت خودکار طور پر لگتی ہے۔'],
pk_rides:['{n} discounted rides / month','ماہانہ {n} رعایتی رائیڈز'],pk_pct:['{p}% off every ride (up to {c})','ہر رائیڈ پر {p}% رعایت ({c} تک)'],pk_priority:['Priority driver matching','ترجیحی ڈرائیور میچنگ'],pk_freecxl:['Free cancellations','مفت منسوخی'],pk_support:['In-app support','ان ایپ سپورٹ'],pk_lux:['10% off luxury rentals','لگژری کرائے پر 10% رعایت'],pk_247:['24/7 priority support','24/7 ترجیحی سپورٹ'],
per_month:['/ month','/ ماہ'],most_pop:['Most popular','سب سے مقبول'],best_val:['Best value','بہترین قیمت'],activate:['Activate','فعال کریں'],current_plan:['Current plan','موجودہ پلان'],upgrade:['Upgrade','اپگریڈ'],switch_plan:['Switch','تبدیل کریں'],
ps_active:['Active','فعال'],ps_expiring:['Expiring soon','جلد ختم'],ps_expired:['Expired','ختم'],valid_till:['Valid till {d}','{d} تک کارآمد'],expired_on:['Expired on {d}','{d} کو ختم ہوا'],
rides_left_of:['{a} of {b} rides left','{b} میں سے {a} رائیڈز باقی'],days_left_of:['{a} of 30 days left','30 میں سے {a} دن باقی'],discount_l:['Discount','رعایت'],saved_l:['Saved so far','اب تک بچت'],
auto_renew:['Auto-renew','خودکار تجدید'],auto_renew_s:['Renews on {d} from {p}','{d} کو {p} سے تجدید'],auto_renew_off_s:['Your plan ends on {d}','آپ کا پلان {d} کو ختم ہو گا'],
renew_now:['Renew now','ابھی تجدید کریں'],extend:['Add 30 days','30 دن شامل کریں'],cancel_plan:['Cancel plan','پلان منسوخ کریں'],plan_hist:['Plan history','پلان ہسٹری'],
act_h:['Activate {p}','{p} فعال کریں'],act_valid:['Validity','مدت'],act_dates:['{a} → {b} (30 days)','{a} ← {b} (30 دن)'],act_pay:['Pay & activate · {a}','ادائیگی کریں اور فعال کریں · {a}'],act_credit:['Credit from current plan','موجودہ پلان سے کریڈٹ'],act_price:['Plan price','پلان کی قیمت'],act_cash_na:['Cash isn’t available for plans — choose wallet, card or mobile account','پلان کے لیے نقد دستیاب نہیں — والیٹ، کارڈ یا موبائل اکاؤنٹ منتخب کریں'],
act_ok_h:['{p} is active!','{p} فعال ہو گیا!'],act_ok_p:['Enjoy {pct}% off your next {n} rides until {d}. Discounts apply automatically.','{d} تک اگلی {n} رائیڈز پر {pct}% رعایت۔ رعایت خودکار طور پر لگے گی۔'],book_with_plan:['Book a ride','رائیڈ بُک کریں'],
cxl_plan_q:['Cancel your plan?','اپنا پلان منسوخ کریں؟'],cxl_plan_m:['Unused days are refunded to your wallet ({a}). Discounts stop immediately.','غیر استعمال شدہ دنوں کی رقم ({a}) والیٹ میں واپس ہو گی۔ رعایت فوراً بند ہو جائے گی۔'],plan_cancelled:['Plan cancelled — {a} refunded','پلان منسوخ — {a} واپس'],
ar_on:['Auto-renew turned on','خودکار تجدید آن'],ar_off:['Auto-renew turned off','خودکار تجدید بند'],demo_expire:['Demo: fast-forward to expiry','ڈیمو: میعاد ختم ہونے تک آگے بڑھائیں'],demo_expire_ok:['Plan fast-forwarded to expiry','پلان کی میعاد ختم کر دی گئی'],
n_plan_t:['Monthly plan activated','ماہانہ پلان فعال'],n_plan_b:['{p} is valid until {d}.','{p} {d} تک کارآمد ہے۔'],n_plan_exp_t:['Your monthly plan expired','آپ کا ماہانہ پلان ختم ہو گیا'],n_plan_exp_b:['Renew {p} to keep saving on every ride.','ہر رائیڈ پر بچت جاری رکھنے کے لیے {p} کی تجدید کریں۔'],n_plan_ren_t:['Plan renewed','پلان کی تجدید'],n_plan_ren_b:['{p} renewed until {d}.','{p} {d} تک تجدید ہو گیا۔'],
tx_plan:['Monthly plan · {p}','ماہانہ پلان · {p}'],tx_plan_ref:['Plan refund','پلان ریفنڈ'],how_plan:['How it works','یہ کیسے کام کرتا ہے'],hp1:['Pick a plan and pay once for 30 days','پلان منتخب کریں اور 30 دن کے لیے ایک بار ادائیگی کریں'],hp2:['Book Standard Rides as usual — the discount is applied automatically','معمول کے مطابق اسٹینڈرڈ رائیڈ بُک کریں — رعایت خود لگتی ہے'],hp3:['Track rides left and validity here; renew or upgrade anytime','باقی رائیڈز اور مدت یہاں دیکھیں؛ کسی بھی وقت تجدید یا اپگریڈ کریں'],
mon_post_t:['Post Monthly Ride','ماہانہ رائیڈ پوسٹ کریں'],mon_post_s:['Get bids from drivers on your daily route','اپنے روزانہ روٹ پر ڈرائیورز سے بولیاں حاصل کریں'],
mon_empty_t:['No route posts yet','ابھی کوئی روٹ پوسٹ نہیں'],mon_empty_s:['Post your daily route — drivers commuting the same way send offers you can accept or counter.','اپنا روزانہ روٹ پوسٹ کریں — اسی راستے کے ڈرائیور پیشکش بھیجیں گے جسے آپ قبول یا کاؤنٹر کر سکتے ہیں۔'],
my_posts:['My Posts','میری پوسٹس'],mp_h:['Post your monthly route','اپنا ماہانہ روٹ پوسٹ کریں'],mp_budget:['Budget per seat / month','فی سیٹ ماہانہ بجٹ'],mp_days:['Which days?','کن دنوں میں؟'],mp_time:['Pickup time','پک اپ کا وقت'],
d_mon:['Mon','پیر'],d_tue:['Tue','منگل'],d_wed:['Wed','بدھ'],d_thu:['Thu','جمعرات'],d_fri:['Fri','جمعہ'],d_sat:['Sat','ہفتہ'],d_sun:['Sun','اتوار'],
post_ride:['Post Monthly Ride','ماہانہ رائیڈ پوسٹ کریں'],err_days:['Select at least one day','کم از کم ایک دن منتخب کریں'],err_budget:['Enter a budget of at least Rs 500','کم از کم 500 روپے بجٹ لکھیں'],
post_status_searching:['Receiving offers','پیشکشیں آ رہی ہیں'],post_status_confirmed:['Confirmed','کنفرم'],post_status_cancelled:['Cancelled','منسوخ'],
driver_offers:['Driver offers','ڈرائیور کی پیشکشیں'],tap_offer:['Accept an offer or send a counter','پیشکش قبول کریں یا کاؤنٹر بھیجیں'],searching_drivers:['Looking for drivers heading your way…','آپ کے راستے پر جانے والے ڈرائیورز تلاش ہو رہے ہیں…'],
per_seat_mo:['{a} / seat / month','{a} / سیٹ / ماہ'],accept_offer:['Accept','قبول کریں'],counter_offer:['Counter','کاؤنٹر'],
counter_h:['Send a counter offer','کاؤنٹر آفر بھیجیں'],counter_amt:['Your offer per seat','آپ کی فی سیٹ پیشکش'],send_offer:['Send offer','پیشکش بھیجیں'],
offer_accepted:['Offer accepted — {d} confirmed for {a}/seat','پیشکش قبول — {d} {a}/سیٹ پر کنفرم'],offer_sent:['Counter offer sent to {d}','{d} کو کاؤنٹر آفر بھیج دیا گیا'],counter_back:['{d} countered with {a}','{d} نے {a} کی پیشکش کی'],
mp_confirmed_t:['Monthly ride confirmed','ماہانہ رائیڈ کنفرم'],mp_confirmed_s:['{d} will pick you up {t} on your selected days.','{d} آپ کے منتخب دنوں میں {t} پک اپ کریں گے۔'],
cancel_post:['Cancel post','پوسٹ منسوخ کریں'],post_cancelled_toast:['Post cancelled','پوسٹ منسوخ ہو گئی'],view_booking:['View booking','بکنگ دیکھیں'],keep_plan:['Keep plan','پلان رکھیں']});
const PLANS0={
 lite:{en:'Commuter Lite',ur:'کمیوٹر لائٹ',price:1499,rides:20,pct:10,cap:150,kinds:['normal','women','luggage'],perks:['pk_rides','pk_pct','pk_support'],color:'#0B9A68'},
 plus:{en:'Commuter Plus',ur:'کمیوٹر پلس',price:2999,rides:44,pct:20,cap:250,kinds:['normal','women','luggage'],perks:['pk_rides','pk_pct','pk_priority','pk_freecxl'],pop:1,color:'#7C2AE8'},
 pro:{en:'Premium Unlimited',ur:'پریمیم ان لمیٹڈ',price:5499,rides:90,pct:25,cap:400,kinds:['normal','women','luggage'],perks:['pk_rides','pk_pct','pk_priority','pk_freecxl','pk_lux','pk_247'],best:1,color:'#A5761A'},
};
function allPlans(){const c=CFG().plans||{},out={};for(const k in PLANS0)out[k]={...PLANS0[k],...(c[k]||{})};for(const k in c)if(!out[k])out[k]={kinds:['normal','women','luggage'],perks:['pk_rides','pk_pct'],color:'#7C2AE8',...c[k]};for(const k in out){const p=out[k];p.ur=p.ur||p.en;p.kinds=p.kinds||['normal'];p.perks=p.perks||['pk_rides'];p.price=+p.price||0;p.rides=+p.rides||0;p.pct=+p.pct||0;p.cap=+p.cap||0}return out}
const PLANS=new Proxy({},{get:(_,k)=>allPlans()[k],has:(_,k)=>k in allPlans(),ownKeys:()=>{const a=allPlans();return Object.keys(a).filter(k=>!a[k].off).sort((x,y)=>a[x].price-a[y].price)},getOwnPropertyDescriptor:(_,k)=>{const v=allPlans()[k];return v&&!v.off?{value:v,enumerable:true,configurable:true}:undefined}});
const PLAN_DAYS=30,DAY=864e5;
const planName=id=>PLANS[id]?(LANG==='ur'?PLANS[id].ur:PLANS[id].en):'';
function planState(u){
  if(!u||!u.plan)return null;const p=u.plan,P=PLANS[p.planId];if(!P)return null;const now=Date.now();
  const status=now>=p.end||p.status==='cancelled'?'expired':'active';
  const daysLeft=Math.max(0,Math.ceil((p.end-now)/DAY));
  return{...p,status,left:Math.max(0,P.rides-(p.used||0)),total:P.rides,daysLeft,expiring:status==='active'&&daysLeft<=3};
}
function planActive(u){const p=planState(u);return !!p&&p.status==='active'}
function planFreeCancel(u){const p=planState(u);return !!p&&p.status==='active'&&PLANS[p.planId].perks.includes('pk_freecxl')}
function planUse(tr){const u=U();if(!u.plan)return;u.plan.used=(u.plan.used||0)+1;u.plan.saved=(u.plan.saved||0)+(tr.planDisc||0);tr.planUsed=true;save()}
function planRefund(tr){const u=U();if(!u.plan||!tr.planUsed)return;u.plan.used=Math.max(0,(u.plan.used||0)-1);u.plan.saved=Math.max(0,(u.plan.saved||0)-(tr.planDisc||0));tr.planUsed=false}
function planCheck(){
  const u=U();if(!u||!u.plan||u.plan.status==='cancelled'||u.plan.expNotified)return;
  if(Date.now()<u.plan.end)return;
  if(u.plan.autoRenew&&payCanCharge(u,u.plan.pay,PLANS[u.plan.planId].price)){chargePay(u,u.plan.pay,PLANS[u.plan.planId].price,'tx_plan',{p:planName(u.plan.planId)});const s=Date.now();u.plan.history=u.plan.history||[];u.plan.history.unshift({planId:u.plan.planId,start:u.plan.start,end:u.plan.end,used:u.plan.used,price:u.plan.price});Object.assign(u.plan,{start:s,end:s+PLAN_DAYS*DAY,used:0,saved:0});save();notify('offer','n_plan_ren_t','n_plan_ren_b',{p:planName(u.plan.planId),d:fmtDate(u.plan.end,{day:'numeric',month:'short',year:'numeric'})},{n:'monthly'})}
  else{u.plan.expNotified=true;save();notify('offer','n_plan_exp_t','n_plan_exp_b',{p:planName(u.plan.planId)},{n:'monthly'})}
}
function payCanCharge(u,pay,amt){return pay!=='cash'&&(pay!=='wallet'||u.wallet>=amt)}
function chargePay(u,pay,amt,tk,vars){if(pay==='wallet'){u.wallet-=amt;addTx('out',amt,tk,vars)}else addTx('info',amt,tk,vars)}
const fmtD=ts=>fmtDate(ts,{day:'numeric',month:'short',year:'numeric'});
function planCredit(u){const p=planState(u);if(!p||p.status!=='active')return 0;return Math.round((p.price||PLANS[p.planId].price)*p.daysLeft/PLAN_DAYS)}
SC.monthly=()=>{
  const u=U();S.mon={tab:'route'};const tab='route';
  let body='';
  if(tab==='plans'){
    const p=planState(u),P=p&&PLANS[p.planId];
    const mine=p?`<div class="myplan ${p.status==='expired'?'exp':''}">
      <div class="row between start"><div><div class="tiny" style="opacity:.8;font-weight:700;letter-spacing:.06em">${esc(t('current_plan').toUpperCase())}</div><div class="h2" style="color:#fff">${esc(planName(p.planId))}</div><div class="small" style="opacity:.9">${esc(p.status==='expired'?t('expired_on',{d:fmtD(p.end)}):t('valid_till',{d:fmtD(p.end)}))}</div></div>
       <span class="badge" style="background:${p.status==='expired'?'rgba(255,255,255,.18)':p.expiring?'#FFE59A':'rgba(255,255,255,.95)'};color:${p.status==='expired'?'#fff':p.expiring?'#7A4B00':'#4C1D95'}">${esc(t(p.status==='expired'?'ps_expired':p.expiring?'ps_expiring':'ps_active'))}</span></div>
      <div class="row mt16" style="gap:16px;position:relative"><div class="ring" style="--p:${Math.round(100*p.left/p.total)}"><span>${p.left}<br><small style="font-size:9px;font-weight:600;opacity:.8">${esc(t('rides_l'))}</small></span></div>
       <div class="grow"><div class="small b">${esc(t('rides_left_of',{a:p.left,b:p.total}))}</div><div class="prog mt4"><i style="width:${Math.round(100*p.daysLeft/PLAN_DAYS)}%"></i></div><div class="tiny mt4" style="opacity:.85">${esc(t('days_left_of',{a:p.daysLeft}))}</div>
        <div class="row mt8" style="gap:14px"><div><div class="tiny" style="opacity:.75">${esc(t('discount_l'))}</div><b>−${P.pct}%</b></div><div><div class="tiny" style="opacity:.75">${esc(t('saved_l'))}</div><b>${money(p.saved||0)}</b></div></div></div></div></div>
     ${p.status==='active'?`<div class="group mt12"><button class="lrow" data-a="planAR" role="switch" aria-checked="${!!p.autoRenew}"><span class="ic sm">${ic('repeat','sm')}</span><div class="grow"><div class="b small">${esc(t('auto_renew'))}</div><div class="tiny muted">${esc(p.autoRenew?t('auto_renew_s',{d:fmtD(p.end),p:payInfo(u,p.pay).name}):t('auto_renew_off_s',{d:fmtD(p.end)}))}</div></div><span class="sw ${p.autoRenew?'on':''}"></span></button>
       <button class="lrow" data-a="planBuy" data-id="${p.planId}" data-mode="extend"><span class="ic sm ok">${ic('plus','sm')}</span><div class="grow b small">${esc(t('extend'))}</div>${ic('chev','chev sm flip')}</button>
       <button class="lrow" data-a="planCancel"><span class="ic sm bad">${ic('x','sm')}</span><div class="grow b small" style="color:var(--bad)">${esc(t('cancel_plan'))}</div>${ic('chev','chev sm flip')}</button></div>
       <div class="btnrow mt12"><button class="btn sm" data-a="cat" data-c="normal" style="width:100%">${ic('car','sm')}${esc(t('book_with_plan'))}</button></div>
`
      :`<button class="btn mt12" data-a="planBuy" data-id="${p.planId}" data-mode="renew">${ic('refresh','sm')}${esc(t('renew_now'))} · ${money(PLANS[p.planId].price)}</button>`}`:(()=>{const n30=u.trips.filter(x=>x.status==='completed'&&['normal','women','luggage'].includes(x.kind)&&(x.doneAt||x.ts)>Date.now()-30*DAY),avg=n30.length?n30.reduce((a,x)=>a+(x.total||0),0)/n30.length:0,P0=PLANS.plus,sv=n30.length?Math.round(Math.min(P0.rides,n30.length)*Math.min(P0.cap,avg*P0.pct/100)):0;
      return `<div class="card" style="background:linear-gradient(135deg,var(--tint),var(--surface));border-color:var(--tint2)"><div class="row start"><span class="ic lg">${ic('ticket','lg')}</span><div class="grow"><div class="tiny b" style="color:var(--brand-text);letter-spacing:.06em">${esc(t('np_tag').toUpperCase())}</div><div class="b" style="font-size:17px">${esc(t('np_h'))}</div><div class="small muted mt4" style="line-height:1.5">${esc(sv?t('np_s',{n:n30.length,a:money(sv-P0.price>0?sv:sv),p:planName('plus')}):t('np_s0'))}</div></div></div>
       <div class="col mt12" style="gap:8px">${['np_1','np_2','np_3'].map(k=>`<div class="row small" style="gap:8px">${ic('check','sm')}<span>${esc(t(k))}</span></div>`).join('')}</div></div>`})();
    const cards=Object.entries(PLANS).map(([id,P])=>{
      const curId=p&&p.status==='active'?p.planId:null,isCur=curId===id,up=curId&&P.price>PLANS[curId].price;
      return `<div class="plancard ${P.pop?'pop':''}">${P.pop?`<span class="badge solid ptag">${esc(t('most_pop'))}</span>`:P.best?`<span class="badge gold ptag">${esc(t('best_val'))}</span>`:''}
       <div class="row"><span class="ic" style="background:${P.color}1f;color:${P.color}">${ic(id==='pro'?'crown':id==='plus'?'sparkle':'ticket')}</span><div class="grow"><div class="b" style="font-size:17px">${esc(planName(id))}</div><div class="tiny muted">${esc(t('pk_rides',{n:P.rides}))}</div></div></div>
       <div class="mt12"><span class="pp">${money(P.price)}</span> <span class="muted small">${esc(t('per_month'))}</span></div>
       <ul>${P.perks.map(k=>`<li>${ic('check','sm')}<span>${esc(t(k,{n:P.rides,p:P.pct,c:money(P.cap)}))}</span></li>`).join('')}</ul>
       <button class="btn mt16 ${isCur?'line off':P.pop?'':'sec2'}" data-a="planBuy" data-id="${id}" data-mode="${curId&&!isCur?'switch':'new'}">${esc(isCur?t('current_plan'):curId?(up?t('upgrade'):t('downgrade')):t('activate'))}</button></div>`}).join('');
    const hist=(u.plan&&u.plan.history||[]);
    body=`${mine}<div class="sec"><h2>${esc(t('mp_choose'))}</h2></div><p class="small muted" style="margin-top:-4px">${esc(t('mp_sub'))}</p><div class="col mt12" style="gap:12px">${cards}</div>
     <div class="sec"><h2>${esc(t('how_plan'))}</h2></div><div class="card flat">${[1,2,3].map(i=>`<div class="row start ${i>1?'mt12':''}"><span class="ic sm" style="font-weight:800">${i}</span><div class="small grow" style="padding-top:6px">${esc(t('hp'+i))}</div></div>`).join('')}</div>
     ${hist.length?`<div class="sec"><h2>${esc(t('plan_hist'))}</h2></div><div class="group">${hist.slice(0,6).map(h=>`<div class="lrow"><span class="ic sm plain">${ic('calendar','sm')}</span><div class="grow"><div class="b small">${esc(planName(h.planId))}</div><div class="tiny muted">${esc(fmtD(h.start))} – ${esc(fmtD(h.end))} · ${esc(t('rides_left_of',{a:Math.max(0,PLANS[h.planId].rides-(h.used||0)),b:PLANS[h.planId].rides}))}</div></div><b class="small">${money(h.price||PLANS[h.planId].price)}</b></div>`).join('')}</div>`:''}`;
  }else{
    const posts=u.monthlyPosts;
    body=`<button class="card tap" data-a="postMonthly" style="background:var(--grad);border:0;color:#fff"><div class="row"><span class="ic" style="background:rgba(255,255,255,.2);color:#fff">${ic('plus')}</span><div class="grow"><div class="b">${esc(t('mon_post_t'))}</div><div class="small" style="opacity:.85">${esc(t('mon_post_s'))}</div></div>${ic('chev','flip')}</div></button>
     ${posts.length?`<div class="sec"><h2>${esc(t('my_posts'))}</h2></div><div class="group">${posts.map(p=>`<button class="lrow" data-a="nav2post" data-id="${p.id}"><span class="ic sm ${p.status==='confirmed'?'ok':p.status==='cancelled'?'bad':'warn'}">${ic('calendar','sm')}</span><div class="grow"><div class="b small ell">${esc(pn(p.from))} ${arrow()} ${esc(pn(p.to))}</div><div class="tiny muted">${esc(p.time)} · ${esc(p.days.map(dd=>t('d_'+dd)).join(', '))} · ${esc(t('per_seat_mo',{a:money(p.budget)}))}</div></div><span class="badge ${p.status==='confirmed'?'ok':p.status==='cancelled'?'bad':'warn'}">${esc(t('post_status_'+p.status))}${p.status==='searching'&&p.bids.length?` · ${p.bids.length}`:''}</span></button>`).join('')}</div>`
      :emptyState('route',t('mon_empty_t'),t('mon_empty_s'))}`;
  }
  return{html:`<div class="scr">${head(t('mon_h'))}<div class="scroll" style="padding-top:14px">${body}</div></div>`};
};
A.monTab=d=>{S.mon.tab=d.t;render()};
A.planBuy=d=>{const u=U(),price=PLANS[d.id].price;const cp=planState(u);if(d.mode==='switch'&&cp&&cp.status==='active'&&cp.planId===d.id)return;S.pb={id:d.id,mode:d.mode,pay:(()=>{const acc=onlineAccts(u);if(u.defPay&&u.defPay!=='cash'&&(u.defPay==='wallet'?u.wallet>=price:acc.some(a=>a.id===u.defPay)))return u.defPay;if(acc.length)return acc[0].id;return u.wallet>=price?'wallet':null})(),ar:true};showSheet(planBuySheet)};
function planBuySheet(){
  const u=U(),b=S.pb,P=PLANS[b.id],pi=b.pay?payInfo(u,b.pay):{icon:'plus',name:t('pm_add_one')};
  const credit=b.mode==='switch'?planCredit(u):0,due=Math.max(0,P.price-credit),back_=Math.max(0,credit-P.price);
  const cur_=planState(u);const start=b.mode==='extend'&&cur_?cur_.end:Date.now(),end=start+PLAN_DAYS*DAY;
  const low=b.pay==='wallet'&&u.wallet<due;
  return{title:t(b.mode==='switch'?(cur_&&P.price<PLANS[cur_.planId].price?'pb_t_down':'pb_t_up'):b.mode==='extend'?'pb_t_ext':b.mode==='renew'?'pb_t_renew':'act_h',{p:planName(b.id)}),body:`<div class="card flat" style="background:linear-gradient(135deg,${P.color}14,var(--surface))"><div class="row"><span class="ic" style="background:${P.color}22;color:${P.color}">${ic(b.id==='pro'?'crown':b.id==='plus'?'sparkle':'ticket')}</span><div class="grow"><div class="b">${esc(planName(b.id))}</div><div class="tiny muted">${esc(t('pk_rides',{n:P.rides}))} · −${P.pct}%</div></div></div>
     <div class="div"></div><div class="kv"><span>${esc(t('act_valid'))}</span><span>${esc(t('act_dates',{a:fmtD(start),b:fmtD(end)}))}</span></div></div>
   ${b.mode==='switch'&&cur_?`<div class="banner info mt12">${ic('info','sm')}<div>${esc(t('switch_note',{p:planName(cur_.planId),a:money(credit),q:planName(b.id)}))}</div></div>`:''}
   <div class="group mt12"><button class="lrow" data-a="pbPay"><span class="ic">${ic(pi.icon)}</span><div class="grow"><div class="tiny muted">${esc(t('pay_with'))}</div><div class="b ell">${esc(pi.name)}</div>${low?`<div class="tiny" style="color:var(--bad)">${esc(t('pay_low'))}</div>`:''}</div>${ic('chev','chev sm flip')}</button>
    <button class="lrow" data-a="pbAR" role="switch" aria-checked="${b.ar}"><span class="ic sm">${ic('repeat','sm')}</span><div class="grow b small">${esc(t('auto_renew'))}</div><span class="sw ${b.ar?'on':''}"></span></button></div>
   <div class="tiny muted mt8">${esc(t('pb_nocash'))}</div>
   <div class="card flat mt12"><div class="kv"><span>${esc(t('act_price'))}</span><span>${money(P.price)}</span></div>${credit?`<div class="kv disc"><span>${esc(t('act_credit'))}</span><span>−${money(Math.min(credit,P.price))}</span></div>`:''}<div class="kv tot"><span>${esc(t('pb_pay_now'))}</span><span>${money(due)}</span></div>${back_?`<div class="kv disc"><span>${esc(t('pb_back'))}</span><span>+${money(back_)}</span></div>`:''}</div>`,
   foot:`<button class="btn ${b.pay==='cash'||low||(due&&!b.pay)?'off':''}" data-a="pbGo" id="pbbtn">${ic('lock','sm')}${esc(due?t(b.mode==='switch'?'pb_btn_sw':b.mode==='extend'?'pb_btn_ext':'act_pay',{a:money(due)}):t('pb_btn_free'))}</button>`};
}
A.pbPay=()=>{const b=S.pb;openPaySheet(()=>b.pay,id=>{b.pay=id==='cash'?null:id;showSheet(planBuySheet)},PLANS[b.id].price,true)};
A.pbAR=()=>{S.pb.ar=!S.pb.ar;renderSheet()};
A.pbGo=async()=>{
  const u=U(),b=S.pb,P=PLANS[b.id];const credit=b.mode==='switch'?planCredit(u):0,due=Math.max(0,P.price-credit),back_=Math.max(0,credit-P.price);
  if(b.pay==='cash')b.pay=null;
  if(due&&!b.pay){toast(t('pm_need'),{icon:'alert'});openPaySheet(()=>b.pay,id=>{b.pay=id==='cash'?null:id;showSheet(planBuySheet)},due,true);return}
  if(due&&!payCanCharge(u,b.pay,due)){toast(b.pay==='cash'?t('act_cash_na'):t('pay_low'),{icon:'alert'});return}
  busy($('#pbbtn'),true);await sleep(1100);
  if(due)chargePay(u,b.pay,due,'tx_plan',{p:planName(b.id)});
  if(back_){u.wallet+=back_;addTx('in',back_,'tx_plan_ref')}
  const old=u.plan;
  if(b.mode==='extend'&&old&&planActive(u)){old.end+=PLAN_DAYS*DAY;old.autoRenew=b.ar;old.pay=b.pay}
  else{if(old){old.history=old.history||[];}const hist=old?[{planId:old.planId,start:old.start,end:Math.min(old.end,Date.now()),used:old.used,price:old.price},...(old.history||[])]:[];
    const s=Date.now();u.plan={id:uid(),planId:b.id,start:s,end:s+PLAN_DAYS*DAY,used:0,saved:0,autoRenew:b.ar,pay:b.pay,price:P.price,status:'active',history:hist}}
  save();closeSheet();
  notify('offer','n_plan_t','n_plan_b',{p:planName(b.id),d:fmtD(u.plan.end)},{n:'monthly'},true);
  S.mon={tab:'plans'};render();
  confirmDlg({icon:'sparkle',title:t('act_ok_h',{p:planName(b.id)}),msg:t('act_ok_p',{pct:P.pct,n:P.rides-(u.plan.used||0),d:fmtD(u.plan.end)}),ok:t('book_with_plan'),cancel:t('close'),onOk:()=>A.cat({c:'normal'})});
};
A.planAR=()=>{const u=U();u.plan.autoRenew=!u.plan.autoRenew;save();render();toast(t(u.plan.autoRenew?'ar_on':'ar_off'),{icon:'repeat'})};
A.planCancel=()=>{const u=U(),cr=planCredit(u);confirmDlg({icon:'alert',danger:1,title:t('cxl_plan_q'),msg:t('cxl_plan_m',{a:money(cr)}),ok:t('cancel_plan'),cancel:t('keep_plan'),onOk:()=>{
  u.plan.history=u.plan.history||[];u.plan.history.unshift({planId:u.plan.planId,start:u.plan.start,end:Date.now(),used:u.plan.used,price:u.plan.price});
  u.plan.status='cancelled';u.plan.end=Date.now();u.plan.autoRenew=false;u.plan.expNotified=true;if(cr){u.wallet+=cr;addTx('in',cr,'tx_plan_ref')}save();render();toast(t('plan_cancelled',{a:money(cr)}),{icon:'check'})}})};
A.planExpire=()=>{const u=U();if(!u.plan)return;u.plan.autoRenew=false;u.plan.end=Date.now()-1000;u.plan.expNotified=false;save();planCheck();render();toast(t('demo_expire_ok'),{icon:'clock'})};
/* ---------- route posts & driver bids ---------- */
const WD=[['mon','d_mon'],['tue','d_tue'],['wed','d_wed'],['thu','d_thu'],['fri','d_fri'],['sat','d_sat'],['sun','d_sun']];
L({mp_choose_dest:['Choose a destination to calculate your monthly route plans.','اپنے ماہانہ روٹ پلان کا حساب دیکھنے کے لیے منزل منتخب کریں۔'],mp_vehicle:['Choose a vehicle plan','گاڑی کا پلان منتخب کریں'],mp_auto_fare:['Calculated from your pickup and destination','آپ کے پک اپ اور منزل کے حساب سے'],mp_rides_calc:['{n} rides/month · about {a} each','ماہانہ {n} رائیڈز · تقریباً {a} فی رائیڈ'],mp_month:['month','مہینہ'],err_time:['Choose a pickup time','پک اپ کا وقت منتخب کریں']});
function fakeBidders(km,budget,seed){
  const pool=DRV.filter(d=>['comfort','go'].includes(d.cat));
  const n=2+hash(seed+km)%2;const out=[];
  for(let i=0;i<n;i++){const d=pool[(hash('b'+i+seed)+i)%pool.length];if(out.some(o=>o.drv.id===d.id))continue;const delta=[-1,0,1,2][hash('d'+i+seed)%4]*Math.round(budget*.06/10)*10;out.push({id:uid(),drv:{...d},price:Math.max(500,r5(budget+delta)),status:'pending'})}
  return out;
}
function monthlyRoutePlan(k,km,days,time){const count=Math.max(1,days&&days.length||5),rides=Math.round(count*4.33),dt=new Date();if(/^\d{2}:\d{2}$/.test(time||'')){const [h,m]=time.split(':').map(Number);dt.setHours(h,m,0,0)}const per=fareCalc(k,km,dt.getTime(),null,0).sub,total=r5(per*rides*.78);return{rides,per,total}}
A.postMonthly=()=>{S.mpost={from:myLoc(),to:null,veh:null,days:[],time:''};go('post-monthly')};
SC['post-monthly']=()=>{
  const d=S.mpost;if(!d)return SC.monthly();
  const row=(k,label,p,act)=>`<div class="pstop"><span class="mk">${k==='f'?'<span class="dt"></span>':'<span class="sq"></span>'}</span><button class="pbody" data-a="${act}"><div class="tiny muted">${esc(label)}</div><div class="b ell" style="font-size:16px">${p?esc(pn(p)):`<span class="muted">${esc(t('set_dest'))}</span>`}</div></button></div>`;
  const km=d.to?roadKm(d.from,d.to):0,routeReady=!!d.to,plan=d.veh&&routeReady?monthlyRoutePlan(d.veh,km,d.days,d.time):null;
  const vehicles=routeReady?VKEYS.map(k=>{const p=monthlyRoutePlan(k,km,d.days,d.time),on=d.veh===k,v=VEH[k];return `<button class="veh ${on?'on':''}" data-a="mpVeh" data-k="${k}" aria-pressed="${on}"><div class="vi">${vehPic(k)}</div><div class="grow"><div class="row gap6"><b>${esc(vn(k))}</b><span class="badge gray">${ic('user','xs')}${v.seats}</span></div><div class="small muted">${esc(v.sub[LANG==='ur'?1:0])}</div><div class="tiny muted mt4">${esc(t('mp_rides_calc',{n:p.rides,a:money(p.per)}))}</div></div><div class="vp"><b>${money(p.total)}</b><span>${esc(t('mp_month'))}</span></div></button>`}).join(''):'';
  const ready=routeReady&&d.veh&&d.time&&d.days.length;
  return{html:`<div class="scr">${head(t('mp_h'))}<div class="scroll">
   <div class="plan-card">${row('f',t('pickup'),d.from,'mpFrom')}${row('t',t('dest'),d.to,'mpTo')}</div>
   ${!routeReady?`<div class="banner info mt12">${ic('pin','sm')}<div>${esc(t('mp_choose_dest'))}</div></div>`:`
   <div class="row between mt12"><div><div class="b">${esc(t('mp_vehicle'))}</div><div class="tiny muted">${esc(t('km',{n:km.toFixed(1)}))} · ${esc(t('mp_auto_fare'))}</div></div>${plan?`<span class="badge solid">${money(plan.total)} / ${esc(t('mp_month'))}</span>`:''}</div>
   <div class="col mt8" style="gap:8px">${vehicles}</div>
   <div class="fld mt16"><label for="mptime">${esc(t('mp_time'))}</label><div class="inp">${ic('clock','sm')}<input id="mptime" type="time" value="${d.time}" data-c="mptime" style="direction:ltr;text-align:start"></div><div class="ferr" id="mptime-e" hidden>${esc(t('err_time'))}</div></div>
   <div class="fld mt12"><label>${esc(t('mp_days'))}</label><div class="chips">${WD.map(([k,l])=>`<button class="chip ${d.days.includes(k)?'on':''}" data-a="mpDay" data-k="${k}">${esc(t(l))}</button>`).join('')}</div><div class="ferr" id="mpdays-e" hidden>${esc(t('err_days'))}</div></div>`}
  </div><div class="foot"><button class="btn ${ready?'':'off'}" data-a="mpGo">${esc(t('post_ride'))}${plan?` · ${money(plan.total)}`:''}</button></div></div>`};
};
A.mpFrom=()=>{S.pickCb=p=>{S.mpost.from=p;S.mpost.veh=null};go('pick',{field:'from'})};
A.mpTo=()=>{S.pickCb=p=>{S.mpost.to=p;S.mpost.veh=null};go('pick',{field:'to'})};
A.mpVeh=d=>{S.mpost.veh=d.k;render()};
I.mptime=el=>{S.mpost.time=el.value||'';render()};
A.mpDay=d=>{const a=S.mpost.days;const i=a.indexOf(d.k);if(i>=0)a.splice(i,1);else a.push(d.k);render()};
A.mpGo=()=>{
  const d=S.mpost,u=U();if(!d.from||!d.to||!d.veh)return;
  if(!d.time){const e=$('#mptime-e');if(e)e.hidden=false;return}
  if(!d.days.length){$('#mpdays-e').hidden=false;return}
  const km=roadKm(d.from,d.to),calc=monthlyRoutePlan(d.veh,km,d.days,d.time);
  const post={id:uid(),from:{...d.from},to:{...d.to},veh:d.veh,budget:calc.total,perRide:calc.per,rides:calc.rides,days:[...d.days],time:d.time,km:+km.toFixed(1),status:'searching',bids:[],created:Date.now()};
  u.monthlyPosts.unshift(post);save();mk().posts[post.id]={id:post.id,pax:u.id,paxName:u.name,g:u.gender,from:post.from,to:post.to,veh:post.veh,budget:post.budget,perRide:post.perRide,rides:post.rides,days:post.days,time:post.time,km:post.km,status:'open',upd:Date.now()};saveNow();S.mpost=null;S.mon={tab:'route'};go('post-detail',{id:post.id});
};
A.nav2post=d=>go('post-detail',{id:d.id});
function nextOcc(days,time){const map={sun:0,mon:1,tue:2,wed:3,thu:4,fri:5,sat:6};const [h,m]=time.split(':').map(Number);for(let i=0;i<8;i++){const d=new Date();d.setDate(d.getDate()+i);d.setHours(h,m,0,0);if(days.some(x=>map[x]===d.getDay())&&d.getTime()>Date.now()+20*60000)return d.getTime()}return Date.now()+DAY}
function monthlyBooking(p){
  const u=U();const ts=nextOcc(p.days,p.time);
  const tr={id:uid(),kind:'monthly',status:'confirmed',postId:p.id,from:{...p.from},to:{...p.to},stops:[],veh:p.veh||'go',km:p.km,min:tripMin(p.km),days:[...p.days],time:p.time,seats:1,total:p.budget,pay:'cash',fare:{},disc:0,luggage:{s:0,m:0,l:0},drv:{...p.driver},ts,created:Date.now(),confirmedAt:Date.now(),code:newCode(),rating:null,chat:[],phaseT:0,progress:0,remind:15,recurring:true};
  tr.pathB=routePath(tr.from,[],tr.to,tr.id);u.trips.unshift(tr);p.bookingId=tr.id;save();return tr;
}
SC['post-detail']=(pp)=>{
  const u=U(),p=u.monthlyPosts.find(x=>x.id===pp.id);if(!p)return SC.monthly();
  const rt=roadPath(p.from,p.to,p.id);
  return{html:`<div class="scr split"><div class="mapcol" style="position:relative;flex:none;height:190px">${mapBox({pts:rt,route:rt,marks:[{kind:'from',x:p.from.x,y:p.from.y},{kind:'to',x:p.to.x,y:p.to.y}],aspect:2,cw:420,pad:.35,minW:6,flow:true},'','height:100%','post')}<div style="position:absolute;top:12px;inset-inline-start:12px;z-index:3"><button class="iconbtn" data-a="back" style="box-shadow:var(--sh2)" aria-label="${esc(t('back'))}">${ic('back','flip')}</button></div></div>
   <div class="panecol scroll" style="flex:1;padding-top:14px">
   <div class="card"><div class="row between"><div class="grow"><div class="b ell">${esc(pn(p.from))} ${arrow()} ${esc(pn(p.to))}</div><div class="small muted">${esc(t('km',{n:p.km}))}</div></div><span class="badge ${p.status==='confirmed'?'ok':p.status==='cancelled'?'bad':'warn'}">${esc(t('post_status_'+p.status))}</span></div>
   <div class="chips mt8"><span class="badge gray">${ic('car','xs')}${esc(vn(p.veh||'go'))}</span><span class="badge gray">${ic('clock','xs')}${esc(p.time)}</span><span class="badge gray">${esc(p.days.map(dd=>t('d_'+dd)).join(', '))}</span></div>
   <div class="kv tot mt8"><span>${esc(t('mp_budget'))}</span><span>${money(p.budget)}</span></div></div>
   ${p.status==='confirmed'?`<div class="card flat mt12"><div class="tiny muted b" style="margin-bottom:8px">${esc(t('driver_l'))}</div>${driverCard({drv:p.driver})}</div>${p.bookingId?`<button class="btn mt12" data-a="openDetail" data-id="${p.bookingId}">${ic('ticket','sm')}${esc(t('view_booking'))}</button>`:''}<button class="btn ghost mt8" style="color:var(--bad)" data-a="cancelPost" data-id="${p.id}">${esc(t('cancel_post'))}</button>`:
   p.status==='cancelled'?'':`
   <div class="sec"><h2>${esc(t('driver_offers'))}</h2></div><p class="tiny muted">${esc(t('tap_offer'))}</p>
   ${p.bids.length?`<div class="col mt8" style="gap:10px">${p.bids.map(b=>`<div class="card flat"><div class="row"><span class="avatar sm">${esc(initials(dn(b.drv)))}</span><div class="grow"><div class="small b ell">${esc(dn(b.drv))}</div><div class="tiny muted">${esc(b.drv.car)} · ${b.drv.r}★${b.countered?` · <span style="color:var(--warn)">${esc(t('counter_offer'))}</span>`:''}</div></div><b class="small">${esc(t('per_seat_mo',{a:money(b.price)}))}</b></div><div class="row mt8" style="gap:8px"><button class="btn sm grow" data-a="acceptBid" data-pid="${p.id}" data-bid="${b.id}">${esc(t('accept_offer'))}</button>${b.real?'':`<button class="btn sm sec2 grow" data-a="counterBid" data-pid="${p.id}" data-bid="${b.id}">${esc(t('counter_offer'))}</button>`}</div></div>`).join('')}</div>`:`<div class="card flat center muted small row" style="justify-content:center;gap:8px"><span style="width:14px;height:14px;border:2px solid var(--brand);border-top-color:transparent;border-radius:50%;display:inline-block;animation:spin .8s linear infinite"></span>${esc(t('searching_drivers'))}</div>`}
   <button class="btn ghost mt16" style="color:var(--bad)" data-a="cancelPost" data-id="${p.id}">${esc(t('cancel_post'))}</button>`}
  </div></div>`};
};
A.cancelPost=d=>{const u=U(),p=u.monthlyPosts.find(x=>x.id===d.id);if(!p)return;confirmDlg({icon:'alert',danger:1,title:t('cancel_post')+'?',ok:t('cancel_post'),onOk:()=>{p.status='cancelled';if(p.bookingId){const tr=u.trips.find(x=>x.id===p.bookingId);if(tr&&(tr.status==='confirmed'||tr.status==='scheduled'))cancelTrip(tr,1)}save();render();toast(t('post_cancelled_toast'),{icon:'check'})}})};
function acceptBidDo(p,b,quiet){
  {const M=mk();if(M.posts[p.id]){M.posts[p.id].status='closed';M.posts[p.id].upd=Date.now()}for(const k in M.bids){const x=M.bids[k];if(x.post!==p.id||x.status!=='pending')continue;x.status=(b.real&&k===b.mkey)?'accepted':'lost';x.upd=Date.now()}saveNow()}
  p.status='confirmed';p.driver=b.drv;p.budget=b.price;const tr=monthlyBooking(p);save();
  notify('ride','mp_confirmed_t','mp_confirmed_s',{d:{en:b.drv.en,ur:b.drv.ur},t:p.time},{n:'detail',id:tr.id},quiet);
  return tr;
}
A.acceptBid=d=>{
  const u=U(),p=u.monthlyPosts.find(x=>x.id===d.pid);if(!p)return;const b=p.bids.find(x=>x.id===d.bid);if(!b)return;
  acceptBidDo(p,b,true);render();toast(t('offer_accepted',{d:dn(b.drv),a:money(b.price)}),{icon:'check'});
};
A.counterBid=d=>{S.cb={pid:d.pid,bid:d.bid};showSheet(counterSheet)};
function counterSheet(){
  const u=U(),p=u.monthlyPosts.find(x=>x.id===S.cb.pid),b=p&&p.bids.find(x=>x.id===S.cb.bid);
  return{title:t('counter_h'),body:(b?`<div class="row mt4"><span class="avatar sm">${esc(initials(dn(b.drv)))}</span><div class="grow small b">${esc(dn(b.drv))}</div><span class="small muted">${esc(t('per_seat_mo',{a:money(b.price)}))}</span></div><div class="mt12"></div>`:'')+fld('camt',t('counter_amt'),{ph:String(b?b.price-300:6000),icon:'cash',im:'numeric',dir:'ltr'}),foot:`<button class="btn" data-a="counterGo">${esc(t('send_offer'))}</button>`};
}
A.counterGo=async()=>{
  const v=+val('camt');setErr('camt','');if(!(v>=500)){setErr('camt',t('err_budget'));return}
  const u=U(),p=u.monthlyPosts.find(x=>x.id===S.cb.pid);const b=p&&p.bids.find(x=>x.id===S.cb.bid);if(!b)return;
  closeSheet();toast(t('offer_sent',{d:dn(b.drv)}),{icon:'check'});
  await sleep(2000);
  const p2=U().monthlyPosts.find(x=>x.id===p.id);if(!p2||p2.status!=='searching')return;
  const bb=p2.bids.find(x=>x.id===b.id);if(!bb)return;
  const accept=v>=bb.price*.9||hash(b.id+v)%3!==0;
  if(accept){bb.price=v;acceptBidDo(p2,bb,false)}
  else{bb.price=Math.round((bb.price+v)/2/10)*10;bb.countered=true;save();toast(t('counter_back',{d:dn(bb.drv),a:money(bb.price)}),{icon:'info'})}
  if(cur().n==='post-detail'&&cur().p.id===p.id)render();
};

