/* IRON LINE v0.18.3 — combat, movement and AI. Classic script; shares the ordered game runtime scope. */
"use strict";
function puff(col){if(puffCache[col])return puffCache[col];const c=mk(64,64),g=c.getContext("2d");for(let i=0;i<9;i++){const x=32+(R()-.5)*26,y=32+(R()-.5)*26,gr=g.createRadialGradient(x,y,1,x,y,17);gr.addColorStop(0,col+"cc");gr.addColorStop(1,col+"00");g.fillStyle=gr;g.fillRect(0,0,64,64)}return puffCache[col]=c}
function smoke(x,y,z,s,life,col,vz,fire){G.fx.push({type:"puff",x,y,z,s,t:life,max:life,col,vx:(R()-.3)*1.2,vz,fire,rot:R()*6})}
function explode(x,y,r,big){cam.shake=Math.max(cam.shake,r*(big?2.4:.9));snd(big?280:600,big?1.3:.6,big?.9:.35);window.IRON_LINE_AUDIO?.play(big?"explosion":"grenade",x,big?1:.55);window.IRON_LINE_VFX?.burst("explosion",x,y,Math.min(4,r*.45));
 for(let i=0;i<r*2;i++)smoke(x+(R()-.5)*r*.8,y,R()*r*.7,r*(.35+R()*.4),.3+R()*.4,i%2?"#ffb52c":"#ff641a",1+R()*3,1);
 for(let i=0;i<r*2.4;i++)smoke(x+(R()-.5)*r,y,.5+R()*r*.6,r*(.4+R()*.5),1.6+R()*2.4,i%3?"#33302a":"#6b604a",1+R()*2);
 for(let i=0;i<r*8;i++)G.fx.push({type:"dirt",x,y:y+(R()-.5),z:.2,vx:(R()-.5)*r*5,vz:4+R()*r*4,t:.6+R()*.8,s:.1+R()*.25});
 G.fx.push({type:"flash",x,y,t:.14,max:.14,s:r*2.2});
 if(r>=2.4){const s={x,y,r:r*.62};G.scars.push(s);if(G.scars.length>120)G.scars.shift();if(bgx)crater(bgx,x,y,s.r,S)}}
function award(p,xp,sup){const P=G.P[p];P.xp+=xp;P.sup+=sup;while(P.xp>=45){P.xp-=45;if(!G.camp){P.pts++;if(p===G.me)toast("FIELD REQUISITION READY ★",1000)}}}
function vehiclePenetrationFactor(weapon,unitType){const w=String(weapon||"").toLowerCase(),u=String(unitType||"").toLowerCase();let pen=0;if(/atgm|javelin|kornet|stugna|spike|hj12|dehlavieh/.test(w))pen=.98;else if(/rpg|at4|kestrel|matador|pf89|thermo/.test(w))pen=.78;else if(/cannon|gun100/.test(w))pen=.90;else if(/autocannon/.test(w))pen=.62;else if(/how|tos|fpv|heavyDrone|lancet|babayaga/.test(w))pen=.72;else if(/m2|pkm|pkp|m240|m249|negev|qjy|t75|t74/.test(w))pen=.16;else if(/lmg|rpk/.test(w))pen=.10;else pen=.03;const resistance=({tank:.96,tank2:.96,ifv:.78,apc:.62,scout:.48,spg:.82,tos:.84}[u]??.72);return clamp(.24+pen*.76-resistance*.12,.18,1)}\nfunction hurt(u,m,d,by,kind){if(m.hp<=0)return;const armor=!!m.veh;if(armor&&G.currentWeapon)d*=vehiclePenetrationFactor(G.currentWeapon,u.k);if(!armor){if(u.cover)d*=COVER[u.cover.type].dmg*(G.P[u.p].up.cover?.75:1);else if((m.pin||0)>55&&!m.moving)d*=.75}
 if(u.cover&&m.coverDamageReduction)d*=1-m.coverDamageReduction;if(m.damageReduction)d*=1-m.damageReduction;
 const raw=d,actual=Math.min(m.hp,d),attacker=G.currentAttacker||null;if(G.stats){G.stats[u.p].damageTaken+=actual;G.stats[by].damageDealt+=actual;if(attacker?.combatStats)attacker.combatStats.damage+=actual}m.hp-=d;m.hit=.12;if(armor)window.IRON_LINE_AUDIO?.play("armourHit",m.x,.38);if(m.hp>0)return;const P=G.P[u.p];if(armor){if(G.stats){G.stats[u.p].vehiclesLost++;G.stats[by].vehiclesDestroyed++}if(attacker?.combatStats)attacker.combatStats.vehicleKills++}else m.killer=attacker;award(by,armor?40:4,armor?80:7);if(m.res){const c=m.res;c.r=null;c.stage=null;m.res=null}
 if(armor){P.morale-=9;explode(m.x,m.y,5,true);G.fx.push({type:"wreck",veh:m.veh,x:m.x,y:m.y,dir:P.dir,t:90,smk:0});
  if(R()<.6){const n={id:++G.uid,p:u.p,k:"rifle",K:KINDS.rifle,lane:u.lane,x:m.x-P.dir*6,m:[],order:"hold",cover:null,skip:new Set(),charge:false,botT:0,mines:0};
   for(let i=0;i<2;i++)n.m.push({x:m.x-P.dir*(3+i*2),y:m.y+(i?1.5:-1.5),hp:24,max:42,w:["rifle"],s:P.key==="ru"?"ak":P.key==="cn"?"qbz":P.key==="tw"?"t91":"m4",label:"Bailed-out crew",limp:true,pin:80,cool:0,flash:0,walk:0,moving:false,hit:0,wcool:[1,1]});G.U.push(n);toast("CREW BAILING OUT",900)}}
 else{P.morale-=.6;const kill=(m.wounds||0)>=2||(kind==="blast"?R()<(raw>48?.8:.3):R()<(raw>30?.5:.25));
  if(kill){m.lastOutcome="KIA";soldierLastWords(m,u.p);P.morale-=.55;fallBody(P.key,m.x,m.y,P.dir)}else down(u,m)}}
function splash(x,y,r,soft,hard,by,friendly){for(const u of G.U.slice()){if(!friendly&&u.p===by)continue;for(const m of u.m){const d=Math.hypot(m.x-x,(m.y-y)*1.3),reach=r+(m.veh?5:0);if(d<reach)hurt(u,m,(m.veh?hard:soft)*(1-d/reach*.6),by,"blast")}}
 for(const c of G.cas)if(!c.gone&&(friendly||c.p!==by)&&Math.hypot(c.x-x,(c.y-y)*1.3)<r*.6)dies(c,true);
 pinArea(x,y,r*3,Math.min(75,18+r*7),friendly?-1:by)}
function smokeObscures(x1,y1,x2,y2){if(!G.smokeZones)return false;return G.smokeZones.some(z=>{const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1,t=clamp(((z.x-x1)*dx+(z.y-y1)*dy)/l,0,1),px=x1+t*dx,py=y1+t*dy;return Math.hypot(z.x-px,(z.y-py)*1.2)<z.r&&z.t>0})}
function findTarget(u,m,w){const P=G.P[u.p];let best=null,bu=null,bs=1e9;
 for(const e of G.U){if(e.p===u.p||(G.fowEnabled&&!isUnitSpotted(u.p,e)))continue;if(Math.abs(e.lane-u.lane)>1)continue;
  for(const t of e.m){if(t.hp<=0||t.x<-3||t.x>LEN+3)continue;if(t.veh&&!w.h)continue;const dx=Math.abs(t.x-m.x),dy=Math.abs(t.y-m.y);const d=dx+dy*.6;if(d>w.r*(m.nationRange||1)*(m.unitRange||1)*(u.cover?1.08:1)*(u.k==="rifle"&&P.up.rifleOptics?1.15:1))continue;
   let sc=d+R()*7;if(t.veh)sc-=w.h>=20?100:0;if(Math.abs(e.lane-u.lane))sc+=8;if(sc<bs){bs=sc;best=t;bu=e}}}
 return best?{t:best,u:bu}:null}
function shoot(u,m,wi,wname,dt){const w=WP[wname],P=G.P[u.p],pin=(m.pin||0)/100;const traits=m.traits||{};m.wcool[wi]-=dt*(1-.5*pin)*clamp(traits.reaction||1,.75,1.25)*(1+Math.min(.12,(traits.experience||0)*.012))*(1+(m.vetStars||0)*.05)*(m.nationRate||1);if(m.wcool[wi]>0||!w.n)return false;
 // Limited game abstraction: specialist RPG / ATGM teams may engage exposed helicopters.
 if(G.camp&&u.p===0&&(u.k==="rpg"||u.k==="atgm")&&(wname==="rpg"||wname==="atgm")&&G.helis?.length){
  const airRange=wname==="atgm"?86:42,airAcc=wname==="atgm"?.58:.24,heli=G.helis.filter(h=>!h.done&&!h.down&&Math.abs(h.px-m.x)<=airRange&&Math.abs(LANES[h.lane]-m.y)<=(wname==="atgm"?30:14)).sort((a,b)=>Math.abs(a.px-m.x)-Math.abs(b.px-m.x))[0];
  if(heli){m.wcool[wi]=wname==="atgm"?13:9;const hit=R()<airAcc;toast(uiText(hit?(wname==="atgm"?"ATGM HIT — AIRCRAFT DOWN":"RPG AIRBURST — AIRCRAFT HIT"):(wname==="atgm"?"ATGM MISSED":"RPG AIR ENGAGEMENT MISSED"),hit?(wname==="atgm"?"反坦克導彈命中，直升機墜落":"火箭彈空中攔截命中"):(wname==="atgm"?"反坦克導彈未命中":"火箭彈防空射擊未命中")),1500);
   if(hit){heli.down=true;heli.t=0;G.helidown++;explode(heli.px,LANES[heli.lane]-7,4,true);G.fx.push({type:"heliwreck",x:heli.px,y:LANES[heli.lane]-7,dir:-1,t:1e9,smk:0,frame:0})}
   return true}
 }
 const tg=findTarget(u,m,w);if(!tg){m.wcool[wi]=.3+R()*.3;return false}
 m.wcool[wi]=w.cd*(u.k==="mg"&&P.up.mgBarrel?.88:1)/(1+(m.unitRate||0))/(m.nationReload||1)*(.8+R()*.45);m.flash=.16;m.face=tg.t.x>m.x?1:-1;
 const t=tg.t,dist=Math.abs(t.x-m.x),deployed=u.k==="mg"&&(m.still||0)>2;
 window.IRON_LINE_VFX?.burst(m.veh?(w.k==="shell"?"cannon":"mgMuzzle"):(m.w[0]==="m2"||w.n>4?"mgMuzzle":"muzzle"),m.x+m.face*2,m.y,m.veh?1.5:1);
 const moraleAccuracy=({calm:1,suppressed:.90,shaken:.76,panic:.56,routed:.34}[m.suppressionState]||1),acc=Math.min(.97,w.a*moraleAccuracy*(1+(m.unitAcc||0))*(1+(m.vetStars||0)*.065)*(m.nationAcc||1)*(u.counterAttackT>0&&P.key==="ua"?1.10:1)*(P.key==="ru"&&dist<w.r*.48?1.12:1)*(u.cover?1+(m.nationCoverAccuracy||0):1)*(u.cover?COVER[u.cover.type].acc:1)*(deployed?1.3:1)*(m.moving&&!m.veh?.5:1)*(P.morale<30?.75:1)*(P.up.combinedArmsDrill?1.08:1)*(u.k==="rifle"&&P.up.rifleAccuracy?1.12:1)*((smokeObscures(m.x,m.y,tg.t.x,tg.t.y)&&u.k!=="sf")?.55:1)*(G.weather?.accuracy||1)*(1-.7*pin)*(m.stance==="prone"?1.18:m.stance==="crouch"?1.08:1)*(m.traits?.discipline||1)*(1+Math.min(.1,(m.traits?.experience||0)*.015))*(1-(w.k==="missile"||w.k==="fpv"?0:.38)*Math.min(1,dist/(w.r*(m.nationRange||1)*(m.unitRange||1))))),dm=(P.up.optics?1.18:1)*(1+(m.unitDamage||0))*(1+(m.vetStars||0)*.055)*(m.nationDamage||1)*(P.key==="ru"&&dist<w.r*.48?1.08:1)*(u.counterAttackT>0&&P.key==="ua"?1.08:1);
 let sz=2.3,x0=m.x+m.face*2,y0=m.y;if(m.veh){const V=VEH[m.veh];sz=(wi?V.muzzle[1]+.2:V.muzzle[1])*PPM*1.47;x0=m.x+m.face*(wi?2.5:V.muzzle[0])*PPM}
 if(w.k){const miss=R()>acc,dur=w.k==="fpv"?1+dist/50:w.k==="missile"?.5+dist/90:w.k==="gl"?.3+dist/45:w.k==="rocket"?.15+dist/70:.08+dist/220;
  G.shots.push({k:w.k,weapon:wname,team:u.p,x0,y0,z0:sz,t:0,dur,tg:miss?null:t,x1:t.x+(miss?(R()-.5)*9:0),y1:t.y+(miss?(R()-.5)*3:0),w,by:u.p,dm,attacker:m});
  const soundType=w.k==="shell"?"cannon":w.k==="rocket"||w.k==="missile"?"rocket":w.k==="gl"?"grenade":"machinegun";
  snd(w.k==="shell"?500:900,w.k==="shell"?.6:.3,(w.k==="shell"?.45:.18)*(.3+.7*hearing(m.x)));window.IRON_LINE_AUDIO?.play(soundType,m.x,w.k==="shell"?.9:.6);return true}
 for(let i=0;i<w.n;i++)G.shots.push({k:"tr",weapon:wname,team:u.p,x0,y0,z0:sz,x1:t.x+(R()-.5)*3,y1:t.y+(R()-.5)*1.5,t:-i*.055,dur:.06+dist/450});
 if(G.t-lastSnd>.07){lastSnd=G.t;snd(m.w[0]==="m2"?900:2600,w.n>4?.3:.14,(m.w[0]==="m2"?.22:.1)*(.3+.7*hearing(m.x)));window.IRON_LINE_AUDIO?.play(m.w[0]==="m2"||w.n>4?"machinegun":"rifle",m.x,m.w[0]==="m2"?.65:.38);window.IRON_LINE_AUDIO?.play("casing",m.x,.12)}
 // incoming fire suppresses the man aimed at and those around him, hit or not
 if(!t.veh){const v=w.sup*(deployed?1.35:1);addPin(tg.u,t,v*.5);pinArea(t.x,t.y,w.n>6?6:3,v*.55,u.p)}
 if(R()<acc){G.currentAttacker=m;G.currentWeapon=wname;hurt(tg.u,t,(t.veh?w.h:w.s)*dm,u.p);G.currentWeapon=null;G.currentAttacker=null;window.IRON_LINE_VFX?.burst("impact",t.x,t.y,t.veh?1.8:1)}else{smoke(t.x+(R()-.5)*3,t.y,.1,.6,.4,"#b3a27a",1);window.IRON_LINE_AUDIO?.play("whizz",m.x,.16);window.IRON_LINE_VFX?.burst("impact",t.x,t.y,.65)}
 return true}
function infantryCostMoveFactor(u){const cost=unitSupplyCost(G.P[u.p],u.k);return clamp(.86+(cost-75)*.0018,.86,1.25)}
const baseInfantryCostMoveFactor=infantryCostMoveFactor;infantryCostMoveFactor=function(u){return baseInfantryCostMoveFactor(u)*(u.armourMobility||1)};
function moveSquad(u,dt){const P=G.P[u.p],armor=u.K.armor,retreating=u.order==="retreat",d=retreating?Math.sign((u.retreatX??u.x)-u.x):P.dir*(u.order==="back"?-1:1);if(u.repairTarget){const target=G.U.find(o=>o.id===u.repairTarget&&o.p===u.p&&o.K.armor),vehicle=target?.m.find(m=>m.veh&&m.hp>0);if(!vehicle){u.repairTarget=null;if(u.order==="repair")u.order="hold";if(G.sel===u.id)panel()}else{const desired=clamp(vehicle.x-P.dir*5,4,LEN-4),delta=desired-u.x;if(Math.abs(delta)>3)u.x+=Math.sign(delta)*Math.min(Math.abs(delta),3.7*dt);else u.x=desired;return}}if(u.cover||u.order==="hold")return;
 const costMove=armor?1:infantryCostMoveFactor(u);let speed=(armor?Math.max(7.0,(u.k==="tank"?6.5:u.k==="tank2"?6.1:u.k==="spg"?5.9:u.k==="scout"?8.0:u.k==="apc"?6.8:u.k==="ifv"?7.1:u.k==="tos"?6.0:6.3)*(u.vehicleProfile?.speed||1)):3.7*costMove)*(G.weather?.move||1);
 if(armor&&u.m[0].limp)speed*=.35;
 if(!armor&&G.wire.some(w=>w.lane===u.lane&&Math.abs(w.x-u.x)<1.4))speed*=.4;
 if(!armor&&u.order==="adv"){const pin=squadPin(u);speed*=pin>55?.16:1-.6*pin/100}
 if(u.order==="adv"){// halt to fight when the enemy is close
  const stop=armor?42:u.charge?7:u.k==="mg"?36:u.k==="sniper"||u.k==="at"||u.k==="atgm"||u.k==="rpg"||u.k==="drone"?48:22;for(const e of G.U){if(e.p===u.p||e.lane!==u.lane)continue;const g=(e.x-u.x)*P.dir;if(g>-2&&g<stop&&e.x>-2&&e.x<LEN+2)return}}
 const nx=u.x+d*speed*dt;
 if(!armor&&!u.charge&&!retreating){for(const c of G.covers){if(c.lane!==u.lane||u.skip.has(c.id))continue;const at=c.x-P.dir*(c.type==="trench"?.1:1.7);
   if((at-u.x)*d>=-.05&&(at-nx)*d<=0&&G.U.filter(o=>o!==u&&o.p===u.p&&o.cover===c).length<2){dig(u,c);if(G.sel===u.id)panel();return}}}
 u.x=clamp(nx,-6,LEN+6);
 if(retreating&&((d<0&&u.x<=u.retreatX)||(d>0&&u.x>=u.retreatX)||Math.abs(u.x-u.retreatX)<.25)){u.x=u.retreatX;u.order="hold";const c=u.retreatCover;u.retreatCover=null;u.retreatX=null;if(c&&!armor)dig(u,c);if(G.sel===u.id)panel()}
 if(u.order==="adv"&&!(G.camp&&u.p===0)&&(P.dir>0?u.x>=LEN:u.x<=0)){const E=G.P[1-u.p];E.morale-=armor?25:4*u.m.length;u.m.forEach(m=>m.hp=0);toast(P.D.short+" BREAKS THROUGH")}}
function autoAssignEngineerRepairs(){if(!G||G.deploy)return;for(const u of G.U){if(u.K.armor||u.k!=="eng"||u.repairTarget||u.order==="retreat"||u.charge||u.dig||u.lay||u.m.some(m=>(m.pin||0)>55))continue;const immediateThreat=G.U.some(e=>e.p!==u.p&&e.lane===u.lane&&Math.abs(e.x-u.x)<22&&e.m.some(m=>m.hp>0));if(immediateThreat)continue;const targets=G.U.filter(v=>v.p===u.p&&v.K.armor&&v.lane===u.lane&&v.m.some(m=>m.veh&&m.hp>0&&m.hp<m.max*.999)&&Math.abs(v.x-u.x)<=65&&!G.U.some(other=>other!==u&&other.p===u.p&&other.repairTarget===v.id)&&!G.U.some(e=>e.p!==u.p&&e.lane===v.lane&&Math.abs(e.x-v.x)<19&&e.m.some(m=>m.hp>0)));targets.sort((a,b)=>{const score=v=>{const m=v.m.find(x=>x.veh&&x.hp>0);return (1-m.hp/m.max)*48+(v.k==="tank"?5:0)-Math.abs(v.x-u.x)*.65};return score(b)-score(a)});const target=targets[0];if(target){u.repairTarget=target.id;u.order="repair";u.cover=null;target.order="hold";target.retreatX=null;target.retreatCover=null;if(G.sel===u.id)panel()}}}
function processEngineerRepairs(dt){
 if(!G||G.deploy)return;
 for(const engineer of G.U){
  if(engineer.k!=="eng"||!engineer.repairTarget||!engineer.m.some(m=>m.hp>0))continue;
  const target=G.U.find(u=>u.id===engineer.repairTarget&&u.p===engineer.p&&u.K.armor);
  const vehicle=target?.m.find(m=>m.veh&&m.hp>0);
  if(!target||!vehicle||vehicle.hp>=vehicle.max-.01){
   engineer.repairTarget=null;engineer.repairNoSupply=false;engineer.repairPause=null;
   if(engineer.order==="repair")engineer.order="hold";
   if(G.sel===engineer.id)panel();
   continue;
  }
  const setPause=reason=>{if(engineer.repairPause!==reason){engineer.repairPause=reason;if(G.sel===engineer.id)panel()}};
  if(engineer.lane!==target.lane||Math.abs(engineer.x-target.x)>8){setPause("MOVING");continue}
  if(engineer.m.some(m=>m.hp>0&&(m.pin||0)>55)){setPause("SUPPRESSED");continue}
  const threatened=G.U.some(enemy=>enemy.p!==engineer.p&&enemy.lane===target.lane&&Math.abs(enemy.x-target.x)<16&&enemy.m.some(m=>m.hp>0));
  if(threatened){setPause("THREAT");continue}
  const doctrine=NATIONAL_DOCTRINE?.[G.P[engineer.p].key],rate=3.2*(doctrine?.engineerWork||1);
  const available=(G.P[engineer.p].sup||0),supplyPerHp=.38;
  const restored=Math.min(vehicle.max-vehicle.hp,rate*dt,available/supplyPerHp);
  if(restored<=0){setPause("SUPPLY");engineer.repairNoSupply=true;continue}
  G.P[engineer.p].sup=Math.max(0,available-restored*supplyPerHp);
  vehicle.hp=Math.min(vehicle.max,vehicle.hp+restored);
  engineer.repairNoSupply=false;engineer.repairPause=null;
  engineer.repairHudT=(engineer.repairHudT||0)-dt;
  if(engineer.repairHudT<=0){engineer.repairHudT=.45;if(G.sel===engineer.id)panel()}
  if(vehicle.hp>=vehicle.max-.01){
   vehicle.hp=vehicle.max;engineer.repairTarget=null;engineer.order="hold";
   toast(uiText("VEHICLE REPAIRED · "+(target.k||"VEHICLE").toUpperCase(),"裝甲載具維修完成"),1400);
   if(G.sel===engineer.id||G.sel===target.id)panel();
  }
 }
}
function processMechanizedReplenishment(dt){
 if(!G||G.deploy)return;
 const COST=24,SECONDS=7,MAX_DISTANCE=9,THREAT_DISTANCE=20;
 for(const squad of G.U){
  if(squad.K.armor||!squad.m.some(m=>m.hp>0)||squad.order==="retreat"||squad.order==="back")continue;
  const original=squad.initialPersonnel||squad.m.length,alive=squad.m.filter(m=>!m.veh&&m.hp>0).length;
  if(alive>=original){squad.reinforceVehicle=null;squad.reinforceProgress=0;squad.reinforceState=null;continue}
  let vehicleUnit=G.U.find(v=>v.id===squad.reinforceVehicle&&v.p===squad.p&&v.K.armor&&["apc","ifv"].includes(v.k)&&v.m.some(m=>m.veh&&m.hp>0));
  if(!vehicleUnit){
   const candidates=G.U.filter(v=>v.p===squad.p&&v.K.armor&&["apc","ifv"].includes(v.k)&&v.lane===squad.lane&&v.m.some(m=>m.veh&&m.hp>0&&m.hp/m.max>.25)&&Math.abs(v.x-squad.x)<=MAX_DISTANCE&&(v.m[0].reinforceUsed||0)<(v.k==="apc"?4:3));
   candidates.sort((a,b)=>Math.abs(a.x-squad.x)-Math.abs(b.x-squad.x));
   vehicleUnit=candidates[0];if(!vehicleUnit){const nearbyFull=G.U.some(v=>v.p===squad.p&&v.K.armor&&["apc","ifv"].includes(v.k)&&v.lane===squad.lane&&Math.abs(v.x-squad.x)<=MAX_DISTANCE&&v.m.some(m=>m.veh&&m.hp/m.max>.25)&&(v.m[0].reinforceUsed||0)>=(v.k==="apc"?4:3));squad.reinforceVehicle=null;squad.reinforceProgress=0;squad.reinforceState=nearbyFull?"CAPACITY":null;continue}
   squad.reinforceVehicle=vehicleUnit.id;squad.reinforceProgress=squad.reinforceProgress||0;
  }
  const vehicle=vehicleUnit.m.find(m=>m.veh&&m.hp>0);
  if((vehicle.reinforceUsed||0)>=(vehicleUnit.k==="apc"?4:3)){squad.reinforceVehicle=null;squad.reinforceProgress=0;squad.reinforceState="CAPACITY";continue}
  if(vehicleUnit.lane!==squad.lane||Math.abs(vehicleUnit.x-squad.x)>MAX_DISTANCE){squad.reinforceState="RANGE";continue}
  if(vehicle.hp/vehicle.max<=.25){squad.reinforceState="VEHICLE";continue}
  const threatened=G.U.some(enemy=>enemy.p!==squad.p&&enemy.lane===squad.lane&&Math.abs(enemy.x-squad.x)<THREAT_DISTANCE&&enemy.m.some(m=>m.hp>0));
  if(threatened){squad.reinforceState="THREAT";continue}
  if((G.P[squad.p].sup||0)<COST){squad.reinforceState="SUPPLY";continue}
  squad.reinforceState="WORKING";squad.reinforceProgress=Math.min(SECONDS,squad.reinforceProgress+dt);
  if(squad.reinforceProgress<SECONDS)continue;
  const entry=squad.m.find(m=>!m.veh),roster=window.IRON_LINE_SQUAD_AI?.buildRoster(G.P[squad.p],squad.k,G.P[squad.p].D[squad.k]),template=roster?.[squad.m.length%Math.max(1,roster.length)]||entry;
  if(!template){squad.reinforceState="UNAVAILABLE";continue}
  G.P[squad.p].sup-=COST;vehicle.reinforceUsed=(vehicle.reinforceUsed||0)+1;
  const member={x:squad.x-G.P[squad.p].dir*R()*1.5,y:LANES[squad.lane]+(R()-.5)*2,pin:0,cool:R()*.8,flash:0,walk:0,moving:false,hit:0,wcool:[R(),R()],hp:template.hp||42,max:template.max||template.hp||42,w:[template.w||"rifle"],s:template.s||"rifle",label:template.n||template.role||"Rifleman",role:template.role||template.n||"Rifleman",damageReduction:template.damageReduction||0};
  member.squadKind=squad.k;member.combatOwner=squad.p;member.combatSide=G.P[squad.p].D.name;member.combatStats={kills:0,vehicleKills:0,damage:0};member.combatName=member.label+" · "+unitDisplayName(G.P[squad.p].D,squad.k)+" "+squad.id;
  if(window.IRON_LINE_SQUAD_AI?.traitsFor)member.traits=window.IRON_LINE_SQUAD_AI.traitsFor(squad.id*31+squad.m.length*13);
  squad.m.push(member);G.personnel?.push(member);
  if(G.custom&&(squad.p===G.me||G.mode==="pvp"))enlistCustom({...squad,m:[member]});
  squad.reinforceProgress=0;squad.reinforceState="COMPLETE";
  toast(uiText("MECHANISED REINFORCEMENT · "+(squad.k||"SQUAD").toUpperCase(),"機械化補充兵力 · "+(squad.k||"小隊")),1100);
  if(G.sel===squad.id)panel();
 }
}
function autoGrenades(){if(!G)return;for(const u of G.U){if(u.K.armor||!u.m.some(m=>m.hp>0))continue;const enemies=G.U.filter(e=>e.p!==u.p&&e.lane===u.lane).flatMap(e=>e.m.filter(m=>m.hp>0&&!m.veh).map(m=>({m,u:e,d:Math.abs(m.x-u.x)}))).sort((a,b)=>a.d-b.d);const nearest=enemies[0];if(nearest&&nearest.d<=13&&(u.fragCd||0)<=0){const target=nearest.m,cluster=enemies.filter(e=>Math.abs(e.m.x-target.x)<6).length,friendlyTooClose=G.U.filter(f=>f.p===u.p&&f.lane===u.lane).some(f=>f.m.some(m=>m.hp>0&&Math.abs(m.x-target.x)<5.2));if(!friendlyTooClose&&cluster>=1){G.bombs.push({x:target.x,y:target.y,t:.85,r:3,d:58,p:u.p,grenade:true});u.fragCd=G.P[u.p].up.grenadeTraining?17.6:22;}}}}function step(dt){if(G.camp&&G.deploy){effects(dt);return}if(!G.tutorial?.active)G.t+=dt;voiceTick(dt);window.IRON_LINE_AUDIO?.setView(cam.x,spanW());window.IRON_LINE_AUDIO?.tick(dt,{intensity:Math.min(1,G.U.length/18),armour:G.U.some(u=>u.K.armor),vehicleX:G.U.find(u=>u.K.armor)?.x});
 if(G.smokeZones){G.smokeZones.forEach(z=>z.t-=dt);G.smokeZones=G.smokeZones.filter(z=>z.t>0)}
 G.P.forEach((P,i)=>{let inc=(G.custom?(G.supplyIncomeRate||5):15)*(P.up.supply?1.25:1);if(G.mode==="defend"&&i!==G.me)inc=0;if(G.mode==="skirmish"&&i!==G.me)inc*=.76;if(G.camp)inc=i?0:G.M.inc;const supplyCap=G.camp?2200:1500;P.sup=Math.min(supplyCap,P.sup+inc*dt);for(const k in P.cd)P.cd[k]-=dt});
 if(G.camp){if(!G.tutorial?.active){campBot(dt);campStep(dt);if(G.over)return}}else if(G.mode!=="pvp")bot(dt);autoAssignEngineerRepairs();
 for(const u of G.U){if(G.tutorial?.active&&u.p!==G.me)continue;u.smokeCd=Math.max(0,(u.smokeCd||0)-dt);u.fragCd=Math.max(0,(u.fragCd||0)-dt);moveSquad(u,dt);work(u,dt);const P=G.P[u.p];
  u.m.forEach((m,i)=>{if(m.hp<=0)return;m.sayT-=dt;if(m.res)return;const personalityNerve=m.personality==="veteran"?1.2:m.personality==="young"?.82:m.personality==="cynic"?.9:m.personality==="patriot"?1.08:1;const nerve=personalityNerve*(m.memoryNerve||1)*(1+(m.unitNerve||0))*(m.traits?.discipline||1)*(m.traits?.morale||1)*(1+(m.vetStars||0)*.06)*(m.nationNerve||1);m.pin=Math.max(0,(m.pin||0)-dt*(u.cover?22:15)*nerve*(P.up.combinedArmsDrill?1.1:1));m.still=m.moving?0:(m.still||0)+dt;const q=slot(u,m,i),dx=q.x-m.x,dy=q.y-m.y,dist=Math.hypot(dx,dy),sp=(m.veh?Math.max(7.0,m.limp?7.0:7.4*(u.vehicleProfile?.speed||1)):4.6*infantryCostMoveFactor(u)*(m.limp?.65:1)*(1-.75*m.pin/100)*(m.pin>55?.18:1))*dt;
   m.moving=dist>.12;if(m.moving){const k=Math.min(1,sp/dist);m.x+=dx*k;m.y+=dy*k;m.walk+=dt*8.5;if(m.veh&&R()<dt*.12)window.IRON_LINE_AUDIO?.play("tracks",m.x,.14)}
   m.flash-=dt;m.hit-=dt;if(m.flash<=0)m.face=m.moving&&Math.abs(dx)>.3?Math.sign(dx):P.dir;
   if(m.x>-3&&m.x<LEN+3&&u.order!=="back"&&u.order!=="retreat")m.w.forEach((w,wi)=>shoot(u,m,wi,w,dt))})}processEngineerRepairs(dt);processMechanizedReplenishment(dt);autoGrenades();
 for(const s of G.shots){s.t+=dt;if(s.tg&&s.tg.hp>0){s.x1=s.tg.x;s.y1=s.tg.y}
  if((s.k==="missile"||s.k==="rocket")&&s.t>0&&R()<dt*30){const k=s.t/s.dur;smoke(s.x0+(s.x1-s.x0)*k,s.y0+(s.y1-s.y0)*k,arc(s,k),.7,.6,"#cfc8b4",.3)}
  if(s.t>=s.dur&&s.w){explode(s.x1,s.y1,s.w.sp,false);G.currentAttacker=s.attacker||null;G.currentWeapon=s.weapon;splash(s.x1,s.y1,s.w.sp,s.w.s*s.dm,s.w.h*s.dm,s.by);G.currentWeapon=null;G.currentAttacker=null}}
 G.shots=G.shots.filter(s=>s.t<s.dur);
 for(const b of G.bombs){b.t-=dt;if(b.t<=0){if(b.supportLead&&b.supportSound)window.IRON_LINE_AUDIO?.play(b.supportSound,b.x,.58);explode(b.x,b.y,b.r,true);splash(b.x,b.y,b.r,b.d,b.d*.8,b.p,true)}}
 G.bombs=G.bombs.filter(b=>b.t>0);
 casualties(dt);mines(dt);
 let changed=false;for(const u of G.U){const n=u.m.length;u.m=u.m.filter(m=>m.hp>0);if(n!==u.m.length&&u.id===G.sel)changed=true}
 G.U=G.U.filter(u=>u.m.length||G.cas.some(c=>c.r&&c.uid===u.id));G.U=G.U.filter(u=>u.m.length);if(changed){if(!G.U.some(u=>u.id===G.sel))G.sel=null;panel()}
 effects(dt);
 if(G.mode==="defend"){if(G.P[G.me].morale<=0)finish(1-G.me);else if(G.P[1-G.me].morale<=0){G.P[1-G.me].morale=100;G.waveT=Math.min(G.waveT,5);toast(uiText("ENEMY LINE BROKEN · NEXT WAVE INBOUND","敵軍防線崩潰 · 下一波攻勢即將到達"),1800)}}else{const lost=G.P.findIndex(P=>P.morale<=0);if(lost>=0)finish(1-lost)}}
function effects(dt){
 // Damaged vehicles vent smoke; critical vehicles occasionally show small flame bursts.
 for(const u of G.U)for(const m of u.m)if(m.veh&&m.hp>0){
  const integrity=m.hp/(m.max||1);
  if(integrity<.68){
   m.damageSmoke=(m.damageSmoke||0)-dt;
   if(m.damageSmoke<=0){m.damageSmoke=integrity<.34?.34:.82;smoke(m.x-.4,m.y,2.4,integrity<.34?1.25:.85,1.8,integrity<.34?"#29231d":"#514b40",integrity<.34?1.6:1.1)}
   if(integrity<.28){m.damageFire=(m.damageFire||0)-dt;if(m.damageFire<=0){m.damageFire=.48;smoke(m.x+(R()-.5)*2,m.y,.7,.55,.35,"#ff7924",1.1,1);window.IRON_LINE_AUDIO?.play("fire",m.x,.12)}}
  }
 }
 for(const f of G.fx){f.t-=dt;
  if(f.type==="puff"){f.x+=f.vx*dt;f.z+=f.vz*dt;f.vz*=f.fire?.95:.985;f.s*=1+dt*(f.fire?.8:.35)}
  else if(f.type==="dirt"){f.x+=f.vx*dt;f.z+=f.vz*dt;f.vz-=22*dt;if(f.z<0)f.t=0}
  else if(f.type==="body")f.fall=Math.min(1,f.fall+dt*3.5);
  else if(f.type==="wreck"||f.type==="heliwreck"){f.smk-=dt;if(f.smk<0){f.smk=.22;smoke(f.x+(R()-.5),f.y,3.5,1.6,2.6,"#1e1c18",2.2);if(R()<.6)smoke(f.x+(R()-.5)*2,f.y,2.2,.9,.4,"#ff8a22",1,1)}}}
 G.fx=G.fx.filter(f=>f.t>0);if(G.fx.length>900){let n=G.fx.length-900;G.fx=G.fx.filter(f=>f.type==='body'||f.type==='wreck'||n--<=0)}}
function bot(dt){const e=1-G.me,P=G.P[e];
 
 for(const u of G.U){if(u.p!==e||u.K.armor||u.aiCommander)continue;
  const pin=squadPin(u),contact=G.U.some(o=>o.p!==e&&o.lane===u.lane&&Math.abs(o.x-u.x)<34);
  if(!u.cover&&!u.dig&&(pin>34||contact&&u.k==="mg")){
   // Score usable cover by distance, protection and tactical direction.
   const candidates=G.covers.filter(c=>c.lane===u.lane&&!u.skip.has(c.id)&&!G.U.some(o=>o!==u&&o.p===e&&o.cover===c)&&Math.abs(c.x-u.x)<25);
   candidates.sort((a,b)=>{const score=c=>Math.abs(c.x-u.x)+(c.type==="trench"?-4:c.type==="ruin"?-2:c.type==="crater"?-1:0)+((c.x-u.x)*P.dir<-5?3:0);return score(a)-score(b)});
   const near=candidates[0];if(near)dig(u,near);else if(pin>54&&u.x>5&&u.x<LEN-5)startDig(u)
  }
  if(u.k==="eng"&&u.mines&&!u.lay&&!u.dig&&!u.repairTarget&&u.x>40&&u.x<LEN-40&&R()<dt*.08)startMines(u);
  else if(u.k==="eng"&&u.order==="hold"&&!u.lay&&!u.dig&&!u.cover&&!contact)advance(u)}
 for(const u of G.U){if(u.p!==e||!u.cover||u.aiCommander)continue;u.botT-=dt;if(u.botT<=0){const friends=G.U.filter(o=>o.p===e&&o.lane===u.lane).length;if(friends>1||R()<.55||(G.mode==="defend"&&!G.counter))advance(u);else u.botT=5}}
 const tendency=G.aiTendency||AI_LEVELS[G.aiLevel]||AI_LEVELS[1];
 const rawRoll=(lane=1)=>{
  if(P.key==="ru"&&G.t>48&&R()<.055)return "tos";
  if(P.key==="ua"&&G.t>35&&R()<.11)return R()<.48?"babayaga":"drone";
  const local=G.U.filter(u=>u.p===G.me&&u.lane===lane),armour=local.some(u=>u.K.armor);
  const infantry=local.reduce((n,u)=>n+(u.K.armor?0:u.m.length),0),r=R();
  const enemyArmour=G.U.filter(u=>u.p===e&&u.K.armor).length;
  const armourPool=["scout","apc","ifv","tank2","tank"].filter(k=>hasUnit(P.D,k));
  if(G.t>88&&hasUnit(P.D,"spg")&&R()<.035+G.aiLevel*.012)return "spg";
  if(G.t>28&&enemyArmour<(G.aiLevel>=2?2:1)&&r<tendency.armour){if(P.key==="ru"&&R()<.18&&hasUnit(P.D,"tos"))return "tos";return armourPool.length?armourPool[Math.floor(R()*armourPool.length)]:"rifle"}
  // Counter the actual lane threat instead of reacting to armour elsewhere.
  if(armour&&r<.48)return r<.34?"atgm":"drone";
  if(infantry>=10&&r<.28)return "mg";
  if(G.t>65&&r<.12)return "sniper";
  return r<.42?"rifle":r<.57?"mg":r<.65?"eng":r<.76?"atgm":r<.84?"drone":r<.90?"sniper":r<.935&&G.t>55?"apc":r<.97&&G.t>60?"ifv":G.t>110?(hasUnit(P.D,"tank2")?"tank2":hasUnit(P.D,"tank")?"tank":hasUnit(P.D,"ifv")?"ifv":"apc"):"rifle"
 };
 const roll=(lane=1)=>resolveUnitKey(P.D,rawRoll(lane))||"rifle";
 if(G.mode==="defend"){G.waveT-=dt;if(G.waveT<=0){G.wave++;G.waveT=Math.max(16,G.aiWave-Math.min(24,G.wave-1)*1.15);toast("INCOMING · WAVE "+G.wave,2400);
   const first=R()*3|0,count=Math.min(16,2+G.wave+Math.floor(G.aiLevel/2));
   for(let i=0;i<count;i++){let k=i<3?"rifle":roll((first+i)%3);if(G.wave>=3&&i===0)k=G.wave%5===0?"tank":"ifv";if(G.wave>=8&&i===1)k="tank";spawn(e,k,(first+i)%3,true,P.dir>0?55-(i/3|0)*9:LEN-55+(i/3|0)*9)}
   if(G.wave%5===0){G.P[G.me].sup=Math.min(1500,G.P[G.me].sup+180);toast("MILESTONE · SUPPLY DROP +180",1800)}
  }return}
 G.ai-=dt;if(G.ai>0)return;G.ai=G.aiCadence+R()*.7;
 const mine=G.U.filter(u=>u.p===G.me);
 const artilleryTarget=mine.slice().sort((a,b)=>mine.filter(u=>u.lane===b.lane).length-mine.filter(u=>u.lane===a.lane).length)[0];
 if(G.t>32&&P.sup>=scaledSupplyCost(P,220)&&mine.length>=2&&!(P.cd.fire0>0)&&R()<tendency.artillery){const target=artilleryTarget||mine[0];if(target&&fireSupport(e,0,target.x,LANES[target.lane]))return}
 const pressure=[0,1,2].map(l=>{
  const squads=mine.filter(u=>u.lane===l);
  const bodies=squads.reduce((n,u)=>n+(u.K.armor?2:Math.max(1,u.m.length/4)),0);
  const suppression=squads.reduce((n,u)=>n+squadPin(u)/100*.65,0);
  const armour=squads.some(u=>u.K.armor)?1.15:0;
  return bodies+suppression+armour
 });
 // Prefer the least defended lane, but retain uncertainty so the AI is not robotic.
 let lane=pressure.indexOf(Math.min(...pressure));if(R()<.18)lane=R()*3|0;
 const laneCount=G.U.filter(u=>u.p===e&&u.lane===lane).length;
 const spawnX=(P.dir>0?12:LEN-12)+P.dir*Math.min(8,laneCount*2.6);
 const preferred=roll(lane),armourCount=G.U.filter(u=>u.p===e&&u.K.armor).length;let chosen=preferred;if(KINDS[preferred]?.armor&&armourCount>=(G.aiLevel>=2?2:1))chosen="rifle";if(!spawn(e,chosen,lane,false,spawnX))spawn(e,"rifle",lane,false,spawnX);
 if(P.pts){const k=["supply","optics","cover","armor","rations"].find(k=>!P.up[k]||k==="rations");P.pts--;P.up[k]=1;if(k==="rations")P.morale+=15}}
function finish(w){if(G.camp)return campFinish(w);if(G.over)return;G.over=true;const win=w===G.me,pvp=G.mode==="pvp",game=G;if(game.conquestBattle)window.IRON_LINE_CONQUEST?.onBattleEnd?.({win,sectorId:game.conquestSectorId,kia:game.stats?.[0]?.kia||0,wounded:game.stats?.[0]?.wounded||0,stats:game.stats?.[0],time:Math.round(game.t)});if(!game.conquestBattle)save.coins+=win?100:35;saveCustomBattleRecords(game,w);persist();
 setTimeout(()=>{if(G!==game)return;$("hud").style.display="none";$("end").style.display="block";$("eTitle").textContent=pvp?G.P[w].D.name+" wins":win?"VICTORY":"DEFEAT";
  const result=pvp?G.P[w].D.name+" "+uiText("WINS","獲勝"):win?uiText("VICTORY","勝利"):uiText("DEFEAT","戰敗");
  const modeName=G.conquestBattle?uiText("CONQUEST · SECTOR BATTLE","征服模式 · 區域戰鬥"):G.mode==="defend"?uiText("ENDLESS DEFENCE","無盡防守"):G.mode==="duo"?uiText("2 VS 2 · AI TEAMMATE","2對2 · AI隊友"):uiText("FREE BATTLE","自由戰鬥");
  $("eText").innerHTML='<div class="aarLead"><small>'+modeName+' · '+result+'</small><p>'+uiText("After-action report · Both forces accounted for","戰後報告 · 雙方兵力統計")+'</p>'+(G.mode==="defend"?'<b>'+uiText("Highest wave reached: ","最高抵達波次：")+G.wave+'</b>':'')+'</div>'+combatReportHTML(game);$("eText").insertAdjacentHTML("beforeend",'<p class="saveStamp">✓ AUTO-SAVED · LOCAL RECORD UPDATED</p>');
 },1500)}
