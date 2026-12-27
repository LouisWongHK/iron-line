/* IRON LINE v0.18.3 — battlefield rendering and HUD. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- render ---------- */
function arc(s,k){return s.z0*(1-k)+1.2*k+(s.k==="fpv"?Math.sin(k*3.14)*9:s.k==="gl"?Math.sin(k*3.14)*4:s.k==="missile"?Math.sin(k*3.14)*5:0)}
const spx=k=>Math.min(2.5,Math.max(.25,Math.ceil(k*DPR*4)/4));
function drawSoldier(fac,weapon,pose,flash,x,y,dir,alpha,kit=0,role=""){const k=U/21;if(window.IRON_LINE_SPRITES&&window.IRON_LINE_SPRITES.drawInfantry({ctx:cx,x,y,faction:fac,weapon,role,pose,flash,scale:k,dir,alpha,time:G.t,kit}))return;const px=spx(k),img=soldierSprite(fac,weapon,pose,flash,px,kit,role);
 cx.save();cx.imageSmoothingEnabled=false;cx.translate(x,y);cx.scale(dir,1);if(alpha<1)cx.globalAlpha=alpha;cx.drawImage(img,-60*k,-112*k,150*k,124*k);cx.restore()}
function drawProne(fac,mode,weapon,flash,x,y,dir,alpha=1){const k=U/21;if(window.IRON_LINE_SPRITES&&window.IRON_LINE_SPRITES.drawProne({ctx:cx,x,y,faction:fac,weapon,state:mode,flash,scale:k,dir,alpha,time:G.t}))return;const img=proneSprite(fac,mode,weapon,flash,spx(k));cx.save();cx.translate(x,y);cx.scale(dir,1);cx.globalAlpha=alpha;cx.drawImage(img,-70*k,-58*k,150*k,70*k);cx.restore()}
function drawVehicle(type,x,y,dir,frame,flash,wreck,damage=0,kitTier=0,faction="us"){const m=PPM*S;if(window.IRON_LINE_SPRITES&&window.IRON_LINE_SPRITES.drawVehicle({ctx:cx,x,y,type,faction,scale:m,dir,frame,flash,wreck,damage,moving:frame>0,time:G.t}))return;const ppm=Math.max(6,Math.min(110,Math.ceil(m*DPR/4)*4)),img=vehicleSprite(VEH,type,frame,flash,ppm,wreck,damage,kitTier);
 cx.save();cx.imageSmoothingEnabled=false;cx.translate(x,y);cx.scale(dir,1);cx.drawImage(img,-7*m,-4.8*m,16*m,5*m);cx.restore()}
function drawHelicopter(x,y,dir=1,frame=0,crashed=false,faction="us"){
 const scale=Math.max(.35,U/8);if(window.IRON_LINE_SPRITES&&window.IRON_LINE_SPRITES.drawHelicopter({ctx:cx,x,y,type:"helicopter",faction,scale,dir,frame,crashed,moving:frame>0,time:G.t}))return;
 const img=helicopterSprite(frame,crashed,Math.max(1,Math.ceil(scale*2))/2);
 cx.save();cx.imageSmoothingEnabled=false;cx.translate(x,y);cx.scale(dir*scale,scale);cx.drawImage(img,-90,-53,180,100);cx.restore();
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
 const role=roles[u.k]||{label:String(u.k||"UNIT").toUpperCase(),color:"#aeb4a0",mark:"dot"};
 const count=u.K&&u.K.armor?"":String(u.m.length);
 const text=role.label+(count?" "+count:"");
 cx.save();
 cx.font="800 "+clamp(U*1.02,8,10)+"px sans-serif";
 const height=14,markW=13,textW=cx.measureText(text).width,width=textW+markW+10;
 const bx=x-width/2,by=y-15;
 cx.fillStyle="#10130fee";cx.fillRect(bx,by,width,height);
 cx.fillStyle=role.color;cx.fillRect(bx,by,3,height);
 // Compact role insignia: distinct shapes remain legible at phone scale.
 const mx=bx+8,my=by+height/2;
 cx.strokeStyle=role.color;cx.fillStyle=role.color;cx.lineWidth=1.25;
 if(role.mark==="chevron"){
  cx.beginPath();cx.moveTo(mx-3,my-3);cx.lineTo(mx,my);cx.lineTo(mx+3,my-3);cx.stroke();
  cx.beginPath();cx.moveTo(mx-3,my+1);cx.lineTo(mx,my+4);cx.lineTo(mx+3,my+1);cx.stroke();
 }else if(role.mark==="bars"){
  for(let i=0;i<3;i++)cx.fillRect(mx-4+i*3,my-4,1.7,8);
 }else if(role.mark==="cross"){
  cx.fillRect(mx-1,my-4,2,8);cx.fillRect(mx-4,my-1,8,2);
 }else if(role.mark==="diamond"){
  cx.beginPath();cx.moveTo(mx,my-5);cx.lineTo(mx+4,my);cx.lineTo(mx,my+5);cx.lineTo(mx-4,my);cx.closePath();cx.stroke();
 }else if(role.mark==="rotor"){
  cx.beginPath();cx.arc(mx,my,1.5,0,TAU);cx.fill();
  for(const a of[0,Math.PI/2,Math.PI,Math.PI*1.5]){
   cx.beginPath();cx.moveTo(mx+Math.cos(a)*2,my+Math.sin(a)*2);cx.lineTo(mx+Math.cos(a)*5,my+Math.sin(a)*5);cx.stroke();
  }
 }else if(role.mark==="scope"){
  cx.beginPath();cx.arc(mx,my,4,0,TAU);cx.stroke();
  cx.beginPath();cx.moveTo(mx-5,my);cx.lineTo(mx+5,my);cx.moveTo(mx,my-5);cx.lineTo(mx,my+5);cx.stroke();
 }else if(role.mark==="tracks"){
  cx.strokeRect(mx-4,my-4,8,8);cx.fillRect(mx-2,my-3,4,6);
 }else{
  cx.beginPath();cx.arc(mx,my,3,0,TAU);cx.fill();
 }
 cx.fillStyle="#f1eee2";cx.textAlign="left";cx.textBaseline="middle";
 cx.fillText(text,bx+markW+5,my);
 if(u.id===G.sel){
  cx.strokeStyle="#ffe36b";cx.lineWidth=1.25;cx.strokeRect(bx+.5,by+.5,width-1,height-1);
  cx.fillStyle="#ffe36b";cx.fillRect(bx+width-3,by+2,2,2);
 }
 cx.restore();
}
function prop(c){const x=sx(c.x),ly=LANES[c.lane];if(x<-60||x>W+60)return[];const out=[];
 if(c.type==="bags")for(let row=0;row<9;row++){const y=ly-4.4+row*1.15;out.push({y:y+.8,f:()=>{const X=x+Math.sin(row*.7)*S*.45,Y=sy(y+.8);shadow(X,Y,S*1.1);cx.lineWidth=1;cx.strokeStyle="#2c2414";for(const [dx,dz,col] of[[-.1,.4,"#8a7a52"],[.25,.4,"#9b8a5f"],[.05,1.05,"#a8976a"]]){cx.fillStyle=col;cx.beginPath();cx.ellipse(X+dx*S,Y-dz*S,S*.8,S*.46,dx*.4,0,TAU);cx.fill();cx.stroke();cx.strokeStyle="#d6c69a88";cx.lineWidth=.7;cx.beginPath();cx.moveTo(X+dx*S-S*.45,Y-dz*S);cx.lineTo(X+dx*S+S*.42,Y-dz*S-S*.08);cx.stroke()}}})}
 else if(c.type==="wall"){const r=rnd(c.id*91+7);for(let row=0;row<6;row++){const y=ly-4+row*1.65,h=.9+r()*2.2,col=r()<.5?"#8f8571":"#7a7260";out.push({y:y+.8,f:()=>{const Y=sy(y+.8);shadow(x,Y,S*1.2);cx.lineWidth=1.2;cx.strokeStyle="#2a2620";cx.fillStyle=col;cx.beginPath();cx.moveTo(x-S*.6,Y);cx.lineTo(x-S*.6,Y-h*S);cx.lineTo(x-S*.1,Y-h*S*.8);cx.lineTo(x+S*.6,Y-h*S*1.08);cx.lineTo(x+S*.7,Y);cx.closePath();cx.fill();cx.stroke();cx.beginPath();for(let k=.45;k<h;k+=.45){cx.moveTo(x-S*.6,Y-k*S);cx.lineTo(x+S*.65,Y-k*S)}cx.globalAlpha=.4;cx.stroke();cx.globalAlpha=1}})}}
 else if(c.type==="bunker"){out.push({y:ly+.8,f:()=>{const Y=sy(ly+.8);shadow(x,Y,S*2.2);cx.fillStyle="#5d5c51";cx.strokeStyle="#262820";cx.lineWidth=1.6;poly(cx,[x-S*1.8,Y,x-S*1.5,Y-S*1.7,x-S*.9,Y-S*2.3,x+S*.9,Y-S*2.3,x+S*1.5,Y-S*1.7,x+S*1.8,Y],"#66665a");cx.fillStyle="#171b1b";cx.fillRect(x-S*.58,Y-S*1.2,S*1.16,S*.55);cx.strokeStyle="#aaa994";cx.strokeRect(x-S*.58,Y-S*1.2,S*1.16,S*.55);cx.fillStyle="#393b35";cx.fillRect(x-S*1.4,Y-S*.35,S*2.8,S*.35)}})}
 else if(c.type==="building"){out.push({y:ly+1,f:()=>{const Y=sy(ly+1);shadow(x,Y,S*2);cx.fillStyle="#827c6d";cx.strokeStyle="#302d26";cx.lineWidth=1.4;cx.fillRect(x-S*1.4,Y-S*3,S*2.8,S*3);cx.strokeRect(x-S*1.4,Y-S*3,S*2.8,S*3);cx.fillStyle="#282923";for(let q=-1;q<=1;q++)cx.fillRect(x+q*S*.72-S*.23,Y-S*2.25,S*.46,S*.72);cx.fillRect(x-S*.3,Y-S*.9,S*.6,S*.9);cx.fillStyle="#b2a78d";cx.fillRect(x-S*1.5,Y-S*3.1,S*3,S*.18)}})}
 else if(c.type==="crater"){out.push({y:ly+.7,f:()=>{const Y=sy(ly+.7);cx.save();cx.translate(x,Y);cx.scale(1,.42);const gr=cx.createRadialGradient(0,0,S*.15,0,0,S*2.8);gr.addColorStop(0,"#100e0bdc");gr.addColorStop(.58,"#292319d9");gr.addColorStop(1,"#76644700");cx.fillStyle=gr;cx.beginPath();cx.arc(0,0,S*2.8,0,TAU);cx.fill();cx.strokeStyle="#a18a5b88";cx.lineWidth=1.4;cx.beginPath();cx.arc(0,0,S*1.9,0,TAU);cx.stroke();cx.restore()}})}
 else if(c.type==="ruin"){out.push({y:ly+1.2,f:()=>{const Y=sy(ly+1.2);shadow(x,Y,S*1.9);cx.lineWidth=1.2;cx.strokeStyle="#28251e";cx.fillStyle="#817866";cx.beginPath();cx.moveTo(x-S*1.5,Y);cx.lineTo(x-S*1.35,Y-S*2.2);cx.lineTo(x-S*.55,Y-S*1.4);cx.lineTo(x-S*.15,Y-S*2.8);cx.lineTo(x+S*.35,Y-S*1.2);cx.lineTo(x+S*1.25,Y-S*1.9);cx.lineTo(x+S*1.4,Y);cx.closePath();cx.fill();cx.stroke();cx.fillStyle="#25221c";cx.fillRect(x-S*.55,Y-S*.8,S*.45,S*.8);cx.fillRect(x+S*.35,Y-S*.65,S*.35,S*.65);cx.fillStyle="#a99a7a";for(let k=0;k<5;k++){const rx=x-S*1.05+k*S*.52,ry=Y-S*(.18+(k%2)*.12);cx.fillRect(rx,ry,S*.18,S*.13)}cx.strokeStyle="#40392e";cx.lineWidth=1;cx.beginPath();cx.moveTo(x-S*1.1,Y-S*.18);cx.lineTo(x-S*.72,Y-S*.48);cx.lineTo(x-S*.35,Y-S*.12);cx.lineTo(x+.05*S,Y-S*.4);cx.stroke()}})}
 else if(c.type==="logs")for(let row=0;row<4;row++){const y=ly-3.6+row*2.4;out.push({y:y+1.4,f:()=>{const Y=sy(y+.6);shadow(x,Y+S*.7,S*1.3);cx.lineCap="round";for(const [dz,dx] of[[0,.3],[0,-.5],[.75,-.1]]){limb(cx,[x+dx*S-S*.2,Y-dz*S-S*.6,x+dx*S+S*.2,Y-dz*S+S*.8],S*.7,"#5d4428");disc(cx,x+dx*S+S*.2,Y-dz*S+S*.8,S*.3,"#a5814f")}}})}
 else if(c.type==="teeth")for(let row=0;row<4;row++){const y=ly-3.4+row*2.3;out.push({y:y+.8,f:()=>{const Y=sy(y+.8);shadow(x,Y,S*1.3);cx.lineWidth=1.2;cx.strokeStyle="#2a2a24";poly(cx,[x-S,Y,x-S*.5,Y-S*1.7,x+S*.2,Y-S*1.8,x+S*.2,Y],"#a3a191");poly(cx,[x+S*.2,Y,x+S*.2,Y-S*1.8,x+S*.8,Y-S*1.4,x+S*1.1,Y],"#77766a")}})}
 return out}
function wire(w){const x=sx(w.x),out=[];if(x<-40||x>W+40)return out;for(let i=0;i<3;i++){const y=LANES[w.lane]-3+i*3.4;out.push({y,f:()=>{const Y=sy(y);limb(cx,[x-S*.2,Y,x,Y-S*1.8],Math.max(1.5,S*.2),"#4a3826");cx.strokeStyle="#22201b";cx.lineWidth=1;for(let k=0;k<7;k++){cx.beginPath();cx.ellipse(x+Math.sin(k*2)*2,Y-S*.7+(k-3)*S*.45,S*.7,S*.55,.4,0,TAU);cx.stroke()}}})}return out}
const renderQueue=[];
const sortByDepth=(a,b)=>a.y-b.y;
function render(){cx.setTransform(DPR,0,0,DPR,0,0);const sh=cam.shake,ox=(R()-.5)*sh,oy=(R()-.5)*sh*.6;cx.fillStyle="#22201a";cx.fillRect(0,0,W,H);cx.translate(ox,oy);
 if(!bg||!bg.height)paint();if(!bg||!bg.height)return;cx.imageSmoothingEnabled=false;const bx=(cam.x-W/2/S-X0)*S;cx.drawImage(bg,bx*BGS,0,W*BGS,bg.height,0,TOP-SKY-cam.y*S,W,bg.height/BGS);
 for(const p of[0,1]){const x=sx(p?LEN:0);cx.strokeStyle=G.P[p].D.tag+"88";cx.setLineDash([6,8]);cx.lineWidth=2;cx.beginPath();cx.moveTo(x,sy(2));cx.lineTo(x,sy(DEPTH));cx.stroke();cx.setLineDash([])}
 const L=renderQueue;L.length=0;for(const c of G.covers)L.push(...prop(c));for(const w of G.wire)L.push(...wire(w));
 for(const n of G.mines){if(n.p!==G.me&&G.mode!=="pvp")continue;const x=sx(n.x),y=sy(n.y);cx.fillStyle="#2b2e1c";cx.beginPath();cx.ellipse(x,y,U*.6,U*.28,0,0,TAU);cx.fill();cx.strokeStyle="#e3b94f99";cx.lineWidth=1;cx.stroke()}
 for(const c of G.cas){const x=sx(c.x);if(x<-60||x>W+60)continue;L.push({y:c.y,f:()=>{const y=sy(c.y);drawProne(c.fac,c.moving&&Math.floor(G.t*2.2+c.seed)%2?"crawl2":"down","",false,x,y+(c.moving?0:Math.sin(G.t*2+c.seed)*.6),c.dir)}})}
 for(const h of (Array.isArray(G.helis)?G.helis:[])){if(!h.down&&!h.done){const hx=sx(h.px),hy=sy(LANES[h.lane]-8);if(hx>-130&&hx<W+130)L.push({y:LANES[h.lane]-8,f:()=>drawHelicopter(hx,hy,-1,Math.floor(G.t*8)%8,false,G.P[h.p]?.key||"us")})}}
 for(const f of G.fx){if(f.type==="body")L.push({y:f.y-.3,f:()=>drawProne(f.fac,"dead","",false,sx(f.x),sy(f.y),f.dir,Math.min(1,f.t/8))});
  else if(f.type==="heliwreck")L.push({y:f.y,f:()=>{shadow(sx(f.x),sy(f.y),U*5);drawHelicopter(sx(f.x),sy(f.y),f.dir,0,true,G.P[f.p]?.key||"us")}});
  else if(f.type==="wreck")L.push({y:f.y,f:()=>{shadow(sx(f.x),sy(f.y),VEH[f.veh].hull*.55*PPM*S);drawVehicle(f.veh,sx(f.x),sy(f.y),f.dir,0,false,true,0,0,G.P[f.p]?.key||"us")}})}
 for(const u of G.U){if(G.fowEnabled&&u.p!==G.me&&!isUnitSpotted(G.me,u))continue;const P=G.P[u.p],trenchy=u.cover&&u.cover.type==="trench";
  for(const m of u.m){const x=sx(m.x);if(x<-S*24||x>W+S*24)continue;
   L.push({y:m.y,f:()=>{const y=sy(m.y),dir=m.face||P.dir;
    if(m.veh){const integrity=clamp(m.hp/(m.max||1),0,1),damage=integrity<=.34?2:integrity<=.68?1:0;shadow(x,y,VEH[m.veh].hull*.55*PPM*S);drawVehicle(m.veh,x-(m.flash>.08?dir*2:0),y+(m.moving?Math.sin(m.walk*3)*.7:0),dir,m.moving?Math.floor(m.walk*2)%3:0,m.flash>0,false,damage,Math.max(m.kitTier||0,m.visualKit||0),P.key);return}
    if(!trenchy&&!m.res&&((m.pin||0)>55||m.stance==="prone")){shadow(x,y,U*1.6);drawProne(P.key,"fire",m.s,m.flash>.07,x,y,dir);drawVeterancy(m,x,y-U*1.8);if(m.hit>0)disc(cx,x,y-U,U*.35,"#b8321ecc");return}
    if(m.res&&m.res.stage==="treat"){shadow(x,y,U*.8);drawSoldier(P.key,m.s,"k",false,x,y,dir,1,Math.max(m.kitTier||0,m.visualKit||0),m.squadKind);drawVeterancy(m,x,y-U*1.8);return}
    const inT=trenchy&&!m.moving&&!m.res,pose=m.moving?"w"+(Math.floor(m.walk)%6):m.stance==="crouch"?"k":(u.cover&&!inT)||u.dig||u.lay||(m.pin||0)>55?"k":"s",fl=m.flash>.07&&m.s!=="remote";
    if(inT){cx.save();cx.beginPath();cx.rect(x-U*7,y-U*9,U*14,U*9-U*.9);cx.clip();drawSoldier(P.key,m.s,pose,fl,x,y+U*.75,dir,1,Math.max(m.kitTier||0,m.visualKit||0),m.squadKind);cx.restore();drawVeterancy(m,x,y-U*1.4);cx.fillStyle="#2a2013";cx.fillRect(x-U*.9,y-U*.9,U*1.9,U*.22)}
    else{shadow(x,y,U*.8);drawSoldier(P.key,m.s,pose,fl,x-(m.flash>.1?dir:0),y,dir,1,Math.max(m.kitTier||0,m.visualKit||0),m.squadKind);drawVeterancy(m,x,y-U*1.8)}
    if(m.hit>0)disc(cx,x,y-U*2,U*.35,"#b8321ecc")}})}}
 L.sort(sortByDepth);for(const o of L)o.f();
 window.IRON_LINE_DYNAMIC_EFFECTS.draw({cx,G,sx,sy,U,W,H,TAU,LANES,arc,limb,puff});
 // squad markers
 G.hot=[];for(const u of G.U){if(G.fowEnabled&&u.p!==G.me&&!isUnitSpotted(G.me,u))continue;const P=G.P[u.p],xs=u.m.map(m=>m.x),mid=xs.reduce((a,b)=>a+b)/xs.length,x=sx(mid),y=sy(Math.min(...u.m.map(m=>m.y)))-(u.K.armor?VEH[u.m[0].veh].top*PPM*S+8:U*5.2);if(x<-30||x>W+30)continue;
  const hp=u.m.reduce((a,m)=>a+m.hp,0)/Math.max(1,u.m.reduce((a,m)=>a+(m.max||42),0));
  cx.fillStyle="#100e08cc";cx.fillRect(x-17,y,34,5);cx.fillStyle=u.aiControlled&&u.aiCommander==="Guardian"?"#58aaff":P.D.tag;cx.fillRect(x-16,y+1,32*clamp(hp,0,1),3);
  drawRoleBadge(u,x,y);
  const pin=u.K.armor?0:squadPin(u);if(pin>8){cx.fillStyle="#100e08cc";cx.fillRect(x-17,y+6,34,4);cx.fillStyle=pin>55?"#ff9a2a":"#e8d27a";cx.fillRect(x-16,y+7,32*pin/100,2);if(pin>18){const state=u.moraleState||"suppressed",label=state==="routed"?"ROUTED":state==="panic"?"PANIC":state==="shaken"?"SHAKEN":state==="suppressed"?"SUPPRESSED":"CALM";cx.fillStyle=state==="routed"?"#ff5a48":state==="panic"?"#ff874c":state==="shaken"?"#ffc06a":"#e8d27a";cx.font="bold 9px sans-serif";cx.textAlign="center";cx.textBaseline="bottom";cx.fillText(label,x,y-1)}}
  const job=u.dig||u.lay;if(job){cx.fillStyle="#100e08cc";cx.fillRect(x-20,y+11,40,6);cx.fillStyle="#9fd46a";cx.fillRect(x-19,y+12,38*clamp(job.t/job.need,0,1),4)}
  if(u.id===G.sel){
   // Selected element: pulsing ground halo, individual contact rings and command brackets.
   const pulse=.5+.5*Math.sin(G.t*4.2),ys=u.m.map(m=>m.y),minY=Math.min(...ys),maxY=Math.max(...ys);
   const left=Math.min(...u.m.map(m=>sx(m.x)))-U*1.35,right=Math.max(...u.m.map(m=>sx(m.x)))+U*1.35;
   const top=sy(minY)-U*1.25,bottom=sy(maxY)+U*.35,corner=Math.max(5,U*.48);
   cx.save();cx.strokeStyle=`rgba(255,220,112,${.52+.35*pulse})`;cx.lineWidth=1.5;cx.setLineDash([5,4]);
   // Horizontal squad oval and individual contact rings communicate the selected element footprint; these are visual cues, not weapon ranges.
   cx.beginPath();cx.ellipse((left+right)/2,(top+bottom)/2,Math.max(U*1.2,(right-left)/2),Math.max(U*.45,(bottom-top)/2),0,0,TAU);cx.stroke();cx.setLineDash([]);
   cx.strokeStyle="#ffe36b";cx.lineWidth=2;
   for(const [x,y,dx,dy] of [[left,top,1,1],[right,top,-1,1],[left,bottom,1,-1],[right,bottom,-1,-1]]){
    cx.beginPath();cx.moveTo(x+corner*dx,y);cx.lineTo(x,y);cx.lineTo(x,y+corner*dy);cx.stroke();
   }
   for(const m of u.m){cx.beginPath();cx.ellipse(sx(m.x),sy(m.y),m.veh?VEH[m.veh].hull*.6*PPM*S:U*.9,m.veh?U*1.6:U*.3,0,0,TAU);cx.stroke()}
   // Small command-direction chevron above the element, distinct from cover/advance markers.
   const ax=(left+right)/2,ay=top-U*.65,face=P.dir;
   cx.fillStyle=`rgba(255,226,130,${.72+.25*pulse})`;cx.beginPath();cx.moveTo(ax+face*U*.65,ay);cx.lineTo(ax-face*U*.25,ay-U*.34);cx.lineTo(ax-face*U*.25,ay+U*.34);cx.closePath();cx.fill();
   cx.restore();
  }
  if(u.cover&&(u.p===G.me||G.mode==="pvp")){const by=y-(pin>55?22:13);cx.fillStyle="#e3b94f";cx.strokeStyle="#221a04";cx.lineWidth=1.5;cx.beginPath();cx.arc(x,by,11,0,TAU);cx.fill();cx.stroke();cx.fillStyle="#221a04";cx.font="bold 13px sans-serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(P.dir>0?"»":"«",x,by);G.hot.push({x,y:by,u})}}
 for(const c of G.cas){const x=sx(c.x),y=sy(c.y);if(x<-40||x>W+40)continue;
  cx.fillStyle="#fff";cx.fillRect(x-5,y-U*2.4-5,10,10);cx.fillStyle="#c8231a";cx.fillRect(x-1.5,y-U*2.4-4,3,8);cx.fillRect(x-4,y-U*2.4-1.5,8,3);
  cx.fillStyle="#100e08cc";cx.fillRect(x-9,y-U*2.4+6,18,3);cx.fillStyle="#e5483a";cx.fillRect(x-9,y-U*2.4+6,18*clamp(c.bleed/100,0,1),3);
  if(c.sayT>0)bubble(x,y-U*2.4-9,c.say)}
 for(const u of G.U)for(const m of u.m)if(m.sayT>0){const x=sx(m.x);if(x>-40&&x<W+40)bubble(x,sy(m.y)-U*5,m.say,"#123417")}
 for(const b of G.bombs){cx.strokeStyle="#ff4a32cc";cx.lineWidth=1.5;cx.beginPath();cx.ellipse(sx(b.x),sy(b.y),b.r*S,b.r*S*.45,0,0,TAU);cx.stroke()}
 campOverlay();cx.setTransform(DPR,0,0,DPR,0,0);drawWeatherOverlay();drawDeploymentGuides();
 // haze, vignette and grain
 let g=cx.createLinearGradient(0,TOP-20,0,TOP+S*9);g.addColorStop(0,"#d5cfb866");g.addColorStop(1,"#d5cfb800");cx.fillStyle=g;cx.fillRect(0,TOP-20,W,S*9+20);
 g=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,"#0000");g.addColorStop(1,"#0a0804aa");cx.fillStyle=g;cx.fillRect(0,0,W,H);
 const pat=cx.createPattern(grain,"repeat");cx.save();const gx=(G.t*640)%128;cx.translate(-gx,-gx);cx.fillStyle=pat;cx.fillRect(0,0,W+128,H+128);cx.restore()}
const mini=$("mini"),mx=mini.getContext("2d");
function updateBattleIntel(){
 const friendly=G.U.filter(u=>u.p===G.me),enemy=G.U.filter(u=>u.p!==G.me&&!(G.camp&&G.M.night&&!u.seen));
 const strength=friendly.reduce((n,u)=>n+u.m.filter(m=>m.hp>0).length,0);
 const wia=G.cas.filter(c=>c.p===G.me).length;
 const pinned=friendly.reduce((n,u)=>n+u.m.filter(m=>(m.pin||0)>=30).length,0);
 const set=(id,value)=>{const e=$(id);if(e)e.textContent=value};
 set("intelFriendly",friendly.length+" SQD · "+strength+" PERS");
 set("intelContacts",enemy.length+" ENEMY");
 set("intelWia",String(wia));
 set("intelPinned",String(pinned));
 const u=G.U.find(x=>x.id===G.sel&&x.p===G.me);
 const order=u?(u.teamAI?.mode==="rescue"?"CASUALTY RESCUE":u.order==="adv"?"ADVANCING":u.order==="retreat"?"RETREATING":u.charge?"CHARGING":u.dig?"DIGGING":u.lay?"MINELAYING":u.cover?"IN COVER":"HOLDING"):"NO SQUAD SELECTED";
 set("intelPosture",u?(unitDisplayName(G.P[u.p].D,u.k)+" · "+order+" · LANE "+(u.lane+1)):order);
}
function hud(){const P=G.P[G.me];$("m1").style.width=clamp(G.P[0].morale,0,100)+"%";$("m2").style.width=clamp(G.P[1].morale,0,100)+"%";
 $("sup").textContent=P.sup|0;const incomeRate=G.camp?G.M.inc:(G.custom?(G.supplyIncomeRate||5):15)*(P.up.supply?1.25:1);$("inc").textContent="+"+(Number.isFinite(incomeRate)?Number(incomeRate.toFixed(1)):0)+"/s";$("upBtn").textContent="★ "+P.pts+" "+uiText("Upgrade","升級");$("upBtn").classList.toggle("on",P.pts>0);$("upBtn").style.display=G.camp?"none":"";
 $("stat").textContent=G.conquestBattle?"CONQUEST · SECTOR ASSAULT":G.mode==="pvp"?"P1 "+(G.P[0].sup|0)+" · P2 "+(G.P[1].sup|0):G.mode==="defend"?"ENDLESS · WAVE "+G.wave+" · NEXT "+Math.ceil(G.waveT)+"s":"FREE BATTLE";
 if(G.camp){const i=G.M.id;$("stat").textContent=G.deploy?uiText("DEPLOYMENT","佈防中"):i===0?uiText("WAVE ","第 ")+G.wave+"/4":i===1?uiText("OBJECTIVES ","據點 ")+G.flags.filter(f=>f.p>=1).length+"/3 · "+uiText("RELIEF COLUMN ","增援縱隊 ")+(G.limit/60|0)+":"+String((G.limit%60)|0).padStart(2,"0"):uiText("ENEMY UNITS ","殘敵 ")+G.U.filter(u=>u.p===1).length;const k=G.wave+"|"+G.helis.length+"|"+G.deploy;if(k!==G.ck){G.ck=k;cbar()}}
 if(G.cas.length){const n=G.cas.filter(c=>c.p===G.me).length;if(n&&G.mode!=="pvp")$("stat").textContent+=" · ✚ "+n+" down"}
 updateBattleIntel();
 decks.forEach((d,p)=>{if(!d)return;for(const c of d){const cd=G.P[p].cd[c.k]||0,max=(c.k==="facility"||c.k==="depot")?1:(c.k[0]==="f"?(c.k==="fire1"?45:26):(KINDS[c.k]?.cd||1));if(G.camp&&c.k==="ifv"&&!G.bmd)c.el.style.display="none";const shade=c.el.querySelector("u");shade.style.height=cd>0?cd/max*100+"%":"0";shade.dataset.s=cd>0?String(Math.ceil(cd)):"";c.el.style.filter=G.P[p].sup<c.cost?"grayscale(1) brightness(.65)":"";c.el.classList.toggle("on",G.armed[p]===c.k)}});
 const w=mini.clientWidth,h=mini.clientHeight;if(!w)return;if(mini.width!==w){mini.width=w;mini.height=h}mx.clearRect(0,0,w,h);const mapx=x=>x/LEN*w;
 mx.fillStyle="#7a6a44";for(const c of G.covers)mx.fillRect(mapx(c.x)-1,c.lane*h/3+1,2,h/3-2);
 for(const u of G.U){if(G.camp&&G.M.night&&u.p===1&&!u.seen)continue;mx.fillStyle=G.P[u.p].D.tag;const s=u.K.armor?7:4;mx.fillRect(mapx(u.x)-s/2,u.lane*h/3+h/6-s/2,s,s)}
 mx.fillStyle="#fff";for(const c of G.cas)mx.fillRect(mapx(c.x)-1,c.y/DEPTH*h-1,2,2);
 mx.strokeStyle="#fff9";mx.strokeRect(mapx(cam.x-spanW()/2),1,mapx(spanW()),h-2)}

function deploymentFailureReason(k,wx,wy,p){
 if(!G||!G.P[p])return uiText("NO ACTIVE BATTLE","目前沒有進行中的戰鬥");
 const P=G.P[p],cost=k?.[0]==="f"?fireSupportCost(P,+k[4]):unitSupplyCost(P,k);
 if(G.conquestBattle&&p===0&&(G.conquestSquadsUsed||0)>=(G.conquestSquadLimit||8))return uiText("RESERVE LIMIT REACHED · REBUILD AT HQ","預備隊已滿 · 請返回總部重建");
 if((P.sup||0)<cost)return uiText("INSUFFICIENT SUPPLIES · NEED "+cost,"補給不足 · 需要 "+cost);
 if(!(G.camp&&G.deploy)&&!(G.custom&&G.deploy)&&(P.cd?.[k]||0)>0)return uiText("UNIT REFORMING · "+Math.ceil(P.cd[k])+"s","部隊整補中 · "+Math.ceil(P.cd[k])+" 秒");
 if(G.camp&&G.deploy&&k[0]!=="f"&&wx>G.M.deploy+1)return uiText("OUTSIDE THE DEPLOYMENT AREA","超出部署區域");
 if(G.custom&&G.deploy&&k[0]!=="f"){const budget=G.deploymentBudget?.[p]??260,spent=G.deploymentSpent?.[p]||0;if(spent+cost>budget)return uiText("DEPLOYMENT POINTS EXHAUSTED · "+Math.max(0,budget-spent)+" REMAIN","部署點數不足 · 剩餘 "+Math.max(0,budget-spent));if(p===0&&wx>74)return uiText("OUTSIDE BLUE DEPLOYMENT ZONE","超出藍隊部署區");if(p===1&&wx<LEN-74)return uiText("OUTSIDE RED DEPLOYMENT ZONE","超出紅隊部署區");}
 return "";
}
function drawDeploymentGuides(){
 if(!G||G.over||(G.pause&&!G.deploy))return;
 const p=G.mode==="pvp"?(G.armed[0]&&G.armed[1]?(deployPointer.x<W/2?0:1):G.armed[1]?1:0):G.me,k=G.armed?.[p];
 if(!k||k==="facility"||k==="depot"||k[0]==="f")return;
 const left=G.camp&&G.deploy?sx(6):G.custom&&G.deploy?(p===0?sx(6):sx(LEN-74)):sx(0),right=G.camp&&G.deploy?sx(G.M.deploy):G.custom&&G.deploy?(p===0?sx(74):sx(LEN-6)):sx(LEN);
 cx.save();cx.lineWidth=1.5;
 for(let lane=0;lane<3;lane++){
  const y=sy(LANES[lane]),h=Math.max(13,S*8);
  cx.fillStyle="rgba(130,190,105,.10)";cx.fillRect(Math.max(0,left),y-h/2,Math.max(0,Math.min(W,right)-Math.max(0,left)),h);
  cx.strokeStyle="rgba(174,220,135,.72)";cx.setLineDash([7,5]);cx.strokeRect(Math.max(0,left),y-h/2,Math.max(0,Math.min(W,right)-Math.max(0,left)),h);cx.setLineDash([]);
  cx.fillStyle="#d9e9b8";cx.font="bold 10px system-ui";cx.textAlign="left";cx.textBaseline="bottom";cx.fillText(uiText("LANE ","戰線 ")+(lane+1),Math.max(8,left+7),y-h/2-3);
 }
 for(const c of G.covers||[]){
  const occupied=G.U.filter(u=>u.p===p&&u.cover===c).length,valid=occupied<2,x=sx(c.x),y=sy(LANES[c.lane]);
  if(x<-12||x>W+12)continue;
  cx.beginPath();cx.arc(x,y,Math.max(5,S*1.15),0,TAU);cx.fillStyle=valid?"rgba(176,224,130,.9)":"rgba(220,153,83,.75)";cx.fill();cx.strokeStyle="#171b12";cx.stroke();
  cx.fillStyle="#1b2117";cx.font="bold 9px system-ui";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(valid?String(2-occupied):"×",x,y);
 }
 const px=deployPointer.x,py=deployPointer.y;
 cx.strokeStyle="#f6e7a2";cx.lineWidth=2;cx.beginPath();cx.arc(px,py,13+Math.sin((G.t||0)*7)*2,0,TAU);cx.stroke();
 cx.beginPath();cx.moveTo(px-20,py);cx.lineTo(px-7,py);cx.moveTo(px+7,py);cx.lineTo(px+20,py);cx.moveTo(px,py-20);cx.lineTo(px,py-7);cx.moveTo(px,py+7);cx.lineTo(px,py+20);cx.stroke();
 cx.fillStyle="#f6e7a2";cx.font="900 10px system-ui";cx.textAlign="center";cx.textBaseline="top";cx.fillText(uiText("DROP "+unitDisplayName(G.P[p].D,k).toUpperCase(),"部署 "+unitDisplayName(G.P[p].D,k)),px,py+18);
 cx.restore();
}

/* ---------- input ---------- */
