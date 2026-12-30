/* ===================== FlyCaro — Admin Panel =====================
   Reads and writes the same browser storage as the passenger / driver app
   (key "flycaro_pax_v1"), so every admin action shows up in open app tabs live.
   Admin-only data (team, roles, settings, activity log) lives in "flycaro_admin_v1". */
const KEY='flycaro_pax_v1',SESS='flycaro_admin_sess2',AKEY='flycaro_admin_v1',LASTK='flycaro_admin_last';
let ADM={};

/* ========================= PERMISSIONS & ROLES ========================= */
/* [key, group, plain-language name, what it allows] */
const PERMS=[
 ['dash.view','Overview','See the dashboard','Numbers, charts and alerts on the first page'],
 ['map.view','Overview','See the live map','Where drivers, trips and SOS alerts are right now'],
 ['pax.view','Passengers','See passengers','Open the passenger list and each profile'],
 ['pax.create','Passengers','Add passengers','Create a new passenger account from the panel'],
 ['pax.edit','Passengers','Edit passengers','Change name, email or gender, send a message, add private notes'],
 ['pax.money','Passengers','Change passenger wallets','Add money to or take money from a wallet'],
 ['pax.block','Passengers','Suspend passengers','Block or unblock a passenger account'],
 ['pax.delete','Passengers','Delete passengers','Remove a passenger account for good'],
 ['drv.view','Drivers','See drivers','Open the driver list, documents and earnings'],
 ['drv.approve','Drivers','Approve or reject drivers','Decide on new driver applications'],
 ['drv.create','Drivers','Add drivers','Create a driver account (and approve it) from the panel'],
 ['drv.edit','Drivers','Edit drivers','Change details and expiry dates, send a message, force offline, add notes'],
 ['drv.money','Drivers','Change driver balances','Add money to or take money from a driver balance'],
 ['drv.block','Drivers','Suspend drivers','Block or unblock a driver account'],
 ['drv.delete','Drivers','Delete drivers','Remove a driver account for good'],
 ['ride.view','Rides','See rides & bookings','Open every booking and its details'],
 ['ride.manage','Rides','Cancel and refund bookings','Cancel a booking or give money back to the wallet'],
 ['svc.view','Services','See services','Shared routes, luxury listings and monthly requests'],
 ['svc.manage','Services','Manage services','Turn routes and listings on or off, close monthly requests'],
 ['plan.manage','Services','Manage monthly plans','Create, edit and switch off plans; give, extend or cancel a passenger’s plan'],
 ['lux.manage','Services','Manage luxury fleet & rentals','Add, edit and remove our luxury cars; confirm, start, finish or decline rentals'],
 ['comm.view','Communities','See community groups','Read group members and messages'],
 ['comm.manage','Communities','Moderate communities','Hide messages and delete groups'],
 ['comm.create','Communities','Create & approve communities','Make new groups, approve or reject groups made by users, post announcements'],
 ['pay.view','Money','See payments','All top-ups, payments, cash-outs and commission'],
 ['pay.manage','Money','Handle payouts & payments','Pay or reject driver cash-outs, add manual payments, collect dues, change payment rules'],
 ['promo.view','Money','See promo codes','The list of discount codes'],
 ['promo.manage','Money','Manage promo codes','Create, edit, switch off and delete codes'],
 ['safe.view','Safety','See safety','SOS alerts, Women Route checks and safety reports'],
 ['safe.manage','Safety','Handle safety','Dispatch help, close SOS, approve Women Route checks'],
 ['sup.view','Support','See support','Support chats and tickets'],
 ['sup.reply','Support','Answer support','Reply to chats, close chats, resolve tickets'],
 ['note.send','Messages','Send notifications','Send messages to users and show a home screen banner'],
 ['export','Reports','Download lists','Download passengers, drivers, rides and payments as Excel (CSV) files'],
 ['set.view','Settings','See settings','Look at prices, rules and services'],
 ['set.edit','Settings','Change settings','Change prices, rules, services and security options'],
 ['data.backup','Settings','Download backups','Save a copy of all app data'],
 ['data.restore','Settings','Restore backups','Replace app data with a saved copy'],
 ['data.wipe','Settings','Delete all data','Erase every passenger, driver and booking'],
 ['team.manage','Team','Manage admins & roles','Add admins, switch them off, change roles and permissions'],
 ['audit.view','Team','See the activity log','See what every admin did and when'],
];
const ALLP=PERMS.map(p=>p[0]);
const PGROUPS=[...new Set(PERMS.map(p=>p[1]))];
const ROLE_DEFAULTS={
 super:{name:'Super Admin',desc:'Full control of everything, including the team. This role cannot be changed.',perms:ALLP,locked:1},
 admin:{name:'Admin',desc:'Runs the app day to day. Cannot manage the team, restore backups or delete all data.',perms:ALLP.filter(p=>!['team.manage','data.wipe','data.restore'].includes(p))},
 ops:{name:'Operations Manager',desc:'Looks after drivers, rides and services.',perms:['pax.create','drv.create','plan.manage','lux.manage','comm.create','dash.view','map.view','pax.view','pax.edit','drv.view','drv.approve','drv.edit','drv.block','ride.view','ride.manage','svc.view','svc.manage','comm.view','safe.view','sup.view','sup.reply','note.send','export']},
 support:{name:'Support Agent',desc:'Answers chats and tickets and helps users with their bookings.',perms:['dash.view','pax.view','pax.edit','drv.view','ride.view','sup.view','sup.reply','safe.view','comm.view']},
 finance:{name:'Finance',desc:'Handles money: wallets, refunds, payments and promo codes.',perms:['pay.manage','plan.manage','dash.view','pax.view','pax.money','drv.view','drv.money','ride.view','ride.manage','pay.view','promo.view','promo.manage','export','set.view']},
 safety:{name:'Safety Officer',desc:'Handles SOS alerts, Women Route checks and safety reports.',perms:['comm.create','dash.view','map.view','pax.view','pax.block','drv.view','drv.block','ride.view','safe.view','safe.manage','sup.view','sup.reply','comm.view','comm.manage']},
 viewer:{name:'Viewer (read only)',desc:'Can look at everything but cannot change anything.',perms:ALLP.filter(p=>p.endsWith('.view'))},
};
const NEWP3={ops:['pax.create','drv.create','plan.manage','lux.manage','comm.create'],finance:['pay.manage','plan.manage'],safety:['comm.create']};
function ensureRoles(){ADM.roles=ADM.roles||{};if(ADM.permVer!==3){for(const k in ROLE_DEFAULTS){const r=ADM.roles[k];if(!r)continue;const add=k==='admin'?['pax.create','drv.create','plan.manage','lux.manage','comm.create','pay.manage']:k==='viewer'?[]:(NEWP3[k]||[]);add.forEach(p=>{if(!r.perms.includes(p))r.perms.push(p)})}ADM.permVer=3}for(const k in ROLE_DEFAULTS){if(!ADM.roles[k])ADM.roles[k]={id:k,builtin:1,name:ROLE_DEFAULTS[k].name,desc:ROLE_DEFAULTS[k].desc,perms:[...ROLE_DEFAULTS[k].perms]}}const s=ADM.roles.super;s.perms=[...ALLP];s.locked=1;s.builtin=1;s.name='Super Admin'}
const CATS={auth:'Sign-in',pax:'Passengers',drv:'Drivers',ride:'Rides',svc:'Services',comm:'Communities',money:'Money',promo:'Promotions',safety:'Safety',support:'Support',msg:'Messages',settings:'Settings',team:'Team',data:'Data'};
function guessCat(t){t=String(t||'');return /sign/i.test(t)?'auth':/driver/i.test(t)?'drv':/promo/i.test(t)?'promo':/wallet|balance/i.test(t)?'money':/SOS|Women/i.test(t)?'safety':/ticket|support/i.test(t)?'support':/broadcast|banner|notif/i.test(t)?'msg':/route|luxury|listing/i.test(t)?'svc':/community|group|message/i.test(t)?'comm':/booking/i.test(t)?'ride':/backup|data/i.test(t)?'data':/suspend|reactivat|deleted account/i.test(t)?'pax':'settings'}

function loadAdm(){try{ADM=JSON.parse(FLYCARO_DATA.getItem(AKEY)||'null')||{}}catch(e){ADM={}}
  ADM.settings=ADM.settings||{};ADM.patches=ADM.patches||[];ADM.admins=ADM.admins||[];ADM.log=ADM.log||[];ADM.broadcasts=ADM.broadcasts||[];ADM.notes=ADM.notes||{};ADM.assign=ADM.assign||{};
  /* one-time move from the old single-admin format */
  if(ADM.admin){const o=ADM.admin;
    if((o.log||[]).length&&!ADM.log.length)ADM.log=o.log.map(l=>({id:uid(),ts:l.ts,by:l.by,name:'Super Admin',role:'Super Admin',cat:guessCat(l.text),text:l.text}));
    if((o.broadcasts||[]).length&&!ADM.broadcasts.length)ADM.broadcasts=o.broadcasts;delete ADM.admin}
  ensureRoles();return ADM}
function saveAdm(){FLYCARO_DATA.setItem(AKEY,JSON.stringify(ADM))}

/* ---- admin patches: every admin change is also stored in its own key and re-applied by the app, so a stale write can never erase it ---- */
/* same rules as the server: lib/shared.js */
const applyPatch=(db,p)=>FLYCARO_SHARED.applyAdminPatch(db,p);

/* ========================= HELPERS ========================= */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const DAY=864e5;
const money=n=>'Rs '+Math.round(+n||0).toLocaleString('en-PK');
const fmtDT=ts=>ts?new Date(ts).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'—';
const fmtDTY=ts=>ts?new Date(ts).toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—';
const fmtD=ts=>ts?new Date(ts).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'—';
function rel(ts){if(!ts)return'—';const d=(Date.now()-ts)/1000;if(d<0){const f=-d;return f<3600?'in '+Math.round(f/60)+' min':f<86400?'in '+Math.round(f/3600)+' h':'in '+Math.round(f/86400)+' d'}if(d<60)return'just now';if(d<3600)return Math.round(d/60)+' min ago';if(d<86400)return Math.round(d/3600)+' h ago';return Math.round(d/86400)+' d ago'}
const initials=n=>String(n||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const pn=p=>p?(p.en||p.name||p.cityFrom||'—'):'—';
const ICONS={dash:'<rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/>',map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20c.8-3.6 3.7-5.5 7.5-5.5s6.7 1.9 7.5 5.5"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 19.5c.7-3.2 3.3-5 6.5-5s5.8 1.8 6.5 5"/><circle cx="17" cy="9" r="2.8"/><path d="M17 14.5c2.4 0 4.1 1.4 4.6 4"/>',car:'<path d="M5 16V11l2-5h10l2 5v5"/><rect x="3" y="11" width="18" height="6" rx="2"/><circle cx="7.5" cy="17" r="1.6"/><circle cx="16.5" cy="17" r="1.6"/>',ride:'<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',crown:'<path d="m3 8 4 4 5-7 5 7 4-4-2 11H5z"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',chat:'<path d="M4 5h16v11H8l-4 4z"/>',wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M16 12.5h2.5M3 9h18"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/>',shield:'<path d="M12 3l7.5 3v5.5c0 4.6-3 8-7.5 9.5-4.5-1.5-7.5-4.9-7.5-9.5V6z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7v.5M12 17h.01"/>',bell:'<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 21h4"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1A2 2 0 1 1 4.4 17l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1A2 2 0 1 1 7 4.4l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1A2 2 0 1 1 19.6 7l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',log:'<path d="M5 4h14v16H5z"/><path d="M9 8h6M9 12h6M9 16h4"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',down:'<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>',alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',check:'<path d="m5 12 4 4 10-10"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',woman:'<circle cx="12" cy="8" r="4.5"/><path d="M12 12.5V21M8.5 17.5h7"/>',send:'<path d="M4 12 20 4l-6 16-3-7z"/>',key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',note:'<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5M8 13h8M8 17h5"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',refund:'<path d="M4 10h11a5 5 0 0 1 0 10H9"/><path d="m8 6-4 4 4 4"/>',plus:'<path d="M12 5v14M5 12h14"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',fit:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',up:'<path d="M12 20V8M6 13l6-6 6 6M5 4h14"/>'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||''}</svg>`;

/* ---- places (same schematic grid as the app) and their real coordinates ---- */
const PL={gulshan:[19,10,'Gulshan-e-Iqbal'],north_naz:[9,6,'North Nazimabad'],nazimabad:[10.5,8.5,'Nazimabad'],saddar:[11,17,'Saddar'],empress:[11.5,16.4,'Empress Market'],clifton:[10.5,22,'Clifton'],dha5:[14.5,24,'DHA Phase 5'],seaview:[12,26,'Sea View'],pechs:[14,14,'PECHS'],bahadurabad:[15.5,12.6,'Bahadurabad'],jauhar:[22,11.5,'Gulistan-e-Jauhar'],ku:[20.5,7.5,'Karachi University'],airport:[22.5,16,'Jinnah Airport'],malir:[28,12.5,'Malir Cantt'],korangi:[23.5,20.5,'Korangi'],lucky_one:[16.8,10,'Lucky One Mall'],dolmen:[10,23.3,'Dolmen Mall Clifton'],mazar:[11.8,15.2,'Mazar-e-Quaid'],tariq_road:[14.8,13.6,'Tariq Road'],fb_area:[13.5,8.8,'Federal B Area'],port_grand:[10.2,18.8,'Port Grand']};
const REAL_LL={gulshan:[24.9210,67.0940],north_naz:[24.9425,67.0370],nazimabad:[24.9150,67.0330],saddar:[24.8546,67.0245],empress:[24.8611,67.0307],clifton:[24.8138,67.0300],dha5:[24.8010,67.0560],seaview:[24.7920,67.0420],pechs:[24.8710,67.0640],bahadurabad:[24.8820,67.0670],jauhar:[24.9180,67.1300],ku:[24.9420,67.1140],airport:[24.9008,67.1681],malir:[24.9480,67.2060],korangi:[24.8290,67.1260],lucky_one:[24.9325,67.0874],dolmen:[24.8020,67.0290],mazar:[24.8754,67.0400],tariq_road:[24.8720,67.0590],fb_area:[24.9300,67.0750],port_grand:[24.8430,66.9940]};
/* grid point → real lat/lng: the app's grid is Web Mercator, 0.0099° of longitude per step, origin 24.86 N 67.0 E */
const MY0=180/Math.PI*Math.log(Math.tan(Math.PI/4+24.86*Math.PI/360));
function grid2ll(p){if(!p)return null;if(p.lat!=null&&p.lng!=null)return[p.lat,p.lng];if(p.x==null)return null;return[360/Math.PI*Math.atan(Math.exp((MY0-(p.y-15)*.0099)*Math.PI/180))-90,67.0+(p.x-11)*.0099]}
const COMMUNITY_CATALOG=(window.FLYCARO_COMMUNITIES||[]).map(n=>({...n}));
const NETNAMES=Object.fromEntries(COMMUNITY_CATALOG.map(n=>[n.id,n.name]));
const BUILTIN_PROMOS={WELCOME50:'50% off first ride (up to Rs 200)',SAVE100:'Rs 100 off over Rs 600',SHARE20:'20% off shared seats (up to Rs 100)',LUXE10:'10% off luxury (up to Rs 3,000)'};
const KINDS={normal:'Standard',pool:'Shared ride',shared:'Shared seat',women:'Women Route',luxury_car:'Luxury car',luxury_bike:'Luxury bike',luggage:'Luggage',van:'Van',intercity:'City to City',monthly:'Monthly',community:'Community'};
const TXL={tx_topup:'Wallet top-up',tx_ride:'Ride payment',tx_plan:'Monthly plan',tx_refund:'Refund',tx_fee:'Cancellation fee',tx_tip:'Tip',tx_ref:'Referral bonus',tx_lux:'Luxury rental',tx_admin:'Admin adjustment',tx_promo:'Promo credit'};
const ST_LABEL={searching:'Finding driver',arriving:'Driver on the way',arrived:'Driver arrived',ongoing:'On trip',completed:'Completed',cancelled:'Cancelled',scheduled:'Scheduled',confirmed:'Confirmed',open:'Open',accepted:'Accepted',rejected:'Rejected',pending:'Pending'};
const ACTIVE=['searching','arriving','arrived','ongoing'];
/* same base prices as the app (used only for the price preview in Settings) */
const VEH={bike:['Bike',35,17,90],rickshaw:['Rickshaw',50,25,120],go:['Go',90,33,200],comfort:['Comfort AC',120,42,280],xl:['XL',170,54,400]};
const SERVICES=[['normal','Ride now (standard rides)'],['women','Women Route'],['shared','Shared seats'],['lux','Luxury cars & bikes'],['monthly','Monthly commute'],['intercity','City to City'],['van','Van & luggage']];

/* ========================= STORAGE ========================= */
let DB=null;
function load(){try{DB=JSON.parse(FLYCARO_DATA.getItem(KEY)||'null')}catch(e){DB=null}if(!DB||typeof DB!=='object')DB={v:1,users:{},session:null};DB.users=DB.users||{};DB.market=DB.market||{};
  loadAdm();(ADM.patches||[]).forEach(p=>{try{applyPatch(DB,p)}catch(e){}});return DB}
function save(){FLYCARO_DATA.setItem(KEY,JSON.stringify(DB))}
function audit(text,cat){const a=me();ADM.log=ADM.log||[];ADM.log.unshift({id:uid(),ts:Date.now(),by:a?a.email:'system',name:a?a.name:'System',role:a?roleName(a.role):'',cat:cat||guessCat(text),text});if(ADM.log.length>3000)ADM.log.length=3000}
/* admin-only change (settings, team, promos…): re-read, change, log, write */
function admEdit(fn,logText,cat){loadAdm();fn(ADM);if(logText)audit(logText,cat);saveAdm();render()}
/* user / market change: stored as a patch so the app re-applies it even after a stale write */
function patch(user,ops,logText,cat){load();const p={id:'P'+uid(),ts:Date.now(),user:user||null,ops};ADM.patches.push(p);if(ADM.patches.length>1000)ADM.patches=ADM.patches.slice(-1000);applyPatch(DB,p);if(user&&DB.users[user])DB.users[user].rev=(DB.users[user].rev||0)+7;if(logText)audit(logText,cat);save();saveAdm();render();return p}
const nOp=(title,msg,type)=>({t:'unshift',path:'notifs',max:80,v:{id:uid(),ts:Date.now(),type:type||'offer',tk:'n_admin_t',bk:'n_admin_b',vars:{t:title,m:msg},link:null,read:false}});
const M=()=>DB.market||{};
const users=()=>Object.values(DB.users||{});
const passengers=()=>users().filter(u=>u.mode!=='driver');
const drivers=()=>users().filter(u=>u.mode==='driver'&&u.driver);
const isOnline=u=>!!(u.driver&&u.driver.online&&Date.now()-(u.lastSeen||0)<15*60e3);
function allTrips(){const out=[];passengers().forEach(u=>(u.trips||[]).forEach(t=>out.push({...t,_u:u.id,_name:u.name,_phone:u.phone})));return out.sort((a,b)=>(b.created||b.ts||0)-(a.created||a.ts||0))}
function docDays(v){if(!v)return null;return Math.ceil((new Date(v+'T23:59:59').getTime()-Date.now())/DAY)}
function drvState(u){const d=u.driver;if(u.suspended)return['Suspended','bad'];if(d.status==='approved')return['Approved','ok'];if(d.status==='rejected')return['Rejected','bad'];if(d.status==='pending')return[d.review==='admin'?'Waiting for you':'Checks running','warn'];return['Still signing up','info']}
function minDocDays(d){const a=[docDays(d.cnicExp),docDays(d.licExp)].filter(x=>x!=null);return a.length?Math.min(...a):null}
const vehLine=d=>{const v=(d&&d.vehicle)||{};return[v.make,v.color,v.year].filter(Boolean).join(' · ')+(v.plate?' · '+v.plate:'')};
const vehCat=d=>{const v=(d&&d.vehicle)||{},c=v.cat;return VEH[c]?c:v.type==='bike'?'bike':v.type==='rickshaw'?'rickshaw':v.type==='van'?'xl':v.type==='lux'?'comfort':'go'};
const vehType=d=>VEH[vehCat(d)][0];
const stBadge=s=>{const m={completed:'ok',cancelled:'bad',searching:'warn',arriving:'info',arrived:'info',ongoing:'brand',scheduled:'warn',confirmed:'info',accepted:'ok',rejected:'bad'};return `<span class="badge ${m[s]||''}">${esc(ST_LABEL[s]||s||'—')}</span>`};
const awaitingDrv=()=>drivers().filter(u=>u.driver.status==='pending'&&u.driver.review==='admin');
const S=()=>ADM.settings;
const minBal=()=>S().minBal!=null?+S().minBal:200;
function csv(name,rows){if(!need('export'))return;if(!rows.length){toast('Nothing to download');return}const keys=Object.keys(rows[0]);const body='﻿'+[keys.join(','),...rows.map(r=>keys.map(k=>'"'+String(r[k]==null?'':r[k]).replace(/"/g,'""')+'"').join(','))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/csv'}));a.download=name+'-'+new Date().toISOString().slice(0,10)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);audit(`Downloaded ${name} list (${rows.length} rows)`,'data');saveAdm();toast('Downloaded '+rows.length+' rows')}
let toastT;function toast(m){let el=$('.toast');if(!el){el=document.createElement('div');el.className='toast';el.setAttribute('role','status');document.body.appendChild(el)}el.textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>el.remove(),3200)}

/* ========================= ADMIN ACCOUNTS & ACCESS ========================= */
/* SHA-256 of what the admin typed: the server receives only this, never the password itself.
   crypto.subtle exists only on https:// and localhost, so a small built-in version covers http:// on a LAN. */
function sha256js(str){const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const b=[...new TextEncoder().encode(str)],l=b.length*8;b.push(128);while(b.length%64!==56)b.push(0);for(let i=7;i>=0;i--)b.push(Math.floor(l/2**(8*i))&255);
  let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];const r=(x,n)=>(x>>>n)|(x<<(32-n));
  for(let o=0;o<b.length;o+=64){const w=new Array(64);for(let i=0;i<16;i++)w[i]=(b[o+4*i]<<24)|(b[o+4*i+1]<<16)|(b[o+4*i+2]<<8)|b[o+4*i+3];
    for(let i=16;i<64;i++){const s0=r(w[i-15],7)^r(w[i-15],18)^(w[i-15]>>>3),s1=r(w[i-2],17)^r(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0}
    let [a,bb,c,d,e,f,g,h]=H;for(let i=0;i<64;i++){const t1=(h+(r(e,6)^r(e,11)^r(e,25))+((e&f)^(~e&g))+K[i]+w[i])|0,t2=((r(a,2)^r(a,13)^r(a,22))+((a&bb)^(a&c)^(bb&c)))|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=bb;bb=a;a=(t1+t2)|0}
    H=H.map((x,i)=>(x+[a,bb,c,d,e,f,g,h][i])|0)}return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('')}
async function sha(s){s=String(s);try{if(window.crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}}catch(e){}return sha256js(s)}
/* admin account calls to the server (sign-in, passwords, 2-step); answers {ok} or {error} */
async function srv(name,body){
  if(FLYCARO_SYNC.preview){
    if(name==='logout')location.replace('./index.html');
    return {error:'Account changes require the FlyCaro server.'};
  }try{const r=await fetch('/api/admin/'+name,{method:'POST',headers:{'content-type':'application/json','x-flycaro':'1'},credentials:'same-origin',body:JSON.stringify(body||{})});
  if(r.status===429)return{error:'rate'};if(r.status===401)return{error:'signin'};return await r.json()}catch(e){return{error:'network'}}}
function authMsg(r,what){what=what||'password';return r.error==='locked'?`Too many wrong tries. Try again in ${r.mins} minute(s).`:r.error==='off'?'This admin account is switched off. Ask a Super Admin to switch it on.':r.error==='rate'?'Too many tries. Please wait a few minutes.':r.error==='network'?'Cannot reach the server. Check the connection and try again.':r.error==='expired'?'Your sign-in took too long. Please start again.':r.error==='signin'?'Please sign in again.':r.locked?`Too many wrong tries. Please wait ${r.mins} minutes.`:`Wrong ${what}. ${r.left} tr${r.left===1?'y':'ies'} left.`}
/* after the server accepted the sign-in: fetch the admin data this account may see, then open the panel */
async function signedInDone(id,rem){try{if(window.FLYCARO_SYNC)await FLYCARO_SYNC.refresh()}catch(e){}loadAdm();load();startSession(id,'',rem);UI.lockMsg='';UI.tfaBackup=false;const p=(location.hash||'').slice(1);UI.page=PAGES[p]?p:'dashboard';render()}
async function signOutHere(msg){try{await srv('logout')}catch(e){}sessionStorage.removeItem(SESS);sessionStorage.removeItem(TFAK);try{localStorage.removeItem(REMK)}catch(e){}try{if(window.FLYCARO_SYNC)await FLYCARO_SYNC.refresh()}catch(e){}loadAdm();load();if(msg)UI.loginMsg=msg;render()}
async function ensureAdmin(){await FLYCARO_SYNC.ready;loadAdm();load();if(FLYCARO_SYNC.preview)startSession('practice-admin','',false)}
const roleName=r=>(ADM.roles&&ADM.roles[r]&&ADM.roles[r].name)||'No role';
function can(p){const a=me();if(!a)return false;if(a.role==='super')return true;const r=ADM.roles[a.role];return !!(r&&r.perms.includes(p))}
function need(p){if(can(p))return true;toast('You do not have permission for this. Ask a Super Admin.');return false}
const uk=u=>u&&u.mode==='driver'?'drv':'pax';
const activeSupers=()=>ADM.admins.filter(a=>a.role==='super'&&a.status==='active');
const pwOk=p=>p.length>=8&&/[A-Za-z]/.test(p)&&/\d/.test(p);
function pwScore(p){let s=0;if(p.length>=8)s++;if(p.length>=12)s++;if(/[a-z]/.test(p)&&/[A-Z]/.test(p))s++;if(/\d/.test(p))s++;if(/[^A-Za-z0-9]/.test(p))s++;return s}
function genPw(){const A='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz',N='23456789',X='@#$%';const r=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n;let p='';for(let i=0;i<7;i++)p+=A[r(A.length)];p+=N[r(N.length)]+N[r(N.length)]+X[r(X.length)];return p}
const pwField=(id,label)=>`<label class="fld">${label}<input class="inp" id="${id}" type="password" autocomplete="new-password" data-pw="${id}"></label><div class="pwbar"><i id="${id}_bar"></i></div><div class="tiny muted" id="${id}_txt">At least 8 characters, with letters and numbers.</div>`;
function touch(){sessionStorage.setItem(LASTK,String(Date.now()))}

/* ========================= UI STATE & NAVIGATION ========================= */
const UI={page:'dashboard',q:'',f:{},per:{},pg:{},sort:{},sel:new Set(),drawer:null,modal:null,lb:null,stab:'rules',ttab:'admins',role:null,layers:{drv:1,trip:1,pax:1,sos:1},af:{who:'',cat:''},theme:localStorage.getItem('flycaro_admin_theme')||''};
if(UI.theme)document.documentElement.dataset.theme=UI.theme;
const NAV=[
 ['dashboard','dash','Dashboard','dash.view'],
 ['map','map','Live map','map.view'],
 ['sec','People'],
 ['passengers','user','Passengers','pax.view'],
 ['drivers','car','Drivers','drv.view',()=>awaitingDrv().length],
 ['sec','Operations'],
 ['rides','ride','Rides','ride.view'],
 ['routes','route','Shared routes','svc.view'],
 ['luxury','crown','Luxury & rentals','svc.view',()=>Object.values(M().rent||{}).filter(r=>r.status==='requested').length],
 ['monthly','cal','Monthly routes','svc.view',()=>Object.values(M().posts||{}).filter(p=>p.status==='open').length],
 ['communities','chat','Communities','comm.view',()=>Object.values(M().cnets||{}).filter(n=>n.status==='pending').length],
 ['sec','Money'],
 ['payments','wallet','Payments','pay.view',()=>Object.values(M().payreq||{}).filter(r=>r.status==='pending').length],
 ['promos','tag','Promotions','promo.view'],
 ['sec','Safety & support'],
 ['safety','shield','Safety & SOS','safe.view',()=>Object.values(M().sos||{}).filter(x=>x.status!=='resolved').length+passengers().filter(u=>u.womenVer&&!u.womenVerified).length],
 ['support','help','Support','sup.view',()=>Object.values(M().support||{}).filter(x=>x.status!=='closed'&&x.adminUnread).length+users().reduce((s,u)=>s+(u.tickets||[]).filter(t=>t.status!=='resolved').length,0)],
 ['notify','bell','Notifications','note.send'],
 ['sec','Admin'],
 ['settings','gear','Settings','set.view'],
 ['team','users','Admins & roles','team.manage'],
 ['audit','log','Activity log','audit.view'],
 ['account','key','My account',null],
];
const TITLES=Object.fromEntries(NAV.filter(n=>n[0]!=='sec').map(n=>[n[0],n[2]]));
const PERM_OF=Object.fromEntries(NAV.filter(n=>n[0]!=='sec').map(n=>[n[0],n[3]]));
const SUBS={dashboard:'A quick look at how the app is doing, and what needs your attention.',map:'Online drivers, live trips and SOS alerts on the map. It updates by itself.',passengers:'Everyone who rides with the app. Click a person to see details and take action.',drivers:'Driver sign-ups and active drivers. New drivers wait here for your approval.',rides:'Every booking made in the app. Click a booking to cancel it or give a refund.',routes:'Fixed-route shared rides that drivers publish, and the seats people booked.',luxury:'Two luxury cars, two premium bikes, approved partner listings and rental bookings.',monthly:'Passenger monthly commute routes, calculated budgets and live driver offers.',communities:'Women-only groups, members, approvals, messages and shared ride offers.',payments:'All money in the app: driver cash-outs, top-ups, commission, refunds, dues and payment rules.',promos:'Discount codes passengers can type in the app. Create, edit or switch them off.',safety:'Emergency (SOS) alerts with step-by-step handling, safety reports and Women Route identity checks.',support:'Chat with users live, and track every ticket from open to resolved.',notify:'Send a message to users’ phones, or show a banner on the app home screen.',settings:'Prices, rules, services and security for the whole app.',team:'People who can sign in to this panel, and what each one is allowed to do.',audit:'A record of everything admins did in this panel. Nobody can edit or delete it.',account:'Your details, password, 2-step sign-in and notification settings.'};
const pageOK=p=>!!PAGES[p]&&(!PERM_OF[p]||can(PERM_OF[p]));
const firstPage=()=>(NAV.find(n=>n[0]!=='sec'&&pageOK(n[0]))||['account'])[0];

function render(){load();const root=$('#root');const a=me();
  if(!a){root.innerHTML=loginHTML();return}
  if(a.mustChange){root.innerHTML=forcePwHTML(a);return}
  if(!pageOK(UI.page))UI.page=firstPage();
  const page=PAGES[UI.page];let body='';try{body=page()}catch(e){console.error(e);body=`<div class="card"><b>Could not show this page.</b><div class="muted small mt8">${esc(e.message)}</div></div>`}
  let nav='',pend=null;
  NAV.forEach(n=>{if(n[0]==='sec'){pend=n[1];return}if(!pageOK(n[0]))return;if(pend){nav+=`<div class="navsec">${esc(pend.toUpperCase())}</div>`;pend=null}const c=n[4]?n[4]():0;nav+=`<button class="nav ${UI.page===n[0]?'on':''}" data-act="go" data-p="${n[0]}">${ic(n[1])}<span>${esc(n[2])}</span>${c?`<span class="cnt">${c}</span>`:''}</button>`});
  root.innerHTML=`<div class="app"><aside class="side" id="side"><div class="brand"><img class="fc-mark" width="42" height="42" src="assets/icon-192.png?v=3" alt=""><div><b>FlyCaro</b><small>ADMIN PANEL</small></div></div>${nav}
   <div style="flex:1"></div><div class="sidefoot"><button class="me" data-act="go" data-p="account"><span class="av sm">${esc(initials(a.name))}</span><span class="grow"><span class="b small ell" style="display:block">${esc(a.name)}</span><span class="tiny muted ell" style="display:block">${esc(roleName(a.role))}</span></span></button><button class="nav" data-act="theme">${ic('moon')}<span>Dark / light</span></button><button class="nav" data-act="logout">${ic('out')}<span>Sign out</span></button></div></aside>
   <div class="main"><div class="topbar"><button class="menubtn" data-act="menu" aria-label="Menu">${ic('menu')}</button><div class="tt"><h1>${esc(TITLES[UI.page]||'')}</h1><div class="pagesub ell">${esc(SUBS[UI.page]||'')}</div></div>
    ${can('pax.view')||can('drv.view')||can('ride.view')?`<div class="gsearch">${ic('search')}<input class="inp" id="gq" placeholder="Find a person or booking…  ( / )" autocomplete="off" data-in="gq"><div class="gres" id="gres" hidden></div></div>`:''}
    <span class="badge brand hidem">${esc(roleName(a.role))}</span><a class="btn line sm hidem" href="app.html" target="_blank" rel="noopener">Open app</a></div>
   <div class="content">${body}</div></div></div>
   <div class="drawer-bg ${UI.drawer?'on':''}" data-act="closeDrawer"></div><div class="drawer ${UI.drawer?'on':''}" role="dialog" aria-modal="true">${UI.drawer?drawerHTML():''}</div>
   ${UI.modal?`<div class="modal-bg" data-act="modalBg"><div class="modal ${UI.modal.wide?'wide':''}" role="dialog" aria-modal="true">${UI.modal.html}</div></div>`:''}
   ${UI.lb?`<div class="lb" data-act="lbClose"><img src="${esc(UI.lb)}" alt="Document photo"></div>`:''}`;
  if(UI.page==='map')setTimeout(drawMap,0);
  if(UI.page==='notify'){bannerPreview();updAudience()}
  const fq=$('#q');if(fq&&UI.focusQ){fq.focus();fq.setSelectionRange(fq.value.length,fq.value.length);UI.focusQ=false}
}
function forcePwHTML(a){return `<div class="login"><div class="card"><div class="row" style="gap:12px"><span class="logo">${ic('key')}</span><div><div class="b" style="font-size:18px">Choose a new password</div><div class="muted small">Hi ${esc(a.name)} — for safety, please set your own password before you continue.</div></div></div>
 <form id="forcepwf" class="col mt24">${pwField('fp_new','New password')}<label class="fld">Type it again<input class="inp" id="fp_rep" type="password" autocomplete="new-password"></label><button class="btn" type="submit" style="height:42px">Save and continue</button><button class="btn ghost" type="button" data-act="logout">Sign out</button></form></div></div>`}

/* ========================= SHARED UI PIECES ========================= */
const PAGES={};
const kpi=(l,v,s,icn,col)=>`<div class="card kpi"><span class="ic" style="background:${col||'var(--tint)'}">${ic(icn)}</span><div class="l">${esc(l)}</div><div class="v">${v}</div>${s?`<div class="s">${s}</div>`:''}</div>`;
const day0=(o=0)=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime()-o*DAY};
const PERIODS=[['all','All time'],['today','Today'],['7','Last 7 days'],['30','Last 30 days'],['90','Last 90 days']];
const perStart=k=>k==='today'?day0():k==='7'?day0(6):k==='30'?day0(29):k==='90'?day0(89):0;
const perSel=()=>`<select class="inp" data-in="per" style="width:150px" aria-label="Time period">${PERIODS.map(([k,l])=>`<option value="${k}" ${(UI.per[UI.page]||'all')===k?'selected':''}>${l}</option>`).join('')}</select>`;
function revenueBetween(a,b){let c=0,f=0;drivers().forEach(u=>(u.driver.history||[]).forEach(h=>{if(h.status==='completed'&&h.ts>=a&&h.ts<b)c+=h.comm||0}));allTrips().forEach(t=>{const ts=t.doneAt||t.ts;if(t.status==='completed'&&ts>=a&&ts<b)f+=(t.fare&&t.fare.fee)||0});return{c,f,t:c+f}}
function toolbar(ph,chips,extra=''){return `<div class="row wrap" style="margin-bottom:12px;gap:8px"><div class="sbox grow">${ic('search')}<input class="inp" id="q" placeholder="${esc(ph)}" value="${esc(UI.q)}" data-in="q" aria-label="Search" autocomplete="off">${UI.q?`<button class="sclr" type="button" data-act="qClear" aria-label="Clear search" title="Clear search">${ic('x')}</button>`:''}</div>${chips?`<div class="chips">${chips.map(([k,l,n])=>`<button class="chip ${(UI.f[UI.page]||chips[0][0])===k?'on':''}" data-act="filter" data-k="${k}">${esc(l)}${n!=null?` · ${n}`:''}</button>`).join('')}</div>`:''}<div class="grow"></div>${extra}</div>`}
const flt=()=>UI.f[UI.page];
const norm=v=>String(v==null?'':v).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
const match=(...vals)=>{const q=norm(UI.q).trim();if(!q)return true;const hay=vals.map(norm).join(' '),hayD=hay.replace(/\D/g,'');return q.split(/\s+/).every(t=>{if(hay.includes(t))return true;const d=t.replace(/\D/g,'').replace(/^(92|0)/,'');return d.length>=3&&hayD.includes(d)})};
function sorted(list,defs,defK,defD=-1){const s=UI.sort[UI.page]||{k:defK,d:defD};const fn=defs[s.k]||defs[defK];return list.slice().sort((a,b)=>{const x=fn(a),y=fn(b);return (x>y?1:x<y?-1:0)*s.d})}
const th=(label,k)=>{if(!k)return `<th>${label}</th>`;const s=UI.sort[UI.page]||{};return `<th class="sortable" data-act="sort" data-k="${k}" title="Sort">${label}${s.k===k?(s.d>0?' ▲':' ▼'):''}</th>`};
function paged(list,ps=25){const k=UI.page,pages=Math.max(1,Math.ceil(list.length/ps));let p=UI.pg[k]||1;if(p>pages)p=pages;UI.pg[k]=p;const rows=list.slice((p-1)*ps,p*ps);
  const html=list.length>ps?`<div class="pager"><span class="muted small">Showing ${(p-1)*ps+1}–${Math.min(p*ps,list.length)} of ${list.length}</span><div class="row" style="gap:6px"><button class="btn line sm" data-act="pg" data-v="${p-1}" ${p<=1?'disabled':''}>‹ Previous</button><span class="small b">Page ${p} of ${pages}</span><button class="btn line sm" data-act="pg" data-v="${p+1}" ${p>=pages?'disabled':''}>Next ›</button></div></div>`:list.length?`<div class="pager"><span class="muted small">${list.length} shown</span></div>`:'';
  return{rows,html}}
const selTd=id=>`<td class="selc" data-act="sel" data-id="${id}"><input type="checkbox" ${UI.sel.has(id)?'checked':''} aria-label="Select"></td>`;
const selTh=ids=>`<th class="selc" data-act="selAll" data-ids="${ids.join(',')}"><input type="checkbox" ${ids.length&&ids.every(i=>UI.sel.has(i))?'checked':''} aria-label="Select all on this page"></th>`;
const avatar=(u,cls='')=>`<span class="av ${cls}" style="${u.avatarS||u.avatar?`background-image:url(${u.avatarS||u.avatar})`:''}">${u.avatarS||u.avatar?'':esc(initials(u.name))}</span>`;
const lockedNote=p=>can(p)?'':`<div class="callout mt8">${ic('lock')}<div class="small">You can look at this, but your role does not allow changes here.</div></div>`;

