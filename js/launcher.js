'use strict';
document.getElementById('reset').onclick=async()=>{
  if(!confirm('Clear FlyCaro practice data in this browser and close the current exercise?'))return;
  const key='flycaro.practice.v1:'+new URL('.',location.href).pathname;
  try{
    await navigator.locks.request(key,()=>localStorage.removeItem(key));
    document.getElementById('status').textContent='Practice data cleared. Open the roles again to start.';
  }catch{document.getElementById('status').textContent='Allow browser storage and try again.'}
};