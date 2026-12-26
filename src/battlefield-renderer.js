/* IRON LINE non-campaign battlefield background renderer. */
(function(){
 let cachedKey=null,cachedScene=null;
 function paintBattlefieldScene({G,X0,X1,S,SKY,DEPTH,viewH,cam,DPR,mk,rnd,crater,trench,stain,LANES,R,LEN,TAU}){
  const cacheKey=JSON.stringify([G.theatre,X0,X1,S,SKY,DEPTH,viewH(),cam.dock,DPR,G.covers||[],G.scars||[],G.blood||[]]);
  if(cacheKey===cachedKey&&cachedScene)return cachedScene;
  const t=G.theatre,r=rnd(t==="donbas"?5:9),ww=(X1-X0)*S,MW=X1-X0,hh=SKY+Math.max(DEPTH+2,viewH()+cam.dock/S+2)*S;const BGS=Math.min(1/3,Math.sqrt(11e6/(ww*hh)),16000/ww);const bg=mk(ww*BGS,hh*BGS);const g=bg.getContext("2d");const bgx=g;g.scale(BGS,BGS);g.translate(-X0*S,SKY);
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
   for(let i=0;i<140;i++)crater(g,X0+r()*(t==="taiwan"?MW-44:MW),r()*deep,.5+r()*1.7,S);
   for(let i=0;i<280;i++){const x=X(X0+r()*MW),y=Y(r()*deep);g.fillStyle=r()<.5?"#2f2a1e":"#77705a";g.fillRect(x,y,2+r()*S*.6,1+r()*S*.22)}
   // trenches run across all lanes
   for(const c of G.covers){if(c.type==="trench"&&!c.dug&&c.lane===0)trench(g,c.x,r,deep,S);if(c.dug)trench(g,c.x,rnd(c.id*31+5),deep,S,LANES[c.lane]-6,LANES[c.lane]+6);if(c.type==="crater")crater(g,c.x,LANES[c.lane],3,S)}
   // grain tile
   const grain=mk(128,128);const n=grain.getContext("2d");for(let i=0;i<2600;i++){n.fillStyle=R()<.5?"#0000001e":"#ffffff14";n.fillRect(R()*128,R()*128,1,1)}
   for(const c of G.scars||[])crater(g,c.x,c.y,c.r,S);for(const b of G.blood||[])stain(g,b,S)
  window.IRON_LINE_PIXEL?.pixelateMap(bg);
  cachedKey=cacheKey;cachedScene={bg,bgx,BGS,grain};return cachedScene;
 }
 window.IRON_LINE_BATTLEFIELD_RENDERER=Object.freeze({paintBattlefieldScene});
})();
