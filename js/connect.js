if(location.protocol==='file:'){
  addEventListener('DOMContentLoaded',()=>{
    const target='http://localhost:5510/'+(location.pathname.endsWith('admin.html')?'admin.html':'app.html');
    document.body.innerHTML='<main style="font:16px system-ui;background:#120e1c;color:white;position:fixed;inset:0;z-index:999999;display:grid;place-content:center;text-align:center;padding:30px"><h1>FlyCaro</h1><p>Start the server with npm start, then open the local site.</p><a style="color:#dec0ff" href="'+target+'">Open local site</a></main>';
  });
}
addEventListener('error',e=>{
  const img=e.target;
  if(img instanceof HTMLImageElement&&img.dataset.fallback){
    const src=img.dataset.fallback;delete img.dataset.fallback;img.src=src;
  }
},true);

// Keep the application usable if the external font service is slow.
(()=>{
  const font=document.getElementById('fc-font');
  if(font){
    if(font.sheet)font.media='all';
    else font.addEventListener('load',()=>{font.media='all'},{once:true});
  }
  const splash=document.querySelector('.fc-splash');
  if(!splash)return;
  const root=document.querySelector('#stage,#root');
  const retry=splash.querySelector('.fc-reload');
  const bar=splash.querySelector('.fc-fill');
  const status=splash.querySelector('small');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  root.inert=true;
  retry.onclick=()=>location.reload();
  const retryTimer=setTimeout(()=>{retry.hidden=false},8000);

  // Finish the first visible pass even when the server responds immediately.
  // A bounded fallback covers browsers that cancel or pause CSS animations.
  const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const firstPass=bar.getAnimations?.().find(a=>a.animationName==='fc-fill');
  const intro=reduced.matches?Promise.resolve():firstPass
    ?Promise.race([firstPass.finished.catch(()=>{}),delay(1800)])
    :delay(1350);
  window.finishFlyCaroIntro=async()=>{
    await intro;
    clearTimeout(retryTimer);
    retry.hidden=true;
    const ur=document.documentElement.lang==='ur';
    status.textContent=ur?'تیار ہے':'Ready';
    splash.classList.add('fc-complete');
    if(!reduced.matches){
      await delay(280);
      splash.classList.add('fc-exit');
      await delay(320);
    }
    splash.remove();
    root.inert=false;
    if(root.id==='root')root.querySelector('#tf_c,#lem:not(:valid),#lpw')?.focus({preventScroll:true});
  };
})();
