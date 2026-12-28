/* IRON LINE rendering primitives.
   Pure canvas helpers shared by the game renderer.
   Keep this module dependency-free so it can load before game.js.
*/
(()=>{
 "use strict";
 const pixelArt=(source,scale=.34)=>{const w=source.width,h=source.height;if(!w||!h)return source;const low=mk(Math.max(1,Math.ceil(w*scale)),Math.max(1,Math.ceil(h*scale))),lg=low.getContext("2d");lg.imageSmoothingEnabled=false;lg.drawImage(source,0,0,low.width,low.height);const out=mk(w,h),og=out.getContext("2d");og.imageSmoothingEnabled=false;og.drawImage(low,0,0,low.width,low.height,0,0,w,h);return out;};
 /* Dark outline plus top light and bottom shade, baked once per cached sprite. */
 const finish=img=>{const w=img.width,h=img.height,d=Math.max(1,Math.round(w/240)),out=mk(w,h),g=out.getContext("2d"),sil=mk(w,h),s=sil.getContext("2d");
  s.drawImage(img,0,0);s.globalCompositeOperation="source-in";s.fillStyle="#11140c";s.fillRect(0,0,w,h);
  for(const [x,y] of [[d,0],[-d,0],[0,d],[0,-d]])g.drawImage(sil,x,y);g.drawImage(img,0,0);
  g.globalCompositeOperation="source-atop";const l=g.createLinearGradient(0,h*.15,0,h);l.addColorStop(0,"#fff0c838");l.addColorStop(.45,"#fff0c800");l.addColorStop(1,"#0a101e55");g.fillStyle=l;g.fillRect(0,0,w,h);return out};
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
// per-model art. Rifles: [stock w=wood s=skeleton, body, barrel end, mag c=curved b=box, scope, bipod, bullpup]
const RIFLES={ak74m:["p","#24231f",36,"c"],ak12:["s","#2b2c28",36,"c",1],akm:["w","#3a372f",36,"c"],khaybar:["p","#4a4d3c",34,"c",1,0,1],rpk74:["p","#24231f",46,"c",0,1],rpk:["w","#3a372f",46,"c",0,1],m4a1:["s","#1d1c18",34,"m",1],mk18:["s","#6b5c3e",28,"m",1],m27:["s","#1d1c18",41,"m",1,1],t91:["p","#30332a",35,"m",1],t75:["s","#30332a",43,"b",0,1],qbz191:["s","#55564a",35,"c",1],tavorx95:["p","#66654c",30,"m",1,0,1],qbu191:["s","#55564a",46,"m",2,1],svd:["w","#2c2b26",53,"m",2],m110:["s","#8a754e",50,"m",2,1],sr25:["s","#2c2b26",48,"m",2,1],uar10:["s","#4c5038",49,"m",2,1],t93:["p","#59603c",52,0,2,1],qbu202:["s","#2c2b26",60,"b",2,1],pkp:["w","#55564a",48,"b",0,1],m249:["s","#2b2b26",40,"b",0,1],negev:["s","#6a654b",38,"b",1,1],qjb201:["s","#55564a",44,"b",1,1],t74:["w","#30332a",49,"b",0,1],m240b:["p","#22211d",52,"b",0,1],qjy201:["s","#55564a",50,"b",1,1]};
// tubes: [rear, front, thickness, colour, nose cone, sight box]
const TUBES={rshg2:[-18,28,11,"#5a6040",0,0],pf89:[-20,30,9,"#6d7a55",0,1],matador:[-17,22,12,"#8a7d58",1,1],kestrel:[-14,24,7,"#3f4a30",0,0],stugna:[-22,30,11,"#8a8a62",0,2]};
const LAUNCHERS=["rpg","javelin","at4","hj","rshg2","pf89","matador","kestrel"];
function gun(g,w,flash){const k="#1d1c18",m="#3a372f",wood="#6b4a2a";g.lineWidth=1.2;g.strokeStyle="#0e0e0a";
 const r=(x,y,wd,h,c)=>{g.fillStyle=c;g.fillRect(x,y,wd,h);g.strokeRect(x,y,wd,h)};let tip=30;const k0="#14130f";
 if(RIFLES[w]){const [st,c,end,mag,scope,bi,bull]=RIFLES[w],wd="#7a4f28",x0=bull?-14:-6;
  if(!bull){if(st==="s"){r(-9,-2,5,3,k0);r(-16,-4,8,10,c)}else poly(g,[-17,-2,-6,-4,-6,4,-17,8],st==="w"?wd:c)}
  r(x0,-4,17-x0,8,c);r(17,-3,10,6,st==="w"?wd:c);r(27,-1.5,end-27,3,k0);r(end-3,-3,4,6,k0);
  const mx=bull?-9:4;if(mag==="c")poly(g,[mx,4,mx+7,4,mx+13,15,mx+7,18],w==="ak74m"?"#8a4a24":k0);else if(mag==="m")r(mx,4,6,10,k0);else if(mag==="b")r(mx-2,4,13,11,"#4d5230");
  poly(g,[x0+3,4,x0+8,4,x0+6,12,x0+1,12],k0);
  if(scope===1){r(3,-9,8,5,k0)}else if(scope===2){r(5,-6,3,3,k0);r(-3,-11,22,5,k0)}else r(end-8,-7,2,4,k0);
  if(bi){limb(g,[end-8,1,end-11,12],2,k0);limb(g,[end-8,1,end-4,12],2,k0)}
  tip=end+2}
 else if(TUBES[w]){const [a,b,h,c,nose,box]=TUBES[w];r(a,-h+1,b-a,h,c);r(a-2,-h,5,h+2,k0);r(b-3,-h,5,h+2,k0);if(nose)poly(g,[b+2,-h+2,b+10,-h/2+1,b+2,0],k0);if(box)r(-2,-h-5,11,6,k0);r(1,1,4,7,k0);if(box===2){limb(g,[8,1,-2,22],2,k0);limb(g,[8,1,20,22],2,k0)}tip=b+4}
 else if(w==="ak"||w==="rpk"){r(-14,-2,10,7,w==="ak"?k:wood);r(-5,-4,22,7,m);r(17,-3,9,5,w==="rpk"?wood:k);r(26,-2,10,2.5,k);poly(g,[3,3,10,3,15,15,9,17],w==="rpk"?"#6e3b22":k);tip=37;if(w==="rpk"){r(34,-2,6,2.5,k);g.fillStyle=k;g.fillRect(31,1,2,10);tip=41}}
 else if(w==="gp"){gun(g,"ak");r(14,3,13,6,k);tip=37}
 else if(["m4","t91","qbz","tavor","m4a1"].includes(w)){const c=w==="qbz"?"#44443a":w==="tavor"?"#5a604e":k;r(-14,-3,9,8,c);r(-6,-4,21,8,c);r(15,-3,12,6,m);r(27,-2,8,2.5,k);r(0,-9,10,4,k);poly(g,[4,4,10,4,12,15,6,15],c);tip=36}
 else if(w==="t85"){gun(g,"t91");r(12,3,14,6,m);tip=36}
 else if(w==="lmg"){r(-15,-3,11,9,k);r(-5,-5,24,10,m);r(19,-3,15,4,k);r(34,-2,8,2,k);r(2,5,11,9,"#4d5230");g.fillStyle=k;g.fillRect(28,1,2,11);g.fillRect(33,1,2,11);tip=42}
 else if(w==="pkm"){poly(g,[-18,-2,-6,-4,-6,5,-18,8],wood);r(-6,-5,23,9,m);r(17,-3,22,3.5,k);r(39,-2.5,7,2.5,k);r(0,4,13,9,"#4a5034");g.fillStyle=k;g.fillRect(31,0,2,12);g.fillRect(36,0,2,12);tip=47}
 else if(w==="m2"){r(-14,-6,28,13,m);r(14,-4,16,8,k);r(30,-2,20,4,k);r(-20,-5,6,11,k);r(-8,7,14,9,"#4d5230");limb(g,[6,7,-4,30],2,m);limb(g,[10,7,24,30],2,m);tip=50}
 else if(w==="rpg"){r(-20,-7,40,7,"#4c5230");r(-4,-8,14,9,wood);poly(g,[-20,-7,-27,-10,-27,3,-20,0],k);poly(g,[20,-9,31,-7,38,-4,31,0,20,2],"#6a7044");r(0,0,4,8,k);tip=40}
 else if(w==="at4"){r(-18,-8,44,8,"#565c3a");r(-18,-9,5,10,k);r(23,-9,4,10,k);r(2,0,4,7,k);tip=28}
 else if(w==="javelin"||w==="spike"){const c=w==="spike"?"#65715d":"#6b7049";r(-18,-14,48,13,c);r(-22,-16,7,17,"#3c4028");r(28,-16,7,17,"#3c4028");r(-2,-2,16,11,m);tip=36}
 else if(w==="kornet"){r(-20,-15,52,10,"#59603c");r(-6,-6,16,9,m);limb(g,[2,2,-12,28],2.5,k);limb(g,[2,2,16,28],2.5,k);tip=33}
 else if(w==="hj"){r(-18,-14,48,12,"#657354");r(24,-16,9,16,"#3f4a36");r(-4,-3,14,11,m);tip=34}
 else if(w==="dmr"){r(-18,-2,14,7,w?wood:k);r(-5,-3,20,6,m);r(15,-2,26,3,k);r(41,-2.5,8,3.5,k);r(-1,-10,18,5,k);poly(g,[4,3,9,3,10,12,5,12],k);tip=49}
 else if(w==="remote"){r(2,-4,16,10,k);g.fillStyle="#7fd0c0";g.fillRect(5,-2,10,5);limb(g,[5,-4,1,-18],1.2,k);tip=18}
 if(flash){g.save();g.globalCompositeOperation="lighter";g.translate(tip+3,-1);const gr=g.createRadialGradient(4,0,1,4,0,16);gr.addColorStop(0,"#fff7d0");gr.addColorStop(.4,"#ffb33acc");gr.addColorStop(1,"#ff6a0000");g.fillStyle=gr;g.beginPath();g.arc(4,0,16,0,(Math.PI*2));g.fill();poly(g,[0,-3,24,0,0,3],"#ffe79a",false);poly(g,[1,-2,10,-10,6,0,10,10,1,2],"#ffd36b",false);g.restore()}}
const UNI={
 ua:{a:"#8a8357",b:"#5f6339",c:"#b0a275",vest:"#6a6441",pants:"#77714a",band:["#2f7fe0","#2f7fe0"],helm:"#6d6c45"},
 ru:{a:"#5f6a44",b:"#3f4a30",c:"#8a8a62",vest:"#4a5034",pants:"#555f3e",band:["#e8e4d8","#d9463a"],helm:"#4d5636"},
 tw:{a:"#64703f",b:"#3e4a2e",c:"#8c7c52",vest:"#56603a",pants:"#59653b",band:["#3fb8e0","#3fb8e0"],helm:"#4f5c34"},
 cn:{a:"#6d7a63",b:"#45564a",c:"#97977c",vest:"#56634f",pants:"#64715c",band:["#d9463a","#d9463a"],helm:"#5d6a55"},
 il:{a:"#82785a",b:"#5e6248",c:"#b0a27a",vest:"#6c684d",pants:"#77745a",band:["#4b9bd5","#4b9bd5"],helm:"#777453"},
 ps:{a:"#777052",b:"#4d4a35",c:"#9b8964",vest:"#5c563e",pants:"#625c43",band:["#d8d0b8","#d8d0b8"],helm:"#625a3f"},
 ir:{a:"#6d7750",b:"#4b5938",c:"#9b956a",vest:"#596344",pants:"#626b48",band:["#d94b3f","#23965b"],helm:"#586442"},
 us:{a:"#7d8062",b:"#565d43",c:"#b0a47a",vest:"#656b50",pants:"#6d7356",band:["#b22234","#3c3b6e"],helm:"#62694e"}
};
const spriteCache={};
// canvas is 150x124 design px; feet at (60,112). pose: w0..w5 walk, s stand, k kneel, p dead
function proneSprite(fac,mode,weapon,flash,px){const key="pr"+fac+mode+weapon+(flash?1:0)+"@"+px;if(spriteCache[key])return spriteCache[key];
 const c=mk(150*px,70*px),g=c.getContext("2d"),U=UNI[fac]||UNI.ua;g.scale(px,px);g.translate(70,58);g.strokeStyle="#17170f";g.lineWidth=1.6;
 const hurtP=mode!=="fire",k=mode==="crawl2"?7:0;
 limb(g,[-18,-8,-36,-4-k,-52,-3],10,U.b);limb(g,[-18,-7,-32,-6+k*.3,-49,-2],10,U.pants);limb(g,[-53,-3,-58,-6],8,"#3b2f20");limb(g,[-50,-2,-56,-2],8,"#3b2f20");
 poly(g,[-23,-14,2,-21,13,-18,11,-6,-20,-2],U.a);poly(g,[-9,-18,7,-20,9,-8,-8,-7],U.vest);
 const hx=hurtP?19:18,hy=hurtP&&mode!=="dead"?-18:mode==="dead"?-9:-22;disc(g,hx,hy+2,8,"#c49470");g.beginPath();g.arc(hx-1,hy,10,Math.PI*.95,(Math.PI*2)*1.02);g.closePath();g.fillStyle=U.helm;g.fill();g.stroke();g.fillStyle=U.band[0];g.fillRect(hx-10,hy-4,18,3);
 if(mode==="fire"){g.save();g.translate(24,-10);gun(g,weapon,flash);g.restore();limb(g,[6,-15,16,-3,31,-9],8,U.a)}
 else if(mode==="dead"){limb(g,[5,-14,17,-4,31,-3],8,U.a)}
 else{limb(g,[6,-15,-1,-25+k,-8,-13],8,U.a);limb(g,[8,-11,22,-3,33-k,-4],8,U.a)}
 if(hurtP){disc(g,-10,-10,5,"#6e120ccc");disc(g,-32,-6,3.5,"#6e120ccc");disc(g,-6,-13,2.5,"#8c1a10")}
 return spriteCache[key]=finish(pixelArt(c,.5))}

/* ---- faction identity and specialist-role kit ---- */
function gearBar(g,points,width,colour){
 g.save();g.lineCap="round";g.strokeStyle=colour;g.lineWidth=width;g.beginPath();g.moveTo(points[0],points[1]);
 for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);g.stroke();g.restore();
}
function gearRect(g,x,y,w,h,colour){
 g.fillStyle=colour;g.fillRect(x,y,w,h);g.strokeStyle="#17170f";g.lineWidth=.8;g.strokeRect(x,y,w,h);
}
function roleBack(g,role,{shY,hipY}){
 if(role==="eng"){gearRect(g,-25,shY+2,15,24,"#4c4a30");gearBar(g,[-24,shY+30,-12,shY-22],3,"#7a5a34");poly(g,[-17,shY-25,-7,shY-31,-5,shY-18,-13,shY-15],"#5d625c")}
 if(role==="rpg"){gearRect(g,-24,shY+4,13,22,"#41472e");for(const x of[-23,-16]){gearBar(g,[x,shY+8,x-3,shY-14],4,"#6a7044");poly(g,[x-7,shY-14,x-4,shY-24,x+1,shY-13],"#7d8250")}}
 if(role==="atgm"){gearBar(g,[-24,hipY+2,-6,shY-24],11,"#17170f");gearBar(g,[-24,hipY+2,-6,shY-24],8,"#6b7049");gearBar(g,[-9,shY-20,-6,shY-24],10,"#2f3322")}
 if(role==="drone"){gearRect(g,-26,shY+3,15,20,"#2f342c");gearBar(g,[-22,shY+3,-27,shY-30],1.5,"#15160e");gearBar(g,[-15,shY+3,-13,shY-24],1.5,"#15160e")}
 if(role==="babayaga"){gearRect(g,-27,shY-2,17,30,"#383c34");gearBar(g,[-42,shY-6,2,shY-12],3,"#23261f");for(const x of[-42,2]){gearBar(g,[x,shY-6,x,shY-14],2,"#23261f");gearBar(g,[x-10,shY-14,x+10,shY-14],2,"#15160e")}}
 if(role==="mg")gearRect(g,-23,hipY-14,13,15,"#4d5230");
 if(role==="sf"){gearRect(g,-20,shY+4,9,18,"#262a22");gearBar(g,[-18,shY+4,-22,shY-26],1.5,"#15160e")}
}
function roleFront(g,role,fac,{hx,hy,lean,shY,hipY,U}){
 g.strokeStyle="#17170f";g.lineWidth=1.3;
 if(fac==="ps"){poly(g,[hx-12,hy+4,hx-11,hy-9,hx,hy-13,hx+10,hy-8,hx+10,hy-3,hx-2,hy-1,hx-4,hy+9],"#3f4034");gearRect(g,hx-10,hy-6,20,3,U.band[0])}
 if(fac==="ru"){poly(g,[hx-13,hy+9,hx-12,hy-4,hx-3,hy-4,hx+1,hy+9,hx+10,hy+7,hx+7,hy+13,hx-4,hy+14],"#3c4530");gearRect(g,-6,hipY+13,13,4,"#d8d1bd")}
 if(fac==="ua"){gearRect(g,hx-11,hy-10,21,3,"#e5c63a");gearBar(g,[hx-6,hy-2,hx-6,hy+7],2,"#23261f");gearRect(g,hx-10,hy,7,9,"#2c3026");gearRect(g,-6,hipY+13,13,4,"#e5c63a")}
 if(fac==="tw"){poly(g,[hx-15,hy+7,hx-14,hy-6,hx-6,hy-15,hx+5,hy-15,hx+12,hy-7,hx+15,hy-2,hx+2,hy-3,hx-5,hy+7],U.helm);gearRect(g,hx-12,hy-7,23,3,U.band[0])}
 if(fac==="cn"){poly(g,[hx-12,hy-2,hx-11,hy-11,hx-4,hy-17,hx+4,hy-17,hx+11,hy-10,hx+11,hy-4],U.helm);gearRect(g,hx+7,hy-13,5,7,"#23261f");for(let i=0;i<3;i++)gearRect(g,lean-8+i*6,shY+20,5,9,"#4d5c4a")}
 if(fac==="ir"){poly(g,[lean-8,shY,lean+9,shY-1,lean+12,shY+6,lean+2,shY+12,lean-6,shY+5],"#b9ad84");poly(g,[hx-14,hy+2,hx-12,hy-10,hx-1,hy-15,hx+10,hy-11,hx+14,hy,hx+2,hy-3],U.helm);gearRect(g,hx-11,hy-6,21,3,U.band[1])}
 if(fac==="il")poly(g,[hx-17,hy,hx-13,hy-11,hx-2,hy-17,hx+10,hy-13,hx+14,hy-3,hx+4,hy-5,hx-6,hy-2],U.helm);
 if(fac==="us")gearRect(g,hx+7,hy-12,6,6,"#23261f");
 if(role==="assault"){gearRect(g,lean-9,shY+6,19,17,"#3b402c");gearBar(g,[-4,hipY+14,8,hipY+17],7,"#22251c");gearRect(g,hx-9,hy-13,18,5,"#22251c");g.fillStyle="#8fb8c0";g.fillRect(hx-6,hy-12,12,3);poly(g,[hx-3,hy+4,hx+10,hy+2,hx+7,hy+12,hx-2,hy+12],"#2c2f25")}
 if(role==="recon"){poly(g,[hx-18,hy-2,hx-9,hy-6,hx-8,hy-14,hx+7,hy-14,hx+9,hy-6,hx+17,hy-2],"#6b6a42");gearBar(g,[hx+2,hy+4,hx+10,hy+6],2,"#2f4a2a");gearRect(g,lean-3,shY+9,6,9,"#1d1e18");gearRect(g,lean+4,shY+9,6,9,"#1d1e18")}
 if(role==="sf"){gearRect(g,lean-9,shY+6,19,18,"#2b2f24");poly(g,[hx-9,hy,hx+10,hy-3,hx+10,hy+10,hx-3,hy+11],"#1f211c");g.fillStyle="#c49470";g.fillRect(hx+2,hy-1,8,3);gearRect(g,hx+8,hy-15,11,6,"#16170f");g.fillStyle="#7dffa0";g.fillRect(hx+17,hy-14,2,4)}
 if(role==="mg"){for(let i=0;i<9;i++)gearRect(g,lean-10+i*2.6,shY+4+i*2.6,3,6,"#c9a24a");gearRect(g,-7,hipY-3,18,5,"#2e3224")}
 if(role==="eng"){gearRect(g,hx-12,hy-7,24,4,"#d48a37");gearRect(g,lean-6,hipY-10,16,5,"#8a6a3a")}
 if(role==="drone"){gearRect(g,hx-1,hy-4,15,8,"#15160e");g.fillStyle="#63d6ff";g.fillRect(hx+9,hy-2,3,3);gearRect(g,lean+3,shY+22,13,7,"#2b2d29")}
 if(role==="babayaga"){gearBar(g,[hx-7,hy+2,hx-4,hy-13,hx+7,hy-10],2.5,"#15160e");gearRect(g,hx-10,hy-1,6,9,"#15160e");gearRect(g,lean+1,shY+21,17,10,"#3a3d35")}
 if(role==="sniper"){poly(g,[hx-14,hy+10,hx-13,hy-9,hx-2,hy-16,hx+10,hy-11,hx+12,hy-4,hx-1,hy-4,hx-5,hy+9],"#5a5f37");const q=rnd(91);for(let i=0;i<32;i++){const x=-18+q()*30,y=hy-12+q()*46;gearBar(g,[x,y,x-3+q()*5,y+5+q()*7],1.4,["#7d7a46","#4a5230","#8c8456"][i%3])}}
 if(role==="hkvol"){poly(g,[hx-12,hy-4,hx-9,hy-13,hx+5,hy-15,hx+10,hy-8,hx+19,hy-5,hx+2,hy-4],"#2b2e30");gearRect(g,lean-6,shY+12,11,5,"#d8d4c4")}
}
function paintShoulderFlag(g,fac,lean,shY){
 const designs={ua:["#2f7fe0","#f2d13a"],ru:["#fff","#2f55b0","#d0342c"],tw:["#d0342c","#d0342c"],cn:["#d0342c","#d0342c"],il:["#fff","#2f6fc0","#fff","#fff","#fff","#2f6fc0","#fff"],ps:["#1c1c1c","#fff","#1f8a45"],ir:["#239f40","#fff","#da0000"],us:["#b22234","#fff","#b22234"]};
 const colours=designs[fac]||[],fx=lean-7,fy=shY+2;
 colours.forEach((colour,i)=>{g.fillStyle=colour;g.fillRect(fx,fy+i*9/colours.length,13,9/colours.length+.3)});
 const patch=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(fx+x,fy+y,w,h)};
 if(fac==="tw"){patch(0,0,7,5,"#1f3f9a");patch(2,1,3,3,"#fff")}
 if(fac==="cn")patch(2,1,3,3,"#ffd83a");
 if(fac==="us")patch(0,0,6,5,"#3c3b6e");
 if(fac==="il"){poly(g,[fx+6.5,fy+2.6,fx+8.6,fy+6,fx+4.4,fy+6],"#2f6fc0");poly(g,[fx+6.5,fy+7,fx+8.6,fy+3.6,fx+4.4,fy+3.6],"#2f6fc0")}
 if(fac==="ps")poly(g,[fx,fy,fx+6,fy+4.5,fx,fy+9],"#d0342c");
 g.strokeStyle="#17170f";g.lineWidth=1;g.strokeRect(fx,fy,13,9);
}

function soldierSprite(fac,weapon,pose,flash,px,kit=0,role=""){const key=fac+weapon+pose+(flash?1:0)+"#"+kit+role+"@"+px;if(spriteCache[key])return spriteCache[key];
 const c=mk(150*px,124*px),g=c.getContext("2d"),U=UNI[fac]||UNI.ua;g.scale(px,px);g.translate(60,112);g.strokeStyle="#17170f";g.lineWidth=1.6;
 const kneel=pose==="k",walk=pose[0]==="w"?+pose[1]/6*(Math.PI*2):null,dy=kneel?20:walk!==null?-Math.abs(Math.sin(walk))*3:0;
 const hipY=-40+dy,shY=-70+dy,lean=walk!==null?7:kneel?5:2,boot=(x,y)=>limb(g,[x,y,x+9,y],8,"#3b2f20");
 const leg=(ph,col)=>{let kx,ky,fx,fy;if(kneel){if(ph){kx=19;ky=-24;fx=18;fy=-4}else{kx=-4;ky=-6;fx=-24;fy=-5}}else if(walk!==null){const s=Math.sin(walk+ph*Math.PI),co=Math.cos(walk+ph*Math.PI);fx=s*19;fy=-4-Math.max(0,co)*11;kx=s*9+5;ky=-21-Math.max(0,co)*5}else{fx=ph?11:-11;fy=-4;kx=ph?8:-4;ky=-22}
  limb(g,[0,hipY,kx,ky,fx,fy],11,col);boot(fx,fy)};
 leg(0,U.b);
 roleBack(g,role,{shY,hipY});
 // far arm and pack
 limb(g,[lean-3,shY+4,lean+2,shY+17,lean+17,shY+13],7,U.b);
 poly(g,[-17,shY+2,-5,shY-1,-4,hipY-7,-15,hipY-5],U.b);
 leg(1,U.pants);
 poly(g,[-7,hipY+4,-10+lean,shY+2,lean-3,shY-4,lean+9,shY-1,9,hipY+3],U.a);
 poly(g,[-6,hipY-3,lean-7,shY+7,lean+8,shY+6,10,hipY-5],U.vest);
 const hx=lean+4,hy=shY-12;
 if(kit>0){poly(g,[-8,hipY-5,-7,shY+10,lean+10,shY+10,12,hipY-5],"#343a2a");for(let i=0;i<4;i++){g.fillStyle=i%2?"#817b58":"#4a5137";g.fillRect(-5+i*4,hipY-9,3.2,7)}g.fillStyle="#b4a36c";g.fillRect(-5,shY+7,4,2);g.fillRect(4,shY+7,4,2)}
 if(kit>1){g.fillStyle="#34382b";g.fillRect(hx-11,hy-1,7,2);g.fillRect(hx+4,hy-1,7,2);g.strokeStyle="#b3a36e";g.lineWidth=1;g.strokeRect(hx-11,hy-2,7,4);g.strokeRect(hx+4,hy-2,7,4);g.fillStyle="#4c5138";g.fillRect(hx-8,hy-12,16,3)}
 if(kit>2){ // special-operations silhouette: comms headset, radio aerial and reinforced plate carrier
  g.strokeStyle="#24291e";g.lineWidth=2;g.beginPath();g.arc(hx,hy+1,10,Math.PI*1.05,Math.PI*1.95);g.stroke();
  g.fillStyle="#3d4430";g.fillRect(lean-15,shY+3,7,17);g.fillStyle="#9a9168";g.fillRect(lean-13,shY+6,3,2);
  g.strokeStyle="#25291e";g.lineWidth=1.2;g.beginPath();g.moveTo(lean-11,shY+5);g.lineTo(lean-16,shY-17);g.stroke();
  g.fillStyle="#7e7652";g.fillRect(-7,hipY-8,4,8);g.fillRect(1,hipY-8,4,8);g.fillRect(9,hipY-8,4,8);
 }
 if(kit>=4){ // medic identification armband and subdued medical marking
  g.fillStyle="#ded7bd";g.fillRect(lean-4,shY+12,10,4);
  g.fillStyle="#a53a32";g.fillRect(lean,shY+12,2,4);g.fillRect(lean-2,shY+13,6,2);
 }
 for(let i=0;i<3;i++)poly(g,[-1+i*4,hipY-13,3+i*4,hipY-13,3+i*4,hipY-4,-1+i*4,hipY-4],U.b);
 // head
disc(g,hx,hy+2,8.2,"#c49470");g.fillStyle="#2a2118";g.fillRect(hx+4,hy,3,2);
 g.beginPath();g.moveTo(hx-12,hy+3);g.quadraticCurveTo(hx-12,hy-13,hx+1,hy-13);g.quadraticCurveTo(hx+11,hy-12,hx+11,hy-2);g.lineTo(hx+3,hy-3);g.lineTo(hx-3,hy+5);g.closePath();g.fillStyle=U.helm;g.fill();g.stroke();
 // identification tape: helmet and arm
 g.fillStyle=U.band[0];g.fillRect(hx-10,hy-6,20,3);
 g.save();g.translate(lean+9,shY+(kneel?12:14));if(LAUNCHERS.includes(weapon))g.translate(-2,-12);gun(g,weapon,flash);g.restore();
 limb(g,[lean+1,shY+5,lean-2,shY+20,lean+12,shY+16],8,U.a);limb(g,[lean-1,shY+10,lean-2,shY+14],8.5,U.band[1]);disc(g,lean+13,shY+16,3.6,"#3a3526");
 roleFront(g,role,fac,{hx,hy,lean,shY,hipY,U});
 // camouflage and top light, painted only on the figure
 g.globalCompositeOperation="source-atop";const r=rnd(weapon.length*977+fac.charCodeAt(0));for(let i=0;i<150;i++){g.fillStyle=[U.b,U.c,U.a][i%3]+"66";g.fillRect(-20+r()*44,-88+dy+r()*76,2+r()*4,1.5+r()*3)}
 const gr=g.createLinearGradient(0,-90,0,4);gr.addColorStop(0,"#fff4cc30");gr.addColorStop(.6,"#0000");gr.addColorStop(1,"#1a120866");g.fillStyle=gr;g.fillRect(-60,-112,150,124);
 g.globalCompositeOperation="source-over";paintShoulderFlag(g,fac,lean,shY);
 return spriteCache[key]=finish(pixelArt(c,.5))}
/* Original side-profile transport helicopter artwork.
   The rotor disc is projected edge-on into the side-view scene. */
function helicopterSprite(frame=0,crashed=false,ppm=1){
 const phase=((Math.floor(frame)%8)+8)%8, key="transport-v2:"+phase+":"+Number(crashed)+":"+ppm;
 if(spriteCache[key])return spriteCache[key];
 const c=mk(264*ppm,112*ppm),g=c.getContext("2d");
 g.scale(ppm,ppm);g.translate(132,64);g.lineJoin="round";g.lineCap="round";
 const outline="#252c24", seam="#343d30", highlight="#a4a684";
 const shape=(draw,fill,stroke=outline,width=1.25)=>{g.beginPath();draw(g);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}};
 const line=(points,color=seam,width=1)=>{g.beginPath();g.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);g.strokeStyle=color;g.lineWidth=width;g.stroke()};
 const oval=(x,y,rx,ry,fill,stroke=null,w=1)=>shape(q=>q.ellipse(x,y,rx,ry,0,0,Math.PI*2),fill,stroke,w);
 const grad=(x,y,xx,yy,stops)=>{const v=g.createLinearGradient(x,y,xx,yy);for(const [n,col] of stops)v.addColorStop(n,col);return v};
 const skin=grad(0,-30,0,28,[[0,"#929779"],[.2,"#747e5e"],[.55,"#616b50"],[.83,"#49533d"],[1,"#343d30"]]);
 const tail=grad(0,-36,0,12,[[0,"#889072"],[.5,"#647052"],[1,"#3c4734"]]);
 const glass=grad(0,-19,8,9,[[0,"#aac0bd"],[.24,"#708f90"],[.7,"#445b60"],[1,"#293b40"]]);
 g.save();if(crashed){g.translate(0,5);g.rotate(-.13)}
 // Tapered tail boom and swept vertical fin.
 shape(q=>{q.moveTo(-45,-12);q.lineTo(-105,-24);q.lineTo(-111,-34);q.lineTo(-117,-34);q.lineTo(-116,-18);q.quadraticCurveTo(-115,-14,-106,-12);q.lineTo(-53,6);q.closePath()},tail);
 shape(q=>{q.moveTo(-111,-19);q.lineTo(-119,-43);q.lineTo(-113,-44);q.lineTo(-101,-22);q.closePath()},skin);
 line([-108,-23,-57,-11],"#a1a384",1.2);line([-94,-18,-93,-8],seam,.8);line([-77,-14,-76,-3],seam,.8);
 shape(q=>{q.moveTo(-99,-15);q.lineTo(-86,-18);q.lineTo(-80,-15);q.lineTo(-94,-12);q.closePath()},"#697458");
 // Fixed undercarriage, with the far wheels behind the hull.
 line([58,12,61,30],"#384034",2.5);oval(62,31,3.5,4.3,"#242821","#151a16",1);oval(62,31,1.3,1.8,"#8a8976");
 // Broad cabin with a rounded, glazed nose.
 const hull=q=>{q.moveTo(-59,-9);q.bezierCurveTo(-54,-22,-40,-27,-21,-28);q.lineTo(31,-28);q.bezierCurveTo(49,-27,61,-23,70,-15);q.bezierCurveTo(80,-8,85,0,84,8);q.bezierCurveTo(82,19,70,23,53,24);q.lineTo(-34,24);q.bezierCurveTo(-49,23,-59,17,-62,5);q.quadraticCurveTo(-63,-3,-59,-9);q.closePath()};
 shape(hull,skin);
 // Muted, irregular camouflage follows the curved cabin surface.
 g.save();g.beginPath();hull(g);g.clip();g.globalAlpha=.62;
 shape(q=>{q.moveTo(-60,-22);q.bezierCurveTo(-46,-30,-39,-24,-34,-18);q.bezierCurveTo(-30,-11,-34,-4,-26,2);q.lineTo(-18,15);q.lineTo(-31,21);q.bezierCurveTo(-36,10,-48,7,-50,-1);q.closePath()},"#929779",null);
 shape(q=>{q.moveTo(-6,-32);q.bezierCurveTo(5,-28,9,-21,15,-16);q.bezierCurveTo(19,-10,14,-5,22,0);q.lineTo(36,13);q.lineTo(22,22);q.bezierCurveTo(13,18,11,10,3,5);q.bezierCurveTo(-4,-2,1,-9,-8,-15);q.closePath()},"#858a69",null);
 g.restore();
 shape(q=>{q.moveTo(-58,7);q.bezierCurveTo(-37,14,26,16,76,10);q.quadraticCurveTo(69,20,49,22);q.lineTo(-33,22);q.quadraticCurveTo(-51,20,-58,7)},"#3e4938",null);
 shape(q=>{q.moveTo(-51,-15);q.quadraticCurveTo(-36,-25,-18,-25);q.lineTo(31,-25);q.quadraticCurveTo(45,-24,55,-19)},null,"#a3a588",1.5);
 // Raised engine fairing and rotor hub.
 shape(q=>{q.moveTo(-29,-27);q.quadraticCurveTo(-25,-38,-15,-41);q.lineTo(23,-42);q.quadraticCurveTo(34,-40,38,-29);q.lineTo(21,-25);q.lineTo(-23,-25);q.closePath()},skin);
 line([-17,-38,18,-39],"#a0a285",1.1);
 oval(-17,-33,5.4,5.2,"#374437","#a0a086",1.1);
 oval(-17,-33,3.3,3.2,"#202d28");
 oval(29,-34,3.8,5,"#303b30","#777f64",1);
 oval(35,-34,2.8,4,"#29372e","#777f64",.8);
 line([-1,-41,-1,-53],"#343b30",3.3);oval(-1,-53,6,2.3,"#40483a",outline,.8);
 // Cabin glazing and door frames follow the side of the cabin.
 for(const x of [-43,-30,-17,-4,9]){
  oval(x,-9,4.4,4.9,"#394638","#a0a185",.85);
  oval(x,-9,3.2,3.7,glass);
  line([x-1.8,-11,x+.8,-11.7],"#b5c4b3",.65);
 }
 shape(q=>{q.roundRect(-35,-19,12,36,2)},null,"#3a4435",.95);
 line([-29,1,-24,1],"#b3ae8f",1.2);
 shape(q=>{q.moveTo(29,-20);q.quadraticCurveTo(36,-23,43,-20);q.lineTo(49,-6);q.lineTo(30,-5);q.closePath()},glass,outline,1.4);
 shape(q=>{q.moveTo(45,-20);q.quadraticCurveTo(56,-18,63,-12);q.lineTo(65,-4);q.lineTo(51,-6);q.closePath()},glass,outline,1.4);
 shape(q=>{q.moveTo(65,-11);q.quadraticCurveTo(75,-5,79,2);q.lineTo(67,2);q.closePath()},glass,outline,1.2);
 line([33,-18,40,-18],"#b9c9ba",1);
 line([29,-3,29,16,47,18,49,-4],seam,.9);
 // Curved lower nose glazing and external side tank.
 shape(q=>{q.moveTo(67,3);q.lineTo(81,2);q.quadraticCurveTo(85,11,73,16);q.lineTo(64,13);q.closePath()},glass,outline,1.15);
 line([73,4,74,15],outline,.9);
 const tank=grad(0,6,0,23,[[0,"#919678"],[.3,"#758061"],[.7,"#556248"],[1,"#3d4935"]]);
 shape(q=>{q.moveTo(-48,11);q.quadraticCurveTo(-45,6,-36,6);q.lineTo(14,8);q.quadraticCurveTo(25,9,27,15);q.quadraticCurveTo(24,21,14,22);q.lineTo(-36,22);q.quadraticCurveTo(-46,20,-48,15);q.closePath()},tank,outline,1.1);
 line([-38,9,10,11],"#a4a686",1);line([-31,8,-31,21],seam,.7);line([13,9,13,21],seam,.7);
 line([-54,4,25,6,75,4],"#778066",.75);
 for(let x=-50;x<70;x+=5)oval(x,9,0.65,.65,"#a0a188");
 // Near landing wheel and small navigation light.
 line([-33,19,-36,31],"#333b30",2.8);oval(-36,32,4.3,4.8,"#282d25","#171b17",1);oval(-36,32,1.7,2,"#999680");
 oval(72,8,1.7,1.4,"#d0b878",outline,.6);
 // Tail rotor turns in the image plane. The main rotor is foreshortened.
 g.save();g.translate(-112,-24);g.rotate(crashed?0:phase*Math.PI/4);
 for(let n=0;n<3;n++){g.rotate(Math.PI*2/3);shape(q=>{q.moveTo(-1,-1);q.lineTo(1,-2);q.lineTo(2,-12);q.lineTo(-1,-12);q.closePath()},"#333b32",null)}
 oval(0,0,2,2,"#a1a18a",outline,.7);g.restore();
 if(!crashed){
  oval(-1,-54,119,3.2,"#29332b22");
  for(let n=0;n<5;n++){
   const a=phase*Math.PI/4+n*Math.PI*2/5,dx=Math.cos(a)*116,dy=Math.sin(a)*4;
   shape(q=>{q.moveTo(-4,-54);q.quadraticCurveTo(dx*.55-1,-56+dy*.5,dx-1,-54+dy);q.lineTo(dx+1,-53+dy);q.quadraticCurveTo(dx*.55+2,-53+dy*.5,2,-53);q.closePath()},"#303a30ad",null);
  }
 }else{
  line([-1,-53,25,-28],outline,3);line([-62,-32,39,-28],outline,2.6);
  oval(5,2,24,10,"#292c24aa");
  shape(q=>{q.moveTo(-3,5);q.quadraticCurveTo(-11,-4,-5,-16);q.quadraticCurveTo(1,-9,2,-20);q.quadraticCurveTo(13,-5,8,5);q.closePath()},"#c25a26",null);
  oval(2,0,3,6,"#f5a843");
 }
 g.restore();return spriteCache[key]=c;
}
/* vehicles, drawn in metres at true proportions. origin: ground centre, facing right */
const VEH={btr4:{col:"#5f6b45",hull:7.0,muzzle:[3.6,2.62],top:3.1},t64:{col:"#59643f",hull:6.86,muzzle:[6.15,1.85],top:2.95},bohdana:{col:"#66704a",hull:7.6,muzzle:[5.6,3.2],top:3.4},btr82:{col:"#57603f",hull:7.0,muzzle:[3.6,2.62],top:3.1},t72:{col:"#56603c",hull:6.86,muzzle:[6.15,1.85],top:2.95},msta:{col:"#58613f",hull:6.8,muzzle:[5.6,3.0],top:3.3},cm32:{col:"#576b42",hull:7.0,muzzle:[3.6,2.62],top:3.1},cm11:{col:"#566040",hull:7.9,muzzle:[5.85,2.05],top:2.95},m109tw:{col:"#596442",hull:6.8,muzzle:[5.6,3.0],top:3.3},zbl08:{col:"#5d7064",hull:7.0,muzzle:[3.6,2.62],top:3.1},t99:{col:"#5b6e62",hull:6.86,muzzle:[6.15,1.85],top:2.95},plz05:{col:"#5d7064",hull:6.8,muzzle:[5.6,3.0],top:3.3},eitan:{col:"#6d7651",hull:7.0,muzzle:[3.6,2.62],top:3.1},merk3:{col:"#66704a",hull:7.85,muzzle:[6,2.1],top:3.1},m109il:{col:"#77755a",hull:6.8,muzzle:[5.6,3.0],top:3.3},btr60:{col:"#6b6b48",hull:7.0,muzzle:[3.6,2.62],top:3.1},chief:{col:"#7a6f4c",hull:7.9,muzzle:[5.85,2.05],top:2.95},raad:{col:"#6d7350",hull:6.8,muzzle:[5.6,3.0],top:3.3},stryker:{col:"#6b7250",hull:7.0,muzzle:[3.6,2.62],top:3.1},paladin:{col:"#66704a",hull:6.8,muzzle:[5.6,3.0],top:3.3},technical:{col:"#b9b09a",hull:5.0,muzzle:[2.2,2.3],top:2.6},leo:{col:"#66704a",hull:7.7,muzzle:[7.1,2.15],top:3.0},t90:{col:"#56603c",hull:6.86,muzzle:[6.15,1.85],top:2.95},
 abrams:{col:"#5f6a45",hull:7.9,muzzle:[5.85,2.05],top:2.95},merkava:{col:"#66704a",hull:7.85,muzzle:[6.0,2.1],top:3.1},namer:{col:"#6d7651",hull:7.9,muzzle:[3.2,2.1],top:3.0},ztd:{col:"#5b6e62",hull:9.5,muzzle:[5.0,2.35],top:3.1},
 bradley:{col:"#69724b",hull:6.55,muzzle:[3.45,2.42],top:3.05},bmp:{col:"#57603f",hull:7.14,muzzle:[4.25,1.88],top:2.45},
 cm34:{col:"#576b42",hull:7.0,muzzle:[3.6,2.62],top:3.2},zbd:{col:"#5d7064",hull:9.5,muzzle:[3.5,2.4],top:3.0},tos:{col:"#5b6241",hull:7.2,muzzle:[2.35,2.6],top:3.25}};
for(const f of["ua","ru","tw","cn","il","ps","ir","us"])VEH["car_"+f]={col:f==="il"||f==="ps"?"#8a7d58":f==="cn"?"#5b6e58":"#66704a",hull:5,muzzle:[1.0,2.7],top:2.8};
function vehicleSprite(VEH,type,frame,flash,ppm,wreck,damage=0,kitTier=0){const key="v"+type+frame+(flash?1:0)+(wreck?"x":"")+"d"+damage+"k"+kitTier+"@"+ppm;if(spriteCache[key])return spriteCache[key];
 const V=VEH[type],c=mk(16*ppm,5*ppm),g=c.getContext("2d");g.scale(ppm,ppm);g.translate(7,4.8);g.lineJoin="round";g.strokeStyle="#15160e";g.lineWidth=.045;
 const base=V.col,dk="#3b422c",lt="#848a60",black="#1b1b15",P=(a,f)=>poly(g,a,f),box=(x,y,w,h,f)=>P([x,-y,x+w,-y,x+w,-y-h,x,-y-h],f);
 const ln=(x1,y1,x2,y2,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x1,-y1);g.lineTo(x2,-y2);g.stroke();g.strokeStyle="#15160e";g.lineWidth=.045};
 const circ=(x,y,r,col,line=true)=>{disc(g,x,-y,r,col);if(line)g.stroke()};
 const wheel=(x,y,r,tyre)=>{circ(x,y,r,tyre?"#181812":"#2b2b22");circ(x,y,r*(tyre?.56:.76),"#575b40");circ(x,y,r*.24,"#2a2c1d");for(let k=0;k<6;k++){const a=k*(Math.PI*2)/6+frame*.35;circ(x+Math.cos(a)*r*(tyre?.38:.5),y+Math.sin(a)*r*(tyre?.38:.5),r*.07,"#16160f",false)}};
 const tracks=(a,b,n,r)=>{ // idler front, sprocket rear, road wheels
  P([a-.1,-.95,b+.15,-.95,b+.35,-.7,b-.45,-.02,a+.5,-.02,a-.3,-.62],"#25241c");
  wheel(b,.68,.3);wheel(a,.7,.33);const s0=a+.62,s1=b-.62;for(let i=0;i<n;i++)wheel(s0+(s1-s0)*i/(n-1),r+.09,r);
  for(let x=a+.45+frame*.06;x<b-.45;x+=.18)box(x,0,.1,.08,"#5a574a")};
 const gun=(x0,y,x1,r,extractor=true)=>{P([x0,-y-r*1.25,x1,-y-r*.8,x1,-y+r*.8,x0,-y+r*1.25],"#4d5437");if(extractor){const m=x0+(x1-x0)*.55;box(m,y-r*1.7,.7,r*3.4,dk)}box(x1-.22,y-r*1.1,.22,r*2.2,black)};
 const ant=(x,y)=>ln(x,y,x-.45,Math.min(4.7,y+1.7),.025,"#1d1d18");
 const sight=(x,y,w=.42,h=.32)=>{box(x,y,w,h,dk);box(x+w*.62,y+h*.3,w*.3,h*.42,"#8fb8c0")};
 const hatchmg=(x,y)=>{box(x,y,.5,.16,dk);box(x+.1,y+.16,.45,.17,black);ln(x+.5,y+.27,x+1.35,y+.3,.06,black)};

 const shape={"t64":"t64","t72":"t72","t99":"t99","chief":"chief","cm11":"cm11","merk3":"merkava"}[type]||type;
 if(["msta","plz05","m109tw","m109il","raad","paladin"].includes(type)){
  tracks(-3.1,3.05,6,.33);P([-3.4,-.9,-3.4,-1.6,2.5,-1.6,3.4,-1.05,3.1,-.75,-3.3,-.75],base);
  gun(.6,2.75,5.6,.11);P([-3.3,-1.6,-3.3,-3.05,-2.9,-3.25,.6,-3.2,1.4,-2.4,1.4,-1.6],base);P([.6,-3.2,1.4,-2.4,.9,-2.4,.3,-3.05],lt);
  box(-2.7,1.9,.7,.9,dk);sight(-.4,3.2,.45,.3);hatchmg(-2.2,3.23);ant(-3.0,3.0)
 }else if(type==="bohdana"){
  for(const x of[-2.9,-1.5,2.5])wheel(x,.62,.62,true);box(-3.8,.9,7.4,.45,dk);
  P([1.7,-1.3,1.7,-2.8,3.2,-2.8,3.75,-2.0,3.75,-1.3],base);box(2.6,2.15,.7,.45,"#8fb8c0");
  gun(-1.6,2.6,5.6,.1);P([-2.9,-1.35,-2.7,-2.9,-1.2,-2.9,-.9,-1.35],base);ant(1.9,2.8)
 }else if(type==="technical"){
  for(const x of[-1.6,1.6])wheel(x,.55,.55,true);
  P([-2.5,-.75,-2.5,-1.5,-.2,-1.5,0,-2.35,1.2,-2.35,1.9,-1.55,2.55,-1.4,2.55,-.75],base);box(.2,1.6,.85,.6,"#8fb8c0");
  ln(-1.3,1.5,-1.3,2.3,.1,black);box(-1.65,2.15,.7,.3,dk);ln(-1,2.32,2.1,2.32,.09,black)
 } else if(type.startsWith("car_")){const f=type.slice(4),tigr=f==="ru"||f==="ua",boxy=f==="cn"||f==="il";
  for(const x of[-1.5,1.55])wheel(x,.6,.6,true);
  if(f==="ps"){P([-2.4,-.8,-2.4,-1.4,-.3,-1.4,-.1,-2.3,1,-2.3,1.7,-1.55,2.5,-1.4,2.5,-.8],base);box(0,1.6,.9,.55,"#8fb8c0")}
  else if(tigr){P([-2.4,-.8,-2.4,-2.4,.9,-2.4,1.5,-1.8,2.5,-1.65,2.6,-.8],base);for(let i=0;i<3;i++)box(-1.9+i*.85,1.75,.6,.42,"#8fb8c0")}
  else if(boxy){P([-2.4,-.8,-2.4,-2.55,.7,-2.55,1.3,-1.85,2.5,-1.75,2.5,-.8],base);box(-1.6,1.85,.8,.45,"#8fb8c0");box(-.4,1.85,.8,.45,"#8fb8c0")}
  else{P([-2.5,-.8,-2.5,-1.55,-1.6,-2.3,.5,-2.3,.8,-1.65,2.6,-1.5,2.6,-.8],base);box(-1.2,1.65,.65,.45,"#8fb8c0");box(-.35,1.65,.65,.45,"#8fb8c0")}
  const h=tigr?2.4:boxy?2.55:2.3;box(-.9,h,.5,.25,dk);ln(-.6,h+.3,1.0,h+.35,.08,black);ant(-2.2,h-.2)}
 else if(type==="btr60"||type==="btr82"){for(const x of[-2.5,-1.3,.65,1.85])wheel(x,.58,.58,true); // boat hull, cone turret
  P([-3.6,-1.2,-3.3,-1.95,2.2,-1.95,3.6,-1.45,3.0,-.85,-3.2,-.85],base);const L=type==="btr82"?3.4:2.0;gun(.4,2.25,L,.05,false);P([-.8,-1.95,-.5,-2.5,.4,-2.5,.8,-1.95],base);if(type==="btr82")sight(-.3,2.75,.36,.25);box(-1.9,1.35,.55,.5,dk);ant(-3.0,1.95)}
 else if(type==="stryker"){for(const x of[-2.45,-1.15,.55,1.85])wheel(x,.62,.62,true); // tall flat sides, slat armour, remote gun
  P([-3.5,-.95,-3.5,-2.35,1.4,-2.35,3.6,-1.45,3.0,-.95],base);for(let i=0;i<16;i++)ln(-3.5+i*.32,1.0,-3.5+i*.32,1.95,.04,black);ln(-3.55,1.95,1.4,1.95,.05,black);box(-.2,2.35,.5,.45,dk);ln(.1,2.85,1.5,2.85,.09,black);ant(-3.0,2.35)}
else if(["btr4","btr82","cm32","zbl08","eitan","btr60","stryker"].includes(type)){
  for(const x of[-2.45,-1.1,.6,1.95])wheel(x,.62,.62,true);
  const tall=type==="eitan"||type==="stryker"?2.45:2.1;
  P([-3.5,-.95,-3.5,-tall,1.7,-tall,3.5,-1.4,3.0,-.95],base);P([1.7,-tall+.02,3.4,-1.45,3.1,-1.35,1.6,-tall+.15],lt);
  for(let i=0;i<4;i++)box(-3.3+i*1.15,1.35,1.05,.45,i%2?dk:base);
  if(type==="stryker"||type==="btr60"){box(-.3,tall,.8,.3,dk);ln(.2,tall+.45,1.7,tall+.5,.08,black);box(-.1,tall+.3,.55,.28,black)}
  else{gun(.5,tall+.4,3.6,.055,false);P([-1,-tall,-.9,-tall-.65,.5,-tall-.68,1,-tall],base);sight(-.3,tall+.66,.36,.26)}
  ant(-3.0,tall)
 }else if(shape==="leo"){tracks(-3.45,3.4,7,.35);

  P([-3.9,-1.05,-3.82,-1.68,2.55,-1.68,3.92,-1.18,3.7,-.85,-3.8,-.85],base);
  for(let i=0;i<7;i++){const x=-3.65+i*1.04;box(x,i>4?.62:.72,1.0,i>4?.64:.5,i%2?base:"#5c6641")}
  box(-3.85,1.68,1.5,.14,dk);
  gun(1.6,2.15,7.1,.1);
  P([-3.0,-1.74,-3.05,-2.5,-1.1,-2.64,.55,-2.64,2.45,-2.08,1.45,-1.68],base);
  P([.55,-2.64,2.45,-2.08,1.45,-1.68,.7,-2.1],lt);ln(-1.4,1.72,-1.4,2.6,.035,dk);box(-3.1,1.86,.75,.55,dk);
  for(let i=0;i<4;i++)ln(-3.08+i*.19,1.86,-3.08+i*.19,2.41,.03,black);
  sight(-.75,2.64,.45,.38);sight(.3,2.62,.4,.22);hatchmg(-1.8,2.63);for(let i=0;i<4;i++)ln(.05+i*.16,2.28,.2+i*.16,2.5,.09,black);ant(-2.6,2.5)}
 else if(shape==="abrams"){tracks(-3.5,3.5,7,.33); // M1A2: flat hull, full skirts, long faceted turret
  P([-3.95,-.95,-3.95,-1.62,2.4,-1.55,3.95,-1.12,3.7,-.85],base);for(let i=0;i<7;i++)box(-3.75+i*1.07,.55,1.07,.72,base);
  gun(2.0,2.02,6.0,.11);box(5.75,2.13,.14,.12,black);
  P([-3.55,-1.68,-3.55,-2.35,-2.3,-2.52,.7,-2.5,2.5,-2.02,2.15,-1.66],base);P([.7,-2.5,2.5,-2.02,1.5,-1.95,.5,-2.2],lt);
  for(let i=0;i<5;i++)ln(-3.5+i*.22,1.8,-3.5+i*.22,2.3,.04,black);ln(-3.6,2.05,-2.3,2.05,.04,black);
  box(.15,2.5,.42,.52,dk);sight(.15,2.8,.42,.22);box(-1.35,2.5,.7,.2,dk);hatchmg(-1.25,2.7);ant(-2.9,2.45)}
 else if(shape==="cm11"){tracks(-3.3,3.2,6,.4); // CM-11: M60 hull, rounded M48H turret, no skirts
  for(const x of[-2.2,0,2.1])circ(x,.98,.11,"#575b40");
  P([-3.55,-1.05,-3.55,-1.72,1.9,-1.72,3.6,-1.2,3.0,-.8,-3.3,-.95],base);box(-3.5,1.22,6.6,.1,dk);
  gun(1.5,2.2,5.6,.085);
  P([-2.4,-1.72,-2.5,-2.3,-1.5,-2.68,.2,-2.75,1.35,-2.45,1.75,-2.0,1.2,-1.72],base);circ(1.55,2.2,.27,dk);
  box(-1.2,2.7,.75,.38,dk);hatchmg(-1.15,3.08);sight(.2,2.72,.38,.3);box(-3.0,2.15,.65,.4,dk);for(let i=0;i<3;i++)ln(.5+i*.17,2.25,.65+i*.17,2.45,.09,black);ant(-2.2,2.45)}
 else if(shape==="chief"){tracks(-3.4,3.3,6,.37); // Chieftain-derived: low hull, long pointed turret
  for(let i=0;i<6;i++)box(-3.55+i*1.14,.8,1.12,.5,base);P([-3.8,-1.1,-3.8,-1.55,2.2,-1.55,3.75,-1.05,3.4,-.85],base);
  gun(2.1,1.98,6.2,.11);box(3.2,2.12,.5,.28,dk);
  P([-3.0,-1.6,-3.0,-2.3,-.6,-2.42,.9,-2.35,2.75,-1.92,1.6,-1.55],base);P([.9,-2.35,2.75,-1.92,1.3,-1.9],lt);
  box(-3.6,2.2,.65,.55,dk);box(-1.5,2.4,.7,.32,dk);hatchmg(-1.45,2.72);sight(.1,2.4,.4,.3);ant(-2.7,2.3)}
 else if(shape==="merkava"){const m3=type==="merk3";tracks(-3.5,3.5,7,.33); // Merkava: front engine, wedge turret, rear basket
  P([-3.9,-.95,-3.9,-1.85,-2.3,-1.7,1.5,-1.55,3.95,-1.2,3.7,-.85],base);for(let i=0;i<6;i++)box(-3.6+i*1.15,.62,1.1,.62,base);
  gun(1.9,1.98,m3?5.8:6.1,.11);
  if(m3)P([-2.9,-1.65,-2.9,-2.35,.6,-2.4,1.9,-2.05,1.9,-1.65],base);
  else P([-3.1,-1.68,-2.9,-2.32,-.6,-2.55,3.0,-1.85,1.6,-1.58],base);
  for(let i=0;i<6;i++){ln(-3.05-i*.12,1.9,-3.05-i*.12,1.45,.025,black);circ(-3.05-i*.12,1.45,.06,black,false)}
  box(-1.4,m3?2.38:2.45,.75,.24,dk);hatchmg(-1.35,m3?2.62:2.7);sight(.2,m3?2.38:2.3,.45,.3);ant(-2.7,2.35)}
 else if(["t90","t72","t64","t99"].includes(shape)){const n=6,small=shape==="t64";tracks(-3.05,3.0,n,small?.3:.39);
  if(small)for(const x of[-1.7,0,1.7])circ(x,.9,.1,"#575b40");
  P([-3.43,-.9,-3.43,-1.4,2.4,-1.4,3.45,-.98,3.25,-.75],base);
  for(let i=0;i<6;i++)box(-3.25+i*1.05,shape==="t90"||i>2?.68:.9,1.0,shape==="t90"||i>2?.55:.32,i>2?dk:base);
  box(-4.05,1.02,.62,.55,"#4a5138");gun(1.2,1.83,6.15,.095);
  if(shape==="t90"){P([-2.9,-1.45,-2.9,-2.1,-1.9,-2.2,.7,-2.25,2.0,-1.75,1.3,-1.42],base);for(let i=0;i<4;i++)box(-2.85+i*.24,1.55,.2,.45,dk);box(-.9,2.6,.75,.35,dk);ln(-.2,2.45,.8,2.5,.08,black)}
  else if(shape==="t99"){P([-2.6,-1.45,-2.6,-2.2,.3,-2.3,2.35,-1.72,1.2,-1.42],base);P([.3,-2.3,2.35,-1.72,.8,-1.65],lt);box(-3.2,1.95,.6,.4,dk);hatchmg(-1.3,2.3)}
  else{P([-1.9,-1.42,-1.75,-1.95,-.9,-2.25,.4,-2.28,1.4,-1.95,1.75,-1.42],base);
   for(let i=0;i<(small?5:3);i++){const x=(small?.05:.2)+i*(small?.3:.46);box(x,1.55+(small?0:i*.02),small?.26:.4,small?.3:.42,i%2?dk:"#49522f")}
   if(shape==="t72")box(-2.9,2.0,1.5,.24,"#4a4d38");else{box(-2.5,1.65,.75,.5,dk)}
   hatchmg(-1.15,2.25)}
  sight(-.1,2.25,.4,.3);for(let i=0;i<4;i++)ln(-1.7+i*.18,1.85,-1.57+i*.18,2.07,.09,black);ant(-1.85,2.15)}
 else if(type==="ztd"||type==="zbd"){tracks(-4.0,3.7,6,.33);
  P([-4.75,-.85,-4.75,-1.9,2.7,-1.9,4.3,-1.55,4.75,-1.0,3.8,-.7,-4.6,-.7],base);
  P([3.35,-1.8,4.85,-1.25,4.95,-1.05,4.2,-1.5],lt);for(let i=0;i<6;i++)box(-4.55+i*1.35,.95,1.25,.8,i%2?base:"#53665a");box(-4.7,1.9,1.3,.2,dk);
  if(type==="ztd"){gun(.9,2.35,5.0,.09);P([-1.55,-1.9,-1.75,-2.6,-.5,-2.82,.8,-2.74,1.45,-2.3,1.1,-1.9],base);box(-2.25,2.0,.55,.55,dk);sight(-.3,2.8,.4,.3);hatchmg(-1.2,2.75)}
  else{gun(.6,2.4,3.5,.05,false);P([-1.2,-1.9,-1.25,-2.62,.55,-2.68,1.0,-2.25,.8,-1.9],base);box(-.9,2.66,.95,.22,dk);sight(.1,2.66,.36,.34);box(-1.6,2.25,.6,.22,"#444a32")}
  for(let i=0;i<4;i++)ln(.25+i*.16,2.15,.4+i*.16,2.34,.09,black);ant(-1.3,2.6)}
 else if(type==="bradley"||type==="namer"){tracks(-2.95,2.9,6,.3);
  P([-3.27,-.8,-3.27,-2.05,1.25,-2.05,3.27,-1.38,3.2,-1.05,2.8,-.75,-3.15,-.7],base);
  for(let i=0;i<6;i++)box(-3.15+i*1.02,.72,.98,.6,i%2?base:"#5f6843");for(let i=0;i<4;i++)box(-3.0+i*.85,1.38,.8,.6,i%2?"#636d47":base);
  P([1.35,-2.01,3.2,-1.4,3.05,-1.34,1.25,-1.95],lt);box(-3.33,.95,.07,1.0,dk);
  gun(.9,2.42,3.45,.055,false);
  P([-.95,-2.05,-1.0,-2.68,.45,-2.74,1.15,-2.4,.95,-2.05],base);
  box(-1.55,2.25,1.2,.55,"#525a39");for(let i=1;i<3;i++)ln(-1.55,2.25+i*.18,-.35,2.25+i*.18,.035,black);
  sight(.0,2.72,.4,.3);box(-.8,2.72,.5,.14,dk);ant(-2.9,2.05);if(type==="namer"){box(-3.1,2.0,1.1,.4,"#777c56");box(.7,2.8,.8,.25,dk);sight(1.0,2.8,.35,.28)}}
 else if(type==="bmp"){tracks(-3.2,3.05,6,.32);
  P([-3.57,-.85,-3.5,-1.55,1.7,-1.55,3.6,-1.02,2.9,-.65,-3.4,-.7],base);
  for(let i=0;i<6;i++)box(-3.35+i*1.02,.82,.98,.42,i%2?base:"#4d5636");P([1.8,-1.53,3.45,-1.06,3.3,-1.02,1.7,-1.47],lt);
  gun(.7,1.9,4.25,.105,false);ln(.8,1.7,3.6,1.7,.075,black);
  P([-1.35,-1.55,-1.15,-2.03,-.45,-2.24,.45,-2.2,1.05,-1.9,1.2,-1.55],base);
  sight(-.3,2.22,.38,.22);box(-3.3,1.55,1.3,.14,dk);for(let i=0;i<3;i++)ln(-1.0+i*.16,1.8,-.9+i*.16,1.98,.09,black);ant(-1.1,2.05)}
 else if(type==="tos"){ // TOS-1A: T-72 chassis carrying an enclosed 24-tube launcher; tube ends show only on the front face
  tracks(-3.15,3.12,6,.36);P([-3.5,-.92,-3.45,-1.62,2.65,-1.62,3.45,-1.05,3.2,-.78,-3.4,-.78],base);for(let i=0;i<6;i++)box(-3.25+i*1.02,.8,.95,.42,i%2?base:"#4c5438");
  P([1.8,-1.6,3.3,-1.1,3.15,-1.06,1.7,-1.54],lt);box(-3.3,1.62,1.5,.22,dk);
  P([-1.55,-1.62,-1.35,-2.02,1.15,-2.02,1.4,-1.62],dk);box(-.55,1.95,1.0,.22,"#2f3524");
  P([-2.0,-2.1,-2.0,-3.0,-1.85,-3.14,1.95,-3.14,2.12,-3.0,2.12,-2.1],base);
  box(-1.9,2.96,3.8,.1,lt);for(let i=1;i<5;i++)ln(-2.0+i*.78,2.14,-2.0+i*.78,3.1,.05,"#2f3524");ln(-2.0,2.55,2.12,2.55,.04,"#2f3524");
  box(2.12,2.14,.16,.94,"#2f3524");for(let row=0;row<3;row++)box(2.26,2.22+row*.29,.07,.2,"#15160f");
  sight(-2.35,2.2,.34,.26);ant(-2.9,1.9);}
 else{for(const x of[-2.45,-1.05,.55,1.95])wheel(x,.62,.62,true); // CM-34 8x8
  P([-3.5,-.95,-3.5,-2.15,-3.2,-2.28,1.45,-2.28,3.5,-1.5,3.35,-1.05,2.75,-.85,2.6,-1.25,1.3,-1.25,1.1,-.9,-.2,-.9,-.4,-1.25,-1.7,-1.25,-1.9,-.9],base);
  P([1.5,-2.24,3.4,-1.52,3.25,-1.46,1.4,-2.16],lt);for(let i=0;i<4;i++)box(-3.3+i*1.1,1.45,1.0,.6,i%2?"#4f6239":base);
  gun(.65,2.62,3.6,.06,false);
  P([-.9,-2.28,-.95,-2.9,.5,-2.98,1.0,-2.6,.85,-2.28],base);box(-.75,2.95,.6,.25,dk);sight(.05,2.95,.36,.28);
  for(let i=0;i<4;i++)ln(-.65+i*.16,2.5,-.52+i*.16,2.72,.09,black);ant(-3.0,2.28)}
 g.globalCompositeOperation="source-atop";const r=rnd(Math.round(V.hull*137)+type.length);
 for(let i=0;i<30;i++){g.fillStyle=["#333b22","#8c7d50","#282e1f"][i%3]+"48";g.beginPath();g.ellipse(-V.hull/2+r()*(V.hull+2),-.7-r()*2.2,.2+r()*.65,.1+r()*.24,r()*3,0,(Math.PI*2));g.fill()}
 for(let i=0;i<520;i++){g.fillStyle=r()<.5?"#1c150a50":"#d8c99a2c";g.fillRect(-V.hull/2-.8+r()*(V.hull+4),-r()*3.2,.02+r()*.05,.02+r()*.05)}
 const gr=g.createLinearGradient(0,-3,0,0);gr.addColorStop(0,"#fff2c024");gr.addColorStop(.5,"#0000");gr.addColorStop(1,"#5a452399");g.fillStyle=gr;g.fillRect(-7,-4.8,16,5);
 if(wreck){g.fillStyle="#120d08cc";g.fillRect(-7,-4.8,16,5)}
 g.globalCompositeOperation="source-over";
 // Persistent battle damage follows the vehicle's actual remaining HP.
 if(!wreck&&kitTier>0){g.save();g.fillStyle="#5e6547";box(-3.0,1.05,.9,.52,"#5e6547");box(-1.9,1.02,.7,.48,"#777653");box(2.55,1.0,.72,.5,"#535a40");ln(-2.8,1.6,-2.6,2.05,.045,"#20251a");if(kitTier>=2){sight(-.7,Math.max(1.8,V.top-.55),.58,.38);box(1.85,1.12,.55,.5,"#6d7150");ln(2.1,1.6,2.25,2.2,.04,"#22271c")}g.restore()}
 if(!wreck&&damage>0){
  g.save();g.globalAlpha=damage===1?.34:.58;g.fillStyle="#17130f";
  g.beginPath();g.ellipse(-1.8,-1.55,1.05,.58,-.28,0,(Math.PI*2));g.fill();
  g.beginPath();g.ellipse(2.1,-1.12,.62,.38,.35,0,(Math.PI*2));g.fill();
  g.strokeStyle="#d0b58a";g.lineWidth=.07;g.beginPath();g.moveTo(-2.7,-2.05);g.lineTo(-1.8,-2.55);g.lineTo(-.8,-2.28);g.stroke();
  if(damage>=2){g.globalAlpha=.78;g.strokeStyle="#211812";g.lineWidth=.12;g.beginPath();g.moveTo(-3.1,-1.2);g.lineTo(-2.35,-1.8);g.lineTo(-1.7,-1.5);g.lineTo(-.9,-2.15);g.stroke();g.fillStyle="#d65a22";g.globalAlpha=.45;g.beginPath();g.ellipse(.9,-2.1,.42,.12,-.3,0,(Math.PI*2));g.fill()}
  g.restore();
 }
 if(flash){g.globalCompositeOperation="lighter";const[fx,fy]=V.muzzle,big=V.muzzle[0]>4.8?1.2:.55,f=g.createRadialGradient(fx+.3,-fy,.05,fx+.3,-fy,big);f.addColorStop(0,"#fff6c8");f.addColorStop(.4,"#ff9d2ecc");f.addColorStop(1,"#ff550000");g.fillStyle=f;g.beginPath();g.arc(fx+.3,-fy,big,0,(Math.PI*2));g.fill()}
 return spriteCache[key]=finish(pixelArt(c,.55))}
function crater(g,x,y,rad,S){const X=x*S,Y=y*S,R0=rad*S;g.save();g.translate(X,Y);g.scale(1,.48);
 let gr=g.createRadialGradient(0,0,R0*.5,0,0,R0*1.5);gr.addColorStop(0,"#00000000");gr.addColorStop(.3,"#a1916a88");gr.addColorStop(1,"#a1916a00");g.fillStyle=gr;g.beginPath();g.arc(0,0,R0*1.5,0,(Math.PI*2));g.fill();
 gr=g.createRadialGradient(0,-R0*.3,R0*.1,0,0,R0);gr.addColorStop(0,"#120e08ee");gr.addColorStop(.75,"#2c2416cc");gr.addColorStop(1,"#4a3d2600");g.fillStyle=gr;g.beginPath();g.arc(0,0,R0,0,(Math.PI*2));g.fill();g.restore()}
function trench(g,x,r,deep,S,y0=.5,y1=deep){
  const X=v=>v*S,cy=(y0+y1)/2,half=10.5,steps=18,points=[];
  for(let i=0;i<=steps;i++){const t=i/steps,wx=x-half+t*half*2,bend=Math.sin(i*1.36+x*.29)*.34+(r()-.5)*.18;points.push([X(wx),X(cy+bend)])}
  const trace=off=>{g.beginPath();points.forEach(([px,py],i)=>{const yy=py+off*S;if(!i)g.moveTo(px,yy);else g.lineTo(px,yy)})};
  g.save();g.lineJoin="round";g.lineCap="round";
  for(const side of[-1,1]){trace(side*1.55);g.strokeStyle="#6e5838";g.lineWidth=S*2.45;g.stroke();trace(side*1.55-.12*side);g.strokeStyle="#a28b5d";g.lineWidth=S*.34;g.stroke();trace(side*2.25);g.strokeStyle="#49392388";g.lineWidth=S*.28;g.stroke()}
  trace(0);g.strokeStyle="#2b2115";g.lineWidth=S*1.52;g.stroke();trace(-.08);g.strokeStyle="#17130e";g.lineWidth=S*.82;g.stroke();
  for(let i=2;i<steps;i+=4){const[px,py]=points[i];g.strokeStyle="#443323";g.lineWidth=Math.max(1,S*.16);g.beginPath();g.moveTo(px,py-S*1.15);g.lineTo(px+S*.18,py+S*1.15);g.stroke();g.strokeStyle="#9b7950";g.lineWidth=Math.max(.7,S*.055);g.beginPath();g.moveTo(px-S*.12,py-S*.95);g.lineTo(px+S*.06,py+S*.92);g.stroke()}
  for(let i=1;i<steps;i+=3){const[px,py]=points[i],side=i%2?-1:1;g.fillStyle=r()<.5?"#8b744d":"#76603e";g.strokeStyle="#433522";g.lineWidth=Math.max(.6,S*.055);g.beginPath();g.ellipse(px,py+side*S*1.55,S*.56,S*.25,(r()-.5)*.24,0,Math.PI*2);g.fill();g.stroke()}
  for(const i of[0,steps]){const[px,py]=points[i];g.strokeStyle="#59452d";g.lineWidth=S*.55;g.beginPath();g.moveTo(px,py-S*1.2);g.lineTo(px+S*.25,py+S*1.2);g.stroke()}
  g.restore();
 }
function stain(g,b,S){g.fillStyle="#4a0f0a99";g.beginPath();g.ellipse(b.x*S,b.y*S,b.s*S*.9,b.s*S*.3,0,0,(Math.PI*2));g.fill()}

 window.IRON_LINE_ART={RIFLES,TUBES};
 window.IRON_LINE_RENDER_PRIMITIVES=Object.freeze({mk,rnd,poly,limb,disc,gun,spriteCache,proneSprite,soldierSprite,vehicleSprite,helicopterSprite,VEH,crater,trench,stain});
})();
