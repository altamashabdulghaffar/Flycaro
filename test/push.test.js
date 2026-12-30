'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const SH=require('../lib/shared'),{createPush,readSubscription}=require('../lib/push');
const sub={endpoint:'https://fcm.googleapis.com/fcm/send/fixture',keys:{auth:'a'.repeat(22),p256dh:'b'.repeat(87)}};
function fixture(){
  const state={phones:{passenger:{id:'p',until:Date.now()+50000,phone:'test'},driver:{id:'d',phone:'drv',until:Date.now()+50000}},
    sess:{admin:{id:'a',exp:Date.now()+50000,ts:Date.now()}},sec:{}};
  const store={S:()=>state,persist(){},findAdmin:()=>({status:'active'}),can:()=>true,adminDoc:()=>({})};
  const messages=[];
  const push=createPush(store,async(s,data)=>messages.push(JSON.parse(data)));
  const users={p:{id:'p',phone:'test'},d:{id:'d',phone:'drv',driver:{status:'approved',online:true,vehicle:{type:'car',cat:'go'}}}};
  const empty={users,market:{}};
  return {state,store,messages,push,users,empty};
}
test('Push requires a session, provider endpoint and opt-in and keeps VAPID private',()=>{
  const {state,push}=fixture(),p=state.phones.passenger;
  assert.equal(push.register(null,{action:'config'}).status,401);
  assert.equal(readSubscription({...sub,endpoint:'https://example.org/other'}),null);
  assert.equal(readSubscription({...sub,keys:{}}),null);
  const key=push.register(p,{action:'config'});
  assert.equal(key.publicKey,state.pushKeys.publicKey);
  assert.equal(key.privateKey,undefined);
  assert.equal(push.register(p,{action:'on',subscription:sub}).enabled,true);
  assert.equal(push.register(p,{action:'off'}).enabled,false);
  assert.equal(p.push,undefined);
});
test('Send only relevant and opted-in ride changes, no location, message or PIN in alerts',async()=>{
  const {state,push,users,empty,messages}=fixture();
  state.phones.driver.push=state.phones.passenger.push=sub;
  const req={pax:'p',status:'open',veh:'go',from:{en:'secret pickup'}};
  const db={users,market:{reqs:{t:req}}};
  await push.dispatch(empty,db);
  assert.deepEqual(messages.map(x=>x.kind),['request']);
  const ride={users,market:{reqs:{t:{...req,accDrv:'d',status:'accepted',pin:'5487'}},rides:{t:{phase:'arrived'}},chat:{t:[{id:'c',from:'d',text:'secret message'}]}}};
  await push.dispatch(db,ride);
  await push.dispatch(ride,ride);
  assert.deepEqual(messages.map(x=>x.kind),['request','accepted','arrived','chat']);
  assert.doesNotMatch(JSON.stringify(messages),/5487|secret/);
  users.p.prefs={ride:false};users.d.driver.online=false;
  await push.dispatch(empty,db);await push.dispatch(ride,{users,market:{...ride.market,rides:{t:{phase:'ongoing'}}}});
  assert.equal(messages.length,4);
});
test('SOS goes to active admin, expired sessions and invalid subscriptions are retired',async()=>{
  const {state,push,store,empty,messages}=fixture();
  state.sess.admin.push=sub;
  const sos={market:{sos:{s:{user:'p',status:'active'}}}};
  await push.dispatch(empty,sos);
  assert.equal(messages[0].kind,'sos');
  state.sess.admin.exp=0;
  await push.dispatch(empty,sos);
  assert.equal(messages.length,1);
  state.phones.passenger.push=sub;
  const expired=createPush(store,async()=>{throw {statusCode:410}});
  await expired.dispatch(sos,{users:empty.users,market:{sos:{s:{user:'p',status:'seen'}}}});
  assert.equal(state.phones.passenger.push,undefined);
});
test('Offers, support and driver approval are handled once per transition',()=>{
  const db={users:{d:{driver:{status:'pending'}}},market:{reqs:{t:{pax:'p',status:'open'}}}};
  const changed={users:{d:{driver:{status:'approved'}}},market:{...db.market,offers:{o:{req:'t',status:'sent'}},support:{p:{msgs:[{from:'a',id:'m'}]}}}};
  assert.deepEqual(SH.rideAlerts(db,changed).map(x=>x.kind),['offer','support','driver']);
  assert.deepEqual(SH.rideAlerts(changed,changed),[]);
});
test('Test push reports provider acceptance and stops after opt-out',async()=>{
  const {state,push,messages}=fixture(),p=state.phones.passenger;
  push.register(p,{action:'on',subscription:sub});
  assert.equal((await push.test(p,false)).accepted,true);
  assert.equal(messages[0].kind,'test');
  push.register(p,{action:'off'});
  assert.equal((await push.test(p,false)).status,409);
});
