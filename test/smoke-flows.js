// Flows run by test/smoke.js. The app page (127.0.0.1) and the admin page (localhost) are different origins,
// so they behave like two separate devices (separate saved data and cookies).
module.exports=async({stopServer,app,adm,newPage,BASE,check,ADMIN_EMAIL,ADMIN_PW,sleep})=>{
  const PH='0300'+String(Date.now()).slice(-7),DPH='0311'+String(Date.now()).slice(-7);
  const api=(page,expr)=>page.eval(`(async()=>{${expr}})()`);

  console.log('Security (signed out)');
  const pub=await api(app,`const r=await fetch('/api/sync?v=2');const j=await r.json();return{admins:j.o.flycaro_admin_v1.admins,has:j.o.flycaro_admin_v1.hasAdmins,log:j.o.flycaro_admin_v1.log,txt:JSON.stringify(j)}`);
  check(pub.admins===undefined&&pub.log===undefined,'public data has no admin accounts or audit log');
  check(pub.has===true,'login page still knows an admin exists');
  check(!/"hash"|scrypt|"secret"/.test(pub.txt),'no password hashes or 2-step secrets in public data');
  const w=await api(app,`const a=await fetch('/api/sync',{method:'POST',headers:{'content-type':'application/json','x-flycaro':'1'},body:JSON.stringify({k:'flycaro_admin_v1',p:[['s',['admins'],[{id:'X',email:'evil@x',role:'super',status:'active'}]]]})});
    const b=await fetch('/api/sync',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({k:'flycaro_pax_v1',p:[]})});
    const c=await fetch('/api/admin/me',{method:'POST',headers:{'content-type':'application/json','x-flycaro':'1'},body:'{}'});return[a.status,b.status,c.status]`);
  check(w[0]===403,'signed-out device cannot write admin data ('+w[0]+')');
  check(w[1]===403,'write without the page header is refused ('+w[1]+')');
  check(w[2]===401,'admin API needs a session ('+w[2]+')');
  const forged=await api(adm,`sessionStorage.setItem('flycaro_admin_sess2',JSON.stringify({id:'X',h:'x',v:0}));render();return !!me()`);
  check(forged===false,'forged browser session does not open the panel');

  console.log('Admin sign-in');
  await api(adm,`$('#lem').value=${JSON.stringify(ADMIN_EMAIL)};$('#lpw').value='wrong-pass-1';$('#loginf').requestSubmit();`);
  check(await adm.waitFor(`/tries left|try again/i.test(document.body.innerText)`),'wrong password is refused with tries left');
  await api(adm,`$('#lem').value=${JSON.stringify(ADMIN_EMAIL)};$('#lpw').value=${JSON.stringify(ADMIN_PW)};$('#loginf').requestSubmit();`);
  check(await adm.waitFor(`!!me()&&ADM.admins.length>0`,15000),'correct password signs in and loads admin data');
  check(await adm.waitFor(`document.cookie.indexOf('flycaro_adm')<0`),'session cookie is not readable by page scripts');
  const secrets=await api(adm,`const j=await (await fetch('/api/sync?v=2')).json();return /"hash"|scrypt|"secret"/.test(JSON.stringify(j))`);
  check(secrets===false,'admin data in the browser still has no password hashes or secrets');

  console.log('Install and phone verification');
  check(await app.waitFor("!!navigator.serviceWorker.controller"),'service worker controls app');
  check(await api(app,`const m=await (await fetch('/manifest.webmanifest')).json();return m.display==='standalone'&&m.icons.length===2`),'install manifest');
  const adminErrors=await api(adm,`const errors=[];for(const [k,page] of Object.entries(PAGES)){try{UI.page=k;const h=page();if(!h)errors.push(k+' empty')}catch(e){errors.push(k+' '+e.message)}}UI.page='dashboard';render();return errors`);
  check(!adminErrors.length,'all admin page templates render '+adminErrors.join(', '));
  const driver=await newPage();
  await driver.goto(BASE.replace('127.0.0.1','localhost')+'/app.html?role=driver');
  check(await driver.waitFor("introCheck.end && !document.querySelector('#stage').inert"),'driver opens after splash');
  check(await driver.waitFor("document.title==='FlyCaro'&&t('app_name')==='FlyCaro'"),'FlyCaro driver branding');
  const expect=async(page,expr,msg)=>{
    if(!await page.waitFor(expr,10000)){
      console.log('State',await page.eval('document.body.innerText.slice(0,450)'),page.ownErrors().slice(0,3),page.logs.slice(-3));
      console.log('Flow details',await app.eval('[FLYCARO_SYNC.st,U()?.trips?.map(t=>t.status),Object.keys(mk().offers),Object.keys(mk().reqs)]'),await driver.eval('[FLYCARO_SYNC.st,D()?.status,D()?.online,!!drvLoc(),Object.keys(mk().offers),Object.keys(mk().reqs)]'),driver.logs.slice(-5));throw Error(msg);
    }check(true,msg);
  };
  async function signup(page,mode,number){
    await page.eval("FLYCARO_SYNC.ready");
    await api(page,`S.authRole='${mode}';go('signup');$('#sname').value='Test ${mode}';$('#sphone').value='${number}';A.sgender({v:'male'});if('${mode}'==='driver'){$('#scnic').value='42101-1234567-1';S.terms=true;await F.dsignup()}else await F.signup()`);
    await expect(page,"!!S.otp?.code",mode+' local OTP delivered');
    await api(page,`$$('#otp input').forEach((x,i)=>x.value=S.otp.code[i]);await A.otpgo();await FLYCARO_SYNC.flush()`);
    await expect(page,"U()?.mode==='"+mode+"'",mode+' signed in');
    return page.eval('U().id');
  }
  const pid=await signup(app,'passenger',PH),did=await signup(driver,'driver',DPH);
  const pages=await api(app,`const failures=[];for(const name of ['home','wallet','activity','profile','shared','intercity','safety','help','contacts','verify','verify-camera','verify-processing']){
    if(!SC[name])continue;try{if(!SC[name]({}).html)failures.push(name)}catch(e){failures.push(name+' '+e.message)}
  }return failures`);
  check(!pages.length,'passenger page templates render '+pages.join(', '));
  await api(driver,`U().driver={status:'pending',review:'admin',history:[],bal:0,vehicle:{type:'car',cat:'go',make:'Test car',plate:'TEST-123'},docs:{cnicf:'data:image/png;base64,AAAA'}};saveNow();await FLYCARO_SYNC.flush()`);
  await expect(adm,`(load(),DB.users['${did}']?.driver?.status==='pending'&&!!DB.users['${pid}'])`,'accounts reach admin');
  check(await api(app,`const j=await (await fetch('/api/sync?v=2&scope=app')).json();return !j.o.flycaro_pax_v1.users['${did}']&&!j.o.flycaro_admin_v1.patches`),'passenger cannot see driver file or private admin patches');
  check(await api(adm,`load();return DB.users['${did}'].driver.docs.cnicf==='data:image/png;base64,AAAA'`),'admin sees driver documents');
  await api(driver,`D().status='approved';saveNow();await FLYCARO_SYNC.flush()`);
  await expect(driver,"D()?.status==='pending'",'server corrects self approval');
  await api(adm,`patch('${did}',[{t:'set',path:'driver.status',v:'approved'},{t:'set',path:'driver.bal',v:1000}],'test: approve','drv')`);
  await expect(driver,"D()?.status==='approved'&&D().bal===1000",'admin approval reaches driver');
  await api(driver,`LIVE.st='ok';LIVE.p={...PL.gulshan,ts:Date.now(),acc:12};U().liveLoc=LIVE.p;A.dOnline();saveNow();await FLYCARO_SYNC.flush()`);
  await expect(driver,'D().online','driver goes online with test location');
  await api(app,`S.draft={kind:'normal',vehicle:'go',from:{...PL.gulshan},to:{...PL.clifton},pay:'cash',when:'now',stops:[],luggage:{s:0,m:0,l:0}};A.bookGo()`);
  await expect(driver,'dReqs().length===1','passenger booking reaches online driver');
  await api(driver,`const r=dReqs()[0];A.dOffer({id:r.id,p:r.fare});await FLYCARO_SYNC.flush()`);
  await expect(app,'activeTrip()?.offers?.length===1||!!activeTrip()?.realDrv','offer reaches passenger');
  await api(app,`const tr=activeTrip();if(!tr.realDrv)acceptBid(tr,tr.offers[0],false);await FLYCARO_SYNC.flush()`);
  await expect(driver,"D()?.active?.phase==='to_pickup'",'matched driver receives pickup');
  const pin=await app.eval('activeTrip().pin');
  check(await driver.eval('!mk().reqs[D().active.id].pin'),'driver view excludes trip PIN');
  await api(driver,'A.dArrive();await FLYCARO_SYNC.flush()');
  await expect(app,"activeTrip()?.status==='arrived'",'arrival reaches passenger');
  check(await api(driver,`const r=await fetch('/api/ride/start',{method:'POST',headers:{'x-flycaro':'1','content-type':'application/json'},body:JSON.stringify({id:D().active.id,code:'0000'})});return r.status===403`),'wrong trip PIN rejected');
  await api(driver,`$$('#dpin input').forEach((x,i)=>x.value='${pin}'[i]);await A.dStart()`);
  await expect(app,"activeTrip()?.status==='ongoing'",'server validates ride PIN');
  await api(app,'S.shareId=activeTrip().id;await A.shareLive()');
  const token=await app.eval('activeTrip().shareToken');
  const tracking=()=>api(adm,`const r=await fetch('/api/track',{method:'POST',headers:{'content-type':'application/json','x-flycaro':'1'},body:JSON.stringify({token:'${token}'})});return (await r.json()).hit`);
  const shared=await tracking();
  check(shared?.tr?.status==='ongoing'&&!shared.tr.pin&&!shared.u.phone,'shared link has trip progress without PIN or phone');
  await api(driver,'dFinish();await FLYCARO_SYNC.flush()');
  await expect(app,"U()?.trips[0]?.status==='completed'",'cash trip completed');
  await expect(adm,`(load(),DB.users['${pid}']?.trips[0]?.status==='completed')`,'completion reaches admin');
  check(!await tracking(),'link expires on completion');
  await api(app,`LIVE.st='denied';S.sos={contacts:[]};sosActivate();await FLYCARO_SYNC.flush();sosProgress()`);
  await expect(app,'S.sos.sent===true','SOS received by server');
  await expect(adm,"(load(),Object.values(M().sos||{}).some(s=>s.status==='active'&&s.lat===null))",'SOS reaches admin without invented GPS');
  check(!driver.ownErrors().length,'driver has no JavaScript errors '+driver.ownErrors().slice(0,2));
  check(await api(driver,`const ks=await caches.keys();for(const k of ks)for(const r of await (await caches.open(k)).keys())if(/api\\/|admin.html/.test(r.url))return false;return true`),'no private API or admin responses cached');
  await app.send('Page.reload');await sleep(800);
  await expect(app,"U()?.id==='"+pid+"'&&U()?.trips[0]?.status==='completed'",'session and completed trip restored on reload');
  await api(driver,'await phoneRequest("logout",{})');
  check(await api(driver,`const j=await (await fetch('/api/sync?v=2&scope=app')).json();return !Object.keys(j.o.flycaro_pax_v1.users).length`),'signed-out view is empty');
  await driver.send('Page.close');

  console.log('Sign-out');
  await api(adm,`ACT.logout()`);
  check(await adm.waitFor(`!me()&&!(ADM.admins||[]).length`,10000),'signing out removes admin data from the browser');
  const after=await api(adm,`const j=await (await fetch('/api/sync?v=2')).json();return j.admin===false&&j.o.flycaro_admin_v1.admins===undefined`);
  check(after,'server no longer treats this browser as an admin');
  await stopServer();
  await app.goto(BASE+'/app.html');
  check(await app.waitFor("document.body.innerText.includes('FlyCaro')&&document.body.innerText.includes('offline')&&typeof document.querySelector('#retry')?.onclick==='function'"),'offline navigation shows reconnect page');
};
