/* IRON LINE v0.18.3 — national doctrine and field structures. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- v0.11.7 national doctrine, field works and veterancy ---------- */
const NATIONAL_DOCTRINE={
 // All multipliers are explicit gameplay abstractions, not national capability ratings.
 ua:{accuracy:1.18,rate:1.06,reload:1.08,nerve:1.16,range:1.10,damage:1.02,coverReduction:.12,coverAccuracy:.04,counterAttack:1.10,facilityLimit:3,vision:1.22,structure:"droneWorkshop",structureName:"Drone workshop",cost:280,interval:42},
 ru:{accuracy:1.04,rate:1.10,reload:1.12,nerve:1.08,range:1.02,damage:1.02,closeCombat:1.12,facilityLimit:2,vision:1.00,structure:"missileSilo",structureName:"Missile command post",cost:340,interval:52},
 tw:{accuracy:1.22,rate:1.07,reload:1.08,nerve:1.16,range:1.16,damage:1.02,coverReduction:.22,coverAccuracy:.10,engineerWork:1.45,facilityLimit:3,vision:1.25,structure:"coastalBunker",structureName:"Coastal defence bunker",cost:260,interval:0},
 cn:{accuracy:1.10,rate:1.08,reload:1.15,nerve:1.06,range:1.10,damage:1.03,facilityLimit:2,vision:1.08,structure:"forwardHQ",structureName:"Forward command post",cost:300,interval:0},
 il:{accuracy:1.23,rate:1.06,reload:1.08,nerve:1.18,range:1.13,damage:1.02,facilityLimit:2,vision:1.22,structure:"sensorPost",structureName:"Recon sensor post",cost:300,interval:0},
 ps:{accuracy:.95,rate:1.04,reload:1.03,nerve:.96,range:.97,damage:.98,facilityLimit:1,vision:.94,structure:"tunnelNetwork",structureName:"Tunnel network",cost:220,interval:38},
 ir:{accuracy:1.06,rate:1.09,reload:1.14,nerve:1.06,range:1.05,damage:1.01,facilityLimit:2,vision:1.18,structure:"rocketBattery",structureName:"Rocket support cell",cost:320,interval:46},
 us:{accuracy:1.20,rate:1.07,reload:1.08,nerve:1.18,range:1.12,damage:1.03,vehicleHealth:1.20,vehicleArmour:.12,facilityLimit:3,vision:1.12,structure:"supplyDepot",structureName:"Forward supply depot",cost:360,interval:0}
};
function unitVisionRange(u){const base={rifle:31,assault:34,recon:70,sf:62,mg:36,eng:30,rpg:34,atgm:38,drone:86,babayaga:100,hkvol:88,sniper:78,scout:108,ifv:47,tank:52,tos:50}[u.k]||30;const key=G?.P?.[u.p]?.key,vision=(NATIONAL_DOCTRINE?.[key]?.vision)||1;return base*vision*(G?.weather?.vision||1)}
function isUnitSpotted(observer,target){if(!G?.fowEnabled||observer===target?.p)return true;if(!target)return false;if(G.camp&&G.M?.night&&G.flare>0)return true;const conceal=(target.cover?.type?0.68:1)*((target.k==="recon"||target.k==="sf"||target.k==="sniper"||target.k==="hkvol")?(KINDS[target.k]?.conceal||0.72):1);if((G.structures||[]).some(st=>st.p===observer&&st.type==="sensorPost"&&Math.abs(st.x-target.x)<112&&Math.abs(st.lane-target.lane)<=1))return true;return G.U.some(v=>v.p===observer&&v.m.some(m=>m.hp>0)&&Math.abs(v.lane-target.lane)<=1&&(Math.abs(v.x-target.x)+Math.abs(v.lane-target.lane)*13)<=unitVisionRange(v)*conceal)}
let fogLayer=null;
function drawFogOverlay(){if(!G?.fowEnabled)return;if(!fogLayer||fogLayer.width!==Math.ceil(W)||fogLayer.height!==Math.ceil(H))fogLayer=mk(Math.ceil(W),Math.ceil(H));const g=fogLayer.getContext("2d");g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,fogLayer.width,fogLayer.height);g.globalCompositeOperation="source-over";g.fillStyle="rgba(7,10,12,.78)";g.fillRect(0,0,fogLayer.width,fogLayer.height);g.globalCompositeOperation="destination-out";for(const u of G.U)if(u.p===G.me&&u.m.some(m=>m.hp>0)){const x=sx(u.x),y=sy(LANES[u.lane]),r=unitVisionRange(u)*PPM*S;if(x+r<0||x-r>W||y+r<0||y-r>H)continue;const grad=g.createRadialGradient(x,y,r*.45,x,y,r);grad.addColorStop(0,"rgba(0,0,0,1)");grad.addColorStop(.72,"rgba(0,0,0,.88)");grad.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)}g.globalCompositeOperation="source-over";cx.save();cx.setTransform(DPR,0,0,DPR,0,0);cx.drawImage(fogLayer,0,0);cx.restore()}
function drawVeterancy(m,x,y){
 const stars=Math.max(0,Math.min(3,m?.vetStars|0));if(!stars)return;
 cx.save();cx.font="bold "+clamp(U*.95,8,12)+"px sans-serif";cx.textAlign="center";cx.textBaseline="middle";
 cx.lineWidth=2;cx.strokeStyle="#3a2b0d";cx.fillStyle=stars===3?"#ffe08a":"#f2cf70";
 cx.strokeText("★".repeat(stars),x,y);cx.fillText("★".repeat(stars),x,y);cx.restore();
}
function veteranRank(m){
 const xp=m.vetXp||0,k=m.vetKills||0;
 return xp>=650||k>=6?3:xp>=320||k>=3?2:xp>=120||k>=1?1:0;
}
const baseHurtForVeterancy=hurt;
hurt=function(u,m,d,by,kind){
 const before=m?.hp||0,attacker=G?.currentAttacker||null;
 baseHurtForVeterancy(u,m,d,by,kind);
 if(attacker&&attacker!==m&&before>0){
  const dealt=Math.max(0,Math.min(before,before-(m.hp||0)));
  attacker.vetXp=(attacker.vetXp||0)+dealt+(m.hp<=0?80:0);
  if(m.hp<=0)attacker.vetKills=(attacker.vetKills||0)+1;
  const old=attacker.vetStars||0,next=veteranRank(attacker);
  if(next>old){attacker.vetStars=next;if(G?.camp&&attacker.rid){const C=campSave(),record=C.roster.concat(G.recs||[]).find(r=>r.id===attacker.rid);if(record){record.vetXp=attacker.vetXp;record.vetKills=attacker.vetKills;record.vetStars=next;persist()}}if(G&&attacker.combatOwner===G.me)toast("VETERANCY PROMOTED · "+"★".repeat(next),1300)}
 }
};
const baseSpawnForDoctrine=spawn;
spawn=function(p,k,lane,free,at){
 const u=baseSpawnForDoctrine(p,k,lane,free,at);if(!u)return u;
 const P=G.P[p],n=NATIONAL_DOCTRINE[P.key]||NATIONAL_DOCTRINE.ua;
 if(u.k==="rpg"&&(P.key==="ru"||P.key==="cn"))for(const m of u.m)if(m.w[0]==="rpg")m.w[0]="thermo";
 for(const m of u.m){
  m.nationAcc=n.accuracy;m.nationRate=n.rate;m.nationReload=n.reload||1;m.nationRange=n.range||1;m.nationNerve=n.nerve;m.nationDamage=n.damage||1;
  m.coverDamageReduction=n.coverReduction||0;m.nationCoverAccuracy=n.coverAccuracy||0;
  if(u.k==="sniper"&&P.key==="tw"){m.unitAcc=(m.unitAcc||0)+.12;m.unitRange=1.38;m.unitDamage=(m.unitDamage||0)+.12}
  if((u.k==="atgm"||u.k==="rpg")&&P.key==="cn"){m.unitAcc=(m.unitAcc||0)+(u.k==="atgm"?.08:.06);m.unitRange=1.20;m.unitDamage=(m.unitDamage||0)+.10;m.nationDamage*=1.06}
  if(u.k==="drone"&&(P.key==="ua"||P.key==="ir")){m.unitAcc=(m.unitAcc||0)+.06;m.unitRange=1.12;m.unitDamage=(m.unitDamage||0)+.05}
  if(u.k==="eng"&&P.key==="ru"&&!m.veh){m.hp=Math.max(m.hp||0,54);m.max=Math.max(m.max||0,54);m.damageReduction=Math.max(m.damageReduction||0,.16)}
  if(m.veh&&P.key==="us"&&n.vehicleHealth){m.hp*=n.vehicleHealth;m.max*=n.vehicleHealth;m.damageReduction=Math.max(m.damageReduction||0,n.vehicleArmour||0)}
  if(G.camp&&p===G.me&&m.rid){const r=campSave().roster.concat(G.recs||[]).find(q=>q.id===m.rid);if(r){m.vetXp=r.vetXp||0;m.vetKills=r.vetKills||0;m.vetStars=r.vetStars||0}}
 }
 return u;
};
const baseAdvanceForNationalDoctrine=advance;
advance=function(u){const fromCover=!!u?.cover;baseAdvanceForNationalDoctrine(u);if(fromCover&&G?.P?.[u.p]?.key==="ua")u.counterAttackT=8};
function placeNationalStructure(p,x,lane){
 G.structures=G.structures||[];const P=G.P[p],d=NATIONAL_DOCTRINE[P.key];if(!d)return false;
 const built=G.structures.filter(st=>st.p===p&&st.type!=="supplyDepot").length,cap=d.facilityLimit||1;if(built>=cap){toast("NATIONAL FACILITY LIMIT REACHED · "+cap,1300);return false}
 const cost=scaledSupplyCost(P,d.cost,1+built*.42);if(P.sup<cost){toast("INSUFFICIENT SUPPLIES · "+cost,1200);return false}
 P.sup-=cost;const st={id:"ns"+p+"_"+(built+1),p,key:P.key,type:d.structure,name:d.structureName,x:clamp(x,8,LEN-8),lane,hp:100,timer:d.interval||0};G.structures.push(st);
 if(st.type==="coastalBunker"||st.type==="tunnelNetwork"){G.covers=G.covers||[];G.nextCover=G.nextCover||G.covers.length;const type=st.type==="coastalBunker"?"bunker":"building";G.covers.push({type,x:st.x-P.dir*2,lane,id:G.nextCover++,national:true})}
 toast(d.structureName.toUpperCase()+" ESTABLISHED · −"+cost+" SUPPLIES",1800);if(typeof decks!=="undefined"&&decks[p])deck(p,$(p===0?"cards":"cards2"));panel();return true;
}
function buildNationalStructure(p,worldX,worldY){
 if(!G||!G.P[p])return false;const P=G.P[p],rearMin=P.dir>0?8:LEN-36,rearMax=P.dir>0?36:LEN-8;
 if(worldX<rearMin||worldX>rearMax){toast("FACILITIES MUST BE BUILT IN YOUR REAR AREA",1400);return false}
 const lane=LANES.reduce((best,y,i)=>Math.abs(y-worldY)<Math.abs(LANES[best]-worldY)?i:best,0);return placeNationalStructure(p,worldX,lane);
}
function buildSupplyDepot(p,worldX,worldY){
 if(!G||!G.P[p])return false;const P=G.P[p],built=(G.structures||[]).filter(st=>st.p===p&&st.type==="supplyDepot").length;
 if(built>=5){toast("SUPPLY DEPOT LIMIT REACHED · 5",1300);return false}
 const rearMin=P.dir>0?8:LEN-36,rearMax=P.dir>0?36:LEN-8;
 if(worldX<rearMin||worldX>rearMax){toast("SUPPLY DEPOTS MUST BE BUILT IN YOUR REAR AREA",1400);return false}
 if(P.sup<300){toast("INSUFFICIENT SUPPLIES · 300",1200);return false}
 const lane=LANES.reduce((best,y,i)=>Math.abs(y-worldY)<Math.abs(LANES[best]-worldY)?i:best,0);
 P.sup-=300;G.structures=G.structures||[];G.structures.push({id:"sd"+p+"_"+(built+1),p,key:P.key,type:"supplyDepot",name:"Supply Depot",x:clamp(worldX,8,LEN-8),lane,hp:150,timer:0});
 toast("SUPPLY DEPOT ESTABLISHED · +2 SUPPLY/SEC",1800);if(typeof decks!=="undefined"&&decks[p])deck(p,$(p===0?"cards":"cards2"));panel();return true;
}
function updateNationalStructures(dt){
 if(!G||G.deploy)return;
 G.structures=G.structures||[];
 // AI builds from its rear reserve; no engineer unit or front-line construction order is required.
 // AI invests in rear logistics as the battle develops, rather than relying on passive income alone.
 if(G.mode!=="pvp"&&G.t>35&&G.t>=(G.aiDepotBuildT||0)){
  for(let p=0;p<2;p++)if(p!==G.me){const P=G.P[p],count=G.structures.filter(st=>st.p===p&&st.type==="supplyDepot").length;
   if(count<5&&P.sup>=300){const lane=[0,1,2].sort((a,b)=>G.U.filter(u=>u.p===p&&u.lane===a).length-G.U.filter(u=>u.p===p&&u.lane===b).length)[0];if(buildSupplyDepot(p,P.dir>0?22:LEN-22,LANES[lane])){G.aiDepotBuildT=G.t+65;break}}
  }
 }
 if(G.mode!=="pvp"&&G.t>24&&G.t>=(G.nationalAiBuildT||0)){
  for(let p=0;p<2;p++)if(p!==G.me){const P=G.P[p],d=NATIONAL_DOCTRINE[P.key],built=G.structures.filter(st=>st.p===p&&st.type!=="supplyDepot").length;
   if(d&&built<(d.facilityLimit||1)){const lane=[0,1,2].sort((a,b)=>G.U.filter(u=>u.p===p&&u.lane===a).length-G.U.filter(u=>u.p===p&&u.lane===b).length)[0];if(placeNationalStructure(p,P.dir>0?22:LEN-22,lane)){G.nationalAiBuildT=G.t+18;break}}
  }
 }
 for(const st of G.structures){
  const P=G.P[st.p],enemy=1-st.p;
  if(st.type==="supplyDepot")P.sup=Math.min(1500,P.sup+2*dt);
  if(st.type==="forwardHQ"){P.sup=Math.min(1500,P.sup+1.35*dt);P.morale=Math.min(100,P.morale+.035*dt)}
  if(st.type==="sensorPost"){
   for(const e of G.U)if(e.p===enemy&&Math.abs(e.x-st.x)<112)e.seen=true;
  }
  if(st.type==="tunnelNetwork"){
   st.timer-=dt;
   if(st.timer<=0&&G.U.filter(u=>u.p===st.p).length<9){
    const u=spawn(st.p,"rifle",st.lane,true,clamp(st.x+P.dir*3,5,LEN-5));
    if(u){u.order="hold";u.nationalReinforcement=true;toast("TUNNEL REINFORCEMENTS ARRIVED",1000)}
    st.timer=38;
   }
  }
  if(st.type==="droneWorkshop"||st.type==="missileSilo"||st.type==="rocketBattery"){
   st.timer-=dt;
   if(st.timer<=0){
    const targets=G.U.filter(u=>u.p===enemy&&u.m.some(m=>m.hp>0));
    const target=targets.sort((a,b)=>Math.abs(a.x-st.x)-Math.abs(b.x-st.x))[0];
    const x=target?target.x:(P.dir>0?LEN*.72:LEN*.28),y=LANES[target?.lane??st.lane];
    if(st.type==="droneWorkshop"){
     for(let i=0;i<3;i++)G.bombs.push({x:x+(i-1)*3,y,t:2.2+i*.22,r:3.2,d:105,p:st.p,supportSound:"artillery",supportLead:i===0});
     toast("WORKSHOP DRONE STRIKE INBOUND",1200);
    }else if(st.type==="missileSilo"){
     G.bombs.push({x,y,t:3.1,r:8,d:230,p:st.p,supportSound:"artillery",supportLead:true});
     toast("MISSILE COMMAND STRIKE INBOUND",1200);
    }else{
     for(let i=0;i<5;i++)G.bombs.push({x:x+(R()-.5)*9,y:y+(R()-.5)*4,t:2+i*.25,r:3.4,d:92,p:st.p,supportSound:"artillery",supportLead:i===0});
     toast("ROCKET BATTERY FIRING",1100);
    }
    st.timer=NATIONAL_DOCTRINE[P.key]?.interval||38;
   }
  }
 }
}
function drawNationalStructures(){
 if(!G?.structures?.length)return;
 cx.save();cx.setTransform(DPR,0,0,DPR,0,0);
 for(const st of G.structures){
  const x=sx(st.x),y=sy(LANES[st.lane]),col=G.P[st.p].D.tag;
  if(x<-50||x>W+50)continue;
  cx.fillStyle="#171812";cx.strokeStyle="#0a0b08";cx.lineWidth=2;
  if(st.type==="tunnelNetwork"){
   cx.beginPath();cx.ellipse(x,y-3,U*1.7,U*.7,0,Math.PI,TAU);cx.fillStyle="#514536";cx.fill();cx.stroke();
   cx.fillStyle="#17130f";cx.fillRect(x-U*.9,y-U*.35,U*1.8,U*.4);
   cx.strokeStyle="#a08a65";cx.strokeRect(x-U*.9,y-U*.35,U*1.8,U*.4);
  }else if(st.type==="supplyDepot"||st.type==="forwardHQ"){
   cx.fillStyle=st.type==="supplyDepot"?"#77705b":"#6d7160";cx.fillRect(x-U*1.8,y-U*1.7,U*3.6,U*1.7);cx.strokeRect(x-U*1.8,y-U*1.7,U*3.6,U*1.7);
   cx.fillStyle="#282923";cx.fillRect(x-U*.8,y-U*1.2,U*.7,U*.55);cx.fillRect(x+U*.2,y-U*1.2,U*.7,U*.55);
  }else if(st.type==="coastalBunker"){
   cx.fillStyle="#66685e";cx.beginPath();cx.moveTo(x-U*2,y);cx.lineTo(x-U*1.4,y-U*1.5);cx.lineTo(x+U*1.4,y-U*1.5);cx.lineTo(x+U*2,y);cx.closePath();cx.fill();cx.stroke();
   cx.fillStyle="#1b1e1d";cx.fillRect(x-U*.7,y-U*.85,U*1.4,U*.45);
  }else if(st.type==="sensorPost"){
   cx.fillStyle="#62665b";cx.fillRect(x-U*.35,y-U*2.7,U*.7,U*2.7);cx.fillRect(x-U*1.2,y-U*2.7,U*2.4,U*.35);cx.fillRect(x-U*.9,y-U*3.2,U*1.8,U*.25);
  }else{
   cx.fillStyle="#65594b";cx.fillRect(x-U*1.2,y-U*1.8,U*2.4,U*1.8);cx.strokeRect(x-U*1.2,y-U*1.8,U*2.4,U*1.8);
   cx.fillStyle="#28251f";cx.fillRect(x-U*.45,y-U*1.3,U*.9,U*.5);
  }
  cx.fillStyle=col;cx.fillRect(x-U*1.6,y-U*2.05,U*3.2,2);
  cx.font="800 9px sans-serif";cx.textAlign="center";cx.textBaseline="bottom";cx.fillStyle="#f1ead7";cx.fillText(st.key.toUpperCase()+" · "+st.name.toUpperCase(),x,y-U*2.15);
 }
 cx.restore();
}

const baseFireSupportForDoctrine=fireSupport;
fireSupport=function(p,i,x,y){
 const start=G?.bombs?.length||0,ok=baseFireSupportForDoctrine(p,i,x,y);if(!ok||i!==1)return ok;
 const P=G.P[p],key=P.key;G.bombs.splice(start);
 const add=(dx,dy,t,r,d,lead=false)=>G.bombs.push({x:x+dx,y:y+dy,t,r,d,p,supportSound:"artillery",supportLead:lead});
 if(key==="ua"){for(let n=0;n<5;n++)add((n-2)*2.2,0,2+n*.22,3.1,105,n===0)}
 else if(key==="ru")add(0,0,3.2,10,280,true);
 else if(key==="tw"){for(let n=0;n<7;n++)add((n-3)*2.5,0,2+n*.2,3.8,112,n===0)}
 else if(key==="cn"){for(let n=0;n<9;n++)add((n-4)*2.1,(R()-.5)*3,1.8+n*.17,2.8,92,n===0)}
 else if(key==="il"){add(0,0,2.4,7,250,true);add(2,1,2.8,5,150,false)}
 else if(key==="ps"){for(let n=0;n<4;n++)add((n-1.5)*3,0,2+n*.3,2.8,72,n===0)}
 else if(key==="ir"){for(let n=0;n<6;n++)add((n-2.5)*2.4,(R()-.5)*3,2+n*.2,3.2,105,n===0)}
 else{add(-2,0,2.2,7,175,true);add(2,0,2.6,7,175,false);add(0,2,3,6,140,false)}
 return true;
};
const baseBuildMapForTerrain=buildMap;
buildMap=function(t){
 baseBuildMapForTerrain(t);if(!G?.covers)return;
 const map=String(G.mapId||pick.map||"").toLowerCase(),urban=/city|gaza|hong|tiananmen|airport|taoyuan|danshui|taipei/.test(map);
 let id=G.nextCover||G.covers.length;
 if(urban){
  G.covers.push({type:"building",x:48,lane:0,id:id++},{type:"bunker",x:88,lane:1,id:id++},{type:"building",x:146,lane:2,id:id++});
 }else{
  G.covers.push({type:"bunker",x:74,lane:1,id:id++});
 }
 G.nextCover=id;
};
const baseStepForNational=step;
step=function(dt){baseStepForNational(dt);if(G?.U)for(const u of G.U)u.counterAttackT=Math.max(0,(u.counterAttackT||0)-dt);updateNationalStructures(dt)};
const baseRenderForNational=render;
render=function(){baseRenderForNational();drawNationalStructures();drawFogOverlay()};
const baseRenderArmoryForDoctrine=renderArmory;
renderArmory=function(){
 baseRenderArmoryForDoctrine();
 const root=$("armoryStore");if(!root)return;
 const d=window.IRON_LINE_DATA?.nationalDoctrine?.factions?.[armoryFaction],n=NATIONAL_DOCTRINE[armoryFaction];
 const card=document.createElement("section");card.className="armoryEconomy";
 const title=document.createElement("b");title.textContent=(d?.name||SIDES[armoryFaction]?.name||armoryFaction)+" · NATIONAL DOCTRINE";
 const feature=document.createElement("small");feature.textContent="FEATURE UNIT · "+(d?.featureUnit||"National specialist roster");
 const weapons=document.createElement("small");weapons.textContent="SIGNATURE WEAPONS · "+(d?.signatureWeapons||[]).join(" · ");
 const structure=document.createElement("small");structure.textContent="FIELD STRUCTURE · "+(d?.structure?.name||n?.structureName||"Field works")+" · "+(d?.structure?.effect||"Unique faction infrastructure");
 const stats=document.createElement("small"),fmt=v=>Math.round(((v||1)-1)*100),s=d?.stats||{};
 stats.textContent="DOCTRINE · ACCURACY "+(fmt(s.accuracy)>=0?"+":"")+fmt(s.accuracy)+"% · FIRE CYCLE +"+fmt(s.fireRate)+"% · RELOAD +"+fmt(s.reloadSpeed)+"% · RANGE +"+fmt(s.range)+"% · SUPPRESSION RECOVERY "+(fmt(s.suppressionRecovery)>=0?"+":"")+fmt(s.suppressionRecovery)+"%";
 const playstyle=document.createElement("small");playstyle.textContent="FIELD STYLE · "+(d?.playstyle||"Faction-specific combined-arms doctrine");
 const facilityLimit=document.createElement("small");facilityLimit.textContent="FIELD INFRASTRUCTURE · UP TO "+(d?.facilityLimit||1)+" FACILITIES · EACH ADDITIONAL BUILD COSTS MORE";
 const support=document.createElement("small");support.textContent="UNIQUE SUPPORT · "+(d?.support||"Faction-specific fire support");
 card.append(title,feature,weapons,stats,playstyle,structure,facilityLimit,support);
 const heading=root.querySelector("h2");if(heading)root.insertBefore(card,heading);
};

