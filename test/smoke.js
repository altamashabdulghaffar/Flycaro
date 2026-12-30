// End-to-end smoke test: starts the server on a temporary data folder, opens the app and the admin panel in
// headless Chrome/Edge (Chrome DevTools Protocol, no npm packages) and fails on any JavaScript error.
// Usage: node test/smoke.js            (uses this folder)
//        SMOKE_ROOT=<dir> node test/smoke.js
const {spawn}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path'),http=require('http');
const ROOT=process.env.SMOKE_ROOT||path.join(__dirname,'..');
const maps=process.env.CHECK_MAPS==='1';
const PORT=maps?5510:5600+Math.floor(Math.random()*300),DBG=9300+Math.floor(Math.random()*300);
const BASE='http://127.0.0.1:'+PORT,ADMIN_EMAIL='smoke@test.local',ADMIN_PW='Smoke-Test-Pass-1';
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'flycaro-smoke-'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const BROWSERS=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/google-chrome','/usr/bin/chromium-browser','/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
const getJSON=u=>new Promise((ok,no)=>http.get(u,r=>{let b='';r.on('data',c=>b+=c);r.on('end',()=>{try{ok(JSON.parse(b))}catch(e){no(e)}})}).on('error',no));
let fails=0;const check=(ok,msg)=>{console.log((ok?'  ok   ':'  FAIL ')+msg);if(!ok)fails++};

async function waitHttp(u,ms=15000){const t=Date.now();while(Date.now()-t<ms){try{await getJSON(u);return}catch(e){await sleep(200)}}throw Error('timeout '+u)}

class Page{
  constructor(ws){this.ws=ws;this.id=0;this.cb={};this.errors=[];this.logs=[];
    ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&this.cb[m.id]){this.cb[m.id](m);delete this.cb[m.id];return}
      if(m.method==='Runtime.exceptionThrown'){const d=m.params.exceptionDetails;this.errors.push((d.exception&&d.exception.description||d.text)+' @'+(d.url||'')+':'+d.lineNumber)}
      if(m.method==='Network.responseReceived'&&m.params.response.status>=400)this.logs.push(m.params.response.status+' '+new URL(m.params.response.url).pathname);
      if(m.method==='Network.loadingFailed')this.logs.push(m.params.errorText);
      if(m.method==='Log.entryAdded'&&/Content Security Policy|Refused to/.test(m.params.entry.text))this.errors.push('CSP: '+m.params.entry.text.slice(0,200)+' @'+(m.params.entry.url||''));
      if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')this.logs.push(m.params.args.map(a=>a.value||a.description).join(' '))}}
  send(method,params={}){return new Promise((ok,no)=>{const id=++this.id;this.cb[id]=m=>m.error?no(Error(method+': '+m.error.message)):ok(m.result);this.ws.send(JSON.stringify({id,method,params}))})}
  async eval(expr){const r=await this.send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error('eval: '+(r.exceptionDetails.exception&&r.exceptionDetails.exception.description||r.exceptionDetails.text));return r.result.value}
  async waitFor(expr,ms=10000){const t=Date.now();while(Date.now()-t<ms){try{if(await this.eval(expr))return true}catch(e){}await sleep(150)}return false}
  async goto(url){await this.send('Page.navigate',{url});await this.waitFor('document.readyState==="complete"',20000);await sleep(800)}
  /* own-origin errors only: Google Maps / fonts complain about the test origin, which is expected */
  ownErrors(){return this.errors.filter(e=>e.startsWith('CSP:')||!/googleapis|gstatic|google\.com/.test(e))}
}
async function newPage(){const t=await new Promise((ok,no)=>{const r=http.request(`http://127.0.0.1:${DBG}/json/new?about:blank`,{method:'PUT'},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>ok(JSON.parse(b)))});r.on('error',no);r.end()});
  const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=no});
  const p=new Page(ws);
  await p.send('Page.enable');
  await p.send('Page.addScriptToEvaluateOnNewDocument',{source:`
    window.introCheck={};
    new MutationObserver((entries,observer)=>{
      const el=document.querySelector('.fc-splash');
      if(el){
        introCheck.start??=performance.now();
        if(el.classList.contains('fc-complete'))introCheck.complete??=performance.now();
        if(el.classList.contains('fc-exit'))introCheck.exit??=performance.now();
      }else if(introCheck.start!=null){
        introCheck.end=performance.now();observer.disconnect();
      }
    }).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
  `});
  await p.send('Runtime.enable');await p.send('Log.enable');await p.send('Network.enable');await p.send('Network.setBlockedURLs',{urls:['https://fonts.googleapis.com/*']});return p}

(async()=>{
  const env={...process.env,PORT:String(PORT),HOST:'127.0.0.1',DATA_DIR:tmp,ADMIN_EMAIL,ADMIN_PASSWORD:ADMIN_PW};
  delete env.UPSTASH_REDIS_REST_URL;delete env.UPSTASH_REDIS_REST_TOKEN;
  Object.assign(env,{HOST:'127.0.0.1',LOCAL_TEST_OTP:'1',NODE_ENV:'test',RENDER:'',TWILIO_ACCOUNT_SID:'',TWILIO_AUTH_TOKEN:'',TWILIO_VERIFY_SERVICE_SID:'',GOOGLE_MAPS_BROWSER_KEY:maps?process.env.GOOGLE_MAPS_BROWSER_KEY||'':''});
  const srv=spawn(process.execPath,[path.join(ROOT,'serve.js')],{env,cwd:tmp,stdio:['ignore','pipe','pipe']});
  let srvOut='';srv.stdout.on('data',d=>srvOut+=d);srv.stderr.on('data',d=>srvOut+=d);
  const exe=BROWSERS.find(b=>fs.existsSync(b));if(!exe)throw Error('No Chrome/Edge found (set CHROME=path)');
  const br=spawn(exe,['--headless=new','--remote-debugging-port='+DBG,'--user-data-dir='+path.join(tmp,'prof'),'--no-first-run','--no-default-browser-check','--disable-gpu',...(process.platform==='linux'&&process.getuid?.()===0?['--no-sandbox']:[]),'about:blank'],{stdio:'ignore'});
  const done=code=>{try{br.kill()}catch(e){}try{srv.kill()}catch(e){}setTimeout(()=>{try{fs.rmSync(tmp,{recursive:true,force:true})}catch(e){}process.exit(code)},500)};
  setTimeout(()=>{console.error('Smoke test timed out');done(1)},240000).unref();
  try{
    await waitHttp(BASE+'/healthz');await waitHttp(`http://127.0.0.1:${DBG}/json/version`);
    const extra=fs.existsSync(path.join(__dirname,'smoke-flows.js'))?require('./smoke-flows.js'):null;

    console.log('App');
    const app=await newPage();await app.goto((maps?BASE.replace('127.0.0.1','localhost'):BASE)+'/app.html');
    check(await app.waitFor('document.querySelector("#app")&&document.body.innerText.length>50'),'app renders');
    check(await app.waitFor('window.FLYCARO_SYNC&&FLYCARO_SYNC.st==="on"'),'app live sync connected');

    check(await app.eval("document.title==='FlyCaro'&&T.app_name.every(n=>n==='FlyCaro')&&document.body.innerText.includes('FlyCaro')"),'FlyCaro passenger branding in English and Urdu');
    check(await app.eval("inviteUrl('n1')===location.origin+'/app.html?community=n1'"),'community invite uses the local app origin');
    check(await app.waitFor("introCheck.end && !document.querySelector('#stage').inert"),'app opens after splash');
    check(await app.eval("matchMedia('(prefers-reduced-motion: reduce)').matches || (introCheck.complete-introCheck.start>=1250 && introCheck.exit-introCheck.complete>=250 && introCheck.end-introCheck.exit>=290)"),'intro completes before fade');
    if(!maps){
      check(await app.eval("(async()=>{const urls=[...Object.values(VASSET),...(await (await fetch('manifest.webmanifest')).json()).icons.map(i=>i.src)];return (await Promise.all(urls.map(async url=>{const img=new Image();img.src=url;await img.decode();return img.naturalWidth>0}))).every(Boolean)})()"),'FlyCaro icons and fleet images decode');
      await app.send('Emulation.setDeviceMetricsOverride',{width:360,height:680,deviceScaleFactor:1,mobile:true});
      for(const role of ['passenger','driver']){
        await app.eval("document.querySelector('[data-r="+role+"]').click()");
        check(await app.waitFor("document.querySelector('.fc-city."+role+" img')?.naturalWidth>0"),role+' car loads');
        for(const lang of ['ur','en']){
          await app.eval("document.querySelector('[data-l="+lang+"]').click()");
          check(await app.eval("document.documentElement.lang==='"+lang+"'&&document.querySelector('.fc-city p').getBoundingClientRect().bottom<=document.querySelector('.fc-view').getBoundingClientRect().top+0.5&&document.querySelector('.fc-city').scrollWidth<=360"),role+' '+lang+' description clears skyline');
        }
        await app.eval("document.querySelector('[data-a=back]').click()");
      }
      await app.send('Emulation.clearDeviceMetricsOverride');
    }
    if(maps){
      await app.waitFor("GM.st!=='load'",18000);await sleep(2000);
      console.log('Map loader',await app.eval("GM.st"),'key configured',await app.eval("!!GMAPS_KEY"));
      if(await app.eval("GM.st==='ok'")){
        const results=await app.eval(`(async()=>{
          const canvas=document.createElement('div');canvas.style.cssText='position:fixed;top:0;left:0;width:640px;height:400px;z-index:200';document.body.append(canvas);const map=new google.maps.Map(canvas,{zoom:12,center:{lat:24.86,lng:67.04}});
          const tiles=new Promise(resolve=>{map.addListener('tilesloaded',()=>resolve(true));setTimeout(()=>resolve(false),18000)});const search=await geoQuery('Karachi University');const place=search?.length&&await gDetails(search[0]);
          const route=await freeRoute([ptLL(PL.gulshan),ptLL(PL.clifton)]);
          const geocode=await geoAddress(PL.gulshan.lat,PL.gulshan.lng);
          return [GM.st,await tiles,!!place?.lat,!!route?.m,!!geocode?.full,GEO_DENIED>Date.now()?'Places fallback':'Geocoder or nearby search'];
        })()`);
        console.log('Map, tiles, autocomplete + details, road route, address, source',results);
        check(results[0]==='ok'&&results.slice(1,5).every(Boolean),'Google Maps integrations');
      }else check(false,'Google Maps unavailable on this origin');
      console.log('Map sizes and loaded image count',await app.eval("Array.from(document.querySelectorAll('.gm-style')).map(x=>[x.offsetWidth,x.offsetHeight,[...x.querySelectorAll('img')].filter(i=>i.naturalWidth>=128).length])"));
      console.log('Load errors',app.errors.map(m=>m.replace(/https?:[^ ]+/g,'[url]').replace(/AIza[\w-]+/g,'[redacted]').slice(0,225)).slice(0,6));
      console.log('Provider diagnostics',app.logs.map(l=>l.match(/[A-Za-z]+MapError|[A-Za-z]+NotAllowed|REQUEST_DENIED|net::ERR_[A-Z_]+/g)).filter(Boolean));
      done(fails?1:0);return;
    }
    console.log('Admin');
    const adm=await newPage();await adm.goto(BASE.replace('127.0.0.1','localhost')+'/admin.html');
    check(await adm.waitFor("introCheck.end && !document.querySelector('#root').inert"),'admin opens after splash');
    check(await adm.waitFor('document.body.innerText.length>50'),'admin renders');

    check(await adm.eval("document.title==='FlyCaro Admin'&&document.body.innerText.includes('FlyCaro')"),'FlyCaro admin branding');
    if(!maps)await require('./pages-smoke')({newPage,check,ROOT,sleep});
    if(extra)await extra({stopServer:()=>new Promise(resolve=>{srv.once('exit',resolve);srv.kill()}),app,adm,newPage,check,BASE,ADMIN_EMAIL,ADMIN_PW,sleep,srvOut:()=>srvOut});

    for(const [n,p] of [['app',app],['admin',adm]]){const e=p.ownErrors();check(!e.length,n+': no JavaScript errors'+(e.length?'\n      '+e.slice(0,8).join('\n      '):''))}
  }catch(e){console.log('  FAIL '+e.stack);fails++;console.log(srvOut.slice(-2000))}
  console.log(fails?`\n${fails} check(s) failed`:'\nAll smoke checks passed');done(fails?1:0);
})();
