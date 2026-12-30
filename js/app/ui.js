'use strict';
/* ================= UI INFRA ================= */
const S={stack:[],sheet:null,dlg:null,dlgOk:null,key:'',draft:null,tab:'home',loading:{},otp:null,pickCb:null,timers:{},fails:0,lockUntil:0,navDir:'tab'};
const SC={};const A={};const I={};const F={};
const AUTHS=['welcome','authrole','login','signup','otp'];
function go(n,p){S.navDir='fwd';S.stack.push({n,p:p||{}});S.sheet=null;S.dlg=null;render();renderSheet()}
function back(){S.navDir='back';if(S.stack.length>1)S.stack.pop();else S.stack=[{n:U()?homeFor():'welcome',p:{}}];S.sheet=null;S.dlg=null;render();renderSheet()}
function reset(n,p){S.navDir='tab';S.stack=[{n,p:p||{}}];S.sheet=null;S.dlg=null;render();renderSheet()}
function cur(){return S.stack[S.stack.length-1]}
/* patch only what changed so actions never feel like a page refresh */
const KEEP_ATTR=new Set(['style','src','data-h','open','data-dragged']);
function morphAttrs(a,b){
  for(const at of [...a.attributes]){if(!b.hasAttribute(at.name)&&!KEEP_ATTR.has(at.name))a.removeAttribute(at.name)}
  for(const at of [...b.attributes]){if(a.getAttribute(at.name)!==at.value)a.setAttribute(at.name,at.value)}
}
function morphEl(a,b){
  if(a.nodeType===1&&b.nodeType===1&&a.classList.contains('sk')!==b.classList.contains('sk')){a.replaceWith(b);return}
  if(a.classList&&a.classList.contains('map')&&a.dataset.sig&&a.dataset.sig===b.dataset.sig)return;
  if(a.isEqualNode(b))return;
  if(a.classList&&a.classList.contains('map')){a.replaceWith(b);return}
  morphAttrs(a,b);
  const tg=a.tagName;
  if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT'){if(document.activeElement!==a){const v=tg==='TEXTAREA'?b.value:(b.getAttribute('value')||'');if(a.type!=='file'&&a.value!==v)a.value=v}if(tg!=='SELECT')return}
  if(tg==='VIDEO'||tg==='AUDIO'||tg==='svg'&&a.closest('.sart,.ra,.vi'))return;
  morphKids(a,b);
}
function morphKids(a,b){
  const bn=[...b.childNodes];
  for(let i=0;i<bn.length;i++){const n=bn[i],c=a.childNodes[i];
    if(!c){a.appendChild(n);continue}
    if(c.nodeType===n.nodeType&&c.nodeName===n.nodeName&&(c.nodeType!==1||(c.id||'')===(n.id||''))){if(c.nodeType===1)morphEl(c,n);else if(c.nodeValue!==n.nodeValue)c.nodeValue=n.nodeValue}
    else a.replaceChild(n,c);
  }
  while(a.childNodes.length>bn.length)a.removeChild(a.lastChild);
}
function morphHTML(el,html){const tmp=document.createElement(el.tagName==='svg'?'svg':'div');tmp.innerHTML=html;morphKids(el,tmp)}
/* trips created outside this device (admin panel / demo data) may miss the map paths — fill them in */
function fixLiveTrip(tr){if(!tr||!['arriving','arrived','ongoing'].includes(tr.status)||!tr.from||!tr.to||tr.from.x==null)return;if(!tr.pathB||tr.pathB.length<2)tr.pathB=routePath(tr.from,tr.stops||[],tr.to,tr.id);if(!tr.pathA||tr.pathA.length<2){const st={x:clampX(tr.from.x+1.6),y:clampY(tr.from.y-1.2)};tr.pathA=roadPath(st,tr.from,tr.id+'A')}if(!tr.arriveDur)tr.arriveDur=16;if(!tr.ongoingDur)tr.ongoingDur=clamp((tr.km||6)*3+12,20,42);if(tr.phaseT==null)tr.phaseT=0;if(!(tr.etaMin>0))tr.etaMin=6;if(!(tr.min>0))tr.min=Math.max(8,Math.round((tr.km||6)*2.6));if(tr.progress==null)tr.progress=0;if(!tr.veh||!VEH[tr.veh])tr.veh='go';if(!tr.chat)tr.chat=[];if(tr.drv&&!Array.isArray(tr.drv.col))tr.drv.col=['',''];if(!tr.pin)tr.pin=String(1000+Math.floor(Math.random()*9000))}
const REAL_KINDS=['normal','women','luggage','van','monthly','luxury_car','luxury_bike'];
function upPaths(tr){if(!tr||!tr.from||!tr.to||tr.from.x==null||tr.to.x==null)return;
  if(!tr.realB&&REAL_KINDS.includes(tr.kind)){const rr=realRoute(routeWaypoints(tr.from,tr.stops||[],tr.to));if(rr){tr.pathB=rr.path.map(p=>({x:p.x,y:p.y}));tr.realB=1}}
  if(!tr.realA&&tr.pathA&&tr.pathA.length>1&&['arriving','arrived'].includes(tr.status)){const a=tr.pathA[0],b=tr.pathA[tr.pathA.length-1];const rr=realRoute([a,b]);if(rr){tr.pathA=rr.path.map(p=>({x:p.x,y:p.y}));tr.realA=1}}}
function upDrvPaths(a){if(!a||!a.from||!a.to||a.from.x==null)return;if(!a.realB){const rr=realRoute(routeWaypoints(a.from,a.stops||[],a.to));if(rr){a.pathB=rr.path.map(p=>({x:p.x,y:p.y}));a.realB=1}}if(!a.realA&&a.pathA&&a.pathA.length>1&&a.phase==='to_pickup'){const rr=realRoute([a.pathA[0],a.pathA[a.pathA.length-1]]);if(rr){a.pathA=rr.path.map(p=>({x:p.x,y:p.y}));a.realA=1}}}
function render(){
  try{const u0=U();if(u0){(u0.trips||[]).forEach(fixLiveTrip);(u0.trips||[]).filter(x=>['searching','arriving','arrived','ongoing','scheduled','confirmed'].includes(x.status)).forEach(upPaths);if(u0.driver&&u0.driver.active)upDrvPaths(u0.driver.active)}}catch(e){}
  if(!S.stack.length)S.stack=[{n:U()?'home':'welcome',p:{}}];
  let c=cur();
  if(!U()&&!AUTHS.includes(c.n)&&c.n!=='policies'&&c.n!=='policy'&&c.n!=='track'){S.stack=[{n:'welcome',p:{}}];c=cur()}
  if(U()&&U().suspended){const why=U().suspendReason||'';setSession(null);S.stack=[{n:'welcome',p:{}}];c=cur();setTimeout(()=>toast(t('acc_susp')+(why?' — '+why:''),{icon:'alert',ms:6000}),50)}
  if(U()&&AUTHS.includes(c.n)&&c.n!=='otp'){S.stack=[{n:homeFor(),p:{}}];c=cur()}
  if(U()){const u0=U();if(!u0.mode){u0.mode=roleOf(u0);save()}const md=u0.mode;if(md==='driver'&&(c.n==='home'||c.n==='role'||(c.n==='dhome'&&homeFor()!=='dhome'))){S.stack=[{n:homeFor(),p:{}}];c=cur()}else if(md==='passenger'&&(DRV_SCREENS.includes(c.n)||c.n==='role')){S.stack=[{n:'home',p:{}}];c=cur()}}
  if(U()&&U().mode!=='driver'&&!commOK()&&(c.n==='community'||c.n==='net')){S.stack=[{n:'home',p:{}}];S.tab='home';c=cur()}
  if(U()&&LIVE.watch==null&&LIVE.st==='idle'){LIVE.st='checking';setTimeout(()=>{LIVE.st='idle';startLive(true)},300)}
  if(U()&&U().mode==='driver'&&c.n==='dpending'&&D()&&D().status==='approved'){S.stack=[{n:'dhome',p:{}}];S.tab='dhome';c=cur()}
  const fn=SC[c.n];if(!fn){reset('home');return}
  const key=c.n+':'+(c.p&&c.p.id||'');
  const r=fn(c.p||{});
  const same=key===S.key&&$('#screen .scr');
  if(same){morphHTML($('#screen'),r.html)}
  else{$('#screen').innerHTML=r.html;const scr=$('#screen .scr');if(scr&&S.navDir)scr.classList.add(S.navDir==='back'?'in-back':S.navDir==='fwd'?'in-fwd':'in-tab')}
  S.navDir='';
  S.key=key;
  if(r.tab)S.tab=r.tab;
  const app=$('#app');app.classList.toggle('auth',!U()||AUTHS.includes(c.n));app.classList.toggle('notab',!r.tab);
  setNav(r.tab);
  if(r.mount)r.mount();
  mountMaps($('#screen'));syncDynamicMarkers($('#screen'));hydrateMedia($('#screen'));
}
function setNav(tab){
  const n=$('#nav');
  if(!U()){n.innerHTML='';return}
  const on=tab||S.tab;
  const dm=isDriverMode()&&D()&&D().status==='approved';
  const items=dm?(isLux(D())?[['dhome','crown','nav_rentals',(D().rentals||[]).filter(x=>x.status==='requested').length],['dfleet','car','nav_fleet',0],['dearn','wallet','nav_earn',0],['dprof','user','nav_account',0]]:[['dhome','car','nav_drive',D().online&&!D().active?dReqs().length:0],(isBike(D())?['droutes','calendar','nav_monthly',0]:['droutes','route','nav_routes',0]),['dearn','wallet','nav_earn',0],['drides','ticket','nav_drides',0],['dprof','user','nav_account',0]]):[['home','home','nav_home',0],['activity','ticket','nav_activity',bookingsBadge()],...(commOK()?[['community','chats','nav_comm',commUnread()]]:[]),['wallet','wallet','nav_wallet',0],['profile','user','nav_profile',0]];
  morphHTML(n,`<div class="rbrand"><img class="fc-mark" width="42" height="42" src="assets/icon-192.png?v=3" alt=""><b class="rbt">${esc(t('app_name'))}</b></div>`+
    items.map(([id,i,l,b])=>`<button class="ni ${on===id?'on':''}" data-a="tab" data-id="${id}" aria-current="${on===id?'page':'false'}"><span class="nic">${ic(i)}</span><span class="l">${esc(t(l))}</span>${b?`<span class="ndot">${b>9?'9+':b}</span>`:''}</button>`).join('')+
    `<div class="rsp"></div><button class="rsos" data-a="sosOpen" aria-label="${esc(t('sos_h'))}">${ic('alert','sm')}<span>SOS</span></button>`);
}
A.mapZoom=d=>zoomMap(d.k,d.v==='1'?.7:1.42);
function toast(msg,o={}){
  const box=$('#toasts');while(box.children.length>2)box.firstChild.remove();
  const el=document.createElement('div');el.className='toast'+(o.nt?' nt':'')+(o.bad?' bad':'');
  el.innerHTML=(o.icon?ic(o.icon,'sm ti'):'')+`<div class="grow">${esc(msg)}</div>`;
  if(o.go){el.style.cursor='pointer';el.addEventListener('click',()=>{el.remove();o.go()})}
  box.appendChild(el);setTimeout(()=>el.remove(),o.ms||3200);
}
function showSheet(fn){S.sheet=fn;renderSheet()}
function closeSheet(){S.sheet=null;S.dlg=null;S.mlOpen=0;renderSheet()}
function renderSheet(){
  const lay=$('#layer');const old=$('.sheet .sb',lay);const sp=old?old.scrollTop:0;let h='',s=null;
  if(S.sheet){s=S.sheet();h+=`<div class="bd" data-a="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(s.title||'')}"><div class="grab"></div><div class="sh"><h2>${esc(s.title||'')}</h2><button class="iconbtn" data-a="closeSheet" aria-label="${esc(t('close'))}">${ic('x')}</button></div><div class="sb">${s.body}</div>${s.foot?`<div class="sf">${s.foot}</div>`:''}</div>`}
  if(S.dlg)h+=`<div class="bd" style="z-index:1"></div><div class="dlg" style="z-index:2"><div class="box ${S.dlgWide?'wide':''}" role="alertdialog" aria-modal="true">${S.dlg()}</div></div>`;
  const sig=(S.sheet?'s':'')+(S.dlg?'d':'');
  if(S.sheet&&S.sheet===S.lastSheet&&sig===S.lastSig&&lay.firstChild)morphHTML(lay,h);
  else{lay.innerHTML=h;if(old&&S.sheet){const n=$('.sheet .sb',lay);if(n)n.scrollTop=sp}}
  S.lastSheet=S.sheet;S.lastSig=sig;lay.style.pointerEvents=h?'auto':'none';
  if(s&&s.mount)s.mount();
  if(S.sheet||S.dlg){mountMaps(lay);hydrateMedia(lay)}
}
function confirmDlg(o){
  S.dlgOk=o.onOk;
  S.dlgWide=!!o.wide;S.dlg=()=>`${o.icon?`<div style="display:grid;place-items:center"><div class="lrow" style="padding:0;width:auto"><span class="ic ${o.danger?'bad':''}" style="width:56px;height:56px;border-radius:18px">${ic(o.icon,'lg')}</span></div></div>`:''}<h2 class="h2">${esc(o.title)}</h2>${o.msg?`<p class="muted small" style="line-height:1.6">${esc(o.msg)}</p>`:''}<div class="col mt8"><button class="btn ${o.danger?'solidbad':''}" data-a="dlgOk">${esc(o.ok||t('confirm'))}</button><button class="btn line" data-a="dlgNo">${esc(o.cancel||t('cancel'))}</button></div>`;
  renderSheet();
}
function infoDlg(icon,title,msg,btn){confirmDlg({icon,title,msg,ok:btn||t('ok'),cancel:t('close'),onOk:()=>{}})}

/* form helpers */
function fld(id,label,o={}){
  const{type='text',val='',ph='',ac='off',icon='',pre='',im='',dir='',max='',eye=false,err='',req=false,ro=false}=o;
  return `<div class="fld"><label for="${id}">${esc(label)}</label><div class="inp ${err?'err':''}" id="${id}-w">${icon?ic(icon,'sm'):''}${pre?`<span class="pre">${pre}</span>`:''}<input id="${id}" name="${id}" type="${type}" value="${esc(val)}" placeholder="${esc(ph)}" autocomplete="${ac}" ${im?`inputmode="${im}"`:''} ${dir?`dir="${dir}"`:''} ${max?`maxlength="${max}"`:''} ${ro?'readonly':''} ${req?'required':''} ${err?'aria-invalid="true"':''} aria-describedby="${id}-e">${eye?`<button type="button" class="eye" data-a="eye" data-t="${id}" aria-label="${esc(t('show_hide'))}">${ic('eye','sm')}</button>`:''}</div><div class="ferr" id="${id}-e" ${err?'':'hidden'}>${esc(err)}</div></div>`;
}
function setErr(id,msg){
  const w=$('#'+id+'-w'),e=$('#'+id+'-e'),i=$('#'+id);
  if(w)w.classList.toggle('err',!!msg);if(i){if(msg)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid')}
  if(e){e.textContent=msg||'';e.hidden=!msg}
}
const val=id=>{const e=$('#'+id);return e?e.value.trim():''};
function busy(btn,on){if(!btn)return;if(on){btn.dataset.h=btn.innerHTML;btn.disabled=true;btn.innerHTML='<span class="spin"></span>'}else{btn.disabled=false;if(btn.dataset.h)btn.innerHTML=btn.dataset.h}}
function focusFirstErr(){const e=$('.inp.err input');if(e)e.focus()}
function head(title,o={}){
  return `<header class="top">${o.noBack?'':`<button class="iconbtn" data-a="back" aria-label="${esc(t('back'))}">${ic('back','flip')}</button>`}<h1>${esc(title)}</h1>${o.right||''}</header>`;
}
function emptyState(icon,title,msg,btn){
  return `<div class="empty"><div class="eic">${ic(icon,'lg')}</div><h3 class="h3">${esc(title)}</h3>${msg?`<p class="muted small" style="max-width:280px;line-height:1.6">${esc(msg)}</p>`:''}${btn||''}</div>`;
}
function skel(n=3,h=74){return Array.from({length:n},()=>`<div class="sk" style="height:${h}px;margin-bottom:10px"></div>`).join('')}
function copyText(txt){
  return new Promise(res=>{
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(()=>res(true),()=>res(fbCopy(txt)));return}}catch(e){}
    res(fbCopy(txt));
  });
}
function fbCopy(txt){try{const a=document.createElement('textarea');a.value=txt;a.style.cssText='position:fixed;opacity:0;top:0';document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();return ok}catch(e){return false}}
async function shareText(title,text){
  try{if(navigator.share){await navigator.share({title,text});return}}catch(e){if(e&&e.name==='AbortError')return}
  const ok=await copyText(text);
  if(ok)toast(t('copied'),{icon:'check'});else showSheet(()=>({title:t('share'),body:`<div class="card flat wrap" style="white-space:pre-wrap;user-select:all">${esc(text)}</div>`}));
}
function applyTheme(){
  const r=document.documentElement,u=U(),th=(u&&u.theme)||DB.theme;
  if(th==='light'||th==='dark')r.dataset.theme=th;else delete r.dataset.theme;
}
function applyUserPrefs(){const u=U();if(!u)return;if(u.lang&&u.lang!==LANG){LANG=u.lang;const r=document.documentElement;r.lang=LANG;r.dir=LANG==='ur'?'rtl':'ltr'}}
function setLang(l,keep){
  LANG=l;DB.lang=l;if(U())U().lang=l;const r=document.documentElement;r.lang=l;r.dir=l==='ur'?'rtl':'ltr';save();
  document.title=t('app_name');renderSide();if(!keep){render();renderSheet()}
}
function renderSide(){
  $('#side').innerHTML=`<img class="fc-mark" width="42" height="42" src="assets/icon-192.png?v=3" alt=""><h1>${esc(t('side_h'))}</h1><p>${esc(t('side_p'))}</p><div class="pl"><div>${ic('car')}${esc(t('side_1'))}</div><div>${ic('route')}${esc(t('side_2'))}</div><div>${ic('crown')}${esc(t('side_3'))}</div><div>${ic('shield')}${esc(t('side_4'))}</div></div>`;
}
/* events */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]');if(!el)return;
  const fn=A[el.dataset.a];if(fn){e.preventDefault();fn(el.dataset,el,e)}
});
document.addEventListener('input',e=>{const el=e.target.closest('[data-i]');if(el&&I[el.dataset.i])I[el.dataset.i](el,e)});
document.addEventListener('change',e=>{const el=e.target.closest('[data-c]');if(el&&I[el.dataset.c])I[el.dataset.c](el,e)});
document.addEventListener('submit',e=>{const f=e.target.closest('form[data-f]');if(f){e.preventDefault();const fn=F[f.dataset.f];if(fn)fn(f,e)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(S.dlg){S.dlg=null;renderSheet()}else if(S.sheet)closeSheet()}});
Object.assign(A,{
  back:()=>back(),closeSheet:()=>closeSheet(),
  dlgOk:()=>{const f=S.dlgOk;S.dlg=null;S.dlgOk=null;renderSheet();if(f)f()},
  dlgNo:()=>{S.dlg=null;S.dlgOk=null;renderSheet()},
  tab:d=>{S.tab=d.id;reset(d.id)},
  eye:d=>{const i=$('#'+d.t);if(!i)return;const on=i.type==='password';i.type=on?'text':'password';const b=$(`[data-t="${d.t}"]`);if(b)b.innerHTML=ic(on?'eyeoff':'eye','sm')},
});
/* ================= STRINGS: COMMON ================= */
L({
app_name:['FlyCaro','FlyCaro'],
side_h:['One platform. Every ride.','ایک پلیٹ فارم۔ ہر سفر۔'],
side_p:['Book a cab, share a seat on your daily route, or ride in luxury — all in one safer, smarter app.','کیب بُک کریں، روزانہ کے روٹ پر سیٹ شیئر کریں یا لگژری سفر کریں — سب کچھ ایک محفوظ اور سمارٹ ایپ میں۔'],
side_1:['Instant cab booking','فوری کیب بکنگ'],side_2:['Same route, shared seat, lower fare','ایک ہی روٹ، شیئرڈ سیٹ، کم کرایہ'],side_3:['Luxury cars and bikes','لگژری کاریں اور بائیکس'],side_4:['Trip PIN, live tracking and SOS','ٹرپ پن، لائیو ٹریکنگ اور ایس او ایس'],
close:['Close','بند کریں'],back:['Back','واپس'],confirm:['Confirm','تصدیق کریں'],cancel:['Cancel','منسوخ کریں'],ok:['OK','ٹھیک ہے'],save:['Save','محفوظ کریں'],done:['Done','مکمل'],next:['Next','آگے'],cont:['Continue','جاری رکھیں'],
show_hide:['Show or hide password','پاس ورڈ دکھائیں یا چھپائیں'],copied:['Copied to clipboard','کاپی ہو گیا'],share:['Share','شیئر کریں'],map:['Map','نقشہ'],
today:['Today','آج'],tomorrow:['Tomorrow','کل'],yesterday:['Yesterday','گزشتہ کل'],just_now:['Just now','ابھی'],m_ago:['{n} min ago','{n} منٹ پہلے'],h_ago:['{n} h ago','{n} گھنٹے پہلے'],
min_n:['{n} min','{n} منٹ'],hr_n:['{n} hr','{n} گھنٹے'],hr_min:['{h} hr {m} min','{h} گھنٹے {m} منٹ'],
nav_home:['Home','ہوم'],nav_activity:['Bookings','بکنگز'],nav_comm:['Community','کمیونٹی'],recenter:['Recenter map','نقشہ درمیان میں کریں'],nav_wallet:['Wallet','والیٹ'],nav_profile:['Profile','پروفائل'],
delete:['Delete','حذف کریں'],edit:['Edit','ترمیم'],add:['Add','شامل کریں'],remove:['Remove','ہٹائیں'],apply:['Apply','لاگو کریں'],yes:['Yes','جی ہاں'],no:['No','نہیں'],
km:['{n} km','{n} کلومیٹر'],seats_n:['{n} seats','{n} سیٹیں'],seat_1:['1 seat','1 سیٹ'],
optional:['optional','اختیاری'],required:['This field is required','یہ خانہ ضروری ہے'],
// auth
tagline:['Safer. Smarter. Flexible.','محفوظ۔ سمارٹ۔ لچکدار۔'],
w_h:['Where to next?','اب کہاں جانا ہے؟'],
w_p:['Cabs, shared seats, women-verified rides, luxury cars and monthly plans — all in one safer app.','کیب، شیئرڈ سیٹیں، خواتین کے لیے تصدیق شدہ رائیڈز، لگژری کاریں اور ماہانہ پلان — سب ایک محفوظ ایپ میں۔'],
login:['Log in','لاگ اِن'],signup:['Create account','اکاؤنٹ بنائیں'],
login_h:['Welcome back','خوش آمدید'],login_p:['Enter your mobile number or email — we will send you a code.','اپنا موبائل نمبر یا ای میل لکھیں — ہم آپ کو کوڈ بھیجیں گے۔'],
ident:['Mobile number or email','موبائل نمبر یا ای میل'],ident_ph:['0300 1234567 or name@mail.com','0300 1234567 یا name@mail.com'],
no_acc:['New here?','نئے ہیں؟'],have_acc:['Already have an account?','پہلے سے اکاؤنٹ ہے؟'],
err_ident:['Enter a valid mobile number or email','درست موبائل نمبر یا ای میل لکھیں'],
err_noacc:['No account found with these details','ان تفصیلات کے ساتھ کوئی اکاؤنٹ نہیں ملا'],
su_h:['Create your account','اپنا اکاؤنٹ بنائیں'],su_p:['It takes less than a minute — no password needed.','اس میں ایک منٹ سے بھی کم لگتا ہے — پاس ورڈ کی ضرورت نہیں۔'],
full_name:['Full name','پورا نام'],name_ph:['e.g. Ayesha Khan','مثلاً عائشہ خان'],err_name:['Enter your full name (at least 3 letters)','اپنا پورا نام لکھیں (کم از کم 3 حروف)'],
mobile:['Mobile number','موبائل نمبر'],err_phone:['Enter a valid Pakistani mobile number (03XX XXXXXXX)','درست پاکستانی موبائل نمبر لکھیں (03XX XXXXXXX)'],err_phone_used:['This mobile number is already registered. Try logging in.','یہ موبائل نمبر پہلے سے رجسٹرڈ ہے۔ لاگ اِن کریں۔'],
email:['Email','ای میل'],err_email:['Enter a valid email address','درست ای میل ایڈریس لکھیں'],err_email_used:['This email is already registered','یہ ای میل پہلے سے رجسٹرڈ ہے'],
gender_l:['Gender','صنف'],g_female:['Female','خاتون'],g_male:['Male','مرد'],g_other:['Other','دیگر'],err_gender:['Select your gender','اپنی صنف منتخب کریں'],
gender_note:['Used for women-only rides and driver matching. It can\u2019t be changed after sign-up.','ویمن رائیڈز اور ڈرائیور میچنگ کے لیے استعمال ہوتی ہے۔ سائن اپ کے بعد تبدیل نہیں ہو سکتی۔'],
ref_code:['Referral code','ریفرل کوڈ'],ref_ph:['e.g. FlyCaro100','مثلاً FlyCaro100'],err_ref:['This referral code is not valid','یہ ریفرل کوڈ درست نہیں'],
terms_agree:['I agree to the Terms of Service and Privacy Policy','میں سروس کی شرائط اور پرائیویسی پالیسی سے متفق ہوں'],err_terms:['Please accept the terms to continue','جاری رکھنے کے لیے شرائط قبول کریں'],
otp_h:['Verify your number','اپنا نمبر تصدیق کریں'],otp_p:['Enter the 6-digit code sent to {p}.','{p} پر بھیجا گیا 6 ہندسوں کا کوڈ درج کریں۔'],
otp_demo:['Testing: no SMS is sent yet. Your code is {c}.','ڈیمو موڈ: اصل ایس ایم ایس نہیں بھیجا جاتا۔ آپ کا کوڈ {c} ہے۔'],
otp_sms:['SMS from FlyCaro: your code is {c}','FlyCaro ایس ایم ایس: آپ کا کوڈ {c} ہے'],
verify:['Verify','تصدیق کریں'],resend:['Resend code','کوڈ دوبارہ بھیجیں'],resend_in:['Resend in {n}s','{n} سیکنڈ میں دوبارہ بھیجیں'],
err_otp:['That code is incorrect. Check it and try again.','کوڈ غلط ہے۔ دوبارہ چیک کریں۔'],err_otp_exp:['This code has expired. Request a new one.','کوڈ کی مدت ختم ہو گئی۔ نیا کوڈ منگوائیں۔'],err_otp_len:['Enter all 6 digits','تمام 6 ہندسے درج کریں'],otp_sent:['A new code was sent','نیا کوڈ بھیج دیا گیا'],
welcome_toast:['Welcome, {n}!','خوش آمدید، {n}!'],
gm:['Good morning','صبح بخیر'],ga:['Good afternoon','سہ پہر بخیر'],ge:['Good evening','شام بخیر'],
w_feat1:['Book a cab','کیب بُک کریں'],w_feat2:['Share a seat, save more','سیٹ شیئر کریں، بچت کریں'],w_feat3:['Verified Women Route','تصدیق شدہ ویمن روٹ'],w_feat4:['Monthly plans & city-to-city','ماہانہ پلان اور شہر تا شہر'],
});
/* ================= USER / NOTIFICATIONS ================= */
function newUser(o){
  return{id:uid(),name:o.name,phone:o.phone,email:o.email||'',gender:o.gender,avatar:null,wallet:0,cards:[],mobiles:[],defPay:'cash',
    places:{home:null,work:null,fav:[]},contacts:[],trips:[],notifs:[],txs:[],tickets:[],
    prefs:{ride:true,offers:true,safety:true,autoShare:false},promos:['WELCOME50'],promoUsed:[],womenNotify:false,womenVerified:false,
    communities:[],monthlyPosts:[],
    ref:'FlyCaro'+uid().slice(0,5).toUpperCase(),recents:[],dueFee:0,area:'gulshan',created:Date.now(),theme:null};
}
function notify(type,tk,bk,vars,link,quiet){
  const u=U();if(!u)return;
  u.notifs.unshift({id:uid(),ts:Date.now(),type,tk,bk,vars:vars||{},link:link||null,read:false});
  if(u.notifs.length>80)u.notifs.length=80;save();
  const pref={ride:'ride',offer:'offers',safety:'safety'}[type];
  if(!quiet&&(!pref||u.prefs[pref]!==false))toast(t(tk,vars),{nt:1,icon:type==='safety'?'shield':'bell',go:()=>{if(U())go('notifs')}});
}
const unread=()=>{const u=U();return u?u.notifs.filter(n=>!n.read).length:0};
function addTx(kind,amount,tk,vars){const u=U();u.txs.unshift({id:uid(),ts:Date.now(),kind,amount,tk,vars:vars||{}});if(u.txs.length>100)u.txs.length=100}
function firstName(){const u=U();return u?u.name.trim().split(/\s+/)[0]:''}
function greetPart(){const h=pkHour();return h>=5&&h<12?'gm':h>=12&&h<17?'ga':h>=17&&h<21?'ge':'gn'}
function greeting(){return t(greetPart())}
function greetEmoji(){return{gm:'☀️',ga:'🌤️',ge:'🌆',gn:'🌙'}[greetPart()]}
L({gn:['Good night','شب بخیر']});
L({cont_as:['Continue as','بطور جاری رکھیں'],role_pax_s:['Find and book a ride','سواری تلاش اور بُک کریں'],role_drv_s:['Accept rides and earn','رائیڈز قبول کریں اور کمائیں'],
acc_pax:['Passenger account','مسافر اکاؤنٹ'],acc_drv:['Driver account','ڈرائیور اکاؤنٹ'],
ar_pax_h:['Ride with FlyCaro','FlyCaro کے ساتھ سفر کریں'],ar_pax_p:['Create a passenger account or log in to book cabs, shared seats and women-verified rides.','کیب، شیئرڈ سیٹ اور ویمن ویریفائیڈ رائیڈز بُک کرنے کے لیے مسافر اکاؤنٹ بنائیں یا لاگ ان کریں۔'],
ar_drv_h:['Drive with FlyCaro','FlyCaro کے ساتھ ڈرائیو کریں'],ar_drv_p:['Create a driver account or log in to accept rides and earn on your own schedule.','رائیڈز قبول کرنے اور اپنے وقت پر کمانے کے لیے ڈرائیور اکاؤنٹ بنائیں یا لاگ ان کریں۔'],
ar_p1:['Verified drivers & live trip sharing','تصدیق شدہ ڈرائیور اور لائیو ٹرپ شیئرنگ'],ar_p2:['Women-only rides with female drivers','خواتین ڈرائیورز کے ساتھ صرف خواتین کی رائیڈز'],ar_p3:['Fair fares — offer your own price','مناسب کرایہ — اپنی قیمت خود لگائیں'],
ar_d1:['Keep 90% of every fare','ہر کرائے کا 90٪ آپ کا'],ar_d2:['Go online whenever you want','جب چاہیں آن لائن ہوں'],ar_d3:['PIN-verified pickups for your safety','آپ کی حفاظت کے لیے PIN سے تصدیق شدہ پک اپ'],
su_btn_pax:['Create passenger account','مسافر اکاؤنٹ بنائیں'],su_btn_drv:['Create driver account','ڈرائیور اکاؤنٹ بنائیں'],
su_h_drv:['Become a driver','ڈرائیور بنیں'],su_p_drv:['Create your driver account. Next you will add your vehicle and documents.','اپنا ڈرائیور اکاؤنٹ بنائیں۔ اس کے بعد آپ اپنی گاڑی اور دستاویزات شامل کریں گے۔'],
demo_pax_try:['Try a demo passenger account','ڈیمو مسافر اکاؤنٹ آزمائیں'],demo_drv_try:['Try a demo driver account','ڈیمو ڈرائیور اکاؤنٹ آزمائیں'],
ds_acc:['Account','اکاؤنٹ'],ds_veh:['Vehicle','گاڑی'],ds_doc:['Documents','دستاویزات'],
dl_h:['Driver login','ڈرائیور لاگ ان'],dl_p:['Log in with your mobile number or CNIC to go online and see your earnings.','آن لائن ہونے اور اپنی کمائی دیکھنے کے لیے موبائل نمبر یا شناختی کارڈ نمبر سے لاگ ان کریں۔'],
dl_ident:['Mobile number or CNIC','موبائل نمبر یا شناختی کارڈ نمبر'],dl_ident_ph:['03XX XXXXXXX or 42101-1234567-1','03XX XXXXXXX یا 42101-1234567-1'],
dl_note:['A one-time code will be sent to your registered mobile number.','آپ کے رجسٹرڈ موبائل نمبر پر ایک وقتی کوڈ بھیجا جائے گا۔'],dl_new:['New driver?','نئے ڈرائیور ہیں؟'],dl_join:['Join as a driver','بطور ڈرائیور شامل ہوں'],
dl_err_ident:['Enter a valid mobile number or 13-digit CNIC','درست موبائل نمبر یا 13 ہندسوں کا شناختی کارڈ نمبر لکھیں'],dl_err_noacc:['No driver account found. Join as a driver first.','کوئی ڈرائیور اکاؤنٹ نہیں ملا۔ پہلے بطور ڈرائیور شامل ہوں۔'],
dsu_name:['Full name (as on CNIC)','پورا نام (شناختی کارڈ کے مطابق)'],dsu_city:['City you will drive in','جس شہر میں ڈرائیو کریں گے'],dsu_veh:['What will you drive?','آپ کیا چلائیں گے؟'],
dsu_gnote:['Female drivers also receive Women Route requests.','خاتون ڈرائیورز کو ویمن روٹ کی درخواستیں بھی ملتی ہیں۔'],
dsu_terms:['I agree to the Driver Terms and consent to CNIC and background verification.','میں ڈرائیور شرائط سے متفق ہوں اور شناختی کارڈ و بیک گراؤنڈ تصدیق کی اجازت دیتا/دیتی ہوں۔'],
dsu_btn:['Continue — verify mobile','جاری رکھیں — موبائل کی تصدیق'],dsu_cnic_used:['A driver account already exists with this CNIC','اس شناختی کارڈ سے ڈرائیور اکاؤنٹ پہلے سے موجود ہے'],
ar_how:['How it works','یہ کیسے کام کرتا ہے'],ar_how_s:['Submit your documents and wait for the admin team to approve your account.','دستاویزات جمع کرائیں اور ایڈمن کی منظوری کا انتظار کریں۔'],ar_need:['Keep these ready','یہ چیزیں تیار رکھیں'],
n_dwel_t:['Welcome, driver!','خوش آمدید، ڈرائیور!'],n_dwel_b:['Add your vehicle and documents to get approved.','منظوری کے لیے اپنی گاڑی اور دستاویزات شامل کریں۔'],
w_p2:['Book a ride, share a commute or drive with FlyCaro.','رائیڈ بُک کریں، سفر شیئر کریں یا FlyCaro کے ساتھ ڈرائیو کریں۔'],wc1:['Cabs','کیب'],wc2:['Carpool','کارپول'],wc3:['Women','خواتین'],wc4:['SOS','SOS'],
dv_e_type:['Use a JPG, PNG or WebP photo','JPG، PNG یا WebP تصویر استعمال کریں'],dv_e_big:['Photo is larger than 10 MB','تصویر 10 MB سے بڑی ہے'],dv_e_small:['File is too small — upload the original photo','فائل بہت چھوٹی ہے — اصل تصویر اپلوڈ کریں'],
dv_e_res:['Too low resolution ({w}×{h}). Needs at least {n}px','ریزولوشن کم ہے ({w}×{h})۔ کم از کم {n}px درکار'],dv_e_card:['Hold the card horizontally and crop to the card edges','کارڈ کو افقی رکھیں اور کناروں تک کراپ کریں'],
dv_e_portrait:['Selfie must be portrait or square','سیلفی عمودی یا مربع ہونی چاہیے'],dv_e_dark:['Too dark — take it in better light','بہت اندھیرا ہے — بہتر روشنی میں لیں'],dv_e_bright:['Overexposed — avoid glare and flash','بہت زیادہ روشنی — چمک اور فلیش سے بچیں'],
dv_e_blank:['Photo looks blank — the document is not visible','تصویر خالی لگتی ہے — دستاویز نظر نہیں آ رہی'],dv_e_blur:['Photo is blurry — hold steady and refocus','تصویر دھندلی ہے — فون کو ساکن رکھ کر دوبارہ لیں'],
dv_e_dup:['Same photo as {d} — upload the correct document','یہ {d} والی تصویر ہے — درست دستاویز اپلوڈ کریں'],dv_e_face:['No face found — look straight at the camera','چہرہ نظر نہیں آیا — سیدھا کیمرے کی طرف دیکھیں'],dv_e_faces:['More than one face — only you should be in the selfie','ایک سے زیادہ چہرے — سیلفی میں صرف آپ ہوں'],
dv_info:['Each photo is checked for sharpness, lighting, resolution, correct shape and duplicates.','ہر تصویر کی وضاحت، روشنی، ریزولوشن، درست شکل اور دہراؤ کی جانچ ہوتی ہے۔'],dv_checking:['Checking…','جانچ ہو رہی ہے…'],dv_ok:['Verified','تصدیق شدہ'],dv_ok_t:['{d} verified','{d} کی تصدیق ہو گئی'],n_tip_t:['You received a tip','آپ کو ٹپ ملی'],n_tip_b:['{n} tipped you {a}','{n} نے آپ کو {a} ٹپ دی'],
dv_h_card:['Landscape, all 4 corners visible','افقی، چاروں کونے نظر آئیں'],dv_h_selfie:['Clear face, good light','واضح چہرہ، اچھی روشنی'],dv_h_doc:['Full page, readable text','پورا صفحہ، پڑھنے کے قابل'],
dr_cexp:['CNIC expiry date','شناختی کارڈ کی میعاد'],dr_lexp:['Licence expiry date','لائسنس کی میعاد'],dr_err_cexp:['CNIC must not be expired','شناختی کارڈ کی میعاد ختم نہیں ہونی چاہیے'],dr_err_lexp:['Licence must not be expired','لائسنس کی میعاد ختم نہیں ہونی چاہیے'],
dr_err_cnic_prov:['CNIC must start with 1–7 (province code)','شناختی کارڈ 1 سے 7 سے شروع ہونا چاہیے (صوبائی کوڈ)'],dr_err_cnic_g:['CNIC last digit does not match your gender','شناختی کارڈ کا آخری ہندسہ آپ کی صنف سے مطابقت نہیں رکھتا'],
dr_err_lic:['Enter a valid licence number (letters and digits)','درست لائسنس نمبر لکھیں (حروف اور ہندسے)'],dr_err_plate:['Enter a valid plate, e.g. BMD-105 or LEA-1234','درست نمبر پلیٹ لکھیں، مثلاً BMD-105 یا LEA-1234'],dr_err_make:['Enter the full make and model','پورا میک اور ماڈل لکھیں'],
dr_cnic_rule:['Your CNIC is checked against your account gender ({g}). Female drivers also receive Women Route requests.','آپ کا شناختی کارڈ اکاؤنٹ کی صنف ({g}) سے ملایا جاتا ہے۔ خاتون ڈرائیورز کو ویمن روٹ کی درخواستیں بھی ملتی ہیں۔'],
vc_docs:['All 5 documents received','تمام 5 دستاویزات موصول'],vc_quality:['Photo quality & duplicate check','تصویر کا معیار اور دہراؤ کی جانچ'],vc_id:['CNIC & licence verified','شناختی کارڈ اور لائسنس کی تصدیق'],vc_veh:['Vehicle details approved','گاڑی کی تفصیلات منظور'],
vc_missing:['Missing: {d}','غائب: {d}'],vc_badq:['Re-upload: {d}','دوبارہ اپلوڈ کریں: {d}'],
dp_rej_h:['Some details need fixing','کچھ تفصیلات درست کرنی ہیں'],dp_rej_s:['Your application could not be approved yet. Fix the items below and submit again.','آپ کی درخواست ابھی منظور نہیں ہو سکی۔ نیچے دی گئی چیزیں درست کر کے دوبارہ جمع کرائیں۔'],dp_fix:['Fix & resubmit','درست کر کے دوبارہ جمع کرائیں'],
n_drej_t:['Application needs changes','درخواست میں تبدیلی درکار'],n_drej_b:['Open the app to see what needs fixing.','کیا درست کرنا ہے دیکھنے کے لیے ایپ کھولیں۔'],
ver_cnic_note:['Women Route is only for female CNIC holders (last digit even).','ویمن روٹ صرف خاتون شناختی کارڈ والوں کے لیے ہے (آخری ہندسہ جفت)۔'],ver_cnic_f:['This CNIC is not registered to a female (last digit must be even)','یہ شناختی کارڈ خاتون کا نہیں (آخری ہندسہ جفت ہونا چاہیے)'],
ver_checks:['Your selfie is checked for lighting, sharpness and a clearly visible face.','آپ کی سیلفی کی روشنی، وضاحت اور واضح چہرے کی جانچ ہوتی ہے۔'],ver_need_photo:['Take a selfie first','پہلے سیلفی لیں'],
use_addr:['Use “{a}”','“{a}” استعمال کریں'],addr_custom:['Custom address','اپنا پتہ'],
choose_ride:['Choose a ride','رائیڈ منتخب کریں'],pool_v:['Shared {v}','شیئرڈ {v}'],upto_n:['up to {n}','{n} تک'],per_seat:['per seat','فی سیٹ'],pool_save:['save {a} vs solo','اکیلے کے مقابلے {a} بچت'],
pool_seats_s:['How many seats do you need?','آپ کو کتنی سیٹیں چاہئیں؟'],pool_wpref:['Prefer women driver','خاتون ڈرائیور کو ترجیح'],pool_wpref_on:['On — only female drivers will get your request','آن — آپ کی درخواست صرف خاتون ڈرائیورز کو جائے گی'],pool_wpref_off:['Off — any verified driver going your way','بند — آپ کے راستے پر کوئی بھی تصدیق شدہ ڈرائیور'],
pool_vs_solo:['You save vs a solo ride','اکیلی رائیڈ کے مقابلے بچت'],pool_book:['Book shared ride · {a}','شیئرڈ رائیڈ بُک کریں · {a}'],
pool_s1:['Enter any pickup & drop','کوئی بھی پک اپ اور ڈراپ لکھیں'],pool_s2:['We match you with people going the same way','ہم آپ کو اسی راستے کے مسافروں سے ملاتے ہیں'],pool_s3:['When 2+ match, one driver picks everyone up','2 یا زیادہ میچ ہوں تو ایک ڈرائیور سب کو لیتا ہے'],
sh_fixed:['Seats on fixed routes','مقررہ روٹس پر سیٹیں'],sh_fixed_s:['Drivers who run this route on a schedule — book a seat in advance.','وہ ڈرائیور جو اس روٹ پر شیڈول کے مطابق چلتے ہیں — پہلے سے سیٹ بُک کریں۔'],sh_fixed_none:['No scheduled route on this way yet — book a shared ride above.','اس راستے پر ابھی کوئی شیڈول روٹ نہیں — اوپر شیئرڈ رائیڈ بُک کریں۔'],
stops_on:['{n} stops on route','روٹ پر {n} اسٹاپس'],full:['Full','بھر گئی'],seats_left:['{n} seats left','{n} سیٹیں باقی'],cat_pool:['Shared Route','شیئرڈ روٹ'],d_pool:['Shared · {n} seat(s)','شیئرڈ · {n} سیٹ'],d_wpref:['Women driver preferred','خاتون ڈرائیور ترجیح'],
dv_van:['Van / Coaster','وین / کوسٹر'],dv_van_s:['Group trips, office & school pick-drop','گروپ ٹرپس، آفس اور اسکول پک ڈراپ'],dv_lux:['Luxury rental','لگژری کرایہ'],dv_lux_s:['List premium cars or bikes for rent','پریمیم کاریں یا بائیکس کرائے پر دیں'],
dr_van_model:['Van model','وین ماڈل'],dr_s2_lux:['Your luxury vehicle','آپ کی لگژری گاڑی'],nav_routes:['Routes','روٹس'],nav_rentals:['Rentals','کرائے'],nav_fleet:['Fleet','گاڑیاں'],
lx_cat:['Category','کیٹیگری'],lx_model:['Make & model','میک اور ماڈل'],lx_rate:['Rate per hour','فی گھنٹہ ریٹ'],lx_rate_s:['Full day (24 h) is charged as 16 hours.','پورا دن (24 گھنٹے) 16 گھنٹوں کے برابر چارج ہوتا ہے۔'],lx_mode:['How do you rent it?','آپ کیسے کرائے پر دیں گے؟'],lx_ft:['Features','خصوصیات'],
lm_chauffeur:['With chauffeur','ڈرائیور کے ساتھ'],lm_self:['Self-drive','خود چلائیں'],lm_both:['Both','دونوں'],lm_chauffeur_b:['With rider','رائیڈر کے ساتھ'],lm_self_b:['Self-ride','خود چلائیں'],lm_both_b:['Both','دونوں'],
lx_err_cc:['Enter engine cc (100–2500)','انجن cc لکھیں (100–2500)'],lx_err_seats:['Seats must be 2–15','سیٹیں 2 سے 15'],lx_err_bags:['Bags must be 0–12','بیگز 0 سے 12'],lx_err_rate:['Rate must be Rs 500 – 100,000 per hour','ریٹ 500 سے 100,000 روپے فی گھنٹہ'],
lx_partner:['Luxury rental partner','لگژری کرایہ پارٹنر'],lx_open:['Taking bookings','بکنگ جاری'],lx_closed:['Paused','رکی ہوئی'],lx_closed_s:['Your listings are hidden from passengers until you turn bookings back on.','جب تک آپ بکنگ دوبارہ آن نہ کریں، آپ کی گاڑیاں مسافروں سے چھپی رہیں گی۔'],
lx_month:['Earned this month','اس ماہ کی کمائی'],lx_upcoming:['Upcoming','آنے والی'],lx_listed:['Listed','فہرست میں'],lr_req:['Booking requests','بکنگ درخواستیں'],lr_now:['On rent now','ابھی کرائے پر'],lr_up:['Upcoming rentals','آنے والے کرائے'],lr_done:['Recently completed','حال ہی میں مکمل'],
lr_empty_h:['No bookings yet','ابھی کوئی بکنگ نہیں'],lr_empty_s:['Passengers see your listings in Luxury Vehicles. New requests appear here.','مسافر آپ کی گاڑیاں لگژری سیکشن میں دیکھتے ہیں۔ نئی درخواستیں یہاں آئیں گی۔'],
lr_start:['Start rental','کرایہ شروع کریں'],lr_handover:['Hand over keys','چابیاں حوالے کریں'],lr_complete:['Complete & collect payment','مکمل کریں اور ادائیگی لیں'],lr_acc_t:['Booking accepted','بکنگ قبول'],lr_dec_t:['Booking declined','بکنگ مسترد'],lr_started:['Rental started','کرایہ شروع'],
lr_new:['New rental request','کرائے کی نئی درخواست'],lr_new_n:['New rental request from {n}','{n} کی کرائے کی نئی درخواست'],lr_cxl_n:['{n} cancelled the rental','{n} نے کرایہ منسوخ کر دیا'],
lx_fleet_s:['Your listed vehicles appear to passengers in Luxury Vehicles. Pause any time.','آپ کی گاڑیاں مسافروں کو لگژری سیکشن میں نظر آتی ہیں۔ جب چاہیں روکیں۔'],lx_add:['Add vehicle','گاڑی شامل کریں'],lx_edit:['Edit','ترمیم'],lx_paused:['Paused','رکی ہوئی'],lx_live:['Live','لائیو'],lx_none:['No vehicles listed yet.','ابھی کوئی گاڑی فہرست میں نہیں۔'],
lx_publish:['Publish listing','فہرست شائع کریں'],lx_saved:['Listing saved','فہرست محفوظ'],lx_del_q:['Remove this vehicle?','یہ گاڑی ہٹائیں؟'],save:['Save','محفوظ کریں'],lx_owner:['Partner','پارٹنر'],lx_by:['Listed by {n}','{n} کی فہرست'],
rent_wait:['Waiting for owner','مالک کا انتظار'],rent_live:['On rent','کرائے پر'],rent_req_t:['Request sent to owner','مالک کو درخواست بھیج دی'],
lr_ok_t:['Rental confirmed','کرایہ کنفرم'],lr_ok_b:['The owner accepted your booking for {n}.','مالک نے {n} کی بکنگ قبول کر لی۔'],lr_no_t:['Rental declined','کرایہ مسترد'],lr_no_b:['The owner could not accept {n}. Any payment is refunded.','مالک {n} قبول نہیں کر سکے۔ ادائیگی واپس کر دی گئی۔'],lr_fin_b:['Your rental of {d} is complete.','آپ کا {d} کا کرایہ مکمل ہو گیا۔'],
svc_pool:['Accept shared ride requests','شیئرڈ رائیڈ درخواستیں قبول کریں'],svc_pool_s:['Pick up extra passengers going your way','اپنے راستے کے اضافی مسافر لیں'],svc_pool_on:['Shared requests on','شیئرڈ درخواستیں آن'],svc_pool_off:['Shared requests off','شیئرڈ درخواستیں بند'],
svc_w:['Women Route only','صرف ویمن روٹ'],svc_w_s_on:['On — you only get requests from women passengers','آن — آپ کو صرف خواتین مسافروں کی درخواستیں ملیں گی'],svc_w_s_off:['Off — you get all requests, including Women Route','بند — آپ کو ویمن روٹ سمیت تمام درخواستیں ملیں گی'],svc_w_on:['Women Route only — on','صرف ویمن روٹ — آن'],svc_w_off:['Women Route only — off','صرف ویمن روٹ — بند'],
svc_w_male:['Women Route requests go only to verified female drivers.','ویمن روٹ کی درخواستیں صرف تصدیق شدہ خاتون ڈرائیورز کو جاتی ہیں۔'],svc_routes:['Shared routes','شیئرڈ روٹس'],svc_routes_s:['{n} active · seats booked in advance','{n} فعال · پیشگی سیٹ بکنگ'],svc_van:['Van bookings','وین بکنگ'],svc_van_s:['{v} · up to {n} passengers','{v} · {n} مسافروں تک'],
rt_how_h:['Share your route, fill empty seats','اپنا روٹ شیئر کریں، خالی سیٹیں بھریں'],rt_how_s:['Publish the route you already drive — daily office run or a city-to-city trip. Passengers book seats in advance from Shared Route and City to City; you pick them up on the way.','وہ روٹ شائع کریں جس پر آپ پہلے ہی چلتے ہیں — روزانہ آفس یا شہر تا شہر۔ مسافر شیئرڈ روٹ اور سٹی ٹو سٹی سے پہلے سیٹ بُک کرتے ہیں؛ آپ راستے میں انہیں لیتے ہیں۔'],
rt_mine:['My shared routes','میرے شیئرڈ روٹس'],rt_new:['New route','نیا روٹ'],rt_empty:['No routes yet — publish your daily route to get seat bookings.','ابھی کوئی روٹ نہیں — سیٹ بکنگ کے لیے اپنا روزانہ روٹ شائع کریں۔'],rt_city_h:['City-to-city trips','شہر تا شہر ٹرپس'],rt_new_city:['New trip','نیا ٹرپ'],rt_city_empty:['Going to another city? Offer your empty seats.','دوسرے شہر جا رہے ہیں؟ خالی سیٹیں پیش کریں۔'],
rt_city:['City-to-city trip','شہر تا شہر ٹرپ'],rt_local:['Shared route','شیئرڈ روٹ'],rt_active:['Active','فعال'],rt_paused:['Paused','رکا ہوا'],rt_women:['Women only','صرف خواتین'],rt_none_next:['No upcoming departure','کوئی آنے والی روانگی نہیں'],rt_booked:['{a}/{b} seats booked','{b} میں سے {a} سیٹیں بُک'],rt_running:['Trip in progress','ٹرپ جاری'],
rt_dep:['Departure time','روانگی کا وقت'],rt_seats:['Seats to offer','پیش کردہ سیٹیں'],rt_seats_s:['Your vehicle allows up to {n}','آپ کی گاڑی میں {n} تک'],rt_fare:['Price per seat','فی سیٹ قیمت'],rt_women_t:['Women passengers only','صرف خواتین مسافر'],rt_women_s:['Only female passengers can book seats','صرف خواتین مسافر سیٹ بُک کر سکتی ہیں'],
rt_publish:['Publish route','روٹ شائع کریں'],rt_err_city:['Choose two different cities','دو مختلف شہر منتخب کریں'],rt_err_route:['Choose a pickup and a destination at least 500 m apart','کم از کم 500 میٹر کے فاصلے پر پک اپ اور منزل منتخب کریں'],rt_err_fare:['Enter a price of at least {a}','کم از کم {a} قیمت لکھیں'],rt_published:['Route published — passengers can book seats now','روٹ شائع — مسافر اب سیٹ بُک کر سکتے ہیں'],
rt_pax:['Passengers for next departure','اگلی روانگی کے مسافر'],rt_no_pax:['No seat bookings yet','ابھی کوئی سیٹ بکنگ نہیں'],rt_onboard:['On board','سوار'],rt_pick:['Picked up','لے لیا'],rt_booked_l:['Booked','بُک'],rt_run_s:['Mark each passenger as picked up. Finish the trip at the last drop.','ہر مسافر کو سوار نشان زد کریں۔ آخری ڈراپ پر ٹرپ مکمل کریں۔'],
rt_pause:['Pause','روکیں'],rt_resume:['Resume','دوبارہ شروع'],rt_delete:['Delete','حذف کریں'],rt_del_q:['Delete this route? Booked passengers are notified.','یہ روٹ حذف کریں؟ بُک شدہ مسافروں کو اطلاع دی جائے گی۔'],rt_start:['Start trip','ٹرپ شروع کریں'],rt_finish:['Finish trip','ٹرپ مکمل کریں'],rt_started:['Trip started — pick up your passengers','ٹرپ شروع — اپنے مسافروں کو لیں'],
rt_none_picked:['No passenger marked as picked up. Finish anyway?','کوئی مسافر سوار نشان زد نہیں۔ پھر بھی مکمل کریں؟'],rt_done:['Trip complete — you earned {a}','ٹرپ مکمل — آپ نے {a} کمائے'],rt_new_bk:['New seat booking on your route','آپ کے روٹ پر نئی سیٹ بکنگ'],rt_new_bk_n:['{n} booked a seat on your route','{n} نے آپ کے روٹ پر سیٹ بُک کی'],
rt_onb_t:['You are on board','آپ سوار ہو گئے'],rt_onb_b:['{d} has picked you up. Have a safe trip!','{d} نے آپ کو لے لیا۔ محفوظ سفر!'],rt_fin_t:['Trip completed','ٹرپ مکمل'],rt_fin_b:['Your shared trip with {d} is complete.','{d} کے ساتھ آپ کا شیئرڈ ٹرپ مکمل ہو گیا۔'],rt_ns_t:['Marked as no-show','غیر حاضر نشان زد'],rt_dcx_t:['Driver cancelled the route','ڈرائیور نے روٹ منسوخ کیا'],rt_dcx_b:['Your seat booking was cancelled. Any payment is refunded.','آپ کی سیٹ بکنگ منسوخ ہو گئی۔ ادائیگی واپس کر دی گئی۔'],
mo_req_h:['Monthly commute requests','ماہانہ سفر کی درخواستیں'],mo_req_s:['Passengers who need the same ride every day. Bid a monthly price.','وہ مسافر جنہیں روزانہ ایک ہی رائیڈ چاہیے۔ ماہانہ قیمت کی بولی لگائیں۔'],mo_none:['No monthly requests right now.','ابھی کوئی ماہانہ درخواست نہیں۔'],mo_budget:['budget / month','بجٹ / ماہ'],mo_bid:['Place a bid','بولی لگائیں'],mo_amt:['Your monthly price','آپ کی ماہانہ قیمت'],mo_wait:['Waiting for the passenger to accept','مسافر کی منظوری کا انتظار'],
mo_contracts:['My monthly contracts','میرے ماہانہ معاہدے'],mo_won_t:['Monthly bid accepted!','ماہانہ بولی قبول!'],mo_won_b:['{n} accepted your monthly price of {a}.','{n} نے آپ کی {a} ماہانہ قیمت قبول کر لی۔'],
d_van_info:['{n} passengers · {p}','{n} مسافر · {p}'],d_round:['Round trip','آنا جانا'],d_wait_h:['{n} h waiting','{n} گھنٹے انتظار'],da_services:['Services','سروسز'],da_w_ok:['Women Route driver · CNIC verified','ویمن روٹ ڈرائیور · شناختی کارڈ تصدیق شدہ'],da_listings:['{n} vehicles listed','{n} گاڑیاں فہرست میں'],
ic_app_drv:['Seats with app drivers','ایپ ڈرائیورز کے ساتھ سیٹیں'],ic_private:['Book a private vehicle','نجی گاڑی بُک کریں'],
r_new:['New','نیا'],n_rated_t:['New rating','نئی ریٹنگ'],n_rated_b:['{n} rated your ride {s}★','{n} نے آپ کی رائیڈ کو {s}★ دیے'],dd_wait_rate:['{n} can now rate this ride. Your rating updates automatically.','{n} اب اس رائیڈ کو ریٹ کر سکتے ہیں۔ آپ کی ریٹنگ خودکار طور پر اپڈیٹ ہو گی۔'],
d_acc_s:['Offers ÷ requests shown','پیشکشیں ÷ دکھائی گئی درخواستیں'],n_dwon_b:['{n} accepted your offer of {a}. Head to the pickup.','{n} نے آپ کی {a} کی پیشکش قبول کی۔ پک اپ کی طرف جائیں۔'],n_dpaxcxl_b:['The passenger cancelled this ride.','مسافر نے یہ رائیڈ منسوخ کر دی۔'],
dx_cnic:['CNIC','شناختی کارڈ'],dx_lic:['Driving licence','ڈرائیونگ لائسنس'],dx_expired:['Expired','میعاد ختم'],dx_in:['{n} days left','{n} دن باقی'],dx_valid:['Valid till {d}','{d} تک کارآمد'],dx_noexp:['No expiry','کوئی میعاد نہیں'],dx_selfie:['Matched to your face at sign-up','سائن اپ پر آپ کے چہرے سے ملایا گیا'],
dx_renew:['Renew / update','تجدید / اپڈیٹ'],dx_renew_now:['Renew now','ابھی تجدید کریں'],dx_replace:['Replace photo','تصویر بدلیں'],dx_current:['Current document','موجودہ دستاویز'],dx_new:['Upload the renewed document','تجدید شدہ دستاویز اپلوڈ کریں'],dx_upload:['Tap to upload a clear photo','واضح تصویر اپلوڈ کرنے کے لیے ٹیپ کریں'],dx_save:['Save document','دستاویز محفوظ کریں'],
dx_info:['We remind you 15 days before any document expires. Expired CNIC or licence = you cannot go online until you renew.','کسی بھی دستاویز کی میعاد ختم ہونے سے 15 دن پہلے یاد دہانی ملتی ہے۔ میعاد ختم شناختی کارڈ یا لائسنس = تجدید تک آن لائن نہیں ہو سکتے۔'],
dx_ocr_info:['The photo is checked for quality, then the text is read (OCR) and matched to your CNIC / licence number and expiry date.','تصویر کا معیار چیک ہوتا ہے، پھر متن پڑھ کر (OCR) آپ کے شناختی کارڈ / لائسنس نمبر اور میعاد سے ملایا جاتا ہے۔'],
dx_expired_b:['Your {d} has expired','آپ کا {d} ختم ہو چکا ہے'],dx_soon_b:['Your {d} expires in {n} days','آپ کا {d} {n} دن میں ختم ہو گا'],dx_soon_s:['Renew it now to keep driving without interruption.','بغیر رکاوٹ ڈرائیونگ کے لیے ابھی تجدید کریں۔'],dx_block:['Renew your expired document to go online again.','دوبارہ آن لائن ہونے کے لیے میعاد ختم دستاویز کی تجدید کریں۔'],
n_dexp_t:['Document expiring soon','دستاویز کی میعاد قریب'],n_dexp_b:['Your {d} expires in {n} days. Renew it in Account → Documents.','آپ کا {d} {n} دن میں ختم ہو گا۔ اکاؤنٹ → دستاویزات میں تجدید کریں۔'],n_dexpd_t:['Document expired','دستاویز کی میعاد ختم'],n_dexpd_b:['Your {d} has expired. You cannot go online until you renew it.','آپ کا {d} ختم ہو گیا ہے۔ تجدید تک آپ آن لائن نہیں ہو سکتے۔'],
n_drenew_t:['Document updated','دستاویز اپڈیٹ'],n_drenew_b:['Your {d} was verified and saved.','آپ کا {d} تصدیق کے بعد محفوظ ہو گیا۔'],
ocr_reading:['Reading text (OCR)…','متن پڑھا جا رہا ہے (OCR)…'],ocr_match:['Text matched','متن مل گیا'],ocr_review:['Manual review','دستی جائزہ'],ocr_offline:['OCR offline — manual review','OCR دستیاب نہیں — دستی جائزہ'],
dv_e_ocr_cnic:['The card shows CNIC {c} — it does not match your CNIC number','کارڈ پر شناختی کارڈ {c} ہے — یہ آپ کے نمبر سے نہیں ملتا'],dv_e_ocr_exp:['This document expired on {d} — upload a valid one','یہ دستاویز {d} کو ختم ہو چکی — درست دستاویز اپلوڈ کریں'],vc_ocr:['Document text matched (OCR)','دستاویز کا متن مل گیا (OCR)'],vc_ocr_rev:['{d} need a manual check','{d} کا دستی جائزہ درکار'],
vp_h:['Vehicle photos','گاڑی کی تصاویر'],vp_s:['Front, side and inside. Passengers see these photos.','سامنے، سائیڈ اور اندر سے۔ مسافر یہ تصاویر دیکھتے ہیں۔'],vp_front:['Front','سامنے'],vp_side:['Side','سائیڈ'],vp_inside:['Inside','اندر'],vp_err:['Add at least 2 vehicle photos','کم از کم 2 تصاویر شامل کریں'],remove:['Remove','ہٹائیں'],
svc_h:['Your services','آپ کی سروسز'],svc_on:['On','آن'],svc_off:['Off','بند'],svc_std_van:['Van drivers get Book a Van trips','وین ڈرائیورز کو وین ٹرپس ملتے ہیں'],svc_sh_s:['{n} routes · live shared rides','{n} روٹس · لائیو شیئرڈ رائیڈز'],svc_sh_off:['Live shared requests off','لائیو شیئرڈ درخواستیں بند'],
svc_w_only:['Women passengers only','صرف خواتین مسافر'],svc_w_inc:['Tap for women-only mode','صرف خواتین موڈ کے لیے ٹیپ کریں'],svc_w_f:['Female drivers only','صرف خاتون ڈرائیورز'],svc_van_only:['For van / coaster drivers','وین / کوسٹر ڈرائیورز کے لیے'],svc_mo_s:['{n} contracts · bid on requests','{n} معاہدے · درخواستوں پر بولی'],svc_ic_s:['{n} trips published','{n} ٹرپس شائع'],
svci_std_t:['Standard Ride','اسٹینڈرڈ رائیڈ'],svci_std:['You receive Standard ride requests that match your vehicle category. Accept at the passenger’s fare or send a counter offer.','آپ کو اپنی گاڑی کی کیٹیگری کے مطابق اسٹینڈرڈ رائیڈ درخواستیں ملتی ہیں۔ مسافر کے کرائے پر قبول کریں یا جوابی پیشکش بھیجیں۔'],
svci_women_t:['Women Route','ویمن روٹ'],svci_women:['Women Route requests go only to female drivers whose CNIC matches their gender. Male drivers never see these passengers.','ویمن روٹ کی درخواستیں صرف ان خاتون ڈرائیورز کو جاتی ہیں جن کا شناختی کارڈ صنف سے مطابقت رکھتا ہو۔ مرد ڈرائیورز یہ مسافر کبھی نہیں دیکھتے۔'],
svci_van_t:['Book a Van','وین بُک کریں'],svci_van:['Register with a van or coaster to receive group trips — airport, wedding, office and school pick-drop — sized to your seats.','گروپ ٹرپس — ایئرپورٹ، شادی، آفس اور اسکول پک ڈراپ — کے لیے وین یا کوسٹر کے ساتھ رجسٹر کریں۔'],
ok:['OK','ٹھیک ہے'],da_edit:['Edit profile & photo','پروفائل اور تصویر میں ترمیم'],storage_full:['Storage is almost full — older chats and notifications were cleared.','اسٹوریج تقریباً بھر گئی — پرانی چیٹس اور اطلاعات صاف کر دی گئیں۔'],
scooty:['Scooty','اسکوٹی'],scooty_s:['Scooty with a female rider','خاتون رائیڈر کے ساتھ اسکوٹی'],
pool_you_pick:['You — pickup at {p}','آپ — {p} سے پک اپ'],pool_you_drop:['You — drop at {p}','آپ — {p} پر ڈراپ'],pool_co_pick:['Pick up {n} · {p}','{n} کو لیں · {p}'],pool_co_drop:['Drop {n} · {p}','{n} کو اتاریں · {p}'],
pool_riding:['Sharing with {n} co-rider(s)','{n} ساتھی مسافروں کے ساتھ'],pool_note:['Shared rides make short stops for co-riders on your way. Your fare is fixed per seat.','شیئرڈ رائیڈ آپ کے راستے میں ساتھی مسافروں کے لیے مختصر رکتی ہے۔ آپ کا کرایہ فی سیٹ طے ہے۔'],
pool_search_t:['{v} · {n} seat(s)','{v} · {n} سیٹ'],pool_search_s:['Drivers already heading your way will offer — you save about {a}','آپ کے راستے پر جانے والے ڈرائیور پیشکش کریں گے — تقریباً {a} بچت'],
pool_next_pick:['Picking up {n} at {p}','{p} سے {n} کو لے رہے ہیں'],pool_next_drop:['Dropping {n} at {p}','{p} پر {n} کو اتار رہے ہیں'],
pol_h:['Policies & safety rules','پالیسیاں اور حفاظتی اصول'],pol_s:['Please read how FlyCaro works, what is allowed and how we keep everyone safe.','براہِ کرم پڑھیں کہ FlyCaro کیسے کام کرتی ہے، کیا اجازت ہے اور ہم سب کو کیسے محفوظ رکھتے ہیں۔'],pol_upd:['Last updated: October 2026','آخری اپڈیٹ: اکتوبر 2026'],pol_read:['Read Terms, Safety & Cancellation policies','شرائط، حفاظت اور منسوخی کی پالیسیاں پڑھیں'],
n_photos:['{n} photos','{n} تصاویر'],tu_quick:['Pay directly — no card saving needed','براہِ راست ادائیگی — کارڈ محفوظ کرنا ضروری نہیں'],rt_err_past:['This time has already passed — choose a later time','یہ وقت گزر چکا ہے — بعد کا وقت منتخب کریں'],rt_days_hint:['No day selected — it will run on {d} (today)','کوئی دن منتخب نہیں — یہ {d} (آج) کو چلے گا'],rt_days_sel:['Runs every {d}','ہر {d} چلے گا'],da_docs_v:['Documents & vehicle photos','دستاویزات اور گاڑی کی تصاویر'],
sh_tab_now:['Ride now','ابھی سفر'],sh_tab_sched:['Scheduled seats','شیڈول سیٹیں'],
sh_tab_now_s:['Leave now and share the car with people going your way. A driver picks you up in minutes — you pay per seat.','ابھی نکلیں اور اپنے راستے کے لوگوں کے ساتھ گاڑی شیئر کریں۔ ڈرائیور چند منٹ میں آپ کو لے گا — آپ فی سیٹ ادائیگی کریں۔'],
sh_tab_sched_s:['Book a seat in advance on a driver’s daily route (office, university) — same time every day, seat PIN at pickup.','ڈرائیور کے روزانہ روٹ (دفتر، یونیورسٹی) پر پہلے سے سیٹ بُک کریں — ہر روز ایک ہی وقت، پک اپ پر سیٹ PIN۔'],
sh_pick_dest:['Choose your destination above to see shared rides and prices.','شیئرڈ رائیڈز اور قیمتیں دیکھنے کے لیے اوپر منزل منتخب کریں۔'],
sch_s1:['Find a driver’s scheduled route on your way','اپنے راستے پر ڈرائیور کا شیڈول روٹ تلاش کریں'],sch_s2:['Book your seat(s) — you get a seat PIN','اپنی سیٹ بُک کریں — آپ کو سیٹ PIN ملے گا'],sch_s3:['Tell the PIN to the driver at pickup','پک اپ پر ڈرائیور کو PIN بتائیں'],
sh_fixed:['Scheduled routes on your way','آپ کے راستے پر شیڈول روٹس'],rt_mine:['My scheduled routes','میرے شیڈول روٹس'],
rt_how_h:['How Shared Route works for drivers','ڈرائیورز کے لیے شیئرڈ روٹ کیسے کام کرتا ہے'],
rt_g1:['Live shared rides: keep the switch below on — passengers going your way appear in Drive with a green “Shared · seats” badge.','لائیو شیئرڈ رائیڈز: نیچے والا سوئچ آن رکھیں — آپ کے راستے کے مسافر ڈرائیو میں سبز “شیئرڈ · سیٹیں” بیج کے ساتھ آئیں گے۔'],
rt_g2:['Scheduled route: publish the route you drive every day (time, days, seats, price per seat).','شیڈول روٹ: وہ روٹ شائع کریں جس پر آپ روز چلتے ہیں (وقت، دن، سیٹیں، فی سیٹ قیمت)۔'],
rt_g3:['Passengers book seats in advance — you get a notification for every booking.','مسافر پہلے سے سیٹیں بُک کرتے ہیں — ہر بکنگ پر آپ کو اطلاع ملتی ہے۔'],
rt_g4:['At departure tap Start trip, enter each passenger’s seat PIN at pickup, then Finish trip — earnings are added per passenger.','روانگی پر ٹرپ شروع کریں، پک اپ پر ہر مسافر کا سیٹ PIN درج کریں، پھر ٹرپ مکمل کریں — کمائی ہر مسافر کے حساب سے شامل ہوتی ہے۔'],
nav_monthly:['Monthly','ماہانہ'],bk_h:['Shared Route is not available on bikes','بائیک پر شیئرڈ روٹ دستیاب نہیں'],
bk_s:['A bike carries only one passenger, so it cannot share seats with others. Shared Route and City-to-City are for cars, rickshaws and vans.','بائیک پر صرف ایک مسافر بیٹھ سکتا ہے، اس لیے سیٹیں شیئر نہیں ہو سکتیں۔ شیئرڈ روٹ اور شہر تا شہر کار، رکشہ اور وین کے لیے ہیں۔'],
bk_get:['WHAT YOU GET AS A BIKE DRIVER','بائیک ڈرائیور کے طور پر آپ کو کیا ملتا ہے'],bk_g1:['Standard Ride requests for bikes (fastest, single rider)','بائیک کی اسٹینڈرڈ رائیڈ درخواستیں (تیز ترین، ایک سوار)'],bk_g2:['Women Route requests as a Scooty rider','اسکوٹی رائیڈر کے طور پر ویمن روٹ درخواستیں'],bk_g3:['Monthly commute contracts — pick and drop one passenger every day','ماہانہ سفر کے معاہدے — روزانہ ایک مسافر کو لے جائیں اور چھوڑیں'],
bk_mo_s:['Passengers who need the same ride every day. Bid a monthly price — perfect for a bike.','وہ مسافر جنہیں روزانہ ایک ہی رائیڈ چاہیے۔ ماہانہ قیمت کی بولی لگائیں — بائیک کے لیے بہترین۔'],bk_short:['Monthly commute bids (no shared seats on bikes)','ماہانہ سفر کی بولیاں (بائیک پر شیئرڈ سیٹیں نہیں)'],
bk_reg:['Bike drivers get Standard bike rides, Women Route (female riders) and monthly commute contracts. Shared Route needs 2+ seats, so it is for cars, rickshaws and vans.','بائیک ڈرائیورز کو اسٹینڈرڈ بائیک رائیڈز، ویمن روٹ (خاتون رائیڈرز) اور ماہانہ معاہدے ملتے ہیں۔ شیئرڈ روٹ کے لیے 2+ سیٹیں چاہئیں، اس لیے یہ کار، رکشہ اور وین کے لیے ہے۔'],
demo_bike_try:['Try a demo bike driver account','ڈیمو بائیک ڈرائیور اکاؤنٹ آزمائیں'],demo_bike_hi:['Demo bike driver ready — go online to receive bike rides','ڈیمو بائیک ڈرائیور تیار — بائیک رائیڈز کے لیے آن لائن ہوں'],loc_off_h:['Turn on location for an exact pickup','درست پک اپ کے لیے لوکیشن آن کریں'],loc_off_s:['Tap here and choose Allow. We only ask once.','یہاں ٹیپ کریں اور Allow منتخب کریں۔ ہم صرف ایک بار پوچھتے ہیں۔'],loc_file_h:['Tap to use your live location','لائیو لوکیشن کے لیے ٹیپ کریں'],loc_file_s:['Tip: open the app with “Start App” so the browser remembers your choice and never asks again.','مشورہ: ایپ “Start App” سے کھولیں تاکہ براؤزر آپ کا انتخاب یاد رکھے اور دوبارہ نہ پوچھے۔'],loc_weak_h:['Finding your location…','آپ کی لوکیشن تلاش ہو رہی ہے…'],loc_weak_s:['Location is allowed — waiting for a GPS signal. Showing your last known area for now.','لوکیشن کی اجازت ہے — جی پی ایس سگنل کا انتظار ہے۔ فی الحال آخری معلوم علاقہ دکھایا جا رہا ہے۔'],loc_den_h:['Location is blocked for this app','اس ایپ کے لیے لوکیشن بند ہے'],loc_den_s:['Tap to see how to turn it on. You can still type your pickup.','آن کرنے کا طریقہ دیکھنے کے لیے ٹیپ کریں۔ آپ پک اپ لکھ بھی سکتے ہیں۔'],loc_help_h:['Turn on location','لوکیشن آن کریں'],loc_help_1:['Click the lock or location icon at the left of the address bar (on a phone: browser Settings → Site settings → Location).','ایڈریس بار کے بائیں جانب تالے یا لوکیشن کے نشان پر کلک کریں (فون پر: براؤزر سیٹنگز ← سائٹ سیٹنگز ← لوکیشن)۔'],loc_help_2:['Set Location to Allow for this site.','اس سائٹ کے لیے لوکیشن کو Allow پر کریں۔'],loc_help_3:['Come back and press the button below. The browser remembers your choice — you will not be asked again.','واپس آ کر نیچے کا بٹن دبائیں۔ براؤزر آپ کا انتخاب یاد رکھتا ہے — دوبارہ نہیں پوچھا جائے گا۔'],loc_help_ok:['I turned it on — try again','میں نے آن کر دیا — دوبارہ کوشش کریں'],loc_out_h:['You are outside the Karachi service area','آپ کراچی سروس ایریا سے باہر ہیں'],loc_out_s:['Rides are available inside Karachi. Pickup is set to a default area — change it before booking.','رائیڈز کراچی کے اندر دستیاب ہیں۔ پک اپ ڈیفالٹ علاقے پر ہے — بکنگ سے پہلے بدل لیں۔'],loc_asking:['Asking for location…','لوکیشن کی اجازت مانگی جا رہی ہے…'],acc_susp:['This account has been suspended by FlyCaro. Contact support.','یہ اکاؤنٹ FlyCaro نے معطل کر دیا ہے۔ سپورٹ سے رابطہ کریں۔'],dp_adm_h:['Checks passed — waiting for approval','جانچ مکمل — منظوری کا انتظار'],dp_adm_s:['Our team is reviewing your documents. You will get a notification as soon as you are approved.','ہماری ٹیم آپ کی دستاویزات کا جائزہ لے رہی ہے۔ منظوری ملتے ہی آپ کو اطلاع ملے گی۔'],dp_adm_reason:['Reason:','وجہ:'],cs_agent:['Support team','سپورٹ ٹیم'],n_sup_t:['Reply from support','سپورٹ کا جواب'],n_sup_b:['{m}','{m}'],tk_review:['Under review','زیرِ جائزہ'],tk_resolved:['Resolved','حل ہو گیا'],n_admin_t:['{t}','{t}'],n_admin_b:['{m}','{m}'],ann_h:['Announcement','اعلان'],photo_ok:['Profile photo updated','پروفائل تصویر اپڈیٹ ہو گئی'],see_all:['See all','سب دیکھیں'],
tp_h:['Top up balance','بیلنس ٹاپ اپ'],tp_amount:['Amount','رقم'],tp_card:['Debit / credit card','ڈیبٹ / کریڈٹ کارڈ'],tp_info:['Keep at least {a} to receive rides. 10% commission on cash rides is taken from this balance.','رائیڈز کے لیے کم از کم {a} رکھیں۔ نقد رائیڈز کا 10% کمیشن اسی بیلنس سے کٹتا ہے۔'],
tp_need_h:['Top up at least {a} to receive rides','رائیڈز کے لیے کم از کم {a} ٹاپ اپ کریں'],tp_need_s:['Current balance {b}. Tap to top up with JazzCash, Easypaisa, card or bank.','موجودہ بیلنس {b}۔ جاز کیش، ایزی پیسہ، کارڈ یا بینک سے ٹاپ اپ کے لیے ٹیپ کریں۔'],tp_ok_t:['Balance topped up','بیلنس ٹاپ اپ ہو گیا'],tp_ok_b:['{a} added — balance {b}','{a} شامل — بیلنس {b}'],tp_btn:['Top up','ٹاپ اپ'],
tp_low_t:['Balance low — you are offline','بیلنس کم — آپ آف لائن ہیں'],tp_low_b:['Your balance is below {a}. Top up to receive rides again.','آپ کا بیلنس {a} سے کم ہے۔ دوبارہ رائیڈز کے لیے ٹاپ اپ کریں۔'],de_txs:['Wallet activity','والیٹ سرگرمی'],tx_topup_d:['Top up','ٹاپ اپ'],tx_payout_d:['Cash out','کیش آؤٹ'],de_out_keep:['{a} stays in your balance for commission','{a} کمیشن کے لیے بیلنس میں رہتا ہے'],
seat_pin:['Seat PIN','سیٹ PIN'],seat_pin_s:['Tell this PIN to your driver at pickup — your seat is confirmed only after the driver enters it.','پک اپ پر یہ PIN ڈرائیور کو بتائیں — ڈرائیور کے درج کرنے پر ہی سیٹ کنفرم ہوتی ہے۔'],seat_pin_used:['PIN verified — you are on board','PIN تصدیق شدہ — آپ سوار ہیں'],
dpk_s:['Ask {n} for the 4-digit seat PIN shown in their app.','{n} سے ان کی ایپ میں دکھایا گیا 4 ہندسوں کا سیٹ PIN پوچھیں۔'],dpk_demo:['Demo passenger PIN: {p}','ڈیمو مسافر PIN: {p}'],dpk_ok:['PIN verified — passenger on board','PIN تصدیق شدہ — مسافر سوار'],
trk_soon:['Tracking opens 30 min before departure','ٹریکنگ روانگی سے 30 منٹ پہلے کھلے گی'],seat_info:['Your driver starts this trip at {t}. You will get a notification when you are picked up.','آپ کا ڈرائیور یہ ٹرپ {t} پر شروع کرے گا۔ پک اپ ہونے پر اطلاع ملے گی۔'],
app_member:['App member','ایپ ممبر'],rq_ok_t:['Seat request approved','سیٹ کی درخواست منظور'],rq_ok_b:['{d} approved your seat. Check the booking for your seat PIN.','{d} نے آپ کی سیٹ منظور کی۔ سیٹ PIN کے لیے بکنگ دیکھیں۔'],rq_no_t:['Seat request declined','سیٹ کی درخواست مسترد'],rq_no_b:['{d} could not take you this time.','{d} اس بار آپ کو نہیں لے سکے۔'],
wn_h:['Women-only community','صرف خواتین کمیونٹی'],wn_s:['This community is only for verified women. Complete Women Route verification (selfie + CNIC) to join.','یہ کمیونٹی صرف تصدیق شدہ خواتین کے لیے ہے۔ شامل ہونے کے لیے ویمن روٹ تصدیق (سیلفی + شناختی کارڈ) مکمل کریں۔'],wn_badge:['Women only','صرف خواتین'],reg_women:['Women only','صرف خواتین'],reg_women_s:['Only verified women can find and join this group','صرف تصدیق شدہ خواتین یہ گروپ دیکھ اور جوائن کر سکتی ہیں'],
dx_need:['Add expiry date','میعاد کی تاریخ شامل کریں'],dx_need_b:['Add your {d} expiry date','اپنے {d} کی میعاد کی تاریخ شامل کریں'],vp_edit:['Vehicle photos','گاڑی کی تصاویر'],vp_none:['Add photos of your vehicle','اپنی گاڑی کی تصاویر شامل کریں'],
err_other_role:['This number is registered as a {r}. Go back and choose that option to log in.','یہ نمبر {r} کے طور پر رجسٹرڈ ہے۔ لاگ ان کے لیے واپس جا کر وہ آپشن منتخب کریں۔']});
function roleOf(u){return u.mode==='driver'||(!u.mode&&u.driver&&u.driver.status)?'driver':'passenger'}
function authRole(){return S.authRole==='driver'?'driver':'passenger'}
function findUser(id,role){
  const s=String(id||'').trim().toLowerCase();const all=Object.values(DB.users).filter(u=>!role||roleOf(u)===role);
  if(okEmail(s))return all.find(u=>u.email&&u.email.toLowerCase()===s);
  if(okPhone(s)){const p=normPhone(s);return all.find(u=>normPhone(u.phone)===p)}
  if(okCnic(s)){const c=fmtCnic(s);return all.find(u=>u.cnic===c||(u.driver&&u.driver.cnic===c))}
  return null;
}
const okCnic=v=>/^\d{13}$/.test(String(v||'').replace(/-/g,''));
function fmtCnic(v){v=String(v||'').replace(/\D/g,'').slice(0,13);return v.length>12?v.slice(0,5)+'-'+v.slice(5,12)+'-'+v.slice(12):v.length>5?v.slice(0,5)+'-'+v.slice(5):v}
function cnicInput(id){const i=$('#'+id);if(i&&!i._c){i._c=1;i.addEventListener('input',()=>{if(/^\d/.test(i.value)&&!/^03/.test(i.value.replace(/\D/g,'')))i.value=fmtCnic(i.value)})}}
const roleBadge=()=>{const dr=authRole()==='driver';return `<span class="badge" style="align-self:flex-start">${ic(dr?'car':'user','xs')}${esc(t(dr?'acc_drv':'acc_pax'))}</span>`};
const langSeg=()=>`<div class="seg" role="group" aria-label="${esc(t('language'))}" style="width:auto;min-width:150px"><button data-a="setlang" data-l="en" class="${LANG==='en'?'on':''}" lang="en" dir="ltr">English</button><button data-a="setlang" data-l="ur" class="${LANG==='ur'?'on':''}" lang="ur" dir="rtl">اردو</button></div>`;
L({or_continue:['or continue with','یا اس کے ساتھ جاری رکھیں'],google_loading:['Loading secure Google sign-in…','محفوظ گوگل لاگ ان لوڈ ہو رہا ہے…'],google_setup:['Google sign-in needs a server Client ID. You can still continue with mobile or email.','گوگل لاگ ان کے لیے سرور کلائنٹ آئی ڈی درکار ہے۔ آپ موبائل یا ای میل سے جاری رکھ سکتے ہیں۔'],google_driver_new:['Create your driver account with mobile and CNIC first; then Google can sign you in.','پہلے موبائل اور شناختی کارڈ سے ڈرائیور اکاؤنٹ بنائیں، پھر گوگل سے لاگ ان کر سکیں گے۔'],google_ok:['Signed in securely with Google','گوگل سے محفوظ لاگ ان ہو گیا']});
/* ================= OTP ================= */
async function phoneRequest(action,body){
  if(FLYCARO_SYNC.preview){
    if(action==='logout'){location.replace('./index.html');return {ok:true}}
    throw Error('Phone verification requires the FlyCaro server.');
  }
  const r=await fetch('/api/phone/'+action,{method:'POST',headers:{'content-type':'application/json','x-flycaro':'1'},body:JSON.stringify(body),signal:AbortSignal.timeout(18000)});
  const j=await r.json();if(!r.ok)throw Error(j.error||'Please try again.');return j;
}
async function sendOtp(purpose,phone,data={}){
  if(S.sending)return;
  S.sending=true;
  try{
    const mode=purpose==='phone'?roleOf(U()):authRole();
    const j=await phoneRequest('send',{purpose,phone,mode});
    S.otp={purpose,phone:j.display,ident:phone,id:j.id,code:j.testCode,data,exp:Date.now()+300000,resendAt:Date.now()+30000};
    if(cur().n==='otp')render();else go('otp');
  }catch(e){toast(e.message,{icon:'alert',ms:6000})}
  finally{S.sending=false}
}
async function phoneLogout(){
  try{
    if(U()){saveNow();await FLYCARO_SYNC.flush()}
    await phoneRequest('logout',{});
    location.replace(location.pathname);
  }catch{toast('Sign-out failed. Reconnect and try again.',{icon:'alert'})}
}
