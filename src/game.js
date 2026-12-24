
"use strict";
const $=id=>document.getElementById(id),R=Math.random,uiText=(en,zh)=>((window.IRON_LINE_I18N?.getLanguage?.()||localStorage.getItem("ironLineLang")||"en")==="zh"?zh:en),clamp=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2;
function mk(w,h){const c=document.createElement("canvas");c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c}
function rnd(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function poly(g,pts,fill,stroke=true){g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fillStyle=fill;g.fill();if(stroke)g.stroke()}
function limb(g,pts,w,col){g.lineCap="round";g.lineJoin="round";for(const [lw,c] of[[w+3,"#17170f"],[w,col]]){g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.strokeStyle=c;g.lineWidth=lw;g.stroke()}}
function disc(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill()}
const UNI={ua:{a:"#8a8357",b:"#5f6339",c:"#b0a275",vest:"#6a6441",pants:"#77714a",band:["#2f7fe0","#2f7fe0"],helm:"#6d6c45"},
 ru:{a:"#5f6a44",b:"#3f4a30",c:"#8a8a62",vest:"#4a5034",pants:"#555f3e",band:["#e8e4d8","#d9463a"],helm:"#4d5636"},
 tw:{a:"#64703f",b:"#3e4a2e",c:"#8c7c52",vest:"#56603a",pants:"#59653b",band:["#3fb8e0","#3fb8e0"],helm:"#4f5c34"},
 cn:{a:"#6d7a63",b:"#45564a",c:"#97977c",vest:"#56634f",pants:"#64715c",band:["#d9463a","#d9463a"],helm:"#5d6a55"}};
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
 if(flash){g.save();g.globalCompositeOperation="lighter";g.translate(tip+3,-1);const gr=g.createRadialGradient(4,0,1,4,0,16);gr.addColorStop(0,"#fff7d0");gr.addColorStop(.4,"#ffb33acc");gr.addColorStop(1,"#ff6a0000");g.fillStyle=gr;g.beginPath();g.arc(4,0,16,0,TAU);g.fill();poly(g,[0,-3,24,0,0,3],"#ffe79a",false);poly(g,[1,-2,10,-10,6,0,10,10,1,2],"#ffd36b",false);g.restore()}}
const spriteCache={};
// canvas is 150x124 design px; feet at (60,112). pose: w0..w5 walk, s stand, k kneel, p dead
function proneSprite(fac,mode,weapon,flash,px){const key="pr"+fac+mode+weapon+(flash?1:0)+"@"+px;if(spriteCache[key])return spriteCache[key];
 const c=mk(150*px,70*px),g=c.getContext("2d"),U=UNI[fac];g.scale(px,px);g.translate(70,58);g.strokeStyle="#17170f";g.lineWidth=1.6;
 const hurtP=mode!=="fire",k=mode==="crawl2"?7:0;
 limb(g,[-18,-8,-36,-4-k,-52,-3],10,U.b);limb(g,[-18,-7,-32,-6+k*.3,-49,-2],10,U.pants);limb(g,[-53,-3,-58,-6],8,"#3b2f20");limb(g,[-50,-2,-56,-2],8,"#3b2f20");
 poly(g,[-23,-14,2,-21,13,-18,11,-6,-20,-2],U.a);poly(g,[-9,-18,7,-20,9,-8,-8,-7],U.vest);
 const hx=hurtP?19:18,hy=hurtP&&mode!=="dead"?-18:mode==="dead"?-9:-22;disc(g,hx,hy+2,8,"#c49470");g.beginPath();g.arc(hx-1,hy,10,Math.PI*.95,TAU*1.02);g.closePath();g.fillStyle=U.helm;g.fill();g.stroke();g.fillStyle=U.band[0];g.fillRect(hx-10,hy-4,18,3);
 if(mode==="fire"){g.save();g.translate(24,-10);gun(g,weapon,flash);g.restore();limb(g,[6,-15,16,-3,31,-9],8,U.a)}
 else if(mode==="dead"){limb(g,[5,-14,17,-4,31,-3],8,U.a)}
 else{limb(g,[6,-15,-1,-25+k,-8,-13],8,U.a);limb(g,[8,-11,22,-3,33-k,-4],8,U.a)}
 if(hurtP){disc(g,-10,-10,5,"#6e120ccc");disc(g,-32,-6,3.5,"#6e120ccc");disc(g,-6,-13,2.5,"#8c1a10")}
 return spriteCache[key]=c}
function soldierSprite(fac,weapon,pose,flash,px,kit=0){const key=fac+weapon+pose+(flash?1:0)+"#"+kit+"@"+px;if(spriteCache[key])return spriteCache[key];
 const c=mk(150*px,124*px),g=c.getContext("2d"),U=UNI[fac];g.scale(px,px);g.translate(60,112);g.strokeStyle="#17170f";g.lineWidth=1.6;
 const kneel=pose==="k",walk=pose[0]==="w"?+pose[1]/6*TAU:null,dy=kneel?20:walk!==null?-Math.abs(Math.sin(walk))*3:0;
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
function vehicleSprite(type,frame,flash,ppm,wreck,damage=0){const key="v"+type+frame+(flash?1:0)+(wreck?"x":"")+"d"+damage+"@"+ppm;if(spriteCache[key])return spriteCache[key];
 const V=VEH[type],c=mk(16*ppm,5*ppm),g=c.getContext("2d");g.scale(ppm,ppm);g.translate(7,4.8);g.lineJoin="round";g.strokeStyle="#15160e";g.lineWidth=.045;
 const base=V.col,dk="#3b422c",lt="#848a60",black="#1b1b15",P=(a,f)=>poly(g,a,f),box=(x,y,w,h,f)=>P([x,-y,x+w,-y,x+w,-y-h,x,-y-h],f);
 const ln=(x1,y1,x2,y2,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x1,-y1);g.lineTo(x2,-y2);g.stroke();g.strokeStyle="#15160e";g.lineWidth=.045};
 const circ=(x,y,r,col,line=true)=>{disc(g,x,-y,r,col);if(line)g.stroke()};
 const wheel=(x,y,r,tyre)=>{circ(x,y,r,tyre?"#181812":"#2b2b22");circ(x,y,r*(tyre?.56:.76),"#575b40");circ(x,y,r*.24,"#2a2c1d");for(let k=0;k<6;k++){const a=k*TAU/6+frame*.35;circ(x+Math.cos(a)*r*(tyre?.38:.5),y+Math.sin(a)*r*(tyre?.38:.5),r*.07,"#16160f",false)}};
 const tracks=(a,b,n,r)=>{ // idler front, sprocket rear, road wheels
  P([a-.1,-.95,b+.15,-.95,b+.35,-.7,b-.45,-.02,a+.5,-.02,a-.3,-.62],"#25241c");
  wheel(b,.68,.3);wheel(a,.7,.33);const s0=a+.62,s1=b-.62;for(let i=0;i<n;i++)wheel(s0+(s1-s0)*i/(n-1),r+.09,r);
  for(let x=a+.45+frame*.06;x<b-.45;x+=.18)box(x,0,.1,.08,"#5a574a")};
 const gun=(x0,y,x1,r,extractor=true)=>{P([x0,-y-r*1.25,x1,-y-r*.8,x1,-y+r*.8,x0,-y+r*1.25],"#4d5437");if(extractor){const m=x0+(x1-x0)*.55;box(m,y-r*1.7,.7,r*3.4,dk)}box(x1-.22,y-r*1.1,.22,r*2.2,black)};
 const ant=(x,y)=>ln(x,y,x-.45,Math.min(4.7,y+1.7),.025,"#1d1d18");
 const sight=(x,y,w=.42,h=.32)=>{box(x,y,w,h,dk);box(x+w*.62,y+h*.3,w*.3,h*.42,"#8fb8c0")};
 const hatchmg=(x,y)=>{box(x,y,.5,.16,dk);box(x+.1,y+.16,.45,.17,black);ln(x+.5,y+.27,x+1.35,y+.3,.06,black)};
 if(type==="leo"){tracks(-3.45,3.4,7,.35);
  P([-3.9,-1.05,-3.82,-1.68,2.55,-1.68,3.92,-1.18,3.7,-.85,-3.8,-.85],base);
  for(let i=0;i<7;i++){const x=-3.65+i*1.04;box(x,i>4?.62:.72,1.0,i>4?.64:.5,i%2?base:"#5c6641")}
  box(-3.85,1.68,1.5,.14,dk);
  gun(1.6,2.15,7.1,.1);
  P([-3.0,-1.74,-3.05,-2.5,-1.1,-2.64,.55,-2.64,2.45,-2.08,1.45,-1.68],base);
  P([.55,-2.64,2.45,-2.08,1.45,-1.68,.7,-2.1],lt);ln(-1.4,1.72,-1.4,2.6,.035,dk);box(-3.1,1.86,.75,.55,dk);
  for(let i=0;i<4;i++)ln(-3.08+i*.19,1.86,-3.08+i*.19,2.41,.03,black);
  sight(-.75,2.64,.45,.38);sight(.3,2.62,.4,.22);hatchmg(-1.8,2.63);for(let i=0;i<4;i++)ln(.05+i*.16,2.28,.2+i*.16,2.5,.09,black);ant(-2.6,2.5)}
 else if(type==="t90"){tracks(-3.05,3.0,6,.39);
  P([-3.43,-.9,-3.43,-1.4,2.4,-1.4,3.45,-.98,3.25,-.75,-3.3,-.75],base);
  box(-3.3,1.4,1.5,.17,dk);box(-4.05,1.02,.62,.55,"#4a5138");ln(-3.9,1.02,-3.9,1.57,.04,black);ln(-3.6,1.02,-3.6,1.57,.04,black);
  for(let i=0;i<6;i++){const x=-3.25+i*1.05;box(x,i>2?.7:.82,1.0,i>2?.55:.4,i>2?dk:base)}
  gun(1.2,1.83,6.15,.095);
  box(-2.55,1.58,.75,.55,dk);
  P([-1.9,-1.45,-2.05,-2.12,-.4,-2.27,.8,-2.18,1.75,-1.78,1.2,-1.42],base);
  for(let i=0;i<3;i++)P([.25+i*.45,-1.52-i*.02,.66+i*.45,-1.58,.6+i*.42,-2.02+i*.13,.22+i*.42,-2.14+i*.13],i%2?dk:"#49522f");
  sight(-.2,2.24,.42,.34);hatchmg(-1.35,2.22);for(let i=0;i<4;i++)ln(-1.75+i*.18,1.9,-1.62+i*.18,2.12,.09,black);
  for(const x of[-1.75,-.9,.45])ln(x,2.15,x,2.86,.05,black);box(-1.95,2.86,2.75,.09,"#4a4d38");for(let x=-1.85;x<.8;x+=.22)ln(x,2.86,x,2.95,.03,black);ant(-1.85,2.2)}
 else if(type==="abrams"){tracks(-3.5,3.5,7,.33);
  P([-3.95,-.95,-3.95,-1.7,-2.2,-1.72,-1.9,-1.62,2.3,-1.62,3.95,-1.12,3.7,-.82,-3.8,-.82],base);
  for(let i=0;i<7;i++)box(-3.7+i*1.05,.6,1.02,.66,i%2?base:"#57623f");
  gun(1.7,2.06,5.85,.115);
  P([-3.15,-1.72,-3.2,-2.38,-1.4,-2.5,.55,-2.47,2.05,-2.1,2.15,-1.85,1.6,-1.65,-1.8,-1.65],base);
  P([.55,-2.47,2.05,-2.1,1.55,-1.95,.45,-2.2],lt);
  box(-3.75,1.82,.6,.5,"#4a4f36");for(let i=0;i<4;i++)ln(-3.75+i*.2,1.82,-3.75+i*.2,2.32,.035,black);ln(-3.75,2.32,-3.15,2.32,.05,black);
  sight(.05,2.47,.55,.34);box(-1.45,2.5,.85,.2,dk);hatchmg(-1.3,2.7);box(-.45,2.5,.12,.5,black);for(let i=0;i<4;i++)ln(.95+i*.15,2.0,1.08+i*.15,2.18,.09,black);ant(-2.8,2.42)}
 else if(type==="ztd"||type==="zbd"){tracks(-4.0,3.7,6,.33);
  P([-4.75,-.85,-4.75,-1.9,2.7,-1.9,4.3,-1.55,4.75,-1.0,3.8,-.7,-4.6,-.7],base);
  P([3.35,-1.8,4.85,-1.25,4.95,-1.05,4.2,-1.5],lt);for(let i=0;i<6;i++)box(-4.55+i*1.35,.95,1.25,.8,i%2?base:"#53665a");box(-4.7,1.9,1.3,.2,dk);
  if(type==="ztd"){gun(.9,2.35,5.0,.09);P([-1.55,-1.9,-1.75,-2.6,-.5,-2.82,.8,-2.74,1.45,-2.3,1.1,-1.9],base);box(-2.25,2.0,.55,.55,dk);sight(-.3,2.8,.4,.3);hatchmg(-1.2,2.75)}
  else{gun(.6,2.4,3.5,.05,false);P([-1.2,-1.9,-1.25,-2.62,.55,-2.68,1.0,-2.25,.8,-1.9],base);box(-.9,2.66,.95,.22,dk);sight(.1,2.66,.36,.34);box(-1.6,2.25,.6,.22,"#444a32")}
  for(let i=0;i<4;i++)ln(.25+i*.16,2.15,.4+i*.16,2.34,.09,black);ant(-1.3,2.6)}
 else if(type==="bradley"){tracks(-2.95,2.9,6,.3);
  P([-3.27,-.8,-3.27,-2.05,1.25,-2.05,3.27,-1.38,3.2,-1.05,2.8,-.75,-3.15,-.7],base);
  for(let i=0;i<6;i++)box(-3.15+i*1.02,.72,.98,.6,i%2?base:"#5f6843");for(let i=0;i<4;i++)box(-3.0+i*.85,1.38,.8,.6,i%2?"#636d47":base);
  P([1.35,-2.01,3.2,-1.4,3.05,-1.34,1.25,-1.95],lt);box(-3.33,.95,.07,1.0,dk);
  gun(.9,2.42,3.45,.055,false);
  P([-.95,-2.05,-1.0,-2.68,.45,-2.74,1.15,-2.4,.95,-2.05],base);
  box(-1.55,2.25,1.2,.55,"#525a39");for(let i=1;i<3;i++)ln(-1.55,2.25+i*.18,-.35,2.25+i*.18,.035,black);
  sight(.0,2.72,.4,.3);box(-.8,2.72,.5,.14,dk);ant(-2.9,2.05)}
 else if(type==="bmp"){tracks(-3.2,3.05,6,.32);
  P([-3.57,-.85,-3.5,-1.55,1.7,-1.55,3.6,-1.02,2.9,-.65,-3.4,-.7],base);
  for(let i=0;i<6;i++)box(-3.35+i*1.02,.82,.98,.42,i%2?base:"#4d5636");P([1.8,-1.53,3.45,-1.06,3.3,-1.02,1.7,-1.47],lt);
  gun(.7,1.9,4.25,.105,false);ln(.8,1.7,3.6,1.7,.075,black);
  P([-1.35,-1.55,-1.15,-2.03,-.45,-2.24,.45,-2.2,1.05,-1.9,1.2,-1.55],base);
  sight(-.3,2.22,.38,.22);box(-3.3,1.55,1.3,.14,dk);for(let i=0;i<3;i++)ln(-1.0+i*.16,1.8,-.9+i*.16,1.98,.09,black);ant(-1.1,2.05)}
 else{for(const x of[-2.45,-1.05,.55,1.95])wheel(x,.62,.62,true); // CM-34 8x8
  P([-3.5,-.95,-3.5,-2.15,-3.2,-2.28,1.45,-2.28,3.5,-1.5,3.35,-1.05,2.75,-.85,2.6,-1.25,1.3,-1.25,1.1,-.9,-.2,-.9,-.4,-1.25,-1.7,-1.25,-1.9,-.9],base);
  P([1.5,-2.24,3.4,-1.52,3.25,-1.46,1.4,-2.16],lt);for(let i=0;i<4;i++)box(-3.3+i*1.1,1.45,1.0,.6,i%2?"#4f6239":base);
  gun(.65,2.62,3.6,.06,false);
  P([-.9,-2.28,-.95,-2.9,.5,-2.98,1.0,-2.6,.85,-2.28],base);box(-.75,2.95,.6,.25,dk);sight(.05,2.95,.36,.28);
  for(let i=0;i<4;i++)ln(-.65+i*.16,2.5,-.52+i*.16,2.72,.09,black);ant(-3.0,2.28)}
 g.globalCompositeOperation="source-atop";const r=rnd(Math.round(V.hull*137)+type.length);
 for(let i=0;i<30;i++){g.fillStyle=["#333b22","#8c7d50","#282e1f"][i%3]+"48";g.beginPath();g.ellipse(-V.hull/2+r()*(V.hull+2),-.7-r()*2.2,.2+r()*.65,.1+r()*.24,r()*3,0,TAU);g.fill()}
 for(let i=0;i<520;i++){g.fillStyle=r()<.5?"#1c150a50":"#d8c99a2c";g.fillRect(-V.hull/2-.8+r()*(V.hull+4),-r()*3.2,.02+r()*.05,.02+r()*.05)}
 const gr=g.createLinearGradient(0,-3,0,0);gr.addColorStop(0,"#fff2c024");gr.addColorStop(.5,"#0000");gr.addColorStop(1,"#5a452399");g.fillStyle=gr;g.fillRect(-7,-4.8,16,5);
 if(wreck){g.fillStyle="#120d08cc";g.fillRect(-7,-4.8,16,5)}
 g.globalCompositeOperation="source-over";
 // Persistent battle damage follows the vehicle's actual remaining HP.
 if(!wreck&&damage>0){
  g.save();g.globalAlpha=damage===1?.34:.58;g.fillStyle="#17130f";
  g.beginPath();g.ellipse(-1.8,-1.55,1.05,.58,-.28,0,TAU);g.fill();
  g.beginPath();g.ellipse(2.1,-1.12,.62,.38,.35,0,TAU);g.fill();
  g.strokeStyle="#d0b58a";g.lineWidth=.07;g.beginPath();g.moveTo(-2.7,-2.05);g.lineTo(-1.8,-2.55);g.lineTo(-.8,-2.28);g.stroke();
  if(damage>=2){g.globalAlpha=.78;g.strokeStyle="#211812";g.lineWidth=.12;g.beginPath();g.moveTo(-3.1,-1.2);g.lineTo(-2.35,-1.8);g.lineTo(-1.7,-1.5);g.lineTo(-.9,-2.15);g.stroke();g.fillStyle="#d65a22";g.globalAlpha=.45;g.beginPath();g.ellipse(.9,-2.1,.42,.12,-.3,0,TAU);g.fill()}
  g.restore();
 }
 if(flash){g.globalCompositeOperation="lighter";const[fx,fy]=V.muzzle,big=V.muzzle[0]>4.8?1.2:.55,f=g.createRadialGradient(fx+.3,-fy,.05,fx+.3,-fy,big);f.addColorStop(0,"#fff6c8");f.addColorStop(.4,"#ff9d2ecc");f.addColorStop(1,"#ff550000");g.fillStyle=f;g.beginPath();g.arc(fx+.3,-fy,big,0,TAU);g.fill()}
 return spriteCache[key]=c}
function drawFlag(cv,key){const g=cv.getContext("2d"),f=(c,y,h)=>{g.fillStyle=c;g.fillRect(0,y,60,h)};
 if(key==="ua"){f("#1f6fc4",0,20);f("#f2cf2e",20,20)}else if(key==="ru"){f("#eee",0,14);f("#2a4da0",14,13);f("#c8362c",27,13)}
 else{f(key==="tw"?"#c8262c":"#d8261c",0,40);g.fillStyle="#1c3a8c";if(key==="tw"){g.fillRect(0,0,30,20);disc(g,15,10,6,"#fff")}else{g.fillStyle="#ffd93a";const star=(x,y,r)=>{g.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10-TAU/4,q=i%2?r*.4:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};star(12,11,8);for(const p of[[23,4],[27,9],[27,16],[23,21]])star(p[0],p[1],2.8)}}}
/* ---------- data ---------- */
// range, dmg vs soft, vs armour, hit chance, seconds between, rounds per burst, splash, kind
const WP={rifle:{r:34,s:11,h:0,a:.52,cd:1.3,n:3,sup:5},lmg:{r:46,s:9,h:0,a:.38,cd:1.1,n:8,sup:17},pkm:{r:54,s:11,h:.5,a:.42,cd:1.15,n:11,sup:25},m2:{r:60,s:17,h:4,a:.44,cd:1.35,n:9,sup:34},
 gl:{r:32,s:22,h:6,a:.75,cd:5,n:1,sp:2.6,sup:34,k:"gl"},rpg:{r:30,s:18,h:130,a:.62,cd:7,n:1,sp:2.6,sup:30,k:"rocket"},atgm:{r:85,s:14,h:230,a:.9,cd:10,n:1,sp:2.2,sup:30,k:"missile"},
 dmr:{r:68,s:34,h:0,a:.75,cd:2.8,n:1,sup:30},fpv:{r:110,s:30,h:150,a:.75,cd:7.5,n:1,sp:2.6,sup:40,k:"fpv"},none:{r:0,s:0,h:0,a:0,cd:9,n:0},
 cannon:{r:80,s:36,h:190,a:.82,cd:4.8,n:1,sp:3.6,sup:60,k:"shell"},auto:{r:60,s:15,h:30,a:.58,cd:1.3,n:4,sup:18},gun100:{r:66,s:34,h:95,a:.76,cd:4.2,n:1,sp:3.2,sup:55,k:"shell"},coax:{r:46,s:8,h:0,a:.36,cd:1.2,n:9,sup:19}};
// member = [weapon stats, sprite weapon, label]
const M=(w,s,n)=>({w,s,n});
const SIDES={
ua:{name:"Ukraine",eng:["Sapper section",[M("rifle","ak","Sapper (leader)"),M("rifle","m4","Sapper"),M("rifle","ak","Sapper"),M("rifle","m4","Sapper")]],short:"UKRAINE",tag:"#54a8ff",fire:["155 mm artillery","HIMARS strike"],veh:{ifv:["bradley","M2 Bradley","auto"],tank:["leo","Leopard 2A6","cannon"]},
 rifle:["Infantry squad",[M("rifle","ak","AK-74 (leader)"),M("lmg","rpk","RPK-74"),M("pkm","pkm","PKM"),M("rpg","rpg","RPG-7"),M("gl","gp","AK + GP-25"),M("rifle","m4","M4 carbine")]],
 mg:["Heavy gun team",[M("m2","m2","Browning M2"),M("rifle","ak","AK-74"),M("rifle","m4","M4 carbine")]],
 at:["Javelin team",[M("atgm","javelin","FGM-148 Javelin"),M("rifle","m4","M4 carbine"),M("rifle","ak","AK-74")]],
 drone:["FPV crew",[M("fpv","remote","FPV pilot"),M("rifle","ak","AK-74"),M("rifle","m4","M4 carbine")]],sniper:["Sniper pair",[M("dmr","dmr","Sniper rifle"),M("rifle","m4","Spotter M4")]]},
ru:{name:"Russia",eng:["Sapper section",[M("rifle","ak","Sapper (leader)"),M("rifle","ak","Sapper"),M("rifle","ak","Sapper"),M("rifle","ak","Sapper")]],short:"RUSSIA",tag:"#ff6b52",fire:["152 mm artillery","FAB glide bomb"],veh:{ifv:["bmp","BMP-3","gun100"],tank:["t90","T-90M","cannon"]},
 rifle:["Motor rifle squad",[M("rifle","ak","AK-12 (leader)"),M("lmg","rpk","RPK-74"),M("pkm","pkm","PKM"),M("rpg","rpg","RPG-7V"),M("gl","gp","AK + GP-25"),M("rifle","ak","AK-74M")]],
 mg:["PKM team",[M("pkm","pkm","PKM"),M("pkm","pkm","PKM"),M("rifle","ak","AK-74M")]],
 at:["Kornet team",[M("atgm","kornet","9M133 Kornet"),M("rifle","ak","AK-74M"),M("rifle","ak","AK-74M")]],
 drone:["FPV crew",[M("fpv","remote","FPV pilot"),M("rifle","ak","AK-74M"),M("rifle","ak","AK-12")]],sniper:["Marksman pair",[M("dmr","dmr","SVD"),M("rifle","ak","AK-74M")]]},
tw:{name:"Taiwan (ROC)",eng:["Engineer section",[M("rifle","t91","Sapper (leader)"),M("rifle","t91","Sapper"),M("rifle","t91","Sapper"),M("rifle","t91","Sapper")]],short:"TAIWAN",tag:"#4fd2f0",fire:["155 mm artillery","HIMARS strike"],veh:{ifv:["cm34","CM-34 Clouded Leopard","auto"],tank:["abrams","M1A2T Abrams","cannon"]},
 rifle:["Infantry squad",[M("rifle","t91","T91 (leader)"),M("lmg","lmg","T75 SAW"),M("lmg","lmg","T75 SAW"),M("rpg","at4","Kestrel rocket"),M("gl","t85","T91 + T85"),M("rifle","t91","T91")]],
 mg:["T74 gun team",[M("pkm","pkm","T74 GPMG"),M("pkm","pkm","T74 GPMG"),M("rifle","t91","T91")]],
 at:["Javelin team",[M("atgm","javelin","FGM-148 Javelin"),M("rifle","t91","T91"),M("rifle","t91","T91")]],
 drone:["Drone crew",[M("fpv","remote","FPV pilot"),M("rifle","t91","T91"),M("rifle","t91","T91")]],sniper:["Sniper pair",[M("dmr","dmr","Sniper rifle"),M("rifle","t91","Spotter T91")]]},
cn:{name:"China (PLA)",eng:["Engineer section",[M("rifle","qbz","Sapper (leader)"),M("rifle","qbz","Sapper"),M("rifle","qbz","Sapper"),M("rifle","qbz","Sapper")]],short:"CHINA",tag:"#ff6b52",fire:["Naval gunfire","PHL-16 rockets"],veh:{ifv:["zbd","ZBD-05 amphibious IFV","auto"],tank:["ztd","ZTD-05 assault gun","gun100"]},
 rifle:["Amphibious squad",[M("rifle","qbz","QBZ-191 (leader)"),M("lmg","lmg","QJB-201"),M("lmg","lmg","QJB-201"),M("rpg","at4","PF-89 rocket"),M("dmr","dmr","QBU-191"),M("rifle","qbz","QBZ-191"),M("rifle","qbz","QBZ-191")]],
 mg:["QJY-201 team",[M("pkm","pkm","QJY-201"),M("pkm","pkm","QJY-201"),M("rifle","qbz","QBZ-191")]],
 at:["HJ-12 team",[M("atgm","hj","HJ-12"),M("rifle","qbz","QBZ-191"),M("rifle","qbz","QBZ-191")]],
 drone:["Drone crew",[M("fpv","remote","FPV pilot"),M("rifle","qbz","QBZ-191"),M("rifle","qbz","QBZ-191")]],sniper:["Sniper pair",[M("dmr","dmr","QBU-202"),M("rifle","qbz","QBZ-191")]]}};
const KINDS={rifle:{cost:100,cd:5},mg:{cost:120,cd:8},eng:{cost:110,cd:10},at:{cost:150,cd:10},drone:{cost:180,cd:15},sniper:{cost:100,cd:11,price:300},ifv:{cost:300,cd:20,price:500,armor:1,hp:420},tank:{cost:460,cd:30,price:900,armor:1,hp:750}};
const KEYS=Object.keys(KINDS);
const COVER={trench:{n:"Trench",dmg:.3,acc:1.15},bags:{n:"Sandbags",dmg:.45,acc:1.12},wall:{n:"Ruined wall",dmg:.5,acc:1.08},ruin:{n:"Collapsed building",dmg:.48,acc:1.1},logs:{n:"Log barricade",dmg:.55,acc:1.08},crater:{n:"Shell crater",dmg:.65,acc:1},teeth:{n:"Concrete blocks",dmg:.55,acc:1.05}};
const unitName=(S,k)=>KINDS[k].armor?S.veh[k][1]:S[k][0];
const unitDisplayName=(S,k)=>{const zh={rifle:"步槍班",mg:"重機槍組",eng:"戰鬥工兵組",at:"反裝甲組",drone:"無人機組",sniper:"偵察／狙擊組",ifv:"步兵戰車",tank:"主戰車"};return uiText(unitName(S,k),zh[k]||unitName(S,k))};
const THEATRES={
 donbas:{name:"Eastern Ukraine",sub:"Trenches, mud and a ruined village",sides:["ua","ru"],brief:"Russia launched its full-scale invasion of Ukraine on 24 February 2022. Drones, artillery, mines and trench lines now shape much of the front. This battle and map are fictional."},
 taiwan:{name:"Taiwan coast",sub:"Hypothetical beach landing",sides:["tw","cn"],brief:"HYPOTHETICAL. China has not invaded Taiwan. China claims the island; Taiwan governs itself. This imagines an amphibious landing against beach defences."}};
const MODES={defend:["Defend","Hold 5 waves, then counter-attack"],skirmish:["Skirmish","Even fight against the bot"],pvp:["2 players","Same screen"]};
let save={coins:1000,own:[]};
try{const s=JSON.parse(localStorage.getItem("ironline"));if(s&&Array.isArray(s.own))save=s}catch(e){}
const persist=()=>{try{localStorage.setItem("ironline",JSON.stringify(save))}catch(e){}};
const pick={theatre:"donbas",side:0,mode:"defend"};
function icon(fac,k,w,h){const c=mk(w*2,h*2),g=c.getContext("2d");g.scale(2,2);const S=SIDES[fac];
 if(k[0]==="f"){const gr=g.createRadialGradient(w/2,h*.75,2,w/2,h*.7,h*.6);gr.addColorStop(0,"#ffe9a0");gr.addColorStop(.5,"#e0701f");gr.addColorStop(1,"#0000");g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle="#111";
  for(let i=0;i<(k==="fire0"?3:1);i++){g.save();g.translate(w/2+(k==="fire0"?(i-1)*13:0),h*.36+(i%2)*6);g.rotate(.5);const s=k==="fire0"?1:1.7;g.scale(s,s);poly(g,[-4,-12,4,-12,4,4,0,12,-4,4],"#3d4128");poly(g,[-4,-12,-8,-16,8,-16,4,-12],"#22241a");g.restore()}}
 else if(KINDS[k].armor){const m=w/(k==="tank"?11.6:8.4),V=VEH[S.veh[k][0]],mid=(V.muzzle[0]-V.hull/2)/2;g.drawImage(vehicleSprite(S.veh[k][0],0,false,32),w/2-(7+mid)*m,h-3-4.8*m,16*m,5*m)}
 else{const list=S[k][1],s=h/82;const two=k==="rifle"?[list[2],list[0]]:[list[1],list[0]];two.forEach((m,i)=>g.drawImage(soldierSprite(fac,m.s,i?"k":"s",false,1),w*(i?.56:.3)-60*s,h+(i?3:8)-112*s,150*s,124*s))}
 return c}
function chips(el,list,cur,set){el.innerHTML="";for(const [k,t,s] of list){const b=document.createElement("button");b.innerHTML="<b>"+t+"</b><small>"+s+"</small>";b.className=k===cur?"on":"";b.onclick=()=>{set(k);menu()};el.appendChild(b)}}
function menu(){campMenu();const T=THEATRES[pick.theatre];
 chips($("mTheatre"),Object.entries(THEATRES).map(([k,v])=>[k,v.name,v.sub]),pick.theatre,k=>pick.theatre=k);
 chips($("mSide"),T.sides.map((k,i)=>[i,SIDES[k].name,i?"Holds the right flank":"Holds the left flank"]),pick.side,k=>pick.side=k);
 chips($("mMode"),Object.entries(MODES).map(([k,v])=>[k,v[0],v[1]]),pick.mode,k=>pick.mode=k);
 $("brief").textContent=T.brief;$("coins").textContent=save.coins;
 const f=T.sides[pick.side],S=SIDES[f],sh=$("shop");sh.innerHTML="";
 KEYS.forEach(k=>{const K=KINDS[k];if(!K.price)return;const own=save.own.includes(k),b=document.createElement("button"),ic=icon(f,k,150,56);
  b.appendChild(ic);b.insertAdjacentHTML("beforeend","<b>"+unitName(S,k)+"</b><small>"+(own?"Unlocked ✓":"Unlock · "+K.price+" coins")+"</small>");b.disabled=own||save.coins<K.price;
  b.onclick=()=>{save.coins-=K.price;save.own.push(k);persist();menu()};sh.appendChild(b)})}
/* ---------- audio ---------- */
let ac=null,mute=false,lastSnd=0;const noise={};
function snd(freq,dur,vol){if(mute||!ac)return;const key=dur;if(!noise[key]){const n=ac.sampleRate*dur|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(R()*2-1)*Math.pow(1-i/n,4);noise[key]=b}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise[key];f.type="lowpass";f.frequency.value=freq*(.8+R()*.4);g.gain.value=vol;s.connect(f);f.connect(g);g.connect(ac.destination);s.start()}
/* ---------- world ---------- */
const LEN=260,LANES=[9,21,33],DEPTH=40,X0=-32,X1=LEN+32,PPM=2.05,FRONT=72;
let G=null,cam={x:30,shake:0},W=0,H=0,DPR=1,S=10,U=10,TOP=0,SKY=0,bg=null,bgx=null,grain=null;
const cv=$("c"),cx=cv.getContext("2d"),sx=x=>(x-cam.x)*S+W/2,sy=y=>TOP+(y-cam.y)*S;
let zoom=1,BGS=1;cam.y=0;
function layout(){DPR=window.IRON_LINE_PERF?.getDpr?.()||Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;
 const short=H<520,hud=short?54:(G&&G.mode==="pvp"?160:76),dock=short?84:168;SKY=G&&G.camp?(short?46:112):(short?26:58);TOP=hud+SKY;
 const fit=(H-TOP-dock)/DEPTH;S=Math.min(fit,W/(W>H?84:46))*zoom;const extra=H-TOP-dock-DEPTH*S;if(extra>0){const d=Math.min(90,extra*.5);SKY+=d;TOP+=d}U=S*.82;cam.dock=dock;clampY();if(G){paint();cam.x=clampCam(cam.x)}}
const viewH=()=>(H-TOP-cam.dock)/S;
function clampY(){cam.y=clamp(cam.y,0,Math.max(0,DEPTH-viewH()))}
function setZoom(z){const old=zoom;zoom=clamp(z,.6,2.2);if(zoom===old)return;layout()}
addEventListener("resize",layout);
const spanW=()=>W/S;
const clampCam=x=>spanW()>=LEN+40?LEN/2:clamp(x,spanW()/2-20,LEN+20-spanW()/2);
function buildMap(t){const r=rnd(t==="donbas"?71:33);G.covers=[];G.props=[];G.wire=[];if(G.camp)return campMap();
 const cover=(type,x,lane)=>G.covers.push({type,x,lane,id:G.covers.length});
 for(const x of[FRONT,LEN-FRONT])[0,1,2].forEach(l=>cover("trench",x,l));
 const types=t==="donbas"?["bags","wall","crater","logs","ruin"]:["bags","teeth","crater","logs","ruin"];
 [0,1,2].forEach(l=>{for(const bx of[20,46,96,114,130,146,164,214,240]){if(t==="taiwan"&&bx>236)continue;cover(types[r()*5|0],bx+(r()-.5)*7,l)}});
 G.nextCover=G.covers.length;
 for(const x of[84,104,122,138,156,176])for(let l=0;l<3;l++)if(r()<.45)G.wire.push({x:x+(r()-.5)*3,lane:l});}
/* paint the whole battlefield once, then stamp scars onto it as the fight goes on */
function paint(){if(G.camp)return paintCamp();const t=G.theatre,r=rnd(t==="donbas"?5:9),ww=(X1-X0)*S,MW=X1-X0,hh=SKY+Math.max(DEPTH+2,viewH()+cam.dock/S+2)*S;BGS=Math.min(DPR,Math.sqrt(11e6/(ww*hh)),16000/ww);bg=mk(ww*BGS,hh*BGS);const g=bg.getContext("2d");bgx=g;g.scale(BGS,BGS);g.translate(-X0*S,SKY);
 const X=x=>x*S,Y=y=>y*S,blot=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(X(x),Y(y),a*S,b*S,(r()-.5)*.6,0,TAU);g.fill()};
 const sky=g.createLinearGradient(0,-SKY,0,0);sky.addColorStop(0,"#7f878a");sky.addColorStop(1,"#cfc9b4");g.fillStyle=sky;g.fillRect(X(X0),-SKY,ww,SKY+2);
 for(let i=0;i<130;i++)blot(X0+r()*MW,-(.2+r()*.8)*SKY/S,3+r()*9,.5+r()*1.4,r()<.5?"#e4ded022":"#4d4f4c22");
 // far ridge, dead trees, ruins
 const ridge=(base,amp,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(X(X0),Y(1));for(let x=X0;x<=X1;x+=4)g.lineTo(X(x),-base-amp*(Math.sin(x*.13+base)*.5+r()*.5));g.lineTo(X(X1),Y(1));g.fill()};
 ridge(SKY*.34,SKY*.2,"#8d917f");ridge(SKY*.12,SKY*.14,t==="donbas"?"#696448":"#55644a");
 for(let x=X0;x<X1;x+=2.5+r()*7){const px=X(x),hgt=SKY*(.25+r()*.55);
  if(r()<.3){g.fillStyle=r()<.5?"#6f675a":"#5d574d";g.beginPath();g.moveTo(px,4);g.lineTo(px,-hgt);g.lineTo(px+S*1.2,-hgt*1.15);g.lineTo(px+S*2,-hgt*.7);g.lineTo(px+S*3.6,-hgt*.8);g.lineTo(px+S*3.6,4);g.fill();g.fillStyle="#26231d";for(let i=0;i<3;i++)g.fillRect(px+S*(.4+i),-hgt*.55,S*.5,SKY*.14)}
  else{g.strokeStyle="#38311f";g.lineCap="round";g.lineWidth=Math.max(1.5,S*.28);g.beginPath();g.moveTo(px,3);g.lineTo(px+(r()-.5)*4,-hgt);g.stroke();g.lineWidth=1.2;for(let i=0;i<4;i++){const y=-hgt*(.4+r()*.6);g.beginPath();g.moveTo(px,y);g.lineTo(px+(r()-.5)*S*3,y-r()*S*2);g.stroke()}}}
 // ground
 const deep=DEPTH+(hh-SKY)/S-DEPTH+2,gr=g.createLinearGradient(0,0,0,Y(deep));
 if(t==="donbas"){gr.addColorStop(0,"#85805c");gr.addColorStop(.25,"#685b3f");gr.addColorStop(1,"#3f3626")}else{gr.addColorStop(0,"#b9ab86");gr.addColorStop(.4,"#a89871");gr.addColorStop(1,"#7a6c4e")}
 g.fillStyle=gr;g.fillRect(X(X0),0,ww,Y(deep));
 const cols=t==="donbas"?["#2b231655","#8d845a44","#59603455","#a3977033","#1d171055"]:["#6e5f4038","#e0d3ab44","#8c855a33","#564a3233","#f0e6c433"];
 for(let i=0;i<900;i++)blot(X0+r()*MW,r()*deep,.6+r()*3.2,.25+r()*1.1,cols[r()*5|0]);
 for(let i=0;i<15000;i++){g.fillStyle=r()<.55?"#17120a50":"#ddd2a838";g.fillRect(X(X0+r()*MW),Y(r()*deep),1+r()*2,1+r())}
 g.lineWidth=1;for(let i=0;i<1600;i++){const x=X(X0+r()*MW),y=Y(r()*deep);g.strokeStyle=t==="donbas"?"#77773f88":"#7c7a4a55";for(let k=0;k<4;k++){g.beginPath();g.moveTo(x+k*2,y);g.lineTo(x+k*3-3,y-3-r()*4);g.stroke()}}
 if(t==="taiwan"){const e=LEN-9,sea=g.createLinearGradient(X(e),0,X(e+16),0);sea.addColorStop(0,"#7d8c85");sea.addColorStop(1,"#3d5560");g.fillStyle=sea;g.beginPath();g.moveTo(X(e+2),0);for(let y=0;y<=deep;y+=2)g.lineTo(X(e+Math.sin(y*.5)*1.4+r()),Y(y));g.lineTo(X(X1),Y(deep));g.lineTo(X(X1),0);g.fill();for(let i=0;i<160;i++)blot(e+r()*40,r()*deep,.4+r()*2,.08,"#e8eee866")}
 for(let i=0;i<140;i++)crater(g,X0+r()*(t==="taiwan"?MW-44:MW),r()*deep,.5+r()*1.7);
 for(let i=0;i<280;i++){const x=X(X0+r()*MW),y=Y(r()*deep);g.fillStyle=r()<.5?"#2f2a1e":"#77705a";g.fillRect(x,y,2+r()*S*.6,1+r()*S*.22)}
 // trenches run across all lanes
 for(const c of G.covers){if(c.type==="trench"&&!c.dug&&c.lane===0)trench(g,c.x,r,deep);if(c.dug)trench(g,c.x,rnd(c.id*31+5),deep,LANES[c.lane]-6,LANES[c.lane]+6);if(c.type==="crater")crater(g,c.x,LANES[c.lane],3)}
 // grain tile
 grain=mk(128,128);const n=grain.getContext("2d");for(let i=0;i<2600;i++){n.fillStyle=R()<.5?"#0000001e":"#ffffff14";n.fillRect(R()*128,R()*128,1,1)}
 for(const c of G.scars||[])crater(g,c.x,c.y,c.r);for(const b of G.blood||[])stain(g,b)}
function crater(g,x,y,rad){const X=x*S,Y=y*S,R0=rad*S;g.save();g.translate(X,Y);g.scale(1,.48);
 let gr=g.createRadialGradient(0,0,R0*.5,0,0,R0*1.5);gr.addColorStop(0,"#00000000");gr.addColorStop(.3,"#a1916a88");gr.addColorStop(1,"#a1916a00");g.fillStyle=gr;g.beginPath();g.arc(0,0,R0*1.5,0,TAU);g.fill();
 gr=g.createRadialGradient(0,-R0*.3,R0*.1,0,0,R0);gr.addColorStop(0,"#120e08ee");gr.addColorStop(.75,"#2c2416cc");gr.addColorStop(1,"#4a3d2600");g.fillStyle=gr;g.beginPath();g.arc(0,0,R0,0,TAU);g.fill();g.restore()}
function trench(g,x,r,deep,y0=.5,y1=deep){const X=v=>v*S,path=off=>{g.beginPath();for(let y=y0,i=0;y<=y1;y+=2.5,i++){const px=X(x+off+(i%4<2?-.35:.35));i?g.lineTo(px,X(y)):g.moveTo(px,X(y))}};
 g.lineJoin="round";g.lineCap="round";path(0);g.strokeStyle="#8d7c55";g.lineWidth=S*4.6;g.stroke();path(0);g.strokeStyle="#4a3b24";g.lineWidth=S*3.4;g.stroke();path(-.2);g.strokeStyle="#161009";g.lineWidth=S*2.4;g.stroke();
 for(let y=y0+.5;y<y1;y+=1.1){g.fillStyle=r()<.5?"#6c5230":"#55401f";g.fillRect(X(x+.75),X(y),X(.55),X(.9));g.fillStyle="#2b2113";g.fillRect(X(x+.75),X(y+.9),X(.55),X(.18))}
 for(let y=y0+.5;y<y1;y+=.95)for(const o of[-2.2,1.9]){if(r()<.25)continue;g.fillStyle=r()<.5?"#9c8a60":"#857450";g.strokeStyle="#2e2515";g.lineWidth=1;g.beginPath();g.ellipse(X(x+o+(r()-.5)*.3),X(y),X(.55),X(.4),(r()-.5)*.5,0,TAU);g.fill();g.stroke()}}
/* ---------- game ---------- */
let decks=[null,null],toastT;
function toast(t,ms=1800,kind=""){const e=$("toast");e.classList.toggle("assault",kind==="assault");e.textContent=t;e.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>{e.style.opacity=0;e.classList.remove("assault")},ms)}

/* ---------- faction chatter: subtitle-first voice layer ---------- */
const VOICE_LINES={
 ua:{
  idle:[
   ["I wish there was no war.","Якби ж не було війни…","如果沒有戰爭就好了。","family"],
   ["I wonder if the kids are asleep.","Цікаво, чи діти вже сплять.","不知道孩子們睡了沒有。","family"],
   ["My wife said she'd keep the light on.","Дружина сказала, що залишить світло.","老婆說她會留一盞燈。","family"],
   ["I haven't called my mother in days.","Я кілька днів не дзвонив матері.","我已經好幾天沒打給媽媽了。","family"],
   ["When this is over, we're going to the sea.","Коли все закінчиться, поїдемо до моря.","等一切結束，我要帶家人去海邊。","hope"],
   ["I used to complain about my boring job.","Раніше я скаржився на нудну роботу.","以前我還嫌自己的工作沉悶。","reflection"],
   ["This coffee tastes like burnt rubber.","Ця кава на смак як палена гума.","這咖啡喝起來像燒焦的橡膠。","banter"],
   ["You still owe me that beer.","Ти ще винен мені пиво.","你仲欠我一杯啤酒。","banter"]
  ],
  contact:[["Contact! Front!","Контакт! Попереду!","接敵！正前方！"],["Enemy infantry ahead!","Ворожа піхота попереду!","前方發現敵軍步兵！"],["Taking fire! Get down!","Під обстрілом! Лягай!","受到攻擊！趴下！"]],
  stress:[["Fuck! Keep your heads down!","Бляха! Не висовуйтесь!","幹！不要探頭！"],["We're pinned here!","Нас притиснули!","我們被火力壓住了！"],["Where is our support?","Де наша підтримка?","我們的支援在哪裡？"]],
  wounded:[["Medic! I'm hit!","Медик! Мене поранено!","醫護兵！我中槍了！"],["Help me! I can't move!","Допоможіть! Я не можу рухатись!","救我！我動不了！"]],
  assault:[["Forward! For Ukraine!","Вперед! За Україну!","前進！為了烏克蘭！"],["Move! Move!","Рушай! Рушай!","前進！前進！"]]
 },
 ru:{
  idle:[
   ["I just want to go home.","Я просто хочу домой.","我只想回家。","family"],
   ["My boy should be starting school soon.","Мой сын скоро пойдёт в школу.","我兒子快要上學了。","family"],
   ["I promised my mother I'd come back.","Я обещал матери вернуться.","我答應過媽媽會回去。","family"],
   ["I miss my wife. That's all.","Я скучаю по жене. Вот и всё.","我想我老婆了，就這樣。","family"],
   ["They said three days. Remember?","Говорили, три дня. Помнишь?","他們當初說三天，記得嗎？","cynic"],
   ["One more washing machine and I'm rich.","Ещё одна стиральная машина — и я богат.","再搶一部洗衣機，我就發達了。","looter"],
   ["Forget medals. I want a refrigerator.","К чёрту медали. Мне нужен холодильник.","勳章見鬼去吧，我想要一部雪櫃。","looter"],
   ["This tea tastes like mud.","Чай на вкус как грязь.","這茶喝起來像泥水。","banter"],
   ["Shoigu promised we'd be home by now.","Шойгу обещал, что мы уже будем дома.","紹伊古說我們現在應該已經到家了。","cynic"]
  ],
  contact:[["Contact! Front!","Контакт! Впереди!","接敵！正前方！"],["Enemy infantry!","Вражеская пехота!","敵軍步兵！"],["We're taking fire!","По нам ведут огонь!","我們正在挨打！"]],
  stress:[["Cyka blyat! Take cover!","Сука блядь! В укрытие!","Cyka blyat！找掩護！"],["Where the hell is our ammunition?","Где, чёрт возьми, боеприпасы?","彈藥到底在哪裡？"],["They left us here!","Нас здесь бросили!","他們把我們丟在這裡！"]],
  wounded:[["Medic! I'm hit!","Медик! Я ранен!","醫護兵！我中槍了！"],["Help! Don't leave me!","Помогите! Не бросайте меня!","救命！不要丟下我！"]],
  assault:[["Ура! Forward!","Ура! Вперёд!","烏拉！前進！"],["Move! For the Motherland!","Вперёд! За Родину!","前進！為了祖國！"]]
 },
 tw:{
  idle:[["When can we finally get some rest?","靠北，什麼時候才能休息？"],["Leave is for taking the family on a trip.","休假一定要帶家人去旅行。"],["Mum keeps asking when I am coming home.","我媽又問我什麼時候回家。"],["This coffee is bloody awful.","這咖啡有夠難喝。"],["When this is over, I just want a proper night's sleep.","等這一切結束，我想好好睡一覺。"],["My girlfriend told me to come back in one piece.","我女朋友叫我一定要平安回去。"],["I used to complain about ordinary life. Now I miss it.","以前覺得日常生活很煩，現在反而很想念。"]],
  contact:[["Contact! Enemy ahead!","接觸！前方有敵軍！"],["Enemy spotted!","注意！敵人出現！"],["Damn it, we are taking fire!","靠北！受到攻擊！"]],
  stress:[["幹你娘! Get to cover!","姦恁娘！找掩護！"],["Shit! Incoming fire is heavy!","幹！火力太猛了！"],["Where is our support?","支援在哪裡？"]],
  wounded:[["Medic! I'm hit!","衛生兵！我中彈了！"],["Help! I'm wounded!","救我！我受傷了！"]],
  assault:[["Charge! Hold the line!","衝啊！守住陣地！"],["Move! Move! Move!","上！上！上！"]]
 },
 cn:{
  idle:[["I wonder when I can go home.","不知道什麼時候才能回家。"],["Mum keeps asking when I will find a girlfriend.","我媽又催我找女朋友了。"],["I will visit home as soon as I get leave.","等休假一定要回去看看。"],["This place is no place to live.","這地方真不是人待的。"],["I just want a quiet, ordinary life.","我只想安安穩穩過日子。"]],
  contact:[["Enemy contact!","發現敵情！"],["Enemy ahead!","前方有敵人！"],["Take cover!","注意隱蔽！"]],
  stress:[["Fuck! Get down!","我操！快找掩護！"],["Where is the ammunition?","彈藥呢？彈藥在哪裡？"],["Where the hell is our support?","支援到底在哪裡？"]],
  wounded:[["Medic! I'm wounded!","衛生員！我受傷了！"],["Help! I've been hit!","救命！我中彈了！"]],
  assault:[["Advance! Keep moving!","衝鋒！跟上！"],["Everyone forward!","全體前進！"]]
 }};
function voiceFaction(p){const k=G.P[p].key;return VOICE_LINES[k]||VOICE_LINES.ua}
function voiceSay(p,kind,unit){
 const pack=voiceFaction(p),pool=pack[kind];if(!pool||!pool.length)return;
 const lang=window.IRON_LINE_I18N?.getLanguage?.()||(localStorage.getItem("ironLineLang")||"en");
 let line=pool[Math.floor(R()*pool.length)];
 if(kind==="idle"&&G.camp&&unit){
  const member=unit.m.find(m=>m.rid),C=campSave(),record=member&&C.roster.concat(G.recs||[]).find(r=>r.id===member.rid);
  if(record){ensureSoldierRecord(record);const memory=record.memory,thought={
   family:["I keep thinking about home.","我一直在想家。"],
   veteran:["Another day. Keep the others alive.","又一天過去了，先照顧好身邊的人。"],
   young:["I wonder when I can go home.","不知道何時才能回家。"],
   cynic:["Another order… hope supplies actually arrive.","又一份命令……希望這次真的有補給。"],
   patriot:["We are defending our home.","我們正在保衛自己的家園。"],
   joker:["When this is over, I am taking a long holiday.","戰爭結束後，我要放個長假。"]
  };const chosen=thought[record.personality]||thought.family;let en=chosen[0],zh=chosen[1];
   if(memory.comradesLost>0){en="I won't forget the ones who never made it home.";zh="我不會忘記那些再也沒能回家的人。"}
   else if(memory.wounds>0){en="I've been wounded. Still here.";zh="我受過傷，但我還在這裡。"}
   else if(memory.deployments>1){en="Back at the front again. This time, stay sharp.";zh="又一次回到前線。這次要更加小心。"}
   line=[en,"",zh];
  }
 }
 const textLine=Array.isArray(line)?(lang==="zh"?(line.length>=3?(line[2]||line[0]):(line[1]||line[0])):line[0]):line;
 if(kind==="assault"){
  const cultural=G.P[p].key==="ru"?"УРА!":G.P[p].key==="ua"?"ВПЕРЕД!":"";
  toast((cultural?cultural+"  ·  ":"")+(lang==="zh"?(line.length>=3?(line[2]||line[0]):(line[1]||line[0])):line[0]),2600,"assault");return;
 }
 if(kind==="wounded"){const casualty=G.cas[G.cas.length-1];if(casualty&&casualty.p===p){say(casualty,textLine,2.8);return;}}
 const speaker=unit&&unit.m.find(m=>m.hp>0);
 if(speaker){say(speaker,textLine,kind==="idle"?3.6:2.8);return;}
 toast(textLine,kind==="idle"?3600:2800);
}
function voiceTick(dt){
 if(!G||G.over||G.pause)return;
 G.voice=G.voice||{idle:8+R()*5,contact:false,cas:0,stress:0};
 const v=G.voice;v.idle-=dt;v.stress-=dt;
 const live=G.U.filter(u=>u.m.some(m=>m.hp>0));
 const near=live.some(a=>live.some(b=>a.p!==b.p&&a.lane===b.lane&&Math.abs(a.x-b.x)<27));
 const wounded=G.cas.length;
 if(wounded>v.cas){const c=G.cas[G.cas.length-1];voiceSay(c?c.p:G.me,"wounded");v.cas=wounded;v.idle=Math.max(v.idle,5);return}
 if(near&&!v.contact){const u=live.find(a=>live.some(b=>a.p!==b.p&&a.lane===b.lane&&Math.abs(a.x-b.x)<27));if(u)voiceSay(u.p,"contact",u);v.contact=true;v.idle=Math.max(v.idle,5);return}
 if(!near)v.contact=false;
 const pinned=live.some(u=>u.m.some(m=>m.hp>0&&(m.pin||0)>55));
 if(pinned&&v.stress<=0){const u=live.find(x=>x.m.some(m=>m.hp>0&&(m.pin||0)>55));if(u){voiceSay(u.p,"stress",u);v.stress=12;return}}
 if(!near&&!G.deploy&&v.idle<=0&&live.length){const u=live[Math.floor(R()*live.length)];voiceSay(u.p,"idle",u);v.idle=10+R()*12}
}

function start(){const T=THEATRES[pick.theatre],mode=pick.mode,me=mode==="pvp"?0:pick.side;
 const side=i=>({key:T.sides[i],D:SIDES[T.sides[i]],morale:100,sup:mode==="pvp"?320:300,cd:{},up:{},xp:0,pts:0,dir:i?-1:1});
 G={t:0,mode,me,theatre:pick.theatre,P:[side(0),side(1)],U:[],fx:[],shots:[],bombs:[],scars:[],armed:[null,null],sel:null,over:false,pause:false,wave:0,waveT:10,counter:false,uid:0,ai:3,cas:[],mines:[],blood:[],saved:[0,0],voice:{idle:8+R()*5,contact:false,cas:0,stress:0}};
 buildMap(pick.theatre);layout();cam.y=0;cam.x=clampCam(me?LEN-FRONT:FRONT);
 hideScreens();$("end").style.display="none";$("hud").style.display="block";$("upg").style.display="none";$("dock2").style.display=mode==="pvp"?"block":"none";$("pause").textContent="Pause";
 $("n1").textContent=G.P[0].D.short;$("n2").textContent=G.P[1].D.short;drawFlag($("f1"),G.P[0].key);drawFlag($("f2"),G.P[1].key);
 decks=[null,null];deck(me,$("cards"));if(mode==="pvp")deck(1,$("cards2"));panel();
 // opening positions: one squad already in each front trench
 const tx=G.covers.filter(c=>c.type==="trench");[0,1].forEach(p=>{if(mode==="defend"&&p!==me)return;const c=tx.find(c=>c.lane===1&&(p?c.x>LEN/2:c.x<LEN/2)),u=spawn(p,"rifle",1,true,c.x);dig(u,c);u.m.forEach(m=>{const q=slot(u,m,u.m.indexOf(m));m.x=q.x;m.y=q.y})});
 toast(mode==="defend"?"MAN THE TRENCHES":"FIGHT!");
 try{ac=ac||new AudioContext();ac.resume()}catch(e){}}
function deck(p,el){el.innerHTML="";const P=G.P[p],list=[];
 (G.camp?G.M.units.concat(G.bmd?["ifv"]:[]):KEYS).forEach(k=>{if(!G.camp&&KINDS[k].price&&!save.own.includes(k)&&G.mode!=="pvp")return;list.push({k,name:unitDisplayName(P.D,k),cost:G.camp&&k==="ifv"?0:KINDS[k].cost})});
 P.D.fire.forEach((n,i)=>(!G.camp||G.M.fires.includes(i))&&list.push({k:"fire"+i,name:n,cost:i?350:220}));
 for(const c of list){const b=document.createElement("button");b.className="card";b.title=c.name;b.appendChild(icon(G.camp&&c.k==="ifv"?"ru":P.key,c.k,80,46));b.insertAdjacentHTML("beforeend","<span>"+c.name+"</span><em>"+c.cost+"</em><u></u>");
  b.onclick=()=>{G.armed[p]=G.armed[p]===c.k?null:c.k;if(G.armed[p])toast(c.k[0]==="f"?"TAP THE TARGET":"TAP A LANE",900)};el.appendChild(b);c.el=b}
 decks[p]=list}
function spawn(p,k,lane,free,at){const P=G.P[p],K=KINDS[k];if(!free){if(P.sup<K.cost||P.cd[k]>0)return null;P.sup-=K.cost;P.cd[k]=K.cd}
 const x=at!==undefined?at:(P.dir>0?(G.camp&&G.spawnX!==undefined?G.spawnX:12):LEN-12),u={id:++G.uid,p,k,K,lane,x,m:[],order:"adv",cover:null,skip:new Set(),charge:false,botT:0,mines:k==="eng"?2:0};
 const add=(o)=>u.m.push(Object.assign({x:x-P.dir*R()*3,pin:0,y:LANES[lane]+(R()-.5)*3,cool:R()*2,flash:0,walk:R()*6,moving:false,hit:0,wcool:[R()*2,R()*2]},o));
 if(K.armor){const [spr,,main]=P.D.veh[k],hp=K.hp*(P.up.armor?1.3:1);add({veh:spr,hp,max:hp,w:[main,"coax"],y:LANES[lane]})}
 else P.D[k][1].forEach(m=>add({hp:42,max:42,w:[m.w],s:m.s,label:m.n}));
 if(G.camp&&p===G.me)enlist(u);G.U.push(u);return u}
function dig(u,c){u.cover=c;u.x=c.x-G.P[u.p].dir*(c.type==="trench"?.1:1.7);u.botT=9+R()*9}
function advance(u){cancelWork(u);u.retreatX=null;u.retreatCover=null;if(u.cover){u.skip.add(u.cover.id);u.cover=null}u.order="adv";panel()}
function slot(u,m,i){const n=u.m.length,d=G.P[u.p].dir,ly=LANES[u.lane];if(m.veh)return{x:u.x,y:ly+1};
 if(u.cover){const t=u.cover.type==="trench",gap=Math.min(2.2,11/n);return{x:u.x+(t?(i%2?-.45:.45):-d*(i%2)*1.6),y:ly+(i-(n-1)/2)*gap+.8}}
 return{x:u.x-d*((i*2)%3)*2.8,y:ly+(i-(n-1)/2)*Math.min(1.5,8.5/n)+.8}}
function fireSupport(p,i,x,y){const P=G.P[p],cost=i?350:220,k="fire"+i;if(P.sup<cost||P.cd[k]>0)return false;P.sup-=cost;P.cd[k]=i?45:26;
 if(i)G.bombs.push({x,y,t:3.2,r:9,d:260,p});else for(let s=0;s<7;s++)G.bombs.push({x:x+(R()-.5)*16,y:y+(R()-.5)*8,t:2+s*.38,r:4.2,d:80,p});
 toast(P.D.fire[i].toUpperCase()+" INBOUND",1200);return true}
const puffCache={};
function puff(col){if(puffCache[col])return puffCache[col];const c=mk(64,64),g=c.getContext("2d");for(let i=0;i<9;i++){const x=32+(R()-.5)*26,y=32+(R()-.5)*26,gr=g.createRadialGradient(x,y,1,x,y,17);gr.addColorStop(0,col+"cc");gr.addColorStop(1,col+"00");g.fillStyle=gr;g.fillRect(0,0,64,64)}return puffCache[col]=c}
function smoke(x,y,z,s,life,col,vz,fire){G.fx.push({type:"puff",x,y,z,s,t:life,max:life,col,vx:(R()-.3)*1.2,vz,fire,rot:R()*6})}
function explode(x,y,r,big){cam.shake=Math.max(cam.shake,r*(big?2.4:.9));snd(big?280:600,big?1.3:.6,big?.9:.35);
 for(let i=0;i<r*2;i++)smoke(x+(R()-.5)*r*.8,y,R()*r*.7,r*(.35+R()*.4),.3+R()*.4,i%2?"#ffb52c":"#ff641a",1+R()*3,1);
 for(let i=0;i<r*2.4;i++)smoke(x+(R()-.5)*r,y,.5+R()*r*.6,r*(.4+R()*.5),1.6+R()*2.4,i%3?"#33302a":"#6b604a",1+R()*2);
 for(let i=0;i<r*8;i++)G.fx.push({type:"dirt",x,y:y+(R()-.5),z:.2,vx:(R()-.5)*r*5,vz:4+R()*r*4,t:.6+R()*.8,s:.1+R()*.25});
 G.fx.push({type:"flash",x,y,t:.14,max:.14,s:r*2.2});
 if(r>=2.4){const s={x,y,r:r*.62};G.scars.push(s);if(G.scars.length>60)G.scars.shift();if(bgx)crater(bgx,x,y,s.r)}}
function award(p,xp,sup){const P=G.P[p];P.xp+=xp;P.sup+=sup;while(P.xp>=45){P.xp-=45;P.pts++;if(p===G.me)toast("UPGRADE READY ★",1000)}}
function hurt(u,m,d,by,kind){if(m.hp<=0)return;const armor=!!m.veh;if(!armor){if(u.cover)d*=COVER[u.cover.type].dmg*(G.P[u.p].up.cover?.75:1);else if((m.pin||0)>55&&!m.moving)d*=.75}
 const raw=d;m.hp-=d;m.hit=.12;if(m.hp>0)return;const P=G.P[u.p];award(by,armor?40:4,armor?80:7);if(m.res){const c=m.res;c.r=null;c.stage=null;m.res=null}
 if(armor){P.morale-=9;explode(m.x,m.y,5,true);G.fx.push({type:"wreck",veh:m.veh,x:m.x,y:m.y,dir:P.dir,t:90,smk:0});
  if(R()<.6){const n={id:++G.uid,p:u.p,k:"rifle",K:KINDS.rifle,lane:u.lane,x:m.x-P.dir*6,m:[],order:"hold",cover:null,skip:new Set(),charge:false,botT:0,mines:0};
   for(let i=0;i<2;i++)n.m.push({x:m.x-P.dir*(3+i*2),y:m.y+(i?1.5:-1.5),hp:24,max:42,w:["rifle"],s:P.key==="ru"?"ak":P.key==="cn"?"qbz":P.key==="tw"?"t91":"m4",label:"Bailed-out crew",limp:true,pin:80,cool:0,flash:0,walk:0,moving:false,hit:0,wcool:[1,1]});G.U.push(n);toast("CREW BAILING OUT",900)}}
 else{P.morale-=.6;const kill=(m.wounds||0)>=2||(kind==="blast"?R()<(raw>48?.8:.3):R()<(raw>30?.5:.25));
  if(kill){P.morale-=.55;fallBody(P.key,m.x,m.y,P.dir)}else down(u,m)}}
function splash(x,y,r,soft,hard,by,friendly){for(const u of G.U.slice()){if(!friendly&&u.p===by)continue;for(const m of u.m){const d=Math.hypot(m.x-x,(m.y-y)*1.3),reach=r+(m.veh?5:0);if(d<reach)hurt(u,m,(m.veh?hard:soft)*(1-d/reach*.6),by,"blast")}}
 for(const c of G.cas)if(!c.gone&&(friendly||c.p!==by)&&Math.hypot(c.x-x,(c.y-y)*1.3)<r*.6)dies(c,true);
 pinArea(x,y,r*3,Math.min(75,18+r*7),friendly?-1:by)}
function smokeObscures(x1,y1,x2,y2){if(!G.smokeZones)return false;return G.smokeZones.some(z=>{const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1,t=clamp(((z.x-x1)*dx+(z.y-y1)*dy)/l,0,1),px=x1+t*dx,py=y1+t*dy;return Math.hypot(z.x-px,(z.y-py)*1.2)<z.r&&z.t>0})}
function findTarget(u,m,w){const P=G.P[u.p];let best=null,bu=null,bs=1e9;const long=w.k==="fpv"||w.k==="missile"||w.r>=30;
 for(const e of G.U){if(e.p===u.p||(G.camp&&G.M.night&&u.p===0&&!e.seen))continue;if(!long&&Math.abs(e.lane-u.lane)>1)continue;if(e.p===u.p)continue;
  for(const t of e.m){if(t.hp<=0||t.x<-3||t.x>LEN+3)continue;if(t.veh&&!w.h)continue;const dx=Math.abs(t.x-m.x),dy=Math.abs(t.y-m.y);const d=dx+dy*.6;if(d>w.r*(u.cover?1.08:1)*(u.k==="rifle"&&P.up.rifleOptics?1.15:1))continue;
   let sc=d+R()*7;if(t.veh)sc-=w.h>=20?100:0;if(Math.abs(e.lane-u.lane))sc+=8;if(sc<bs){bs=sc;best=t;bu=e}}}
 return best?{t:best,u:bu}:null}
function shoot(u,m,wi,wname,dt){const w=WP[wname],P=G.P[u.p],pin=(m.pin||0)/100;m.wcool[wi]-=dt*(1-.5*pin);if(m.wcool[wi]>0||!w.n)return false;
 const tg=findTarget(u,m,w);if(!tg){m.wcool[wi]=.3+R()*.3;return false}
 m.wcool[wi]=w.cd*(u.k==="mg"&&P.up.mgBarrel?.88:1)/(1+(m.unitRate||0))*(.8+R()*.45);m.flash=.16;m.face=tg.t.x>m.x?1:-1;
 const t=tg.t,dist=Math.abs(t.x-m.x),deployed=u.k==="mg"&&(m.still||0)>2;
 const acc=w.a*(1+(m.unitAcc||0))*(u.cover?COVER[u.cover.type].acc:1)*(deployed?1.3:1)*(m.moving&&!m.veh?.5:1)*(P.morale<30?.75:1)*(u.k==="rifle"&&P.up.rifleAccuracy?1.12:1)*(smokeObscures(m.x,m.y,tg.t.x,tg.t.y)?.55:1)*(1-.7*pin)*(1-(w.k==="missile"||w.k==="fpv"?0:.38)*Math.min(1,dist/w.r)),dm=(P.up.optics?1.18:1)*(1+(m.unitDamage||0));
 let sz=2.3,x0=m.x+m.face*2,y0=m.y;if(m.veh){const V=VEH[m.veh];sz=(wi?V.muzzle[1]+.2:V.muzzle[1])*PPM*1.47;x0=m.x+m.face*(wi?2.5:V.muzzle[0])*PPM}
 if(w.k){const miss=R()>acc,dur=w.k==="fpv"?1+dist/50:w.k==="missile"?.5+dist/90:w.k==="gl"?.3+dist/45:w.k==="rocket"?.15+dist/70:.08+dist/220;
  G.shots.push({k:w.k,x0,y0,z0:sz,t:0,dur,tg:miss?null:t,x1:t.x+(miss?(R()-.5)*9:0),y1:t.y+(miss?(R()-.5)*3:0),w,by:u.p,dm});
  snd(w.k==="shell"?500:900,w.k==="shell"?.6:.3,(w.k==="shell"?.45:.18)*(.3+.7*hearing(m.x)));return true}
 for(let i=0;i<w.n;i++)G.shots.push({k:"tr",x0,y0,z0:sz,x1:t.x+(R()-.5)*3,y1:t.y+(R()-.5)*1.5,t:-i*.055,dur:.06+dist/450});
 if(G.t-lastSnd>.07){lastSnd=G.t;snd(m.w[0]==="m2"?900:2600,w.n>4?.3:.14,(m.w[0]==="m2"?.22:.1)*(.3+.7*hearing(m.x)))}
 // incoming fire suppresses the man aimed at and those around him, hit or not
 if(!t.veh){const v=w.sup*(deployed?1.35:1);addPin(tg.u,t,v*.5);pinArea(t.x,t.y,w.n>6?6:3,v*.55,u.p)}
 if(R()<acc)hurt(tg.u,t,(t.veh?w.h:w.s)*dm,u.p);else smoke(t.x+(R()-.5)*3,t.y,.1,.6,.4,"#b3a27a",1);
 return true}
function moveSquad(u,dt){const P=G.P[u.p],armor=u.K.armor,retreating=u.order==="retreat",d=retreating?Math.sign((u.retreatX??u.x)-u.x):P.dir*(u.order==="back"?-1:1);if(u.cover||u.order==="hold")return;
 let speed=armor?(u.k==="tank"?3.6:4.4):3.7;
 if(armor&&u.m[0].limp)speed*=.35;
 if(!armor&&G.wire.some(w=>w.lane===u.lane&&Math.abs(w.x-u.x)<1.4))speed*=.4;
 if(!armor&&u.order==="adv"){const pin=squadPin(u);if(pin>(u.charge?82:55))return;speed*=1-.6*pin/100}
 if(u.order==="adv"){// halt to fight when the enemy is close
  const stop=armor?42:u.charge?7:u.k==="mg"?36:u.k==="sniper"||u.k==="at"||u.k==="drone"?48:22;for(const e of G.U){if(e.p===u.p||e.lane!==u.lane)continue;const g=(e.x-u.x)*P.dir;if(g>-2&&g<stop&&e.x>-2&&e.x<LEN+2)return}}
 const nx=u.x+d*speed*dt;
 if(!armor&&!u.charge&&!retreating){for(const c of G.covers){if(c.lane!==u.lane||u.skip.has(c.id))continue;const at=c.x-P.dir*(c.type==="trench"?.1:1.7);
   if((at-u.x)*d>=-.05&&(at-nx)*d<=0&&!G.U.some(o=>o!==u&&o.p===u.p&&o.cover===c)){dig(u,c);if(G.sel===u.id)panel();return}}}
 u.x=clamp(nx,-6,LEN+6);
 if(retreating&&((d<0&&u.x<=u.retreatX)||(d>0&&u.x>=u.retreatX)||Math.abs(u.x-u.retreatX)<.25)){u.x=u.retreatX;u.order="hold";const c=u.retreatCover;u.retreatCover=null;u.retreatX=null;if(c&&!armor)dig(u,c);if(G.sel===u.id)panel()}
 if(u.order==="adv"&&!(G.camp&&u.p===0)&&(P.dir>0?u.x>=LEN:u.x<=0)){const E=G.P[1-u.p];E.morale-=armor?25:4*u.m.length;u.m.forEach(m=>m.hp=0);toast(P.D.short+" BREAKS THROUGH")}}
function step(dt){if(G.camp&&G.deploy){effects(dt);return}G.t+=dt;voiceTick(dt);
 if(G.smokeZones){G.smokeZones.forEach(z=>z.t-=dt);G.smokeZones=G.smokeZones.filter(z=>z.t>0)}
 G.P.forEach((P,i)=>{let inc=15*(P.up.supply?1.25:1);if(G.mode==="defend"&&i!==G.me)inc=0;if(G.mode==="skirmish"&&i!==G.me)inc*=.76;if(G.camp)inc=i?0:G.M.inc;P.sup=Math.min(Math.max(1500,P.sup),P.sup+inc*dt);for(const k in P.cd)P.cd[k]-=dt});
 if(G.camp){campBot(dt);campStep(dt);if(G.over)return}else if(G.mode!=="pvp")bot(dt);
 for(const u of G.U){u.smokeCd=Math.max(0,(u.smokeCd||0)-dt);moveSquad(u,dt);work(u,dt);const P=G.P[u.p];
  u.m.forEach((m,i)=>{if(m.hp<=0)return;m.sayT-=dt;if(m.res)return;const personalityNerve=m.personality==="veteran"?1.2:m.personality==="young"?.82:m.personality==="cynic"?.9:m.personality==="patriot"?1.08:1;const nerve=personalityNerve*(m.memoryNerve||1)*(1+(m.unitNerve||0));m.pin=Math.max(0,(m.pin||0)-dt*(u.cover?22:15)*nerve);m.still=m.moving?0:(m.still||0)+dt;const q=slot(u,m,i),dx=q.x-m.x,dy=q.y-m.y,dist=Math.hypot(dx,dy),sp=(m.veh?(m.limp?1.6:4.8):4.6*(m.limp?.65:1)*(1-.75*m.pin/100))*dt;
   m.moving=dist>.12;if(m.moving){const k=Math.min(1,sp/dist);m.x+=dx*k;m.y+=dy*k;m.walk+=dt*8.5}
   m.flash-=dt;m.hit-=dt;if(m.flash<=0)m.face=m.moving&&Math.abs(dx)>.3?Math.sign(dx):P.dir;
   if(m.x>-3&&m.x<LEN+3&&u.order!=="back"&&u.order!=="retreat")m.w.forEach((w,wi)=>shoot(u,m,wi,w,dt))})}
 for(const s of G.shots){s.t+=dt;if(s.tg&&s.tg.hp>0){s.x1=s.tg.x;s.y1=s.tg.y}
  if((s.k==="missile"||s.k==="rocket")&&s.t>0&&R()<dt*30){const k=s.t/s.dur;smoke(s.x0+(s.x1-s.x0)*k,s.y0+(s.y1-s.y0)*k,arc(s,k),.7,.6,"#cfc8b4",.3)}
  if(s.t>=s.dur&&s.w){explode(s.x1,s.y1,s.w.sp,false);splash(s.x1,s.y1,s.w.sp,s.w.s*s.dm,s.w.h*s.dm,s.by)}}
 G.shots=G.shots.filter(s=>s.t<s.dur);
 for(const b of G.bombs){b.t-=dt;if(b.t<=0){explode(b.x,b.y,b.r,true);splash(b.x,b.y,b.r,b.d,b.d*.8,b.p,true)}}
 G.bombs=G.bombs.filter(b=>b.t>0);
 casualties(dt);mines(dt);
 let changed=false;for(const u of G.U){const n=u.m.length;u.m=u.m.filter(m=>m.hp>0);if(n!==u.m.length&&u.id===G.sel)changed=true}
 G.U=G.U.filter(u=>u.m.length||G.cas.some(c=>c.r&&c.uid===u.id));G.U=G.U.filter(u=>u.m.length);if(changed){if(!G.U.some(u=>u.id===G.sel))G.sel=null;panel()}
 effects(dt);
 const lost=G.P.findIndex(P=>P.morale<=0);if(lost>=0)finish(1-lost)}
function effects(dt){
 // Damaged vehicles vent smoke; critical vehicles occasionally show small flame bursts.
 for(const u of G.U)for(const m of u.m)if(m.veh&&m.hp>0){
  const integrity=m.hp/(m.max||1);
  if(integrity<.68){
   m.damageSmoke=(m.damageSmoke||0)-dt;
   if(m.damageSmoke<=0){m.damageSmoke=integrity<.34?.34:.82;smoke(m.x-.4,m.y,2.4,integrity<.34?1.25:.85,1.8,integrity<.34?"#29231d":"#514b40",integrity<.34?1.6:1.1)}
   if(integrity<.28){m.damageFire=(m.damageFire||0)-dt;if(m.damageFire<=0){m.damageFire=.48;smoke(m.x+(R()-.5)*2,m.y,.7,.55,.35,"#ff7924",1.1,1)}}
  }
 }
 for(const f of G.fx){f.t-=dt;
  if(f.type==="puff"){f.x+=f.vx*dt;f.z+=f.vz*dt;f.vz*=f.fire?.95:.985;f.s*=1+dt*(f.fire?.8:.35)}
  else if(f.type==="dirt"){f.x+=f.vx*dt;f.z+=f.vz*dt;f.vz-=22*dt;if(f.z<0)f.t=0}
  else if(f.type==="body")f.fall=Math.min(1,f.fall+dt*3.5);
  else if(f.type==="wreck"){f.smk-=dt;if(f.smk<0){f.smk=.22;smoke(f.x+(R()-.5),f.y,3.5,1.6,2.6,"#1e1c18",2.2);if(R()<.6)smoke(f.x+(R()-.5)*2,f.y,2.2,.9,.4,"#ff8a22",1,1)}}}
 G.fx=G.fx.filter(f=>f.t>0);if(G.fx.length>900){let n=G.fx.length-900;G.fx=G.fx.filter(f=>f.type==='body'||f.type==='wreck'||n--<=0)}}
function bot(dt){const e=1-G.me,P=G.P[e];
 for(const u of G.U){if(u.p!==e||u.K.armor)continue;
  const pin=squadPin(u),contact=G.U.some(o=>o.p!==e&&o.lane===u.lane&&Math.abs(o.x-u.x)<34);
  if(!u.cover&&!u.dig&&(pin>34||contact&&u.k==="mg")){
   // Score usable cover by distance, protection and tactical direction.
   const candidates=G.covers.filter(c=>c.lane===u.lane&&!u.skip.has(c.id)&&!G.U.some(o=>o!==u&&o.p===e&&o.cover===c)&&Math.abs(c.x-u.x)<25);
   candidates.sort((a,b)=>{const score=c=>Math.abs(c.x-u.x)+(c.type==="trench"?-4:c.type==="ruin"?-2:c.type==="crater"?-1:0)+((c.x-u.x)*P.dir<-5?3:0);return score(a)-score(b)});
   const near=candidates[0];if(near)dig(u,near);else if(pin>54&&u.x>5&&u.x<LEN-5)startDig(u)
  }
  if(u.k==="eng"&&u.mines&&!u.lay&&!u.dig&&u.x>40&&u.x<LEN-40&&R()<dt*.08)startMines(u);
  else if(u.k==="eng"&&u.order==="hold"&&!u.lay&&!u.dig&&!u.cover&&!contact)advance(u)}
 for(const u of G.U){if(u.p!==e||!u.cover)continue;u.botT-=dt;if(u.botT<=0){const friends=G.U.filter(o=>o.p===e&&o.lane===u.lane).length;if(friends>1||R()<.55||(G.mode==="defend"&&!G.counter))advance(u);else u.botT=5}}
 const roll=(lane=1)=>{
  const local=G.U.filter(u=>u.p===G.me&&u.lane===lane),armour=local.some(u=>u.K.armor);
  const infantry=local.reduce((n,u)=>n+(u.K.armor?0:u.m.length),0),r=R();
  // Counter the actual lane threat instead of reacting to armour elsewhere.
  if(armour&&r<.48)return r<.34?"at":"drone";
  if(infantry>=10&&r<.28)return "mg";
  if(G.t>65&&r<.12)return "sniper";
  return r<.42?"rifle":r<.57?"mg":r<.65?"eng":r<.76?"at":r<.84?"drone":r<.91?"sniper":r<.97&&G.t>60?"ifv":G.t>110?"tank":"rifle"
 };
 if(G.mode==="defend"&&!G.counter){G.waveT-=dt;if(G.waveT<=0&&G.wave<5){G.wave++;G.waveT=42;toast("WAVE "+G.wave+" OF 5");const first=R()*3|0;
    for(let i=0;i<1+G.wave;i++){let k=i<3?"rifle":roll();if(G.wave>=3&&i===0)k=G.wave===5?"tank":"ifv";spawn(e,k,(first+i)%3,true,P.dir>0?55-(i/3|0)*9:LEN-55+(i/3|0)*9)}}
   if(G.wave===5&&!G.U.some(u=>u.p===e)){G.counter=true;P.morale=Math.min(P.morale,40);G.P[G.me].sup+=400;G.ai=1;toast("COUNTER-ATTACK! OVER THE TOP",3200)}return}
 G.ai-=dt;if(G.ai>0)return;G.ai=G.mode==="defend"?8:3+R()*2.5;
 if(G.mode==="defend"){const lane=R()*3|0;spawn(e,roll(lane),lane,true);return}
 const mine=G.U.filter(u=>u.p===G.me);
 if(P.sup>520&&mine.length>2&&!(P.cd.fire0>0)){const t=mine[R()*mine.length|0];fireSupport(e,0,t.x,LANES[t.lane]);return}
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
 spawn(e,roll(lane),lane,false,spawnX);
 if(P.pts){const k=["supply","optics","cover","armor","rations"].find(k=>!P.up[k]||k==="rations");P.pts--;P.up[k]=1;if(k==="rations")P.morale+=15}}
function finish(w){if(G.camp)return campFinish(w);if(G.over)return;G.over=true;const win=w===G.me,pvp=G.mode==="pvp",game=G;let c=0;if(!pvp){c=win?400:100;save.coins+=c;persist()}
 setTimeout(()=>{if(G!==game)return;$("hud").style.display="none";$("end").style.display="block";$("eTitle").textContent=pvp?G.P[w].D.name+" wins":win?"VICTORY":"DEFEAT";
  $("eText").textContent="Battle lasted "+(G.t/60|0)+"m "+(G.t%60|0)+"s."+(pvp?"":" Wounded evacuated: "+G.saved[G.me]+".")+(c?" You earned "+c+" demo coins.":"")},1500)}
/* ---------- suppression ---------- */
function addPin(u,m,v){if(m.veh||m.hp<=0)return;if(u&&u.cover)v*=u.cover.type==="trench"?.55:.75;m.pin=Math.min(100,(m.pin||0)+v)}
// everyone near the point of impact keeps their head down, hit or not
function pinArea(x,y,rad,v,by){for(const u of G.U){if(u.p===by)continue;for(const m of u.m){const d=Math.hypot(m.x-x,(m.y-y)*1.3);if(d<rad)addPin(u,m,v*(1-d/rad*.5))}}
 for(const u of G.U){if(u.p===by)continue;for(const m of u.m)if(m.res&&Math.hypot(m.x-x,m.y-y)<rad)m.pin=Math.min(100,(m.pin||0)+v*.3)}}
const squadPin=u=>u.m.reduce((a,m)=>a+(m.pin||0),0)/(u.m.length||1);
/* ---------- voices ---------- */
const LINES={
 hit:{en:["I'm hit!","I've been hit!","My leg! I can't feel my leg!","That hurts…","I'm bleeding!"],zh:["我中槍了！","我中彈了！","我的腿！我的腿！","好痛……！","我流了很多血……"]},
 cry:{en:["Mum…","Mum, I want to go home…","Mother, help me…","Medic!","Help!","Don't leave me!","Is anyone there?","I'm so cold…"],zh:["媽媽……","媽……我想回家","媽媽……救我","醫護兵！！","救命！","不要丟下我！","有人嗎……","好冷……好冷……"]},
 weak:{en:["…Mum…","…cold…","…don't go…"],zh:["……媽……","……好冷……","……不要走……"]},
 res:{en:["Hang on! I'm coming!","Don't move. I'll get you out!","Look at me! Stay awake!","Cover me! We've got a casualty!"],zh:["撐住！我來了！","不要動，我帶你走！","看著我！不要睡！","掩護我！有人受傷！"]},
 ok:{en:["Bleeding stopped.","You're going to be okay. Hang on.","Get him evacuated!"],zh:["止血了。","你會沒事的，撐住。","把他送去後送點！"]}
};
const pickLine=k=>{const lang=window.IRON_LINE_I18N?.getLanguage?.()||localStorage.getItem("ironLineLang")||"en",list=LINES[k][lang==="zh"?"zh":"en"];return list[R()*list.length|0]};
function say(o,text,t=2.4){o.say=text;o.sayT=t}
const hearing=x=>clamp(1-Math.abs(x-cam.x)/(spanW()*.9),0,1);
let lastCry=-9,lastTalk=-9;
function cry(x,weak,fresh){if(mute||!ac||!G)return;const v=hearing(x);if(v<=.03||G.t-lastCry<(fresh?.25:1.1))return;lastCry=G.t;
 const t=ac.currentTime,d=fresh?.45+R()*.4:.7+R()*.7,o=ac.createOscillator(),lfo=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain(),f0=(fresh?330:200)+R()*130;
 o.type="sawtooth";o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*(fresh?1.35:1.08),t+d*.25);o.frequency.exponentialRampToValueAtTime(f0*.6,t+d);
 lfo.frequency.value=6+R()*4;lg.gain.value=f0*.045;lfo.connect(lg);lg.connect(o.frequency);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*(weak?.05:fresh?.17:.11),t+.07);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 for(const[fr,q,a]of[[750+R()*150,6,1],[1250+R()*200,8,.6],[2700,10,.2]]){const b=ac.createBiquadFilter(),bg2=ac.createGain();b.type="bandpass";b.frequency.value=fr;b.Q.value=q;bg2.gain.value=a*2.2;o.connect(b);b.connect(bg2);bg2.connect(g)}
 g.connect(ac.destination);o.start(t);lfo.start(t);o.stop(t+d);lfo.stop(t+d)}
function talk(text,x){const S2=window.speechSynthesis;if(mute||!ac||!S2||!G||G.t-lastTalk<4.5||S2.speaking||hearing(x)<.3)return;
 const lang=window.IRON_LINE_I18N?.getLanguage?.()||"en",vs=S2.getVoices(),v=lang==="zh"?(vs.find(v=>/zh[-_]HK|yue/i.test(v.lang))||vs.find(v=>/^zh/i.test(v.lang))):vs.find(v=>/^en/i.test(v.lang));if(!v)return;lastTalk=G.t;
 const s=new SpeechSynthesisUtterance(text);s.voice=v;s.lang=v.lang;s.volume=.75*hearing(x);s.rate=.85+R()*.3;s.pitch=1+R()*.4;S2.speak(s)}
/* ---------- casualties ---------- */
const BLEED=[100,62,36];
function fallBody(f,x,y,dir,t=150){G.fx.push({type:"body",fac:f,x,y,dir,t,fall:0});const b=G.fx.filter(q=>q.type==="body");if(b.length>90)b[0].t=0;blood(x,y,1)}
function blood(x,y,s){if(!bgx)return;const r={x,y,s};G.blood.push(r);if(G.blood.length>260)G.blood.shift();stain(bgx,r)}
function stain(g,b){g.fillStyle="#4a0f0a99";g.beginPath();g.ellipse(b.x*S,b.y*S,b.s*S*.9,b.s*S*.3,0,0,TAU);g.fill()}
function down(u,m){const P=G.P[u.p],wounds=(m.wounds||0)+1;m.res=null;
 const c={m:Object.assign(m,{hp:0,wounds,pin:0,moving:false}),p:u.p,uid:u.id,k:u.k,fac:P.key,dir:P.dir,x:m.x,y:m.y,bleed:BLEED[wounds-1],r:null,stage:null,t:0,age:0,cryT:2+R()*2,state:"down",seed:R()*9};
 G.cas.push(c);blood(c.x,c.y,.9);const l=pickLine("hit");say(c,l,1.8);cry(c.x,false,true)}
function release(c){if(c.r){c.r.res=null;c.r=null}c.stage=null}
function dies(c,quiet){release(c);c.gone=true;G.P[c.p].morale-=.55;fallBody(c.fac,c.x,c.y,c.dir);if(!quiet)cry(c.x,true)}
const findRescuer=c=>{let best=null,bd=46;for(const u of G.U){if(u.p!==c.p||u.K.armor)continue;for(const m of u.m){if(m.hp<=0||m.res||(m.pin||0)>78||m.s==="remote")continue;const d=Math.hypot(m.x-c.x,m.y-c.y)+(u.id===c.uid?0:4)+(u.k==="eng"?2:0);if(d<bd){bd=d;best=m}}}return best};
function safeSpot(c){let best=null,bd=22;for(const cv2 of G.covers){const back=(c.x-cv2.x)*c.dir;if(back<-2)continue;const d=Math.hypot(cv2.x-c.x,(LANES[cv2.lane]-c.y)*.7);if(d<bd){bd=d;best=cv2}}
 return best?{x:best.x-c.dir*(best.type==="trench"?.1:1.7),y:c.y+clamp(LANES[best.lane]-c.y,-4,4),cover:best}:{x:c.x-c.dir*14,y:c.y,cover:null}}
function stepTo(o,x,y,sp,dt){const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy);if(d<.01)return true;const k=Math.min(1,sp*dt/d);o.x+=dx*k;o.y+=dy*k;return d<.5}
function revive(c){const P=G.P[c.p],m=c.m;let u=G.U.find(u=>u.id===c.uid);
 if(!u){let bd=30;for(const o of G.U){if(o.p!==c.p||o.K.armor)continue;const d=Math.abs(o.x-c.x);if(d<bd){bd=d;u=o}}}
 if(!u){const lane=LANES.reduce((b,y,i)=>Math.abs(y-c.y)<Math.abs(LANES[b]-c.y)?i:b,0),k=c.k==="eng"?"eng":c.k;u={id:++G.uid,p:c.p,k,K:KINDS[k],lane,x:c.x,m:[],order:"hold",cover:null,skip:new Set(),charge:false,botT:0,mines:0};G.U.push(u)}
 Object.assign(m,{hp:22,x:c.x,y:c.y,limp:true,pin:30,res:null,hit:0,flash:0});u.m.push(m);P.morale=Math.min(100,P.morale+.5);if(u.id===G.sel)panel()}
let scanT=0;
function casualties(dt){scanT-=dt;const scan=scanT<=0;if(scan)scanT=.5;
 for(const c of G.cas){if(c.gone)continue;c.age+=dt;c.sayT-=dt;
  const r=c.r;if(r&&(r.hp<=0||r.res!==c)){r.res=null;c.r=null;c.stage=null}
  c.bleed-=dt*(c.stage==="treat"?0:c.stage==="drag"?.35:1);if(c.bleed<=0){dies(c);continue}
  c.cryT-=dt;if(c.cryT<=0){c.cryT=4+R()*6;const weak=c.bleed<18,l=pickLine(weak?"weak":"cry");say(c,l);cry(c.x,weak);if(!weak)talk(l,c.x)}
  if(!c.r){
   if(c.age<14&&c.bleed>20){const ox=c.x;c.x-=c.dir*.22*dt;c.moving=true;if((ox*2|0)!==(c.x*2|0))blood(c.x,c.y,.3)}else c.moving=false;
   if(scan){const m=findRescuer(c);if(m){c.r=m;m.res=c;c.stage="go";if(R()<.6)say(m,pickLine("res"),2)}}continue}
  const m=c.r,sp=(m.limp?.65:1)*(1-.75*(m.pin||0)/100);m.pin=Math.max(0,(m.pin||0)-dt*14);
  m.moving=false;c.moving=false;
  if(c.stage==="go"){m.face=c.x>m.x?1:-1;m.moving=sp>.1;if(stepTo(m,c.x-c.dir*1.4,c.y,5.2*sp,dt)){c.stage="drag";c.to=safeSpot(c)}}
  else if(c.stage==="drag"){const ox=c.x;c.moving=true;m.moving=sp>.1;m.face=c.dir;const done=stepTo(c,c.to.x,c.to.y,1.9*sp,dt);m.x=c.x-c.dir*1.7;m.y=c.y+.1;
   if((ox|0)!==(c.x|0))blood(c.x,c.y,.35);if(done){c.stage="treat";c.t=c.k==="eng"?5:6.5}}
  else{c.t-=dt;m.face=c.x>m.x?1:-1;if(c.t<=0){say(m,pickLine("ok"),1.8);if(R()<(c.m.wounds>1?.3:.55)+(G.medic&&c.p===0?.3:0))revive(c);else{if(G.camp&&c.m.rid)G.evac.push(c.m.rid);const P=G.P[c.p];P.morale=Math.min(100,P.morale+.6);P.sup+=12;G.saved[c.p]++}release(c);c.gone=true}}
  if(m.moving)m.walk+=dt*7}
 G.cas=G.cas.filter(c=>!c.gone)}
/* ---------- digging and mines ---------- */
function startDig(u){if(u.K.armor||u.cover||u.dig)return false;const x=u.m.reduce((a,m)=>a+m.x,0)/u.m.length;
 if(x<2||x>LEN-2){toast("MOVE ONTO THE FIELD FIRST",900);return false}
 if(G.covers.some(c=>c.lane===u.lane&&Math.abs(c.x-x)<4)){toast("TOO CLOSE TO OTHER COVER",900);return false}
 u.order="hold";u.x=x;u.lay=null;u.dig={t:0,need:u.k==="eng"?7:22};return true}
function cancelWork(u){u.dig=null;u.lay=null}
function startMines(u){if(u.k!=="eng"||!u.mines||u.lay||u.dig)return false;if(u.cover){u.skip.add(u.cover.id);u.cover=null}u.order="hold";u.x=u.m.reduce((a,m)=>a+m.x,0)/u.m.length;u.lay={t:0,need:5};return true}
function work(u,dt){const job=u.dig||u.lay;if(!job)return;const busy=u.m.filter(m=>!m.res&&(m.pin||0)<60&&!m.moving).length/(u.m.length||1);job.t+=dt*busy*(1+(u.m[0]?.unitWork||0));
 if(busy>0&&R()<dt*5){const m=u.m[R()*u.m.length|0];G.fx.push({type:"dirt",x:m.x+(R()-.5)*2,y:m.y,z:.3,vx:(R()-.5)*3,vz:5+R()*3,t:.5,s:.22})}
 if(job.t<job.need)return;if(u.lay&&G.mines.filter(n=>n.p===u.p).length>=20){u.lay=null;if(u.p===G.me)toast("NO MORE MINES IN RESERVE",900);return}const d=G.P[u.p].dir;
 if(u.dig){const c={type:"trench",x:u.x,lane:u.lane,id:G.nextCover++,dug:true};G.covers.push(c);u.dig=null;if(bgx)trench(bgx,c.x,rnd(c.id*31+5),DEPTH,LANES[c.lane]-6,LANES[c.lane]+6);dig(u,c);u.botT=25+R()*15;if(u.p===G.me)toast("TRENCH READY",900)}
 else{u.lay=null;u.mines--;const x=clamp(u.x+d*7,3,LEN-3);for(let i=0;i<5;i++)G.mines.push({x:x+(R()-.5)*3,y:LANES[u.lane]-4.6+i*2.3,p:u.p,arm:1.5,det:0});if(u.p===G.me)toast("MINEFIELD LAID",900)}
 if(G.sel===u.id)panel()}
function mines(dt){for(const n of G.mines){n.arm-=dt;let swept=false;
  for(const u of G.U){if(u.p===n.p)continue;
   for(const m of u.m){const dx=Math.abs(m.x-n.x),dy=Math.abs(m.y-n.y);
    if(u.k==="eng"){if(dx<6&&dy<3){swept=true;n.det+=dt/u.m.length*2}continue} // sappers probe carefully
    if(n.arm<=0&&!n.gone&&dx<(m.veh?5:1.3)&&dy<(m.veh?3.5:1.5)){n.gone=true;explode(n.x,n.y,2.6,false);if(m.veh){hurt(u,m,280,n.p,"blast");m.limp=true}splash(n.x,n.y,3.4,75,40,n.p,false)}}}
  if(swept&&n.det>2){n.gone=true;if(n.p!==G.me)toast("MINE DETECTED",500)}}
 G.mines=G.mines.filter(n=>!n.gone)}
/* ---------- panel ---------- */
const FIELD_UPGRADES={
 supply:{name:"Improved Logistics",desc:"+25% supply income",cost:1,apply:P=>{P.up.supply=1}},
 rations:{name:"Field Rations",desc:"+15 current morale",cost:1,apply:P=>{P.morale=Math.min(100,P.morale+15);P.up.rations=1}},
 reserve:{name:"Emergency Reserves",desc:"+300 immediate supplies",cost:1,apply:P=>{P.sup+=300;P.up.reserve=1}},
 cover:{name:"Field Fortification",desc:"25% less damage in cover",cost:2,apply:P=>{P.up.cover=1}}
};
const UNIT_UPGRADES={
 rifleAccuracy:{name:"Combat Marksmanship",desc:"Rifle infantry accuracy +12%",unit:"Rifle Infantry",cost:1},
 rifleOptics:{name:"Rifle Optics",desc:"Rifle infantry effective range +15%",unit:"Rifle Infantry",cost:2},
 rifleSmoke:{name:"Smoke Grenades",desc:"Rifle infantry gains a tactical smoke order",unit:"Rifle Infantry",cost:2},
 mgBarrel:{name:"Sustained-Fire Kit",desc:"Machine-gun team fire rate +12%",unit:"Machine Gun Team",cost:2},
 armor:{name:"Armour Protection Kit",desc:"New vehicles gain +30% health",unit:"Armoured Units",cost:2},
 optics:{name:"Thermal / Enhanced Optics",desc:"All friendly units deal +18% damage",unit:"All Units",cost:3}
};
const UNIT_UPGRADE_IDS=new Set(Object.keys(UNIT_UPGRADES));
const UPGRADE_ZH={
 supply:["改善後勤","補給收入 +25%"],rations:["野戰口糧","目前士氣 +15"],reserve:["緊急儲備","即時增加 300 補給"],cover:["野戰工事","在掩體內承受傷害減少 25%"],
 rifleAccuracy:["戰鬥射擊訓練","步槍兵準確度 +12%"],rifleOptics:["步槍瞄具","步槍兵有效射程 +15%"],rifleSmoke:["煙霧彈","解鎖步槍班煙霧彈命令"],mgBarrel:["持續火力套件","機槍組射速 +12%"],armor:["裝甲防護套件","新部署載具生命值 +30%"],optics:["強化瞄具","全軍傷害 +18%"]
};
function upgradeRows(kind){
 const loaded=window.IRON_LINE_DATA?.upgrades?.[kind];
 if(Array.isArray(loaded)&&loaded.length)return loaded.filter(o=>o&&typeof o.id==="string"&&Number.isFinite(Number(o.cost)));
 const fallback=kind==="field"?FIELD_UPGRADES:UNIT_UPGRADES;
 return Object.entries(fallback).map(([id,o])=>({id,name:o.name,description:o.desc,cost:o.cost,...(kind==="unit"?{unit:o.unit}:{})}));
}
function upgradeLabel(row,field){
 const pair=UPGRADE_ZH[row.id];
 if(field==="name"&&pair)return uiText(row.name,pair[0]);
 if(field==="description"&&pair)return uiText(row.description,pair[1]);
 return String(row[field]??"");
}
function escapeUpgradeHTML(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
function applyUnitUpgrade(P,id){if(!UNIT_UPGRADE_IDS.has(id))return false;P.up[id]=1;return true}
function panel(){const el=$("sel");if(!G)return;const u=G.U.find(u=>u.id===G.sel);el.innerHTML="";
 const div=(c,t)=>{const d=document.createElement("div");d.className=c;d.textContent=t;el.appendChild(d);return d};
 if(!u){div("nm",uiText("Select a squad","選擇部隊"));div("wp",uiText("Tap a squad to see its weapons and give orders.","點選部隊以查看裝備及下達命令"));return}
 const P=G.P[u.p],names={rifle:["Infantry squad","步槍班"],mg:["Heavy gun team","重機槍組"],eng:["Sapper section","戰鬥工兵組"],at:["Javelin team","標槍反裝甲組"],drone:["FPV crew","FPV 無人機組"],sniper:["Sniper pair","狙擊手組"],ifv:["Infantry fighting vehicle","步兵戰車"],tank:["Main battle tank","主戰車"]},coverNames={trench:["Trench","戰壕"],bags:["Sandbags","沙包掩體"],wall:["Ruined wall","殘垣牆壁"],ruin:["Collapsed building","倒塌建築"],logs:["Log barricade","木材路障"],crater:["Shell crater","彈坑"],teeth:["Concrete blocks","混凝土障礙物"]};
 const base=names[u.k]?uiText(...names[u.k]):unitName(P.D,u.k),cover=u.cover?(coverNames[u.cover.type]?uiText(...coverNames[u.cover.type]):COVER[u.cover.type].n):"";
 div("nm",base+(cover?" · "+cover:u.dig?" · "+uiText("Digging","挖掘陣地中"):u.lay?" · "+uiText("Laying mines","佈設地雷中"):""));
 div("wp",u.K.armor?uiText("Main gun + coaxial machine gun","主炮＋同軸機槍"):u.m.map(m=>m.label).join(" · "));
 const a=div("acts",""),btn=(t,f,on,off)=>{const b=document.createElement("button");b.textContent=t;if(on)b.className="on";if(off)b.disabled=true;b.onclick=f;a.appendChild(b)};
 btn(uiText("▶ Go","▶ 前進"),()=>advance(u),!u.cover&&u.order==="adv"&&!u.charge);
 btn(uiText("■ Hold","■ 堅守"),()=>{u.order="hold";u.retreatX=null;u.retreatCover=null;panel()},u.order==="hold"&&!u.dig&&!u.lay);
 if(!u.K.armor){btn(uiText("⛏ Dig","⛏ 挖掘"),()=>{startDig(u);if(G.camp&&G.deploy)instantWork(u);panel()},!!u.dig,!!u.cover);
  if(u.k==="eng")btn(uiText("✸ Mines ","✸ 地雷 ")+u.mines,()=>{startMines(u);if(G.camp&&G.deploy)instantWork(u);panel()},!!u.lay,!u.mines);
  btn(uiText("» Charge","» 衝鋒"),()=>{u.charge=!u.charge;if(u.charge)advance(u);else panel()},u.charge);
  if(u.k==="rifle"&&P.up.rifleSmoke){btn(uiText("▧ SMOKE","▧ 煙霧彈"),()=>{if((u.smokeCd||0)>0)return;u.smokeCd=45;const x=clamp(u.x+P.dir*5,4,LEN-4),y=LANES[u.lane];G.smokeZones=G.smokeZones||[];G.smokeZones.push({x,y,r:7,t:16});for(let n=0;n<18;n++)smoke(x+(R()-.5)*5,y+(R()-.5)*2,.2+R()*1.8,2+R()*2,4+R()*4,"#77766c",.6);toast(uiText("SMOKE DEPLOYED","已施放煙霧彈"),1100);panel()},false,(u.smokeCd||0)>0)}
 }
 btn(uiText("↙ RETREAT","↙ 撤退"),()=>{cancelWork(u);const dir=P.dir;const lines=G.covers.filter(c=>c.lane===u.lane&&c.x*dir<u.x*dir-1).sort((a,b)=>(a.x-b.x)*dir);const line=lines[0]||null;u.cover=null;u.skip.clear();u.charge=false;u.retreatCover=line;u.retreatX=line?line.x-dir*(line.type==="trench"?.1:1.7):(dir>0?8:LEN-8);u.order="retreat";panel()},u.order==="retreat");
}
function upgrades(){const el=$("upg"),P=G.P[G.me];el.innerHTML="";
 const head=document.createElement("div");head.className="upgradeHead";head.innerHTML='<b>'+uiText("FORCE DEVELOPMENT","部隊發展")+'</b><span>'+uiText("AVAILABLE COMMAND POINTS: ","可用指揮點數：")+P.pts+'</span>';el.appendChild(head);
 const grid=document.createElement("div");grid.className="upgradeGrid";el.appendChild(grid);
 const group=(title,sub)=>{const box=document.createElement("section");box.className="upgradeGroup";box.innerHTML='<h3>'+title+'</h3><p>'+sub+'</p>';grid.appendChild(box);return box};
 const field=group(uiText("FIELD UPGRADES","全軍升級"),uiText("Force-wide logistics, morale and defensive capability","改善全軍後勤、士氣及防禦能力"));
 const units=group(uiText("UNIT UPGRADES","單位升級"),uiText("Specialist equipment and combat performance by unit type","按兵種強化專用裝備及作戰能力"));
 const add=(box,row,isField)=>{
  const k=row.id,cost=Math.max(0,Number(row.cost)||0),owned=!!P.up[k],name=upgradeLabel(row,"name"),desc=upgradeLabel(row,"description");
  const target=isField?"FORCE-WIDE":({rifle:"Rifle Infantry",mg:"Machine-Gun Team",armoured:"Armoured Units",all:"All Units"}[row.unit]||row.unit||"UNIT");
  const b=document.createElement("button");b.className="upgradeCard"+(owned?" purchased":"");b.disabled=!P.pts||owned||P.pts<cost;
  b.innerHTML='<span class="upgradeName">'+escapeUpgradeHTML(name)+'</span><span class="upgradeDesc">'+escapeUpgradeHTML(desc)+'</span><span class="upgradeMeta">'+escapeUpgradeHTML(target)+' · COST '+cost+'</span><span class="upgradeState">'+(owned?"INSTALLED":"PURCHASE")+'</span>';
  b.onclick=()=>{if(P.pts<cost||P.up[k])return;if(isField){const effect=FIELD_UPGRADES[k]?.apply;if(!effect)return;effect(P)}else if(!applyUnitUpgrade(P,k))return;P.pts-=cost;upgrades();hud()};
  box.appendChild(b)
 };
 upgradeRows("field").forEach(row=>add(field,row,true));
 upgradeRows("unit").forEach(row=>add(units,row,false));
 const close=document.createElement("button");close.className="upgradeClose";close.textContent=uiText("RETURN TO BATTLE","返回戰場");close.onclick=()=>{el.style.display="none"};el.appendChild(close);
 el.style.display="grid"}
window.addEventListener("ironline:dataready",()=>{if(G&&$("upg")?.style.display==="grid")upgrades()});
/* ---------- render ---------- */
function arc(s,k){return s.z0*(1-k)+1.2*k+(s.k==="fpv"?Math.sin(k*3.14)*9:s.k==="gl"?Math.sin(k*3.14)*4:s.k==="missile"?Math.sin(k*3.14)*5:0)}
const spx=k=>Math.min(2.5,Math.max(.25,Math.ceil(k*DPR*4)/4));
function drawSoldier(fac,weapon,pose,flash,x,y,dir,alpha,kit=0){const k=U/21,px=spx(k),img=soldierSprite(fac,weapon,pose,flash,px,kit);
 cx.save();cx.translate(x,y);cx.scale(dir,1);if(alpha<1)cx.globalAlpha=alpha;cx.drawImage(img,-60*k,-112*k,150*k,124*k);cx.restore()}
function drawProne(fac,mode,weapon,flash,x,y,dir,alpha=1){const k=U/21,img=proneSprite(fac,mode,weapon,flash,spx(k));cx.save();cx.translate(x,y);cx.scale(dir,1);cx.globalAlpha=alpha;cx.drawImage(img,-70*k,-58*k,150*k,70*k);cx.restore()}
function drawVehicle(type,x,y,dir,frame,flash,wreck,damage=0){const m=PPM*S,ppm=Math.max(6,Math.min(110,Math.ceil(m*DPR/4)*4)),img=vehicleSprite(type,frame,flash,ppm,wreck,damage);
 cx.save();cx.translate(x,y);cx.scale(dir,1);cx.drawImage(img,-7*m,-4.8*m,16*m,5*m);cx.restore()}
function bubble(x,y,text,col){cx.font="700 "+clamp(U*1.5,11,15)+"px sans-serif";const w=cx.measureText(text).width+10;cx.fillStyle="#f4efdcee";cx.fillRect(x-w/2,y-18,w,17);cx.beginPath();cx.moveTo(x-3,y-1);cx.lineTo(x,y+4);cx.lineTo(x+3,y-1);cx.fill();cx.fillStyle=col||"#3a0d08";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(text,x,y-9)}
function shadow(x,y,w){cx.fillStyle="#0c080455";cx.beginPath();cx.ellipse(x,y,w,w*.22,0,0,TAU);cx.fill()}
function drawRoleBadge(u,x,y){
 const roles={
  rifle:{label:"RIFLE",color:"#91a978",mark:"chevron"},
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
 else if(c.type==="crater"){out.push({y:ly+.7,f:()=>{const Y=sy(ly+.7);cx.save();cx.translate(x,Y);cx.scale(1,.42);const gr=cx.createRadialGradient(0,0,S*.15,0,0,S*2.8);gr.addColorStop(0,"#100e0bdc");gr.addColorStop(.58,"#292319d9");gr.addColorStop(1,"#76644700");cx.fillStyle=gr;cx.beginPath();cx.arc(0,0,S*2.8,0,TAU);cx.fill();cx.strokeStyle="#a18a5b88";cx.lineWidth=1.4;cx.beginPath();cx.arc(0,0,S*1.9,0,TAU);cx.stroke();cx.restore()}})}
 else if(c.type==="ruin"){out.push({y:ly+1.2,f:()=>{const Y=sy(ly+1.2);shadow(x,Y,S*1.9);cx.lineWidth=1.2;cx.strokeStyle="#28251e";cx.fillStyle="#817866";cx.beginPath();cx.moveTo(x-S*1.5,Y);cx.lineTo(x-S*1.35,Y-S*2.2);cx.lineTo(x-S*.55,Y-S*1.4);cx.lineTo(x-S*.15,Y-S*2.8);cx.lineTo(x+S*.35,Y-S*1.2);cx.lineTo(x+S*1.25,Y-S*1.9);cx.lineTo(x+S*1.4,Y);cx.closePath();cx.fill();cx.stroke();cx.fillStyle="#25221c";cx.fillRect(x-S*.55,Y-S*.8,S*.45,S*.8);cx.fillRect(x+S*.35,Y-S*.65,S*.35,S*.65);cx.fillStyle="#a99a7a";for(let k=0;k<5;k++){const rx=x-S*1.05+k*S*.52,ry=Y-S*(.18+(k%2)*.12);cx.fillRect(rx,ry,S*.18,S*.13)}cx.strokeStyle="#40392e";cx.lineWidth=1;cx.beginPath();cx.moveTo(x-S*1.1,Y-S*.18);cx.lineTo(x-S*.72,Y-S*.48);cx.lineTo(x-S*.35,Y-S*.12);cx.lineTo(x+.05*S,Y-S*.4);cx.stroke()}})}
 else if(c.type==="logs")for(let row=0;row<4;row++){const y=ly-3.6+row*2.4;out.push({y:y+1.4,f:()=>{const Y=sy(y+.6);shadow(x,Y+S*.7,S*1.3);cx.lineCap="round";for(const [dz,dx] of[[0,.3],[0,-.5],[.75,-.1]]){limb(cx,[x+dx*S-S*.2,Y-dz*S-S*.6,x+dx*S+S*.2,Y-dz*S+S*.8],S*.7,"#5d4428");disc(cx,x+dx*S+S*.2,Y-dz*S+S*.8,S*.3,"#a5814f")}}})}
 else if(c.type==="teeth")for(let row=0;row<4;row++){const y=ly-3.4+row*2.3;out.push({y:y+.8,f:()=>{const Y=sy(y+.8);shadow(x,Y,S*1.3);cx.lineWidth=1.2;cx.strokeStyle="#2a2a24";poly(cx,[x-S,Y,x-S*.5,Y-S*1.7,x+S*.2,Y-S*1.8,x+S*.2,Y],"#a3a191");poly(cx,[x+S*.2,Y,x+S*.2,Y-S*1.8,x+S*.8,Y-S*1.4,x+S*1.1,Y],"#77766a")}})}
 return out}
function wire(w){const x=sx(w.x),out=[];if(x<-40||x>W+40)return out;for(let i=0;i<3;i++){const y=LANES[w.lane]-3+i*3.4;out.push({y,f:()=>{const Y=sy(y);limb(cx,[x-S*.2,Y,x,Y-S*1.8],Math.max(1.5,S*.2),"#4a3826");cx.strokeStyle="#22201b";cx.lineWidth=1;for(let k=0;k<7;k++){cx.beginPath();cx.ellipse(x+Math.sin(k*2)*2,Y-S*.7+(k-3)*S*.45,S*.7,S*.55,.4,0,TAU);cx.stroke()}}})}return out}
function render(){cx.setTransform(DPR,0,0,DPR,0,0);const sh=cam.shake,ox=(R()-.5)*sh,oy=(R()-.5)*sh*.6;cx.fillStyle="#22201a";cx.fillRect(0,0,W,H);cx.translate(ox,oy);
 const bx=(cam.x-W/2/S-X0)*S;cx.drawImage(bg,bx*BGS,0,W*BGS,bg.height,0,TOP-SKY-cam.y*S,W,bg.height/BGS);
 for(const p of[0,1]){const x=sx(p?LEN:0);cx.strokeStyle=G.P[p].D.tag+"88";cx.setLineDash([6,8]);cx.lineWidth=2;cx.beginPath();cx.moveTo(x,sy(2));cx.lineTo(x,sy(DEPTH));cx.stroke();cx.setLineDash([])}
 const L=[];for(const c of G.covers)L.push(...prop(c));for(const w of G.wire)L.push(...wire(w));
 for(const n of G.mines){if(n.p!==G.me&&G.mode!=="pvp")continue;const x=sx(n.x),y=sy(n.y);cx.fillStyle="#2b2e1c";cx.beginPath();cx.ellipse(x,y,U*.6,U*.28,0,0,TAU);cx.fill();cx.strokeStyle="#e3b94f99";cx.lineWidth=1;cx.stroke()}
 for(const c of G.cas){const x=sx(c.x);if(x<-60||x>W+60)continue;L.push({y:c.y,f:()=>{const y=sy(c.y);drawProne(c.fac,c.moving&&Math.floor(G.t*2.2+c.seed)%2?"crawl2":"down","",false,x,y+(c.moving?0:Math.sin(G.t*2+c.seed)*.6),c.dir)}})}
 for(const f of G.fx){if(f.type==="body")L.push({y:f.y-.3,f:()=>drawProne(f.fac,"dead","",false,sx(f.x),sy(f.y),f.dir,Math.min(1,f.t/8))});
  else if(f.type==="wreck")L.push({y:f.y,f:()=>{shadow(sx(f.x),sy(f.y),VEH[f.veh].hull*.55*PPM*S);drawVehicle(f.veh,sx(f.x),sy(f.y),f.dir,0,false,true)}})}
 for(const u of G.U){const P=G.P[u.p],trenchy=u.cover&&u.cover.type==="trench";
  for(const m of u.m){const x=sx(m.x);if(x<-S*24||x>W+S*24)continue;
   if(G.camp&&G.M.night&&u.p===1&&!u.seen)continue;
   L.push({y:m.y,f:()=>{const y=sy(m.y),dir=m.face||P.dir;
    if(m.veh){const integrity=clamp(m.hp/(m.max||1),0,1),damage=integrity<=.34?2:integrity<=.68?1:0;shadow(x,y,VEH[m.veh].hull*.55*PPM*S);drawVehicle(m.veh,x-(m.flash>.08?dir*2:0),y+(m.moving?Math.sin(m.walk*3)*.7:0),dir,m.moving?Math.floor(m.walk*2)%3:0,m.flash>0,false,damage);return}
    if(!trenchy&&!m.moving&&!m.res&&(m.pin||0)>55){shadow(x,y,U*1.6);drawProne(P.key,"fire",m.s,m.flash>.07,x,y,dir);if(m.hit>0)disc(cx,x,y-U,U*.35,"#b8321ecc");return}
    if(m.res&&m.res.stage==="treat"){shadow(x,y,U*.8);drawSoldier(P.key,m.s,"k",false,x,y,dir,1,m.kitTier||0);return}
    const inT=trenchy&&!m.moving&&!m.res,pose=m.moving?"w"+(Math.floor(m.walk)%6):(u.cover&&!inT)||u.dig||u.lay||(m.pin||0)>55?"k":"s",fl=m.flash>.07&&m.s!=="remote";
    if(inT){cx.save();cx.beginPath();cx.rect(x-U*7,y-U*9,U*14,U*9-U*.9);cx.clip();drawSoldier(P.key,m.s,pose,fl,x,y+U*.75,dir,1,m.kitTier||0);cx.restore();cx.fillStyle="#2a2013";cx.fillRect(x-U*.9,y-U*.9,U*1.9,U*.22)}
    else{shadow(x,y,U*.8);drawSoldier(P.key,m.s,pose,fl,x-(m.flash>.1?dir:0),y,dir,1,m.kitTier||0)}
    if(m.hit>0)disc(cx,x,y-U*2,U*.35,"#b8321ecc")}})}}
 L.sort((a,b)=>a.y-b.y);for(const o of L)o.f();
 // drones waiting over their crews, then ordnance
 cx.lineCap="round";const quad=(x,y,s)=>{cx.strokeStyle="#111";cx.lineWidth=Math.max(1.5,s*.16);cx.beginPath();cx.moveTo(x-s,y-s*.3);cx.lineTo(x+s,y+s*.3);cx.moveTo(x+s,y-s*.3);cx.lineTo(x-s,y+s*.3);cx.stroke();cx.fillStyle="#232320";cx.fillRect(x-s*.4,y-s*.2,s*.8,s*.4);cx.fillStyle="#5a5f3c";cx.fillRect(x-s*.25,y+s*.2,s*.5,s*.3);cx.fillStyle="#d8dcd855";for(const a of[-1,1])for(const b of[-1,1]){cx.beginPath();cx.ellipse(x+a*s,y+b*s*.3,s*.55,s*.14,0,0,TAU);cx.fill()}};
 for(const u of G.U)if(u.k==="drone"&&u.m.some(m=>m.w[0]==="fpv"))quad(sx(u.x+G.P[u.p].dir*3),sy(LANES[u.lane]-6+Math.sin(G.t*3+u.id)*.4),U*.8);
 for(const s of G.shots){if(s.t<0)continue;const k=s.t/s.dur,at=q=>[sx(s.x0+(s.x1-s.x0)*q),sy(s.y0+(s.y1-s.y0)*q)-arc(s,q)*U];const[a,b]=at(k);
  if(s.k==="fpv")quad(a,b,U*.8);else{const[c,d]=at(Math.max(0,k-(s.k==="tr"?.3:.14)));cx.strokeStyle=s.k==="tr"?"#fff0b0":s.k==="gl"?"#222":"#ffd070";cx.lineWidth=s.k==="tr"?1.3:s.k==="shell"?3.5:2.8;cx.beginPath();cx.moveTo(c,d);cx.lineTo(a,b);cx.stroke()}}
 for(const b of G.bombs){if(b.t<1.1){const x=sx(b.x-b.t*4),y=sy(b.y)-b.t*U*26;limb(cx,[x-U*.5,y-U*1.6,x,y],U*.45,"#3d4128")}}
 for(const f of G.fx){if(f.type==="puff"){const s=f.s*U*1.5,k=f.t/f.max;cx.globalAlpha=f.fire?Math.min(1,k*1.8):Math.min(.85,k*1.3);if(f.fire)cx.globalCompositeOperation="lighter";cx.drawImage(puff(f.col),sx(f.x)-s,sy(f.y)-f.z*U-s,s*2,s*2);cx.globalAlpha=1;cx.globalCompositeOperation="source-over"}
  else if(f.type==="dirt"){cx.fillStyle="#2a2114";const s=f.s*U;cx.fillRect(sx(f.x),sy(f.y)-f.z*U,s,s)}
  else if(f.type==="flash"){const s=f.s*U,x=sx(f.x),y=sy(f.y)-U,g=cx.createRadialGradient(x,y,1,x,y,s);g.addColorStop(0,"#fff5c8");g.addColorStop(.4,"#ff9a2a88");g.addColorStop(1,"#ff6a0000");cx.globalAlpha=f.t/f.max;cx.globalCompositeOperation="lighter";cx.fillStyle=g;cx.fillRect(x-s,y-s,s*2,s*2);cx.globalAlpha=1;cx.globalCompositeOperation="source-over"}}
 // squad markers
 G.hot=[];for(const u of G.U){if(G.camp&&G.M.night&&u.p===1&&!u.seen)continue;const P=G.P[u.p],xs=u.m.map(m=>m.x),mid=xs.reduce((a,b)=>a+b)/xs.length,x=sx(mid),y=sy(Math.min(...u.m.map(m=>m.y)))-(u.K.armor?VEH[u.m[0].veh].top*PPM*S+8:U*5.2);if(x<-30||x>W+30)continue;
  const hp=u.m.reduce((a,m)=>a+m.hp,0)/(u.K.armor?u.m[0].max:42*P.D[u.k][1].length);
  cx.fillStyle="#100e08cc";cx.fillRect(x-17,y,34,5);cx.fillStyle=P.D.tag;cx.fillRect(x-16,y+1,32*clamp(hp,0,1),3);
  drawRoleBadge(u,x,y);
  const pin=u.K.armor?0:squadPin(u);if(pin>8){cx.fillStyle="#100e08cc";cx.fillRect(x-17,y+6,34,4);cx.fillStyle=pin>55?"#ff9a2a":"#e8d27a";cx.fillRect(x-16,y+7,32*pin/100,2);if(pin>55){cx.fillStyle="#ffb347";cx.font="bold 10px sans-serif";cx.textAlign="center";cx.textBaseline="bottom";cx.fillText("PINNED",x,y-1)}}
  const job=u.dig||u.lay;if(job){cx.fillStyle="#100e08cc";cx.fillRect(x-20,y+11,40,6);cx.fillStyle="#9fd46a";cx.fillRect(x-19,y+12,38*clamp(job.t/job.need,0,1),4)}
  if(u.id===G.sel){
   // Selected element: pulsing ground halo, individual contact rings and command brackets.
   const pulse=.5+.5*Math.sin(G.t*4.2),ys=u.m.map(m=>m.y),minY=Math.min(...ys),maxY=Math.max(...ys);
   const left=Math.min(...u.m.map(m=>sx(m.x)))-U*1.35,right=Math.max(...u.m.map(m=>sx(m.x)))+U*1.35;
   const top=sy(minY)-U*1.25,bottom=sy(maxY)+U*.35,corner=Math.max(5,U*.48);
   cx.save();cx.strokeStyle=`rgba(255,220,112,${.52+.35*pulse})`;cx.lineWidth=1.5;cx.setLineDash([5,4]);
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
 campOverlay();cx.setTransform(DPR,0,0,DPR,0,0);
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
 const order=u?(u.order==="adv"?"ADVANCING":u.order==="retreat"?"RETREATING":u.charge?"CHARGING":u.dig?"DIGGING":u.lay?"MINELAYING":u.cover?"IN COVER":"HOLDING"):"NO SQUAD SELECTED";
 set("intelPosture",u?(unitName(G.P[u.p].D,u.k)+" · "+order+" · LANE "+(u.lane+1)):order);
}
function hud(){const P=G.P[G.me];$("m1").style.width=clamp(G.P[0].morale,0,100)+"%";$("m2").style.width=clamp(G.P[1].morale,0,100)+"%";
 $("sup").textContent=P.sup|0;$("inc").textContent="+"+(G.camp?G.M.inc:Math.round(15*(P.up.supply?1.25:1)))+"/s";$("upBtn").textContent="★ "+P.pts+" "+uiText("Upgrade","升級");$("upBtn").classList.toggle("on",P.pts>0);
 $("stat").textContent=G.mode==="pvp"?"P1 "+(G.P[0].sup|0)+" · P2 "+(G.P[1].sup|0):G.mode==="defend"?(G.counter?"COUNTER-ATTACK":"Wave "+G.wave+"/5"+(G.wave<5?" · next "+Math.ceil(G.waveT)+"s":"")):"Skirmish";
 if(G.camp){const i=G.M.id;$("stat").textContent=G.deploy?uiText("DEPLOYMENT","佈防中"):i===0?uiText("WAVE ","第 ")+G.wave+"/4":i===1?uiText("OBJECTIVES ","據點 ")+G.flags.filter(f=>f.p>=1).length+"/3 · "+uiText("COLUMN ","縱隊 ")+(G.limit/60|0)+":"+String((G.limit%60)|0).padStart(2,"0"):uiText("ENEMY UNITS ","殘敵 ")+G.U.filter(u=>u.p===1).length;const k=G.wave+"|"+G.helis.length+"|"+G.deploy;if(k!==G.ck){G.ck=k;cbar()}}
 if(G.cas.length){const n=G.cas.filter(c=>c.p===G.me).length;if(n&&G.mode!=="pvp")$("stat").textContent+=" · ✚ "+n+" down"}
 updateBattleIntel();
 decks.forEach((d,p)=>{if(!d)return;for(const c of d){const cd=G.P[p].cd[c.k]||0,max=c.k[0]==="f"?(c.k==="fire1"?45:26):KINDS[c.k].cd;if(G.camp&&c.k==="ifv"&&!G.bmd)c.el.style.display="none";c.el.querySelector("u").style.height=cd>0?cd/max*100+"%":"0";c.el.style.filter=G.P[p].sup<c.cost?"grayscale(1) brightness(.65)":"";c.el.classList.toggle("on",G.armed[p]===c.k)}});
 const w=mini.clientWidth,h=mini.clientHeight;if(!w)return;if(mini.width!==w){mini.width=w;mini.height=h}mx.clearRect(0,0,w,h);const mapx=x=>x/LEN*w;
 mx.fillStyle="#7a6a44";for(const c of G.covers)mx.fillRect(mapx(c.x)-1,c.lane*h/3+1,2,h/3-2);
 for(const u of G.U){if(G.camp&&G.M.night&&u.p===1&&!u.seen)continue;mx.fillStyle=G.P[u.p].D.tag;const s=u.K.armor?7:4;mx.fillRect(mapx(u.x)-s/2,u.lane*h/3+h/6-s/2,s,s)}
 mx.fillStyle="#fff";for(const c of G.cas)mx.fillRect(mapx(c.x)-1,c.y/DEPTH*h-1,2,2);
 mx.strokeStyle="#fff9";mx.strokeRect(mapx(cam.x-spanW()/2),1,mapx(spanW()),h-2)}
/* ---------- input ---------- */
let drag=null,pinch=null;const pts=new Map();
const spread=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
cv.onpointerdown=e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});cv.setPointerCapture(e.pointerId);if(pts.size===2){pinch={d:spread()||1,z:zoom};drag=null}else if(pts.size===1)drag={x:e.clientX,y:e.clientY,c:cam.x,cy:cam.y,moved:false}};
cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(!G)return;
 if(pinch&&pts.size===2){const z=pinch.z*spread()/pinch.d;if(Math.abs(z-zoom)>.08)setZoom(z);return}
 if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>8)drag.moved=true;if(drag.moved){cam.x=clampCam(drag.c-dx/S);cam.y=drag.cy-dy/S;clampY()}};
cv.onpointerup=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(!drag||!G||G.over){drag=null;return}if(!drag.moved)tap(e.clientX,e.clientY);drag=null};
cv.onpointercancel=e=>{pts.delete(e.pointerId);pinch=null;drag=null};
cv.addEventListener("wheel",e=>{if(!G)return;e.preventDefault();setZoom(zoom*(e.deltaY<0?1.12:1/1.12))},{passive:false});
function tap(px,py){const wx=(px-W/2)/S+cam.x,wy=(py-TOP)/S+cam.y;$("upg").style.display="none";
 let p=G.me;if(G.mode==="pvp")p=G.armed[0]&&G.armed[1]?(wx<LEN/2?0:1):G.armed[1]?1:0;
 const k=G.armed[p];
 if(k){if(G.pause)return;
  if(G.camp&&G.deploy&&k[0]!=="f"){if(deployAt(k,wx,wy)){if(k==="ifv")G.bmd=false;G.armed[p]=null}else toast(uiText("INSUFFICIENT SUPPLIES","補給不足"),800);return}
  if(G.camp&&G.deploy){toast(uiText("ARTILLERY IS AVAILABLE AFTER THE BATTLE STARTS","開戰後才能呼叫炮火支援"),800);return}
  if(k[0]==="f"){if(fireSupport(p,+k[4],clamp(wx,0,LEN),clamp(wy,2,DEPTH-1)))G.armed[p]=null;else toast("NOT READY",700)}
  else{const lane=LANES.reduce((b,y,i)=>Math.abs(y-wy)<Math.abs(LANES[b]-wy)?i:b,0);if(spawn(p,k,lane,false)){if(G.camp&&k==="ifv")G.bmd=false;G.armed[p]=null}else toast("NEED SUPPLY OR COOLDOWN",800)}
  return}
 const chev=(G.hot||[]).find(h=>Math.hypot(h.x-px,h.y-py)<18);if(chev){if(!G.pause)advance(chev.u);return}
 let hit=null,bd=30;for(const u of G.U){if(u.p!==G.me&&G.mode!=="pvp")continue;for(const m of u.m){const d=m.veh?Math.hypot(Math.max(0,Math.abs(sx(m.x)-px)-VEH[m.veh].hull*.5*PPM*S),sy(m.y)-1.4*PPM*S-py):Math.hypot(sx(m.x)-px,sy(m.y)-U*2-py);if(d<bd){bd=d;hit=u}}}
 G.sel=hit?hit.id:null;panel()}
mini.onpointerdown=e=>{const r=mini.getBoundingClientRect();cam.x=clampCam((e.clientX-r.left)/r.width*LEN)};
addEventListener("keydown",e=>{if(!G)return;if(e.key==="ArrowLeft")cam.x=clampCam(cam.x-4);if(e.key==="ArrowRight")cam.x=clampCam(cam.x+4);if(e.key==="+"||e.key==="=")setZoom(zoom*1.15);if(e.key==="-")setZoom(zoom/1.15)});
$("zIn").onclick=()=>setZoom(zoom*1.2);$("zOut").onclick=()=>setZoom(zoom/1.2);
$("start").onclick=()=>{$("cbar").style.display="none";start()};$("pause").onclick=()=>{G.pause=!G.pause;$("pause").textContent=G.pause?"Resume":"Pause"};
$("snd").onclick=()=>{mute=!mute;if(mute&&window.speechSynthesis)speechSynthesis.cancel();$("snd").textContent=mute?"Muted":"Sound"};
$("upBtn").onclick=()=>{$("upg").style.display==="flex"?$("upg").style.display="none":upgrades()};
$("allBtn").onclick=()=>{for(const u of G.U)if(u.p===G.me){if(u.cover){u.skip.add(u.cover.id);u.cover=null}u.order="adv";cancelWork(u)}panel();voiceSay(G.me,"assault");};
$("quit").onclick=$("again").onclick=()=>{G=null;$("cbar").style.display="none";$("cend").innerHTML="";if(window.speechSynthesis)speechSynthesis.cancel();$("hud").style.display="none";$("end").style.display="none";showScreen("mainMenu")};
let last=0,hudT=0;
function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;
 if(G){if(!G.pause&&!G.over)step(dt);else if(G.over)effects(dt);cam.shake*=Math.pow(.02,dt);if(!window.IRON_LINE_PERF?.shouldRender||window.IRON_LINE_PERF.shouldRender(t))render();hudT-=dt;if(hudT<=0){hudT=.1;hud()}}
 requestAnimationFrame(loop)}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&G&&!G.pause&&!G.over){G.pause=true;const b=$("pause");if(b)b.textContent=uiText("Resume","繼續");hud()}});
/* ================= CAMPAIGN: 安托諾夫機場 ================= */
const MIS=[
{id:0,name:"第一關 · 守住跑道",nameEn:"01 · HOLD THE RUNWAY",sub:"2022年2月24日 早上 · VDV 直升機機降",subEn:"24 February 2022 · Morning · VDV helicopter assault",units:["rifle","mg","eng","at"],fires:[0],sup:750,inc:9,deploy:100,recon:2,
 brief:"俄軍空降兵（VDV）乘直升機突襲霍斯托梅利嘅安托諾夫機場，想開一條空中走廊直指基輔。守住跑道，擊退四波進攻。小心：有直升機會喺你背後落兵。撳「刺針」可以打落最近嗰架。",
 briefEn:"Russian VDV airborne troops assault Antonov Airport by helicopter, seeking an air corridor toward Kyiv. Hold the runway and repel four attack waves. Watch your rear: helicopters may land troops behind your line. Use the Stinger command to engage the nearest helicopter.",
 stars:["守住機場","陣亡 3 人或以下","擊落最少 1 架直升機"],starsEn:["Hold the airfield","No more than 3 KIA","Shoot down at least 1 helicopter"]},
{id:1,name:"第二關 · 黃昏反攻",nameEn:"02 · THE COUNTERATTACK",sub:"同日黃昏 · 逐點奪返機場",subEn:"24 February 2022 · Dusk · Retake the airfield",units:["rifle","mg","eng","at","drone","sniper"],fires:[0,1],sup:800,inc:8,deploy:85,recon:2,
 brief:"VDV 佔咗機場，挖咗壕等援軍。依次攻佔三個據點：步兵企入黃色旗位、清走附近敵人就會佔領。俄軍地面縱隊 8 分鐘後到，到時未奪返就算失敗。",
 briefEn:"VDV troops have seized the airfield and dug in while awaiting reinforcements. Capture the three marked objectives in sequence: move infantry into each yellow zone and clear nearby enemies. A Russian ground column will arrive in eight minutes. Retake the objectives before it reaches the airfield.",
 stars:["奪返三個據點","6 分鐘內完成","陣亡 4 人或以下"],starsEn:["Recapture all three objectives","Complete within 6 minutes","No more than 4 KIA"]},
{id:2,name:"第三關 · 機庫清剿",nameEn:"03 · CLEAR THE HANGARS",sub:"入夜 · 改編情節",subEn:"Nightfall · Fictionalised scenario",units:["rifle","mg","eng","drone","sniper"],fires:[],sup:650,inc:3,deploy:58,recon:3,night:true,
 brief:"【改編，並非史實】機庫區仲有 VDV 殘部匿喺黑暗入面。行近先見到佢哋。照明彈可以短暫照亮全場。補給有限，兵死一個少一個。",
 briefEn:"FICTIONALISED SCENARIO — VDV remnants remain concealed in the hangar district. Enemy positions become visible at close range. Flares briefly illuminate the battlefield. Supplies are limited; every casualty matters.",
 stars:["清除全部殘敵","陣亡 3 人或以下","所有老兵生還"],starsEn:["Eliminate all remaining enemies","No more than 3 KIA","All veterans survive"]}];
const NAMES=[
"Oleksandr Koval","Dmytro Hrytsenko","Andriy Melnyk","Yurii Bondar","Mykhailo Shevchenko","Ivan Tkachenko","Oleh Marchenko","Petro Kovalenko","Vasyl Moroz","Roman Savchuk","Taras Boyko","Maksym Kravets","Artem Lysenko","Viktor Polishchuk","Daniil Kravchenko","Serhii Tkachenko","Nazar Oliinyk","Ostap Pavlenko","Stepan Klymenko","Yevhen Rudenko","Mykola Doroshenko","Bohdan Shulha","Vladyslav Romaniuk","Kateryna Hnatiuk","Iryna Melnyk","Olena Kovtun"];

const PERKS={optics:["Thermal Optics","+18% damage for all units","熱像鏡","全隊傷害 +18%"],cover:["Field Fortifications","+25% cover effectiveness","野戰工事","掩體效果再好 25%"],medic:["Combat Medic","Improved chance of returning wounded soldiers to duty","戰地急救","傷兵歸隊機會大增"],ammo:["Additional Ammunition","+250 starting supplies","額外彈藥","開局補給 +250"]};
const fresh=()=>({n:1,stars:[0,0,0],roster:[],perks:[],bmd:false,nid:1,history:[],units:{},requisition:3});
const campSave=()=>{const C=save.camp||(save.camp=fresh());C.units=C.units||{};C.requisition=C.requisition??3;C.roster=C.roster||[];C.history=C.history||[];return C;};
function campMenu(){const C=campSave(),alive=C.roster.filter(r=>!r.dead),dead=C.roster.filter(r=>r.dead),hub=$("campaignMissions"),zh=uiText("en","zh")==="zh";if(hub){hub.innerHTML="";MIS.forEach((M,i)=>{const b=document.createElement("button");b.className="missionCard";b.disabled=i>=C.n;b.innerHTML='<span class="missionNo">0'+(i+1)+'</span><span><b>'+(zh?M.name:M.nameEn)+'</b><small>'+(i>=C.n?uiText("LOCKED · Complete the previous mission","未解鎖 · 完成上一項任務"):(zh?M.sub:M.subEn))+' · '+'★'.repeat(C.stars[i])+'☆'.repeat(3-C.stars[i])+'</small></span>';b.onclick=()=>{selectedMission=i;renderDifficulty();showScreen("difficultyScreen")};hub.appendChild(b)})}const summary=C.roster.length?uiText("PERSONNEL: ","人員：")+alive.length+uiText(" active · "," 現役 · ")+alive.filter(r=>r.xp>=2).length+uiText(" veterans · "," 老兵 · ")+dead.length+" KIA":uiText("No campaign personnel records yet. Your tactical group will be registered after its first deployment.","目前沒有戰役人事紀錄。首次部署後將建立分隊名冊。");if($("hubRoster"))$("hubRoster").textContent=summary+(C.history&&C.history.length?"\n\n"+uiText("LAST ACTION: ","最近行動：")+C.history[C.history.length-1].result+" · "+C.history[C.history.length-1].mission:" ");if($("roster"))$("roster").textContent=summary;$("creset").onclick=()=>{if($("creset").dataset.arm){save.camp=fresh();persist();delete $("creset").dataset.arm;$("creset").textContent=uiText("RESET CAMPAIGN","重設戰役");campMenu()}else{$("creset").dataset.arm=1;$("creset").textContent=uiText("TAP AGAIN TO CONFIRM RESET","再按一次確認重設")}}}
function campStart(i){const base=MIS[i],C=campSave(),D=DIFFICULTIES[selectedDifficulty]||DIFFICULTIES.regular,M=Object.assign({},base,{sup:Math.round(base.sup*D.supply),inc:base.inc*D.income});
 const ua=Object.assign({},SIDES.ua,{veh:Object.assign({},SIDES.ua.veh)}),vdv=Object.assign({},SIDES.ru,{short:"VDV",name:"VDV"});
 ua.veh.ifv=[SIDES.ru.veh.ifv[0],uiText("Captured BMD-2","繳獲 BMD-2"),SIDES.ru.veh.ifv[2]];
 const side=(k,D,dir,sup)=>({key:k,D,morale:100,sup,cd:{},up:{},xp:0,pts:0,dir});
 G={t:0,mode:"campaign",me:0,theatre:"donbas",camp:true,M,P:[side("ua",ua,1,M.sup),side("ru",vdv,-1,0)],U:[],fx:[],shots:[],bombs:[],scars:[],armed:[null,null],sel:null,over:false,pause:false,wave:0,waveT:0,counter:false,uid:0,ai:3,cas:[],mines:[],blood:[],saved:[0,0],
  deploy:true,difficulty:selectedDifficulty,enemyScale:D.enemy,used:new Set(),recs:[],evac:[],helis:[],flags:[],helidown:0,recon:M.recon,stinger:i===0?3:0,flare:0,spawnX:undefined,medic:C.perks.includes("medic"),bmd:i===2&&C.bmd,intel:0};
 for(const p of C.perks){if(p==="ammo")G.P[0].sup+=250;else if(p!=="medic")G.P[0].up[p]=1}
 buildMap();layout();cam.y=0;cam.x=clampCam(i===0?75:i===1?95:55);
 hideScreens();$("end").style.display="none";$("hud").style.display="block";$("upg").style.display="none";$("dock2").style.display="none";$("pause").textContent="Pause";$("cbar").style.display="flex";
 $("n1").textContent="4TH RR BRIGADE";$("n2").textContent="VDV";drawFlag($("f1"),"ua");drawFlag($("f2"),"ru");
 decks=[null,null];deck(0,$("cards"));setupEnemies();panel();cbar();
 toast(uiText("DEPLOYMENT PHASE: Select units → tap the map to position them. Press START when ready.","佈防階段：選擇部隊 → 點擊地圖部署。準備好後按「開戰」。"),4200);
 try{ac=ac||new AudioContext();ac.resume()}catch(e){}}
/* ---- maps ---- */
function campMap(){const i=G.M.id,cov=(type,x,lane)=>G.covers.push({type,x,lane,id:G.covers.length});
 const rows=[ // [type,x,lanes]
  [["trench",72,"012"],["bags",30,"02"],["wall",48,"1"],["bags",96,"02"],["crater",112,"1"],["teeth",128,"0"],["crater",150,"12"],["ruin",176,"02"],["logs",205,"1"]],
  [["trench",62,"012"],["logs",40,"02"],["crater",88,"012"],["logs",104,"1"],["trench",120,"012"],["wall",142,"02"],["teeth",154,"1"],["bags",170,"012"],["crater",190,"1"],["trench",214,"012"],["wall",234,"02"]],
  [["bags",40,"012"],["teeth",66,"02"],["wall",84,"012"],["bags",108,"1"],["teeth",124,"02"],["ruin",140,"1"],["bags",158,"02"],["teeth",178,"012"],["wall",198,"02"],["bags",216,"1"],["wall",236,"012"]]][i];
 for(const [t,x,ls] of rows)for(const l of ls)cov(t,x,+l);G.nextCover=G.covers.length;
 const wires=[[140,158],[108,158],[96]][i];for(const x of wires)for(let l=0;l<3;l++)if((l+x)%3!==1)G.wire.push({x,lane:l});
 const wrecks=[[],[["t90",138,4],["leo",100,37],["t90",196,27]],[["t90",100,3],["leo",170,38],["t90",226,15]]][i];
 for(const [v,x,y] of wrecks){const spr=VEH[v]?v:Object.keys(VEH)[0];G.fx.push({type:"wreck",veh:spr,x,y,dir:x%2?1:-1,t:1e9,smk:R()})}}
/* ---- scenery ---- */
function paintCamp(){const i=G.M.id,r=rnd(101+i*37),ww=(X1-X0)*S,MW=X1-X0,hh=SKY+Math.max(DEPTH+2,viewH()+cam.dock/S+2)*S;BGS=Math.min(DPR,Math.sqrt(11e6/(ww*hh)),16000/ww);bg=mk(ww*BGS,hh*BGS);const g=bg.getContext("2d");bgx=g;g.scale(BGS,BGS);g.translate(-X0*S,SKY);
 const X=x=>x*S,Y=y=>y*S,deep=(hh-SKY)/S+2,blot=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(X(x),Y(y),a*S,b*S,(r()-.5)*.6,0,TAU);g.fill()},box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const skyc=[["#8f9aa2","#d7d6cc"],["#3b3f63","#e89a55"],["#05070f","#1c2438"]][i];const sk=g.createLinearGradient(0,-SKY,0,0);sk.addColorStop(0,skyc[0]);sk.addColorStop(1,skyc[1]);box(X(X0),-SKY,ww,SKY+2,sk);
 if(i===1){const sun=g.createRadialGradient(X(30),-SKY*.2,2,X(30),-SKY*.2,SKY*1.4);sun.addColorStop(0,"#ffe7a8ee");sun.addColorStop(1,"#ff8a3000");box(X(X0),-SKY,ww,SKY,sun)}
 if(i===2)for(let k=0;k<220;k++)box(X(X0+r()*MW),-r()*SKY,1.4,1.4,"#ffffff66");
 else for(let k=0;k<90;k++)blot(X0+r()*MW,-(.2+r()*.8)*SKY/S,4+r()*10,.4+r()*1.2,i?"#2a1d3022":"#eeeae030");
 // far pines
 g.fillStyle=["#59624e","#2d2a2c","#0b0f14"][i];for(let x=X0;x<X1;x+=1.6+r()*1.8){const h=SKY*(.14+r()*.22);g.beginPath();g.moveTo(X(x-1.4),3);g.lineTo(X(x),-h);g.lineTo(X(x+1.4),3);g.fill()}
 const u=Math.max(SKY,60)/60,dim=["#000000","#000000","#000000"];
 const tower=(x,broken)=>{const px=X(x),c=["#b9b6a8","#6b5d5a","#232a36"][i];g.save();g.translate(px,2);box(-6*u,-42*u,12*u,42*u,c);g.fillStyle=c;g.beginPath();g.moveTo(-16*u,-54*u);g.lineTo(16*u,-54*u);g.lineTo(11*u,-42*u);g.lineTo(-11*u,-42*u);g.fill();
  box(-14*u,-52*u,28*u,6*u,i===2?"#10151d":"#35505c");for(let k=-10;k<=10;k+=5)box(k*u,-52*u,u,6*u,c);box(-13*u,-57*u,26*u,3*u,c);box(-u,-68*u,2*u,11*u,"#222");
  if(broken){g.fillStyle="#15110ecc";g.beginPath();g.moveTo(3*u,-54*u);g.lineTo(16*u,-54*u);g.lineTo(9*u,-44*u);g.lineTo(5*u,-49*u);g.fill()}g.restore()};
 const hangar=(x,w,burnt)=>{const px=X(x),W2=X(w)/2,h=Math.min(46*u,SKY*.85),c=["#8f958c","#57504e","#1c222b"][i];g.save();g.translate(px,3);
  g.fillStyle=c;g.beginPath();g.moveTo(-W2,0);g.lineTo(-W2,-h*.5);g.quadraticCurveTo(0,-h*1.35,W2,-h*.5);g.lineTo(W2,0);g.fill();
  g.fillStyle="#0d0f10dd";g.fillRect(-W2*.7,-h*.55,W2*1.4,h*.55);g.strokeStyle="#00000055";g.lineWidth=1;for(let k=-W2;k<W2;k+=W2/8){g.beginPath();g.moveTo(k,0);g.lineTo(k,-h*.55);g.stroke()}
  if(burnt){g.fillStyle=skyc[1];for(let k=0;k<4;k++){g.beginPath();const bx=-W2*.6+k*W2*.38;g.moveTo(bx,-h*.95);g.lineTo(bx+W2*.14,-h*.72);g.lineTo(bx+W2*.24,-h*.98);g.fill()}}g.restore()};
 const mriya=(x,wreck)=>{g.save();g.translate(X(x),-6*u);const k=Math.max(u,S*.16);const c=wreck?"#4a4644":["#eceee8","#d8b59a","#666"][i];g.fillStyle=c;g.strokeStyle="#22252a";g.lineWidth=1;
  if(wreck){g.rotate(.05)}g.beginPath();g.ellipse(0,0,60*k,6*k,0,0,TAU);g.fill();g.stroke();if(!wreck){box(-52*k,-1.2*k,104*k,2.4*k,"#2f6fb5")}
  poly(g,[-6*k,-4*k,-34*k,-13*k,-24*k,-13*k,16*k,-4*k],c);for(let e=0;e<3;e++){g.fillStyle="#3c4046";g.beginPath();g.ellipse((-28+e*11)*k,(-10+e*1.8)*k,4*k,2*k,0,0,TAU);g.fill()}
  poly(g,[-52*k,-3*k,-70*k,-8*k,-50*k,-6*k],c);poly(g,[-70*k,-8*k,-72*k,-22*k,-64*k,-8*k],c);poly(g,[-54*k,-6*k,-55*k,-20*k,-48*k,-6*k],c);
  if(wreck){g.fillStyle=skyc[1];g.beginPath();g.moveTo(8*k,-9*k);g.lineTo(18*k,9*k);g.lineTo(26*k,-9*k);g.fill()}for(const w of[-34,-4,8,40])disc(g,w*k,7*k,2.4*k,"#141414");g.restore()};
 if(i===0){hangar(30,46,false);mriya(32,false);tower(68,false);hangar(236,30,false)}
 if(i===1){hangar(232,48,true);tower(196,true);tower(-14,false)}
 if(i===2){hangar(70,40,true);hangar(130,54,true);mriya(132,true);hangar(204,50,true);tower(248,true)}
 // ground
 const gc=[["#8d9069","#666845","#45442f"],["#8a6a45","#5f4a30","#33281c"],["#2a2e33","#1d2126","#121418"]][i],gr=g.createLinearGradient(0,0,0,Y(DEPTH+8));gr.addColorStop(0,gc[0]);gr.addColorStop(.3,gc[1]);gr.addColorStop(1,gc[2]);box(X(X0),0,ww,Y(deep),gr);
 for(let k=0;k<700;k++)blot(X0+r()*MW,r()*deep,.6+r()*3,.2+r(),r()<.5?"#0000002e":"#d8cf9a1c");
 for(let k=0;k<9000;k++)box(X(X0+r()*MW),Y(r()*deep),1+r()*2,1+r(),r()<.55?"#10100a50":"#e0d8b025");
 const slab=(a,b,c)=>{box(X(a),Y(1),X(b-a),Y(deep),c);g.strokeStyle="#0000002a";g.lineWidth=1;for(let x=a;x<=b;x+=9){g.beginPath();g.moveTo(X(x),Y(1));g.lineTo(X(x-3),Y(deep));g.stroke()}for(let y=4;y<deep;y+=7){g.beginPath();g.moveTo(X(a),Y(y));g.lineTo(X(b),Y(y));g.stroke()}for(let k=0;k<(b-a)*3;k++)blot(a+r()*(b-a),r()*deep,.3+r()*2,.15+r()*.6,"#0000001c")};
 if(i===0){slab(X0,66,"#8b8a80ee");slab(128,206,"#55585aee");for(let y=2;y<deep;y+=7)box(X(166),Y(y),X(1.1),Y(3.8),"#e8e4d4cc");for(const x of[131,202])box(X(x),Y(1),X(.6),Y(deep),"#e8c84a99");for(let x=140;x<194;x+=5)if(Math.abs(x-166)>6)box(X(x),Y(1.5),X(2),Y(4),"#e8e4d4aa");box(X(22),Y(1),X(.5),Y(deep),"#e8c84aaa")}
 if(i===1){for(let x=X0;x<140;x+=4.5){g.strokeStyle="#2a1d1066";g.lineWidth=S*1.3;g.beginPath();g.moveTo(X(x),Y(1));g.lineTo(X(x-9),Y(deep));g.stroke()}box(X(X0),Y(23),X(154-X0),Y(7),"#7a6248cc");slab(156,X1,"#59534ddd");
  g.strokeStyle="#b9b2a2";g.lineWidth=Math.max(1,S*.14);for(let y=1;y<deep;y+=2.6){if(y>17&&y<31)continue;box(X(152),Y(y)-S*2,S*.35,S*2.2,"#8f897c");g.beginPath();g.moveTo(X(152),Y(y)-S*1.6);g.lineTo(X(152),Y(y+2.6)-S*1.6);g.stroke()}
  for(let k=0;k<26;k++){const x=r()*90,y=r()<.5?1+r()*3:37+r()*8;g.fillStyle="#2b2415";for(let j=0;j<6;j++)blot(x+(r()-.5)*4,y+(r()-.5)*2,1.6,1,j%2?"#2c3018cc":"#3d3a1ccc")}}
 if(i===2){slab(X0,X1,"#343a42cc");for(const y of[15,27]){g.strokeStyle="#c9a22a55";g.lineWidth=S*.35;g.setLineDash([S*3,S*2]);g.beginPath();g.moveTo(X(X0),Y(y));g.lineTo(X(X1),Y(y));g.stroke();g.setLineDash([])}
  for(let k=0;k<360;k++){const x=X(60+r()*200),y=Y(r()*deep);g.save();g.translate(x,y);g.rotate(r()*6);box(0,0,S*(.3+r()*1.6),S*(.1+r()*.3),r()<.5?"#7b8088aa":"#14161acc");g.restore()}}
 for(let k=0;k<[45,110,70][i];k++)crater(g,(i===1?80:0)+r()*(i===1?190:LEN),r()*deep,.4+r()*1.6);
 for(const c of G.covers){if(c.type==="trench"&&!c.dug&&c.lane===0)trench(g,c.x,r,deep);if(c.dug)trench(g,c.x,rnd(c.id*31+5),deep,LANES[c.lane]-6,LANES[c.lane]+6);if(c.type==="crater")crater(g,c.x,LANES[c.lane],3)}
 grain=mk(128,128);const n=grain.getContext("2d");for(let k=0;k<2600;k++){n.fillStyle=R()<.5?"#0000001e":"#ffffff14";n.fillRect(R()*128,R()*128,1,1)}
 for(const c of G.scars)crater(g,c.x,c.y,c.r);for(const b of G.blood)stain(g,b)}
/* ---- roster & persistent soldier identity ---- */
const PERSONALITIES=["family","veteran","young","cynic","patriot","joker"];
const UNIT_DEVELOPMENT=window.IRON_LINE_UNIT_DEVELOPMENT;
const UNIT_KEYS=Object.keys(UNIT_DEVELOPMENT);

function unitRecord(C,k){C.units=C.units||{};return C.units[k]||(C.units[k]={level:1,xp:0,upgrades:[]})}
function unitBonus(C,k){const r=unitRecord(C,k),u=new Set(r.upgrades||[]),lv=r.level||1,major=u.has("combatRig")||u.has("tripodKit")||u.has("breachKit")||u.has("opticKit")||u.has("payloadKit")||u.has("ghillieKit");return {level:lv,acc:(u.has("marksmanship")||u.has("gunner")||u.has("missileDrill")||u.has("flightSchool")||u.has("observation")?.05:0)+(u.has("missileDrill")||u.has("observation")?.01:0)+(lv>=5?.03:0),rate:u.has("sustained")?.08:0,nerve:((u.has("fireteam")||u.has("fieldcraft")||u.has("reloadDrill")||u.has("precision"))?.12:0)+(lv>=4?.05:0),damage:(u.has("dataLink")?.08:0)+(lv>=5?.03:0),work:u.has("minecraft")?.25:0,kit:major||lv>=5?2:(lv>=4?1:0)}}
function ensureSoldierRecord(r){if(!r.personality)r.personality=PERSONALITIES[(Math.max(0,r.id|0))%PERSONALITIES.length];if(!r.memory)r.memory={deployments:0,survived:0,wounds:0,kia:0,comradesLost:0,lastMission:-1,lastOutcome:""};return r}
function enlist(u){const C=campSave();u.m.forEach((m,i)=>{if(m.veh)return;let r=C.roster.concat(G.recs).find(r=>!r.dead&&!r.rest&&r.k===u.k&&r.slot===i&&!G.used.has(r.id));
 if(!r){const id=C.nid++,taken=new Set(C.roster.concat(G.recs).map(q=>q.name));let name=NAMES.map((q,j)=>NAMES[(j+id*7)%NAMES.length]).find(q=>!taken.has(q))||NAMES[id%NAMES.length]+" "+id;r={id,name,k:u.k,slot:i,xp:0,rest:0,dead:false};G.recs.push(r)}
 ensureSoldierRecord(r);const ub=unitBonus(C,u.k);G.used.add(r.id);m.rid=r.id;m.personality=r.personality;m.unitLevel=ub.level;m.unitAcc=ub.acc;m.unitRate=ub.rate;m.unitNerve=ub.nerve;m.unitDamage=ub.damage;m.unitWork=ub.work;m.kitTier=ub.kit;m.memoryNerve=clamp(1+Math.min(.10,r.xp*.025)-Math.min(.18,r.memory.comradesLost*.025)-Math.min(.08,r.memory.wounds*.04),.72,1.1);if(r.xp>=2){m.hp=m.max=54}m.label=(r.xp>=2?"★":"")+r.name+"（"+m.label+"）"})}
/* ---- enemies & flow ---- */
function foe(k,lane,x,hold,attack){const u=spawn(1,k,lane,true,x);if(G.enemyScale&&G.enemyScale!==1)u.m.forEach(m=>{m.hp*=G.enemyScale;m.max*=G.enemyScale});u.m.forEach((m,j)=>{const q=slot(u,m,j);m.x=q.x;m.y=q.y});if(hold){u.order="hold";const c=G.covers.find(c=>c.lane===lane&&Math.abs(c.x-x)<5);if(c&&!u.K.armor)dig(u,c)}u.attack=!!attack;return u}
function setupEnemies(){const i=G.M.id;
 if(i===1){G.flags=[{x:120,p:0},{x:170,p:0},{x:214,p:0}];G.limit=480;
  foe("rifle",0,120,1);foe("mg",1,122,1);foe("rifle",2,120,1);
  foe("mg",0,170,1);foe("at",1,172,1);foe("rifle",2,170,1);foe("ifv",1,188,1);
  foe("rifle",0,214,1);foe("mg",1,214,1);foe("rifle",2,214,1);foe("sniper",0,236,1);foe("ifv",2,234,1)}
 if(i===2){foe("rifle",0,84,1);foe("mg",2,108,1);foe("rifle",1,108,1);foe("rifle",0,140,1);foe("sniper",2,158,1);foe("mg",1,178,1);foe("rifle",2,198,1);foe("ifv",1,208,1);foe("at",0,216,1);foe("rifle",1,236,1);foe("mg",2,236,1)}}
const H_=(x,lane,squads)=>({x,lane,squads});
const WAVES=[{t:6,heli:[H_(128,1,["rifle"]),H_(142,0,["rifle"])],ground:[["rifle",2]]},
 {t:50,heli:[H_(116,2,["rifle","mg"])],ground:[["rifle",1]],strafe:0},
 {t:100,heli:[H_(46,0,["rifle"]),H_(134,2,["at"])],ground:[["rifle",1],["eng",1],["mg",0],["rifle",2]],strafe:1},
 {t:155,heli:[H_(122,0,["rifle"]),H_(122,2,["rifle"]),H_(56,1,["mg"])],ground:[["ifv",1],["rifle",2],["ifv",0],["rifle",1],["mg",2]],strafe:2}];
function launch(w){w.heli.forEach((h,j)=>G.helis.push(Object.assign({px:LEN+30+j*26,t:0,done:false,hover:0,down:false},h)));
 (w.ground||[]).forEach(([k,l],j)=>foe(k,l,LEN-18-j*7,false,true));
 if(w.strafe!==undefined){for(let s=0;s<5;s++)G.bombs.push({x:68+s*5,y:LANES[w.strafe],t:4+s*.25,r:3.2,d:55,p:1});toast(uiText("KA-52 STRAFE! WATCH FOR THE RED IMPACT ZONE","KA-52 掃射！留意紅色攻擊區域"),2200)}else toast(uiText("HELICOPTER! VDV AIR ASSAULT INBOUND","直升機！VDV 正在空降"),2200)}
function campBot(dt){for(const u of G.U){if(u.p!==1||!u.attack||!u.cover)continue;u.botT-=dt;if(u.botT<=0)advance(u)}}
function campStep(dt){const M=G.M,me=G.P[0],i=M.id;G.P[1].morale=Math.max(G.P[1].morale,5);G.flare=Math.max(0,G.flare-dt);G.intel=Math.max(0,G.intel-dt);
 const mine=G.U.filter(u=>u.p===0),foes=G.U.filter(u=>u.p===1);
 for(const u of mine)if(u.x>=LEN-3&&u.order==="adv"){u.order="hold";u.x=LEN-3}
 for(const u of foes){if(!u.seen&&(G.flare>0||u.m.some(m=>m.flash>0||mine.some(o=>Math.abs(o.x-m.x)<(o.k==="drone"||o.k==="sniper"?55:40)))))u.seen=true}
 for(const h of G.helis){if(h.down){h.t+=dt;continue}const tx=h.x;
  if(!h.done){h.px=Math.max(tx,h.px-34*dt);if(h.px<=tx){h.hover+=dt;if(h.hover>2){h.squads.forEach((k,j)=>foe(k,(h.lane+j)%3,h.x+j*4,false,true));h.done=true}}}else h.px+=40*dt;
  if(R()<dt*2)snd(90,.12,.12)}
 G.helis=G.helis.filter(h=>h.down?h.t<.1:!(h.done&&h.px>LEN+50));
 if(i===0){const w=WAVES[G.wave];if(w){G.waveT+=dt;if(G.waveT>=w.t||(G.wave>0&&!foes.length&&!G.helis.some(h=>!h.done)&&w.t-G.waveT>6)){G.waveT=w.t;G.wave++;launch(w)}}
  else if(!foes.length&&!G.helis.some(h=>!h.done))finish(0)}
 if(i===1){const f=G.flags.find(f=>f.p<1);G.limit-=dt;
  if(!f)finish(0);else{const near=(u,d)=>!u.K.armor&&u.m.some(m=>Math.abs(m.x-f.x)<d);const a=mine.some(u=>near(u,9)),b=foes.some(u=>u.m.some(m=>Math.abs(m.x-f.x)<14));
   if(a&&!b){f.p+=dt/5;if(f.p>=1){f.p=1;me.sup+=300;me.morale=Math.min(100,me.morale+15);G.spawnX=f.x-20;const n=G.flags.indexOf(f);toast(uiText("OBJECTIVE "+(n+1)+" RECAPTURED! REINFORCEMENT POINT ADVANCED","已奪回據點 "+(n+1)+"！增援部署點前移"),2600);
     if(n<2){["rifle","rifle","mg"].forEach((k,j)=>foe(k,j,LEN-14-j*5,false,true));if(n){foe("ifv",1,LEN-8,false,true);foe("rifle",1,LEN-30,false,true)}G.bombs.push({x:f.x-4,y:LANES[1],t:6,r:9,d:150,p:1});toast(uiText("RUSSIAN COUNTERATTACK! CLEAR THE RED ZONE","俄軍反攻！撤離紅色區域"),2600)}}}
   if(G.limit<=0){toast(uiText("RUSSIAN GROUND COLUMN HAS ARRIVED","俄軍地面縱隊已抵達"),2500);finish(1)}}}
 if(i===2){if(!foes.length)finish(0);
  if(G.t>70&&!G.patrol){G.patrol=1;let n=0;for(const u of foes)if(u.k==="rifle"&&n++<2){u.attack=true;u.botT=1;if(!u.cover)u.order="adv"}toast(uiText("ENEMY PATROL APPROACHING…","敵軍巡邏隊正在接近……"),2200)}}
 if(!G.over&&!mine.length&&me.sup<100&&!G.cas.some(c=>c.p===0))finish(1)}
/* ---- deploy, buttons ---- */
function deployAt(k,wx,wy){const lane=LANES.reduce((b,y,j)=>Math.abs(y-wy)<Math.abs(LANES[b]-wy)?j:b,0),x=clamp(wx,6,G.M.deploy);G.P[0].cd[k]=0;
 const u=spawn(0,k,lane,false,x);if(!u)return false;G.P[0].cd[k]=0;u.order="hold";
 const c=!u.K.armor&&G.covers.filter(c=>c.lane===lane&&Math.abs(c.x-x)<7&&!G.U.some(o=>o!==u&&o.p===0&&o.cover===c)).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
 if(c)dig(u,c);u.m.forEach((m,j)=>{const q=slot(u,m,j);m.x=q.x;m.y=q.y});G.sel=u.id;panel();return true}
function instantWork(u){const j=u.dig||u.lay;if(j){j.t=j.need;work(u,0)}}
function cbar(){const el=$("cbar");el.innerHTML="";if(!G||!G.camp)return;const btn=(t,f,off,hot)=>{const b=document.createElement("button");b.textContent=t;b.disabled=!!off;if(hot)b.className="hot";b.onclick=()=>{f();cbar()};el.appendChild(b)};
 if(G.deploy)btn(uiText("START ▶","開戰 ▶"),()=>{G.deploy=false;toast(G.M.id===0?uiText("HOLD THE RUNWAY!","守住跑道！"):uiText("ADVANCE! PRESS ALL GO OR ISSUE ORDERS TO EACH UNIT","前進！按「全線推進」或逐隊下達命令"),2600)},false,true);
 if(G.M.id===2)btn(uiText("FLARE ","照明彈 ")+G.recon,()=>{G.recon--;G.flare=9;toast(uiText("FLARE DEPLOYED","已發射照明彈"),900)},!G.recon||G.deploy);
 else btn(uiText("RECON ","偵察 ")+G.recon,()=>{G.recon--;G.intel=14;const w=WAVES[G.wave];if(G.M.id===0&&w){toast(uiText("NEXT WAVE: ","下一波：")+w.heli.map(h=>uiText("HELICOPTER → LANE ","直升機→第")+(h.lane+1)+(h.x<70?uiText(" (REAR!)","路（後方！）"):" lane")).concat((w.ground||[]).map(g=>uiText(g[0]==="ifv"?"IFV → LANE ":"INFANTRY → LANE ",g[0]==="ifv"?"步戰車→第":"步兵→第")+(g[1]+1)+" lane"),w.strafe!==undefined?[uiText("KA-52 STRAFE LANE ","Ka-52 掃第")+(w.strafe+1)]:[]).join(" · "),6000)}else{const f=G.flags.find(f=>f.p<1);if(f)toast(uiText("NEARBY OBJECTIVES: ","目標附近：")+G.U.filter(u=>u.p===1&&Math.abs(u.x-f.x)<22).map(u=>unitName(G.P[1].D,u.k)+uiText(" (LANE ","（第")+(u.lane+1)+uiText(")","路）")).join(", "),6000)}},!G.recon||(G.M.id===0&&!WAVES[G.wave]));
 if(G.M.id===0)btn(uiText("STINGER ","刺針 ")+G.stinger,()=>{const h=G.helis.find(h=>!h.done&&!h.down&&h.px<LEN);if(!h){toast(uiText("NO HELICOPTER IN RANGE","沒有直升機進入射程"),900);return}G.stinger--;h.down=true;h.t=0;G.helidown++;explode(h.px,LANES[h.lane],6,true);G.fx.push({type:"wreck",veh:Object.keys(VEH)[0],x:h.px,y:LANES[h.lane],dir:-1,t:40,smk:0});toast(uiText("HELICOPTER DESTROYED!","直升機已擊落！"),1200)},!G.stinger||G.deploy)}
/* ---- overlay ---- */
let dark=null;
function campOverlay(){if(!G.camp)return;
 for(const f of G.flags){const x=sx(f.x),y=sy(3);limb(cx,[x,y+S*3,x,y-S*5],3,"#2a2a22");poly(cx,[x,y-S*5,x+S*4,y-S*4,x,y-S*2.8],f.p>=1?"#3f8fe8":"#e3b94f");cx.fillStyle="#0008";cx.fillRect(x-S*3,y+S*3.4,S*6,5);cx.fillStyle="#54a8ff";cx.fillRect(x-S*3,y+S*3.4,S*6*f.p,5);
  cx.strokeStyle="#e3b94f55";cx.setLineDash([4,8]);cx.beginPath();cx.moveTo(x,y+S*5);cx.lineTo(x,sy(DEPTH));cx.stroke();cx.setLineDash([])}
 for(const h of G.helis){if(h.down)continue;const x=sx(h.px),y=sy(LANES[h.lane])-U*(h.done?17:h.px>h.x?15:11),u=U*.9;if(x<-u*14||x>W+u*14)continue;cx.save();cx.translate(x,y+Math.sin(G.t*4+h.x)*2);cx.scale(h.done?-1:1,1);cx.strokeStyle="#15170f";cx.lineWidth=1.3;
  poly(cx,[-7*u,0,-5*u,-2.4*u,3*u,-2.4*u,5*u,-u,13*u,-1.4*u,14*u,-4*u,15*u,-4*u,14.6*u,0,4*u,1.6*u,-5*u,1.8*u],"#4a5236");disc(cx,-5*u,-.6*u,1.2*u,"#8fb0bc");cx.fillStyle="#c9231a";cx.fillRect(u,-1.2*u,1.4*u,1.4*u);
  cx.strokeStyle="#111c";cx.lineWidth=2;const s=Math.cos(G.t*38);cx.beginPath();cx.moveTo(-11*u*s,-3.2*u);cx.lineTo(11*u*s,-3.2*u);cx.moveTo(14.6*u-2.5*u*s,-4*u);cx.lineTo(14.6*u+2.5*u*s,-4*u);cx.stroke();cx.restore();
  if(!h.done&&h.px<=h.x+.1){cx.strokeStyle="#ddd8";cx.lineWidth=1;cx.beginPath();cx.moveTo(x,y+u);cx.lineTo(x,sy(LANES[h.lane]));cx.stroke()}}
 if(G.intel>0&&G.M.id===0){const w=WAVES[G.wave];if(w)for(const h of w.heli){const x=sx(h.x),y=sy(LANES[h.lane]);cx.strokeStyle="#ff5a3a";cx.lineWidth=2;cx.setLineDash([5,4]);cx.beginPath();cx.ellipse(x,y,S*5,S*2.4,0,0,TAU);cx.stroke();cx.setLineDash([])}}
 if(G.M.night){const dw=Math.ceil(W/3),dh=Math.ceil(H/3);if(!dark||dark.width!==dw||dark.height!==dh)dark=mk(dw,dh);const d=dark.getContext("2d");d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation="source-over";d.clearRect(0,0,dw,dh);d.fillStyle=G.flare>0?"#02061655":"#020616c4";d.fillRect(0,0,dw,dh);d.scale(1/3,1/3);d.globalCompositeOperation="destination-out";
  const lamp=(x,y,rad,a)=>{if(x<-rad||x>W+rad)return;const g=d.createRadialGradient(x,y,2,x,y,rad);g.addColorStop(0,"rgba(0,0,0,"+a+")");g.addColorStop(1,"#0000");d.fillStyle=g;d.fillRect(x-rad,y-rad,rad*2,rad*2)};
  for(const u of G.U)if(u.p===0)lamp(sx(u.x),sy(LANES[u.lane])-U*2,S*17,.9);
  for(const f of G.fx){if(f.type==="wreck")lamp(sx(f.x),sy(f.y)-U*2,S*(14+Math.sin(G.t*9+f.x)),.85);else if(f.type==="flash")lamp(sx(f.x),sy(f.y),S*f.s*1.6,1)}
  for(const s of G.shots)if(s.t>=0&&s.t<.12)lamp(sx(s.x0),sy(s.y0),S*9,.8);
  for(const x of[70,132,204])lamp(sx(x),sy(0)-SKY*.3,S*22+Math.sin(G.t*7+x)*S,.8);
  cx.drawImage(dark,0,0,W,H);cx.globalCompositeOperation="lighter";for(const x of[70,132,204]){const X=sx(x+8),Y=sy(0)-SKY*.18,rad=S*(9+Math.sin(G.t*11+x));if(X<-rad||X>W+rad)continue;const g=cx.createRadialGradient(X,Y,1,X,Y,rad);g.addColorStop(0,"#ffb34acc");g.addColorStop(.35,"#d5521a55");g.addColorStop(1,"#0000");cx.fillStyle=g;cx.fillRect(X-rad,Y-rad,rad*2,rad*2);if(!G.pause&&R()<.08)smoke(x+8+(R()-.5)*4,1,4,2.2,3,"#1a1714",2)}cx.globalCompositeOperation="source-over"}}
/* ---- end ---- */
function campFinish(w){if(G.over)return;G.over=true;const game=G,M=G.M,i=M.id,C=campSave(),win=w===0;
 const alive=new Set(),hurtS=new Set(G.evac);for(const u of G.U)if(u.p===0)for(const m of u.m)if(m.rid&&m.hp>0)alive.add(m.rid);for(const c of G.cas)if(c.p===0&&!c.gone&&c.m.rid)hurtS.add(c.m.rid);
 const all=C.roster.concat(G.recs),used=all.filter(r=>G.used.has(r.id));const dead=used.filter(r=>!alive.has(r.id)&&!hurtS.has(r.id)),ev=used.filter(r=>!alive.has(r.id)&&hurtS.has(r.id));
 const vets=C.roster.filter(r=>G.used.has(r.id)&&r.xp>=2);
 const got=!win?[false,false,false]:[true,[dead.length<=3,G.t<=360,dead.length<=3][i],[G.helidown>=1,dead.length<=4,!vets.some(r=>dead.includes(r))][i]];
 const n=got.filter(Boolean).length;
 // Persist personnel outcomes even after a failed attempt: the battlefield has consequences.
 for(const r of C.roster)if(r.rest)r.rest=0;
 const merged=new Map();for(const r of all)merged.set(r.id,r);C.roster=[...merged.values()];
 for(const r of used){ensureSoldierRecord(r);const mem=r.memory;mem.deployments++;mem.lastMission=i;mem.comradesLost+=dead.length;if(dead.includes(r)){r.dead=true;r.rest=0;mem.kia++;mem.lastOutcome="KIA"}else if(ev.includes(r)){r.rest=1;mem.wounds++;mem.lastOutcome="WIA / EVACUATED"}else{r.xp++;r.rest=0;mem.survived++;mem.lastOutcome="SURVIVED";if(r.xp>=2)r.veteran=true}}
 const deployedKinds=[...new Set(G.U.filter(u=>u.p===0&&G.used.size&&u.m.some(m=>m.rid&&G.used.has(m.rid))).map(u=>u.k).filter(k=>UNIT_DEVELOPMENT[k]))];
 for(const k of deployedKinds){const ur=unitRecord(C,k);ur.xp+=(win?2:1);const thresholds=[0,0,3,7,12,18];while(ur.level<5&&ur.xp>=thresholds[ur.level+1]){ur.level++;toast(UNIT_DEVELOPMENT[k].name+" PROMOTED · LEVEL "+ur.level,1800)}}
 C.requisition=(C.requisition??3)+(win?2:1)+n;
 if(win){C.stars[i]=Math.max(C.stars[i],n);C.n=Math.max(C.n,Math.min(3,i+2));if(i===1)C.bmd=G.t<=360}
 const report={mission:i,result:win?"MISSION COMPLETE":"MISSION FAILED",time:Math.round(G.t),kia:dead.length,wounded:ev.length,personnel:used.length,enemy: G.P[1].pts||0,stars:win?n:0,date:new Date().toISOString()};
 C.history=C.history||[];C.history.push(report);C.history=C.history.slice(-12);persist();
 setTimeout(()=>{if(G!==game)return;$('hud').style.display='none';$('end').style.display='block';$('cbar').style.display='none';$('eTitle').textContent=win?(i===2?'MISSION COMPLETE · HOSTOMEL':'AFTER ACTION REPORT'):'AFTER ACTION REPORT · MISSION FAILED';
  const names=a=>a.map(r=>r.name).join('、')||'None';
  const objective=win?M.stars.map((s,j)=>(got[j]?'✔ ':'✘ ')+s).join('<br>'):'Mission objectives not completed';
  $('eText').innerHTML='<div class="aarGrid"><div><small>MISSION</small><b>'+M.name+'</b></div><div><small>RESULT</small><b>'+(win?'SUCCESS':'FAILED')+'</b></div><div><small>TIME ELAPSED</small><b>'+(G.t/60|0)+'m '+(G.t%60|0)+'s</b></div><div><small>PERSONNEL COMMITTED</small><b>'+used.length+'</b></div><div><small>KILLED IN ACTION</small><b class="aarBad">'+dead.length+'</b></div><div><small>WOUNDED / EVACUATED</small><b class="aarWarn">'+ev.length+'</b></div></div><h3>OBJECTIVES & PERFORMANCE</h3>'+objective+'<h3>PERSONNEL STATUS</h3><p>KIA: '+names(dead)+'</p><p>Evacuated / unavailable next mission: '+names(ev)+'</p><p>Survivors gain experience. Wounded personnel will be unavailable for the next deployment.</p>'+(win&&i===1&&G.t<=360?'<p class="aarGood"><b>RECOVERED EQUIPMENT:</b> BMD-2 available for the final mission.</p>':'');
  const box=$('cend');box.innerHTML='';const add=(t,s,f)=>{const b=document.createElement('button');b.innerHTML='<b>'+t+'</b><small>'+s+'</small>';b.onclick=f;box.appendChild(b)};
  if(win&&i<2){const opts=Object.keys(PERKS).filter(k=>!C.perks.includes(k)).slice(0,3);if(C.perks.length>i){add('NEXT MISSION ▶',uiText(MIS[i+1].nameEn,MIS[i+1].name),()=>campStart(i+1))}else for(const k of opts)add(uiText(PERKS[k][0],PERKS[k][2]),uiText(PERKS[k][1],PERKS[k][3])+' · '+uiText('select and continue','選擇後繼續'),()=>{C.perks.push(k);persist();campStart(i+1)})}
  else if(!win)add('REDEPLOY',uiText(M.nameEn,M.name),()=>campStart(i));
  else add('RETURN TO HQ','Review campaign status and personnel',()=>{G=null;$('end').style.display='none';showScreen('campaignHub')});
 },1200)}

/* ---------- layered campaign interface ---------- */
const SCREEN_IDS=["landing","mainMenu","campaignHub","difficultyScreen","introScreen","briefingScreen","personnelScreen","manualScreen","quickScreen"];
const DIFFICULTIES={recruit:{name:"RECRUIT",desc:"More supplies and a gentler enemy presence. Learn the systems and keep the group in the fight.",supply:1.28,income:1.25,enemy:.88},regular:{name:"REGULAR",desc:"Balanced campaign pressure and baseline logistics.",supply:1,income:1,enemy:1},veteran:{name:"VETERAN",desc:"Tighter logistics and tougher enemy formations. Preparation and casualty management matter.",supply:.84,income:.82,enemy:1.12},realism:{name:"REALISM",desc:"Severe supply limits and stronger opposition. Campaign losses remain consequential.",supply:.70,income:.68,enemy:1.24}};
let selectedDifficulty="regular",selectedMission=0;
function hideScreens(){SCREEN_IDS.forEach(id=>{const e=$(id);if(e)e.style.display="none"})}
function showScreen(id){hideScreens();$(id).style.display="block";if(id==="campaignHub")campMenu();if(id==="quickScreen")menu()}
function showBriefing(i){selectedMission=i;const M=MIS[i],zh=uiText("en","zh")==="zh";$("briefEyebrow").textContent=uiText("OPERATION HOSTOMEL · MISSION 0","霍斯托梅爾行動 · 任務 0")+(i+1);$("briefTitle").innerHTML=i===0?'FIRST <span>CONTACT</span>':i===1?'THE <span>COUNTERATTACK</span>':'THE <span>LAST DEFENCE</span>';$("briefSub").textContent=zh?M.sub:M.subEn;$("briefSituation").textContent=zh?M.brief:M.briefEn;$("briefObjectives").textContent=(zh?M.stars:M.starsEn).join(" · ");$("briefForce").textContent=uiText("4th Rapid Response Brigade, National Guard of Ukraine. You are a squad leader within a fictional tactical group attached to the 4th Rapid Response Brigade. You command multiple subordinate elements — rifle squads, machine-gun teams, engineers and anti-armour teams — not a six-person fireteam. Individual names and service records are fictional.","烏克蘭國民衛隊第4快速反應旅。你是隸屬於虛構戰術群的分隊指揮官，指揮多個下屬單位，包括步槍班、機槍組、工兵及反裝甲組，而非只有六人的小隊。人物姓名及服役紀錄均屬虛構。");$("briefNote").textContent=uiText(i===0?"Establish a defensible line, use reconnaissance before committing reserves, and watch for airborne troops landing behind the forward positions.":i===1?"The situation has changed. Preserve experienced personnel, manage ammunition and decide how much risk the counterattack is worth.":"This is a fictionalised closing engagement. Keep the remaining force together; survival and mission completion both matter.",i===0?"建立可防守的陣線，投入預備隊前先進行偵察，並留意敵軍空降兵在前線後方著陸。":i===1?"戰況已經改變。保存有經驗的人員，管理彈藥，並衡量反攻行動的風險。":"這是經改編的最後一場交戰。保持剩餘兵力協同行動，生存與完成任務同樣重要。");showScreen("briefingScreen")}
function renderDifficulty(){const el=$("difficultyOptions");el.innerHTML="";for(const [k,d] of Object.entries(DIFFICULTIES)){const b=document.createElement("button");b.className="difficultyCard"+(selectedDifficulty===k?" selected":"");b.innerHTML='<b>'+d.name+'</b><small>'+d.desc+'</small>';b.onclick=()=>{selectedDifficulty=k;renderDifficulty()};el.appendChild(b)}}
function renderBarracks(){const C=campSave(),el=$("barracksContent");if(!el)return;const zh=window.IRON_LINE_I18N?.getLanguage?.()==="zh";const t=(en,z)=>zh?z:en;
 const threshold=[0,0,3,7,12,18],profiles=UNIT_KEYS.map(k=>{const d=UNIT_DEVELOPMENT[k],r=unitRecord(C,k),next=threshold[Math.min(5,(r.level||1)+1)]||18,prev=threshold[r.level||1]||0,pct=r.level>=5?100:Math.round(((r.xp-prev)/Math.max(1,next-prev))*100),roleZh={rifle:"機動步兵",mg:"持續火力",eng:"野戰工程",at:"反裝甲",drone:"無人系統",sniper:"偵察及精確射擊"},descZh={marksmanship:"戰鬥準確度 +5%",combatRig:"大型裝備改良：戰場上可見背心及頭盔外觀變化",fireteam:"壓制恢復速度 +12%",gunner:"射擊準確度 +6%",tripodKit:"大型裝備改良：增加支援裝備外觀",sustained:"射速 +8%",fieldcraft:"壓制恢復速度 +12%",breachKit:"大型裝備改良：增加工兵裝備外觀",minecraft:"改善工程及佈雷作業",missileDrill:"發射器準確度 +6%",opticKit:"大型裝備改良：增加瞄具及負載裝備外觀",reloadDrill:"壓制恢復速度 +8%",flightSchool:"無人機操作準確度 +5%",payloadKit:"大型裝備改良：增加操作員裝備外觀",dataLink:"無人機傷害 +8%",observation:"射擊準確度 +6%",ghillieKit:"大型裝備改良：增加偽裝外觀",precision:"壓制恢復速度 +8%"};const upgrades=d.upgrades.map(([id,name,desc,level,cost])=>{const owned=(r.upgrades||[]).includes(id),locked=r.level<level,disabled=owned||locked||C.requisition<cost;return '<button class="barracksUpgrade '+(owned?'owned':'')+'" data-unit="'+k+'" data-upgrade="'+id+'" '+(disabled?'disabled':'')+'><b>'+t(name,({marksmanship:"射擊訓練",combatRig:"模組化戰鬥裝備",fireteam:"小隊協同",gunner:"機槍手資格訓練",tripodKit:"腳架及瞄具套件",sustained:"持續火力訓練",fieldcraft:"野戰技能訓練",breachKit:"工兵裝備套件",minecraft:"爆破程序",missileDrill:"反裝甲導彈訓練",opticKit:"先進瞄具及背帶",reloadDrill:"重新裝填及轉移陣地",flightSchool:"無人機飛行訓練",payloadKit:"任務載荷套件",dataLink:"抗干擾數據鏈",observation:"觀測訓練",ghillieKit:"偽裝及瞄具套件",precision:"精確射擊"})[id]||name)+'</b><small>'+t(desc,descZh[id]||desc)+'</small><em>'+(owned?t("INSTALLED","已裝備"):locked?t("REQUIRES LEVEL ","需要等級 ")+level:t("COST ","消耗 ") + cost+" RP")+'</em></button>'}).join("");
 return '<article class="barracksUnit"><header><div><small>'+t(d.role,roleZh[k]||d.role)+'</small><h3>'+t(d.name,({rifle:"步槍班",mg:"機槍組",eng:"戰鬥工兵組",at:"反裝甲組",drone:"無人機組",sniper:"偵察／精確射手組"})[k])+'</h3></div><strong>LVL '+r.level+'</strong></header>'+(r.level>=5?'<div class="unitDoctrine elite">'+t("ELITE CADRE · +3% ACCURACY / DAMAGE","精銳骨幹 · 準確度／傷害 +3%")+"</div>":r.level>=4?'<div class="unitDoctrine veteran">'+t("VETERAN CADRE · +5% RESILIENCE","老兵骨幹 · 抗壓能力 +5%")+"</div>":"") +'<div class="unitXp"><span>'+r.xp+' XP</span><span>'+(r.level>=5?t("MAX LEVEL","最高等級"):t("NEXT LEVEL","下一級"))+'</span><i><b style="width:'+pct+'%"></b></i></div><div class="barracksUpgrades">'+upgrades+'</div></article>'}).join("");
 el.innerHTML='<div class="barracksTop"><div><small>'+t("UNIT DEVELOPMENT","部隊訓練與發展")+'</small><b>'+t("REQUISITION","軍需點數")+': '+C.requisition+' RP</b></div><p>'+t("Units gain experience through campaign deployments. Unlock upgrades as they level up. Major equipment refits also change soldier sprites in battle.","各部隊會在戰役部署中累積經驗。升級後解鎖裝備及訓練。大型裝備改良亦會改變戰場上士兵的外觀。")+'</p></div>'+profiles;
 el.querySelectorAll("[data-upgrade]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.unit,id=b.dataset.upgrade,d=UNIT_DEVELOPMENT[k],opt=d.upgrades.find(x=>x[0]===id),r=unitRecord(C,k);if(!opt||r.level<opt[3]||r.upgrades.includes(id)||C.requisition<opt[4])return;C.requisition-=opt[4];r.upgrades.push(id);persist();renderBarracks()}));
}
function renderPersonnel(){const C=campSave(),el=$("personnelContent");if(!C.roster.length){el.textContent="No personnel records yet. Soldiers are registered as units deploy during the campaign.";return}el.innerHTML=C.roster.map(r=>{ensureSoldierRecord(r);const m=r.memory,trait={family:"Family man",veteran:"Old hand",young:"Young recruit",cynic:"Cynic",patriot:"Patriot",joker:"Barracks humour"}[r.personality]||"Soldier";let memory=r.dead?"Their service ended here.":m.comradesLost>0?"Remembers "+m.comradesLost+" comrade(s) lost in action.":m.wounds>0?"Wounded in action "+m.wounds+" time(s); still serving.":m.deployments>1?"Returned to the line after "+m.deployments+" deployments.":m.deployments===1?"First combat deployment recorded.":"No combat record yet.";return '<div class="rosterEntry"><b>'+r.name+'</b> · '+(r.dead?'KILLED IN ACTION':r.rest?'WOUNDED · RESTING':'ACTIVE')+'<small>Role: '+r.k+' · '+trait+' · XP: '+r.xp+' · Deployments: '+m.deployments+'</small><small>MEMORY: '+memory+'</small></div>'}).join("")}
// Mobile Safari-safe title-screen navigation. Keep both native click and pointer/touch activation.
function enterTheatre(){try{showScreen("mainMenu");}catch(err){console.error("IRON LINE navigation error:",err);}}
const enterBtn=$("enterGame");
if(enterBtn){enterBtn.type="button";enterBtn.style.touchAction="manipulation";enterBtn.addEventListener("click",enterTheatre);enterBtn.addEventListener("pointerup",e=>{if(e.pointerType==="touch")enterTheatre();});enterBtn.addEventListener("touchend",enterTheatre,{passive:true});}
$("backLanding").onclick=()=>showScreen("landing");$("openCampaign").onclick=()=>showScreen("campaignHub");$("openQuick").onclick=()=>showScreen("quickScreen");$("openBarracks").onclick=()=>{renderBarracks();renderPersonnel();showScreen("personnelScreen")};$("openManual").onclick=()=>showScreen("manualScreen");$("hubBack").onclick=()=>showScreen("mainMenu");$("chooseDifficulty").onclick=()=>{renderDifficulty();showScreen("difficultyScreen")};$("difficultyBack").onclick=()=>showScreen("campaignHub");$("beginIntro").onclick=()=>showScreen("introScreen");$("introBack").onclick=()=>showScreen("difficultyScreen");$("introContinue").onclick=()=>showBriefing(selectedMission);$("briefBack").onclick=()=>showScreen("campaignHub");$("deployMission").onclick=()=>campStart(selectedMission);$("personnelBack").onclick=$("manualBack").onclick=()=>showScreen("mainMenu");
window.addEventListener("ironline:languagechange",()=>{const visible=id=>$(id)?.style.display!=="none";if(visible("campaignHub"))campMenu();if(visible("difficultyScreen"))renderDifficulty();if(visible("briefingScreen"))showBriefing(selectedMission);if(visible("personnelScreen")){renderBarracks();renderPersonnel()}if(G&&G.camp){cbar();panel()}});
showScreen("landing");requestAnimationFrame(loop);
