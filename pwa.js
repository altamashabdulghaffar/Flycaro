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
