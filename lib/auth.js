/* Admin sign-in, checked on the server. Passwords arrive as SHA-256 of what the admin typed (the browser
   never sends the password itself) and are stored only as scrypt hashes in the server-only part of the store.
   Sessions are random tokens in an HttpOnly cookie; the browser cannot read or forge them. */
const crypto=require('crypto');
const COOKIE='flycaro_adm';
const sha=s=>crypto.createHash('sha256').update(String(s),'utf8').digest('hex');
const isHex64=s=>typeof s==='string'&&/^[0-9a-f]{64}$/.test(s);

function hashPw(h){const salt=crypto.randomBytes(16);const k=crypto.scryptSync(h,salt,32,{N:16384,r:8,p:1});return 'scrypt$'+salt.toString('base64')+'$'+k.toString('base64')}
function checkPw(h,stored){if(!isHex64(h)||typeof stored!=='string')return false;const [t,salt,key]=stored.split('$');if(t!=='scrypt')return false;
  const k=crypto.scryptSync(h,Buffer.from(salt,'base64'),32,{N:16384,r:8,p:1}),want=Buffer.from(key,'base64');return want.length===k.length&&crypto.timingSafeEqual(k,want)}

/* TOTP (RFC 6238), the same codes Google / Microsoft Authenticator show */
function b32dec(s){const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';s=String(s||'').toUpperCase().replace(/[^A-Z2-7]/g,'');let bits=0,val=0;const out=[];for(const c of s){val=(val<<5)|A.indexOf(c);bits+=5;if(bits>=8){out.push((val>>>(bits-8))&255);bits-=8}}return Buffer.from(out)}
function totpAt(secret,step){const msg=Buffer.alloc(8);msg.writeUInt32BE(Math.floor(step/2**32),0);msg.writeUInt32BE(step>>>0,4);const h=crypto.createHmac('sha1',b32dec(secret)).update(msg).digest(),o=h[19]&15;
  return String((((h[o]&127)<<24)|(h[o+1]<<16)|(h[o+2]<<8)|h[o+3])%1e6).padStart(6,'0')}
function totpOk(secret,code,t=Date.now()){code=String(code||'').replace(/\D/g,'');if(code.length!==6||!secret)return false;const st=Math.floor(t/30000);for(let d=-1;d<=1;d++)if(totpAt(secret,st+d)===code)return true;return false}
const normBackup=raw=>{const c=String(raw||'').toUpperCase().replace(/[^A-Z0-9]/g,'');return c.slice(0,4)+'-'+c.slice(4,8)};

function createAuth(store){
  const S=()=>store.S();
  const tokHash=t=>sha('sess:'+t);
  const settings=()=>(store.adminDoc().settings)||{};
  const sec=id=>S().sec[id]||(S().sec[id]={v:0});

  function parseCookies(req){const o={};String(req.headers.cookie||'').split(';').forEach(p=>{const i=p.indexOf('=');if(i>0)o[p.slice(0,i).trim()]=decodeURIComponent(p.slice(i+1).trim())});return o}
  /* who is signed in on this request (or null) */
  function session(req){const t=parseCookies(req)[COOKIE];if(!t)return null;const h=tokHash(t),s=S().sess[h];if(!s)return null;
    const a=store.findAdmin(s.id),now=Date.now();
    const idle=+settings().sessionMin;const idleOut=!s.rem&&idle>0&&now-(s.seen||s.ts)>idle*60e3+60e3;
    if(!a||a.status!=='active'||s.exp<now||idleOut||(s.v||0)!==(sec(a.id).v||0)){delete S().sess[h];store.persist();return null}
    if(now-(s.seen||0)>60e3){s.seen=now;store.persist()}
    return{admin:a,h,s}}
  function newSession(res,req,a,rem){const t=crypto.randomBytes(32).toString('base64url'),days=rem?(+settings().remDays||30):0;
    const exp=Date.now()+(rem?days*864e5:12*36e5);
    for(const [h,s] of Object.entries(S().sess))if(s.exp<Date.now())delete S().sess[h];
    S().sess[tokHash(t)]={id:a.id,v:sec(a.id).v||0,ts:Date.now(),seen:Date.now(),exp,rem:!!rem};store.persist();
    setCookie(res,req,t,rem?days*86400:null)}
  function setCookie(res,req,val,maxAge){const secure=req.socket.encrypted||String(req.headers['x-forwarded-proto']||'').split(',')[0]==='https';
    const c=`${COOKIE}=${val?encodeURIComponent(val):''}; Path=/; HttpOnly; SameSite=Strict${secure?'; Secure':''}${val?(maxAge?'; Max-Age='+maxAge:''):'; Max-Age=0'}`;
    const prev=res.getHeader('set-cookie');res.setHeader('set-cookie',prev?[].concat(prev,c):c)}
  function endSession(res,req){const ss=session(req);if(ss){delete S().sess[ss.h];store.persist()}setCookie(res,req,'')}
  /* bump the version: every other session of this admin ends; the current one (if given) stays */
  function revokeOthers(id,keepH){const s=sec(id);s.v=(s.v||0)+1;for(const [h,x] of Object.entries(S().sess))if(x.id===id){if(h===keepH)x.v=s.v;else delete S().sess[h]}store.persist()}

  /* failed attempts: max tries and lock minutes come from the admin settings */
  function locked(em){const l=S().lock[em];return l&&l.until>Date.now()?Math.ceil((l.until-Date.now())/60e3):0}
  function fail(em){const st=settings(),max=+st.maxTries||5,mins=+st.lockMin||15,l=S().lock[em];const n=((l&&l.until&&l.until<=Date.now())?0:(l?l.n:0))+1;
    S().lock[em]=n>=max?{n:0,until:Date.now()+mins*60e3}:{n,until:0};store.persist();return{left:Math.max(0,max-n),locked:n>=max,mins}}
  const clearLock=em=>{delete S().lock[em];store.persist()};

  /* short-lived ticket between the password step and the 2-step code */
  const tickets=new Map();
  function ticket(a,rem){const t=crypto.randomBytes(24).toString('base64url');tickets.set(t,{id:a.id,rem,exp:Date.now()+10*60e3});for(const [k,x] of tickets)if(x.exp<Date.now())tickets.delete(k);return t}

  const byEmail=em=>(store.adminDoc().admins||[]).find(a=>a&&String(a.email||'').toLowerCase()===em);
  function signedIn(res,req,a,rem,how){newSession(res,req,a,rem);clearLock(a.email.toLowerCase());
    store.editAdmin(d=>{const x=d.admins.find(z=>z.id===a.id);if(x){x.lastLogin=Date.now();x.logins=(x.logins||0)+1}store.auditLog(d,a,how)});
    return{ok:true,id:a.id,mustChange:!!a.mustChange}}
  const canTouch=(me,t)=>!!t&&(me.role==='super'||t.role!=='super');

  /* ---------- endpoints ---------- */
  const H={};
  H.login=(b,req,res)=>{const em=String(b.email||'').trim().toLowerCase();const lm=locked(em);if(lm)return{error:'locked',mins:lm};
    const a=byEmail(em),s=a&&S().sec[a.id];
    if(!a||!s||!checkPw(b.h,s.ph)){const f=fail(em);store.editAdmin(d=>store.auditLog(d,a,f.locked?`Sign-in locked for ${f.mins} minutes after too many wrong passwords`:'Wrong password entered',em||'(empty)'));return{error:'wrong',left:f.left,locked:f.locked,mins:f.mins}}
    if(a.status!=='active')return{error:'off'};
    if(s.tfa&&s.tfa.on)return{tfa:true,ticket:ticket(a,!!b.rem),name:a.name};
    return signedIn(res,req,a,!!b.rem,'Signed in')};
  H['2fa']=(b,req,res)=>{const tk=tickets.get(String(b.ticket||''));if(!tk||tk.exp<Date.now())return{error:'expired'};
    const a=store.findAdmin(tk.id),s=a&&S().sec[a.id];if(!a||!s||!s.tfa||!s.tfa.on||a.status!=='active'){tickets.delete(b.ticket);return{error:'expired'}}
    const em=a.email.toLowerCase(),lm=locked(em);if(lm){tickets.delete(b.ticket);return{error:'locked',mins:lm}}
    let ok=false,backup=false;
    if(b.backup){const h=sha(normBackup(b.code)),i=(s.tfa.codes||[]).indexOf(h);if(i>=0){s.tfa.codes.splice(i,1);ok=backup=true}}else ok=totpOk(s.tfa.secret,b.code);
    if(!ok){const f=fail(em);if(f.locked)tickets.delete(b.ticket);store.editAdmin(d=>store.auditLog(d,a,f.locked?`Sign-in locked for ${f.mins} minutes after too many wrong 2-step codes`:'Wrong 2-step code entered'));return{error:'wrong',left:f.left,locked:f.locked,mins:f.mins}}
    tickets.delete(b.ticket);const r=signedIn(res,req,a,tk.rem,backup?'Signed in with a backup code':'Signed in (2-step)');if(backup)r.codesLeft=s.tfa.codes.length;return r};
  H.logout=(b,req,res)=>{const ss=session(req);if(ss)store.editAdmin(d=>store.auditLog(d,ss.admin,'Signed out'));endSession(res,req);return{ok:true}};
  /* forgot password: 2-step code, a backup code or the recovery key */
  H.forgot=(b,req,res)=>{const em=String(b.email||'').trim().toLowerCase(),lm=locked(em);if(lm)return{error:'locked',mins:lm};
    const a=byEmail(em),s=a&&a.status==='active'&&S().sec[a.id];let ok=false,how='';
    if(s&&b.m==='tfa'&&s.tfa&&s.tfa.on){ok=totpOk(s.tfa.secret,b.code);how='2-step code'}
    else if(s&&b.m==='backup'&&s.tfa&&s.tfa.on){const i=(s.tfa.codes||[]).indexOf(sha(normBackup(b.code)));if(i>=0){s.tfa.codes.splice(i,1);ok=true;how='backup code'}}
    else if(s&&b.m==='rec'&&s.rec){ok=sha(String(b.code||'').toUpperCase().replace(/[^A-Z0-9]/g,''))===s.rec;how='recovery key'}
    if(!ok||!isHex64(b.h)){const f=ok?{left:0}:fail(em);if(!ok)store.editAdmin(d=>store.auditLog(d,a,f.locked?`Password reset locked for ${f.mins} minutes after too many wrong codes`:'Wrong code in “Forgot password”',em));return{error:ok?'bad':'wrong',left:f.left,locked:f.locked,mins:f.mins}}
    s.ph=hashPw(b.h);revokeOthers(a.id,null);clearLock(em);
    store.editAdmin(d=>{const x=d.admins.find(z=>z.id===a.id);if(x){x.mustChange=false;x.pwAt=Date.now()}(d.pwreq||[]).forEach(r=>{if(r.adminId===a.id&&r.status==='open'){r.status='done';r.doneBy='self';r.doneAt=Date.now()}});store.auditLog(d,a,`Reset own password using a ${how} (signed out on all devices)`)});
    return{ok:true}};
  H.pwreq=b=>{const em=String(b.email||'').trim().toLowerCase(),a=byEmail(em);
    if(a&&a.status==='active')store.editAdmin(d=>{d.pwreq=d.pwreq||[];if(!d.pwreq.some(r=>r.adminId===a.id&&r.status==='open'))d.pwreq.unshift({id:'R'+crypto.randomBytes(5).toString('hex'),adminId:a.id,email:a.email,name:a.name,ts:Date.now(),status:'open'});store.auditLog(d,a,'Asked a Super Admin to reset the password')});
    return{ok:true}};/* same answer whether or not the email exists */

  /* the rest need a signed-in admin */
  const A={};
  A.verify=(b,ss)=>{const s=sec(ss.admin.id);if(b.h!==undefined&&!checkPw(b.h,s.ph))return{error:'password'};if(b.code!==undefined&&!(s.tfa&&totpOk(s.tfa.secret,b.code)))return{error:'code'};return{ok:true}};
  A.setpw=(b,ss)=>{if(!isHex64(b.h))return{error:'bad'};const me=ss.admin;
    if(!b.id||b.id===me.id){const s=sec(me.id);if(!me.mustChange&&!checkPw(b.cur,s.ph))return{error:'password'};if(checkPw(b.h,s.ph))return{error:'same'};
      s.ph=hashPw(b.h);revokeOthers(me.id,ss.h);store.editAdmin(d=>{const x=d.admins.find(z=>z.id===me.id);if(x){x.mustChange=false;x.pwAt=Date.now()}});return{ok:true}}
    if(!store.can(me,'team.manage'))return{error:'perm'};const t=store.findAdmin(b.id);if(t&&!canTouch(me,t))return{error:'perm'};
    const s=sec(b.id);s.ph=hashPw(b.h);revokeOthers(b.id,null);
    if(t)store.editAdmin(d=>{const x=d.admins.find(z=>z.id===b.id);if(x){x.mustChange=true;x.pwAt=Date.now()}(d.pwreq||[]).forEach(r=>{if(r.adminId===b.id&&r.status==='open'){r.status='done';r.doneBy=me.name;r.doneAt=Date.now()}})});
    if(t)clearLock(String(t.email||'').toLowerCase());return{ok:true}};
  A.tfa=(b,ss)=>{const me=ss.admin,s=sec(me.id);
    if(b.op==='on'){if(!/^[A-Z2-7]{16,64}$/.test(String(b.secret||''))||!totpOk(b.secret,b.code))return{error:'code'};if(!Array.isArray(b.codes)||!b.codes.every(isHex64))return{error:'bad'};
      s.tfa={on:true,secret:b.secret,codes:b.codes.slice(0,20),at:Date.now()};store.persist();store.editAdmin(d=>store.auditLog(d,me,'Turned on 2-step sign-in'));return{ok:true}}
    if(b.op==='off'){if(!checkPw(b.h,s.ph))return{error:'password'};if(!(s.tfa&&totpOk(s.tfa.secret,b.code)))return{error:'code'};if(settings().tfaRequired)return{error:'required'};
      s.tfa=null;store.persist();store.editAdmin(d=>store.auditLog(d,me,'Turned off 2-step sign-in'));return{ok:true}}
    if(b.op==='codes'){if(!(s.tfa&&totpOk(s.tfa.secret,b.code)))return{error:'code'};if(!Array.isArray(b.codes)||!b.codes.every(isHex64))return{error:'bad'};
      s.tfa.codes=b.codes.slice(0,20);store.persist();store.editAdmin(d=>store.auditLog(d,me,'Made new backup codes'));return{ok:true}}
    if(b.op==='reset'){if(!store.can(me,'team.manage'))return{error:'perm'};const t=store.findAdmin(b.id);if(!t||!canTouch(me,t))return{error:'perm'};
      const ts=sec(t.id);ts.tfa=null;store.persist();store.editAdmin(d=>store.auditLog(d,me,`Reset 2-step sign-in of admin ${t.name}`));return{ok:true}}
    return{error:'bad'}};
  A.rec=(b,ss)=>{const me=ss.admin,s=sec(me.id);if(!checkPw(b.h,s.ph))return{error:'password'};if(!isHex64(b.rec))return{error:'bad'};
    s.rec=b.rec;store.persist();store.editAdmin(d=>{const x=d.admins.find(z=>z.id===me.id);if(x)x.recAt=Date.now();store.auditLog(d,me,'Created a new recovery key')});return{ok:true}};
  A.signoutall=(b,ss)=>{revokeOthers(ss.admin.id,ss.h);store.editAdmin(d=>store.auditLog(d,ss.admin,'Signed out of all other devices'));return{ok:true}};
  A.me=(b,ss)=>({ok:true,id:ss.admin.id});

  /* first start: create the Super Admin from ADMIN_EMAIL / ADMIN_PASSWORD; move old browser-made hashes to the server-only part */
  function setup({email,password,name,log=console}){
    const d=store.adminDoc();let moved=0;
    for(const a of (d.admins||[])){const s=sec(a.id);if(isHex64(a.hash)&&!s.ph){s.ph=hashPw(a.hash);moved++}
      if(a.tfa&&a.tfa.secret&&!s.tfa){s.tfa={on:!!a.tfa.on,secret:a.tfa.secret,codes:a.tfa.codes||[],at:a.tfa.at||Date.now()};moved++}
      if(a.recHash&&!s.rec){s.rec=a.recHash;moved++}}
    if(moved||(d.admins||[]).some(a=>a.hash||a.tfa||a.recHash||a.sessV!=null)||d.lock)store.editAdmin(x=>{x.admins.forEach(a=>{delete a.hash;delete a.tfa;delete a.recHash;delete a.sessV});delete x.lock});
    if((store.adminDoc().admins||[]).length)return;
    email=String(email||'').trim().toLowerCase();if(!email||!password){log.warn('No admin account yet: set ADMIN_EMAIL and ADMIN_PASSWORD and restart to create the first Super Admin.');return}
    if(password.length<8)log.warn('ADMIN_PASSWORD is shorter than 8 characters. Choose a longer one.');
    const id='A'+crypto.randomBytes(5).toString('hex');sec(id).ph=hashPw(sha(password));
    store.editAdmin(x=>{x.admins.push({id,name:name||'Super Admin',email,role:'super',status:'active',created:Date.now(),mustChange:false})});log.log('Created the first Super Admin: '+email)}

  return{H,A,session,setup,hashPw,checkPw,totpOk,totpAt,COOKIE}
}
module.exports={createAuth,sha,hashPw,checkPw,totpOk,totpAt};
