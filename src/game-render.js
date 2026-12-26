/* IRON LINE v0.18.3 — battlefield rendering and HUD. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- render ---------- */
function arc(s,k){return s.z0*(1-k)+1.2*k+(s.k==="fpv"?Math.sin(k*3.14)*9:s.k==="gl"?Math.sin(k*3.14)*4:s.k==="missile"?Math.sin(k*3.14)*5:0)}
const spx=k=>Math.min(2.5,Math.max(.25,Math.ceil(k*DPR*4)/4));
function drawSoldier(fac,weapon,pose,flash,x,y,dir,alpha,kit=0,role=""){const k=U/21,px=spx(k),img=soldierSprite(fac,weapon,pose,flash,px,kit,role);
 cx.save();cx.translate(x,y);cx.scale(dir,1);if(alpha<1)cx.globalAlpha=alpha;cx.drawImage(img,-60*k,-112*k,150*k,124*k);cx.restore()}
function drawProne(fac,mode,weapon,flash,x,y,dir,alpha=1){const k=U/21,img=proneSprite(fac,mode,weapon,flash,spx(k));cx.save();cx.translate(x,y);cx.scale(dir,1);cx.globalAlpha=alpha;cx.drawImage(img,-70*k,-58*k,150*k,70*k);cx.restore()}
function drawVehicle(type,x,y,dir,frame,flash,wreck,damage=0,kitTier=0){const m=PPM*S,ppm=Math.max(6,Math.min(110,Math.ceil(m*DPR/4)*4)),img=vehicleSprite(VEH,type,frame,flash,ppm,wreck,damage,kitTier);
 cx.save();cx.translate(x,y);cx.scale(dir,1);cx.drawImage(img,-7*m,-4.8*m,16*m,5*m);cx.restore()}
function drawHelicopter(x,y,dir=1,frame=0,crashed=false){
 const scale=Math.max(.35,U/8),img=helicopterSprite(frame,crashed,Math.max(1,Math.ceil(scale*2))/2);
 cx.save();cx.translate(x,y);cx.scale(dir*scale,scale);cx.drawImage(img,-90,-53,180,100);cx.restore();
}
function bubble(x,y,text,col){cx.font="700 "+clamp(U*1.5,11,15)+"px sans-serif";const w=cx.measureText(text).width+10;cx.fillStyle="#f4efdcee";cx.fillRect(x-w/2,y-18,w,17);cx.beginPath();cx.moveTo(x-3,y-1);cx.lineTo(x,y+4);cx.lineTo(x+3,y-1);cx.fill();cx.fillStyle=col||"#3a0d08";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(text,x,y-9)}
function shadow(x,y,w){cx.fillStyle="#0c080455";cx.beginPath();cx.ellipse(x,y,w,w*.22,0,0,TAU);cx.fill()}
function drawRoleBadge(u,x,y){
 const roles={
  rifle:{label:"RIFLE",color:"#91a978",mark:"chevron"},
  assault:{label:"ASSAULT",color:"#d17c52",mark:"chevron"},
  recon:{label:"RECON",color:"#7ba9c8",mark:"scope"},
  sf:{label:"SPEC OPS",color:"#c2a36a",mark:"diamond"},
  mg:{label:"MG",color:"#d0ad59",mark:"bars"},
  eng:{label:"ENG",color:"#c69a68",mark:"cross"},
  at:{label:"AT",color:"#d7785d",mark:"diamond"},
  drone:{label:"UAV",color:"#70b8c8",mark:"rotor"},
  sniper:{label:"REC",color:"#aaa0d0",mark:"scope"},
  ifv:{label:"IFV",color:"#83a8b8",mark:"tracks"},
  tank:{label:"MBT",color:"#b4a65f",mark:"tracks"}
 };
 const role=roles[u.k]||{label:String(u.k||"UNIT").toUpper