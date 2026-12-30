if(location.protocol==='file:'){
  addEventListener('DOMContentLoaded',()=>{
    const target='http://localhost:5510/'+(location.pathname.endsWith('admin.html')?'admin.html':'app.html');
    document.body.innerHTML='<main style="font:16px system-ui;background:#120e1c;color:white;position:fixed;inset:0;z-index:999999;display:grid;place-content:center;text-align:center;padding:30px"><h1>Smart Safe Ride</h1><p>Start the server with npm start, then open the local site.</p><a style="color:#dec0ff" href="'+target+'">Open local site</a></main>';
  });
}
addEventListener('error',e=>{
  const img=e.target;
  if(img instanceof HTMLImageElement&&img.dataset.fallback){
    const src=img.dataset.fallback;delete img.dataset.fallback;img.src=src;
  }
},true);
