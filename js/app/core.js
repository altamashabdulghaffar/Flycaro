'use strict';
/* ================= CORE ================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const T={}; const L=o=>Object.assign(T,o);
let LANG='en';
function t(k,v){
  const e=T[k]; if(!e) return k;
  let s=(LANG==='ur'&&e[1])?e[1]:e[0];
  if(v) for(const x in v){let val=v[x]; if(val&&typeof val==='object'&&!Array.isArray(val)) val=val[LANG]||val.en; s=s.split('{'+x+'}').join(val)}
  return s;
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10);
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
function hash(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const NUM=n=>Number(n).toLocaleString('en-US');
const money=n=>LANG==='ur'?NUM(Math.round(n))+' روپے':'Rs '+NUM(Math.round(n));
const r5=n=>Math.round(n/5)*5;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- storage ---------- */
const KEY='flycaro_pax_v1';
let DB=null;
try{DB=JSON.parse(FLYCARO_DATA.getItem(KEY)||'null')}catch(e){DB=null}
if(!DB||typeof DB!=='object'||!DB.users) DB={v:1,lang:null,theme:'system',users:{},session:null};
/* WARNING: changing this date clears the saved copy on every phone the next time the app opens (signed-in
   person, unsent changes). Shared data on the server is not affected; to clear that, use Admin → Settings → Data. */
const DATA_RESET='2026-10-08';
if(DB.reset!==DATA_RESET){DB={v:1,lang:DB.lang||null,theme:DB.theme||'system',users:{},session:null,gchat:{},market:{},reset:DATA_RESET};try{FLYCARO_DATA.setItem(KEY,JSON.stringify(DB));sessionStorage.removeItem('flycaro_tab_session')}catch(e){}}
/* one-time clean-up: remove demo accounts and their linked records; real accounts are always preserved */
const ACC_CLEAN='2026-11-14-real-only';
const isDemoAccount=u=>!!(u&&(u.demo||u.demoKey||u.demoDriver||u.demoBike));
function removeDemoAccounts(db){const us=db.users||{},gone=Object.keys(us).filter(id=>isDemoAccount(us[id]));
  if(gone.length){gone.forEach(id=>delete us[id]);
    const tied=(k,v)=>gone.includes(k)||(v&&typeof v==='object'&&(s=>gone.some(id=>s.includes(id)))(JSON.stringify(v)));
    /* a "collection" is an object without its own id whose values are records (e.g. market.routes, market.sos) — look inside it instead of judging it whole */
    const isColl=x=>x&&typeof x==='object'&&!Array.isArray(x)&&!('id' in x)&&Object.values(x).some(v=>v&&typeof v==='object');
    const prune=(c,d)=>{if(Array.isArray(c))return c.filter(x=>!tied('',x));Object.keys(c).forEach(k=>{const x=c[k];
      if(gone.includes(k)){delete c[k];return}
      if(Array.isArray(x)){c[k]=x.filter(y=>!tied('',y));return}
      if(isColl(x)&&d<3){prune(x,d+1);return}
      if(x&&typeof x==='object'&&tied(k,x))delete c[k]});return c};
    Object.keys(db).forEach(k=>{if(k!=='users'&&db[k]&&typeof db[k]==='object')db[k]=prune(db[k],0)});
    if(gone.includes(db.session))db.session=null}
  db.accClean=ACC_CLEAN;return gone}
if(DB.accClean!==ACC_CLEAN){const gone=removeDemoAccounts(DB);try{FLYCARO_DATA.setItem(KEY,JSON.stringify(DB));if(gone.includes(sessionStorage.getItem('flycaro_tab_session')))sessionStorage.removeItem('flycaro_tab_session');
  const ad=JSON.parse(FLYCARO_DATA.getItem('flycaro_admin_v1')||'null');if(ad&&gone.length){if(ad.notes)gone.forEach(id=>delete ad.notes[id]);if(Array.isArray(ad.patches))ad.patches=ad.patches.filter(p=>!gone.includes(p.user));FLYCARO_DATA.setItem('flycaro_admin_v1',JSON.stringify(ad))}}catch(e){}}
function purgeSimulatedData(db){let ch=false;for(const id in (db.users||{})){const u=db.users[id],c=u&&u.comm;if(!c)continue;for(const nid in (c.msgs||{})){const a=c.msgs[nid]||[],b=a.filter(m=>!m.from||String(m.from).startsWith('u:'));if(b.length!==a.length){c.msgs[nid]=b;ch=true}}for(const nid in (c.rides||{})){const a=c.rides[nid]||[],b=a.filter(r=>String(r.by||'').startsWith('u:'));if(b.length!==a.length){c.rides[nid]=b;ch=true}}}return ch}
if(purgeSimulatedData(DB)){try{FLYCARO_DATA.setItem(KEY,JSON.stringify(DB))}catch(e){}}
let saveT=null;
const SK='flycaro_tab_session';
try{const ss=sessionStorage.getItem(SK);if(ss&&DB.users[ss])DB.session=ss}catch(e){}
if(!DB.gchat)DB.gchat={};
function setSession(id){DB.session=id||null;try{id?sessionStorage.setItem(SK,id):sessionStorage.removeItem(SK)}catch(e){}}
function mergeChat(a,b){return FLYCARO_SHARED.mergeChats(a,b,300,x=>!x.from||(String(x.from).startsWith('u:')&&DB.users[String(x.from).slice(2)]))}
/* Move chats saved by older builds inside individual accounts into the one shared
   room store used by passengers and the Admin Panel. IDs prevent duplicates. */
function migrateCommunityChats(){if(DB.commChatSchema===2)return;DB.gchat=DB.gchat||{};for(const userId in DB.users){const u=DB.users[userId],rooms=u&&u.comm&&u.comm.msgs;if(!rooms)continue;for(const netId in rooms){const local=rooms[netId]||[],shared=DB.gchat[netId]||(DB.gchat[netId]=[]),seen=new Set(shared.map(m=>m.id)),keep=[];for(const raw of local){const real=raw&&raw.from&&(raw.from==='me'||raw.from==='admin'||String(raw.from).startsWith('u:'));if(!real){keep.push(raw);continue}const m=raw.from==='me'?{...raw,from:'u:'+userId,name:raw.name||u.name}:raw;if(!seen.has(m.id)){shared.push(m);seen.add(m.id)}}shared.sort((a,b)=>a.ts-b.ts);if(shared.length>300)shared.splice(0,shared.length-300);rooms[netId]=keep}}DB.commChatSchema=2;try{FLYCARO_DATA.setItem(KEY,JSON.stringify(DB))}catch(e){}}
migrateCommunityChats();
const DEL_USERS=new Set();
const ADMKEY='flycaro_admin_v1';
function readAdm(){try{return JSON.parse(FLYCARO_DATA.getItem(ADMKEY)||'null')||{}}catch(e){return{}}}
let ADM=readAdm();
/* ---- admin patches: every admin change is also stored in its own key and re-applied by the app, so a stale write can never erase it ---- */
/* same rules as the server: lib/shared.js */
const applyPatch=(db,p)=>FLYCARO_SHARED.applyAdminPatch(db,p);
function applyAdmPatches(){if(!ADM||!Array.isArray(ADM.patches))return false;let ch=false;for(const p of ADM.patches){try{if(applyPatch(DB,p))ch=true}catch(e){}}return ch}
function readDisk(){try{return JSON.parse(FLYCARO_DATA.getItem(KEY)||'null')}catch(e){return null}}
function saveNow(){
  clearTimeout(saveT);saveT=null;
  try{
    if(DB.lang)localStorage.setItem('flycaro_language',DB.lang);
    const disk=readDisk();
    if(disk&&disk.users){for(const id in disk.users){if(id!==DB.session&&!DEL_USERS.has(id)&&!isDemoAccount(disk.users[id]))DB.users[id]=disk.users[id]}DB.gchat=mergeChat(DB.gchat,disk.gchat);DB.market=mergeMarket(DB.market,disk.market)}
    if(disk){if('settings' in disk)DB.settings=disk.settings;if('admin' in disk)DB.admin=disk.admin}
    ADM=readAdm();applyAdmPatches();
    DEL_USERS.forEach(id=>delete DB.users[id]);if(DEL_USERS.size)DB.gone=[...new Set([...(DB.gone||[]),...DEL_USERS])].slice(-500);
    const u=U();if(u){u.rev=(u.rev||0)+1;u.lastSeen=Date.now()}
    try{FLYCARO_DATA.setItem(KEY,JSON.stringify(DB))}catch(err){compactDB();FLYCARO_DATA.setItem(KEY,JSON.stringify(DB));if(typeof S!=='undefined'&&!S.qWarn){S.qWarn=1;setTimeout(()=>toast(t('storage_full'),{icon:'alert'}),0)}}
  }catch(e){console.error('[save] Could not save:',e);if(typeof S!=='undefined'&&!S.qWarn){S.qWarn=1;setTimeout(()=>{try{toast(t('storage_full'),{icon:'alert'})}catch(_){}},0)}}
}
function compactDB(){for(const id in DB.users){const u=DB.users[id];if(u.notifs)u.notifs=u.notifs.slice(0,25);if(u.trips)u.trips=u.trips.filter((x,i)=>i<40||!['completed','cancelled'].includes(x.status));if(u.driver&&u.driver.history)u.driver.history=u.driver.history.slice(0,60);if(u.avatar&&u.avatar.length>120000)u.avatar=u.avatarS||null}for(const k in (DB.gchat||{}))DB.gchat[k]=DB.gchat[k].slice(-60);const M=DB.market||{};for(const k in (M.chat||{}))M.chat[k]=M.chat[k].slice(-30)}
function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,80)}
const U=()=>DB.session?DB.users[DB.session]||null:null;
/* live sync with other tabs / other logged-in users on this device */
window.addEventListener('storage',function onStore(e){
  /* another tab (or this tab's previous page while leaving) can write before all of this page's scripts have run */
  if(document.readyState==='loading'){addEventListener('DOMContentLoaded',()=>onStore(e),{once:true});return}
  if(e.key===ADMKEY){ADM=readAdm();applyCfg();const ch=applyAdmPatches();if(ch)save();if(typeof onRemoteSync==='function')onRemoteSync(false,true);if(typeof onMarketSync==='function')onMarketSync();render();return}
  if(e.key!==KEY||!e.newValue)return;let disk;try{disk=JSON.parse(e.newValue)}catch(_){return}if(!disk||!disk.users)return;
  const me=DB.session;
  const changedChat=JSON.stringify(DB.gchat)!==JSON.stringify(disk.gchat);
  const changedMarket=JSON.stringify(DB.market)!==JSON.stringify(disk.market);
  const adopted=!!me&&JSON.stringify(DB.users[me])!==JSON.stringify(disk.users[me]);
  if(me&&!adopted&&DB.users[me])disk.users[me]=DB.users[me];
  DB.users=disk.users;if(changedMarket)DB.market=disk.market||{};if(changedChat)DB.gchat=disk.gchat||{};
  if(me&&!DB.users[me]){setSession(null);reset('welcome');return}
  if('settings' in disk){DB.settings=disk.settings;applyCfg()}if('admin' in disk)DB.admin=disk.admin;
  if(applyAdmPatches())save();
  if(adopted){applyUserPrefs();applyTheme();if(isDriverMode()&&cur().n==='dpending'&&D()?.status==='approved')reset('dhome')}
  if(typeof onRemoteSync==='function')onRemoteSync(changedChat,adopted);
  if(changedMarket&&typeof onMarketSync==='function')onMarketSync();
});

/* ---------- icons ---------- */
const IC={
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
wallet:'<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><rect x="3" y="7.5" width="18" height="12" rx="3"/><path d="M16 13.5h2.5"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-3.6 3.7-5.5 7.5-5.5s6.7 1.9 7.5 5.5"/>',
users:'<circle cx="9" cy="8.5" r="3.3"/><path d="M2.8 19.5c.6-3.2 3-4.9 6.2-4.9s5.6 1.7 6.2 4.9"/><circle cx="17.2" cy="9.3" r="2.5"/><path d="M17.5 14.3c2.2.2 3.7 1.6 4.2 4"/>',
bell:'<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 21h4"/>',
shield:'<path d="M12 3l7.5 3v5.5c0 4.6-3 8-7.5 9.5-4.5-1.5-7.5-4.9-7.5-9.5V6z"/><path d="m8.8 12 2.3 2.3 4.2-4.6"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
flag:'<path d="M5 21V4"/><path d="M5 4.5h11l-2 3.5 2 3.5H5"/>',
car:'<path d="M5 16.5v2M19 16.5v2"/><path d="M3.5 16.5v-4l2-5a2 2 0 0 1 1.9-1.3h9.2a2 2 0 0 1 1.9 1.3l2 5v4z"/><path d="M3.5 12.5h17"/><circle cx="7.5" cy="14.6" r=".7"/><circle cx="16.5" cy="14.6" r=".7"/>',
bike:'<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M5.5 16.5 9 9h4l3 4.5h2.5"/><path d="M13 9l1.5-2.5H17"/><path d="M9 9H7"/>',
luggage:'<rect x="5" y="7" width="14" height="13" rx="3"/><path d="M9 7V4.5h6V7"/><path d="M9.5 11v5M14.5 11v5"/>',
route:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a3.5 3.5 0 0 1 0 7h-4a3.5 3.5 0 0 0 0 7h5.5"/>',
woman:'<circle cx="12" cy="8" r="4"/><path d="M12 12v9M8 17h8"/>',
crown:'<path d="M4 8l4 4 4-6 4 6 4-4-1.5 10h-13z"/>',
phone:'<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
msg:'<path d="M4 5.5h16v11H9.5L5 20v-3.5H4z"/>',
share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
chev:'<path d="m9 5 7 7-7 7"/>',
back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.6 7l2 1.2M17.4 15.8l2 1.2M4.6 17l2-1.2M17.4 8.2l2-1.2"/><circle cx="12" cy="12" r="7.2"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
lock:'<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
mail:'<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="m4 8 8 5.5L20 8"/>',
eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
eyeoff:'<path d="M3 3l18 18"/><path d="M10 6a9 9 0 0 1 2-.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3 3.8M6.5 7.5A17 17 0 0 0 2.5 12S6 18.5 12 18.5a9 9 0 0 0 3.5-.7"/>',
alert:'<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.2M12 17v.1"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>',
heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
gift:'<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3 9h18M12 9v11M12 9c-2.5 0-4.5-1-4.5-2.7S10 4 12 9c2-5 4.5-3.5 4.5-1.7S14.5 9 12 9z"/>',
help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1 1-1.1 1.8M12 16.5v.1"/>',
logout:'<path d="M10 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H10"/><path d="M15 8l4 4-4 4M19 12H9.5"/>',
trash:'<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5M14 11v5"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
camera:'<path d="M4 8.5h3l1.5-2.5h7L17 8.5h3v10H4z"/><circle cx="12" cy="13.5" r="3.3"/>',
card:'<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h3"/>',
cash:'<rect x="3" y="6.5" width="18" height="11" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 12h.1M17.5 12h.1"/>',
mobile:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
calendar:'<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16.5v3M17.5 18h3"/>',
swap:'<path d="M8 4v14M4.5 14.5 8 18l3.5-3.5M16 20V6M12.5 9.5 16 6l3.5 3.5"/>',
locate:'<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.8"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/>',
receipt:'<path d="M6 3.5h12v17l-2.5-1.7-1.8 1.7-1.7-1.7-1.7 1.7-1.8-1.7L6 20.5z"/><path d="M9 8.5h6M9 12h6"/>',
tag:'<path d="M3.5 12.5V4.5h8l9 9-8 8z"/><circle cx="8" cy="9" r="1.2"/>',
refresh:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4"/>',
send:'<path d="M20.5 3.5 10 14M20.5 3.5 14 20.5l-4-6.5-6.5-4z"/>',
nav:'<path d="M12 3l7 17-7-4-7 4z"/>',
book:'<path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M8 19.5a3 3 0 0 1 0-6h11"/>',
bolt:'<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z"/>',
seat:'<path d="M8 4h4l1 9h5a2 2 0 0 1 2 2v3H9a3.5 3.5 0 0 1-3.5-3.5z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2.5 1.5-2.5H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="11" r="1"/>',
dots:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
};
Object.assign(IC,{
ambulance:'<path d="M3 16.5V8a1.5 1.5 0 0 1 1.5-1.5H14v10"/><path d="M14 10h3.5l3.5 3.5v3H14"/><circle cx="7" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/><path d="M8.5 9.5v4M6.5 11.5h4"/>',
siren:'<path d="M6 18v-5a6 6 0 0 1 12 0v5"/><path d="M4 18h16v2.5H4z"/><path d="M12 3v2M4.2 6.2l1.4 1.4M19.8 6.2l-1.4 1.4"/><path d="M10 13a2 2 0 0 1 2-2"/>',
fire:'<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.3 2.3-5.4 3.6-7.8.6 1.6 1.6 2.6 2.6 3 .2-2.6 1.4-5 3.3-7 .4 3 4.5 5.8 4.5 11.1C19.5 18.3 16.1 21 12 21z"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
image:'<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m4 17 5-4.5 4 3.5 2.5-2 4.5 4"/>',
video:'<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10.5 5-3v9l-5-3"/>',
clip:'<path d="m20 11.5-7.8 7.8a5 5 0 0 1-7.1-7.1l8.2-8.2a3.4 3.4 0 0 1 4.8 4.8l-8.1 8.1a1.7 1.7 0 0 1-2.4-2.4l7.3-7.3"/>',
play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
pause:'<path d="M8 5.5v13M16 5.5v13" stroke-width="3.2"/>',
stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="2.5" fill="currentColor"/>',
grip:'<circle cx="9" cy="6" r="1.1"/><circle cx="15" cy="6" r="1.1"/><circle cx="9" cy="12" r="1.1"/><circle cx="15" cy="12" r="1.1"/><circle cx="9" cy="18" r="1.1"/><circle cx="15" cy="18" r="1.1"/>',
up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
wa:'<path d="M4 20l1.2-3.9A8.2 8.2 0 1 1 8.3 19z"/><path d="M9 8.8c0 3 2.6 5.9 5.8 6.2l1.4-1.4-2-1-1 .9c-1-.4-2-1.4-2.4-2.4l.9-1-1-2z"/>',
sms:'<path d="M4 5.5h16v11H9.5L5 20v-3.5H4z"/><path d="M8 10.5h.1M12 10.5h.1M16 10.5h.1"/>',
link:'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
live:'<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 16.2a6 6 0 0 0 0-8.4M5 5a10 10 0 0 0 0 14M19 19a10 10 0 0 0 0-14"/>',
sliders:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
repeat:'<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/>',
van:'<path d="M3 16.5V8.5A2.5 2.5 0 0 1 5.5 6H15l4.5 5v5.5z"/><path d="M3 11h16.5M9 6v5"/><circle cx="7" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/>',
chats:'<path d="M3.5 5h12v8.5H8L4.5 16.5v-3h-1z"/><path d="M18 9h2.5v8.5h-1v3L16 17.5H10v-1.5"/>',
userplus:'<circle cx="10" cy="8" r="4"/><path d="M3 20c.8-3.6 3.4-5.5 7-5.5 1.3 0 2.5.2 3.5.7M18.5 13v6M15.5 16h6"/>',
userminus:'<circle cx="10" cy="8" r="4"/><path d="M3 20c.8-3.6 3.4-5.5 7-5.5 1.3 0 2.5.2 3.5.7M15.5 16h6"/>',
more:'<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',
volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
micoff:'<path d="M3 3l18 18"/><path d="M9 9v2a3 3 0 0 0 5 2.2M15 10V6a3 3 0 0 0-5.8-1"/><path d="M5.5 11a6.5 6.5 0 0 0 10.4 5.2M18.5 11c0 .7-.1 1.3-.3 1.9M12 17.5V21"/>',
keypad:'<circle cx="6" cy="5" r="1.2"/><circle cx="12" cy="5" r="1.2"/><circle cx="18" cy="5" r="1.2"/><circle cx="6" cy="11" r="1.2"/><circle cx="12" cy="11" r="1.2"/><circle cx="18" cy="11" r="1.2"/><circle cx="6" cy="17" r="1.2"/><circle cx="12" cy="17" r="1.2"/><circle cx="18" cy="17" r="1.2"/>',
target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
ticket:'<path d="M3.5 8.5V6h17v2.5a2.5 2.5 0 0 0 0 5V16h-17v-2.5a2.5 2.5 0 0 0 0-5z"/><path d="M14 6v10" stroke-dasharray="1.5 2"/>',
grad:'<path d="m2.5 9 9.5-4.5L21.5 9 12 13.5z"/><path d="M6.5 11v4.5c1.5 1.4 3.4 2 5.5 2s4-.6 5.5-2V11M21.5 9v5"/>',
building:'<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M9 7.5h2M13 7.5h2M9 11h2M13 11h2M9 14.5h2M13 14.5h2M10.5 20.5v-3h3v3"/>',
school:'<path d="M3 20.5h18M5 20.5V10l7-5 7 5v10.5"/><path d="M10 20.5v-5h4v5M12 9.5v.1"/>',
bellring:'<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 21h4M3 8.5a8 8 0 0 1 2.5-4.5M21 8.5A8 8 0 0 0 18.5 4"/>',
snooze:'<circle cx="12" cy="13" r="7.5"/><path d="M9.5 10.5h5l-5 5h5M5 4 2.5 6.5M19 4l2.5 2.5"/>',
});
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${IC[n]||''}</svg>`;
const starSVG=`<svg viewBox="0 0 24 24" aria-hidden="true">${IC.star}</svg>`;
/* n may be null for someone with no ratings yet */
const stars=(n)=>`<span class="stars" role="img" aria-label="${typeof n==='number'?n.toFixed(1):esc(String(n==null?'':n))}">${starSVG}</span>`;

/* ---------- vehicle art ---------- */
/* side-view vehicle pictures for the vehicle cards (in FlyCaro colours) */
function art(kind,c='#B133FF'){
  const T='#1b1225',G='#BFE3FF',hl='rgba(255,255,255,.38)',dk='rgba(20,8,40,.22)';
  const wh=(x,r=9)=>`<circle cx="${x}" cy="45" r="${r}" fill="${T}"/><circle cx="${x}" cy="45" r="${r*.56}" fill="#CFC8DA"/><circle cx="${x}" cy="45" r="${r*.2}" fill="#8A8197"/>`;
  const lamp=(x,y)=>`<rect x="${x}" y="${y}" width="6" height="3.2" rx="1.6" fill="#FFE38A"/>`,tail=(x,y)=>`<rect x="${x}" y="${y}" width="3.2" height="4" rx="1.2" fill="#FF4D5E"/>`;
  let b='';
  if(kind==='bike'||kind==='scooty'){const sc=kind==='scooty';
    b=`<circle cx="25" cy="43" r="11.5" fill="none" stroke="${T}" stroke-width="5"/><circle cx="25" cy="43" r="4" fill="#8A8197"/><circle cx="95" cy="43" r="11.5" fill="none" stroke="${T}" stroke-width="5"/><circle cx="95" cy="43" r="4" fill="#8A8197"/>
     <path d="M95 43 86 22" stroke="${T}" stroke-width="3.6" stroke-linecap="round"/><path d="M82 20h10" stroke="${T}" stroke-width="3.4" stroke-linecap="round"/>
     ${sc?`<path d="M18 40c2-11 14-14 26-12l14 12H30z" fill="${c}"/><path d="M58 40 74 22h9l3 18z" fill="${c}"/>`:`<path d="M34 37 48 27h22l14 6-6 8H44z" fill="${c}"/><path d="M50 27 58 20h12l6 7z" fill="${c}"/><path d="M54 21h14" stroke="${hl}" stroke-width="2" stroke-linecap="round"/>`}
     <path d="M36 28h18l-2 5H38z" fill="${T}"/><path d="M30 42h18" stroke="#8A8197" stroke-width="3" stroke-linecap="round"/>
     <path d="M48 26c2-9 9-13 15-11l7 9-6 4-6-5-3 8z" fill="#6D28D9"/><path d="M60 30 70 24l12-1" stroke="#6D28D9" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M50 30 56 38 62 38" stroke="#3B2560" stroke-width="5" stroke-linecap="round" fill="none"/>
     <circle cx="64" cy="10.5" r="7" fill="#4C1D95"/><path d="M64 6.5h6a3 3 0 0 1 0 6h-6z" fill="#9FD3FF"/>`}
  else if(kind==='rick'){
    b=`<path d="M14 45V31c0-6 4-9 10-9h46l12 4c7 2 11 6 14 12l2 7z" fill="${c}"/><path d="M14 38h84v3H14z" fill="#FACC15"/><path d="M16 24c0-9 6-15 16-15h38c5 0 8 3 9 7l2 8z" fill="${T}"/><path d="M22 22v-7h22v7zM48 22v-7h20c3 0 5 2 6 4l1 3z" fill="#2E2440"/>
     <path d="M81 24 79 15c6 2 10 7 12 13z" fill="${G}"/><path d="M24 30h44" stroke="${hl}" stroke-width="2" stroke-linecap="round"/>${wh(32,8.5)}${wh(86,8)}${lamp(92,33)}`}
  else if(kind==='van'){
    b=`<path d="M6 45V24c0-5 3-7 8-8l14-1 6-7c2-2 4-3 7-3h54c6 0 9 3 11 8l6 14c2 1 4 3 4 6v12z" fill="${c}"/>
     <path d="M36 16l6-7h14v7zM60 9h14v7H60zM78 9h10c3 0 4 1 5 3l3 4H78z" fill="${G}"/><path d="M98 16 103 26H96z" fill="${G}"/><path d="M10 38h100v3H10z" fill="${dk}"/><path d="M58 18v20M76 18v20" stroke="${dk}" stroke-width="1.6"/>
     <path d="M14 20h88" stroke="${hl}" stroke-width="2" stroke-linecap="round"/>${wh(28,9.5)}${wh(94,9.5)}${lamp(108,30)}${tail(6,30)}`}
  else{const sedan=kind!=='hatch'&&kind!=='suv',suv=kind==='suv';
    const body=suv?'M8 45v-9c0-3 2-5 5-6l10-2 8-12c1-2 3-3 6-3h44c3 0 6 1 8 3l9 12 11 2c4 1 6 3 6 6v9z':sedan?'M6 45v-7c0-4 2-6 6-7l16-3 12-11c2-2 4-3 7-3h22c4 0 7 1 10 4l9 10 14 3c4 1 6 3 6 6v8z':'M10 45v-8c0-4 2-6 6-7l14-3 11-11c2-2 4-3 7-3h21c4 0 6 1 8 3l9 11 10 3c4 1 6 3 6 7v8z';
    const win=suv?'M36 27l6-11h20v11zM66 16h15c2 0 3 1 4 2l7 9H66z':sedan?'M42 28l9-9h12v9zM66 19h7c3 0 5 1 7 3l6 6H66z':'M44 27l8-9h10v9zM65 18h6c2 0 4 1 5 2l7 7H65z';
    b=`<path d="${body}" fill="${c}"/><path d="${win}" fill="${G}"/><path d="M10 40h92v3H10z" fill="${dk}"/><path d="M64 28v12" stroke="${dk}" stroke-width="1.6"/><path d="M30 29h54" stroke="${hl}" stroke-width="2" stroke-linecap="round"/>
     ${wh(31,suv?9.8:9)}${wh(93,suv?9.8:9)}${lamp(suv?104:sedan?100:94,34)}${tail(suv?8:sedan?6:10,34)}${sedan&&c===VEH.comfort.color?'<circle cx="106" cy="12" r="8" fill="#2563EB"/><path d="M106 6.5v11M101.2 9.2l9.6 5.6M101.2 14.8l9.6-5.6" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>':''}`}
  const offset=kind==='van'?34:kind==='rick'?37:kind==='bike'||kind==='scooty'?41:36;
  const width=kind==='bike'||kind==='scooty'?27:36;
  const x=kind==='rick'?43:kind==='bike'||kind==='scooty'?48:60;
  b+=`<g transform="translate(${x} ${offset})"><rect x="${-width/2}" y="-5.2" width="${width}" height="10.4" rx="2.6" fill="#5221ad"/><text direction="ltr" text-anchor="middle" y="3" fill="#fff" textLength="${width-4}" lengthAdjust="spacingAndGlyphs" style="font:italic 800 8.3px Arial,sans-serif">FlyCaro</text></g>`;
  return `<svg viewBox="0 0 120 60" width="100%" height="100%" role="img" aria-hidden="true"><ellipse cx="60" cy="56" rx="48" ry="3.2" fill="rgba(30,10,50,.16)"/>${b}</svg>`;
}

/* ---------- places (schematic Karachi, km grid) ---------- */
const PL={
gulshan:{x:19,y:10,en:'Gulshan-e-Iqbal',ur:'گلشنِ اقبال'},
north_naz:{x:9,y:6,en:'North Nazimabad',ur:'نارتھ ناظم آباد'},
nazimabad:{x:10.5,y:8.5,en:'Nazimabad',ur:'ناظم آباد'},
saddar:{x:11,y:17,en:'Saddar',ur:'صدر'},
empress:{x:11.5,y:16.4,en:'Empress Market',ur:'ایمپریس مارکیٹ'},
clifton:{x:10.5,y:22,en:'Clifton',ur:'کلفٹن'},
dha5:{x:14.5,y:24,en:'DHA Phase 5',ur:'ڈی ایچ اے فیز 5'},
seaview:{x:12,y:26,en:'Sea View',ur:'سی ویو'},
pechs:{x:14,y:14,en:'PECHS',ur:'پی ای سی ایچ ایس'},
bahadurabad:{x:15.5,y:12.6,en:'Bahadurabad',ur:'بہادر آباد'},
jauhar:{x:22,y:11.5,en:'Gulistan-e-Jauhar',ur:'گلستانِ جوہر'},
ku:{x:20.5,y:7.5,en:'Karachi University',ur:'جامعہ کراچی'},
airport:{x:22.5,y:16,en:'Jinnah Airport',ur:'جناح ایئرپورٹ'},
malir:{x:28,y:12.5,en:'Malir Cantt',ur:'ملیر کینٹ'},
korangi:{x:23.5,y:20.5,en:'Korangi',ur:'کورنگی'},
lucky_one:{x:16.8,y:10,en:'Lucky One Mall',ur:'لکی ون مال'},
dolmen:{x:10,y:23.3,en:'Dolmen Mall Clifton',ur:'ڈولمین مال کلفٹن'},
mazar:{x:11.8,y:15.2,en:'Mazar-e-Quaid',ur:'مزارِ قائد'},
tariq_road:{x:14.8,y:13.6,en:'Tariq Road',ur:'طارق روڈ'},
fb_area:{x:13.5,y:8.8,en:'Federal B Area',ur:'فیڈرل بی ایریا'},
port_grand:{x:10.2,y:18.8,en:'Port Grand',ur:'پورٹ گرینڈ'},
};
for(const k in PL) PL[k].id=k;
/* real coordinates of every known place — the whole app works on a Web Mercator grid (the same projection as Google Maps):
   x = 0.0099° lng steps east (≈ 1 km in Karachi), y = the same Mercator step south, so maps line up in every city */
const PL_LL={gulshan:[24.9210,67.0940],north_naz:[24.9425,67.0370],nazimabad:[24.9150,67.0330],saddar:[24.8546,67.0245],empress:[24.8611,67.0307],clifton:[24.8138,67.0300],dha5:[24.8010,67.0560],seaview:[24.7920,67.0420],pechs:[24.8710,67.0640],bahadurabad:[24.8820,67.0670],jauhar:[24.9180,67.1300],ku:[24.9420,67.1140],airport:[24.9008,67.1681],malir:[24.9480,67.2060],korangi:[24.8290,67.1260],lucky_one:[24.9325,67.0874],dolmen:[24.8020,67.0290],mazar:[24.8754,67.0400],tariq_road:[24.8720,67.0590],fb_area:[24.9300,67.0750],port_grand:[24.8430,66.9940]};
const MY=lat=>180/Math.PI*Math.log(Math.tan(Math.PI/4+lat*Math.PI/360)),MY0=MY(24.86);
const ll2xyRaw=(lat,lng)=>({x:11+(lng-67.0)/.0099,y:15-(MY(lat)-MY0)/.0099});
const ll2xy=(lat,lng)=>{const g=ll2xyRaw(lat,lng);return{x:+g.x.toFixed(3),y:+g.y.toFixed(3)}};
const xy2ll=(x,y)=>({lat:360/Math.PI*Math.atan(Math.exp((MY0-(y-15)*.0099)*Math.PI/180))-90,lng:67.0+(x-11)*.0099});
for(const k in PL){const ll=PL_LL[k];if(ll){const g=ll2xy(ll[0],ll[1]);PL[k].x=g.x;PL[k].y=g.y;PL[k].lat=ll[0];PL[k].lng=ll[1]}}
/* Pakistan-wide projected bounds (roughly 23.5–37.2 N, 60.7–77.9 E). */
const GX0=-700,GX1=1150,GY0=-1550,GY1=180;
const clampX=x=>clamp(x,GX0,GX1),clampY=y=>clamp(y,GY0,GY1);
const pn=p=>p?(LANG==='ur'?p.ur:p.en):'';
/* km between two grid points: one grid step is 0.0099° of longitude, i.e. 1.102·cos(latitude) km */
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)*1.10207*Math.cos(xy2ll(0,(a.y+b.y)/2).lat*Math.PI/180);
/* Google road geometry is cached; the straight-line estimate is used only as a clearly labelled
   distance fallback while a network route is loading, never as an address or location. */
const RT={};let RT_Q=0,RT_REN=0;
const ptLL=p=>p.lat!=null&&p.lng!=null?{lat:+p.lat,lng:+p.lng}:xy2ll(p.x,p.y);
function rtKey(pts){return pts.map(p=>{const l=ptLL(p);return l.lat.toFixed(4)+','+l.lng.toFixed(4)}).join(';')}
const netOK=()=>navigator.onLine!==false;
function rtArrived(){clearTimeout(RT_REN);RT_REN=setTimeout(()=>{try{if(typeof cur==='function'&&cur()&&!S.dlg){const a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'))return;render()}}catch(e){}},250)}
function realRoute(pts){
  if(!window.GMAPS_KEY||!pts||pts.length<2||pts.length>10||pts.some(p=>!p||p.x==null))return null;
  if(pts.every((p,i)=>!i||dist(p,pts[i-1])<.15))return null;
  const k=rtKey(pts),r=RT[k];
  /* traffic changes: a route older than 10 minutes is refreshed quietly while the old one stays on screen */
  if(r){if(r.st==='ok'){if(Date.now()-(r.at||0)>6e5&&!r.ref&&netOK()&&RT_Q<2){r.ref=1;rtFetch(pts,k)}return r}if(r.st!=='err'||Date.now()-(r.at||0)<120000)return null}
  if(!netOK()||RT_Q>=2)return null;
  RT[k]={st:'load',at:Date.now()};rtFetch(pts,k);
  return null}
function rtFetch(pts,k){const old=RT[k];RT_Q++;
  freeRoute(pts.map(ptLL)).then(ro=>{if(!ro)throw 0;const path=ro.pts.filter((q,i)=>i%Math.max(1,Math.ceil(ro.pts.length/240))===0||i===ro.pts.length-1).map(q=>ll2xy(q[0],q[1]));
    if(path.length<2)throw 0;path.unshift({x:pts[0].x,y:pts[0].y});path.push({x:pts[pts.length-1].x,y:pts[pts.length-1].y});
    RT[k]={st:'ok',path:simplifyPath(path),km:Math.max(.3,ro.m/1000),min:ro.s/60,at:Date.now()};rtArrived()}).catch(()=>{RT[k]=old&&old.st==='ok'?{...old,ref:0,at:Date.now()}:{st:'err',at:Date.now()}}).finally(()=>{RT_Q--})}
/* live ETA: a moving driver asks Google again only every 45 s or after 300 m, not on every GPS tick */
const LRT={};
function liveRoute(l,target){const tk=rtKey([target]),c=LRT[tk],now=Date.now(),busy=c&&RT[rtKey(c.pts)]&&RT[rtKey(c.pts)].st==='load';
  if(c&&(busy||now-c.at<45000&&dist(c.from,l)<.3)){const r=realRoute(c.pts);if(r||busy)return r}
  const pts=[{x:l.x,y:l.y,lat:l.lat,lng:l.lng},target];LRT[tk]={at:now,from:{x:l.x,y:l.y},pts};return realRoute(pts)||(c?realRoute(c.pts):null)}
/* Google Routes API (computeRoutes): real road route, distance and traffic-aware ETA. */
function gDecode(enc){const out=[];let i=0,lat=0,lng=0;while(i<enc.length){for(let k=0;k<2;k++){let b,sh=0,r=0;do{b=enc.charCodeAt(i++)-63;r|=(b&31)<<sh;sh+=5}while(b>=32);const d=r&1?~(r>>1):r>>1;if(k)lng+=d;else lat+=d}out.push([lat/1e5,lng/1e5])}return out}
function freeRoute(LLs){const W=l=>({location:{latLng:{latitude:+(+l.lat).toFixed(6),longitude:+(+l.lng).toFixed(6)}}});
  const body={origin:W(LLs[0]),destination:W(LLs[LLs.length-1]),intermediates:LLs.slice(1,-1).map(W),travelMode:'DRIVE',routingPreference:'TRAFFIC_AWARE',languageCode:'en',regionCode:'PK',units:'METRIC'};
  return fetchT('https://routes.googleapis.com/directions/v2:computeRoutes',12000,{method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':GMAPS_KEY,'X-Goog-FieldMask':'routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline'},body:JSON.stringify(body)})
    .then(r=>r.ok?r.json():null).then(j=>{const ro=j&&j.routes&&j.routes[0],enc=ro&&ro.polyline&&ro.polyline.encodedPolyline;if(!ro||!enc)return null;const pts=gDecode(enc);if(pts.length<2)return null;return{pts,m:ro.distanceMeters||0,s:parseFloat(ro.duration)||0}}).catch(()=>null)}
const roadKm=(a,b)=>{const r=RT[rtKey([a,b])];return r&&r.st==='ok'?Math.max(.6,r.km):Math.max(.6,dist(a,b)*1.35)};
function nearestPlace(pt,maxKm=99){let best=null,bd=1e9;for(const k in PL){const d=dist(pt,PL[k]);if(d<bd){bd=d;best=PL[k]}}return bd<=maxKm?best:null}
function pinPlace(x,y,name){const ll=xy2ll(x,y),label=name||t('addr_unavailable');return{id:'pin'+Math.round(x*100)+'_'+Math.round(y*100),x:+x.toFixed(3),y:+y.toFixed(3),lat:+ll.lat.toFixed(6),lng:+ll.lng.toFixed(6),en:label,ur:label,pin:1,addrUnavailable:!name}}
function samePlace(a,b){return a&&b&&dist(a,b)<.25}
const SEARCH_KEYS=p=>(p.en+' '+p.ur).toLowerCase();

/* ---------- vehicle categories ---------- */
const VEH={
bike:{en:'Bike',ur:'بائیک',seats:1,cap:1,base:35,km:17,min:90,eta:3,art:'bike',color:'#B133FF',sub:['Fastest, single rider','تیز ترین، ایک سوار']},
rickshaw:{en:'Rickshaw',ur:'رکشہ',seats:3,cap:2,base:50,km:25,min:120,eta:4,art:'rick',color:'#1E9E62',sub:['Affordable, 3 seats','کم خرچ، 3 سیٹیں']},
go:{en:'Go',ur:'گو',seats:4,cap:3,base:90,km:33,min:200,eta:4,art:'hatch',color:'#ECE8F2',sub:['Everyday hatchback','روزمرہ ہیچ بیک']},
comfort:{en:'Comfort AC',ur:'کمفرٹ اے سی',seats:4,cap:4,base:120,km:42,min:280,eta:5,art:'sedan',color:'#B133FF',sub:['Sedan with AC','اے سی والی سیڈان']},
xl:{en:'XL',ur:'ایکس ایل',seats:6,cap:9,base:170,km:54,min:400,eta:7,art:'van',color:'#5A2A86',sub:['6 seats, big luggage space','6 سیٹیں، سامان کی بڑی جگہ']},
};
/* vehicle photos for the Choose-a-ride cards (dark tile, looks the same in light and dark theme) */
const VASSET={bike:'assets/bike.webp?v=3',rickshaw:'assets/rickshaw.webp?v=3',go:'assets/mini.webp?v=3',comfort:'assets/ac.webp?v=3',xl:'assets/xl.webp?v=3'};
const vehPic=(k,women)=>`<img class="vehicle-photo" data-veh="${k}" src="${VASSET[k]||VASSET.go}" alt="" loading="lazy" decoding="async">`;
const VKEYS=Object.keys(VEH);
const vtOf=k=>k==='bike'?'bike':k==='rickshaw'?'rick':k==='xl'?'van':'car';
/* Only online drivers with a fresh GPS fix are shown. No decorative/fake vehicle positions. */
function nearVeh(p,k,n=8){if(!p||!DB||!DB.users)return[];const now=Date.now(),want=k&&vtOf(k);
  return Object.values(DB.users).filter(u=>{const d=u&&u.driver,l=u&&u.liveLoc;if(!d||d.status!=='approved'||!d.online||!l||now-(l.ts||u.lastSeen||0)>120000)return false;const vt=vtOf((d.vehicle||{}).cat||({bike:'bike',rickshaw:'rickshaw',van:'xl'}[(d.vehicle||{}).type]||'go'));return !want||vt===want})
    .map(u=>{const l=u.liveLoc,g=l.x!=null?l:ll2xy(l.lat,l.lng),v=u.driver.vehicle||{},cat=v.cat||({bike:'bike',rickshaw:'rickshaw',van:'xl'}[v.type]||'go');return{kind:'minicar',id:'livev'+u.id,vt:vtOf(cat),cat,sc:.86,x:g.x,y:g.y,a:isFinite(l.heading)?l.heading:0,live:1,photo:1}})
    .filter(v=>isFinite(v.x)&&isFinite(v.y)&&dist(v,p)<12).sort((a,b)=>dist(a,p)-dist(b,p)).slice(0,n)}
const vn=k=>LANG==='ur'?VEH[k].ur:VEH[k].en;
const LUG={s:1,m:2,l:3};
const lugUnits=l=>(l?(l.s||0)*1+(l.m||0)*2+(l.l||0)*3:0);
const lugCount=l=>l?(l.s||0)+(l.m||0)+(l.l||0):0;
function surge(ts=Date.now()){const sg=CFG().surge||{};if(sg.on===false)return 1;const h=new Date(ts).getHours();if((h>=8&&h<10)||(h>=17&&h<20))return +sg.peak||1.2;if(h<5)return +sg.night||1.15;return 1}
function fareCalc(k,km,ts,lug,dueFee=0){
  const v=VEH[k],s=surge(ts);
  const base=v.base,dist_=Math.round(v.km*km);
  let sub=Math.round(Math.max(v.min,base+dist_)*(((CFG().fareMult||{})[k])||1));
  const surgeAmt=Math.round(sub*(s-1));
  const luggage=Math.max(0,lugUnits(lug)-1)*20;
  const fee=CFG().bookingFee!=null?Math.max(0,Math.round(+CFG().bookingFee)||0):15;
  const total=r5(sub+surgeAmt+luggage+fee);
  return{base,dist:dist_,minTop:Math.max(0,sub-base-dist_),surgeAmt,surgeX:s,luggage,fee,due:dueFee,total:total+dueFee,sub:total};
}
function tripMin(km,ts=Date.now()){return Math.max(4,Math.round(km*(surge(ts)>1?3:2.4)+2))}

/* ---------- drivers ---------- */
const DRV=[
{id:'d1',en:'Ahmed Raza',ur:'احمد رضا',cat:'comfort',car:'Toyota Corolla',plate:'BKL-482',col:['White','سفید'],r:4.9,n:3120,y:5,g:'m'},
{id:'d2',en:'Imran Qureshi',ur:'عمران قریشی',cat:'go',car:'Suzuki Cultus',plate:'AVM-217',col:['Silver','سلور'],r:4.8,n:2410,y:4,g:'m'},
{id:'d3',en:'Bilal Hussain',ur:'بلال حسین',cat:'bike',car:'Honda CG 125',plate:'KQ-4471',col:['Red','سرخ'],r:4.9,n:5230,y:6,g:'m'},
{id:'d4',en:'Saeed Akhtar',ur:'سعید اختر',cat:'rickshaw',car:'Auto Rickshaw',plate:'KHR-908',col:['Green','سبز'],r:4.7,n:1890,y:7,g:'m'},
{id:'d5',en:'Faisal Mehmood',ur:'فیصل محمود',cat:'xl',car:'Toyota Hiace',plate:'BXT-733',col:['White','سفید'],r:4.8,n:1560,y:8,g:'m'},
{id:'d6',en:'Kamran Ali',ur:'کامران علی',cat:'comfort',car:'Honda City',plate:'BMD-105',col:['Grey','گرے'],r:4.9,n:2760,y:5,g:'m'},
{id:'d7',en:'Nadeem Shah',ur:'ندیم شاہ',cat:'go',car:'Suzuki Alto',plate:'AXB-664',col:['White','سفید'],r:4.7,n:1320,y:3,g:'m'},
{id:'d8',en:'Waqas Ahmed',ur:'وقاص احمد',cat:'bike',car:'Yamaha YBR 125',plate:'KZ-9012',col:['Blue','نیلا'],r:4.8,n:3980,y:4,g:'m'},
{id:'d9',en:'Rashid Baig',ur:'راشد بیگ',cat:'rickshaw',car:'Auto Rickshaw',plate:'KHT-341',col:['Green','سبز'],r:4.6,n:2210,y:9,g:'m'},
{id:'d10',en:'Tariq Mehdi',ur:'طارق مہدی',cat:'xl',car:'Toyota Grand Cabin',plate:'BWZ-570',col:['Silver','سلور'],r:4.9,n:980,y:6,g:'m'},
{id:'d11',en:'Shoaib Anwar',ur:'شعیب انور',cat:'comfort',car:'Toyota Yaris',plate:'BNH-829',col:['Black','سیاہ'],r:4.8,n:1740,y:3,g:'m'},
{id:'d12',en:'Zeeshan Malik',ur:'ذیشان ملک',cat:'go',car:'Suzuki Wagon R',plate:'AYC-390',col:['Blue','نیلا'],r:4.6,n:1120,y:2,g:'m'},
{id:'d13',en:'Sana Baig',ur:'ثنا بیگ',cat:'comfort',car:'Honda City',plate:'BWF-214',col:['White','سفید'],r:4.9,n:1480,y:3,g:'f'},
{id:'d14',en:'Mahnoor Ali',ur:'مہ نور علی',cat:'go',car:'Suzuki Cultus',plate:'AZR-608',col:['Grey','گرے'],r:4.8,n:1120,y:2,g:'f'},
{id:'d15',en:'Rabia Sheikh',ur:'رابعہ شیخ',cat:'bike',car:'Suzuki Scooty 110',plate:'KZ-7734',col:['Red','سرخ'],r:4.9,n:2340,y:4,g:'f'},
{id:'d16',en:'Hina Farooq',ur:'حنا فاروق',cat:'rickshaw',car:'Auto Rickshaw',plate:'KHR-552',col:['Green','سبز'],r:4.7,n:860,y:3,g:'f'},
{id:'d17',en:'Ayesha Noman',ur:'عائشہ نعمان',cat:'xl',car:'Toyota Hiace',plate:'BXT-901',col:['White','سفید'],r:4.9,n:640,y:5,g:'f'},
{id:'d18',en:'Fatima Siddiqui',ur:'فاطمہ صدیقی',cat:'comfort',car:'Toyota Yaris',plate:'BND-317',col:['Black','سیاہ'],r:5.0,n:520,y:2,g:'f'},
];
const dn=d=>d?(LANG==='ur'?d.ur:d.en):'';
const initials=n=>String(n||'?').trim().split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase();

/* ---------- phone / validation helpers ---------- */
function normPhone(p){let d=String(p||'').replace(/[^\d+]/g,'');if(d.startsWith('+92'))d='0'+d.slice(3);else if(d.startsWith('0092'))d='0'+d.slice(4);else if(d.startsWith('92')&&d.length===12)d='0'+d.slice(2);else if(/^3\d{9}$/.test(d))d='0'+d;return d}
const okPhone=p=>/^03\d{9}$/.test(normPhone(p));
const fmtPhone=p=>{const d=normPhone(p);return /^03\d{9}$/.test(d)?d.slice(0,4)+' '+d.slice(4):d};
const okEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
const okName=n=>String(n).trim().length>=3&&/\p{L}/u.test(n);
function luhn(n){let s=0,a=false;for(let i=n.length-1;i>=0;i--){let d=+n[i];if(a){d*=2;if(d>9)d-=9}s+=d;a=!a}return s%10===0}

/* ---------- dates ---------- */
function loc(){return LANG==='ur'?'ur-PK':'en-GB'}
function fmtDate(ts,o){try{return new Intl.DateTimeFormat(loc(),{timeZone:PK_TZ,...(o||{weekday:'short',day:'numeric',month:'short'})}).format(ts)}catch(e){return new Date(ts).toDateString()}}
const PK_TZ='Asia/Karachi';
function pkHour(ts=Date.now()){try{return(+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:PK_TZ}).format(ts))%24}catch(e){return new Date(ts).getHours()}}
function fmtTime(ts){try{return new Intl.DateTimeFormat(loc(),{hour:'numeric',minute:'2-digit',hour12:true,timeZone:PK_TZ}).format(ts)}catch(e){return new Date(ts).toLocaleTimeString()}}
const sameDay=(a,b)=>new Date(a).toDateString()===new Date(b).toDateString();
function dayLabel(ts){const n=Date.now();if(sameDay(ts,n))return t('today');if(sameDay(ts,n+864e5))return t('tomorrow');if(sameDay(ts,n-864e5))return t('yesterday');return fmtDate(ts)}
function whenLabel(ts){return dayLabel(ts)+' · '+fmtTime(ts)}
function localISO(ts){const d=new Date(ts);d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,16)}
function relTime(ts){const s=(Date.now()-ts)/1000;if(s<60)return t('just_now');if(s<3600)return t('m_ago',{n:Math.floor(s/60)});if(s<86400)return t('h_ago',{n:Math.floor(s/3600)});return dayLabel(ts)}
const durTxt=min=>{min=Math.round(min);if(min<60)return t('min_n',{n:min});const h=Math.floor(min/60),m=min%60;return m?t('hr_min',{h,m}):t('hr_n',{n:h})};

/* ---------- geometry / map ---------- */
const G=0.9; // street-grid spacing in km — routes snap onto these streets
const snapG=v=>Math.round(v/G)*G;
function simplifyPath(p){
  const out=[];
  for(const q of p){const l=out[out.length-1];if(l&&Math.abs(l.x-q.x)<1e-4&&Math.abs(l.y-q.y)<1e-4)continue;out.push({x:+q.x.toFixed(3),y:+q.y.toFixed(3)})}
  for(let i=out.length-2;i>=1;i--){const a=out[i-1],b=out[i],c=out[i+1];if((Math.abs(a.x-b.x)<1e-4&&Math.abs(b.x-c.x)<1e-4)||(Math.abs(a.y-b.y)<1e-4&&Math.abs(b.y-c.y)<1e-4))out.splice(i,1)}
  return out;
}
function roadPath(a,b,seed=0){
  if(dist(a,b)<.35)return[{x:a.x,y:a.y},{x:b.x,y:b.y}];
  const rr=realRoute([a,b]);if(rr)return rr.path.map(p=>({x:p.x,y:p.y}));
  const o=(hash(seed+'')%2)===0;
  const pts=o?[a,{x:a.x,y:snapG(a.y)},{x:snapG(b.x),y:snapG(a.y)},{x:snapG(b.x),y:b.y},b]
             :[a,{x:snapG(a.x),y:a.y},{x:snapG(a.x),y:snapG(b.y)},{x:b.x,y:snapG(b.y)},b];
  return simplifyPath(pts);
}
function routeWaypoints(from,stops,to){return[from,...(stops||[]),to]}
function routeKm(from,stops,to){const w=routeWaypoints(from,stops,to);const rr=realRoute(w);if(rr)return Math.max(.6,rr.km);let km=0;for(let i=1;i<w.length;i++)km+=roadKm(w[i-1],w[i]);return km}
function routePath(from,stops,to,seed){
  const w=routeWaypoints(from,stops,to);const rr=realRoute(w);if(rr)return rr.path.map(p=>({x:p.x,y:p.y}));let path=[];
  for(let i=1;i<w.length;i++){const seg=roadPath(w[i-1],w[i],seed+':'+i);path=path.length?path.concat(seg.slice(1)):seg}
  return path;
}
function polyLen(p){let l=0;for(let i=1;i<p.length;i++)l+=dist(p[i-1],p[i]);return l}
function pointAt(p,f){
  const tot=polyLen(p);if(tot===0)return{x:p[0].x,y:p[0].y,a:0};
  let d=clamp(f,0,1)*tot;
  for(let i=1;i<p.length;i++){const s=dist(p[i-1],p[i]);if(d<=s||i===p.length-1){const u=s?d/s:0;return{x:p[i-1].x+(p[i].x-p[i-1].x)*u,y:p[i-1].y+(p[i].y-p[i-1].y)*u,a:Math.atan2(p[i].y-p[i-1].y,p[i].x-p[i-1].x)*180/Math.PI}}d-=s}
  const l=p[p.length-1];return{x:l.x,y:l.y,a:0};
}
const ROADS=[
 [[8,19],[11,17],[11.8,15.2],[12.5,12],[13.5,8.8],[10.5,6.5],[9,3]],
 [[11,17],[13,15.2],[15.5,13.8],[18,14.6],[22.5,16],[28,13]],
 [[14,14],[16,11.8],[18.5,9.5],[20.5,7.5],[26,6]],
 [[10.5,20],[15,20.3],[23.5,20.5],[31,21]],
 [[3,5],[9,6],[13.5,8.8],[20.5,7.5],[30,7.5]],
 [[11,17],[10,20],[10.5,22],[14.5,24],[12,26]],
 [[15.5,13.8],[19,10],[22,11.5],[28,12.5]],
 [[22.5,16],[23.5,20.5]],
 [[9,6],[10.5,8.5],[14,14]],
];
const HWY=[1,4]; // Shahrah-e-Faisal & University Road drawn as highways
const COAST='-60,17.5 3,17.5 6,19 7.6,21 8.6,23.5 8.6,25.2 10.5,27.6 13,28.6 17,29.6 24,30.4 60,31 60,80 -60,80';
const PARKS=['10.6,17.4 12.2,17.4 12.2,18.5 10.6,18.5','16.4,15.5 18.6,15.5 18.6,16.9 16.4,16.9','24.5,8.2 27.1,8.2 27.1,9.8 24.5,9.8','11.4,10.4 12.9,10.4 12.9,11.6 11.4,11.6','19.3,6.4 21.8,6.2 22.1,8.4 19.6,8.6','13.2,25 15.6,25.3 15.4,26.4 13,26.1','20,12.4 21.2,12.4 21.2,13.3 20,13.3','8.7,7.1 9.6,7.1 9.6,7.9 8.7,7.9'];
const MAPLBL=['north_naz','saddar','clifton','dha5','gulshan','airport','malir','korangi','ku','pechs'];
// Moving map symbols rotate with the vehicle. Keep the name level below them.
const fleetLabel='<g transform="translate(0 24)" pointer-events="none"><rect x="-20" y="-6" width="40" height="12" rx="6" fill="#381577" stroke="#fff" stroke-width=".8"/><text direction="ltr" text-anchor="middle" y="3" fill="#fff" style="font:italic 700 9px Arial,sans-serif">FlyCaro</text></g>';
function mkMark(m,k){
  const s=`transform="translate(${m.x} ${m.y}) scale(${k*(m.sc||1)})"`;
  switch(m.kind){
    case 'from':return `<g ${s}><circle r="15" fill="#0B9A68" opacity=".16"/><circle r="8" fill="#fff" stroke="#0B9A68" stroke-width="5"/></g>`;
    case 'to':return `<g ${s}><path d="M0 0c-8-8-12-12-12-18a12 12 0 0 1 24 0c0 6-4 10-12 18z" fill="#15101E" stroke="#fff" stroke-width="2.5"/><rect x="-4.5" y="-22.5" width="9" height="9" rx="2" fill="#fff"/></g>`;
    case 'stop':return `<g ${s}><circle r="11" fill="#fff"/><circle r="9" fill="#9B30FF"/><text y="3.6" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Outfit,sans-serif">${m.n||''}</text></g>`;
    case 'me':return `<g ${s}><circle class="pulse" r="12" fill="#9B30FF"/><circle r="8" fill="#9B30FF" stroke="#fff" stroke-width="3.5"/></g>`;
    case 'sos':return `<g ${s}><circle class="pulse" r="16" fill="#E0344B"/><circle r="9" fill="#E0344B" stroke="#fff" stroke-width="3.5"/></g>`;
    case 'pin':return `<g ${s}><path d="M0 0c-9-9-11-13-11-19a11 11 0 0 1 22 0c0 6-2 10-11 19z" fill="#9B30FF" stroke="#fff" stroke-width="2.5"/><circle cy="-19" r="4.5" fill="#fff"/></g>`;
    case 'dot':return `<g ${s}><circle r="5" fill="#9B30FF" stroke="#fff" stroke-width="2"/></g>`;
    case 'car':return `<g id="${m.id||'carg'}" transform="translate(${m.x} ${m.y})"><g transform="scale(${k})"><g id="${(m.id||'carg')}r" transform="rotate(${(m.a||0)+90})"><circle r="16" fill="#9B30FF" opacity=".18"/><rect x="-7" y="-12" width="14" height="24" rx="5" fill="#fff" stroke="#9B30FF" stroke-width="2.5"/><rect x="-5" y="-7" width="10" height="5" rx="1.5" fill="#9B30FF"/><rect x="-5" y="4" width="10" height="3.5" rx="1.2" fill="#C9B3EA"/></g>${fleetLabel}</g></g>`;
    case 'minicar':{const vk=m.cat&&VASSET[m.cat]?m.cat:({bike:'bike',rick:'rickshaw',van:'xl'}[m.vt]||'go');if(m.photo&&VASSET[vk]){const id0=m.id?`id="${m.id}"`:'',col={bike:'#16A34A',rickshaw:'#F59E0B',xl:'#2563EB',comfort:'#7C3AED',go:'#7C3AED'}[vk]||'#7C3AED';
        return `<g ${id0} data-k="${k*(m.sc||1)}" ${s}><g><ellipse cy="13" rx="17" ry="5" fill="rgba(20,10,40,.18)"/><rect x="-23" y="-18" width="46" height="34" rx="11" fill="#fff" stroke="${col}" stroke-width="2.2"/><image href="${VASSET[vk]}" x="-20" y="-15" width="40" height="27" preserveAspectRatio="xMidYMid meet"/><circle cx="18" cy="-13" r="4.2" fill="#22C55E" stroke="#fff" stroke-width="2"/></g></g>`}
      const id1=m.id?`id="${m.id}"`:'',id2=m.id?`id="${m.id}r"`:'',rot=(m.a||0)+90,sh='<ellipse cx="1.6" cy="2.2" rx="8.5" ry="15" fill="rgba(20,10,40,.22)"/>';
      if(m.vt==='bike')return `<g ${id1} data-k="${k}" ${s}><g ${id2} transform="rotate(${rot})"><ellipse cx="1.4" cy="2" rx="5.5" ry="13" fill="rgba(20,10,40,.22)"/><rect x="-1.6" y="-14" width="3.2" height="6" rx="1.4" fill="#1b1225"/><rect x="-1.6" y="8" width="3.2" height="6" rx="1.4" fill="#1b1225"/><rect x="-2.6" y="-9" width="5.2" height="18" rx="2.6" fill="#2a2035"/><path d="M-7 -8.5h14" stroke="#1b1225" stroke-width="2" stroke-linecap="round"/><ellipse cy="1" rx="6.2" ry="4.6" fill="#7C3AED" stroke="#fff" stroke-width="1"/><circle cy="-2.6" r="3.9" fill="#4C1D95" stroke="#fff" stroke-width="1.1"/><path d="M-2.2 -4.4a3 3 0 0 1 4.4 0" stroke="#C4B5FD" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>${fleetLabel}</g>`;
      if(m.vt==='rick')return `<g ${id1} data-k="${k}" ${s}><g ${id2} transform="rotate(${rot})">${sh}<path d="M0 -14.5 L6.2 -8.5 L7.4 11 Q7.4 14.6 4 14.6 L-4 14.6 Q-7.4 14.6 -7.4 11 L-6.2 -8.5 Z" fill="#7C3AED" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/><rect x="-6" y="-5.5" width="12" height="17.5" rx="3.2" fill="#1b1225"/><rect x="-4.6" y="-4" width="9.2" height="14.5" rx="2.4" fill="#2b2238"/><path d="M-4.2 -9.5 L4.2 -9.5 L5.4 -6.6 L-5.4 -6.6 Z" fill="#9FD3FF"/><rect x="-6.4" y="5" width="12.8" height="1.8" fill="#FACC15"/></g>${fleetLabel}</g>`;
      if(m.vt==='van')return `<g ${id1} data-k="${k}" ${s}><g ${id2} transform="rotate(${rot})"><ellipse cx="1.6" cy="2.2" rx="9.5" ry="18" fill="rgba(20,10,40,.22)"/><rect x="-9" y="-17.5" width="18" height="35" rx="5" fill="#5B21B6" stroke="#fff" stroke-width="1.3"/><path d="M-7 -13.5 Q0 -16 7 -13.5 L6.4 -9 L-6.4 -9 Z" fill="#9FD3FF"/><rect x="-6.8" y="-6.5" width="13.6" height="20" rx="2.5" fill="#6D28D9"/><rect x="-6.2" y="13.6" width="12.4" height="2.4" rx="1" fill="#9FD3FF" opacity=".8"/><circle cx="-6" cy="-16.2" r="1.2" fill="#FFE38A"/><circle cx="6" cy="-16.2" r="1.2" fill="#FFE38A"/></g>${fleetLabel}</g>`;
      return `<g ${id1} data-k="${k}" ${s}><g ${id2} transform="rotate(${rot})">${sh}<rect x="-8" y="-15" width="16" height="30" rx="6" fill="#7C3AED" stroke="#fff" stroke-width="1.3"/><path d="M-6.2 -9.5 Q0 -12 6.2 -9.5 L5.4 -4.6 L-5.4 -4.6 Z" fill="#9FD3FF"/><rect x="-5.4" y="-3.6" width="10.8" height="10" rx="2.4" fill="#8B5CF6"/><path d="M-5.6 8.4 L5.6 8.4 L5 11.6 Q0 13 -5 11.6 Z" fill="#9FD3FF" opacity=".85"/><circle cx="-5.2" cy="-13.4" r="1.3" fill="#FFE38A"/><circle cx="5.2" cy="-13.4" r="1.3" fill="#FFE38A"/><rect x="-9.6" y="-6.6" width="2" height="3" rx="1" fill="#5B21B6"/><rect x="7.6" y="-6.6" width="2" height="3" rx="1" fill="#5B21B6"/></g>${fleetLabel}</g>`}
    case 'minicar_old':if(m.vt==='bike')return `<g ${m.id?`id="${m.id}"`:''} data-k="${k}" ${s}><g ${m.id?`id="${m.id}r"`:''} transform="rotate(${(m.a||0)+90})"><rect x="-2.2" y="-7" width="4.4" height="14" rx="2.2" fill="#15101E" stroke="#fff" stroke-width="1.2"/><circle r="3" cy="-.5" fill="#F59E0B" stroke="#fff" stroke-width="1"/></g></g>`;
      if(m.vt==='rick')return `<g ${m.id?`id="${m.id}"`:''} data-k="${k}" ${s}><g ${m.id?`id="${m.id}r"`:''} transform="rotate(${(m.a||0)+90})"><path d="M0 -7.5 L5 -3 L5 6.5 L-5 6.5 L-5 -3 Z" fill="#16A34A" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><rect x="-4" y="-1" width="8" height="5" rx="1" fill="#FACC15"/></g></g>`;
      return `<g ${m.id?`id="${m.id}"`:''} data-k="${k}" ${s}><g ${m.id?`id="${m.id}r"`:''} transform="rotate(${(m.a||0)+90})"><rect x="-4.5" y="-7.5" width="9" height="15" rx="3.2" fill="#fff" stroke="#6D28D9" stroke-width="1.6"/><rect x="-3.2" y="-4.5" width="6.4" height="3" rx="1" fill="#6D28D9"/></g></g>`;
  }return '';
}
const BLOCKS=(()=>{
  const out=[];
  for(let gx=0;gx<34;gx+=G){
    for(let gy=0;gy<30;gy+=G){
      const h=hash(gx.toFixed(2)+':'+gy.toFixed(2)+':b');
      if(h%100<22)continue;
      // up to 2 buildings per block, kept inside the block so streets stay clear
      const n=1+(h%2);
      for(let q=0;q<n;q++){
        const hh=hash(h+':'+q);
        const w=.18+((hh%40)/40)*.28,ht=.18+((Math.floor(hh/41)%40)/40)*.28;
        const x=gx+.1+((hh%97)/97)*(G-.2-w),y=gy+.1+((Math.floor(hh/97)%97)/97)*(G-.2-ht);
        out.push({x:+x.toFixed(2),y:+y.toFixed(2),w:+w.toFixed(2),h:+ht.toFixed(2),alt:hh%3});
      }
    }
  }
  return out;
})();
/* ---- Google Maps basemap (Maps JavaScript API) under the SVG overlay ---- */
const isDarkUI=()=>{const th=document.documentElement.dataset.theme;return th?th==='dark':!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)};
const tilesOn=()=>netOK()&&CFG().realMap!==false;
/* night colours for the Google basemap (JSON styling works with the key alone, no Map ID needed) */
const GM_DARK=[{elementType:'geometry',stylers:[{color:'#1f1c29'}]},{elementType:'labels.text.fill',stylers:[{color:'#a9a3bb'}]},{elementType:'labels.text.stroke',stylers:[{color:'#17151f'}]},{featureType:'administrative',elementType:'geometry.stroke',stylers:[{color:'#3a3549'}]},{featureType:'poi',elementType:'geometry',stylers:[{color:'#26222f'}]},{featureType:'poi',elementType:'labels.text.fill',stylers:[{color:'#8f88a3'}]},{featureType:'poi.park',elementType:'geometry',stylers:[{color:'#1d2b26'}]},{featureType:'road',elementType:'geometry',stylers:[{color:'#363146'}]},{featureType:'road',elementType:'geometry.stroke',stylers:[{color:'#221f2c'}]},{featureType:'road.highway',elementType:'geometry',stylers:[{color:'#51476b'}]},{featureType:'road.highway',elementType:'labels.text.fill',stylers:[{color:'#ddd5ee'}]},{featureType:'transit',elementType:'geometry',stylers:[{color:'#2a2637'}]},{featureType:'water',elementType:'geometry',stylers:[{color:'#101b2c'}]},{featureType:'water',elementType:'labels.text.fill',stylers:[{color:'#506687'}]}];
const FM={st:'load',maps:{},watch:0};
const fmOn=()=>tilesOn()&&FM.st==='ok';
const fmStyle=()=>isDarkUI()?'d':'l';
const fmOpts=st=>({styles:st==='d'?GM_DARK:null,backgroundColor:st==='d'?'#1f1c29':'#eceae4'});
/* The app's grid is Web Mercator (1 step = 0.0099° lng), so one zoom value matches Google exactly in every city. */
function fmSync(el,svg,P){const r=el.getBoundingClientRect(),cw=r.width,ch=r.height;if(!cw||!ch)return;const vb=readVB(svg);if(!vb.w||!vb.h)return;
  const sc=Math.max(cw/vb.w,ch/vb.h),c=xy2ll(vb.x+vb.w/2,vb.y+vb.h/2),z=clamp(Math.log2(360*sc/(.0099*256)),3,21);
  P.map.moveCamera({center:{lat:c.lat,lng:c.lng},zoom:z})}
function fmScan(){/* Google Maps can finish loading (from cache) before the page's last scripts have run */
  if(document.readyState==='loading'){addEventListener('DOMContentLoaded',()=>fmQueue(),{once:true});return}
  if(!fmOn())return;let si=0;const st=fmStyle();
  document.querySelectorAll('.map').forEach(el=>{const svg=el.querySelector(':scope>svg');if(!svg)return;const key=el.dataset.static?'st'+(si++):(el.dataset.map||el.id||'m');let P=FM.maps[key];
    if(!P){const inner=document.createElement('div');inner.className='fmi';const m=new google.maps.Map(inner,{center:{lat:24.9,lng:67.07},zoom:13,disableDefaultUI:true,gestureHandling:'none',keyboardShortcuts:false,clickableIcons:false,isFractionalZoomEnabled:true,...fmOpts(st)});P=FM.maps[key]={inner,map:m,style:st,ok:0};m.addListener('tilesloaded',()=>{P.ok=1})}
    let u=el.querySelector(':scope>.fmu');if(!u){u=document.createElement('div');u.className='fmu';el.insertBefore(u,el.firstChild)}
    if(P.inner.parentNode!==u)u.appendChild(P.inner);el.classList.add('fm');if(P.style!==st){P.style=st;P.map.setOptions(fmOpts(st))}fmSync(el,svg,P)})}
let FMQ=0;const fmQueue=()=>{if(FMQ)return;FMQ=requestAnimationFrame(()=>{FMQ=0;fmScan()})};
function fmWatch(){if(FM.watch)return;FM.watch=1;new MutationObserver(ms=>{for(const m of ms){if(m.type==='attributes'){if(m.target.closest&&m.target.closest('.map')){fmQueue();return}continue}
    for(const n of m.addedNodes){if(n.nodeType===1&&!n.closest('.fmu')&&(n.matches('.map,svg')||n.querySelector('.map'))){fmQueue();return}}}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['viewBox']});window.addEventListener('resize',fmQueue)}
/* if Google cannot load (offline, key refused) the drawn SVG map stays on its own */
function fmFail(){FM.st='err';document.querySelectorAll('.map>.fmu').forEach(x=>x.remove());document.querySelectorAll('.map.fm').forEach(x=>x.classList.remove('fm'));FM.maps={};try{render()}catch(e){}}
document.addEventListener('gm-fail',fmFail);
function fmBoot(){GM.ready.then(ok=>{if(!ok||GM.st!=='ok')return fmFail();FM.st='ok';fmWatch();fmQueue();try{render()}catch(e){}})}setTimeout(fmBoot,0);
function mapView(o={}){const{pts=[],aspect=1.9,pad=.3,minW=7,fit=null}=o;if(fit)return fit;let xs=pts.map(p=>p.x),ys=pts.map(p=>p.y);if(!pts.length){xs=[3,30];ys=[2,29]}const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),w=Math.max((x1-x0)*(1+2*pad),(y1-y0)*(1+2*pad)*aspect,minW);return{x:(x0+x1)/2-w/2,y:(y0+y1)/2-w/aspect/2,w,h:w/aspect}}
function mapSVG(o={}){
  const{pts=[],route=null,done=null,marks=[],labels=MAPLBL,aspect=1.9,cw=400,pad=.3,minW=7,fit=null,extra='',id='mapsvg',flow=false}=o;
  const vb=mapView(o);
  const k=vb.w/cw;
  const poly=p=>p.map(q=>(+q.x.toFixed(3))+','+(+q.y.toFixed(3))).join(' ');
  const inV=(x,y,m=1)=>x>=vb.x-m&&x<=vb.x+vb.w+m&&y>=vb.y-m&&y<=vb.y+vb.h+m;
  let s=`<svg viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" id="${id}" role="img" aria-label="${esc(t('map'))}">`;
  if(!fmOn())s+=`<rect x="${vb.x-60}" y="${vb.y-60}" width="${vb.w+120}" height="${vb.h+120}" fill="var(--land)"/>`;
  if(route){s+=`<polyline points="${poly(route)}" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" opacity=".95"/><polyline points="${poly(route)}" fill="none" stroke="#9B30FF" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
    if(flow)s+=`<polyline class="routeflow" points="${poly(route)}" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="4 20" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" opacity=".85"/>`}
  if(done&&done.length>1){s+=`<polyline id="doneline" points="${poly(done)}" fill="none" stroke="#4C1D95" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`}
  s+=extra;marks.forEach(m=>{s+=mkMark(m,k)});
  return s+'</svg>';
}
/* interactive maps: pan (drag / 1 finger), zoom (wheel, pinch, buttons), recenter */
const MAPS={};
function mapSig(o){return hash(JSON.stringify([(o.pts||[]).map(p=>[+p.x.toFixed(2),+p.y.toFixed(2)]),(o.marks||[]).filter(m=>m.kind!=='car'&&m.kind!=='minicar').map(m=>[m.kind,+m.x.toFixed(2),+m.y.toFixed(2),m.n||0])]))}
let MAP_AUTO=0;
function mapBox(o,cls='',style='',key=null){
  if(!key){const k='s'+(++MAP_AUTO%500);MAPS[k]={o,sig:0,vb:null,st:1};return `<div class="map static ${cls}" style="${style}" data-map="${k}" data-static="1" data-sig="st${mapSig(o)}${LANG}${isDarkUI()?'d':'l'}${fmOn()?'f':'n'}">${mapSVG(o)}</div>`}
  const sig=mapSig(o),prev=MAPS[key];
  const keep=prev&&prev.sig===sig&&prev.vb;
  MAPS[key]={o,sig,vb:keep?prev.vb:null};
  const oo=keep?{...o,fit:prev.vb}:o,vb=mapView(oo),svg=mapSVG(oo);
  return `<div class="map grab ${cls}" style="${style}" data-map="${key}" data-sig="${key}${sig}${LANG}${isDarkUI()?'d':'l'}${fmOn()?'f':'n'}">${svg}<div class="mapctl"><button data-a="mapZoom" data-k="${key}" data-v="1" aria-label="${esc(t('zoom_in'))}">${ic('plus','sm')}</button><button data-a="mapZoom" data-k="${key}" data-v="-1" aria-label="${esc(t('zoom_out'))}">${ic('minus','sm')}</button></div></div>`;
}
function readVB(svg){const v=svg.getAttribute('viewBox').split(/\s+/).map(Number);return{x:v[0],y:v[1],w:v[2],h:v[3]}}
function setVB(svg,v){svg.setAttribute('viewBox',`${v.x} ${v.y} ${v.w} ${v.h}`)}
function mapRedraw(key){
  const M=MAPS[key],el=$(`.map[data-map="${key}"]`);if(!M||!el)return;
  const svg=el.querySelector('svg');if(!svg)return;const vb=readVB(svg);M.vb=vb;
  const tmp=document.createElement('div');tmp.innerHTML=mapSVG({...M.o,fit:vb});svg.replaceWith(tmp.firstChild);
  fmQueue();
  if(M.onRedraw)M.onRedraw();
}
/* Keep GPS vehicles moving even when the map's static route/view signature did not change. */
function syncDynamicMarkers(root=document){
  root.querySelectorAll('.map[data-map]').forEach(box=>{const key=box.dataset.map,M=MAPS[key],svg=box.querySelector('svg');if(!M||!svg)return;
    const marks=(M.o.marks||[]).filter(m=>(m.kind==='car'||m.kind==='minicar')&&m.id);let missing=false;
    marks.forEach(m=>{const id=String(m.id),el=svg.querySelector('#'+(window.CSS&&CSS.escape?CSS.escape(id):id));if(!el){missing=true;return}const k=el.dataset.k||1,rot=svg.querySelector('#'+(window.CSS&&CSS.escape?CSS.escape(id+'r'):id+'r')),to={x:+m.x||0,y:+m.y||0,a:+m.a||0},from=el._shown;
      const paint=p=>{el.setAttribute('transform',`translate(${p.x} ${p.y}) scale(${k})`);if(rot)rot.setAttribute('transform',`rotate(${p.a+90})`);el._shown=p};
      if(!from){paint(to);return}cancelAnimationFrame(el._moveFrame);const da=((to.a-from.a+540)%360)-180,start=performance.now(),dur=850;
      const move=now=>{const q=Math.min(1,(now-start)/dur),ease=1-Math.pow(1-q,3);paint({x:from.x+(to.x-from.x)*ease,y:from.y+(to.y-from.y)*ease,a:from.a+da*ease});if(q<1)el._moveFrame=requestAnimationFrame(move)};el._moveFrame=requestAnimationFrame(move)});
    if(missing)mapRedraw(key)
  })
}
function zoomMap(key,f,cx,cy){
  const el=$(`.map[data-map="${key}"]`);if(!el)return;const svg=el.querySelector('svg');const v=readVB(svg);
  const nw=clamp(v.w*f,.6,60);const r=nw/v.w;const ax=cx==null?v.x+v.w/2:cx,ay=cy==null?v.y+v.h/2:cy;
  const nv={x:ax-(ax-v.x)*r,y:ay-(ay-v.y)*r,w:nw,h:v.h*r};setVB(svg,nv);
  clearTimeout(el._rt);el._rt=setTimeout(()=>mapRedraw(key),160);
}
function svgPt(svg,cx,cy){const pt=svg.createSVGPoint();pt.x=cx;pt.y=cy;return pt.matrixTransform(svg.getScreenCTM().inverse())}
function fitMapEl(el){
  const key=el.dataset.map,M=MAPS[key];if(!M)return;const w=el.clientWidth,h=el.clientHeight;if(w<20||h<20)return;
  const asp=w/h,o=M.o;if(Math.abs((o.cw||400)-w)<16&&Math.abs((o.aspect||1.9)-asp)<.05)return;
  M.o={...o,cw:w,aspect:asp};
  let fit=null;if(M.vb){const cx=M.vb.x+M.vb.w/2,cy=M.vb.y+M.vb.h/2;fit={x:cx-M.vb.w/2,y:cy-M.vb.w/asp/2,w:M.vb.w,h:M.vb.w/asp};M.vb=fit}
  const svg=el.querySelector('svg');if(!svg)return;const oo=fit?{...M.o,fit}:M.o,tmp=document.createElement('div');tmp.innerHTML=mapSVG(oo);svg.replaceWith(tmp.firstChild);fmQueue();if(M.onRedraw)M.onRedraw();
}
let mapRz=null;window.addEventListener('resize',()=>{clearTimeout(mapRz);mapRz=setTimeout(()=>$$('.map[data-map]').forEach(fitMapEl),120)});
function mountMaps(root=document){
  $$('.map[data-map]',root).forEach(el=>{
    fitMapEl(el);
    if(el._bound||el.dataset.static)return;el._bound=1;const key=el.dataset.map;const ptrs=new Map();let st=null;
    el.addEventListener('pointerdown',e=>{if(e.target.closest('.mapctl'))return;el.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
      const svg=el.querySelector('svg');st={vb:readVB(svg),pts:new Map(ptrs),moved:0};el.classList.add('grabbing');el.dataset.dragged='';});
    el.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId)||!st)return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
      const svg=el.querySelector('svg');const r=el.getBoundingClientRect();const sc=Math.max(st.vb.w/r.width,st.vb.h/r.height);
      if(ptrs.size===1){const p0=st.pts.get(e.pointerId);if(!p0)return;const dx=e.clientX-p0.x,dy=e.clientY-p0.y;st.moved=Math.max(st.moved,Math.hypot(dx,dy));
        if(st.moved>4){el.dataset.dragged='1';setVB(svg,{x:st.vb.x-dx*sc,y:st.vb.y-dy*sc,w:st.vb.w,h:st.vb.h})}}
      else if(ptrs.size===2){const [a,b]=[...ptrs.values()];const [a0,b0]=[...st.pts.values()];if(!a0||!b0)return;
        const d1=Math.hypot(a.x-b.x,a.y-b.y),d0=Math.hypot(a0.x-b0.x,a0.y-b0.y)||1;const f=clamp(d0/d1,.2,5);
        const mx=(a0.x+b0.x)/2-r.left,my=(a0.y+b0.y)/2-r.top;const ax=st.vb.x+mx*sc,ay=st.vb.y+my*sc;
        const nw=clamp(st.vb.w*f,.6,60),q=nw/st.vb.w;setVB(svg,{x:ax-(ax-st.vb.x)*q,y:ay-(ay-st.vb.y)*q,w:nw,h:st.vb.h*q});el.dataset.dragged='1'}});
    const end=e=>{if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);if(ptrs.size===0){el.classList.remove('grabbing');if(st&&el.dataset.dragged)mapRedraw(key);st=null}else{const svg=el.querySelector('svg');st={vb:readVB(svg),pts:new Map(ptrs),moved:9}}};
    el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
    el.addEventListener('wheel',e=>{e.preventDefault();const svg=el.querySelector('svg');const p=svgPt(svg,e.clientX,e.clientY);zoomMap(key,e.deltaY>0?1.18:.85,p.x,p.y)},{passive:false});
    el.addEventListener('dblclick',e=>{if(e.target.closest('.mapctl'))return;const svg=el.querySelector('svg');const p=svgPt(svg,e.clientX,e.clientY);zoomMap(key,.6,p.x,p.y)});
  });
}
