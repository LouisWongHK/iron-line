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
 window.IRON_LINE_RENDER_PRIMITIVES=Object.freeze({mk,rnd,poly,limb,disc});
})();
