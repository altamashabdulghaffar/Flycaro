// Loopback copy of the Pages exercise. Only public client assets are served.
'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const types={html:'text/html',js:'text/javascript',css:'text/css',webmanifest:'application/manifest+json',webp:'image/webp',png:'image/png',svg:'image/svg+xml'};
const allow=/^(?:(?:index|app|admin|offline)\.html|(?:sw|sync|pwa|maps|js\/(?:launcher|connect|practice)|lib\/(?:access|shared)|vendor\/qrcode.min|js\/(?:admin|app)\/[a-z-]+)\.js|manifest\.webmanifest|assets\/[\w-]+\.(?:webp|svg|png)|css\/[a-z-]+\.css)$/;
http.createServer((req,res)=>{
  const p=req.url.split('?')[0];
  if(p==='/'){res.writeHead(302,{location:'/practice/'});return res.end()}
  const file=p.slice('/practice/'.length)||'index.html';
  if(!['GET','HEAD'].includes(req.method)||!p.startsWith('/practice/')||!allow.test(file)){
    res.writeHead(404);return res.end();
  }
  fs.readFile(path.join(__dirname,file),(err,data)=>{
    if(err){res.writeHead(404);return res.end()}
    res.writeHead(200,{'content-type':types[path.extname(file).slice(1)],'cache-control':'no-store',
      'permissions-policy':'geolocation=(),camera=(),microphone=()','x-content-type-options':'nosniff'});
    res.end(data);
  });
}).listen(5511,'127.0.0.1',()=>console.log('FlyCaro practice  http://127.0.0.1:5511/practice/'));
