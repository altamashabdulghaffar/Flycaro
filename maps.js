/* One Maps loader for both pages. The browser key must be restricted to the deployment origin. */
window.GMAPS_KEY='';
window.GM={st:'load'};
GM.ready=new Promise(resolve=>{
  GM.done=ok=>{
    if(GM.st!=='load')return;
    GM.st=ok?'ok':'err';
    resolve(ok);
    if(!ok)document.dispatchEvent(new Event('gm-fail'));
  };
});
GM.wait=(ms=12000)=>Promise.race([GM.ready,new Promise(r=>setTimeout(()=>r(GM.st==='ok'),ms))]);
window.gmBoot=()=>Promise.all(['maps','geocoding'].map(name=>google.maps.importLibrary(name))).then(()=>GM.done(true),()=>GM.done(false));
window.gm_authFailure=()=>{
  if(GM.st==='load')GM.done(false);
  else{GM.st='err';document.dispatchEvent(new Event('gm-fail'))}
};
if(window.FLYCARO_SYNC?.preview)GM.done(false);
else if(location.protocol!=='file:'){
  setTimeout(()=>GM.done(false),15000);
  fetch('/api/config',{cache:'no-store'}).then(r=>r.json()).then(config=>{
    window.GMAPS_KEY=config.mapsKey||'';
    if(!GMAPS_KEY)return GM.done(false);
    const sc=document.createElement('script');sc.async=true;
    sc.src='https://maps.googleapis.com/maps/api/js?'+new URLSearchParams({key:GMAPS_KEY,v:'weekly',loading:'async',region:'PK',language:'en',callback:'gmBoot'});
    sc.onerror=()=>GM.done(false);
    document.head.appendChild(sc);
  }).catch(()=>GM.done(false));
}
