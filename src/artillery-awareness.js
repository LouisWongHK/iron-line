/* IRON LINE v0.18.9 — incoming-fire awareness and reconnaissance spotting. */
"use strict";
(()=>{
 const now=()=>Date.now(),reconKeys=new Set(["recon","sniper","hkvol","scout"]);
 const hasRecon=u=>reconKeys.has(u.k)||((u.composition?.recon||0)>0);
 const nearestLane=y=>LANES.reduce((best,value,index)=>Math.abs(value-y)<Math.abs(LANES[best]-y)?index:best,0);
 const reconNear=(side,x,lane,range=140)=>G.U.some(u=>u.p===side&&u.lane===lane&&hasRecon(u)&&Math.abs(u.x-x)<=range);
 const style=document.createElement("style");
 style.textContent='.artilleryAlert{position:fixed;z-index:90;left:50%;bottom:calc(104px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(92vw,440px);padding:10px 14px;background:linear-gradient(110deg,#3b1713f2,#171512f2);border:1px solid #d36b4c;border-left:4px solid #ef7655;color:#fff1df;box-shadow:0 8px 28px #0009;display:none;pointer-events:none;text-align:center;font:800 12px/1.35 system-ui,sans-serif;letter-spacing:.08em}.artilleryAlert.show{display:block;animation:artilleryPulse 1s ease-in-out infinite alternate}.artilleryAlert small{display:block;margin-top:3px;color:#e8b99b;font-size:10px;font-weight:600;letter-spacing:.04em}@keyframes artilleryPulse{from{box-shadow:0 0 0 #e65c3522}to{box-shadow:0 0 20px #e65c3580}}';
 document.head.appendChild(style);
 const alert=document.createElement("div");alert.className="artilleryAlert";alert.setAttribute("role","status");alert.setAttribute("aria-live","assertive");alert.innerHTML='<span>INCOMING ARTILLERY</span><small></small>';document.body.appendChild(alert);
 const alertCopy=alert.querySelector("small"),ensureWarnings=()=>{if(G&&!Array.isArray(G.awarenessWarnings))G.awarenessWarnings=[]};
 const originalFireSupport=fireSupport;
 fireSupport=function(p,i,x,y){
  if(!G)return originalFireSupport(p,i,x,y);
  const lane=nearestLane(y),spotter=reconNear(p,x,lane),before=G.bombs.length,ok=originalFireSupport(p,i,x,y);
  if(!ok)return ok;
  const added=G.bombs.slice(before);
  if(spotter)for(const bomb of added){bomb.x=x+(bomb.x-x)*.55;bomb.y=y+(bomb.y-y)*.55;bomb.spotted=true}
  if(p!==G.me){ensureWarnings();const detected=reconNear(G.me,x,lane),firstImpact=Math.max(1,Math.min(...added.map(b=>b.t||1))),lead=Math.min(firstImpact-.35,detected?4.2:2.25);if(lead>0)G.awarenessWarnings.push({x,y,lane,radius:Math.max(8,...added.map(b=>Math.hypot(b.x-x,b.y-y)+(b.r||0)))*1.25,expires:now()+lead*1000,detected})}
  return ok;
 };
 const originalHud=hud;
 hud=function(...args){
  const result=originalHud.apply(this,args);if(!G)return result;ensureWarnings();
  const t=now();G.awarenessWarnings=G.awarenessWarnings.filter(w=>w.expires>t);const active=G.awarenessWarnings;
  if(active.length){const latest=active[active.length-1],seconds=Math.max(1,Math.ceil((latest.expires-t)/1000));alert.classList.add("show");alertCopy.textContent=`LANE ${latest.lane+1} · IMPACT IMMINENT · ${seconds}s${latest.detected?" · RECON SPOTTED":""}`}else alert.classList.remove("show");
  const map=document.getElementById("mini"),ctx=map?.getContext("2d");
  if(ctx&&map.width&&map.height)for(const warning of active){const x=warning.x*map.width/(LEN||1),y=(warning.lane+.5)*map.height/3,r=Math.max(5,warning.radius*map.width/(LEN||1));ctx.save();ctx.fillStyle="#e54d3d35";ctx.strokeStyle="#ff8067";ctx.lineWidth=1.5;ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.setLineDash([]);ctx.fillStyle="#ffe3d4";ctx.beginPath();ctx.arc(x,y,2.5,0,Math.PI*2);ctx.fill();ctx.restore()}
  return result;
 };
 window.IRON_LINE_AWARENESS={version:"0.18.9",hasRecon};
})();