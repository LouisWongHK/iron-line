/* IRON LINE dynamic battlefield effects renderer. Simulation state is read-only here. */
(function(){
 function draw({cx,G,sx,sy,U,W,H,TAU,LANES,arc,limb,puff}){
   // Cull visual-only effects outside the viewport before issuing Canvas draw calls.
   const visible=(x,y,pad=0)=>x+pad>=0&&x-pad<=W&&y+pad>=0&&y-pad<=H;
   const segmentVisible=(x1,y1,x2,y2,pad=0)=>Math.max(x1,x2)+pad>=0&&Math.min(x1,x2)-pad<=W&&Math.max(y1,y2)+pad>=0&&Math.min(y1,y2)-pad<=H;
   // drones waiting over their crews, then ordnance
   cx.lineCap="round";const quad=(x,y,s)=>{cx.strokeStyle="#111";cx.lineWidth=Math.max(1.5,s*.16);cx.beginPath();cx.moveTo(x-s,y-s*.3);cx.lineTo(x+s,y+s*.3);cx.moveTo(x+s,y-s*.3);cx.lineTo(x-s,y+s*.3);cx.stroke();cx.fillStyle="#232320";cx.fillRect(x-s*.4,y-s*.2,s*.8,s*.4);cx.fillStyle="#5a5f3c";cx.fillRect(x-s*.25,y+s*.2,s*.5,s*.3);cx.fillStyle="#d8dcd855";for(const a of[-1,1])for(const b of[-1,1]){cx.beginPath();cx.ellipse(x+a*s,y+b*s*.3,s*.55,s*.14,0,0,TAU);cx.fill()}};
   for(const u of G.U)if(u.k==="drone"&&u.m.some(m=>m.w[0]==="fpv")){const x=sx(u.x+G.P[u.p].dir*3),y=sy(LANES[u.lane]-6+Math.sin(G.t*3+u.id)*.4);if(visible(x,y,U*1.2))quad(x,y,U*.8);}
   for(const s of G.shots){if(s.t<0)continue;const k=s.t/s.dur,at=q=>[sx(s.x0+(s.x1-s.x0)*q),sy(s.y0+(s.y1-s.y0)*q)-arc(s,q)*U];const[a,b]=at(k);
    if(s.k==="fpv"){if(visible(a,b,U*1.2))quad(a,b,U*.8)}else{const[c,d]=at(Math.max(0,k-(s.k==="tr"?.3:.14)));if(!segmentVisible(c,d,a,b,4))continue;cx.strokeStyle=s.k==="tr"?"#fff0b0":s.k==="gl"?"#222":"#ffd070";cx.lineWidth=s.k==="tr"?1.3:s.k==="shell"?3.5:2.8;cx.beginPath();cx.moveTo(c,d);cx.lineTo(a,b);cx.stroke()}}
   for(const b of G.bombs){if(b.t<1.1){const x=sx(b.x-b.t*4),y=sy(b.y)-b.t*U*26;if(visible(x,y,U*2))limb(cx,[x-U*.5,y-U*1.6,x,y],U*.45,"#3d4128")}}
   for(const f of G.fx){if(f.type==="puff"){const s=f.s*U*1.5,k=f.t/f.max,x=sx(f.x),y=sy(f.y)-f.z*U;if(!visible(x,y,s))continue;cx.globalAlpha=f.fire?Math.min(1,k*1.8):Math.min(.85,k*1.3);if(f.fire)cx.globalCompositeOperation="lighter";cx.drawImage(puff(f.col),x-s,y-s,s*2,s*2);cx.globalAlpha=1;cx.globalCompositeOperation="source-over"}
    else if(f.type==="dirt"){cx.fillStyle="#2a2114";const s=f.s*U,x=sx(f.x),y=sy(f.y)-f.z*U;if(visible(x,y,s))cx.fillRect(x,y,s,s)}
    else if(f.type==="flash"){const s=f.s*U,x=sx(f.x),y=sy(f.y)-U;if(!visible(x,y,s))continue;const g=cx.createRadialGradient(x,y,1,x,y,s);g.addColorStop(0,"#fff5c8");g.addColorStop(.4,"#ff9a2a88");g.addColorStop(1,"#ff6a0000");cx.globalAlpha=f.t/f.max;cx.globalCompositeOperation="lighter";cx.fillStyle=g;cx.fillRect(x-s,y-s,s*2,s*2);cx.globalAlpha=1;cx.globalCompositeOperation="source-over"}}
  window.IRON_LINE_VFX?.draw({cx,sx,sy,U,W,H});
  
 }
 window.IRON_LINE_DYNAMIC_EFFECTS={draw};
})();
