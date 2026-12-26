/* IRON LINE v0.20.0 — national infantry packages, armour, optics and force caps.
   Loaded after all game modules so this layer changes the live battle roster.
*/
(()=>{
"use strict";
const VERSION="0.20.0";
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
const basePackages={
  us:{rifle:[["M4A1 standard", "m4a1","m4",0],["M4A1 + combat optics","m4a1","m4",1],["M27 IAR rifle package","m27","m4",1]],assault:[["M4A1","m4a1","m4",0],["M27 IAR","m27","m4",1]],sf:[["Mk 18 CQBR","mk18","m4",1]]},
  cn:{rifle:[["QBZ-95 standard","qbz95","qbz",0],["QBZ-191 modernisation","qbz191","qbz",1]],assault:[["QBZ-95 assault","qbz95","qbz",0],["QBZ-191 assault","qbz191","qbz",1]],sf:[["QBZ-191 special operations","qbz191","qbz",1]]},
  ru:{rifle:[["AK-74M standard","ak74m","ak",0],["AK-12 modernisation","ak12","ak",1]],assault:[["AK-74M assault","ak74m","ak",0],["AK-12 assault","ak12","ak",1]],sf:[["AK-12 special operations","ak12","ak",1]]},
  ua:{rifle:[["AK-74M standard","ak74m","ak",0],["UAR-15 modernisation","uar15","m4",1]],assault:[["AK-74M assault","ak74m","ak",0],["UAR-15 assault","uar15","m4",1]],sf:[["HK416 / UAR-15 package","hk416","m4",1]]},
  tw:{rifle:[["T91 standard","t91","t91",0],["T91 + optic","t91","t91",1]],assault:[["T91 assault","t91","t91",0],["T91 optic assault","t91","t91",1]],sf:[["T91 special operations","t91","t91",1]]},
  il:{rifle:[["Tavor X95 standard","tavorx95","tavor",0],["Tavor X95 + optic","tavorx95","tavor",1]],assault:[["Tavor X95 assault","tavorx95","tavor",0],["Tavor X95 optic assault","tavorx95","tavor",1]],sf:[["Tavor X95 special operations","tavorx95","tavor",1]]},
  ir:{rifle:[["G3A3 standard","g3a3","ak",0],["Khaybar modernisation","khaybar","ak",1]],assault:[["G3A3 assault","g3a3","ak",0],["Khaybar assault","khaybar","ak",1]],sf:[["Khaybar special operations","khaybar","ak",1]]},
  ps:{rifle:[["AKM standard","akm","ak",0],["AK-pattern + optic","akm","ak",1]],assault:[["AKM assault","akm","ak",0],["AK-pattern optic assault","akm","ak",1]],sf:[["AKM special operations","akm","ak",1]]}
};
Object.assign(WP,{qbz95:{...WP.rifle,r:32,s:9.5,a:.49,cd:1.38,n:3,sup:4}});
const isRifleRole=m=>/rifleman|rifle operator|team leader|assistant|security|spotter|observer|combat lifesaver|cls|sapper|engineer/i.test(m.label||"");
function pkgFor(f,k){return basePackages[f]?.[k]||null}
function currentPackage(f,k){const opts=pkgFor(f,k);if(!opts)return 0;const id=save.infantryPackages?.[f]?.[k]||0;return clampN(Number(id)||0,0,opts.length-1)}
function selectedPackage(f,k){const opts=pkgFor(f,k);return opts?.[currentPackage(f,k)]||null}
function configureMember(m, pkg){
 if(!pkg||!isRifleRole(m))return;
 m.w=[pkg[1]];m.s=pkg[2];m.weaponPackage=pkg[0];
 if(pkg[3]){m.unitAcc=(m.unitAcc||0)+.075;m.unitRange=(m.unitRange||1)*1.06;m.optics=true}
}
const caps={rifle:4,assault:3,recon:3,sf:2,mg:3,eng:3,rpg:3,atgm:3,drone:3,babayaga:2,sniper:2,thermo:2};
const oldSpawn=spawn;
spawn=function(p,k,lane,free,at){
 const side=G?.P?.[p]?.key||G?.P?.[p]?.D?.key;
 const cap=caps[k];
 if(!free&&Number.isFinite(cap)){
  const used=(G.U||[]).filter(u=>u.p===p&&u.k===k&&u.m?.some(m=>m.hp>0)).length;
  if(used>=cap){if(p===G.me||G.mode==="pvp")toast("UNIT CAP REACHED · "+k.toUpperCase()+" "+used+"/"+cap,1300);return null}
 }
 const u=oldSpawn(p,k,lane,free,at);
 if(!u||u.K?.armor)return u;
 const nation=G.P[p].key;
 const pkg=selectedPackage(nation,k);
 const armour={rifle:.035,assault:.095,recon:.055,sf:.13,mg:.045,eng:.09,rpg:.04,atgm:.04,drone:.025,babayaga:.025,sniper:.055,thermo:.04}[k]||.035;
 const training={rifle:1,assault:1.12,recon:1.08,sf:1.22,mg:1.03,eng:1.1,rpg:1.02,atgm:1.05,drone:1.04,babayaga:1.05,sniper:1.14,thermo:1.02}[k]||1;
 for(const m of u.m){
  configureMember(m,pkg);
  m.armourClass=(m.armourClass||0)+armour;
  m.damageReduction=1-(1-clampN(m.damageReduction||0,0,.7))*(1-armour);
  m.trainingTier=training;
  m.unitAcc=(m.unitAcc||0)+(training-1)*.055;
  m.unitNerve=(m.unitNerve||0)+(training-1)*.16;
  m._infantry20=true;
 }
 u.doctrinePackage=pkg?.[0]||"National standard";
 u.armourProfile=armour;
 return u;
};
// A direct hard cap applies equally to the player and all AI commanders because all deploy through spawn().
const oldShoot=shoot;
shoot=function(u,m,wi,wname,dt){
 const before=m?.pin||0;
 const fired=oldShoot(u,m,wi,wname,dt);
 if(fired&&m&&u?.m){
  // Assault troops and special operations personnel recover from incoming suppression faster.
  if(u.k==="assault"||u.k==="sf")m.pin=Math.max(0,(m.pin||0)*(u.k==="sf"?.76:.88));
 }
 return fired;
};
// Special forces deploy a short defensive smoke screen on first contact, with a squad-level cooldown.
const oldHurt=hurt;
hurt=function(u,m,d,by,kind){
 const was=m?.hp||0;
 const out=oldHurt(u,m,d,by,kind);
 if(was>0&&m&&u&&!u.K?.armor&&u.k==="sf"&&d>0&&(u.autoSmokeT||0)<=0){
  const alive=u.m.filter(x=>x.hp>0);
  if(alive.length){
   const x=alive.reduce((n,x)=>n+x.x,0)/alive.length,y=alive.reduce((n,x)=>n+x.y,0)/alive.length;
   G.smokeZones=G.smokeZones||[];G.smokeZones.push({x,y,r:10,t:5.5,auto:true});
   if(typeof smoke==="function")for(let i=0;i<5;i++)smoke(x+(Math.random()-.5)*5,y+(Math.random()-.5)*2,.2,2.2,3.5,"#77786f",.5);
   u.autoSmokeT=24;
   u.moraleShieldT=5.5;
  }
 }
 return out;
};
const oldStep=step;
step=function(dt){
 if(G?.U)for(const u of G.U){u.autoSmokeT=Math.max(0,(u.autoSmokeT||0)-dt);if(u.moraleShieldT>0){u.moraleShieldT=Math.max(0,u.moraleShieldT-dt);for(const m of u.m||[])if(m.hp>0)m.unitNerve=Math.max(m.unitNerve||0,(m._baseNerve||0)+.12)}}
 if(G?.smokeZones)G.smokeZones=G.smokeZones.filter(z=>{z.t-=dt;return z.t>0});
 return oldStep(dt);
};
// Make armour and equipment visible in the selected squad's detail panel without hiding individual weapons.
const oldPanel=panel;
panel=function(){const r=oldPanel();try{
 const u=G?.U?.find(x=>x.id===G.sel);if(!u||u.K?.armor)return r;
 const node=document.querySelector(".unitPanel,.unitDetail,.selectedUnit,.panelUnit");
 if(node&&!node.querySelector(".infantry20Summary")){
  const b=document.createElement("div");b.className="infantry20Summary";
  b.textContent="ARMOUR "+Math.round((u.armourProfile||0)*100)+"%  ·  "+(u.doctrinePackage||"National standard")+"  ·  "+u.m.length+" PERSONNEL";
  node.appendChild(b);
 }
 }catch(e){}return r};
function renderPackageSelector(){
 const root=document.getElementById("armoryStore");if(!root||typeof armoryFaction==="undefined")return;
 root.querySelector(".infantryPackagePanel")?.remove();
 const f=armoryFaction;
 const section=document.createElement("section");section.className="infantryPackagePanel";
 const title=document.createElement("h2");title.textContent="INFANTRY WEAPON PACKAGES";
 const sub=document.createElement("p");sub.textContent="Select national weapon modernisation packages. Changes affect the actual soldiers deployed in battle; optics improve accuracy and effective range, not weapon damage.";
 section.append(title,sub);
 for(const k of ["rifle","assault","sf"]){
  const opts=pkgFor(f,k);if(!opts)continue;
  const row=document.createElement("div");row.className="infantryPackageRow";
  const label=document.createElement("b");label.textContent=k.toUpperCase();row.append(label);
  opts.forEach((opt,i)=>{
   const b=document.createElement("button");b.type="button";b.className="infantryPackageChoice"+(currentPackage(f,k)===i?" active":"");
   b.textContent=opt[0]+(opt[3]?" · OPTICS":"");
   b.onclick=()=>{save.infantryPackages=save.infantryPackages||{};save.infantryPackages[f]=save.infantryPackages[f]||{};save.infantryPackages[f][k]=i;persist();renderArmory()};
   row.append(b);
  });
  section.append(row);
 }
 const note=document.createElement("small");note.textContent="Unit hard caps apply to both player and AI. Rifle squads are capped at 4; assault 3; recon 3; special forces 2 per commander.";
 section.append(note);root.append(section);
}
const oldRender=renderArmory;
renderArmory=function(){const v=oldRender();renderPackageSelector();return v};
window.IRON_LINE_INFANTRY_V020=Object.freeze({version:VERSION,caps,packages:basePackages,armour:{rifle:.035,assault:.095,recon:.055,sf:.13},weaponDamageSource:"individual WP profile"});
window.dispatchEvent(new CustomEvent("ironline:infantry-ready",{detail:{version:VERSION}}));
})();