// Unit and server tests: node --test test/
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('fs'),os=require('os'),path=require('path'),http=require('http'),zlib=require('zlib'),{spawn}=require('child_process');
const SH=require('../lib/shared'),{createStore}=require('../lib/store'),A=require('../lib/auth');
const tmpdir=()=>fs.mkdtempSync(path.join(os.tmpdir(),'flycaro-unit-'));

test('FlyCaro loads both older documents and keeps their revision counters',()=>{
  const dir=tmpdir(),file=path.join(dir,'store.json');
  const pax={users:{alice:{trips:[{code:'ride1'}]}}},admin={admins:[{id:'staff'}]};
  fs.writeFileSync(file,JSON.stringify({rev:9,kr:{prior_pax_v1:6,prior_admin_v1:3},
    v:{prior_pax_v1:JSON.stringify(pax),prior_admin_v1:admin}}));
  const store=createStore({dir});
  store.flushSync();
  const saved=JSON.parse(fs.readFileSync(file));
  assert.equal(saved.rev,9);
  assert.deepEqual(saved.v,{flycaro_pax_v1:pax,flycaro_admin_v1:admin});
  assert.deepEqual(saved.kr,{flycaro_pax_v1:6,flycaro_admin_v1:3});
});
test('FlyCaro install name and role shortcuts',()=>{
  const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'..','manifest.webmanifest')));
  assert.equal(manifest.name,'FlyCaro');
  assert.equal(manifest.short_name,'FlyCaro');
  assert.deepEqual(manifest.shortcuts.map(s=>s.name),['FlyCaro Passenger','FlyCaro Driver']);
});

test('diff/applyDiff rebuilds the target, small for id lists',()=>{
  const a={users:{u1:{name:'A',trips:[{id:'t1',s:1},{id:'t2',s:1}],x:1},u2:{name:'B'}},list:[1,2,3],gone:['z']};
  const b={users:{u1:{name:'A2',trips:[{id:'t0',s:0},{id:'t1',s:2},{id:'t2',s:1}]},u3:{name:'C'}},list:[1,3],gone:['z']};
  const ops=SH.diff(a,b);assert.deepEqual(SH.applyDiff(SH.clone(a),ops),b);
  assert.ok(!JSON.stringify(ops).includes('"t2"'),'unchanged list items are not sent');
  const r=[{id:1},{id:2},{id:3}],r2=[{id:3},{id:1},{id:2}];assert.deepEqual(SH.applyDiff({l:r},SH.diff({l:r},{l:r2})),{l:r2},'reorder');
  assert.deepEqual(SH.diff(a,SH.clone(a)),[]);
  const o={};SH.applyDiff(o,[['s',['__proto__','polluted'],1]]);assert.equal({}.polluted,undefined,'no prototype pollution');
});
test('marketplace merge: newest wins, old requests expire',()=>{const now=Date.now();
  const m=SH.mergeMarket({reqs:{a:{upd:now-1000,v:1},old:{upd:now-2*864e5}}},{reqs:{a:{upd:now,v:2}}},now);
  assert.equal(m.reqs.a.v,2);assert.equal(m.reqs.old,undefined)});
test('private details are hidden and restored',()=>{const u={id:'u',cards:[{id:'c'}],driver:{docs:{cnicf:'X',selfie:'S'}}};
  const s=SH.stripPrivate(u);assert.equal(s._p,1);assert.deepEqual(s.cards,[]);assert.equal(s.driver.docs.cnicf,undefined);assert.equal(s.driver.docs.selfie,'S');assert.equal(u.cards.length,1,'original untouched');
  SH.restorePrivate(s,u);assert.equal(s._p,undefined);assert.equal(s.cards.length,1);assert.equal(s.driver.docs.cnicf,'X')});

test('passwords: scrypt + constant-time check; TOTP matches RFC 6238',()=>{const h=A.sha('pw');const st=A.hashPw(h);
  assert.ok(A.checkPw(h,st));assert.ok(!A.checkPw(A.sha('nope'),st));assert.ok(!A.checkPw('short',st));
  assert.equal(A.totpAt('GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ',1),'287082');assert.ok(A.totpOk('GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ','287082',59000))});

function mkStore(){const s=createStore({dir:tmpdir(),log:{error(){},warn(){},log(){}}});
  s.setDoc('flycaro_admin_v1',{settings:{},roles:{admin:{perms:['team.manage','set.edit']},viewer:{perms:['dash.view']}},patches:[],log:[],
    admins:[{id:'S',email:'s@x',role:'super',status:'active'},{id:'T',email:'t@x',role:'admin',status:'active'},{id:'V',email:'v@x',role:'viewer',status:'active'}]});return s}
const who=(s,id)=>s.findAdmin(id);
test('devices cannot approve or unsuspend themselves, or wipe data',()=>{const s=mkStore(),pub={admin:false};
  s.write('flycaro_pax_v1',{users:{d:{id:'d',rev:1,driver:{status:'pending'}},p:{id:'p',rev:1}}},pub);
  s.editAdmin(d=>{d.settings.autoApprove=false});
  s.write('flycaro_pax_v1',{users:{d:{id:'d',rev:9,driver:{status:'approved'}}}},pub);assert.equal(s.S().v.flycaro_pax_v1.users.d.driver.status,'pending');
  s.write('flycaro_pax_v1',{users:{p:{id:'p',rev:2,suspended:true}}},{admin:true,who:who(s,'S')});
  s.write('flycaro_pax_v1',{users:{p:{id:'p',rev:9,suspended:false}}},pub);assert.equal(s.S().v.flycaro_pax_v1.users.p.suspended,true);
  s.write('flycaro_pax_v1',{wipe:Date.now()+1e6,users:{}},pub);assert.ok(s.S().v.flycaro_pax_v1.users.p,'wipe ignored');
  s.editAdmin(d=>{d.settings.autoApprove=true});s.write('flycaro_pax_v1',{users:{d:{id:'d',rev:10,driver:{status:'approved'}}}},pub);assert.equal(s.S().v.flycaro_pax_v1.users.d.driver.status,'approved','automatic approval when the admin allows it')});
test('ride market: only approved drivers offer; women-only rides take female drivers; gender is fixed',()=>{const s=mkStore(),pub={admin:false};
  const users={p:{id:'p',rev:1,gender:'female'},m:{id:'m',rev:1,gender:'male',driver:{status:'approved'}},f:{id:'f',rev:1,gender:'female',driver:{status:'approved'}},n:{id:'n',rev:1,gender:'male',driver:{status:'pending'}}};
  s.write('flycaro_pax_v1',{users},{admin:true,who:who(s,'S')});
  const off=(drv,req,g)=>({id:req+':'+drv,req,drv,price:300,info:{g},upd:Date.now()});
  const now=Date.now(),market={reqs:{w:{id:'w',pax:'p',kind:'women',ts:now,upd:now},r:{id:'r',pax:'p',kind:'normal',ts:now,upd:now}},offers:{'w:m':off('m','w','female'),'w:f':off('f','w','female'),'r:m':off('m','r','male'),'r:n':off('n','r','male'),'r:f':off('f','r','male')}};
  s.write('flycaro_pax_v1',{users:s.S().v.flycaro_pax_v1.users,market},pub);
  const O=s.S().v.flycaro_pax_v1.market.offers;
  assert.ok(!O['w:m'],'a male driver cannot offer on a women-only ride, whatever his phone says');assert.ok(O['w:f']);
  assert.ok(O['r:m']&&!O['r:n'],'a driver waiting for approval cannot offer');
  assert.equal(O['r:f'].info.g,'female','the gender shown comes from the account');
  s.write('flycaro_pax_v1',{users:{m:{...users.m,rev:5,gender:'female'}}},pub);assert.equal(s.S().v.flycaro_pax_v1.users.m.gender,'male','gender cannot be changed from a phone')});
test('admin rules: no escalation, last Super Admin stays, secrets never stored from a browser',()=>{const s=mkStore();
  const cur=()=>s.S().v.flycaro_admin_v1,adm=id=>({admin:true,who:who(s,id)});
  s.write('flycaro_admin_v1',{...cur(),admins:[...cur().admins,{id:'E',email:'e@x',role:'super',status:'active',hash:'x'}]},adm('T'));
  assert.ok(!cur().admins.some(a=>a.id==='E'&&a.role==='super'),'team admin cannot add a Super Admin');
  assert.ok(!cur().admins.some(a=>'hash' in a),'no hash stored');
  s.write('flycaro_admin_v1',{...cur(),admins:cur().admins.map(a=>a.id==='V'?{...a,role:'super'}:a),settings:{x:1}},adm('V'));
  assert.equal(who(s,'V').role,'viewer');assert.equal(cur().settings.x,undefined,'viewer cannot change settings');
  s.write('flycaro_admin_v1',{...cur(),admins:cur().admins.map(a=>a.id==='S'?{...a,status:'off'}:a)},adm('S'));assert.equal(who(s,'S').status,'active');
  const pv=s.view('flycaro_admin_v1',false);assert.equal(pv.admins,undefined);assert.equal(pv.log,undefined);assert.equal(pv.hasAdmins,true)});

/* ---------- the real server ---------- */
const PORT=6100+Math.floor(Math.random()*500);
function start(env,port=PORT){const e={...process.env,TWILIO_ACCOUNT_SID:'',LOCAL_TEST_OTP:'',PORT:String(port),HOST:'127.0.0.1',...env};if(!env.UPSTASH_REDIS_REST_URL){delete e.UPSTASH_REDIS_REST_URL;delete e.UPSTASH_REDIS_REST_TOKEN}
  const p=spawn(process.execPath,[path.join(__dirname,'..','serve.js')],{env:e,stdio:['ignore','pipe','pipe','ipc']});
  return new Promise((ok,no)=>{let out='';const t=setTimeout(()=>no(Error('server did not start: '+out)),8000);p.stdout.on('data',d=>{out+=d;if(/running/.test(out)){clearTimeout(t);ok(p)}});p.stderr.on('data',d=>out+=d)})}
const stop=p=>new Promise(r=>{if(p.exitCode!=null)return r();p.on('exit',r);try{p.send('shutdown')}catch(e){p.kill()}setTimeout(()=>{try{p.kill('SIGKILL')}catch(e){}},5000)});
function req(method,p,{body,headers={},port=PORT}={}){return new Promise((ok,no)=>{const r=http.request({host:'127.0.0.1',port,path:p,method,headers:{...(body?{'content-type':'application/json','x-flycaro':'1'}:{}),...headers}},x=>{const b=[];x.on('data',c=>b.push(c));x.on('end',()=>ok({s:x.statusCode,h:x.headers,b:Buffer.concat(b)}))});r.on('error',no);if(body)r.write(typeof body==='string'?body:JSON.stringify(body));r.end()})}

test('server: headers, compression, caching, limits, saving',async t=>{
  const dir=tmpdir(),env={DATA_DIR:dir,ADMIN_EMAIL:'a@x.test',ADMIN_PASSWORD:'Test-Pass-123'};let srv=await start(env);
  try{
    const pg=await req('GET','/app.html',{headers:{'accept-encoding':'br, gzip'}});
    assert.equal(pg.s,200);assert.equal(pg.h['content-encoding'],'br');assert.ok(pg.h['content-security-policy'].includes("frame-ancestors 'none'"));assert.equal(pg.h['x-content-type-options'],'nosniff');
    const html=zlib.brotliDecompressSync(pg.b).toString();const m=/src="(js\/app\/core\.js\?v=[0-9a-f]+)"/.exec(html);assert.ok(m,'scripts carry a content version');
    const js=await req('GET','/'+m[1]);assert.match(js.h['cache-control'],/immutable/);
    assert.equal((await req('GET','/'+m[1],{headers:{'if-none-match':js.h.etag}})).s,304);
    assert.equal((await req('GET','/assets/mini.webp')).h['content-type'],'image/webp');
    for(const p of ['/data/store.json','/serve.js','/lib/auth.js','/../package.json','/.env'])assert.equal((await req('GET',p)).s,404,p);
    const legacy=JSON.parse((await req('GET','/api/sync')).b);assert.equal(typeof legacy.v.flycaro_admin_v1,'string','old page versions still work');assert.ok(!/hash|scrypt/.test(legacy.v.flycaro_admin_v1));
    assert.equal((await req('POST','/api/sync',{body:'x'.repeat(7e6)})).s,413);
    /* sign-in: right password works, cookie is HttpOnly */
    const ok=await req('POST','/api/admin/login',{body:{email:'a@x.test',h:A.sha('Test-Pass-123')}});const j=JSON.parse(ok.b);assert.ok(j.ok,JSON.stringify(j));
    assert.match(String(ok.h['set-cookie']),/HttpOnly; SameSite=Strict/);
    const ck=String(ok.h['set-cookie']).split(';')[0];const me=await req('POST','/api/admin/me',{body:{},headers:{cookie:ck}});assert.equal(JSON.parse(me.b).ok,true);
    assert.equal((await req('POST','/api/sync',{body:{k:'flycaro_pax_v1',p:[]}})).s,403);
    /* an admin change is saved, survives a restart (SIGTERM saves at once) */
    assert.equal((await req('POST','/api/sync',{headers:{cookie:ck},body:{k:'flycaro_pax_v1',p:[['s',['users','u1'],{id:'u1',rev:1,name:'Saved'}]]}})).s,200);
    await stop(srv);srv=await start(env);
    const st=JSON.parse((await req('GET','/api/sync?v=2',{headers:{cookie:ck}})).b);assert.equal(st.o.flycaro_pax_v1.users.u1.name,'Saved');
    const me2=await req('POST','/api/admin/me',{body:{},headers:{cookie:ck}});assert.equal(JSON.parse(me2.b).ok,true,'admin session survives a restart');
    /* repeated sign-in attempts are slowed down */
    let codes=[];for(let i=0;i<14;i++)codes.push((await req('POST','/api/admin/login',{body:{email:'a@x.test',h:A.sha('bad'+i)}})).s);assert.ok(codes.includes(429),'rate limited');
  }finally{await stop(srv)}});

test('server: data kept in Upstash survives a fresh disk',async()=>{
  const kv={};const mock=http.createServer((q,s)=>{if(q.headers.authorization!=='Bearer tok'){s.writeHead(401);return s.end('{"error":"auth"}')}
    let b='';q.on('data',c=>b+=c);q.on('end',()=>{const m=/^\/(set|get)\/(.+)$/.exec(q.url);s.writeHead(200,{'content-type':'application/json'});
      if(m[1]==='set'){kv[m[2]]=b;s.end('{"result":"OK"}')}else s.end(JSON.stringify({result:kv[m[2]]??null}))})});
  await new Promise(r=>mock.listen(0,'127.0.0.1',r));const UPSTASH_REDIS_REST_URL='http://127.0.0.1:'+mock.address().port,port=PORT+1;
  const env={UPSTASH_REDIS_REST_URL,UPSTASH_REDIS_REST_TOKEN:'tok',ADMIN_EMAIL:'a@x.test',ADMIN_PASSWORD:'Test-Pass-123'};
  let srv=await start({...env,DATA_DIR:tmpdir()},port);
  try{const login=await req('POST','/api/admin/login',{port,body:{email:env.ADMIN_EMAIL,h:A.sha(env.ADMIN_PASSWORD)}});const cookie=String(login.h['set-cookie']).split(';')[0];await req('POST','/api/sync',{port,headers:{cookie},body:{k:'flycaro_pax_v1',p:[['s',['users','u9'],{id:'u9',rev:1,name:'Remote'}]]}});await stop(srv);
    assert.ok(Object.keys(kv).length===1,'saved to Upstash on shutdown');
    srv=await start({...env,DATA_DIR:tmpdir()},port);const st=JSON.parse((await req('GET','/api/sync?v=2',{port,headers:{cookie}})).b);assert.equal(st.o.flycaro_pax_v1.users.u9.name,'Remote');
    const adm=JSON.parse((await req('POST','/api/admin/login',{port,body:{email:'a@x.test',h:A.sha('Test-Pass-123')}})).b);assert.ok(adm.ok,'admin password kept too')}
  finally{await stop(srv);mock.closeAllConnections();mock.close()}});

const {createPhone}=require('../lib/phone');
const {appView,appWrite}=require('../lib/access');
test('phone verification fails closed outside explicit loopback tests',async()=>{
  const s=mkStore();
  for(const env of [{},{LOCAL_TEST_OTP:'1',HOST:'0.0.0.0'},{LOCAL_TEST_OTP:'1',HOST:'127.0.0.1',NODE_ENV:'production'}]){
    const auth=createPhone(s,env);
    assert.equal((await auth.handle('send',{},{})).status,503);
  }
});
test('Twilio adapter binds a verified phone and role to an HttpOnly session',async()=>{
  const s=mkStore(),calls=[];
  const env={TWILIO_ACCOUNT_SID:'ACtest',TWILIO_VERIFY_SERVICE_SID:'VAtest',TWILIO_AUTH_TOKEN:'private',NODE_ENV:'production'};
  const api=createPhone(s,env,async(url,opt)=>{
    calls.push({url,body:Object.fromEntries(opt.body)});
    return {ok:true,json:async()=>url.endsWith('Verifications')?{sid:'VEtest',status:'pending'}:{status:opt.body.get('Code')==='123456'?'approved':'pending'}};
  });
  const req={headers:{},socket:{}},res={setHeader(k,v){this.cookie=v}};
  const sent=await api.handle('send',{mode:'passenger',purpose:'signup',phone:'03001234567'},req,res);
  assert.equal(sent.testCode,undefined);assert.equal(calls[0].body.To,'+923001234567');
  assert.equal((await api.handle('verify',{id:sent.id,code:'999999'},req,res)).status,400);
  const body={id:sent.id,code:'123456',profile:{name:'Test',gender:'female',mode:'driver',wallet:100}};
  const result=await api.handle('verify',body,req,res);
  assert.ok(result.id);assert.match(res.cookie,/HttpOnly; SameSite=Strict; Path=\/; Max-Age=604800; Secure/);
  assert.equal(calls[2].body.VerificationSid,'VEtest');
  req.headers.cookie=res.cookie.split(';')[0];
  const u=api.session(req);assert.equal(u.mode,'passenger');assert.equal(u.wallet,0);
  assert.equal((await api.handle('verify',body,req,res)).status,400);
  assert.throws(()=>appWrite(s,u,[['s',['users','other','name'],'Other']]));
  appWrite(s,u,[['s',['users',u.id,'womenVerified'],true],['s',['users',u.id,'wallet'],999]]);
  assert.ok(!api.session(req).womenVerified);assert.equal(api.session(req).wallet,0);
  assert.deepEqual(appView(s,'flycaro_pax_v1',null).users,{});
  await api.handle('logout',{},req,res);assert.equal(api.session(req),null);
});
test('app sync excludes private records and protects driver decisions',()=>{
  const s=mkStore(),k='flycaro_pax_v1';
  const user={id:'d',mode:'driver',driver:{status:'pending',bal:0},communities:[],trips:[]};
  s.setDoc(k,{users:{d:user,p:{id:'p',phone:'private',contacts:[1]}},market:{sos:{x:{user:'p'}},support:{p:{id:'p'}}}});
  const v=appView(s,k,user);
  assert.deepEqual(Object.keys(v.users),['d']);assert.deepEqual(v.market.sos,{});assert.deepEqual(v.market.support,{});
  appWrite(s,user,[['s',['users','d','driver','status'],'approved'],['s',['users','d','driver','bal'],300]]);
  assert.equal(s.S().v[k].users.d.driver.status,'pending');assert.equal(s.S().v[k].users.d.driver.bal,0);
});
test('PWA, static paths and document assets are present',()=>{
  const root=path.join(__dirname,'..');
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
  for(const icon of manifest.icons){
    const png=fs.readFileSync(path.join(root,icon.src.split("?")[0]));
    assert.equal(icon.sizes,png.readUInt32BE(16)+'x'+png.readUInt32BE(20));
  }
  for(const p of ['app.html','offline.html','admin.html']){
    const html=fs.readFileSync(path.join(root,p),'utf8');
    for(const [,url] of html.matchAll(/(?:src|href)="([^":?#]+)(?:\?[^"]*)?"/g))assert.ok(fs.existsSync(path.join(root,url)),url);
    assert.doesNotMatch(html,/AIza[\w-]{30}/);
  }
});

test('FlyCaro templates render for both languages, both roles and admin',()=>{
  // Load app scripts in page order with browser services disabled. Chrome covers actual interaction.
  const vm=require('node:vm'),root=path.join(__dirname,'..');
  function loadPage(page){
    const stub=()=>{},storage={getItem:()=>null,setItem:stub,removeItem:stub};
    const env={
      document:{documentElement:{},addEventListener:stub,querySelector:()=>null,querySelectorAll:()=>[],readyState:'loading'},
      navigator:{},location:new URL('http://localhost/'+page+'.html'),URL,URLSearchParams,structuredClone,
      addEventListener:stub,setTimeout:stub,setInterval:stub,clearTimeout:stub,clearInterval:stub,
      MutationObserver:class {observe(){}},matchMedia:()=>({matches:false,addEventListener:stub}),
      localStorage:storage,sessionStorage:storage,FLYCARO_SYNC:{ready:new Promise(()=>{})},FLYCARO_DATA:storage,
      GM:{st:'err',ready:Promise.resolve(false)},FLYCARO_SHARED:SH,FLYCARO_COMMUNITIES:[]
    };
    env.window=env;
    const ctx=vm.createContext(env),html=fs.readFileSync(path.join(root,page+'.html'),'utf8');
    assert.match(html,/class="fc-splash" role="status"/);
    assert.ok(html.indexOf('fc-splash')<html.indexOf('src="sync.js"'));
    for(const [,src] of html.matchAll(/src="(js\/(?:app|admin)\/[^"]+\.js)"/g)){
      vm.runInContext(fs.readFileSync(path.join(root,src),'utf8'),ctx,{filename:src});
    }
    return code=>vm.runInContext(code,ctx);
  }
  const app=loadPage('app');
  const admin=loadPage('admin');
  const fleet=app('VASSET');
  assert.deepEqual({...fleet},{...admin('ADMIN_VEH_ASSET')});
  assert.equal(new Set(Object.values(fleet)).size,5);
  for(const url of Object.values(fleet)){
    const webp=fs.readFileSync(path.join(root,url.split('?')[0]));
    assert.equal(webp.toString('ascii',8,12),'WEBP');
  }
  assert.ok(app("SLIDES.every(s=>art(...s.art).includes('>FlyCaro</text>'))"));
  assert.ok(app("['bike','rick','van','car'].every(vt=>mkMark({kind:'minicar',vt,x:0,y:0},1).includes('>FlyCaro</text>'))"));

  for(const lang of ['en','ur']){
    const welcome=app("LANG='"+lang+"';SC.welcome().html");
    assert.ok(welcome.includes('FlyCaro'));
    for(const role of ['driver','passenger']){
      assert.ok(welcome.includes('data-r="'+role+'"'));
      const screen=app("S.authRole='"+role+"';SC.authrole().html");
      assert.ok(screen.includes('FlyCaro')&&screen.includes('fc-city '+role));
      assert.ok(screen.includes('data-to="login"')&&screen.includes('data-to="signup"'));
      assert.doesNotMatch(welcome+screen,/<svg[^>]*><\/svg>|>undefined</);
    }
  }
  assert.equal(app("inviteUrl('n1')"),'http://localhost/app.html?community=n1');
  const login=admin('loginHTML()');
  assert.ok(login.includes('FlyCaro')&&login.includes('id="loginf"'));
});
