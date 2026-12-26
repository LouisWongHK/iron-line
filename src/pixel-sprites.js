/* IRON LINE pixel sprites: hand-placed art pixels, hard edges, 1px outline.
   Loads after render-primitives.js and replaces its infantry sprites; vehicles and
   helicopters keep their geometry and get a pixel clean-up pass. */
(()=>{
 "use strict";
 const base=window.IRON_LINE_RENDER_PRIMITIVES;
 if(!base)return;
 const {mk,spriteCache}=base;
 const INK="#15140f",SKIN="#d9a273",BOOT="#33261a",GUN="#23231f",METAL="#55564c",WOOD="#8a5a30";
 // [uniform dark, uniform, uniform light, helmet, band, second band]
 const F={ua:["#3f4a2c","#66733f","#86915a","#566035","#f2d13a","#2f7fe0"],ru:["#353d2b","#525c3d","#6e7852","#454e34","#e8e2cf","#d0342c"],
  tw:["#35472f","#577048","#779064","#465c3a","#d0342c","#2e5aa8"],cn:["#3c544c","#5c7a6c","#7e9a8a","#4c665c","#d0342c","#ffd83a"],
  il:["#55562f","#7c7b47","#9d9a62","#77764a","#2f6fc0","#f4f1e6"],ps:["#2c2e27","#454839","#5e624e","#363930","#1f8a45","#d0342c"],
  ir:["#62573a","#8a7b50","#ab9b6a","#786a44","#239f40","#da0000"],us:["#5c5538","#85794f","#a89b6e","#6d6442","#b22234","#f4f1e6"]};
 const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const line=(g,x0,y0,x1,y1,t,c)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);g.fillStyle=c;for(let i=0;i<=n;i++)g.fillRect(Math.round(x0+(x1-x0)*i/n-(t-1)/2),Math.round(y0+(y1-y0)*i/n-(t-1)/2),t,t)};
 // harden alpha, snap colour to steps, then add a 1px outline
 function finish(c,step=1,outline=true){
  const g=c.getContext("2d",{willReadFrequently:true}),w=c.width,h=c.height,img=g.getImageData(0,0,w,h),d=img.data,solid=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++){const p=i*4;if(d[p+3]<110){d[p+3]=0;continue}d[p+3]=255;solid[i]=1;if(step>1)for(let k=0;k<3;k++)d[p+k]=Math.min(255,Math.round(d[p+k]/step)*step)}
  if(outline)for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(solid[i])continue;if((x&&solid[i-1])||(x<w-1&&solid[i+1])||(y&&solid[i-w])||(y<h-1&&solid[i+w])){const p=i*4;d[p]=21;d[p+1]=20;d[p+2]=15;d[p+3]=255}}
  g.putImageData(img,0,0);return c;
 }
 const upscale=(c,w,h)=>{const o=mk(w,h),g=o.getContext("2d");g.imageSmoothingEnabled=false;g.drawImage(c,0,0,w,h);return o};

 // weapons, origin at the grip, pointing right. Returns muzzle x.
 function weapon(g,w,x,y){
  const r=(dx,dy,a,b,c)=>rect(g,x+dx,y+dy,a,b,c);
  if(["rpg","at4"].includes(w)){r(-8,-5,18,3,"#56603a");r(-10,-6,2,5,GUN);r(10,-6,3,5,w==="rpg"?"#7d8a4a":GUN);r(0,-2,2,3,GUN);return 13}
  if(["javelin","spike","kornet","hj"].includes(w)){r(-8,-7,19,5,"#6b7449");r(-9,-8,3,7,"#3c4228");r(10,-8,3,7,"#3c4228");r(-1,-2,6,3,METAL);return 13}
  if(w==="remote"){r(0,-2,6,4,GUN);r(1,-1,4,2,"#63d6ff");r(1,-6,1,4,GUN);return 6}
  if(["pkm","lmg","rpk","m2"].includes(w)){r(-7,-2,4,3,w==="pkm"?WOOD:GUN);r(-3,-3,10,4,METAL);r(7,-2,9,2,GUN);r(0,1,5,4,"#4d5230");r(13,0,1,4,GUN);return 16}
  if(w==="dmr"){r(-7,-2,5,3,WOOD);r(-2,-2,9,3,METAL);r(7,-2,10,1,GUN);r(0,-5,7,2,GUN);r(2,1,2,3,GUN);return 17}
  const wood=["ak","gp"].includes(w);
  r(-6,-2,4,3,wood?WOOD:GUN);r(-2,-2,8,3,wood?METAL:w==="tavor"?"#66705a":GUN);r(6,-2,4,2,wood?WOOD:METAL);r(10,-2,3,1,GUN);r(1,1,2,3,GUN);r(3,3,2,1,GUN);
  if(w==="gp"||w==="t85")r(5,0,5,2,METAL);
  return 13;
 }
 const flashAt=(g,x,y)=>{rect(g,x,y-1,4,3,"#ffd34d");rect(g,x+1,y-3,1,7,"#ff9a2e");rect(g,x+4,y,3,1,"#ff9a2e");rect(g,x,y,2,1,"#fff6d0")};
 // chibi head, 13 px wide, top-left of helmet at (x,y)
 function head(g,x,y,fac,role){
  const P=F[fac];
  rect(g,x+2,y+6,10,7,SKIN);rect(g,x+2,y+11,9,2,"#b9825a");rect(g,x+9,y+8,2,2,INK);
  rect(g,x+2,y,9,2,P[3]);rect(g,x+1,y+2,11,2,P[3]);rect(g,x,y+4,13,3,P[3]);rect(g,x,y+7,3,3,P[3]);
  rect(g,x+3,y+1,4,1,P[2]);rect(g,x+1,y+4,12,1,P[4]);
  if(fac==="us"||fac==="il"){rect(g,x,y+6,14,1,P[0]);if(fac==="il")rect(g,x-1,y+3,3,4,P[3])}
  if(fac==="cn")rect(g,x+9,y+1,3,3,GUN);
  if(fac==="ir")rect(g,x+1,y+12,11,2,"#c9bd92");
  if(fac==="ps"){rect(g,x+2,y+10,11,4,"#4a4c40");rect(g,x+3,y+11,2,1,"#d8d4c4")}
  if(fac==="ru")rect(g,x+4,y+12,8,2,"#3c4530");
  if(role==="recon"){rect(g,x-2,y+5,17,2,"#77743f");rect(g,x+2,y-1,9,2,"#77743f")}
  if(role==="sf"){rect(g,x+2,y+9,10,4,"#23251f");rect(g,x+8,y+2,6,3,GUN);rect(g,x+13,y+3,1,1,"#7dffa0")}
  if(role==="sniper"){rect(g,x-1,y+6,4,9,"#6a6f3e");for(const[a,b]of[[0,0],[4,-1],[10,1],[-1,8],[1,13]])rect(g,x+a,y+b,2,2,"#8c8a52")}
  if(role==="eng")rect(g,x+1,y+2,11,2,"#e39a3c");
  if(role==="assault"){rect(g,x+4,y+1,9,3,GUN);rect(g,x+6,y+2,5,1,"#8fd0e0")}
  if(role==="drone"){rect(g,x+7,y+7,7,4,GUN);rect(g,x+12,y+8,1,2,"#63d6ff")}
 }
 function backKit(g,x,y,fac,role,kit){
  const P=F[fac];rect(g,x,y,5,9,P[0]);rect(g,x+1,y+1,3,2,P[1]);
  if(role==="rpg")for(const d of[0,3]){line(g,x+d,y+4,x+d-2,y-9,2,"#56603a");rect(g,x+d-3,y-11,3,3,"#7d8a4a")}
  if(role==="atgm")line(g,x-1,y+10,x+6,y-12,3,"#6b7449");
  if(role==="eng"){line(g,x-1,y+10,x+3,y-9,1,WOOD);rect(g,x+1,y-12,4,4,METAL)}
  if(role==="drone"||role==="babayaga"){rect(g,x-2,y,6,9,"#2f342c");line(g,x-1,y,x-2,y-9,1,GUN);if(role==="babayaga"){rect(g,x-5,y-3,12,1,GUN);rect(g,x-7,y-5,5,1,METAL);rect(g,x+4,y-5,5,1,METAL)}}
  if(role==="sf"||kit>2)line(g,x+1,y,x-2,y-11,1,GUN);
  if(role==="mg")rect(g,x-1,y+6,6,6,"#4d5230");
 }
 // art grid: 50 x 42, one art pixel = 3 logical units, ground at y=37, body centre x=20
 function soldierSprite(fac,wpn,pose,flash,px,kit=0,role=""){
  const key="P"+fac+wpn+pose+(flash?1:0)+"#"+kit+role+"@"+px;if(spriteCache[key])return spriteCache[key];
  const P=F[fac]||F.ua;fac=F[fac]?fac:"ua";
  const c=mk(50,42),g=c.getContext("2d");
  const kneel=pose==="k",walk=pose[0]==="w"?+pose[1]:null,bob=kneel?4:walk!==null&&walk%3===1?-1:0;
  const legs=(front)=>{const col=front?P[1]:P[0];let kx,ky,fx,fy;
   if(kneel){[kx,ky,fx,fy]=front?[25,32,25,36]:[18,35,14,36]}
   else if(walk!==null){const a=walk/6*Math.PI*2+(front?0:Math.PI);fx=20+Math.round(Math.sin(a)*6);fy=36-Math.round(Math.max(0,Math.cos(a))*3);kx=Math.round((20+fx)/2)+1;ky=32}
   else{[kx,ky,fx,fy]=front?[23,32,24,36]:[17,32,16,36]}
   line(g,front?21:19,28+bob,kx,ky,3,col);line(g,kx,ky,fx,fy,3,col);rect(g,fx-1,fy,5,2,BOOT)};
  legs(false);
  backKit(g,11,19+bob,fac,role,kit);
  // torso and vest
  rect(g,15,19+bob,11,10,P[1]);rect(g,15,19+bob,11,1,P[2]);rect(g,15,27+bob,11,2,P[0]);
  rect(g,17,21+bob,8,6,kit>0?"#353b2a":P[0]);for(const d of[17,20,23])rect(g,d,25+bob,2,2,P[2]);
  rect(g,15,27+bob,11,1,GUN);
  if(role==="hkvol")rect(g,17,22+bob,5,2,"#e6e2d2");
  legs(true);
  head(g,14+(walk!==null?1:0),6+bob,fac,role);
  // arms and weapon
  const gy=23+bob,heavy=["rpg","at4","javelin","spike","kornet","hj"].includes(wpn),wy=heavy?gy-3:gy;
  line(g,17,21+bob,20,gy+2,3,P[0]);
  const tip=weapon(g,wpn,23,wy);
  line(g,18,21+bob,21,gy+2,3,P[2]);line(g,21,gy+2,25,wy+1,2,P[2]);rect(g,25,wy,2,2,SKIN);
  rect(g,16,21+bob,3,2,P[4]);rect(g,16,23+bob,3,1,P[5]);
  if(kit>=4){rect(g,18,23+bob,3,3,"#eee9d8");rect(g,19,23+bob,1,3,"#b8362d");rect(g,18,24+bob,3,1,"#b8362d")}
  finish(c);
  if(flash&&wpn!=="remote")flashAt(g,23+tip,wy-1);
  return spriteCache[key]=upscale(c,150*px,124*px);
 }
 // art grid 50 x 23, ground at y=19
 function proneSprite(fac,mode,wpn,flash,px){
  const key="Pp"+fac+mode+wpn+(flash?1:0)+"@"+px;if(spriteCache[key])return spriteCache[key];
  const P=F[fac]||F.ua;fac=F[fac]?fac:"ua";
  const c=mk(50,23),g=c.getContext("2d"),k=mode==="crawl2"?2:0,low=mode==="dead"?3:0;
  line(g,18,16,11,17-k,3,P[0]);line(g,11,17-k,5,17,3,P[0]);line(g,18,17,10,18,3,P[1]);rect(g,2,16,3,3,BOOT);rect(g,7,17,3,2,BOOT);
  rect(g,17,13+low/3,12,5,P[1]);rect(g,19,14+low/3,7,3,P[0]);
  head(g,26,4+low+(mode==="fire"?0:2),fac,"");
  let tip=0;
  if(mode==="fire"){tip=weapon(g,wpn,34,16);line(g,27,15,34,17,2,P[2])}
  else line(g,26,15,mode==="dead"?36:33-k,18,2,P[2]);
  if(mode!=="fire"){rect(g,20,13,3,2,"#8c1a10");rect(g,9,16,2,2,"#8c1a10")}
  finish(c);
  if(flash&&mode==="fire")flashAt(g,34+tip,15);
  return spriteCache[key]=upscale(c,150*px,70*px);
 }
 // vehicles and helicopter: re-render on a fixed art grid and clean the pixels
 function vehicleSprite(VEH,type,frame,flash,ppm,wreck,damage=0,kitTier=0){
  const key="Pv"+type+frame+(flash?1:0)+(wreck?"x":"")+"d"+damage+"k"+kitTier+"@"+ppm;if(spriteCache[key])return spriteCache[key];
  const src=base.vehicleSprite(VEH,type,frame,flash,48,wreck,damage,kitTier),low=mk(16*11,5*11),g=low.getContext("2d",{willReadFrequently:true});
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(src,0,0,low.width,low.height);finish(low,24);
  return spriteCache[key]=upscale(low,16*ppm,5*ppm);
 }
 function helicopterSprite(frame=0,crashed=false,ppm=1){
  const key="Ph"+frame+":"+(crashed?1:0)+":"+ppm;if(spriteCache[key])return spriteCache[key];
  const src=base.helicopterSprite(frame,crashed,4),low=mk(120,67),g=low.getContext("2d",{willReadFrequently:true});
  g.drawImage(src,0,0,120,67);finish(low,24);return spriteCache[key]=upscale(low,180*ppm,100*ppm);
 }
 // turn a finished background into flat colour steps with ordered dithering
 function pixelateMap(c){
  const g=c.getContext("2d"),img=g.getImageData(0,0,c.width,c.height),d=img.data,B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],step=18;
  for(let y=0,p=0;y<c.height;y++)for(let x=0;x<c.width;x++,p+=4){const t=(B[(y&3)*4+(x&3)]/16-.47)*step*.8;for(let k=0;k<3;k++)d[p+k]=Math.round((d[p+k]+t)/step)*step}
  g.putImageData(img,0,0);
 }
 window.IRON_LINE_PIXEL=Object.freeze({pixelateMap});
 // base helpers draw with their own pixelArt pass; keep the originals for source art
 window.IRON_LINE_RENDER_PRIMITIVES=Object.freeze({...base,soldierSprite,proneSprite,vehicleSprite,helicopterSprite});
})();
