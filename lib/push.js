'use strict';
const webpush=require('web-push');
const {rideAlerts,wantsAlert}=require('./shared');

// Accept browser push providers only. Do not turn user input into general server-side HTTP requests.
function readSubscription(s){
  if(!s||typeof s.endpoint!=='string'||s.endpoint.length>2048)return null;
  let url;
  try{url=new URL(s.endpoint)}catch{return null}
  const approved=['fcm.googleapis.com','updates.push.services.mozilla.com','web.push.apple.com'];
  if(url.protocol!=='https:'||url.port||url.username||url.password||url.hash||
    !(approved.includes(url.hostname)||url.hostname.endsWith('.push.apple.com')||url.hostname.endsWith('.notify.windows.com')))return null;
  const {p256dh,auth}=s.keys||{};
  if(typeof p256dh!=='string'||typeof auth!=='string'||!/^[\w-]{87}$/.test(p256dh)||!/^[\w-]{22}$/.test(auth))return null;
  return {endpoint:url.href,keys:{p256dh,auth}};
}
function createPush(store,send=webpush.sendNotification.bind(webpush)){
  function keys(){
    const state=store.S();
    if(!state.pushKeys){state.pushKeys=webpush.generateVAPIDKeys();store.persist()}
    return state.pushKeys;
  }
  function register(session,b,admin){
    if(!session)return {status:401};
    if(b.action==='config')return {status:200,publicKey:keys().publicKey};
    if(b.action==='off'){
      delete session.push;store.persist();
      return {status:200,enabled:false};
    }
    const sub=readSubscription(b.subscription);
    if(!sub||b.action!=='on')return {status:400};
    const records=admin?store.S().sess:store.S().phones;
    // One browser subscription per role type, tied to the current signed-in session.
    for(const entry of Object.values(records||{}))if(entry.push?.endpoint===sub.endpoint)delete entry.push;
    session.push=sub;store.persist();
    return {status:200,enabled:true};
  }
  async function deliver(session,alert,admin,user){
    const sub=session.push;
    const payload={kind:alert.kind,admin,body:user?.lang==='ur'?alert.bodyUr:alert.body,silent:user?.prefs?.sound===false};
    try{
      await send(sub,JSON.stringify(payload),{TTL:['request','offer'].includes(alert.kind)?45:300,
        urgency:'high',timeout:9000,vapidDetails:{...keys(),subject:process.env.VAPID_SUBJECT||'https://altamashabdulghaffar.github.io/Flycaro/'}});
      return true;
    }catch(e){
      if([404,410].includes(e.statusCode)&&session.push===sub){delete session.push;store.persist()}
      else console.warn('FlyCaro push delivery failed',Number(e.statusCode)||'network');
      return false;
    }
  }
  function dispatch(prev,db){
    const state=store.S(),now=Date.now(),tasks=[];
    const devices=Object.values(state.phones||{}).filter(s=>s.push&&s.until>now);
    const admins=Object.values(state.sess||{}).filter(s=>s.push&&s.exp>now);
    if(!devices.length&&!admins.length)return Promise.resolve();
    for(const alert of rideAlerts(prev,db)){
      if(alert.to==='@admin'){
        for(const ss of admins){
          const a=store.findAdmin(ss.id),idle=+store.adminDoc().settings?.sessionMin;
          if(!a||a.status!=='active'||(ss.v||0)!==(state.sec[ss.id]?.v||0)||!ss.rem&&idle>0&&now-(ss.seen||ss.ts)>idle*60000+60000)continue;
          const perm={sos:'safe.view',review:'drv.view',support:'sup.view',booking:'ride.view'}[alert.kind];
          if(perm&&store.can(a,perm))tasks.push(deliver(ss,alert,true,a));
        }
      }else for(const ss of devices){
        const user=db.users?.[ss.id];
        if(user&&ss.phone===user.phone&&wantsAlert(alert,user,db))tasks.push(deliver(ss,alert,false,user));
      }
    }
    return Promise.allSettled(tasks);
  }
  async function test(session,admin){
    if(!session?.push)return {status:409};
    const accepted=await deliver(session,{kind:'test',body:'FlyCaro server test notification.'},admin);
    return {status:accepted?200:502,accepted};
  }
  return {register,dispatch,test};
}
module.exports={createPush,readSubscription};
