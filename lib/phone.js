'use strict';
const {randomBytes,randomInt,createHash}=require('node:crypto');
const {PAX}=require('./store');
const token=()=>randomBytes(24).toString('hex');
const fingerprint=t=>createHash('sha256').update(t).digest('hex');
const digits=s=>String(s||'').replace(/\D/g,'');
const normalize=s=>digits(s).replace(/^(?:0092|92)?(3\d{9})$/,'0$1');
const role=u=>u.mode==='driver'||(!u.mode&&u.driver?.status)?'driver':'passenger';
const fail=(status,error)=>({status,error});
const cookie=req=>(/(?:^|;\s*)flycaro_phone=([a-f0-9]{48})(?:;|$)/.exec(req.headers.cookie||'')||[])[1];

function createPhone(store,env=process.env,request=fetch){
  const {TWILIO_ACCOUNT_SID:sid,TWILIO_AUTH_TOKEN:secret,TWILIO_VERIFY_SERVICE_SID:service}=env;
  const live=!!(sid&&secret&&service);
  const local=!sid&&!secret&&!service&&env.LOCAL_TEST_OTP==='1'&&env.HOST==='127.0.0.1'&&env.NODE_ENV!=='production'&&!env.RENDER;
  const pending=new Map(),cooldown=new Map();
  const users=()=>store.S().v[PAX]?.users||{};
  const sessions=()=>store.S().phones??={};
  function session(req){
    const t=cookie(req),ss=t&&sessions()[fingerprint(t)];
    const u=ss&&users()[ss.id];
    return u&&!u.suspended&&normalize(u.phone)===ss.phone&&ss.until>Date.now()?u:null;
  }
  function setSession(req,res,u){
    const t=cookie(req),value=u?token():'';
    if(t)delete sessions()[fingerprint(t)];
    for(const [k,x] of Object.entries(sessions()))if(x.until<Date.now())delete sessions()[k];
    if(u)sessions()[fingerprint(value)]={id:u.id,phone:normalize(u.phone),until:Date.now()+7*86400000};
    const secure=req.socket.encrypted||req.headers['x-forwarded-proto']==='https'||env.NODE_ENV==='production';
    res.setHeader('Set-Cookie','flycaro_phone='+value+'; HttpOnly; SameSite=Strict; Path=/; Max-Age='+(u?604800:0)+(secure?'; Secure':''));
    store.persist();
  }
  async function twilio(action,params){
    const r=await request('https://verify.twilio.com/v2/Services/'+encodeURIComponent(service)+'/'+action,{
      method:'POST',headers:{Authorization:'Basic '+Buffer.from(sid+':'+secret).toString('base64')},
      body:new URLSearchParams(params),signal:AbortSignal.timeout(12000)});
    if(r.status===404&&action==='VerificationCheck')return {};
    if(!r.ok)throw Error('SMS unavailable');
    return r.json();
  }
  const lookup=(phone,mode)=>Object.values(users()).find(u=>role(u)===mode&&normalize(u.phone)===phone);
  async function handle(action,b,req,res){
    if(action==='logout'){setSession(req,res,null);return {ok:true}}
    if(!live&&!local)return fail(503,'SMS verification is not configured. Contact the operator.');
    const now=Date.now();
    for(const [k,v] of pending)if(v.exp<now)pending.delete(k);
    for(const [k,v] of cooldown)if(v<now)cooldown.delete(k);
    if(action==='send'){
      const {purpose,mode}=b;
      if(!['signup','login','phone'].includes(purpose)||!['passenger','driver'].includes(mode))return fail(400,'Invalid request');
      let phone=normalize(b.phone);
      const current=session(req),byId=mode==='driver'&&purpose==='login'&&digits(b.phone).length===13;
      if(byId)phone=normalize(Object.values(users()).find(u=>role(u)===mode&&digits(u.cnic)===digits(b.phone))?.phone);
      if(!/^03\d{9}$/.test(phone))return fail(400,'Check your registered mobile number.');
      const found=lookup(phone,mode);
      if(purpose==='phone'&&(!current||role(current)!==mode))return fail(401,'Please sign in again.');
      if(purpose==='login'&&(!found||found.suspended))return fail(400,'Account unavailable. Check your number and role.');
      if(purpose!=='login'&&found)return fail(409,'Number already registered for this role.');
      if(cooldown.has(phone))return fail(429,'Wait 30 seconds before requesting another code.');
      cooldown.set(phone,now+30000);
      const id=token(),item={phone,mode,purpose,uid:purpose==='phone'?current.id:found?.id,exp:now+300000,tries:0};
      if(local)item.code=String(randomInt(100000,1000000));
      else{
        const sent=await twilio('Verifications',{To:'+92'+phone.slice(1),Channel:'sms'});
        if(!sent.sid||sent.status!=='pending')return fail(502,'SMS delivery failed.');
        item.sid=sent.sid;
      }
      pending.set(id,item);
      return {ok:true,id,display:byId?'03•• •••'+phone.slice(-4):phone,...(local?{testCode:item.code}:{})};
    }
    const item=pending.get(b.id);
    if(action!=='verify'||!item||item.busy||item.tries>=5||!/^\d{6}$/.test(b.code))return fail(400,'Invalid or expired code.');
    item.busy=true;item.tries++;
    let valid;
    try{valid=local?item.code===b.code:(await twilio('VerificationCheck',{VerificationSid:item.sid,Code:b.code})).status==='approved'}
    finally{item.busy=false}
    if(!valid||item.exp<Date.now())return fail(400,'Invalid or expired code.');
    pending.delete(b.id);
    const {uid,phone,mode,purpose}=item;
    let u=lookup(phone,mode);
    if(purpose==='login'){
      if(!u||u.id!==uid||u.suspended)return fail(403,'Account unavailable.');
    }else{
      if(u)return fail(409,'Number already registered.');
      if(purpose==='phone'){
        const me=session(req);
        if(!me||me.id!==uid)return fail(403,'Sign in again.');
        u={...me,phone,rev:(me.rev||0)+1};
      }else{
        const p=b.profile||{},name=String(p.name||'').trim(),gender=p.gender;
        if(!name||name.length>60||!['male','female'].includes(gender))return fail(400,'Check your name and gender.');
        u={id:randomBytes(12).toString('hex'),name,phone,mode,gender,created:now,rev:1,email:'',wallet:0,defPay:'cash',
          places:{home:null,work:null,fav:[]},prefs:{ride:true,offers:true,safety:true,autoShare:false},
          ref:'FlyCaro'+randomBytes(4).toString('hex').toUpperCase(),promos:mode==='driver'?[]:['WELCOME50'],area:'gulshan',dueFee:0};
        for(const key of ['cards','mobiles','contacts','trips','notifs','txs','tickets','promoUsed','communities','monthlyPosts','recents'])u[key]=[];
        if(mode==='driver'){
          const c=digits(p.cnic);
          if(c.length!==13||((+c.at(-1)%2===1)!==(gender==='male'))||Object.values(users()).some(x=>role(x)==='driver'&&digits(x.cnic)===c))return fail(409,'Check the driver CNIC.');
          u.cnic=c.slice(0,5)+'-'+c.slice(5,12)+'-'+c.slice(-1);
          u.city=String(p.city||'Karachi').slice(0,60);
          u.dvType=['go','comfort','xl','bike','rickshaw'].includes(p.veh)?p.veh:'go';
        }
      }
      store.write(PAX,{users:{[u.id]:u}},{admin:false});
    }
    setSession(req,res,u);return {ok:true,id:u.id};
  }
  function device(req){
    const u=session(req);
    return u?sessions()[fingerprint(cookie(req))]:null;
  }
  return {session,device,handle,local,live};
}
module.exports={createPhone,role};
