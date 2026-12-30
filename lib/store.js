/* Shared data store: two documents (passenger/driver data and admin data) kept in memory, saved to
   DATA_DIR/store.json and optionally to Upstash Redis (free hosted storage that survives restarts).
   Every write goes through merge rules that decide what a device or an admin is allowed to change. */
const fs=require('fs'),path=require('path'),https=require('https'),zlib=require('zlib');
const SH=require('./shared');
const PAX='flycaro_pax_v1',ADM='flycaro_admin_v1',KEYS=[PAX,ADM];
const {isObj,clone}=SH;

function createStore({dir,upstash,log=console,onChange=()=>{}}){
  const FILE=path.join(dir,'store.json');
  /* v: documents · kr: change counter per document · sec: admin secrets (never sent to a browser)
     sess: admin sessions · lock: failed sign-in counters · tomb: deleted accounts */
  let S={rev:0,kr:{},v:{},sec:{},sess:{},lock:{},tomb:[]};
  function adopt(raw){if(!raw||typeof raw!=='object')return;
    // Earlier files use the same document suffixes with a different app prefix.
    const docs=raw.v||{},v={},kr={};
    for(const k of KEYS){
      const suffix=k.slice(k.indexOf('_'));
      const source=Object.hasOwn(docs,k)?k:Object.keys(docs).find(name=>name.endsWith(suffix))||k;
      const x=docs[source];
      v[k]=typeof x==='string'?JSON.parse(x):x||null;
      kr[k]=raw.kr?.[source]||0;
    }
    S={rev:raw.rev||0,kr,v,pushKeys:raw.pushKeys,sec:raw.sec||{},phones:raw.phones||{},sess:raw.sess||{},lock:raw.lock||{},tomb:raw.tomb||[]}}
  try{adopt(JSON.parse(fs.readFileSync(FILE,'utf8')))}catch(e){if(e.code!=='ENOENT')throw e}
  KEYS.forEach(k=>{S.kr[k]=S.kr[k]||0});

  /* ---------- saving ---------- */
  let saveT=null,writing=false,again=false,remoteT=null,remoteWrite=Promise.resolve();
  const snapshot=()=>JSON.stringify(S);
  async function writeFile(){if(writing){again=true;return}writing=true;
    try{await fs.promises.mkdir(dir,{recursive:true});const tmp=FILE+'.tmp';await fs.promises.writeFile(tmp,snapshot());await fs.promises.rename(tmp,FILE)}
    catch(e){log.error('Could not save data: '+e.message)}finally{writing=false;if(again){again=false;writeFile()}}}
  function persist(){if(!saveT)saveT=setTimeout(()=>{saveT=null;writeFile()},400);if(upstash&&!remoteT)remoteT=setTimeout(()=>{remoteT=null;remoteSave().catch(e=>log.error('Upstash save failed: '+e.message))},3000)}
  function flushSync(){clearTimeout(saveT);try{fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(FILE+'.final',snapshot());fs.renameSync(FILE+'.final',FILE)}catch(e){log.error('Could not save data: '+e.message)}}

  /* Upstash Redis REST: the whole store, gzip + base64, under one key */
  function upReq(method,cmdPath,body){return new Promise((ok,no)=>{const u=new URL(upstash.url.replace(/\/$/,'')+cmdPath);
    const r=(u.protocol==='http:'?require('http'):https).request(u,{method,headers:{authorization:'Bearer '+upstash.token,'content-type':'text/plain'},timeout:15000},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j;try{j=JSON.parse(b)}catch(e){return no(Error('bad reply '+x.statusCode))}if(x.statusCode!==200||j.error)return no(Error(j.error||('HTTP '+x.statusCode)));ok(j.result)})});
    r.on('timeout',()=>r.destroy(Error('timeout')));r.on('error',no);if(body)r.write(body);r.end()})}
  const UPKEY='/'+encodeURIComponent(process.env.UPSTASH_STORE_KEY||'flycaro-store');
  function remoteSave(){return remoteWrite=remoteWrite.catch(()=>{}).then(()=>upReq('POST','/set'+UPKEY,zlib.gzipSync(snapshot()).toString('base64')))}
  async function remoteLoad(){const r=await upReq('GET','/get'+UPKEY);if(!r)return false;const raw=JSON.parse(zlib.gunzipSync(Buffer.from(r,'base64')).toString('utf8'));
    if((raw.rev||0)>S.rev){adopt(raw);KEYS.forEach(k=>{S.kr[k]=S.kr[k]||0});return true}return false}

  /* ---------- permissions ---------- */
  const adminDoc=()=>S.v[ADM]||{};
  function role(a){return a&&adminDoc().roles&&adminDoc().roles[a.role]}
  function can(a,perm){if(!a)return false;if(a.role==='super')return true;const r=role(a);return !!(r&&Array.isArray(r.perms)&&r.perms.includes(perm))}
  const findAdmin=id=>(adminDoc().admins||[]).find(a=>a&&a.id===id);

  /* ---------- merge: passenger / driver data ---------- */
  function protectUser(a,b,settings){
    /* fields only an admin decides: account suspension and driver approval */
    if(a){if('suspended' in a)b.suspended=a.suspended;else delete b.suspended}else delete b.suspended;
    /* gender is fixed at sign-up (it decides Women Route access); only an admin can correct it */
    if(a&&a.gender)b.gender=a.gender;
    if(b.driver&&isObj(b.driver)){const was=a&&a.driver&&a.driver.status;
      if(b.driver.status==='approved'&&was!=='approved'&&settings.autoApprove!==true){b.driver={...b.driver,status:'pending',review:'admin'};delete b.driver.approvedAt}}
    if(b._p&&a)SH.restorePrivate(b,a);else if(b._p)delete b._p;
    return b}
  function mergePax(Sv,I,ctx){const admin=ctx.admin;
    if(!Sv||(admin&&can(ctx.who,'data.wipe')&&(I.wipe||0)>(Sv.wipe||0)))Sv={users:{},market:{},gchat:{},wipe:Sv&&admin?I.wipe:undefined};
    if(!admin)I={...I,wipe:Sv.wipe};
    const settings=(adminDoc().settings)||{};
    const out={...Sv,...I},gone=new Set([...(Sv.gone||[]),...(I.gone||[])]);
    const demo=u=>!!(u&&(u.demo||u.demoKey||u.demoDriver||u.demoBike));
    for(const src of [Sv.users||{},I.users||{}])for(const id in src)if(demo(src[id]))gone.add(id);
    out.users={...(Sv.users||{})};
    for(const id in (I.users||{})){const a=out.users[id];let b=I.users[id];if(!isObj(b))continue;if(!(!a||(b.rev||0)>=(a.rev||0)))continue;
      b={...b};if(!admin)protectUser(a,b,settings);else if(b._p&&a)SH.restorePrivate(b,a);out.users[id]=b}
    /* accounts deleted in the app or by an admin stay deleted on every device */
    (adminDoc().patches||[]).forEach(p=>{if(p.user&&(p.ops||[]).some(o=>o.t==='del'))gone.add(p.user)});
    const tomb=new Set(S.tomb);gone.forEach(id=>{tomb.add(id);delete out.users[id]});tomb.forEach(id=>delete out.users[id]);
    S.tomb=[...tomb].slice(-20000);out.gone=[...gone].slice(-2000);
    out.gchat=SH.mergeChats(Sv.gchat,I.gchat,300);out.market=SH.mergeMarket(Sv.market,I.market);
    const valid=id=>!!out.users[String(id||'').replace(/^u:/,'')];
    for(const id in out.gchat)out.gchat[id]=(out.gchat[id]||[]).filter(m=>!m.from||(String(m.from).startsWith('u:')&&valid(m.from)));
    const M=out.market||{};for(const id in (M.reqs||{}))if(!valid(M.reqs[id].pax))delete M.reqs[id];
    /* only approved drivers who are not suspended can offer or take rides, whatever their own phone says */
    const validDrv=id=>{const u=out.users[String(id||'')];return !!(u&&!u.suspended&&u.driver&&u.driver.status==='approved')};
    /* women-only requests take offers from female drivers only; the gender shown comes from the account, not the phone */
    const womenReq=q=>!!q&&(q.kind==='women'||(q.kind==='pool'&&!!q.wpref));
    for(const id in (M.offers||{})){const o=M.offers[id],q=M.reqs[o.req],du=out.users[String(o.drv||'')];
      if(!validDrv(o.drv)||!q||(womenReq(q)&&du.gender!=='female')){delete M.offers[id];continue}
      if(isObj(o.info)&&o.info.g!==du.gender)M.offers[id]={...o,info:{...o.info,g:du.gender}}}
    for(const id in (M.rides||{})){const du=out.users[String(M.rides[id].drv||'')];if(!validDrv(M.rides[id].drv)||!M.reqs[id]||(womenReq(M.reqs[id])&&du.gender!=='female'))delete M.rides[id]}
    /* admin changes are applied here too, so an approval or suspension holds even against an old copy */
    for(const p of (adminDoc().patches||[]))try{SH.applyAdminPatch(out,p)}catch(e){}
    delete out.session;return out}

  /* ---------- merge: admin data (only signed-in admins can write it) ---------- */
  const SECRET=['hash','recHash','sessV'];
  function cleanAdminRec(x){if(!isObj(x))return x;const c={...x};SECRET.forEach(k=>delete c[k]);delete c.tfa;return c}
  function mergeAdm(Sv,I,ctx){Sv=Sv||{};const who=ctx.who,out={...Sv,...I};
    delete out.lock;delete out.hasAdmins;delete out.anyTfa;
    if(!(can(who,'data.wipe')&&(I.wipe||0)>(Sv.wipe||0)))out.wipe=Sv.wipe;
    if(!can(who,'set.edit')&&!can(who,'team.manage'))out.settings=Sv.settings;
    /* admins: server-owned fields (passwords, 2-step) never come from a browser */
    const prev=new Map((Sv.admins||[]).map(a=>[a.id,a]));
    let admins=Array.isArray(I.admins)?I.admins.filter(isObj).map(cleanAdminRec):(Sv.admins||[]);
    const keepServer=x=>{const p=prev.get(x.id);if(!p)return x;return{...x,mustChange:p.mustChange,pwAt:p.pwAt,lastLogin:p.lastLogin,logins:p.logins,recAt:p.recAt,status:can(who,'team.manage')?x.status:p.status,role:can(who,'team.manage')?x.role:p.role}};
    admins=admins.map(keepServer);
    if(!can(who,'team.manage')){/* without team rights an admin may only edit their own name, email and preferences */
      admins=(Sv.admins||[]).map(a=>{if(a.id!==who.id)return a;const m=admins.find(x=>x.id===a.id);return m?{...a,name:m.name,email:m.email,prefs:m.prefs}:a});out.roles=Sv.roles}
    else if(who.role!=='super'){/* only a Super Admin can add, change or remove a Super Admin */
      const supers=(Sv.admins||[]).filter(a=>a.role==='super');
      admins=admins.filter(a=>a.role!=='super'||prev.has(a.id)).map(a=>{const p=prev.get(a.id);return p&&p.role==='super'?p:(a.role==='super'?{...a,role:p?p.role:'admin'}:a)});
      supers.forEach(s=>{if(!admins.some(a=>a.id===s.id))admins.push(s)});
      if(out.roles&&Sv.roles)out.roles={...out.roles,super:Sv.roles.super}}
    /* there is always at least one active Super Admin, and nobody switches themselves off */
    if(!admins.some(a=>a.role==='super'&&a.status==='active'))admins=Sv.admins||[];
    const self=admins.find(a=>a.id===who.id),selfPrev=prev.get(who.id);if(selfPrev&&(!self||self.status!=='active'))admins=Sv.admins||[];
    out.admins=admins;
    out.patches=SH.unionById(Sv.patches,I.patches).sort((x,y)=>(x.ts||0)-(y.ts||0)).slice(-2000);
    out.log=SH.unionById(I.log,Sv.log).sort((x,y)=>(y.ts||0)-(x.ts||0)).slice(0,3000);
    return out}

  /* ---------- what each kind of browser receives ---------- */
  function viewPax(v,admin){if(!v||admin)return v;const users={};for(const id in (v.users||{}))users[id]=SH.stripPrivate(v.users[id]);return{...v,users}}
  function tfaView(id){const s=S.sec[id];return s&&s.tfa&&s.tfa.on?{on:true,at:s.tfa.at,codes:(s.tfa.codes||[]).map(()=>'•')}:null}
  function viewAdm(v,admin){v=v||{};const admins=v.admins||[];
    if(!admin)return{settings:v.settings||{},wipe:v.wipe,hasAdmins:admins.length>0,anyTfa:admins.some(a=>tfaView(a.id))};
    const out={...v,admins:admins.map(a=>{const c=cleanAdminRec(a),t=tfaView(a.id);if(t)c.tfa=t;if(S.sec[a.id]&&S.sec[a.id].rec)c.recHash='set';return c})};delete out.lock;return out}
  const view=(k,admin)=>k===PAX?viewPax(S.v[k],admin):viewAdm(S.v[k],admin);

  /* applies one device's change; returns true when the stored document changed */
  function write(k,incoming,ctx){if(!KEYS.includes(k)||!isObj(incoming))return false;
    const cur=S.v[k];const next=k===PAX?mergePax(cur,incoming,ctx):mergeAdm(cur,incoming,ctx);
    if(JSON.stringify(next)===JSON.stringify(cur))return false;S.v[k]=next;S.kr[k]++;S.rev++;persist();onChange(k,cur,next);return true}
  /* server-side edit of the admin document (sign-in records, password flags) */
  function editAdmin(fn){const d=clone(S.v[ADM]||{});d.admins=d.admins||[];d.log=d.log||[];fn(d);S.v[ADM]=d;S.kr[ADM]++;S.rev++;persist();onChange(ADM)}
  function auditLog(d,a,text,by){d.log.unshift({id:'L'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),ts:Date.now(),by:a?a.email:(by||'(unknown)'),name:a?a.name:'Unknown',role:a?((d.roles&&d.roles[a.role]&&d.roles[a.role].name)||''):'',cat:'auth',text});if(d.log.length>3000)d.log.length=3000}

  return{S:()=>S,KEYS,PAX,ADM,view,write,editAdmin,auditLog,can,findAdmin,adminDoc,persist,flushSync,remoteLoad,remoteSave,mergePax,mergeAdm,
    setDoc:(k,v)=>{S.v[k]=v;S.kr[k]++;S.rev++;persist();onChange(k)}};
}
module.exports={createStore,PAX,ADM,KEYS};
