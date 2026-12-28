/* IRON LINE 0.28 — cached biome terrain, PBR surface and dirty detail layers. */
(function(){
 let baseKey=null,detailKey=null,base=null,detail=null,output=null,outputCtx=null,detailCtx=null,scene=null;
 const sigCover=list=>(list||[]).map(c=>[c.id,c.type,c.x,c.y,c.lane,!!c.dug].join(":")).join("|");
 const sigFirst=list=>list?.length?JSON.stringify(list[0]):"";
 function seedKey(s){let h=2166136261;for(const c of String(s||"")){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
 function resetDetail(a){const{G,X0,X1,S,BGS,SKY,DEPTH,LANES,rnd,crater,trench,stain}=a;detail=mk(base.width,base.height);detailCtx=detail.getContext("2d");detailCtx.scale(BGS,BGS);detailCtx.translate(-X0*S,SKY);const deep=DEPTH+(base.height/BGS-SKY)/S-DEPTH+2;for(const c of G.covers||[]){if(c.type==="trench"&&!c.dug&&c.lane===0)trench(detailCtx,c.x,rnd(c.id*31+5),deep,S);if(c.dug)trench(detailCtx,c.x,rnd(c.id*31+5),deep,S,LANES[c.lane]-6,LANES[c.lane]+6);if(c.type==="crater")crater(detailCtx,c.x,LANES[c.lane],3,S)}for(const c of G.scars||[])crater(detailCtx,c.x,c.y,c.r,S);for(const b of G.blood||[])stain(detailCtx,b,S);detailKey=JSON.stringify([sigCover(G.covers),G.scars?.length,sigFirst(G.scars),G.blood?.length,sigFirst(G.blood)])}
 function composite(BGS,X0,S,SKY){outputCtx.setTransform(1,0,0,1,0,0);outputCtx.clearRect(0,0,output.width,output.height);outputCtx.drawImage(base,0,0);if(detail)outputCtx.drawImage(detail,0,0);outputCtx.setTransform(BGS,0,0,BGS,0,0);outputCtx.translate(-X0*S,SKY);scene={bg:output,bgx:outputCtx,BGS,grain:scene?.grain};}
 function paintBattlefieldScene(a){
  const{G,X0,X1,S,SKY,DEPTH,viewH,cam,DPR,mk,rnd,crater,trench,stain,LANES,R,LEN,TAU}=a;
  const theme=G.mapTheme||mapThemeFor(G.mapId)||"rural",ww=(X1-X0)*S,MW=X1-X0,hh=SKY+Math.max(DEPTH+2,viewH()+cam.dock/S+2)*S;
  const BGS=Math.min(DPR*.72,Math.sqrt(12e6/(ww*hh)),17000/ww),key=JSON.stringify([G.mapId,theme,G.theatre,X0,X1,S,SKY,DEPTH,viewH(),cam.dock,DPR]);
  if(key!==baseKey){
   baseKey=key;base=mk(Math.ceil(ww*BGS),Math.ceil(hh*BGS));const g=base.getContext("2d"),rng=rnd(seedKey(G.mapId));g.scale(BGS,BGS);g.translate(-X0*S,SKY);
   const X=x=>x*S,Y=y=>y*S,blot=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(X(x),Y(y),rx*S,ry*S,(rng()-.5)*.4,0,TAU);g.fill()};
   const sky=g.createLinearGradient(0,-SKY,0,0);sky.addColorStop(0,"#758087");sky.addColorStop(.48,"#aab0a9");sky.addColorStop(1,"#d2cbb7");g.fillStyle=sky;g.fillRect(X(X0),-SKY,ww,SKY+2);
   for(let i=0;i<100;i++)blot(X0+rng()*MW,-(.2+rng()*.8)*SKY/S,3+rng()*9,.5+rng()*1.4,rng()<.5?"#e4ded022":"#4d4f4c22");
   const ridge=(baseY,amp,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(X(X0),Y(1));for(let x=X0;x<=X1;x+=3.5)g.lineTo(X(x),-baseY-amp*(Math.sin(x*.13+baseY)*.5+rng()*.5));g.lineTo(X(X1),Y(1));g.fill()};
   ridge(SKY*.34,SKY*.2,theme==="desert"?"#9c8b6c":"#8b917f");ridge(SKY*.12,SKY*.14,G.theatre==="donbas"?"#696448":"#58664f");
   const deep=DEPTH+(hh-SKY)/S-DEPTH+2,gr=g.createLinearGradient(0,0,0,Y(deep));
   if(theme==="desert"){gr.addColorStop(0,"#b69a6c");gr.addColorStop(.3,"#9c8057");gr.addColorStop(1,"#6b5238")}
   else if(["urban","industrial","airfield"].includes(theme)){gr.addColorStop(0,"#aaa28d");gr.addColorStop(.35,"#8d8775");gr.addColorStop(1,"#555447")}
   else if(theme==="coastal"){gr.addColorStop(0,"#a59c7b");gr.addColorStop(.35,"#8b866b");gr.addColorStop(1,"#4f5949")}
   else{gr.addColorStop(0,"#b0a57b");gr.addColorStop(.4,"#8b805b");gr.addColorStop(1,"#4d4833")}
   g.fillStyle=gr;g.fillRect(X(X0),0,ww,Y(deep));
   window.IRON_LINE_TERRAIN_MATERIALS?.paintGround(g,{theme,X0,X1,S,deep,seed:G.mapId||G.theatre});
   window.IRON_LINE_TERRAIN_MATERIALS?.drawEnvironment(g,{theme,X0,X1,S,seed:G.mapId||G.theatre});
   const cols=["#29261d38","#847b5542","#515a3540","#a3977033","#1d17104b"];
   for(let i=0;i<760;i++)blot(X0+rng()*MW,rng()*deep,.6+rng()*3.2,.25+rng()*1.1,cols[rng()*cols.length|0]);
   for(let i=0;i<6800;i++){g.fillStyle=rng()<.55?"#17120a36":"#ddd2a82b";g.fillRect(X(X0+rng()*MW),Y(rng()*deep),1+rng()*1.5,1+rng()*.8)}
   g.lineWidth=1;for(let i=0;i<720;i++){const x=X(X0+rng()*MW),y=Y(rng()*deep);g.strokeStyle=theme==="desert"?"#8a785766":"#6e704755";for(let k=0;k<3;k++){g.beginPath();g.moveTo(x+k*2,y);g.lineTo(x+k*3-3,y-2-rng()*3.2);g.stroke()}}
   if(G.theatre==="taiwan"||theme==="coastal"){
    const edge=LEN-9,sea=g.createLinearGradient(X(edge),0,X(edge+18),0);sea.addColorStop(0,"#788b86");sea.addColorStop(.22,"#57777b");sea.addColorStop(1,"#2b4856");g.fillStyle=sea;g.beginPath();g.moveTo(X(edge+2),0);for(let y=0;y<=deep;y+=1.8)g.lineTo(X(edge+Math.sin(y*.5)*1.4+rng()),Y(y));g.lineTo(X(X1),Y(deep));g.lineTo(X(X1),0);g.fill();for(let i=0;i<140;i++){const x=edge+rng()*34,y=rng()*deep;g.strokeStyle="#dce6df55";g.lineWidth=Math.max(.5,S*.025);g.beginPath();g.moveTo(X(x),Y(y));g.lineTo(X(x+1+rng()*4),Y(y-.04));g.stroke()}
   }
   const craters={airfield:8,urban:24,industrial:15,rural:22,coastal:12,desert:14}[theme]??18;
   for(let i=0;i<craters;i++){const radius=(rng()<.16?2.5:0.55)+rng()*(rng()<.2?1.5:.9);crater(g,X0+rng()*MW,rng()*deep,radius,S)}
   for(let i=0;i<220;i++){const x=X(X0+rng()*MW),y=Y(rng()*deep);g.fillStyle=rng()<.5?"#2f2a1e":"#77705a";g.fillRect(x,y,2+rng()*S*.5,1+rng()*S*.2)}
   const grain=mk(128,128),n=grain.getContext("2d");for(let i=0;i<2200;i++){n.fillStyle=R()<.5?"#0000001a":"#ffffff12";n.fillRect(R()*128,R()*128,1,1)}
   output=mk(base.width,base.height);outputCtx=output.getContext("2d");detail=null;detailCtx=null;detailKey=null;scene={bg:output,bgx:outputCtx,BGS,grain};
  }
  const covers=sigCover(G.covers),scars=G.scars||[],blood=G.blood||[],current=JSON.stringify([covers,scars.length,sigFirst(scars),blood.length,sigFirst(blood)]);
  if(!detail||!detailKey||current!==detailKey){detail=mk(base.width,base.height);detailCtx=detail.getContext("2d");detailCtx.setTransform(BGS,0,0,BGS,0,0);detailCtx.translate(-X0*S,SKY);const deep=DEPTH+(hh-SKY)/S-DEPTH+2;
   for(const c of G.covers||[]){if(c.type==="trench"&&!c.dug&&c.lane===0)trench(detailCtx,c.x,rnd(c.id*31+5),deep,S);if(c.dug)trench(detailCtx,c.x,rnd(c.id*31+5),deep,S,LANES[c.lane]-6,LANES[c.lane]+6);if(c.type==="crater")crater(detailCtx,c.x,LANES[c.lane],3,S)}
   for(const c of scars)crater(detailCtx,c.x,c.y,c.r,S);for(const b of blood)stain(detailCtx,b,S);detailKey=current;
   outputCtx.setTransform(1,0,0,1,0,0);outputCtx.clearRect(0,0,output.width,output.height);outputCtx.drawImage(base,0,0);outputCtx.drawImage(detail,0,0);outputCtx.setTransform(BGS,0,0,BGS,0,0);outputCtx.translate(-X0*S,SKY);scene={bg:output,bgx:outputCtx,BGS,grain:scene.grain};
  }
  return scene;
 }
 window.IRON_LINE_BATTLEFIELD_RENDERER=Object.freeze({paintBattlefieldScene});
})();
