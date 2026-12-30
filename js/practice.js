// GitHub Pages only. No backend sessions, API credentials or network writes.
// Each project has a separate practice store. All tabs in this browser can read it.
export async function createPractice(mode,SH,PAX,ADM){
  await import('../lib/access.js');
  const rules=window.FLYCARO_PRACTICE_RULES;
  const key='flycaro.practice.v1:'+new URL('.',location.href).pathname;
  const admin=mode==='admin',uid=admin?null:mode;
  function profile(id,name,phone){
    return {id,name,phone,mode:id,gender:'male',created:Date.now(),rev:1,email:'',wallet:0,defPay:'cash',
      places:{home:null,work:null,fav:[]},prefs:{ride:true,offers:true,safety:true,autoShare:false},
      ref:'FlyCaro'+id,promos:[],area:'gulshan',dueFee:0,cards:[],mobiles:[],contacts:[],trips:[],notifs:[],txs:[],
      tickets:[],promoUsed:[],communities:[],monthlyPosts:[],recents:[]};
  }
  function initial(){
    const passenger=profile('passenger','Test passenger','03000000001');
    const driver=profile('driver','Test driver','03110000002');
    driver.city='Karachi';driver.dvType='go';
    driver.driver={status:'approved',online:false,history:[],bal:1000,vehicle:{type:'car',cat:'go',make:'FlyCaro',plate:'TEST-123'},docs:{}};
    return {kr:{[PAX]:1,[ADM]:1},v:{
      [PAX]:{users:{passenger,driver},market:{},gchat:{}},
      [ADM]:{settings:{},admins:[{id:'practice-admin',name:'Test admin',role:'super',status:'active',email:'test@example.invalid'}],patches:[],log:[]}
    }};
  }
  if(!navigator.locks)throw Error('Web Locks required');
  const run=fn=>navigator.locks.request(key,()=>{
    const raw=localStorage.getItem(key),state=raw?JSON.parse(raw):initial();
    const before={...state.kr};
    const store={
      S:()=>state,adminDoc:()=>state.v[ADM],
      view:k=>state.v[k],
      write(k,change){
        const db=state.v[k];
        Object.assign(db.users,change.users);
        db.market=SH.mergeMarket(db.market,change.market);
        db.gchat=SH.mergeChats(db.gchat,change.gchat,300);
        state.kr[k]++;
      }
    };
    const result=fn(state,store);
    if(!raw||before[PAX]!==state.kr[PAX]||before[ADM]!==state.kr[ADM])localStorage.setItem(key,JSON.stringify(state));
    return result;
  });
  const api={
    sync:(only,body)=>run((state,store)=>{
      const user=()=>state.v[PAX].users[uid];
      if(body){
        const {k,p}=rules.checkedBody(JSON.stringify(body));
        try{
          if(admin){
            const next=SH.applyDiff(state.v[k],p);
            // Keep fixed practice identities even if a destructive admin action is selected.
            if(k===PAX&&(!next.users?.driver||!next.users?.passenger)||k===ADM&&!next.admins?.some(x=>x.id==='practice-admin'&&x.status==='active'))throw Error();
            state.v[k]=next;state.kr[k]++;
          }else if(k===PAX)rules.appWrite(store,user(),p);
          else throw Error();
        }catch{throw Object.assign(Error('Invalid practice change'),{status:400})}
      }
      const o={};
      for(const k of only?[only]:[PAX,ADM])o[k]=admin?state.v[k]:rules.appView(store,k,user());
      return SH.clone({o,kr:state.kr,uid,admin});
    }),
    start:b=>run((state,store)=>({ok:rules.startRide(store,state.v[PAX].users[uid],b)})),
    track:token=>({json:()=>run((state,store)=>({hit:rules.sharedTrip(store,token)}))})
  };
  addEventListener('storage',e=>{
    if(e.key!==key)return;
    if(!e.newValue){location.replace('./index.html');return}
    const prev=JSON.parse(e.oldValue||'{}'),next=JSON.parse(e.newValue);
    for(const k of [PAX,ADM])if(prev.kr?.[k]!==next.kr[k])api.onchange?.(k);
  });
  const bar=document.createElement('div');
  bar.className='fc-practice';bar.dir='ltr';
  bar.innerHTML='<a href="./index.html">FlyCaro · Practice ↗</a><span>Test data only</span>';
  if(!admin){
    const button=document.createElement('button');
    button.type='button';
    button.textContent=mode==='driver'?'Go online':'Test ride';
    button.onclick=()=>{
      if(mode==='driver'){
        if(!D().online)A.dOnline();else toast('Driver is online');
      }else{
        if(activeTrip())return toast('Finish your current trip first');
        S.draft={kind:'normal',vehicle:'go',from:{...PL.gulshan},to:{...PL.clifton},pay:'cash',when:'now',stops:[],luggage:{s:0,m:0,l:0}};
        A.bookGo();
      }
    };
    bar.append(button);
  }
  document.body.prepend(bar);
  document.addEventListener('click',e=>{
    if(e.target.closest('a[href^="tel:"],a[href^="sms:"],a[href^="https://wa.me/"]')){
      e.preventDefault();e.stopImmediatePropagation();
    }
  },true);
  return api;
}
