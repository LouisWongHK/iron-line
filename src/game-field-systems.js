/* IRON LINE v0.18.3 — field systems and veterancy. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- field works and veterancy ---------- */
function unitVisionRange(u){const base={rifle:31,assault:34,recon:70,sf:62,mg:36,eng:30,rpg:34,atgm:38,drone:86,babayaga:100,hkvol:88,sniper:78,scout:108,ifv:47,tank:52,tos:50}[u.k]||30;return base*(G?.weather?.vision||1)}
function isUnitSpotted(observer,target){if(!G?.fowEnabled||observer===target?.p)return true;if(!target)return false;if(G.camp&&observer===G.me&&(G.intel>0||(G.M?.night&&G.flare>0)))return true;const conceal=(target.cover?.type?0.68:1)*((target.k==="recon"||target.k==="sf"||target.k==="sniper"||target.k==="hkvol")?(KINDS[target.k]?.conceal||0.72):1);return G.U.some(v=>v.p===observer&&v.m.some(m=>m.hp>0)&&Math.abs(v.lane-target.lane)<=1&&(Math.abs(v.x-target.x)+Math.abs(v.lane-target.lane)*13)<=unitVisionRange(v)*conceal)}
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
const baseSpawnForVeterancy=spawn;
spawn=function(p,k,lane,free,at){
 const u=baseSpawnForVeterancy(p,k,lane,free,at);if(!u)return u;
 for(const m of u.m){
  if(G.camp&&p===G.me&&m.rid){const r=campSave().roster.concat(G.recs||[]).find(q=>q.id===m.rid);if(r){m.vetXp=r.vetXp||0;m.vetKills=r.vetKills||0;m.vetStars=r.vetStars||0}}
 }
 return u;
};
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
function updateSupplyStructures(dt){
 if(!G||G.deploy||G.over)return;
 G.structures=G.structures||[];
 // AI builds from its rear reserve; no engineer unit or front-line construction order is required.
 // AI invests in rear logistics as the battle develops, rather than relying on passive income alone.
 if(G.mode!=="pvp"&&G.t>35&&G.t>=(G.aiDepotBuildT||0)){
  for(let p=0;p<2;p++)if(p!==G.me){const P=G.P[p],count=G.structures.filter(st=>st.p===p&&st.type==="supplyDepot").length;
   if(count<5&&P.sup>=300){const lane=[0,1,2].sort((a,b)=>G.U.filter(u=>u.p===p&&u.lane===a).length-G.U.filter(u=>u.p===p&&u.lane===b).length)[0];if(buildSupplyDepot(p,P.dir>0?22:LEN-22,LANES[lane])){G.aiDepotBuildT=G.t+65;break}}
  }
 }
 for(const st of G.structures){
  if(st.type==="supplyDepot")G.P[st.p].sup=Math.min(G.camp?2200:1500,G.P[st.p].sup+2*dt);
 }
}
function drawSupplyStructures(){
 if(!G?.structures?.length)return;
 cx.save();cx.setTransform(DPR,0,0,DPR,0,0);
 for(const st of G.structures){
  const x=sx(st.x),y=sy(LANES[st.lane]),col=G.P[st.p].D.tag;
  if(x<-50||x>W+50)continue;
  cx.fillStyle="#171812";cx.strokeStyle="#0a0b08";cx.lineWidth=2;
  if(st.type==="supplyDepot"){
   cx.fillStyle="#77705b";cx.fillRect(x-U*1.8,y-U*1.7,U*3.6,U*1.7);cx.strokeRect(x-U*1.8,y-U*1.7,U*3.6,U*1.7);
   cx.fillStyle="#282923";cx.fillRect(x-U*.8,y-U*1.2,U*.7,U*.55);cx.fillRect(x+U*.2,y-U*1.2,U*.7,U*.55);
  }
  cx.fillStyle=col;cx.fillRect(x-U*1.6,y-U*2.05,U*3.2,2);
  cx.font="800 9px sans-serif";cx.textAlign="center";cx.textBaseline="bottom";cx.fillStyle="#f1ead7";cx.fillText(st.name.toUpperCase(),x,y-U*2.15);
 }
 cx.restore();
}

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
const baseStepForStructures=step;
step=function(dt){baseStepForStructures(dt);updateSupplyStructures(dt)};
const baseRenderForFields=render;
render=function(){baseRenderForFields();drawSupplyStructures();drawFogOverlay()};
