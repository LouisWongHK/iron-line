/* IRON LINE v0.18.3 — suppression, casualties and field works. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- suppression ---------- */
function addPin(u,m,v){if(m.veh||m.hp<=0)return;if(u&&u.cover)v*=u.cover.type==="trench"?.55:.75;if(G.smokeZones?.some(z=>z.t>0&&Math.hypot(m.x-z.x,(m.y-z.y)*1.2)<z.r))v*=.48;m.pin=Math.min(100,(m.pin||0)+v)}
// everyone near the point of impact keeps their head down, hit or not
function pinArea(x,y,rad,v,by){for(const u of G.U){if(u.p===by)continue;for(const m of u.m){const d=Math.hypot(m.x-x,(m.y-y)*1.3);if(d<rad)addPin(u,m,v*(1-d/rad*.5))}}
 for(const u of G.U){if(u.p===by)continue;for(const m of u.m)if(m.res&&Math.hypot(m.x-x,m.y-y)<rad)m.pin=Math.min(100,(m.pin||0)+v*.3)}}
const squadPin=u=>u.m.reduce((a,m)=>a+(m.pin||0),0)/(u.m.length||1);
/* ---------- voices ---------- */
const LINES={
 hit:{en:["I'm hit!","I've been hit!","My leg! I can't feel my leg!","That hurts…","I'm bleeding!"],zh:["我中槍了！","我中彈了！","我的腿！我的腿！","好痛……！","我流了很多血……"]},
 cry:{en:["Mum…","Mum, I want to go home…","Mother, help me…","Medic!","Help!","Don't leave me!","Is anyone there?","I'm so cold…"],zh:["媽媽……","媽……我想回家","媽媽……救我","醫護兵！！","救命！","不要丟下我！","有人嗎……","好冷……好冷……"]},
 weak:{en:["…Mum…","…cold…","…don't go…"],zh:["……媽……","……好冷……","……不要走……"]},
 res:{en:["Hang on! I'm coming!","Don't move. I'll get you out!","Look at me! Stay awake!","Cover me! We've got a casualty!"],zh:["撐住！我來了！","不要動，我帶你走！","看著我！不要睡！","掩護我！有人受傷！"]},
 ok:{en:["Bleeding stopped.","You're going to be okay. Hang on.","Get him evacuated!"],zh:["止血了。","你會沒事的，撐住。","把他送去後送點！"]}
};
const pickLine=k=>{const lang=window.IRON_LINE_I18N?.getLanguage?.()||localStorage.getItem("ironLineLang")||"en",list=LINES[k][lang==="zh"?"zh":"en"];return list[R()*list.length|0]};
function say(o,text,t=2.4){o.say=text;o.sayT=t}
const hearing=x=>clamp(1-Math.abs(x-cam.x)/(spanW()*.9),0,1);
let lastCry=-9,lastTalk=-9;
function cry(x,weak,fresh){if(mute||!ac||!G)return;const v=hearing(x);if(v<=.03||G.t-lastCry<(fresh?.25:1.1))return;lastCry=G.t;
 const t=ac.currentTime,d=fresh?.45+R()*.4:.7+R()*.7,o=ac.createOscillator(),lfo=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain(),f0=(fresh?330:200)+R()*130;
 o.type="sawtooth";o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*(fresh?1.35:1.08),t+d*.25);o.frequency.exponentialRampToValueAtTime(f0*.6,t+d);
 lfo.frequency.value=6+R()*4;lg.gain.value=f0*.045;lfo.connect(lg);lg.connect(o.frequency);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*(weak?.05:fresh?.17:.11),t+.07);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 g.gain.value*=window.IRON_LINE_AUDIO?.getVolumes?.().sfx??1;
 for(const[fr,q,a]of[[750+R()*150,6,1],[1250+R()*200,8,.6],[2700,10,.2]]){const b=ac.createBiquadFilter(),bg2=ac.createGain();b.type="bandpass";b.frequency.value=fr;b.Q.value=q;bg2.gain.value=a*2.2;o.connect(b);b.connect(bg2);bg2.connect(g)}
 g.connect(ac.destination);o.start(t);lfo.start(t);o.stop(t+d);lfo.stop(t+d)}
function talk(){/* Troop speech is disabled; battlefield effects remain active. */}
/* ---------- casualties ---------- */
const BLEED=[100,62,36];
function fallBody(f,x,y,dir,t=150,m){G.fx.push({type:"body",fac:f,x,y,dir,t,fall:0,s:m?.s,squadKind:m?.squadKind});const b=G.fx.filter(q=>q.type==="body");if(b.length>90)b[0].t=0;blood(x,y,1)}
function blood(x,y,s){if(!bgx)return;const r={x,y,s};G.blood.push(r);if(G.blood.length>260)G.blood.shift();stain(bgx,r,S)}
function down(u,m){const P=G.P[u.p],wounds=(m.wounds||0)+1;m.lastOutcome="WIA / DOWN";m.res=null;if(!m.woundedLogged){m.woundedLogged=true;if(G.stats?.[u.p])G.stats[u.p].wounded++}
 const c={m:Object.assign(m,{hp:0,wounds,pin:0,moving:false}),p:u.p,uid:u.id,k:u.k,lane:u.lane,fac:P.key,dir:P.dir,x:m.x,y:m.y,bleed:BLEED[wounds-1],r:null,stage:null,t:0,age:0,cryT:2+R()*2,state:"down",seed:R()*9,killer:m.killer||null};
 G.cas.push(c);blood(c.x,c.y,.9);const l=pickLine("hit");say(c,l,1.8);window.IRON_LINE_AUDIO?.play("wound",c.x,.42);cry(c.x,false,true)}
function release(c){if(c.r){c.r.res=null;c.r=null}c.stage=null}
function soldierLastWords(m,p){if(!m)return "";const record=m.rid?((G.recs||[]).find(r=>r.id===m.rid)||(G.camp?campSave().roster.find(r=>r.id===m.rid):null)):null,quote=record?assignLastWords(record):LAST_WORDS[Math.floor(R()*LAST_WORDS.length)],line=window.IRON_LINE_I18N?.getLanguage?.()==="zh"?(quote.zh||quote.en):quote.en;toast((m.label||m.name||"Soldier")+" — "+line,3600);return line}
function dies(c,quiet){release(c);c.gone=true;if(c.m){c.m.lastOutcome="KIA";soldierLastWords(c.m,c.p)}G.P[c.p].morale-=.55;if(!c.kiaLogged){c.kiaLogged=true;if(G.stats?.[c.p])G.stats[c.p].kia++;if(c.killer?.combatStats)c.killer.combatStats.kills++}fallBody(c.fac,c.x,c.y,c.dir,150,c.m||c.member||c);if(!quiet)cry(c.x,true)}
let findRescuer=c=>{const casualtyLane=c.lane??LANES.reduce((best,y,i)=>Math.abs(y-c.y)<Math.abs(LANES[best]-c.y)?i:best,0);let best=null,bd=46;for(const u of G.U){if(u.p!==c.p||u.K.armor||u.lane!==casualtyLane)continue;for(const m of u.m){if(m.hp<=0||m.res||(m.pin||0)>78||m.s==="remote")continue;const d=Math.hypot(m.x-c.x,m.y-c.y)+(u.id===c.uid?0:4)+(u.k==="eng"?2:0);if(d<bd){bd=d;best=m}}}return best};
function safeSpot(c){const casualtyLane=c.lane??LANES.reduce((best,y,i)=>Math.abs(y-c.y)<Math.abs(LANES[best]-c.y)?i:best,0);let best=null,bd=22;for(const cv2 of G.covers){if(cv2.lane!==casualtyLane)continue;const back=(c.x-cv2.x)*c.dir;if(back<-2)continue;const d=Math.abs(cv2.x-c.x);if(d<bd){bd=d;best=cv2}}
 return best?{x:best.x-c.dir*(best.type==="trench"?.1:1.7),y:c.y,cover:best}:{x:c.x-c.dir*14,y:c.y,cover:null}}
function stepTo(o,x,y,sp,dt){const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy);if(d<.01)return true;const k=Math.min(1,sp*dt/d);o.x+=dx*k;o.y+=dy*k;return d<.5}
function revive(c){const P=G.P[c.p],m=c.m;let u=G.U.find(u=>u.id===c.uid);
 if(!u){let bd=30;for(const o of G.U){if(o.p!==c.p||o.K.armor||o.lane!==c.lane)continue;const d=Math.abs(o.x-c.x);if(d<bd){bd=d;u=o}}}
 if(!u){const lane=c.lane??LANES.reduce((b,y,i)=>Math.abs(y-c.y)<Math.abs(LANES[b]-c.y)?i:b,0),k=c.k==="eng"?"eng":c.k;u={id:++G.uid,p:c.p,k,K:KINDS[k],lane,x:c.x,m:[],order:"hold",cover:null,skip:new Set(),charge:false,botT:0,mines:0};G.U.push(u)}
 Object.assign(m,{hp:22,x:c.x,y:c.y,limp:true,pin:30,res:null,hit:0,flash:0,lastOutcome:"RETURNED TO DUTY"});u.m.push(m);P.morale=Math.min(100,P.morale+.5);if(u.id===G.sel)panel()}
let scanT=0;
function casualties(dt){scanT-=dt;const scan=scanT<=0;if(scan)scanT=.5;
 for(const c of G.cas){if(c.gone)continue;c.age+=dt;c.sayT-=dt;
  const r=c.r;if(r&&(r.hp<=0||r.res!==c)){r.res=null;c.r=null;c.stage=null}
  c.bleed-=dt*(c.stage==="treat"?0:c.stage==="drag"?.35:1);if(c.bleed<=0){dies(c);continue}
  c.cryT-=dt;if(c.cryT<=0){c.cryT=4+R()*6;const weak=c.bleed<18,l=pickLine(weak?"weak":"cry");say(c,l);cry(c.x,weak);if(!weak)talk(l,c.x)}
  if(!c.r){
   if(c.age<14&&c.bleed>20){const ox=c.x;c.x-=c.dir*.22*dt;c.moving=true;if((ox*2|0)!==(c.x*2|0))blood(c.x,c.y,.3)}else c.moving=false;
   if(scan){const m=findRescuer(c);if(m){c.r=m;m.res=c;c.stage="go";if(R()<.6)say(m,pickLine("res"),2)}}continue}
  const m=c.r,sp=(m.limp?.65:1)*(1-.75*(m.pin||0)/100);m.pin=Math.max(0,(m.pin||0)-dt*14);
  m.moving=false;c.moving=false;
  if(c.stage==="go"){m.face=c.x>m.x?1:-1;m.moving=sp>.1;if(stepTo(m,c.x-c.dir*1.4,c.y,5.2*sp,dt)){c.stage="drag";c.to=safeSpot(c)}}
  else if(c.stage==="drag"){const ox=c.x;c.moving=true;m.moving=sp>.1;m.face=c.dir;const done=stepTo(c,c.to.x,c.to.y,1.9*sp,dt);m.x=c.x-c.dir*1.7;m.y=c.y+.1;
   if((ox|0)!==(c.x|0))blood(c.x,c.y,.35);if(done){c.stage="treat";c.t=c.k==="eng"?5:6.5}}
  else{c.t-=dt;m.face=c.x>m.x?1:-1;if(c.t<=0){say(m,pickLine("ok"),1.8);if(R()<(c.m.wounds>1?.3:.55)+(G.medic&&c.p===0?.3:0)){revive(c);if(G.stats?.[c.p])G.stats[c.p].returned++}else{c.m.lastOutcome="WIA / EVACUATED";if(G.camp&&c.m.rid)G.evac.push(c.m.rid);const P=G.P[c.p];P.morale=Math.min(100,P.morale+.6);P.sup+=12;G.saved[c.p]++;if(G.stats?.[c.p])G.stats[c.p].evacuated++}release(c);c.gone=true}}
  if(m.moving)m.walk+=dt*7}
 G.cas=G.cas.filter(c=>!c.gone)}
/* ---------- digging and mines ---------- */
function startDig(u){if(u.K.armor||u.cover||u.dig)return false;u.repairTarget=null;const x=u.m.reduce((a,m)=>a+m.x,0)/u.m.length;
 if(x<2||x>LEN-2){toast("MOVE ONTO THE FIELD FIRST",900);return false}
 const nearby=G.covers.filter(c=>c.lane===u.lane&&Math.abs(c.x-x)<4).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x));
 if(nearby.length){
  // The field lesson also accepts occupying an existing position.
  if(G.tutorial?.active&&FIELD_GUIDE[G.tutorial.step]?.event==="cover"&&u.p===G.me){
   const available=nearby.find(c=>G.U.filter(o=>o!==u&&o.p===u.p&&o.cover===c).length<2);
   if(available&&dig(u,available)){u.order="hold";fieldGuideEvent("cover");toast(uiText("EXISTING COVER OCCUPIED","已進入現有掩體"),1200);return true}
  }
  toast("TOO CLOSE TO OTHER COVER",900);return false
 }
 u.order="hold";u.x=x;u.lay=null;u.dig={t:0,need:u.k==="eng"?7:22};if(G.camp&&G.M.id===0&&u.p===0)fieldGuideEvent("cover");return true}
function cancelWork(u){u.dig=null;u.lay=null}
function startMines(u){if(u.k!=="eng"||!u.mines||u.lay||u.dig)return false;u.repairTarget=null;if(u.cover){u.skip.add(u.cover.id);u.cover=null}u.order="hold";u.x=u.m.reduce((a,m)=>a+m.x,0)/u.m.length;u.lay={t:0,need:5};return true}
function work(u,dt){if(u.repairTarget){const target=G.U.find(o=>o.id===u.repairTarget&&o.p===u.p&&o.K.armor),vehicle=target?.m.find(m=>m.veh&&m.hp>0);if(!vehicle){u.repairTarget=null;if(u.order==="repair")u.order="hold";if(G.sel===u.id)panel();return}const workers=u.m.filter(m=>m.hp>0&&!m.res&&(m.pin||0)<42&&!m.limp&&!m.moving).length,threat=G.U.some(o=>o.p!==u.p&&(o.lane===target.lane&&Math.abs(o.x-vehicle.x)<18||o.lane===u.lane&&Math.abs(o.x-u.x)<16)&&o.m.some(m=>m.hp>0));if(Math.abs(u.x-vehicle.x)<=9&&!threat&&workers){const repairRate=vehicle.max/30;vehicle.hp=Math.min(vehicle.max,vehicle.hp+repairRate*dt);u.repairHudT=(u.repairHudT||0)-dt;if(u.repairHudT<=0){u.repairHudT=.65;if(G.sel===u.id)panel()}if(vehicle.hp>=vehicle.max-0.01){vehicle.hp=vehicle.max;u.repairTarget=null;u.order="hold";toast(uiText("VEHICLE REPAIRS COMPLETE","裝甲載具維修完成"),1400);if(G.sel===u.id)panel()}}return}const job=u.dig||u.lay;if(!job)return;const busy=u.m.filter(m=>!m.res&&(m.pin||0)<60&&!m.moving).length/(u.m.length||1);job.t+=dt*busy*(1+(u.m[0]?.unitWork||0))*(u.k==="eng"&&G.P[u.p].key==="tw"?1.45:1);
 if(busy>0&&R()<dt*5){const m=u.m[R()*u.m.length|0];G.fx.push({type:"dirt",x:m.x+(R()-.5)*2,y:m.y,z:.3,vx:(R()-.5)*3,vz:5+R()*3,t:.5,s:.22})}
 if(job.t<job.need)return;if(u.lay&&G.mines.filter(n=>n.p===u.p).length>=20){u.lay=null;if(u.p===G.me)toast("NO MORE MINES IN RESERVE",900);return}const d=G.P[u.p].dir;
 if(u.dig){const c={type:"trench",x:u.x,lane:u.lane,id:G.nextCover++,dug:true};G.covers.push(c);u.dig=null;if(bgx)trench(bgx,c.x,rnd(c.id*31+5),DEPTH,S,LANES[c.lane]-6,LANES[c.lane]+6);dig(u,c);u.botT=25+R()*15;if(u.p===G.me)toast("TRENCH READY",900)}
 else{u.lay=null;u.mines--;const x=clamp(u.x+d*7,3,LEN-3);for(let i=0;i<5;i++)G.mines.push({x:x+(R()-.5)*3,y:LANES[u.lane]-4.6+i*2.3,p:u.p,arm:1.5,det:0});if(u.p===G.me)toast("MINEFIELD LAID",900)}
 if(G.sel===u.id)panel()}
function mines(dt){for(const n of G.mines){n.arm-=dt;let swept=false;
  for(const u of G.U){if(u.p===n.p)continue;
   for(const m of u.m){const dx=Math.abs(m.x-n.x),dy=Math.abs(m.y-n.y);
    if(u.k==="eng"){if(dx<6&&dy<3){swept=true;n.det+=dt/u.m.length*2}continue} // sappers probe carefully
    if(n.arm<=0&&!n.gone&&dx<(m.veh?5:1.3)&&dy<(m.veh?3.5:1.5)){n.gone=true;explode(n.x,n.y,2.6,false);if(m.veh){hurt(u,m,280,n.p,"blast");m.limp=true}splash(n.x,n.y,3.4,75,40,n.p,false)}}}
  if(swept&&n.det>2){n.gone=true;if(n.p!==G.me)toast("MINE DETECTED",500)}}
 G.mines=G.mines.filter(n=>!n.gone)}
