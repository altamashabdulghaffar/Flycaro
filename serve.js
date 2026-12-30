// FlyCaro server: serves the app and admin panel and keeps passenger, driver and admin data in sync
// across devices with live updates over Server-Sent Events. Browser notifications use web-push.
//
// Settings (environment variables):
//   PORT, HOST                         where to listen (default 5510, 127.0.0.1)
//   ADMIN_EMAIL, ADMIN_PASSWORD        the first Super Admin (created once, when no admin exists)
//   DATA_DIR                           folder for store.json (default ./data)
//   UPSTASH_REDIS_REST_URL / _TOKEN    optional: keep the data in Upstash Redis so it survives restarts
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto'),zlib=require('zlib');
const {createStore,PAX,ADM,KEYS}=require('./lib/store');
const {createAuth}=require('./lib/auth');
const SH=require('./lib/shared');

const {createPhone}=require('./lib/phone');
const {appView,appWrite,checkedBody,startRide,sharedTrip}=require('./lib/access');
const ROOT=__dirname,PORT=+process.env.PORT||5510,HOST=process.env.HOST||'127.0.0.1';
const UP=process.env.UPSTASH_REDIS_REST_URL&&process.env.UPSTASH_REDIS_REST_TOKEN?{url:process.env.UPSTASH_REDIS_REST_URL,token:process.env.UPSTASH_REDIS_REST_TOKEN}:null;

/* ---------- live updates: each device gets only the changes, filtered by what it may see ---------- */
const clients=new Set();
// Only send revision notices over SSE. Every read goes through the current session.
function broadcast(k){
  const r=store.S().kr[k];
  for(const c of clients){
    if(c.kr[k]===r)continue;
    c.kr[k]=r;
    c.res.write('data: '+JSON.stringify({k,r})+'\n\n');
  }
}
const store=createStore({dir:process.env.DATA_DIR||path.join(ROOT,'data'),upstash:UP,onChange:(k,previous,next)=>setImmediate(()=>{
  broadcast(k);
  if(k===PAX&&previous&&next){
    try{push.dispatch(previous,next).catch(()=>console.warn('Push delivery unavailable'))}
    catch{console.warn('Could not prepare notifications')}
  }
})});
const push=require('./lib/push').createPush(store);
const auth=createAuth(store),phone=createPhone(store);
setInterval(()=>{for(const c of clients)c.res.write(': ping\n\n')},25000).unref();

/* ---------- static files: compressed once, cached by content ---------- */
const TYPES={'.webmanifest':'application/manifest+json','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml'};
const PAGES=new Set(['/app.html','/admin.html']);
const STATIC=p=>PAGES.has(p)||['/js/connect.js','/offline.html','/manifest.webmanifest','/sw.js','/pwa.js','/maps.js','/sync.js'].includes(p)||p==='/lib/shared.js'||/^\/(js\/(app|admin)\/[a-z0-9-]+\.js|css\/[a-z0-9-]+\.css|vendor\/[a-z0-9.-]+\.js|assets\/[A-Za-z0-9_-]+\.(png|jpe?g|webp|svg))$/i.test(p);
const cache=new Map();
function file(p){const fp=path.join(ROOT,p);let st;try{st=fs.statSync(fp)}catch(e){return null}
  const c=cache.get(p);if(c&&c.mtime===st.mtimeMs&&c.size===st.size)return c;
  let buf=fs.readFileSync(fp);const type=TYPES[path.extname(p).toLowerCase()]||'application/octet-stream';
  /* pages refer to their scripts and styles with a content version, so phones never mix old and new files */
  if(p.endsWith('.html'))buf=Buffer.from(buf.toString('utf8').replace(/(src|href)="((?:js|css|lib|vendor)\/[^"?]+|(?:sync|pwa|maps)\.js)(?:\?[^"]*)?"/g,(m,a,f)=>{const x=file('/'+f);return `${a}="${f}${x?'?v='+x.etag.slice(1,11):''}"`}));
  const etag='"'+crypto.createHash('sha1').update(buf).digest('hex').slice(0,20)+'"';
  const text=/^(text|application\/json|image\/svg)/.test(type);
  const e={mtime:st.mtimeMs,size:st.size,buf,type,etag,gz:text?zlib.gzipSync(buf,{level:9}):null,br:text?zlib.brotliCompressSync(buf,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:5}}):null};
  cache.set(p,e);return e}

/* ---------- security headers ---------- */
const CSP=["default-src 'self'","script-src 'self' 'wasm-unsafe-eval' https://maps.googleapis.com https://maps.gstatic.com https://accounts.google.com https://cdn.jsdelivr.net blob:","worker-src 'self' blob:",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com","font-src 'self' https://fonts.gstatic.com data:","img-src 'self' data: blob: https:","media-src 'self' data: blob:",
  "connect-src 'self' https://*.googleapis.com https://maps.gstatic.com https://accounts.google.com https://cdn.jsdelivr.net https://tessdata.projectnaptha.com data: blob:","frame-src https://accounts.google.com https://www.openstreetmap.org https://www.google.com","object-src 'none'","base-uri 'self'","form-action 'self'","frame-ancestors 'none'","script-src-attr 'none'"].join('; ');
function baseHeaders(res,extra){res.setHeader('x-content-type-options','nosniff');res.setHeader('referrer-policy','strict-origin-when-cross-origin');res.setHeader('x-frame-options','DENY');
  res.setHeader('permissions-policy','camera=(self), microphone=(self), geolocation=(self), payment=()');res.setHeader('cross-origin-opener-policy','same-origin-allow-popups');if(extra)for(const k in extra)res.setHeader(k,extra[k])}

/* ---------- limits ---------- */
const buckets=new Map();
function ip(req){return (process.env.TRUST_PROXY==='1'&&String(req.headers['x-forwarded-for']||'').split(',').at(-1).trim())||req.socket.remoteAddress||'?'}
function allow(req,kind,rate,burst){const k=kind+'|'+ip(req),now=Date.now();let b=buckets.get(k);if(!b){b={t:burst,at:now};buckets.set(k,b)}
  b.t=Math.min(burst,b.t+(now-b.at)/1000*rate);b.at=now;if(b.t<1)return false;b.t--;return true}
setInterval(()=>{const old=Date.now()-6e5;for(const [k,b] of buckets)if(b.at<old)buckets.delete(k)},6e5).unref();
/* too large: answer 413 and discard the rest (no connection reset, so the page sees a clear answer) */
function readBody(req,max){return new Promise((ok,no)=>{const big=()=>{no(Object.assign(Error('too large'),{code:413}));req.removeAllListeners('data');req.resume()};
  if(+req.headers['content-length']>max)return big();let n=0;const parts=[];req.on('data',c=>{n+=c.length;if(n>max)big();else parts.push(c)});req.on('end',()=>ok(Buffer.concat(parts).toString('utf8')));req.on('error',no)})}
function send(req,res,code,body,type='application/json',extra){const buf=Buffer.isBuffer(body)?body:Buffer.from(typeof body==='string'?body:JSON.stringify(body));
  const ae=String(req.headers['accept-encoding']||'');const h={'content-type':type,'cache-control':'no-store',...extra};let out=buf;
  if(buf.length>1024&&/\bbr\b/.test(ae)){out=zlib.brotliCompressSync(buf,{params:{[zlib.constants.BROTLI_PARAM_QUALITY]:5}});h['content-encoding']='br'}
  else if(buf.length>1024&&/\bgzip\b/.test(ae)){out=zlib.gzipSync(buf,{level:6});h['content-encoding']='gzip'}
  if(h['content-encoding'])h.vary='accept-encoding';res.writeHead(code,h);res.end(out)}
const json=(req,res,code,o)=>send(req,res,code,o);


/* sync payload: the document as this browser may see it, with its change counter */
function syncState(ss,user,only){
  const S=store.S(),o={rev:S.rev,kr:{},o:{},admin:!!ss,uid:user?.id||null};
  for(const k of KEYS){
    if(only&&only!==k)continue;
    o.kr[k]=S.kr[k];
    o.o[k]=ss?store.view(k,true):appView(store,k,user);
  }
  return o;
}

async function handle(req,res){
  const url=new URL(req.url,'http://x');let p;try{p=decodeURIComponent(url.pathname)}catch(e){res.writeHead(400);return res.end()}
  baseHeaders(res);
  if(p==='/healthz')return json(req,res,200,{ok:true});
  const api=p.startsWith('/api/');
  if(api&&req.method==='POST'){
    /* requests that change data must come from this site's own pages (blocks cross-site form posts) */
    if(req.headers['x-flycaro']!=='1')return json(req,res,403,{error:'forbidden'});
    if(!allow(req,'w',30,120))return json(req,res,429,{error:'Too many requests. Please wait a moment.'})}
  if(p==='/api/config'&&req.method==='GET')return json(req,res,200,{mapsKey:process.env.GOOGLE_MAPS_BROWSER_KEY||'',phone:phone.live?'sms':phone.local?'local':'off'});
  if(p==='/api/push'&&req.method==='POST'){
    if(!allow(req,'push',0.4,20))return json(req,res,429,{error:'retry'});
    let b;try{b=checkedBody(await readBody(req,4096));if(!SH.isObj(b))throw Error()}catch{return json(req,res,400,{error:'invalid'})}
    const admin=b.admin===true;
    const device=admin?auth.session(req)?.s:phone.device(req);
    if(!device)return json(req,res,401,{error:'signin'});
    if(b.action==='test'&&!allow(req,'push-test',1/30,3))return json(req,res,429,{error:'retry'});
    const result=b.action==='test'?await push.test(device,admin):push.register(device,b,admin);
    return json(req,res,result.status,result);
  }
  if(p==='/api/track'&&req.method==='POST'){
    let b;try{b=checkedBody(await readBody(req,512))}catch{return json(req,res,400,{error:'invalid request'})}
    const hit=sharedTrip(store,b?.token);
    return json(req,res,200,{hit});
  }
  const pm=/^\/api\/phone\/(send|verify|logout)$/.exec(p);
  if(pm&&req.method==='POST'){
    if(!allow(req,'phone-'+pm[1],pm[1]==='send'?1/60:0.3,pm[1]==='send'?6:12))return json(req,res,429,{error:'Too many requests. Try later.'});
    let b;
    try{b=checkedBody(await readBody(req,10000));if(!SH.isObj(b))throw Error()}catch{return json(req,res,400,{error:'Check the form.'})}
    try{const r=await phone.handle(pm[1],b,req,res);return json(req,res,r.status||200,r)}
    catch{return json(req,res,502,{error:'Could not reach SMS service. Try again later.'})}
  }
  if(p==='/api/ride/start'&&req.method==='POST'){
    if(!allow(req,'pin',0.05,6))return json(req,res,429,{error:'Wait before trying again.'});
    let b;try{b=checkedBody(await readBody(req,2000))}catch{return json(req,res,400,{error:'bad request'})}
    const ok=b&&startRide(store,phone.session(req),b);
    return json(req,res,ok?200:403,{ok:!!ok});
  }
  /* admin sign-in and account security */
  const am=/^\/api\/admin\/([a-z0-9]+)$/.exec(p);
  if(am&&req.method==='POST'){const name=am[1];
    if(['login','2fa','forgot','pwreq'].includes(name)&&!allow(req,'auth',0.2,10))return json(req,res,429,{error:'Too many tries. Please wait a few minutes.'});
    let b;try{b=JSON.parse(await readBody(req,20000)||'{}')}catch(e){return json(req,res,400,{error:'bad request'})}
    if(Object.hasOwn(auth.H,name))return json(req,res,200,auth.H[name](b,req,res));
    if(Object.hasOwn(auth.A,name)){const ss=auth.session(req);if(!ss)return json(req,res,401,{error:'signin'});return json(req,res,200,auth.A[name](b,ss,req,res))}
    return json(req,res,404,{error:'not found'})}

  if(p==='/api/sync'){
    const app=url.searchParams.get('scope')==='app',ss=app?null:auth.session(req),user=app?phone.session(req):null;
    const only=url.searchParams.get('k');
    if(req.method==='GET'){
      if(url.searchParams.get('v')==='2')return json(req,res,200,syncState(ss,user,KEYS.includes(only)?only:null));
      const st=syncState(null,null),v={};for(const k of KEYS)v[k]=JSON.stringify(st.o[k]);return json(req,res,200,{rev:st.rev,v});
    }
    if(req.method==='POST'){
      let b;
      try{b=checkedBody(await readBody(req,ss?40e6:6e6));if(!SH.isObj(b))throw Error()}
      catch(e){return json(req,res,e.code===413?413:400,{error:'invalid body'})}
      const k=b.k;
      if(!KEYS.includes(k)||!Array.isArray(b.p))return json(req,res,400,{error:'invalid change'});
      if(!ss&&(k===ADM||!user||user.id!==b.uid))return json(req,res,403,{error:'signin'});
      try{
        if(ss){
          if(ss.admin.role!=='super'&&(k===PAX||b.p.some(([,path])=>path[0]==='patches')))return json(req,res,403,{error:'Super Admin required'});
          const incoming=SH.applyDiff(SH.clone(store.S().v[k]||{}),b.p);
          if(!SH.isObj(incoming))throw Error();
          store.write(k,incoming,{admin:true,who:ss.admin});
        }else appWrite(store,user,b.p);
      }catch(e){return json(req,res,400,{error:'Change rejected. Refresh and try again.'})}
      return json(req,res,200,syncState(ss,app?phone.session(req):null,k));
    }
  }
  if(p==='/api/events'&&req.method==='GET'){
    const mine=[...clients].filter(c=>c.ip===ip(req)).length;
    if(mine>=20||clients.size>=2000){res.writeHead(429);return res.end()}
    res.writeHead(200,{'content-type':'text/event-stream','cache-control':'no-store','connection':'keep-alive','x-accel-buffering':'no'});
    res.write('retry: 3000\n\n');
    const c={res,ip:ip(req),kr:{...store.S().kr}};
    for(const k of KEYS)if(String(c.kr[k])!==url.searchParams.get(k))res.write('data: '+JSON.stringify({k,r:c.kr[k]})+'\n\n');
    clients.add(c);res.on('close',()=>clients.delete(c));return;
  }
  if(api)return json(req,res,404,{error:'not found'});

  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);return res.end()}
  if(p==='/'||p==='/index.html')p='/app.html';
  if(!STATIC(p)){res.writeHead(404,{'content-type':'text/plain'});return res.end('Not found')}
  const f=file(p);if(!f){res.writeHead(404,{'content-type':'text/plain'});return res.end('Not found')}
  const versioned=url.searchParams.get('v')===f.etag.slice(1,11)&&!PAGES.has(p),isAsset=p.startsWith('/assets/');
  const h={'content-type':f.type,etag:f.etag,'cache-control':versioned?'public, max-age=31536000, immutable':isAsset?'public, max-age=604800':'no-cache',vary:'accept-encoding'};
  if(p.endsWith('.html'))h['content-security-policy']=CSP;
  if(req.headers['if-none-match']===f.etag){res.writeHead(304,h);return res.end()}
  const ae=String(req.headers['accept-encoding']||'');let body=f.buf;
  if(f.br&&/\bbr\b/.test(ae)){body=f.br;h['content-encoding']='br'}else if(f.gz&&/\bgzip\b/.test(ae)){body=f.gz;h['content-encoding']='gzip'}
  h['content-length']=body.length;res.writeHead(200,h);res.end(req.method==='HEAD'?undefined:body)}

async function start(){
  if(process.env.RENDER&&process.env.NODE_ENV==='production'){
    if(!UP)throw Error('Configure a dedicated Upstash database for the Render service.');
    if(!phone.live)throw Error('Configure Twilio Verify for hosted phone sign-in.');
    if(!process.env.GOOGLE_MAPS_BROWSER_KEY)throw Error('Set the Google Maps browser key.');
    if(!process.env.ADMIN_EMAIL||String(process.env.ADMIN_PASSWORD||'').length<12)throw Error('Configure the initial admin and a password of at least 12 characters.');
  }
  if(!UP&&(process.env.UPSTASH_REDIS_REST_URL||process.env.UPSTASH_REDIS_REST_TOKEN))throw Error('Set both Upstash credentials.');
  if(UP&&await store.remoteLoad())console.log('Loaded saved data from Upstash.');
  auth.setup({email:process.env.ADMIN_EMAIL,password:process.env.ADMIN_PASSWORD,name:process.env.ADMIN_NAME});
  const server=http.createServer((req,res)=>handle(req,res).catch(e=>{console.error(e);try{if(!res.headersSent)json(req,res,500,{error:'server error'});else res.end()}catch(_){}}));
  server.headersTimeout=20000;server.requestTimeout=120000;
  server.listen(PORT,HOST,()=>{
    const lan=Object.values(os.networkInterfaces()).flat().filter(i=>i&&i.family==='IPv4'&&!i.internal).map(i=>i.address);
    console.log('FlyCaro is running:\n  App:   http://localhost:'+PORT+'/app.html\n  Admin: http://localhost:'+PORT+'/admin.html'+
      (HOST==='0.0.0.0'&&lan.length?'\n  Same Wi-Fi: '+lan.map(a=>'http://'+a+':'+PORT+'/app.html').join('  ')+'\n  (phones need HTTPS for GPS — use the hosted https link)':'')+
      '\nData is saved in '+(process.env.DATA_DIR||'the data folder')+(UP?' and in Upstash':'')+'. Keep this window open while you use the app.')});
  /* Render and Ctrl+C: save everything before stopping */
  let stopping=false;const stop=async sig=>{if(stopping)return;stopping=true;store.flushSync();if(UP){try{await store.remoteSave()}catch(e){console.error('Upstash save failed: '+e.message)}}for(const c of clients)c.res.end();server.close();process.exit(0)};
  process.on('SIGTERM',stop);process.on('SIGINT',stop);
  /* Windows has no SIGTERM: a parent process (tests, a supervisor) can ask for a clean stop over IPC */
  process.on('message',m=>{if(m==='shutdown')stop('ipc')});
}
start();
