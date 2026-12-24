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
 window.IRON_LINE_RENDER_PRIMITIVES=Object.freeze({mk,rnd,poly,limb,disc,gun});
})();
