// Exercise the upload at a GitHub Pages project URL without sending data to GitHub.
const fs=require('node:fs'),path=require('node:path');
module.exports=async({newPage,check,ROOT,sleep})=>{
  const origin='https://flycaro-tests.github.io',url=origin+'/Flycaro/';
  const tabs=[],apiCalls=[],failures=[];
  async function open(file){
    const tab=await newPage();tabs.push(tab);
    tab.ws.addEventListener('message',e=>{
      const {method,params}=JSON.parse(e.data);
      if(method!=='Fetch.requestPaused')return;
      const {requestId,request}=params,p=new URL(request.url).pathname;
      if(p.startsWith('/api/'))apiCalls.push(p);
      const rel=p.slice('/Flycaro/'.length);
      const ext=path.extname(rel);
      const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'}[ext];
      const ok=p.startsWith('/Flycaro/')&&type&&/^[a-zA-Z0-9./-]+$/.test(rel)&&!rel.includes('..')&&fs.existsSync(path.join(ROOT,rel));
      tab.send('Fetch.fulfillRequest',{requestId,responseCode:ok?200:404,responseHeaders:[{name:'Content-Type',value:type||'text/plain'}],body:ok?fs.readFileSync(path.join(ROOT,rel)).toString('base64'):''}).catch(()=>{});
    });
    await tab.send('Fetch.enable',{patterns:[{urlPattern:origin+'/*'}]});
    // Service worker installation is tested separately on the real loopback server.
    await tab.send('Page.addScriptToEvaluateOnNewDocument',{source:'delete Navigator.prototype.serviceWorker'});
    await tab.goto(url+file);
    return tab;
  }
  async function expect(page,expr,label){
    if(!await page.waitFor(expr,12000)){
      console.log('Practice failure',label,await page.eval('document.body.innerText.slice(0,350)'),page.ownErrors().slice(0,2),page.logs.slice(-4));
      throw Error(label);
    }
    check(true,label);
  }
  try{
    console.log('GitHub Pages');
    const click=async(page,action)=>{
      await page.send('Page.bringToFront');
      const q='document.querySelector("[data-a='+action+']")';
      await expect(page,q+'?.getClientRects().length','Visible '+action+' control');
      await page.eval(q+'.click()');
    };
    const home=await open('app.html');
    await expect(home,'document.querySelectorAll("nav a").length===3&&location.pathname.endsWith("index.html")','Pages app URL opens role selector');
    const driver=await open('app.html?role=driver'),app=await open('app.html?role=passenger'),adm=await open('admin.html');
    for(const tab of [driver,app,adm])await expect(tab,"FLYCARO_SYNC.st==='on'&&!document.querySelector('.fc-splash')",'Practice opens without reconnecting');
    await expect(adm,"me()?.id==='practice-admin'",'Practice admin has a separate test identity');
    await driver.eval("document.querySelector('.fc-practice button').click()");
    await expect(driver,'D()?.online','Practice driver online');
    await app.eval("document.querySelector('.fc-practice button').click()");
    await expect(driver,'dReqs().length===1','Request reaches driver tab');
    await click(driver,'dOffer');
    await expect(app,'activeTrip()?.offers?.length===1||activeTrip()?.realDrv','Offer reaches passenger tab');
    if(!await app.eval('!!activeTrip()?.realDrv'))await click(app,'bidAcc');
    await expect(driver,"D()?.active?.phase==='to_pickup'",'Practice offer accepted');
    const pin=await app.eval('activeTrip().pin');
    await click(driver,'dArrive');
    await expect(app,"activeTrip()?.status==='arrived'",'Practice driver arrived');
    await driver.eval("$$('#dpin input').forEach((x,i)=>x.value="+JSON.stringify(String(pin))+"[i])");
    await click(driver,'dStart');
    await expect(app,"activeTrip()?.status==='ongoing'",'Practice PIN accepted');
    await click(driver,'dComplete');
    if(await driver.eval('!!S.dlg'))await click(driver,'dlgOk');
    await expect(app,"U().trips[0]?.status==='completed'",'Practice ride completed');
    await expect(adm,"(load(),DB.users.passenger.trips[0]?.status==='completed')",'Practice ride reaches admin');
    await app.send('Page.reload');await sleep(900);
    await expect(app,"U()?.trips[0]?.status==='completed'",'Practice persists on reload');
    await expect(driver,"D().bal===1000-D().history[0].comm",'Commission charged once');
    await app.send('Page.bringToFront');
    await expect(app,"!document.querySelector('.fc-splash')",'Practice opens after reload');
    await app.eval("document.querySelector('.fc-practice button').click()");
    await expect(driver,'dReqs().length===1','Second booking reaches driver');
    await app.eval("cancelTrip(activeTrip(),'test cancellation');saveNow()");
    await expect(driver,'dReqs().length===0','Cancelled request removed from driver');
    await expect(adm,"(load(),DB.users.passenger.trips[0]?.status==='cancelled')",'Cancellation reaches admin');
    await home.eval("window.confirm=()=>true;document.getElementById('reset').click()");
    await expect(home,"document.getElementById('status').textContent.includes('cleared')",'Browser test reset');
    await expect(app,"location.pathname.endsWith('index.html')",'Other tabs leave cleared practice accounts');
    for(const t of tabs)failures.push(...t.ownErrors());
    check(!failures.length,'Practice browser errors '+JSON.stringify(failures.slice(0,2)));
    check(!apiCalls.length,'Pages never calls live endpoints '+JSON.stringify(apiCalls));
  }finally{for(const t of tabs)await t.send('Page.close').catch(()=>{})}
};
