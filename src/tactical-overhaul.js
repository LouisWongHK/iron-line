/* IRON LINE v0.16.0 tactical warfare layer */
(()=>{
"use strict";
const HP={wall:190,ruin:220,bags:125,logs:120,teeth:165,concrete:165,barrier:165,bunker:620,building:420};
const TYPES={"hostomel":"Airfield seizure","irpin":"Urban defence","hangars":"Industrial clearance","kyiv-outskirts":"Rearguard withdrawal","sievierodonetsk":"Industrial strongpoint","lysychansk-crossings":"River crossing","siverskyi-donets":"Riverbank rearguard","kharkiv":"Urban counterattack","izyum-forest-road":"Forest-road ambush","kherson-riverfront":"Riverfront assault","bakhmut":"Urban attrition","robotyne-belt":"Fortified belt breach","orikhiv-fields":"Mechanised defence","avdiivka-urban":"Fortified urban attack","kursk-borderland":"Borderland manoeuvre","pokrovsk-railhub":"Rail and logistics hub","taoyuan-airport":"Airfield denial","taipei-city":"Dense urban defence","danshui-beach":"Coastal defence","hong-kong":"Harbour urban corridor","tiananmen-square":"Open civic square","gaza-urban-edge":"Urban perimeter","gaza-displacement":"Evacuation corridor","gaza-ruined-district":"Ruined district","gaza-ceasefire":"Ceasefire security corridor","gaza-recovery":"Post-offensive stabilisation","iran-gulf-alert":"Coastal alert","iran-airbase":"Airbase defence","iran-strait":"Strait chokepoint","iran-spillover":"Regional defensive line","iran-last-channel":"Final urban corridor"};
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
function mapFeatures(id){const h=hash(id),urban=/urban|city|gaza|taipei|hong-kong|tiananmen|avdiivka|kharkiv|bakhmut/.test(id),coast=/beach|river|strait|gulf|coast|crossing|donets|kherson/.test(id),industrial=/hangar|railhub|sievier|pokrovsk/.test(id),pool=urban?["wall","ruin","bags","wall"]:coast?["bags","trench","logs","teeth"]:industrial?["wall","ruin","logs","bags"]:["trench","bags","logs","teeth"];return Array.from({length:4},(_,i)=>[pool[(h+i*7)%pool.length],28+((h>>>((i*5)%24))+i*43)%205,(h+i*2)%3])}
const oldEnlist=enlistCustom;enlistCustom=function(u){if(G?._aiDeploying)return null;return oldEnlist(u)};
const oldSpawn=spawn;spawn=function(...a){const u=oldSpawn(...a);if(u&&G?.mode==="duo"&&(G._aiDeploying||u.p===1)){u.aiControlled=true;u.aiCommander=G._activeCommander||(u.p===1?"Aggressor":null)}if(u&&!u.K?.armor)u.composition={support:u.m.filter(m=>/lmg|pkm|m2|m249/i.test((m.w||[]).join(" "))).length,antiArmour:u.m.filter(m=>/rpg|atgm|javelin|at4/i.test((m.w||[]).join(" "))).length,medic:u.m.filter(m=>m.medic||/medic|corpsman/i.test(m.label||"")).length,recon:u.m.filter(m=>/sniper|scout|recon|dmr/i.test(m.label||"")).length};return u};
const oldShoot=shoot;shoot=function(u,m,wi,w,dt){if(m?.suppressionState==="pinned")dt*=.68;else if(m?.suppressionState==="shaken")dt*=.88;if(u?.composition?.support&&/lmg|pkm|m2|m249|machinegun/i.test(w))dt*=1.08;return oldShoot(u,m,wi,w,dt)};
const oldCampMap=campMap;campMap=function(){oldCampMap();if(!G)return;const id=G.mapId||"hostomel";G.missionProfile={type:TYPES[id]||"Combined-arms engagement"};G.destroyedCovers=G.destroyedCovers||[];for(const [type,x,lane] of mapFeatures(id)){if(G.covers.some(c=>c.lane===lane&&Math.abs(c.x-x)<5))continue;G.covers.push({type,x,lane,id:G.covers.length,hp:HP[type]||100,maxHp:HP[type]||100,damageStage:0,missionFeature:true})}G.nextCover=G.covers.length};
const oldCampStart=campStart;campStart=function(i){const r=oldCampStart(i);if(G?.camp&&G.missionProfile){G.M.missionType=G.missionProfile.type;G.M.briefEn=(G.M.briefEn||"")+" Mission type: "+G.missionProfile.type+".";G.M.brief=(G.M.brief||"")+" 作戰類型："+G.missionProfile.type+"。";toast("MISSION TYPE · "+G.missionProfile.type,2400)}return r};
function drawStructures(){
 if(!G||!bgx?.canvas||!S||!LANES)return;
 const stamp=JSON.stringify([(G.covers||[]).map(o=>[o.id,o.type,o.x,o.lane,o.hp,o.damageStage]),(G.destroyedCovers||[]).map(o=>[o.id,o.type,o.x,o.lane,o.material]),(G.destroyedWire||[]).map(w=>[w.x,w.lane,w.destroyed])]);
 if(G._coverCanvas===bgx.canvas&&G._coverStamp===stamp)return;
 const c=bgx;c.save();
 // Active cover is drawn once in the foreground; terrain cache contains rubble only.
 for(const o of G.destroyedCovers||[]){
  c.save();c.translate(o.x*S,(LANES[o.lane]??LANES[1])*S);c.scale(S,S);
  const heavy=o.type==="bunker"||o.type==="building"||o.type==="ruin"||o.material==="concrete"||o.type==="teeth"||o.type==="barrier";
  const half=o.type==="building"?8.2:o.type==="bunker"?7.2:o.type==="ruin"?6.4:heavy?3.5:4.3;
  c.fillStyle=heavy?"#5b574c":"#504635";c.strokeStyle="#28251e";c.lineWidth=.11;
  c.beginPath();c.moveTo(-half,0);c.lineTo(-half*.78,-.7);c.lineTo(-half*.42,-.38);c.lineTo(-half*.12,-1.05);c.lineTo(half*.22,-.48);c.lineTo(half*.62,-.82);c.lineTo(half,0);c.closePath();c.fill();c.stroke();
  for(let i=0;i<7;i++){const px=-half*.78+i*(half*1.56/6),py=-.18-(i%3)*.12;c.fillStyle=i%2?"#827763":"#706754";c.fillRect(px,py,.58,.28);c.fillStyle="#40382c";c.fillRect(px+.08,py+.23,.3,.09)}
  if(heavy){c.strokeStyle="#302a20";c.lineWidth=.16;c.beginPath();c.moveTo(-half*.55,-.24);c.lineTo(-half*.2,-.66);c.lineTo(half*.05,-.2);c.lineTo(half*.34,-.52);c.stroke()}
  c.restore();
 }
 for(const w of G.destroyedWire||[]){
  c.save();c.translate(w.x*S,(LANES[w.lane]??LANES[1])*S);c.scale(S,S);c.strokeStyle="#28251f";c.lineWidth=.09;
  for(let i=-5;i<=5;i++){c.beginPath();c.ellipse(i*1.25,.25+Math.sin(i)*.18,.76,.28,.25,0,Math.PI*2);c.stroke()}
  c.restore();
 }
 c.restore();G._coverCanvas=bgx.canvas;G._coverStamp=stamp;
}
const oldPaint=paint;paint=function(){oldPaint();G._coverCanvas=null;drawStructures()};
function damageFieldworks(x,y,r,big){
 if(!G||!Array.isArray(G.covers))return;
 G.destroyedCovers=G.destroyedCovers||[];G.destroyedWire=G.destroyedWire||[];
 let changed=false;const radius=Math.max(3,r*1.55);
 for(const o of [...G.covers]){
  if(!HP[o.type])continue;
  const cy=LANES[o.lane]??y,d=Math.hypot(o.x-x,(cy-y)*.62);if(d>radius)continue;
  const concrete=o.type==="teeth"||o.type==="concrete"||o.type==="barrier",bunker=o.type==="bunker";
  const maxHp=Number.isFinite(o.maxHp)&&o.maxHp>0?o.maxHp:HP[o.type],currentHp=Number.isFinite(o.hp)?o.hp:maxHp;o.maxHp=maxHp;
  const sizeScale=Math.max(.45,Math.min(1.65,r/3.2));
  const materialScale=bunker?(big?1.48:.24):concrete?(big?1.9:.48):o.type==="building"?(big?1.45:.38):o.type==="ruin"?(big?1.24:.68):1;
  const damage=(big?42:26)*sizeScale*(1-d/radius)*materialScale,previousStage=o.damageStage||0;
  o.hp=Math.max(0,currentHp-damage);
  const integrity=o.hp/maxHp,thresholds=concrete||bunker?[.76,.38]:[.68,.34];
  o.damageStage=o.hp<=0?3:integrity<=thresholds[1]?2:integrity<=thresholds[0]?1:0;
  if(o.damageStage!==previousStage){changed=true;window.IRON_LINE_VFX?.burst("impact",o.x,cy,o.damageStage>=2?.9:.55)}
  if(o.hp>0)continue;
  G.covers=G.covers.filter(q=>q!==o);G.destroyedCovers.push({...o,material:concrete?"concrete":bunker?"reinforced-concrete":o.type,destroyedAt:G.t||0});
  G.scars=G.scars||[];G.scars.push({x:o.x,y:cy,r:(o.type==="building"||o.type==="bunker"?2.2:1.15)+Math.min(1.1,r*.08)});
  for(const u of G.U||[])if(u.cover===o){u.cover=null;u.dig=null;u.coverSlot=null}
  window.IRON_LINE_VFX?.burst("smoke",o.x,cy,concrete||bunker?1.75:1.35);
  window.IRON_LINE_AUDIO?.play("collapse",o.x,concrete||bunker?.65:.45);changed=true;
 }
 for(const w of [...(G.wire||[])]){
  const cy=LANES[w.lane]??y,d=Math.hypot(w.x-x,(cy-y)*.62),wireRadius=radius*.9;if(d>wireRadius)continue;
  const maxHp=Number.isFinite(w.maxHp)&&w.maxHp>0?w.maxHp:78,previousStage=w.damageStage||0;w.maxHp=maxHp;
  w.hp=Math.max(0,(Number.isFinite(w.hp)?w.hp:maxHp)-(big?42:26)*sizeScaleForWire(r)*(1-d/wireRadius)*(big?1.18:.22));
  const integrity=w.hp/maxHp;w.damageStage=w.hp<=0?3:integrity<=.35?2:integrity<=.72?1:0;
  if(w.damageStage!==previousStage)changed=true;
  if(w.hp<=0){G.wire=G.wire.filter(q=>q!==w);G.destroyedWire.push({...w,destroyed:true});changed=true}
 }
 if(changed){G._coverCanvas=null;paint()}
}
function sizeScaleForWire(r){return Math.max(.45,Math.min(1.65,r/3.2))}
const oldExplode=explode;explode=function(x,y,r,big){const out=oldExplode(x,y,r,big);if(big)window.IRON_LINE_VFX?.burst("impact",x,y,Math.min(3,r*.3));damageFieldworks(x,y,r,big);return out};
const oldHurt=hurt;hurt=function(u,m,d,by,k){const out=oldHurt(u,m,d,by,k);if(m?.veh&&m.hp>0){const q=m.hp/Math.max(1,m.max||1);if(q<.58)m.damageSmoke=true;if(q<.28)m.limp=true}return out};
function brain(name,side,style,cooldown){return{name,side,style,cooldown,lastLane:1,lastOrder:"ASSESSING",orderClock:0}}
function ensureBrains(){if(G?.mode==="duo"){G.aiAlly=G.aiAlly||brain("Guardian",0,"support",5);G.aiAggressor=G.aiAggressor||brain("Aggressor",1,"assault",6);G.aiRival=G.aiRival||brain("Flanker",1,"flank",8);if(!Number.isFinite(G.aiAllySupply))G.aiAllySupply=420}}
function strength(side,lane){return G.U.filter(u=>u.p===side&&u.lane===lane).reduce((n,u)=>n+(u.K?.armor?2.3:Math.max(.6,u.m.filter(m=>m.hp>0).length/4)),0)}
function chooseLane(b){const own=[0,1,2].map(l=>strength(b.side,l)),enemy=[0,1,2].map(l=>strength(1-b.side,l));let score;if(b.style==="support"){const player=[0,1,2].map(l=>G.U.filter(u=>u.p===G.me&&!u.aiControlled&&u.lane===l).reduce((n,u)=>n+(u.K?.armor?2:Math.max(.6,u.m.filter(m=>m.hp>0).length/4)),0));score=enemy.map((v,i)=>v*1.55+player[i]*.55-own[i]*1.05)}else{score=enemy.map((v,i)=>2.8/(1+v)-own[i]*.16)}const jitter=score.map(v=>v+(Math.random()-.5)*.18),best=Math.max(...jitter),choices=jitter.map((v,i)=>({v,i})).filter(x=>best-x.v<.22).map(x=>x.i);let lane=choices[Math.floor(Math.random()*choices.length)];if(lane===b.lastLane&&choices.length>1)lane=choices.find(x=>x!==lane);b.lastLane=lane;return lane}
function chooseUnit(b,lane){const own=G.U.filter(u=>u.p===b.side),enemy=G.U.filter(u=>u.p!==b.side&&u.lane===lane&&u.m.some(m=>m.hp>0)),armour=enemy.some(u=>u.K?.armor),inf=enemy.filter(u=>!u.K?.armor).reduce((n,u)=>n+u.m.filter(m=>m.hp>0).length,0),damaged=own.some(u=>u.K?.armor&&u.m.some(m=>m.hp<m.max*.78)),has=k=>hasUnit(G.P[b.side].D,k),order=[];if(armour)order.push("atgm","drone","rpg");if(damaged)order.push("eng");if(inf>=6)order.push("mg","sniper");if((G.weather?.vision||1)<.78)order.push("sniper","drone");if(b.style==="flank")order.push("rifle","sniper","ifv","apc","mg");else order.push("mg","rifle","eng","ifv","apc");order.push("rifle","mg","eng","rpg","atgm","ifv","apc");return order.find(k=>has(k)&&KINDS[k])||"rifle"}
function deploy(b){const lane=chooseLane(b),kind=chooseUnit(b,lane),ally=b.name==="Guardian",P=G.P[b.side];G._aiDeploying=true;G._activeCommander=b.name;let u,playerSupply=P.sup;try{if(ally)P.sup=G.aiAllySupply;u=spawn(b.side,kind,lane,false,b.side===0?14:LEN-14);if(ally)G.aiAllySupply=P.sup}finally{P.sup=playerSupply;G._aiDeploying=false;G._activeCommander=null}if(!u){b.lastOrder="AI RESERVE LOW · WAITING";b.cooldown=4;return}u.aiControlled=true;u.aiCommander=b.name;u.aiPersonality=b.style;u.tacticalRole=kind;u.order="adv";if(b.style==="support"&&!u.K.armor){const c=G.covers.filter(c=>c.lane===lane&&Math.abs(c.x-u.x)<22).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];if(c)dig(u,c)}b.lastOrder=(b.style==="flank"?"PROBING ":"REINFORCING ")+kind.toUpperCase()+" · LANE "+(lane+1);b.cooldown=(b.side===0?14:12)+Math.random()*3+(G.aiLevel===3?-1.5:0)}
function commandUnits(b,dt){b.orderClock-=dt;if(b.orderClock>0)return;b.orderClock=.65;const units=G.U.filter(u=>u.aiCommander===b.name);for(const u of units){if(!u.m.some(m=>m.hp>0))continue;const foes=G.U.filter(o=>o.p!==u.p&&o.lane===u.lane&&o.m.some(m=>m.hp>0)),nearest=foes.sort((a,c)=>Math.abs(a.x-u.x)-Math.abs(c.x-u.x))[0],distance=nearest?Math.abs(nearest.x-u.x):Infinity,pin=typeof squadPin==="function"?squadPin(u):0,dir=G.P[u.p].dir,coverCandidates=G.covers.filter(c=>c.lane===u.lane&&!u.skip.has(c.id)&&G.U.filter(o=>o!==u&&o.p===u.p&&o.cover===c).length<2&&Math.abs(c.x-u.x)<26).sort((a,c)=>Math.abs(a.x-u.x)-Math.abs(c.x-u.x));const takeCover=()=>{if(u.cover)return true;if(coverCandidates.length){dig(u,coverCandidates[0]);u.order="hold";return true}return false};if(pin>76){if(!takeCover()&&!u.dig&&typeof startDig==="function")startDig(u);u.order="hold";b.lastOrder="PINNED · HOLDING LANE "+(u.lane+1);continue}if(b.style==="support"&&!nearest){const players=G.U.filter(o=>o.p===G.me&&!o.aiControlled&&o.lane===u.lane);const front=players.length?Math.max(...players.map(o=>o.x*dir))*dir:null;const gap=front===null?Infinity:(front-u.x*dir);if(gap>22){if(u.cover)advance(u);else u.order="adv"}else{if(!takeCover()&&!u.cover)u.order="hold"}continue}if(distance>36){if(u.cover||u.order==="hold")advance(u);else u.order="adv";continue}if(distance<=36){if(!u.cover&&coverCandidates.length&&distance<33)takeCover();else if(!u.cover&&distance<25&&typeof startDig==="function")startDig(u);else u.order="hold";b.lastOrder=(distance<20?"ENGAGED ":"CONTACT · ")+u.k.toUpperCase()+" · LANE "+(u.lane+1)}}}
function updateBrains(dt){if(!G||G.over||G.pause||G.mode!=="duo")return;ensureBrains();G.aiAllySupply=Math.min(900,(G.aiAllySupply||420)+6.5*dt);for(const b of [G.aiAlly,G.aiAggressor,G.aiRival]){if(b.name!=="Aggressor"){b.cooldown-=dt;if(b.cooldown<=0)deploy(b)}commandUnits(b,dt)}}
function updateSuppression(dt){
 if(!G)return;
 const stage=p=>p>=88?"routed":p>=68?"panic":p>=42?"shaken":p>=18?"suppressed":"calm";
 for(const u of G.U){
  const avg=typeof squadPin==="function"?squadPin(u):0;
  if(u.K?.armor)continue;
  u.moraleState=stage(avg);
  for(const m of u.m){
   const old=m.suppressionState||"calm",p=m.pin||0,next=stage(p);
   m.suppressionState=next;
   if((next==="panic"||next==="routed")&&old!==next)window.IRON_LINE_AUDIO?.play("suppression",m.x,.22);
  }
  if(avg>=88&&!u.cover&&!u._suppressionPause){u._suppressionPause=true;u.order="hold";u.moraleBreakT=3.5;}
  if(u._suppressionPause){u.moraleBreakT=Math.max(0,(u.moraleBreakT||0)-(dt||1/30));if(avg<34||u.moraleBreakT<=0){u._suppressionPause=false;if(u.order==="hold"&&avg<34)u.order="adv"}}
 }
}
function vehicleSmoke(dt){for(const u of G.U||[])for(const m of u.m||[])if(m.veh&&m.hp>0&&m.hp<m.max*.58){m.damageSmokeClock=(m.damageSmokeClock||0)-dt;if(m.damageSmokeClock<=0){window.IRON_LINE_VFX?.burst("smoke",m.x,m.y,m.hp<m.max*.28?1.5:.8);if(m.hp<m.max*.28)window.IRON_LINE_VFX?.burst("impact",m.x,m.y,.55);m.damageSmokeClock=m.hp<m.max*.28?.65:1.8}}}
const oldStep=step;step=function(dt){const r=oldStep(dt);if(G&&!G.over){updateBrains(dt);updateSuppression(dt);vehicleSmoke(dt)}return r};
function buildPanel(){const h=document.getElementById("hud");if(!h||document.getElementById("commanderPanel"))return;const p=document.createElement("div");p.id="commanderPanel";p.setAttribute("aria-live","polite");p.innerHTML="<b>COMMAND NETWORK</b><div class='commanderRows'></div>";h.appendChild(p)}
function renderPanel(){const p=document.getElementById("commanderPanel");if(!p)return;if(!G||G.mode!=="duo"||G.over||document.getElementById("hud")?.style.display==="none"){p.hidden=true;return}p.hidden=false;const rows=[["YOU","DIRECT COMMAND"],[G.aiAlly?.name||"Guardian",(G.aiAlly?.lastOrder||"ASSESSING")+" · SUP "+Math.floor(G.aiAllySupply||0)],[G.aiAggressor?.name||"Aggressor",G.aiAggressor?.lastOrder||"PRIMARY ENEMY AI"],[G.aiRival?.name||"Flanker",G.aiRival?.lastOrder||"ASSESSING"]];p.querySelector(".commanderRows").innerHTML=rows.map((r,i)=>"<div class='commanderRow c"+i+"'><b>"+r[0]+"</b><span>"+r[1]+"</span></div>").join("")}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",buildPanel);else buildPanel();setInterval(renderPanel,800);
window.IRON_LINE_TACTICAL=Object.freeze({version:"0.16.3",damageFieldworks,updateBrains,updateSuppression,missionTypes:TYPES});
})();