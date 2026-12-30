'use strict';
/* ================= SCREENS: AUTH ================= */
A.nav=d=>go(d.to,d.id?{id:d.id}:{});
A.setlang=d=>setLang(d.l);

SC.login=()=>authRole()==='driver'?SC.dlogin():SC.plogin();
SC.signup=()=>authRole()==='driver'?SC.dsignup():SC.psignup();
const dauthHead=(on,h,p)=>`<div class="dauth"><span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${ic('car','xs')}${esc(t('acc_drv'))}</span><h1 class="h1 mt8" style="color:#fff">${esc(h)}</h1><p class="small mt8" style="opacity:.85;line-height:1.55">${esc(p)}</p>${on?`<div class="dsteps">${['ds_acc','ds_veh','ds_doc'].map((k,i)=>`<div class="${i===0?'on':''}"><i>${i+1}</i><span class="ell">${esc(t(k))}</span></div>`).join('')}</div>`:''}</div>`;
SC.dlogin=()=>({html:`<div class="scr">${head('',{right:langSeg()})}<div class="scroll"><form data-f="dlogin" novalidate class="col gap18 authpanel">
  ${dauthHead(false,t('dl_h'),t('dl_p'))}
  <div id="lgerr"></div>
  ${fld('ident',t('dl_ident'),{ph:t('dl_ident_ph'),icon:'card',im:'numeric',dir:'ltr',max:15})}
  <button class="btn" type="submit" id="lgbtn">${esc(t('send_code'))}</button>
  <div class="banner info">${ic('shield','sm')}<div>${esc(t('dl_note'))}</div></div>
  <p class="center muted small">${esc(t('dl_new'))} <button type="button" class="link" data-a="nav" data-to="signup">${esc(t('dl_join'))}</button></p>
</form></div></div>`,mount:()=>{cnicInput('ident');const i=$('#ident');if(i)i.focus({preventScroll:true})}});
F.dlogin=async()=>{
  const id=val('ident');setErr('ident','');$('#lgerr').innerHTML='';
  if(!okPhone(id)&&!okCnic(id)){setErr('ident',t('dl_err_ident'));focusFirstErr();return}
  if(Date.now()<S.lockUntil){$('#lgerr').innerHTML=`<div class="banner err">${ic('alert','sm')}<div>${esc(t('err_lock',{n:Math.ceil((S.lockUntil-Date.now())/1000)}))}</div></div>`;return}
  const b=$('#lgbtn');busy(b,true);await sleep(350);busy(b,false);
  await sendOtp('login',id);
};
SC.dsignup=()=>{const d=S.dsu||(S.dsu={city:'Karachi',veh:'go'});if(!DVEH[d.veh])d.veh='go';return{html:`<div class="scr">${head('',{right:langSeg()})}<div class="scroll"><form data-f="dsignup" novalidate class="col gap14 authpanel">
  ${dauthHead(true,t('su_h_drv'),t('su_p_drv'))}
  ${fld('sname',t('dsu_name'),{ph:t('name_ph'),icon:'user',ac:'name',max:60})}
  ${fld('sphone',t('mobile'),{ph:'03XX XXXXXXX',icon:'phone',ac:'tel',im:'tel',dir:'ltr',max:16})}
  ${fld('scnic',t('dr_cnic'),{ph:t('dr_cnic_ph'),icon:'card',im:'numeric',dir:'ltr',max:15})}
  <div class="fld"><label>${esc(t('dsu_city'))}</label><div class="chips">${CITIES.slice(0,6).map(c=>`<button type="button" class="chip ${d.city===c?'on':''}" data-a="dsuCity" data-c="${c}">${c}</button>`).join('')}</div></div>
  <div class="fld"><label>${esc(t('dsu_veh'))}</label><div class="dvpick">${Object.entries(DVEH).map(([k,v])=>`<button type="button" class="${d.veh===k?'on':''}" data-a="dsuVeh" data-k="${k}"><span class="vi"><img src="${v.img}" data-veh="${k}" alt="" loading="lazy"></span>${esc(vn(k))}</button>`).join('')}</div></div>
  <div class="fld"><label>${esc(t('gender_l'))}</label><div class="chips">${[['male','g_male'],['female','g_female']].map(([v,l])=>`<button type="button" class="chip ${S.sgender===v?'on':''}" data-a="sgender" data-v="${v}">${esc(t(l))}</button>`).join('')}</div><div class="tiny muted mt4">${esc(t('dsu_gnote'))}</div><div class="ferr" id="sgender-e" hidden>${esc(t('err_gender'))}</div></div>
  <button type="button" class="row" data-a="terms" style="align-items:flex-start;text-align:start;gap:12px" role="checkbox" aria-checked="${S.terms?'true':'false'}"><span class="sw ${S.terms?'on':''}" id="tsw"></span><span class="small grow" style="line-height:1.5">${esc(t('dsu_terms'))}</span></button>
  <div class="ferr" id="terms-e" hidden></div>
  <button type="button" class="link small" data-a="nav" data-to="policies" style="align-self:flex-start">${ic('book','xs')} ${esc(t('pol_read'))}</button>
  <button class="btn" type="submit" id="subtn">${esc(t('dsu_btn'))}</button>
  <p class="center muted small">${esc(t('have_acc'))} <button type="button" class="link" data-a="nav" data-to="login">${esc(t('login'))}</button></p>
</form></div></div>`,mount:()=>cnicInput('scnic')}};
A.dsuCity=d=>{S.dsu.city=d.c;$$('.chip[data-a="dsuCity"]').forEach(b=>b.classList.toggle('on',b.dataset.c===d.c))};
A.dsuVeh=d=>{S.dsu.veh=d.k;$$('[data-a="dsuVeh"]').forEach(b=>b.classList.toggle('on',b.dataset.k===d.k))};
F.dsignup=async()=>{
  const name=val('sname'),phone=val('sphone'),cnic=fmtCnic(val('scnic')),gender=S.sgender,d=S.dsu;let ok=true;
  ['sname','sphone','scnic'].forEach(i=>setErr(i,''));$('#sgender-e').hidden=true;
  if(!okName(name)){setErr('sname',t('err_name'));ok=false}
  if(!okPhone(phone)){setErr('sphone',t('err_phone'));ok=false}else if(findUser(phone,'driver')){setErr('sphone',t('err_phone_used'));ok=false}
  if(cnicErr(cnic,gender)){setErr('scnic',t(cnicErr(cnic,gender)));ok=false}else if(findUser(cnic,'driver')){setErr('scnic',t('dsu_cnic_used'));ok=false}
  if(!gender||!['male','female'].includes(gender)){$('#sgender-e').hidden=false;ok=false}
  if(!S.terms){const e=$('#terms-e');e.textContent=t('err_terms');e.hidden=false;ok=false}
  if(!ok){focusFirstErr();return}
  const b=$('#subtn');busy(b,true);await sleep(350);busy(b,false);
  sendOtp('signup',normPhone(phone),{name,phone:normPhone(phone),email:'',gender,role:'driver',cnic,city:d.city,veh:d.veh});
};
SC.plogin=()=>({html:`<div class="scr">${head('',{noBack:false,right:langSeg()})}<div class="scroll"><form data-f="login" novalidate class="col gap18 authpanel">
  <div class="authintro">${roleBadge()}<h1 class="h1 mt8">${esc(t('login_h'))}</h1><p class="muted mt8">${esc(t('login_p'))}</p><div class="authsteps" aria-hidden="true"><span class="on"></span><span></span></div></div>
  <div id="lgerr"></div>
  ${fld('ident',t('mobile'),{ph:'03XX XXXXXXX',icon:'phone',ac:'tel',im:'tel',dir:'ltr',max:16})}
  <div class="authhint">${ic('shield','xs')}<span>${esc(t('phone_privacy'))}</span></div>
  <button class="btn" type="submit" id="lgbtn">${esc(t('send_code'))}</button>
  <p class="center muted small">${esc(t('no_acc'))} <button type="button" class="link" data-a="nav" data-to="signup">${esc(t('signup'))}</button></p>
</form></div></div>`,mount:()=>{const i=$('#ident');if(i)i.focus({preventScroll:true})}});
F.login=async(f)=>{
  const id=val('ident');let ok=true;
  setErr('ident','');$('#lgerr').innerHTML='';
  if(!okPhone(id)){setErr('ident',t('err_phone'));ok=false}
  if(!ok){focusFirstErr();return}
  if(Date.now()<S.lockUntil){$('#lgerr').innerHTML=`<div class="banner err">${ic('alert','sm')}<div>${esc(t('err_lock',{n:Math.ceil((S.lockUntil-Date.now())/1000)}))}</div></div>`;return}
  const b=$('#lgbtn');busy(b,true);await sleep(350);
  await sendOtp('login',normPhone(id));busy(b,false);
};
SC.psignup=()=>({html:`<div class="scr">${head('',{right:langSeg()})}<div class="scroll"><form data-f="signup" novalidate class="col gap14 authpanel">
  <div class="authintro">${roleBadge()}<h1 class="h1 mt8">${esc(t('su_h'))}</h1><p class="muted mt8">${esc(t('su_p'))}</p><div class="authsteps" aria-hidden="true"><span class="on"></span><span></span></div></div>
  ${fld('sname',t('full_name'),{ph:t('name_ph'),icon:'user',ac:'name',max:60})}
  ${fld('sphone',t('mobile'),{ph:'03XX XXXXXXX',icon:'phone',ac:'tel',im:'tel',dir:'ltr',max:16})}
  <div class="authhint">${ic('shield','xs')}<span>${esc(t('phone_privacy'))}</span></div>
  <div class="fld genderfield" id="gender-field"><div class="genderlabel"><label>${esc(t('gender_question'))}</label><span class="reqtag">${esc(t('required_short'))}</span></div><div class="genderpick" role="radiogroup" aria-label="${esc(t('gender_question'))}">${[['male','g_male','gender_m_help'],['female','g_female','gender_f_help']].map(([v,l,h])=>`<button type="button" role="radio" aria-checked="${S.sgender===v?'true':'false'}" class="${S.sgender===v?'on':''}" data-a="sgender" data-v="${v}"><span class="gi">${ic('user','sm')}</span><span class="gt"><b>${esc(t(l))}</b><small>${esc(t(h))}</small></span><span class="dot" aria-hidden="true"></span></button>`).join('')}</div><div class="tiny muted mt8" style="line-height:1.45">${esc(t('gender_help'))}</div><div class="ferr mt4" id="sgender-e" hidden>${esc(t('err_gender_clear'))}</div></div>
  <button class="btn" type="submit" id="subtn">${esc(t('create_continue'))}</button>
  <p class="tiny muted center" style="line-height:1.5">${esc(t('su_agree'))} <button type="button" class="link tiny" data-a="nav" data-to="policies">${esc(t('su_agree_l'))}</button></p>
  <p class="center muted small">${esc(t('have_acc'))} <button type="button" class="link" data-a="nav" data-to="login">${esc(t('login'))}</button></p>
</form></div></div>`,mount:()=>{const i=$('#sname');if(i)i.focus({preventScroll:true})}});
L({
  have_ref:['Have a referral code?','ریفرل کوڈ ہے؟'],su_agree:['By continuing you agree to our','جاری رکھ کر آپ ہماری'],su_agree_l:['Terms & Privacy Policy','شرائط اور پرائیویسی پالیسی سے متفق ہیں'],
  login_h:['Good to see you again','خوش آمدید'],login_p:['Enter your mobile number. We will text you a 6-digit sign-in code.','اپنا موبائل نمبر لکھیں، ہم آپ کو 6 ہندسوں کا لاگ اِن کوڈ بھیجیں گے۔'],
  su_h:["Let's get you started",'اپنا اکاؤنٹ بنائیں'],su_p:['Add your details below. We will verify your mobile number in the next step.','نیچے اپنی معلومات درج کریں، اگلے مرحلے میں موبائل نمبر کی تصدیق ہوگی۔'],
  phone_privacy:['We only use this number for account security and ride updates.','یہ نمبر صرف اکاؤنٹ کی حفاظت اور رائیڈ اپ ڈیٹس کے لیے استعمال ہوگا۔'],
  gender_question:['Choose your gender','اپنی صنف منتخب کریں'],required_short:['Required','ضروری'],gender_m_help:['Standard account','عام اکاؤنٹ'],gender_f_help:['Women-only features included','خواتین کے مخصوص فیچرز شامل'],
  gender_help:['Your choice controls women-only rides and Community access. It cannot be changed after sign-up.','آپ کا انتخاب ویمن اونلی رائیڈز اور کمیونٹی کی رسائی طے کرتا ہے۔ سائن اپ کے بعد اسے تبدیل نہیں کیا جا سکتا۔'],
  err_gender_clear:['Choose Male or Female to continue.','جاری رکھنے کے لیے مرد یا خاتون منتخب کریں۔'],create_continue:['Continue to verification','تصدیق کے لیے جاری رکھیں']
});
A.sgender=d=>{S.sgender=d.v;$$('[data-a="sgender"]').forEach(b=>{const on=b.dataset.v===d.v;b.classList.toggle('on',on);if(b.getAttribute('role')==='radio')b.setAttribute('aria-checked',on?'true':'false')});const f=$('#gender-field');if(f)f.classList.remove('bad');const e=$('#sgender-e');if(e)e.hidden=true};
A.terms=()=>{S.terms=!S.terms;const s=$('#tsw');if(s)s.classList.toggle('on',S.terms);const b=$('[data-a="terms"]');if(b)b.setAttribute('aria-checked',S.terms?'true':'false');const e=$('#terms-e');if(e){e.hidden=true}};
F.signup=async()=>{
  const name=val('sname'),phone=val('sphone'),gender=S.sgender;
  let ok=true;['sname','sphone'].forEach(i=>setErr(i,''));const ge=$('#sgender-e'),gf=$('#gender-field');if(ge)ge.hidden=true;if(gf)gf.classList.remove('bad');
  if(!okName(name)){setErr('sname',t('err_name'));ok=false}
  if(!okPhone(phone)){setErr('sphone',t('err_phone'));ok=false}
  else if(findUser(phone,authRole())){setErr('sphone',t('err_phone_used'));ok=false}
  if(!['male','female'].includes(gender)){if(ge)ge.hidden=false;if(gf)gf.classList.add('bad');ok=false}
  if(!ok){focusFirstErr();if(!['male','female'].includes(gender)){const b=$('.genderpick button');if(b){b.focus({preventScroll:true});if(gf)gf.scrollIntoView({behavior:'smooth',block:'center'})}}return}
  const b=$('#subtn');busy(b,true);await sleep(350);busy(b,false);
  sendOtp('signup',normPhone(phone),{name,phone:normPhone(phone),email:'',gender,role:authRole()});
};
SC.otp=()=>{
  const o=S.otp;if(!o)return SC.welcome();
  const left=Math.max(0,Math.ceil((o.resendAt-Date.now())/1000));
  return{html:`<div class="scr">${head('')}<div class="scroll"><div class="col gap18">
    <div><h1 class="h1">${esc(t('otp_h'))}</h1><p class="muted mt8">${esc(t('otp_p',{p:'\u2066'+fmtPhone(o.phone)+'\u2069'}))}</p></div>
    ${o.code?`<div class="banner info">Local test code · ${esc(o.code)}</div>`:''}
    <div class="otp" id="otp">${[0,1,2,3,4,5].map(i=>`<input inputmode="numeric" pattern="[0-9]*" maxlength="1" autocomplete="${i?'off':'one-time-code'}" aria-label="${i+1}" data-i="otpd" data-x="${i}">`).join('')}</div>
    <div class="ferr center" id="otp-e" hidden></div>
    <button class="btn" data-a="otpgo" id="otpbtn">${esc(t('verify'))}</button>
    <div class="center"><button class="link" data-a="otpre" id="otpre" ${left?'disabled style="opacity:.55"':''}>${left?esc(t('resend_in',{n:left})):esc(t('resend'))}</button></div>
  </div></div></div>`,mount:()=>{const f=$('#otp input');if(f)f.focus({preventScroll:true});startOtpTimer()}};
};
function startOtpTimer(){
  clearInterval(S.timers.otp);
  S.timers.otp=setInterval(()=>{
    const b=$('#otpre');if(!b||!S.otp){clearInterval(S.timers.otp);return}
    const left=Math.max(0,Math.ceil((S.otp.resendAt-Date.now())/1000));
    b.textContent=left?t('resend_in',{n:left}):t('resend');b.disabled=!!left;b.style.opacity=left?.55:1;
  },1000);
}
I.otpd=(el)=>{
  const inputs=$$('#otp input'),i=+el.dataset.x;let v=el.value.replace(/\D/g,'');
  if(v.length>1){v.slice(0,6).split('').forEach((c,k)=>{if(inputs[k])inputs[k].value=c});const n=Math.min(v.length,5);inputs[n].focus();return}
  el.value=v;if(v&&i<5)inputs[i+1].focus();
  const e=$('#otp-e');if(e)e.hidden=true;
  if(inputs.every(x=>x.value))A.otpgo();
};
document.addEventListener('keydown',e=>{
  if(e.target&&e.target.dataset&&e.target.dataset.i==='otpd'){
    const inputs=$$('#otp input'),i=+e.target.dataset.x;
    if(e.key==='Backspace'&&!e.target.value&&i>0){inputs[i-1].focus();inputs[i-1].value=''}
    if(e.key==='Enter')A.otpgo();
  }
});
A.otpre=()=>{const o=S.otp;if(o&&Date.now()>=o.resendAt)sendOtp(o.purpose,o.ident,o.data)};
A.otpgo=async()=>{
  const o=S.otp;if(!o||o.busy)return;const code=$$('#otp input').map(i=>i.value).join('');const e=$('#otp-e');
  const show=m=>{e.textContent=m;e.hidden=false};
  if(code.length<6){show(t('err_otp_len'));return}
  if(Date.now()>o.exp){show(t('err_otp_exp'));return}
  if(o.busy)return;
  o.busy=true;const b=$('#otpbtn');busy(b,true);
  try{
    const j=await phoneRequest('verify',{id:o.id,code,profile:o.data});
    clearInterval(S.timers.otp);S.otp=null;
    await FLYCARO_SYNC.refresh();
    DB=readDisk();ADM=readAdm();setSession(j.id);migrateAll();applyCfg();applyUserPrefs();applyTheme();
    S.dsu=null;S.dr=null;S.sgender=null;S.terms=false;
    if(o.purpose==='signup')notify('ride',isDriverMode()?'n_dwel_t':'n_welcome_t',isDriverMode()?'n_dwel_b':'n_welcome_b',{},null,true);
    saveNow();S.tab=isDriverMode()?'dhome':'home';reset(homeFor());ensureDriverLoop();
    openCommunityInvite();
    toast(o.purpose==='phone'?t('phone_updated'):t('welcome_toast',{n:firstName()}),{icon:'check'});
  }catch(err){show(err.message);busy(b,false);$$('#otp input').forEach(i=>i.value='');$('#otp input')?.focus()}
  finally{o.busy=false}
};
L({send_code:['Send code','کوڈ بھیجیں'],phone_updated:['Mobile number updated','موبائل نمبر اپڈیٹ ہو گیا'],tx_ref:['Referral bonus','ریفرل بونس'],
n_welcome_t:['Welcome to FlyCaro','FlyCaro میں خوش آمدید'],n_welcome_b:['Book a cab, share a seat or ride in luxury. Add an emergency contact to ride with peace of mind.','کیب بُک کریں، سیٹ شیئر کریں یا لگژری سفر کریں۔ اطمینان کے لیے ایمرجنسی رابطہ شامل کریں۔'],
n_promo_t:['50% off your first ride','پہلی رائیڈ پر 50% رعایت'],n_promo_b:['Code WELCOME50 is ready in your wallet — up to Rs 200 off.','کوڈ WELCOME50 آپ کے والیٹ میں موجود ہے — 200 روپے تک رعایت۔'],
n_safe_t:['Set up your safety net','اپنا حفاظتی نیٹ ورک بنائیں'],n_safe_b:['Add up to 5 emergency contacts so they can be alerted from SOS.','ایس او ایس کے لیے زیادہ سے زیادہ 5 ایمرجنسی رابطے شامل کریں۔']});
