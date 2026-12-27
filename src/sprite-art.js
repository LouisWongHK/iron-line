/* IRON LINE v0.24.0 — pure-code Pixelcore-style sprite runtime.
 * 64px chibi tactical infantry, faction palettes, vehicle silhouettes and animation.
 * Built from integer pixel clusters: depth order, material ramps, restrained light,
 * whole-pixel motion and per-state frames. No generated images or external assets.
 */
(()=>{"use strict";
 const INF_W=64,INF_H=64,VEH_W=128,VEH_H=40,AIR_W=180,AIR_H=100;
 const cache=new Map(),stats={infantry:0,vehicles:0,aircraft:0,frames:0};
 const PALETTES={
  us:{cloth:"#777653",cloth2:"#9a966b",cloth3:"#c0b889",vest:"#5b5942",vest2:"#817d5b",helmet:"#65684c",helmet2:"#96966c",gear:"#4b4c3a",skin:"#c98d69",skin2:"#efbd95",mark:"#b9a36c"},
  cn:{cloth:"#68745b",cloth2:"#879273",cloth3:"#b4b891",vest:"#4e5d49",vest2:"#758268",helmet:"#596b55",helmet2:"#89977b",gear:"#424c3e",skin:"#c98d69",skin2:"#efbd95",mark:"#b9b98a"},
  ru:{cloth:"#655e4a",cloth2:"#887d60",cloth3:"#b3a681",vest:"#504d3b",vest2:"#756e52",helmet:"#625d49",helmet2:"#93856b",gear:"#403e33",skin:"#c98d69",skin2:"#efbd95",mark:"#b5a16e"},
  ua:{cloth:"#65754e",cloth2:"#89936a",cloth3:"#b6b58a",vest:"#505b40",vest2:"#77825b",helmet:"#60714e",helmet2:"#8d9a70",gear:"#424b36",skin:"#c98d69",skin2:"#efbd95",mark:"#d1b84d"},
  tw:{cloth:"#5c704c",cloth2:"#819168",cloth3:"#b1b78a",vest:"#4d5b40",vest2:"#72805a",helmet:"#526747",helmet2:"#89976a",gear:"#3b4a35",skin:"#c98d69",skin2:"#efbd95",mark:"#b8a56b"},
  il:{cloth:"#80815d",cloth2:"#a2a27a",cloth3:"#c7c49a",vest:"#666b51",vest2:"#898d67",helmet:"#727b5d",helmet2:"#a2a57c",gear:"#525a43",skin:"#c98d69",skin2:"#efbd95",mark:"#c0b27d"},
  ir:{cloth:"#806849",cloth2:"#a18a62",cloth3:"#c7ad7d",vest:"#62513a",vest2:"#8b704c",helmet:"#796447",helmet2:"#a48a61",gear:"#514631",skin:"#c98d69",skin2:"#efbd95",mark:"#c3a66e"},
  ps:{cloth:"#62684b",cloth2:"#898667",cloth3:"#b5a987",vest:"#4f5740",vest2:"#73775a",helmet:"#555d43",helmet2:"#858568",gear:"#3e4735",skin:"#c98d69",skin2:"#efbd95",mark:"#d0c2a1"}
 };
 const INK="#1d211d",INK2="#30362d",METAL="#353d3b",METAL2="#707a73",METAL3="#aab2a4",FLASH="#f6d66e";
 const ROLE={assault:"assault",rifle:"rifle",recon:"recon",scout:"recon",sf:"specialist",specialist:"specialist",mg:"machine-gunner",machinegunner:"machine-gunner",machine_gunner:"machine-gunner",eng:"engineer",engineer:"engineer",rpg:"anti-tank",atgm:"anti-tank",at:"anti-tank","anti-tank":"anti-tank",sniper:"sniper",drone:"drone",babayaga:"heavy-drone",heavy_drone:"heavy-drone",heavydrone:"heavy-drone",medic:"medic",hkvol:"volunteer",volunteer:"volunteer",ifv:"crew",tank:"crew",crew:"crew"};
 const hash=s=>{let h=2166136261;for(let i=0;i<String(s).length;i++)h=Math.imul(h^String(s).charCodeAt(i),16777619);return h>>>0};
 const facKey=f=>PALETTES[String(f||"us").toLowerCase()]?String(f).toLowerCase():"us";
 const roleKey=(r,w)=>ROLE[String(r||"").toLowerCase()]||(/javelin|spike|kornet|at4|rpg|hj/i.test(w||"")?"anti-tank":/pkm|lmg|rpk|m2|m249/i.test(w||"")?"machine-gunner":"rifle");
 const makeCanvas=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
 function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))}
 function block(g,x,y,w,h,c,edge=INK){rect(g,x-1,y-1,w+2,h+2,edge);rect(g,x,y,w,h,c)}
 function line(g,x0,y0,x1,y1,c,t=1){let dx=Math.abs(x1-x0),sx=x0<x1?1:-1,dy=-Math.abs(y1-y0),sy=y0<y1?1:-1,err=dx+dy;for(;;){rect(g,x0-Math.floor(t/2),y0-Math.floor(t/2),t,t,c);if(x0===x1&&y0===y1)break;const e=2*err;if(e>=dy){err+=dy;x0+=sx}if(e<=dx){err+=dx;y0+=sy}}}
 function dot(g,x,y,c){rect(g,x,y,1,1,c)}
 function factionSkin(p,seed){const skins=["#b97856","#d49a73","#e0b18b","#986747"];return skins[seed%skins.length]}
 function drawCamouflage(g,p,seed){const colors=[p.cloth2,p.cloth3,p.gear];for(let i=0;i<9;i++){const x=24+(hash(seed+"c"+i)%18),y=28+(hash(seed+"y"+i)%14);rect(g,x,y,2+(i%2),1,colors[i%3])}}
 function drawHelmet(g,p,fac,seed){
  if(fac==="ps"){block(g,23,5,25,12,p.cloth2);rect(g,22,13,28,3,p.cloth);rect(g,27,4,20,4,p.cloth3);rect(g,25,15,22,4,p.cloth);line(g,30,18,43,23,p.mark,2);return}
  block(g,23,5,26,12,p.helmet);rect(g,25,3,20,3,p.helmet2);rect(g,26,6,19,3,p.cloth2);rect(g,22,13,29,3,p.helmet2);rect(g,25,16,22,2,p.gear);
  rect(g,28,6,2,3,p.cloth3);rect(g,37,5,3,2,p.cloth3);
  if(fac==="us"||fac==="il"){rect(g,44,10,6,4,p.gear);rect(g,47,11,2,2,METAL2)}
  if(fac==="cn"||fac==="tw"){rect(g,25,9,3,5,p.vest2);rect(g,43,8,3,5,p.vest2)}
  if(fac==="ua"||fac==="ru"){rect(g,27,6,3,7,p.cloth2);rect(g,34,4,3,4,p.cloth3);rect(g,42,7,3,4,p.gear)}
  if(fac==="ir"){rect(g,25,15,22,3,p.cloth);rect(g,45,12,5,5,p.cloth2)}
  rect(g,24,15,4,4,p.gear);rect(g,26,17,2,1,METAL2);line(g,29,18,39,26,INK2,1);
  if(seed%3===0){rect(g,39,14,8,3,p.gear);rect(g,43,15,3,1,METAL3)}
 }
 function drawWeapon(g,role,p,state,frame){
  const recoil=state==="fire"?(frame%3===0?2:1):0,lift=state==="reload"?-4:0,x=38-recoil,y=31+lift;
  const length=role==="sniper"?26:role==="machine-gunner"?24:role==="anti-tank"?24:role==="recon"?23:role==="assault"?19:role==="crew"?14:21;
  if(role==="anti-tank"){block(g,x-2,y-7,24,7,p.gear);rect(g,x,y-6,20,3,METAL2);rect(g,x+17,y-8,5,9,p.gear);rect(g,x+1,y-5,17,1,p.cloth3);rect(g,x+4,y+1,4,5,p.gear);rect(g,x+20,y-4,3,3,INK2);rect(g,x-4,y-4,4,3,p.vest2);return}
  if(role==="heavy-drone"){block(g,x-5,y-8,15,11,p.gear);rect(g,x-3,y-6,11,6,"#243c3b");rect(g,x-2,y-5,9,4,"#7aa6a0");rect(g,x+1,y-11,1,4,METAL3);rect(g,x+5,y-11,1,4,METAL3);dot(g,x+5,y-4,"#d8e9b4");line(g,x-3,y+3,x-1,y+7,p.gear,2);return}
  rect(g,x-7,y+2,8,3,INK);rect(g,x-6,y+3,6,2,p.gear);rect(g,x,y,length,4,INK);rect(g,x+1,y+1,length-3,2,METAL);
  rect(g,x+3,y+1,Math.max(7,length-10),2,p.gear);rect(g,x+length-4,y,5,2,METAL2);rect(g,x+length,y+1,3,1,METAL3);rect(g,x+6,y-2,7,2,INK2);
  if(role==="sniper"||role==="recon"){rect(g,x+10,y-4,8,2,INK);rect(g,x+12,y-3,4,1,METAL3)}
  if(role==="machine-gunner"){rect(g,x+8,y+4,9,7,p.gear);rect(g,x+10,y+5,5,4,METAL);line(g,x+18,y+4,x+20,y+10,INK,1)}
  else{rect(g,x+7,y+4,3,6,INK);rect(g,x+8,y+5,2,3,p.gear)}
  if(role==="assault"||role==="specialist")rect(g,x+length-7,y+2,4,2,p.cloth3);
  if(role==="engineer")rect(g,x+length-5,y-3,4,2,p.mark);
  if(state==="reload"){rect(g,x+8,y+7,4,5,INK);rect(g,x+9,y+7,2,3,METAL2)}
  if(state==="fire"){rect(g,x+length+2,y-1,5,3,FLASH);dot(g,x+length+7,y,"#fff0ac")}
 }
 function drawPerson(canvas,fac,role,state,frame,variant){
  const g=canvas.getContext("2d");g.clearRect(0,0,64,64);g.imageSmoothingEnabled=false;
  const p=PALETTES[fac],seed=hash(fac+role+variant),skin=factionSkin(p,seed%4),walking=state==="walk"||state==="run",phase=frame/8*Math.PI*2;
  const step=walking?Math.round(Math.sin(phase)*(state==="run"?4:2)):0,bob=walking?Math.round(Math.abs(Math.sin(phase*2))*(state==="run"?2:1)):state==="idle"?Math.round(Math.sin(frame/8*Math.PI*2)):0;
  const crouch=state==="crouch"?7:0,hit=state==="hit"?2:0;
  rect(g,14,60,39,2,"#252b24");rect(g,18,61,31,1,"#41483b");
  if(["machine-gunner","anti-tank","sniper","engineer","medic","drone","heavy-drone"].includes(role)){block(g,12,27-crouch,12,18,p.gear);rect(g,14,29-crouch,8,12,p.vest);rect(g,15,31-crouch,2,4,p.cloth3);if(role==="anti-tank"){rect(g,11,26-crouch,8,5,p.vest2);rect(g,12,31-crouch,2,8,p.gear)}}else{block(g,15,29-crouch,8,15,p.gear);rect(g,17,31-crouch,5,10,p.cloth2)}
  const legY=43-crouch+bob,backX=25+step,frontX=35-step;
  block(g,backX,legY,9,14,p.cloth);rect(g,backX+1,legY+3,6,6,p.cloth2);rect(g,backX-3,56-crouch+bob,14,6,p.gear);rect(g,backX-2,57-crouch+bob,12,3,INK2);
  block(g,frontX,legY,9,14,p.cloth);rect(g,frontX+2,legY+3,5,6,p.cloth2);rect(g,frontX-1,56-crouch+bob,14,6,p.gear);rect(g,frontX,57-crouch+bob,12,3,INK2);
  block(g,22,25-crouch+bob,23,21,p.cloth);rect(g,24,27-crouch+bob,18,15,p.cloth2);drawCamouflage(g,p,seed);
  block(g,23,27-crouch+bob,21,16,p.vest);rect(g,25,29-crouch+bob,16,11,p.vest2);
  rect(g,26,30-crouch+bob,4,5,p.gear);rect(g,32,30-crouch+bob,4,5,p.gear);rect(g,38,30-crouch+bob,4,5,p.gear);
  rect(g,27,31-crouch+bob,2,2,p.cloth3);rect(g,33,31-crouch+bob,2,2,p.cloth3);rect(g,23,26-crouch+bob,7,3,p.cloth3);rect(g,38,26-crouch+bob,6,3,p.cloth3);
  if(role==="medic"){rect(g,25,27-crouch+bob,5,5,"#e2dfc8");rect(g,27,28-crouch+bob,1,3,"#b64b40");rect(g,26,29-crouch+bob,3,1,"#b64b40")}
  if(role==="engineer"){rect(g,15,42-crouch,7,5,METAL);rect(g,17,43-crouch,3,2,METAL3)}
  if(role==="drone"){rect(g,13,40-crouch,9,7,INK);rect(g,14,41-crouch,7,4,METAL2);rect(g,16,42-crouch,3,2,"#8ec4c1")}
  if(role==="heavy-drone"){block(g,8,23-crouch,15,23,p.gear);rect(g,10,26-crouch,11,8,p.vest2);rect(g,11,28-crouch,8,3,p.cloth3);rect(g,10,36-crouch,11,5,p.gear);rect(g,12,37-crouch,7,2,"#aa8e55");line(g,11,22-crouch,7,14-crouch,METAL3,1);line(g,20,22-crouch,24,14-crouch,METAL3,1);dot(g,7,13-crouch,"#d2ba75");dot(g,24,13-crouch,"#d2ba75")}
  if(role==="volunteer"){rect(g,24,29-crouch,19,4,p.mark);rect(g,26,30-crouch,15,2,"#d1c6ad")}
  block(g,31,27-crouch+bob,8,13,p.cloth);rect(g,34,29-crouch+bob,5,8,p.cloth2);drawWeapon(g,role,p,state,frame);
  block(g,37,28-crouch+bob,8,9,p.cloth);rect(g,39,30-crouch+bob,7,5,p.cloth2);rect(g,44,31-crouch+bob,4,3,skin);
  const headY=4-crouch+bob;block(g,24,headY,27,24,p.cloth);rect(g,27,headY+3,22,17,skin);rect(g,31,headY+5,16,12,"#efbd95");
  rect(g,43,headY+9,6,4,skin);rect(g,47,headY+10,3,2,skin);rect(g,31,headY+11,4,5,"#a66e50");
  rect(g,41,headY+9,2,2,INK);dot(g,42,headY+9,"#f4e6cf");rect(g,44,headY+14,3,1,"#8a5641");drawHelmet(g,p,fac,seed);
  if(role==="sniper"||role==="recon"){rect(g,21,10-crouch,5,12,p.gear);rect(g,22,8-crouch,7,4,p.cloth2)}
  if(role==="specialist"){rect(g,31,13-crouch,17,5,INK);rect(g,32,14-crouch,14,2,METAL2);rect(g,44,14-crouch,3,2,"#a7c3c3")}
  if(role==="crew"){rect(g,26,5-crouch,22,10,p.gear);rect(g,28,7-crouch,17,3,p.cloth2);rect(g,44,13-crouch,4,3,p.mark)}
  if(role==="volunteer"||fac==="ps"){rect(g,24,4-crouch,27,5,p.mark);rect(g,25,5-crouch,24,2,"#e4d8bd");rect(g,28,4-crouch,3,3,INK2)}
  rect(g,23,31-crouch+bob,3,3,p.mark);rect(g,24,32-crouch+bob,1,1,p.cloth3);
  if(role==="anti-tank"){rect(g,17,24-crouch,7,13,p.gear);rect(g,18,25-crouch,5,2,p.cloth3)}
  if(role==="machine-gunner"){rect(g,11,25-crouch,9,5,p.vest);rect(g,13,26-crouch,5,2,p.cloth3)}
  if(role==="medic"){rect(g,15,30-crouch,5,5,"#e8e5d3");rect(g,17,31-crouch,1,3,"#b64b40");rect(g,16,32-crouch,3,1,"#b64b40")}
  if(role==="drone"){rect(g,47,21,8,4,METAL);rect(g,50,20,2,6,METAL2);rect(g,46,23,10,1,METAL3)}
  if(hit){rect(g,51,19,4,7,"#b94a3d");dot(g,55,18,"#f0b15b")}
  if(state==="fire"){rect(g,58,28,5,4,FLASH);dot(g,62,27,"#fff5bc")}
 }
 function getInfantry(fac,role,state,frame,variant=""){
  const key=[fac,role,state,frame%8,variant].join(":");if(cache.has(key))return cache.get(key);
  const c=makeCanvas(INF_W,INF_H);drawPerson(c,fac,role,state,frame%8,variant);cache.set(key,c);stats.frames++;stats.infantry++;return c;
 }
 function drawImage(ctx,img,x,y,w,h,alpha=1,dir=1){
  if(!ctx||!img)return false;ctx.save();ctx.globalAlpha*=alpha;ctx.imageSmoothingEnabled=false;
  if(dir<0){ctx.translate(x+w,y);ctx.scale(-1,1);ctx.drawImage(img,0,0,w,h)}else ctx.drawImage(img,x,y,w,h);
  ctx.restore();return true;
 }
 function drawInfantry(o){
  const f=facKey(o.faction),r=roleKey(o.role,o.weapon),pose=String(o.pose||"s");
  let state=o.flash?"fire":pose==="reload"?"reload":pose[0]==="w"?"walk":pose==="r"||pose[0]==="r"?"run":pose[0]==="k"?"crouch":"idle";
  if(o.hit)state="hit";const rate=state==="walk"?8:state==="run"?12:state==="idle"?2:10;
  const frame=Math.floor((o.time||0)*rate)%8,img=getInfantry(f,r,state,frame,o.kit||0),k=o.scale||1;
  return drawImage(o.ctx,img,(o.x??0)-60*k,(o.y??0)-112*k,150*k,124*k,o.alpha??1,o.dir||1);
 }
 function drawProne(o){
  const f=facKey(o.faction),p=PALETTES[f],c=makeCanvas(64,40),g=c.getContext("2d");g.imageSmoothingEnabled=false;
  rect(g,5,30,54,5,"#20271f");rect(g,11,19,27,10,p.cloth);rect(g,14,20,22,7,p.vest);rect(g,36,21,14,5,p.cloth2);
  rect(g,42,12,17,12,INK);rect(g,45,13,12,8,p.skin2);rect(g,45,10,14,5,p.helmet);rect(g,44,15,15,2,p.helmet2);
  rect(g,13,26,8,6,p.gear);rect(g,22,27,12,4,p.gear);rect(g,8,30,15,3,INK2);rect(g,30,19,20,3,p.vest2);rect(g,31,21,16,2,p.cloth3);
  if(o.flash){rect(g,59,15,5,4,FLASH);dot(g,63,14,"#fff5bc")}
  const k=o.scale||1;return drawImage(o.ctx,c,(o.x??0)-70*k,(o.y??0)-58*k,150*k,70*k,o.alpha??1,o.dir||1);
 }
 function drawVehicleFrame(type,fac,state,frame){
  const c=makeCanvas(VEH_W,VEH_H),g=c.getContext("2d"),p=PALETTES[fac],raw=String(type||"tank").toLowerCase(),wheeled=["apc","scout","btr4","btr82","btr60","cm32","zbl08","eitan","stryker","technical"].includes(raw),rocket=["tos","mlrs","bm21","himars"].includes(raw),art=["spg","bohdana","msta","m109tw","plz05","m109il","paladin","raad"].includes(raw),heavy=["tank2","tank","t64","t72","t90","t99","merk3","chief","leo"].includes(raw),t=art?"spg":rocket?"tos":wheeled?(raw==="technical"?"scout":"apc"):heavy?"tank":"ifv";
  const moving=state==="move",damaged=state==="damaged"||state==="wreck",wreck=state==="wreck",offset=moving?(frame%2):0;
  g.imageSmoothingEnabled=false;rect(g,8,35,112,3,"#20271f");
  if(wheeled){rect(g,15,28,98,8,INK);for(let i=0;i<4;i++){rect(g,23+i*24,29,11,9,INK);rect(g,25+i*24,30,7,6,METAL2)}}
  else{rect(g,10,26,108,12,INK);rect(g,13,28,102,8,p.gear);for(let i=0;i<8;i++){const x=18+i*13+offset;rect(g,x,28,8,7,METAL);rect(g,x+2,29,4,4,p.cloth3)}rect(g,17,27,94,1,METAL3)}
  block(g,14,15,101,14,p.cloth);rect(g,19,17,89,9,p.cloth2);rect(g,25,16,70,3,p.cloth3);rect(g,105,18,8,8,p.gear);rect(g,14,19,5,8,p.gear);rect(g,20,22,88,3,p.vest);
  for(let i=0;i<7;i++)rect(g,25+i*11,19+(i%2),5,2,i%2?p.cloth3:p.gear);
  if(rocket){block(g,48,2,48,17,p.gear);for(let i=0;i<6;i++){rect(g,51+i*7,4,4,11,METAL);rect(g,52+i*7,5,2,2,p.cloth3)}rect(g,93,8,19,4,INK)}
  else if(art){block(g,44,6,43,13,p.vest);rect(g,51,8,28,8,p.cloth3);line(g,79,11,124,5,METAL,3);rect(g,120,3,7,3,INK)}
  else{
   const turretW=t==="apc"?25:t==="ifv"?38:t==="scout"?19:heavy?43:31;
   block(g,54,7,turretW,12,p.vest);rect(g,58,9,turretW-8,6,p.cloth2);rect(g,63,8,turretW-17,2,p.cloth3);
   const barrel=t==="apc"?25:t==="ifv"?38:heavy?42:34;line(g,54+turretW-3,11,54+turretW-3+barrel,10-(state==="fire"?2:0),METAL,3);
   rect(g,54+turretW-4+barrel,9-(state==="fire"?2:0),5,3,INK);
   if(t==="ifv"){rect(g,76,3,9,4,p.gear);rect(g,79,2,3,2,METAL3)}
   if(heavy){rect(g,58,5,27,3,p.cloth3);rect(g,68,3,4,3,p.mark)}
  }
  rect(g,33,13,8,4,p.gear);rect(g,35,14,4,2,METAL3);rect(g,97,13,7,4,p.gear);
  rect(g,19,18,4,5,p.mark);rect(g,22,18,2,4,p.cloth3);rect(g,104,17,4,4,p.gear);
  if(fac==="ua"){rect(g,27,20,7,2,"#d4bd54");rect(g,36,20,5,2,"#d8d1b5")}
  if(fac==="us")rect(g,27,20,8,2,"#b7a46c");if(fac==="il")rect(g,27,20,8,2,"#c3c9c0");if(fac==="ps")rect(g,27,20,8,2,"#d3c8a8");
  if(damaged){rect(g,84,8,6,3,"#b84c30");rect(g,88,3,5,7,"#73786e");rect(g,92,0,3,6,"#96958a")}
  if(wreck){rect(g,30,10,19,16,"#343a32");rect(g,51,13,16,11,"#515449");rect(g,44,5,6,6,"#c45b31");rect(g,49,2,5,7,"#e39b4a")}
  return c;
 }
 function drawVehicle(o){
  const f=facKey(o.faction),type=String(o.type||"tank").toLowerCase(),state=o.wreck?"wreck":o.damage>0?"damaged":o.flash?"fire":o.moving?"move":"idle";
  const frame=Math.floor((o.time||0)*(state==="move"?8:state==="idle"?2:7))%6,key="v:"+f+":"+type+":"+state+":"+frame;
  if(!cache.has(key)){cache.set(key,drawVehicleFrame(type,f,state,frame));stats.frames++;stats.vehicles++}
  const m=o.scale||1;return drawImage(o.ctx,cache.get(key),(o.x??0)-7*m,(o.y??0)-4.8*m,16*m,5*m,1,o.dir||1);
 }
 function drawAircraftFrame(fac,state,frame){
  const c=makeCanvas(AIR_W,AIR_H),g=c.getContext("2d"),p=PALETTES[fac],rot=frame%2;g.imageSmoothingEnabled=false;
  rect(g,8,15,162,2,"#222820");if(rot)rect(g,10,13,158,2,"#313b32");
  block(g,49,35,76,26,p.cloth);rect(g,60,38,59,18,p.cloth2);rect(g,48,43,15,11,p.gear);
  rect(g,117,39,25,8,p.gear);rect(g,135,38,24,4,p.cloth3);line(g,145,40,173,35,INK,3);
  block(g,27,40,33,14,p.cloth2);rect(g,31,43,19,7,"#6f9b9a");rect(g,46,47,8,3,p.gear);
  rect(g,13,48,21,4,p.cloth);rect(g,8,49,7,3,INK);rect(g,21,57,101,3,INK2);
  line(g,85,35,84,12,METAL,2);rect(g,8+rot*2,9,164,2,METAL);rect(g,14+rot,7,7,2,METAL3);rect(g,156-rot,7,8,2,METAL3);
  rect(g,59,30,56,4,p.gear);rect(g,64,28,40,3,p.cloth3);rect(g,23,42,10,8,p.mark);
  if(state==="attack"){rect(g,31,54,12,4,"#c6a15a");rect(g,27,54,4,2,FLASH)}
  if(state==="damaged"||state==="wreck"){rect(g,104,24,7,12,"#535a52");rect(g,107,18,5,8,"#8b8e7d");rect(g,110,14,3,6,"#ac9c7e")}
  if(state==="wreck"){rect(g,47,29,20,12,"#3f443a");rect(g,71,26,10,14,"#7c4c34");rect(g,74,21,6,8,"#c47b45")}
  return c;
 }
 function drawHelicopter(o){
  const f=facKey(o.faction),state=o.crashed?"wreck":o.damaged?"damaged":o.moving?"move":"idle",frame=Math.floor((o.time||0)*8)%6,key="a:"+f+":"+state+":"+frame;
  if(!cache.has(key)){cache.set(key,drawAircraftFrame(f,state,frame));stats.frames++;stats.aircraft++}
  const s=o.scale||1;return drawImage(o.ctx,cache.get(key),(o.x??0)-90*s,(o.y??0)-53*s,180*s,100*s,1,o.dir||1);
 }
 function status(){return {...stats,cachedFrames:cache.size,style:"pixelcore-chibi-tactical",runtime:"procedural-canvas"}}
 window.IRON_LINE_SPRITES={version:"0.24.0",drawInfantry,drawProne,drawVehicle,drawHelicopter,status,clear(){cache.clear();for(const k of Object.keys(stats))stats[k]=0},factionKeys:Object.keys(PALETTES),roles:Object.keys(ROLE)};
})();