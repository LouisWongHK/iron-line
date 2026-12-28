/* IRON LINE — free RTS movement: select, right-click / tap to preview, again to go, waypoints, destination preview. */
(()=>{"use strict";
const zh=()=>uiText("en","zh")==="zh",L=(e,c)=>zh()?c:e;
const laneOf=y=>LANES.reduce((b,v,i)=>Math.abs(v-y)<Math.abs(LANES[b]-y)?i:b,0);
const bound=p=>({x:clamp(p.x,2,LEN-2),y:clamp(p.y,4,DEPTH-4)});
const uy=u=>u.fy??LANES[u.lane],alive=u=>u&&u.m.some(m=>m.hp>0);
const mine=u=>alive(u)&&u.p===G.me&&!(G.mode==="duo"&&u.aiControlled);
const selected=()=>{const u=G?.U.find(o=>o.id===G.sel);return u&&mine(u)?u:null};
let queueMode=false,pend=null,touch=false,pings=[];
function speed(u){const a=u.K.armor;let s=a?Math.max(7,(u.k==="tank"?6.5:u.k==="scout"?8:u.k==="spg"?5.9:6.5)*(u.vehicleProfile?.speed||1)):3.7*infantryCostMoveFactor(u);
 s*=G.weather?.move||1;if(a&&u.m[0].limp)s*=.35;
 if(!a){s*=1-.6*Math.min(55,squadPin(u))/100;if(G.wire.some(w=>w.lane===u.lane&&Math.abs(w.x-u.x)<1.4))s*=.4}return s}
function order(u,pt,append){if(!alive(u)||u.lay)return false;pt=bound(pt);
 const route=append&&u.order==="move"&&u.route?u.route:[];if(route.length>=6)return false;route.push(pt);
 cancelWork(u);u.repairTarget=null;u.retreatX=u.retreatCover=null;u.charge=0;u.dig=null;
 u.fy=uy(u);u.cover=null;u.route=route;u.order="move";return true}
const baseMove=moveSquad;
moveSquad=function(u,dt){if(u.order!=="move"){u.route=null;
  // any other order keeps the current offset; cover pulls the squad back onto its lane line
  if(u.cover)u.fy=null;return baseMove(u,dt)}
 const t=u.route?.[0];if(!t){u.order="hold";return}
 const dx=t.x-u.x,dy=t.y-uy(u),d=Math.hypot(dx,dy),step=speed(u)*dt;
 if(d<=step){u.x=t.x;u.fy=t.y;u.route.shift();if(!u.route.length){u.order="hold";if(G.sel===u.id)panel()}}
 else{u.x+=dx/d*step;u.fy=uy(u)+dy/d*step}
 u.lane=laneOf(uy(u))};
const baseSlot=slot;
slot=function(u,m,i){const q=baseSlot(u,m,i);if(u.fy!=null&&!u.cover)q.y+=u.fy-LANES[u.lane];return q};

/* preview: formation ghosts at the end of a path */
function ghost(u,p,col,a){const off={x:p.x-u.x,y:p.y-uy(u)};cx.globalAlpha=a;cx.strokeStyle=cx.fillStyle=col;
 u.m.forEach((m,i)=>{if(m.hp<=0)return;const q=slot(u,m,i),x=sx(q.x+off.x),y=sy(q.y+off.y);cx.beginPath();
  cx.ellipse(x,y,(m.veh?4:.55)*PPM*S,(m.veh?1.4:.3)*PPM*S,0,0,Math.PI*2);cx.stroke();
  if(!m.veh){cx.beginPath();cx.arc(x,y-1.5*PPM*S,.3*PPM*S,0,Math.PI*2);cx.fill();cx.fillRect(x-.18*PPM*S,y-1.2*PPM*S,.36*PPM*S,1.1*PPM*S)}});cx.globalAlpha=1}
function path(u,pts,col,dash,first){let a={x:u.x,y:uy(u)},total=0;cx.lineWidth=2.5;cx.strokeStyle=cx.fillStyle=col;
 pts.forEach((b,n)=>{total+=Math.hypot(b.x-a.x,b.y-a.y);const x1=sx(a.x),y1=sy(a.y),x2=sx(b.x),y2=sy(b.y),g=Math.atan2(y2-y1,x2-x1);
  cx.setLineDash(dash?[6,6]:[12,6]);cx.lineDashOffset=-performance.now()/45;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.stroke();cx.setLineDash([]);
  cx.beginPath();cx.moveTo(x2,y2);cx.lineTo(x2-13*Math.cos(g-.45),y2-13*Math.sin(g-.45));cx.lineTo(x2-13*Math.cos(g+.45),y2-13*Math.sin(g+.45));cx.fill();
  if(n>=first)label(String(n+1),x2,y2+16,col);a=b});return total}
function label(s,x,y,col){cx.font="700 12px system-ui";cx.textAlign="center";const w=cx.measureText(s).width+12;cx.fillStyle="#11140ddd";cx.fillRect(x-w/2,y-9,w,18);cx.fillStyle=col;cx.textBaseline="middle";cx.fillText(s,x,y);cx.textBaseline="alphabetic"}
function overlay(){const u=selected();bar.style.display=u&&!G.over?"flex":"none";if(!u||G.over)return;
 {const r=cv.getBoundingClientRect(),side=innerHeight<500||innerWidth<500; // phones: a right-hand column keeps all three lanes tappable
  Object.assign(bar.style,side?{flexDirection:"column",left:"auto",right:"calc(6px + env(safe-area-inset-right,0px))",transform:"none",top:(r.top+TOP+40)+"px"}:{flexDirection:"row",left:"50%",right:"auto",transform:"translateX(-50%)",top:Math.min(r.top+TOP+(DEPTH-cam.y)*S,r.bottom)-54+"px"});
  hint.style.display=side?"none":""}
 cx.save();cx.setTransform(DPR,0,0,DPR,0,0);
 const route=u.order==="move"&&u.route?u.route:[];
 if(route.length){path(u,route,"#8dff9a",false,0);ghost(u,route.at(-1),"#8dff9a",.6)}
 if(pend&&(pend.id!==u.id||u.lay))pend=null;
 goBtn.style.display=noBtn.style.display=pend?"":"none";hint.textContent=pend?(touch?L("Tap preview again or GO","再點預覽或按出發"):L("Right-click preview again to go","喺預覽再按右鍵出發")):touch?L("Tap ground to preview","點地面預覽"):L("Right-click: preview","右鍵：預覽");
 if(pend){const h=pend.pt,from=pend.append&&route.length?[...route,h]:[h];
  const d=path(u,from,"#ffe08a",true,from.length);ghost(u,h,"#ffe08a",.6);
  cx.lineWidth=2;cx.strokeStyle="#ffe08a";cx.beginPath();cx.arc(sx(h.x),sy(h.y),touch?30:18,0,7);cx.stroke();
  label(Math.round(d)+" m · "+Math.ceil(d/Math.max(.5,speed(u)))+L(" s"," 秒")+" · "+L("lane ","路線 ")+(laneOf(h.y)+1),clamp(sx(h.x),90,W-90),sy(h.y)-48,"#ffe08a")}
 pings=pings.filter(p=>performance.now()-p.t<500);for(const p of pings){const k=(performance.now()-p.t)/500;cx.globalAlpha=1-k;cx.strokeStyle="#8dff9a";cx.lineWidth=3;cx.beginPath();cx.ellipse(sx(p.x),sy(p.y),8+k*26,4+k*13,0,0,7);cx.stroke()}
 cx.restore()}
const baseRender=render;render=function(){baseRender();if(G)overlay()};

/* controls */
const world=(px,py)=>{const r=cv.getBoundingClientRect();return{x:(px-r.left-W/2)/S+cam.x,y:(py-r.top-TOP)/S+cam.y}};
function issue(u,pt,append){if(order(u,pt,append)){pings.push({...bound(pt),t:performance.now()});panel()}}
function confirmMove(){const u=selected();if(u&&pend&&pend.id===u.id)issue(u,pend.pt,pend.append);pend=null}
/* first press pins a preview, a second press on it sends the squad; a press elsewhere moves the preview */
function aim(u,px,py,append){const w=world(px,py),r=cv.getBoundingClientRect();
 if(pend&&pend.id===u.id&&Math.hypot(px-r.left-sx(pend.pt.x),py-r.top-sy(pend.pt.y))<(touch?44:28))return confirmMove();
 pend={id:u.id,pt:bound(w),append}}
const ready=()=>G&&!G.over&&!G.deploy&&!G.pause&&!G.armed[G.me]?selected():null;
const onUnit=(px,py)=>{const r=cv.getBoundingClientRect(),x=px-r.left,y=py-r.top;return G.U.some(o=>o.p===G.me&&o.m.some(m=>m.hp>0&&Math.hypot(sx(m.x)-x,sy(m.y)-1.4*PPM*S-y)<(m.veh?40:26)))};
const baseTap=tap;
tap=function(px,py){const u=touch?ready():null;
 if(u&&!onUnit(px,py)){const r=cv.getBoundingClientRect(),near=pend&&Math.hypot(px-r.left-sx(pend.pt.x),py-r.top-sy(pend.pt.y))<44,w=world(px,py);
  if(near||!window.IRON_LINE_TRENCH?.tap?.(null,w.x,w.y,G.me))aim(u,px,py,queueMode);return}
 pend=null;return baseTap(px,py)};
cv.addEventListener("pointerdown",e=>{touch=e.pointerType!=="mouse"},true);
cv.addEventListener("contextmenu",e=>{e.preventDefault();if(touch)return;const u=ready();if(u)aim(u,e.clientX,e.clientY,e.shiftKey||queueMode)});
const bar=document.createElement("div");
bar.style.cssText="position:fixed;left:50%;transform:translateX(-50%);z-index:30;display:none;gap:6px;align-items:center;padding:5px 8px;background:#11140de6;border:1px solid #6b7444;color:#e8e2c8;font:12px system-ui;white-space:nowrap";
const hint=document.createElement("span"),btn=(f)=>{const b=document.createElement("button");b.type="button";b.style.cssText="min-height:44px;min-width:44px;padding:4px 10px;touch-action:manipulation;background:#2b301f;color:#e8e2c8;border:1px solid #6b7444";b.onclick=f;bar.append(b);return b};
bar.append(hint);
const goBtn=btn(confirmMove),noBtn=btn(()=>pend=null);goBtn.style.cssText+=";background:#55672a;border-color:#a9bd63;font-weight:900;min-width:72px";
const qb=btn(()=>{queueMode=!queueMode;text()}),sb=btn(()=>{const u=selected();if(u){pend=null;u.route=null;u.order="hold";panel()}});
function text(){goBtn.textContent="✓ "+L("GO","出發");noBtn.textContent="✕";noBtn.setAttribute("aria-label",L("Cancel preview","取消預覽"));qb.textContent=(queueMode?"● ":"＋ ")+L("Waypoints","路徑點");qb.style.borderColor=queueMode?"#8dff9a":"#6b7444";sb.textContent=L("Stop","停止")}
text();document.body.append(bar);addEventListener("click",()=>setTimeout(text));
addEventListener("keydown",e=>{if(e.key==="Escape")pend=null;if(e.key==="Enter")confirmMove();if(e.key.toLowerCase()==="x"&&G)sb.click()});

/* AI: a squad with nothing to fight in its lane shifts across to reinforce a threatened one */
setInterval(()=>{if(!G||G.over||G.pause||G.deploy||G.camp||G.mode==="pvp")return;
 const foes=(u,l)=>G.U.some(e=>e.p!==u.p&&e.lane===l&&alive(e)&&(e.x-u.x)*G.P[u.p].dir>0);
 const u=G.U.find(u=>(u.p!==G.me||u.aiControlled)&&alive(u)&&u.order==="adv"&&!u.cover&&!u.K.armor&&performance.now()-(u.flankT||0)>20000&&!foes(u,u.lane)&&[u.lane-1,u.lane+1].some(l=>l>=0&&l<3&&foes(u,l)));
 if(!u)return;const l=[u.lane-1,u.lane+1].find(l=>l>=0&&l<3&&foes(u,l));u.flankT=performance.now();
 order(u,{x:u.x+G.P[u.p].dir*14,y:LANES[l]});u.aiFlank=true},2000);
const baseMove2=moveSquad;moveSquad=function(u,dt){baseMove2(u,dt);if(u.aiFlank&&u.order==="hold"){u.aiFlank=false;u.order="adv"}};
window.IRON_LINE_MOVE={order};
})();
