(()=>{
  const retry=document.querySelector('#retry');if(retry){retry.onclick=()=>location.reload();return}
  if(!('serviceWorker' in navigator)||!isSecureContext||location.protocol==='file:')return;
  let prompt;
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;showInstall()});
  function showInstall(){
    const el=document.querySelector('[data-install]');
    if(el)el.hidden=!prompt;
  }
  document.addEventListener('click',async e=>{
    if(!prompt||!e.target.closest('[data-install]'))return;
    const current=prompt;prompt=null;showInstall();
    await current.prompt();
  });
  addEventListener('appinstalled',()=>{prompt=null;showInstall()});
  const screen=document.querySelector('#screen');
  if(screen)new MutationObserver(showInstall).observe(screen,{childList:true});
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>console.warn('Offline page unavailable'));
})();

// Per-device opt-in. GitHub Pages can show local alerts while the exercise is open.
(()=>{
  if(document.querySelector('#retry'))return;
  const admin=location.pathname.endsWith('/admin.html');
  const practice=()=>window.FLYCARO_SYNC?.preview;
  const ur=()=>document.documentElement.lang==='ur';
  const tr=(a,b)=>ur()?b:a;
  const who=()=>admin?(typeof me==='function'&&me()?.id):window.FLYCARO_SYNC?.uid;
  const pref=()=>new URL('.',location.href).pathname+'flycaro-alerts-'+(admin?'admin':'app')+'-'+who();
  const allowed=()=>!!who()&&localStorage.getItem(pref())==='on'&&window.Notification?.permission==='granted';
  const capable=()=>isSecureContext&&'serviceWorker' in navigator&&'Notification' in window&&'showNotification' in ServiceWorkerRegistration.prototype;
  let connected='',busy=false,info='';
  const online=()=>connected===pref()&&allowed();
  const refresh=()=>document.querySelectorAll('fc-alerts').forEach(el=>el.paint?.());
  const ready=()=>Promise.race([navigator.serviceWorker.ready,new Promise((_,fail)=>setTimeout(()=>fail(Error('timeout')),10000))]);
  async function request(action,subscription){
    const r=await fetch('/api/push',{method:'POST',cache:'no-store',headers:{'x-flycaro':'1','Content-Type':'application/json'},
      body:JSON.stringify({admin,action,subscription}),signal:AbortSignal.timeout(12000)});
    if(!r.ok)throw Error('Push unavailable');
    return r.json();
  }
  async function subscribe(key,interactive){
    if(practice()||!('PushManager' in window))return;
    const reg=await ready(),config=await request('config');
    if(!reg.pushManager||key!==pref())return;
    let sub=await reg.pushManager.getSubscription();
    if(!sub&&interactive){
      const raw=atob(config.publicKey.replace(/-/g,'+').replace(/_/g,'/'));
      const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));
      sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes});
    }
    if(!sub||key!==pref())return;
    if(sub.options?.applicationServerKey){
      const current=btoa(String.fromCharCode(...new Uint8Array(sub.options.applicationServerKey))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
      if(current!==config.publicKey)throw Error('Device key changed');
    }
    await request('on',sub.toJSON());
    connected=key;
  }
  async function display(body,kind='test',silent=false){
    const scope=await ready();
    await scope.showNotification(admin?'FlyCaro Admin':'FlyCaro',{
      body,icon:new URL('assets/icon-192.png',scope.scope).href,
      tag:'flycaro-'+(admin?'admin-':'')+kind,silent,data:{admin,kind,role:practice()?who():null}
    });
  }
  async function change(action){
    if(!who()||busy)return;
    busy=true;info='';const key=pref();
    try{
      if(action==='off'){
        if(!practice()&&'PushManager' in window)await request('off');
        connected='';localStorage.removeItem(key);
      }else if(action==='server'){
        await request('test');
        info=tr('Push provider accepted the test. Check your phone.','ٹیسٹ بھیج دیا گیا ہے۔ فون کی اطلاعات دیکھیں۔');
      }else if(action==='test'){
        await display(tr('Test alert from FlyCaro.','فلائی کارو کی ٹیسٹ اطلاع۔'));
        info=tr('Test sent. Check your notification tray.','فون کی اطلاعات دیکھیں۔');
      }else{
        if(!capable())return;
        if(Notification.permission!=='granted'&&(!action||await Notification.requestPermission()!=='granted'))return;
        if(key!==pref())return;
        await ready();
        localStorage.setItem(key,'on');
        await subscribe(key,!!action);
      }
    }catch{
      if(action==='server')connected='';
      info=action==='off'?tr('Could not turn off. Retry online.','انٹرنیٹ سے جڑ کر دوبارہ کوشش کریں۔'):
        tr('Check your connection and device settings, then retry.','انٹرنیٹ اور فون کی سیٹنگز چیک کریں۔');
    }finally{busy=false;refresh()}
  }
  class Alerts extends HTMLElement{
    connectedCallback(){this.paint()}
    paint(){
      this.replaceChildren();
      const supported=capable(),enabled=supported&&allowed(),blocked=supported&&Notification.permission==='denied';
      const caption=document.createElement('strong');caption.textContent=tr('Phone notifications','فون کی اطلاعات');
      const detail=document.createElement('div');detail.setAttribute('role','status');
      detail.textContent=!supported?tr('Use HTTPS. On iPhone, add FlyCaro to your Home Screen and open it there.','آئی فون پر ہوم اسکرین میں شامل کرکے کھولیں۔ HTTPS ضروری ہے۔'):
        blocked?tr('Blocked. Allow notifications in your device or browser settings.','فون کی سیٹنگز میں اطلاعات کی اجازت دیں۔'):
        online()?tr('On for this device while signed in','اس فون پر لاگ اِن کے دوران فعال'):
        enabled?tr('App-open alerts only','صرف ایپ کھلی ہونے پر'):
        practice()?tr('Practice alerts work while this page is running.','صرف اس ٹیسٹ پیج کے چلنے پر۔'):
        tr('Get trip and account updates on this device.','اس فون پر سفر اور اکاؤنٹ کی اطلاعات پائیں۔');
      this.append(caption,detail);
      const row=document.createElement('div');
      const add=(id,text)=>{
        const b=document.createElement('button');b.type='button';b.className='btn xs';b.dataset.alert=id;
        b.disabled=busy;b.textContent=text;b.onclick=()=>change(id);row.append(b);
      };
      if(supported&&!blocked){
        if(!enabled)add('on',tr('Enable','فعال کریں'));
        else{
          if(!practice()&&!online()&&'PushManager' in window)add('on',tr('Retry push','دوبارہ کوشش'));
          add('test',tr('Test','ٹیسٹ'));
          if(online())add('server',tr('Test push','پش ٹیسٹ'));
          add('off',tr('Turn off','بند کریں'));
        }
      }
      this.append(row);
      if(info){const status=document.createElement('small');status.textContent=info;this.append(status)}
    }
  }
  customElements.define('fc-alerts',Alerts);
  function restore(){
    if(online())return;
    connected='';info='';
    if(allowed())change('');
    else refresh();
  }
  addEventListener('flycaro-session',restore);
  addEventListener('online',()=>{if(!online()&&allowed())change('')});
  if(window.FLYCARO_SYNC?.st==='on')setTimeout(restore,200);
  addEventListener('storage',e=>{
    if(e.key!=='flycaro_pax_v1'||!e.oldValue||!e.newValue||!who())return;
    const db=JSON.parse(e.newValue),user=db.users?.[who()];
    const items=FLYCARO_SHARED.rideAlerts(JSON.parse(e.oldValue),db);
    for(const event of items){
      if(admin?event.to!=='@admin':!FLYCARO_SHARED.wantsAlert(event,user,db))continue;
      const body=ur()?event.bodyUr:event.body;
      if(!document.hidden&&!admin&&['request','notice','driver'].includes(event.kind))toast(body,{icon:'bell',nt:1});
      if(document.hidden&&allowed()&&!online())display(body,event.kind,user?.prefs?.sound===false).catch(()=>{});
    }
  });
})();
