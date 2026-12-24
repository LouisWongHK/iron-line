/* IRON LINE rendering primitives.
   Pure canvas helpers shared by the game renderer.
   Keep this module dependency-free so it can load before game.js.
*/
(()=>{
 "use strict";
 const mk=(w,h)=>{
  const c=document.createElement("canvas");
  c.width=Math.max(1,w|0);
  c.height=Math.max(1,h|0);
  return c;
 };
 const rnd=(seed)=>()=>((seed=(seed*16807)%2147483647)/2147483647);
 const poly=(g,pts,fill,stroke=true)=>{
  g.beginPath();
  g.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
  g.closePath();
  g.fillStyle=fill;
  g.fill();
  if(stroke)g.stroke();
 };
 const limb=(g,pts,w,col)=>{
  g.lineCap="round";
  g.lineJoin="round";
  for(const [lw,c] of [[w+3,"#17170f"],[w,col]]){
   g.beginPath();
   g.moveTo(pts[0],pts[1]);
   for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
   g.strokeStyle=c;
   g.lineWidth=lw;
   g.stroke();
  }
 };
 const disc=(g,x,y,r,c)=>{
  g.beginPath();
  g.arc(x,y,r,0,Math.PI*2);
  g.fillStyle=c;
  g.fill();
 };
// weapon silhouettes, drawn from the grip, pointing right
function gun(g,w,flash){const k="#1d1c18",m="#3a372f",wood="#6b4a2a";g.lineWidth=1.2;g.strokeStyle="#0e0e0a";
 const r=(x,y,wd,h,c)=>{g.fillStyle=c;g.fillRect(x,y,wd,h);g.strokeRect(x,y,wd,h)};let tip=30;
 if(w==="ak"||w==="rpk"){r(-14,-2,10,7,w==="ak"?k:wood);r(-5,-4,22,7,m);r(17,-3,9,5,w==="rpk"?wood:k);r(26,-2,10,2.5,k);poly(g,[3,3,10,3,15,15,9,17],w==="rpk"?"#6e3b22":k);tip=37;if(w==="rpk"){r(34,-2,6,2.5,k);g.fillStyle=k;g.fillRect(31,1,2,10);tip=41}}
 else if(w==="gp"){gun(g,"ak");r(14,3,13,6,k);tip=37}
 else if(w==="m4"||w==="t91"||w==="qbz"){const c=w==="qbz"?"#44443a":k;r(-14,-3,9,8,c);r(-6,-4,21,8,c);r(15,-3,12,6,m);r(27,-2,8,2.5,k);r(0,-9,10,4,k);poly(g,[4,4,10,4,12,15,6,15],c);tip=36}
 else if(w==="t85"){gun(g,"t91");r(12,3,14,6,m);tip=36}
 else if(w==="lmg"){r(-15,-3,11,9,k);r(-5,-5,24,10,m);r(19,-3,15,4,k);r(34,-2,8,2,k);r(2,5,11,9,"#4d5230");g.fillStyle=k;g.fillRect(28,1,2,11);g.fillRect(33,1,2,11);tip=42}
 else if(w==="pkm"){poly(g,[-18,-2,-6,-4,-6,5,-18,8],wood);r(-6,-5,23,9,m);r(17,-3,22,3.5,k);r(39,-2.5,7,2.5,k);r(0,4,13,9,"#4a5034");g.fillStyle=k;g.fillRect(31,0,2,12);g.fillRect(36,0,2,12);tip=47}
 else if(w==="m2"){r(-14,-6,28,13,m);r(14,-4,16,8,k);r(30,-2,20,4,k);r(-20,-5,6,11,k);r(-8,7,14,9,"#4d5230");limb(g,[6,7,-4,30],2,m);limb(g,[10,7,24,30],2,m);tip=50}
 else if(w==="rpg"){r(-20,-7,40,7,"#4c5230");r(-4,-8,14,9,wood);poly(g,[-20,-7,-27,-10,-27,3,-20,0],k);poly(g,[20,-9,31,-7,38,-4,31,0,20,2],"#6a7044");r(0,0,4,8,k);tip=40}
 else if(w==="at4"){r(-18,-8,44,8,"#565c3a");r(-18,-9,5,10,k);r(23,-9,4,10,k);r(2,0,4,7,k);tip=28}
 else if(w==="javelin"){r(-18,-14,48,13,"#6b7049");r(-22,-16,7,17,"#3c4028");r(28,-16,7,17,"#3c4028");r(-2,-2,16,11,m);tip=36}
 else if(w==="kornet"){r(-20,-15,52,10,"#59603c");r(-6,-6,16,9,m);limb(g,[2,2,-12,28],2.5,k);limb(g,[2,2,16,28],2.5,k);tip=33}
 else if(w==="hj"){r(-18,-14,48,12,"#657354");r(24,-16,9,16,"#3f4a36");r(-4,-3,14,11,m);tip=34}
 else if(w==="dmr"){r(-18,-2,14,7,w?wood:k);r(-5,-3,20,6,m);r(15,-2,26,3,k);r(41,-2.5,8,3.5,k);r(-1,-10,18,5,k);poly(g,[4,3,9,3,10,12,5,12],k);tip=49}
 else if(w==="remote"){r(2,-4,16,10,k);g.fillStyle="#7fd0c0";g.fillRect(5,-2,10,5);limb(g,[5,-4,1,-18],1.2,k);tip=18}
 if(flash){g.save();g.globalCompositeOperation="lighter";g.translate(tip+3,-1);const gr=g.createRadialGradient(4,0,1,4,0,16);gr.addColorStop(0,"#fff7d0");gr.addColorStop(.4,"#ffb33acc");gr.addColorStop(1,"#ff6a0000");g.fillStyle=gr;g.beginPath();g.arc(4,0,16,0,(Math.PI*2));g.fill();poly(g,[0,-3,24,0,0,3],"#ffe79a",false);poly(g,[1,-2,10,-10,6,0,10,10,1,2],"#ffd36b",false);g.restore()}}
const UNI={ua:{a:"#8a8357",b:"#5f6339",c:"#b0a275",vest:"#6a6441",pants:"#77714a",band:["#2f7fe0","#2f7fe0"],helm:"#6d6c45"},
 ru:{a:"#5f6a44",b:"#3f4a30",c:"#8a8a62",vest:"#4a5034",pants:"#555f3e",band:["#e8e4d8","#d9463a"],helm:"#4d5636"},
 tw:{a:"#64703f",b:"#3e4a2e",c:"#8c7c52",vest:"#56603a",pants:"#59653b",band:["#3fb8e0","#3fb8e0"],helm:"#4f5c34"},
 cn:{a:"#6d7a63",b:"#45564a",c:"#97977c",vest:"#56634f",pants:"#64715c",band:["#d9463a","#d9463a"],helm:"#5d6a55"}};
const spriteCache={};
// canvas is 150x124 design px; feet at (60,112). pose: w0..w5 walk, s stand, k kneel, p dead
function proneSprite(fac,mode,weapon,flash,px){const key="pr"+fac+mode+weapon+(flash?1:0)+"@"+px;if(spriteCache[key])return spriteCache[key];
 const c=mk(150*px,70*px),g=c.getContext("2d"),U=UNI[fac];g.scale(px,px);g.translate(70,58);g.strokeStyle="#17170f";g.lineWidth=1.6;
 const hurtP=mode!=="fire",k=mode==="crawl2"?7:0;
 limb(g,[-18,-8,-36,-4-k,-52,-3],10,U.b);limb(g,[-18,-7,-32,-6+k*.3,-49,-2],10,U.pants);limb(g,[-53,-3,-58,-6],8,"#3b2f20");limb(g,[-50,-2,-56,-2],8,"#3b2f20");
 poly(g,[-23,-14,2,-21,13,-18,11,-6,-20,-2],U.a);poly(g,[-9,-18,7,-20,9,-8,-8,-7],U.vest);
 const hx=hurtP?19:18,hy=hurtP&&mode!=="dead"?-18:mode==="dead"?-9:-22;disc(g,hx,hy+2,8,"#c49470");g.beginPath();g.arc(hx-1,hy,10,Math.PI*.95,(Math.PI*2)*1.02);g.closePath();g.fillStyle=U.helm;g.fill();g.stroke();g.fillStyle=U.band[0];g.fillRect(hx-10,hy-4,18,3);
 if(mode==="fire"){g.save();g.translate(24,-10);gun(g,weapon,flash);g.restore();limb(g,[6,-15,16,-3,31,-9],8,U.a)}
 else if(mode==="dead"){limb(g,[5,-14,17,-4,31,-3],8,U.a)}
 else{limb(g,[6,-15,-1,-25+k,-8,-13],8,U.a);limb(g,[8,-11,22,-3,33-k,-4],8,U.a)}
 if(hurtP){disc(g,-10,-10,5,"#6e120ccc");disc(g,-32,-6,3.5,"#6e120ccc");disc(g,-6,-13,2.5,"#8c1a10")}
 return spriteCache[key]=c}
function soldierSprite(fac,weapon,pose,flash,px,kit=0){const key=fac+weapon+pose+(flash?1:0)+"#"+kit+"@"+px;if(spriteCache[key])return spriteCache[key];
 const c=mk(150*px,124*px),g=c.getContext("2d"),U=UNI[fac];g.scale(px,px);g.translate(60,112);g.strokeStyle="#17170f";g.lineWidth=1.6;
 const kneel=pose==="k",walk=pose[0]==="w"?+pose[1]/6*(Math.PI*2):null,dy=kneel?20:walk!==null?-Math.abs(Math.sin(walk))*3:0;
 const hipY=-40+dy,shY=-70+dy,lean=walk!==null?7:kneel?5:2,boot=(x,y)=>limb(g,[x,y,x+9,y],8,"#3b2f20");
 const leg=(ph,col)=>{let kx,ky,fx,fy;if(kneel){if(ph){kx=19;ky=-24;fx=18;fy=-4}else{kx=-4;ky=-6;fx=-24;fy=-5}}else if(walk!==null){const s=Math.sin(walk+ph*Math.PI),co=Math.cos(walk+ph*Math.PI);fx=s*19;fy=-4-Math.max(0,co)*11;kx=s*9+5;ky=-21-Math.max(0,co)*5}else{fx=ph?11:-11;fy=-4;kx=ph?8:-4;ky=-22}
  limb(g,[0,hipY,kx,ky,fx,fy],11,col);boot(fx,fy)};
 leg(0,U.b);
 // far arm and pack
 limb(g,[lean-3,shY+4,lean+2,shY+17,lean+17,shY+13],7,U.b);
 poly(g,[-17,shY+2,-5,shY-1,-4,hipY-7,-15,hipY-5],U.b);
 leg(1,U.pants);
 poly(g,[-7,hipY+4,-10+lean,shY+2,lean-3,shY-4,lean+9,shY-1,9,hipY+3],U.a);
 poly(g,[-6,hipY-3,lean-7,shY+7,lean+8,shY+6,10,hipY-5],U.vest);
 const hx=lean+4,hy=shY-12;
 if(kit>0){poly(g,[-8,hipY-5,-7,shY+10,lean+10,shY+10,12,hipY-5],"#343a2a");for(let i=0;i<4;i++){g.fillStyle=i%2?"#817b58":"#4a5137";g.fillRect(-5+i*4,hipY-9,3.2,7)}g.fillStyle="#b4a36c";g.fillRect(-5,shY+7,4,2);g.fillRect(4,shY+7,4,2)}
 if(kit>1){g.fillStyle="#34382b";g.fillRect(hx-11,hy-1,7,2);g.fillRect(hx+4,hy-1,7,2);g.strokeStyle="#b3a36e";g.lineWidth=1;g.strokeRect(hx-11,hy-2,7,4);g.strokeRect(hx+4,hy-2,7,4);g.fillStyle="#4c5138";g.fillRect(hx-8,hy-12,16,3)}
 for(let i=0;i<3;i++)poly(g,[-1+i*4,hipY-13,3+i*4,hipY-13,3+i*4,hipY-4,-1+i*4,hipY-4],U.b);
 // head
disc(g,hx,hy+2,8.2,"#c49470");g.fillStyle="#2a2118";g.fillRect(hx+4,hy,3,2);
 g.beginPath();g.moveTo(hx-12,hy+3);g.quadraticCurveTo(hx-12,hy-13,hx+1,hy-13);g.quadraticCurveTo(hx+11,hy-12,hx+11,hy-2);g.lineTo(hx+3,hy-3);g.lineTo(hx-3,hy+5);g.closePath();g.fillStyle=U.helm;g.fill();g.stroke();
 // identification tape: helmet and arm
 g.fillStyle=U.band[0];g.fillRect(hx-10,hy-6,20,3);
 g.save();g.translate(lean+9,shY+(kneel?12:14));if(weapon==="rpg"||weapon==="javelin"||weapon==="at4"||weapon==="hj")g.translate(-2,-12);gun(g,weapon,flash);g.restore();
 limb(g,[lean+1,shY+5,lean-2,shY+20,lean+12,shY+16],8,U.a);limb(g,[lean-1,shY+10,lean-2,shY+14],8.5,U.band[1]);disc(g,lean+13,shY+16,3.6,"#3a3526");
 // camouflage and top light, painted only on the figure
 g.globalCompositeOperation="source-atop";const r=rnd(weapon.length*977+fac.charCodeAt(0));for(let i=0;i<150;i++){g.fillStyle=[U.b,U.c,U.a][i%3]+"66";g.fillRect(-20+r()*44,-88+dy+r()*76,2+r()*4,1.5+r()*3)}
 const gr=g.createLinearGradient(0,-90,0,4);gr.addColorStop(0,"#fff4cc30");gr.addColorStop(.6,"#0000");gr.addColorStop(1,"#1a120866");g.fillStyle=gr;g.fillRect(-60,-112,150,124);
 return spriteCache[key]=c}
/* vehicles, drawn in metres at true proportions. origin: ground centre, facing right */
const VEH={leo:{col:"#66704a",hull:7.7,muzzle:[7.1,2.15],top:3.0},t90:{col:"#56603c",hull:6.86,muzzle:[6.15,1.85],top:2.95},
 abrams:{col:"#5f6a45",hull:7.9,muzzle:[5.85,2.05],top:2.95},ztd:{col:"#5b6e62",hull:9.5,muzzle:[5.0,2.35],top:3.1},
 bradley:{col:"#69724b",hull:6.55,muzzle:[3.45,2.42],top:3.05},bmp:{col:"#57603f",hull:7.14,muzzle:[4.25,1.88],top:2.45},
 cm34:{col:"#576b42",hull:7.0,muzzle:[3.6,2.62],top:3.2},zbd:{col:"#5d7064",hull:9.5,muzzle:[3.5,2.4],top:3.0}};
 window.IRON_LINE_RENDER_PRIMITIVES=Object.freeze({mk,rnd,poly,limb,disc,gun,spriteCache,proneSprite,soldierSprite});
})();
