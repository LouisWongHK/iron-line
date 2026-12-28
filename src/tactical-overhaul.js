/* IRON LINE v0.16.0 tactical warfare layer */
(()=>{
"use strict";
const HP={wall:150,ruin:115,bags:70,logs:85,teeth:165,concrete:165,barrier:165};
const TYPES={"hostomel":"Airfield seizure","irpin":"Urban defence","hangars":"Industrial clearance","kyiv-outskirts":"Rearguard withdrawal","sievierodonetsk":"Industrial strongpoint","lysychansk-crossings":"River crossing","siverskyi-donets":"Riverbank rearguard","kharkiv":"Urban counterattack","izyum-forest-road":"Forest-road ambush","kherson-riverfront":"Riverfront assault","bakhmut":"Urban attrition","robotyne-belt":"Fortified belt breach","orikhiv-fields":"Mechanised defence","avdiivka-urban":"Fortified urban attack","kursk-borderland":"Borderland manoeuvre","pokrovsk-railhub":"Rail and logistics hub","taoyuan-airport":"Airfield denial","taipei-city":"Dense urban defence","danshui-beach":"Coastal defence","hong-kong":"Harbour urban corridor","tiananmen-square":"Open civic square","gaza-urban-edge":"Urban perimeter","gaza-displacement":"Evacuation corridor","gaza-ruined-district":"Ruined district","gaza-ceasefire":"Ceasefire security corridor","gaza-recovery":"Post-offensive stabilisation","iran-gulf-alert":"Coastal alert","iran-airbase":"Airbase defence","iran-strait":"Strait chokepoint","iran-spillover":"Regional defensive line","iran-last-channel":"Final urban corridor"};
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
function mapFeatures(id){const h=hash(id),urban=/urban|city|gaza|taipei|hong-kong|tiananmen|avdiivka|kharkiv|bakhmut/.test(id),coast=/beach|river|strait|gulf|coast|crossing|donets|kherson/.test(id),industrial=/hangar|railhub|sievier|pokrovsk/.test(id),pool=urban?["wall","ruin","bags","wall"]:coast?["bags","trench","logs","teeth"]:industrial?["wall","ruin","logs","bags"]:["trench","bags","logs","teeth"];return Array.from({length:4},(_,i)=>[pool[(h+i*7)%pool.length],28+((h>>>((i*5)%24))+i*43)%205,(h+i*2)%3])}
const oldEnlist=enlistCustom;enlistCustom=function(u){if(G?._aiDeploying)return null;return oldEnlist(u)};
const oldSpawn=spawn;spawn=function(...a){const u=oldSpawn(...a);if(u&&G?.mode==="duo"&&(G._aiDeploying||u.p===1)){u.aiControlled=true;u.aiCommander=G._activeCommander||(u.p===1?"Aggressor":null)}if(u&&!u.K?.armor)u.composition={support:u.m.filter(m=>/lmg|pkm|m2|m249/i.test((m.w||[]).join(" "))).length,antiArmour:u.m.filter(m=>/rpg|atgm|javelin|at4/i.test((m.w||[]).join(" "))).length,medic:u.m.filter(m=>m.medic||/medic|corpsman/i.test(m.label||"")).length,recon:u.m.filter(m=>/sniper|scout|recon|dmr/i.test(m.label||"")).length};return u};
const oldShoot=shoot;shoot=function(u,m,wi,w,dt){if(m?.suppressionState==="pinned")dt*=.68;else if(m?.suppressionState==="shaken")dt*=.88;if(u?.composition?.support&&/lmg|pkm|m2|m249|machinegun/i.test(w))dt*=1.08;return oldShoot(u,m,wi,w,dt)};
const oldCampMap=campMap;campMap=function(){oldCampMap();if(!G)return;const id=G.mapId||"hostomel";G.missionProfile={type:TYPES[id]||"Combined-arms engagement"};G.destroyedCovers=G.destroyedCovers||[];for(const [type,x,lane] of mapFeatures(id)){if(G.covers.some(c=>c.lane===lane&&Math.abs(c.x-x)<5))continue;G.covers.push({type,x,lane,id:G.covers.length,hp:HP[type]||100,maxHp:HP[type]||100,damageStage:0,missionFeature:true})}G.nextCover=G.covers.length};
const oldCampStart=campStart;campStart=function(i){const r=oldCampStart(i);if(G?.camp&&G.missionProfile){G.M.missionType=G.missionProfile.type;G.M.briefEn=(G.M.briefEn||"")+" Mission type: "+G.missionProfile.type+".";G.M.brief=(G.M.brief||"")+" 作戰類型："+G.missionProfile.type+"。";toast("MISSION TYPE · "+G.missionProfile.type,2400)}return r};
function drawStructures(){if(!G||!bgx?.canvas||!S||!LANES)return;const stamp=JSON.stringify([(G.covers||[]).map(o=>[o.id,o.type,o.x,o.lane,o.hp]),(G.destroyedCovers||[]).map(o=>[o.id,o.type,o.x,o.lane])]);if(G._coverCanvas===bgx.canvas&&G._coverStamp===stamp)return;const c=bgx;c.save();const draw=(o,broken)=>{c.save();c.translate(o.x*S,(LANES[o.lane]??LANES[1])*S);c.scale(S,S);if(broken){const concrete=o.material==="concrete"||o.type==="teeth"||o.type==="concrete"||o.type==="barrier";c.fillStyle=concrete?"#77766a":"#51483a";c.beginPath();c.moveTo(-4,0);c.lineTo(-2,-1.5);c.lineTo(0,-.8);c.lineTo(2,-2);c.lineTo(4,0);c.closePath();c.fill();if(concrete){c.fillStyle="#625f55";c.fillRect(-3.2,-.35,1.7,.35);c.fillRect(-.9,-.6,2.4,.6);c.fillRect(2.1,-.22,1.25,.22)}}else if(o.type==="wall"||o.type==="ruin"){c.fillStyle=o.type==="wall"?"#716b5a":"#625d50";c.strokeStyle="#28261f";c.fillRect(-3.4,-2.1,6.8,2.1);c.strokeRect(-3.4,-2.1,6.8,2.1)}else if(o.type==="bags"){c.fillStyle="#9a8b62";for(let i=0;i<5;i++){c.beginPath();c.ellipse(-2.4+(i%3)*2.2,-.45-(i>2?.85:0),1.15,.58,0,0,Math.PI*2);c.fill()}}else if(o.type==="logs"){c.strokeStyle="#51402a";c.lineWidth=1.1;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-3,-1.7+i*.65);c.lineTo(3,-1.7+i*.65);c.stroke()}}else if(o.type==="teeth"){c.fillStyle="#9b9887";for(let i=0;i<3;i++){c.beginPath();c.moveTo(-3+i*2.2,0);c.lineTo(-2.2+i*2.2,-2.5);c.lineTo(-1.3+i*2.2,0);c.closePath();c.fill()}}c.restore()};for(const o of G.covers||[])if(o.type!=="trench"&&o.type!=="crater")draw(o,false);for(const o of G.destroyedCovers||[])draw(o,true);c.restore();G._coverCanvas=bgx.canvas;G._coverStamp=stamp}
const oldPaint=paint;paint=function(){oldPaint();drawStructures()};
function damageFieldworks(x,y,r,big){
 if(!G||!Array.isArray(G.covers))return;
 G.destroyedCovers=G.destroyedCovers||[];
 let changed=false;
 const radius=Math.max(3,r*1.55);
 for(const o of [...G.covers]){
  if(!HP[o.type])continue;
  const cy=LANES[o.lane]??y,d=Math.hypot(o.x-x,(cy-y)*.62);
  if(d>radius)continue;
  const concrete=o.type==="teeth"||o.type==="concrete"||o.type==="barrier";
  const maxHp=Number.isFinite(o.maxHp)&&o.maxHp>0?o.maxHp:HP[o.type];
  const currentHp=Number.isFinite(o.hp)?o.hp:maxHp;
  o.maxHp=maxHp;
  const sizeScale=Math.max(.45,Math.min(1.65,r/3.2));
  const materialScale=concrete?(big?1.9:.48):1;
  const damage=(big?42:26)*sizeScale*(1-d/radius)*materialScale;
  const previousStage=o.damageStage||0;
  o.hp=Math.max(0,currentHp-damage);
  if(concrete){
   const integrity=o.hp/maxHp;
   o.damageStage=o.hp<=0?3:integrity<=.38?2:integrity<=.76?1:0;
   if(o.damageStage!==previousStage){
    changed=true;
    window.IRON_LINE_VFX?.burst("impact",o.x,cy,o.damageStage>=2?.9:.55);
   }
  }
  if(o.type==="trench"){
   o.hp=Math.max(HP.trench*.35,o.hp);
   o.blastWorn=true;
   G.scars=G.scars||[];
   G.scars.push({x:o.x,y:cy,r:.65+Math.min(.55,r*.045)});
   continue;
  }
  if(o.hp>0)continue;
  G.covers=G.covers.filter(q=>q!==o);
  G.destroyedCovers.push({...o,material:concrete?"concrete":o.type,destroyedAt:G.t||0});
  G.scars=G.scars||[];
  G.scars.push({x:o.x,y:cy,r:1.15+Math.min(1.1,r*.08)});
  for(const u of G.U||[])if(u.cover===o){u.cover=null;u.dig=null}
  window.IRON_LINE_VFX?.burst("smoke",o.x,cy,concrete?1.55:1.25);
  window.IRON_LINE_AUDIO?.play("collapse",o.x,concrete?.6:.45);
  changed=true;
 }
 if(changed){G._coverCanvas=null;paint()}
}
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