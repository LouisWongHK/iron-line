/* IRON LINE campaign-scene renderer. Game state and drawing dependencies are passed explicitly. */
(function(){
 let cachedKey=null,cachedScene=null;
 function paintCampScene({G,X0,X1,S,SKY,DEPTH,viewH,cam,DPR,mk,rnd,poly,disc,crater,trench,stain,LANES,R,LEN,TAU}){
  const cacheKey=JSON.stringify([G.M.id,G.mapId,G.mapTheme,X0,X1,S,SKY,DEPTH,viewH(),cam.dock,DPR,G.covers||[],G.scars||[],G.blood||[]]);
  if(cacheKey===cachedKey&&cachedScene)return cachedScene;
  const themeIndex={airfield:0,rural:1,urban:2,coastal:3,desert:4,industrial:5};const i=themeIndex[G.mapTheme]??G.M.id,r=rnd(101+i*37),ww=(X1-X0)*S,MW=X1-X0,hh=SKY+Math.max(DEPTH+2,viewH()+cam.dock/S+2)*S;const BGS=Math.min(1/3,Math.sqrt(11e6/(ww*hh)),16000/ww);const bg=mk(ww*BGS,hh*BGS);const g=bg.getContext("2d");const bgx=g;g.scale(BGS,BGS);g.translate(-X0*S,SKY);
   const X=x=>x*S,Y=y=>y*S,deep=(hh-SKY)/S+2,blot=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(X(x),Y(y),a*S,b*S,(r()-.5)*.6,0,TAU);g.fill()},box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
   const skyc=[["#8f9aa2","#d7d6cc"],["#3b3f63","#e89a55"],["#05070f","#1c2438"],["#7f9eaa","#d9d4bd"],["#7b807d","#e3b47c"],["#59636a","#b7a98e"]][i]||["#8f9aa2","#d7d6cc"];const sk=g.createLinearGradient(0,-SKY,0,0);sk.addColorStop(0,skyc[0]);sk.addColorStop(1,skyc[1]);box(X(X0),-SKY,ww,SKY+2,sk);
   if(i===1){const sun=g.createRadialGradient(X(30),-SKY*.2,2,X(30),-SKY*.2,SKY*1.4);sun.addColorStop(0,"#ffe7a8ee");sun.addColorStop(1,"#ff8a3000");box(X(X0),-SKY,ww,SKY,sun)}
   if(i===2)for(let k=0;k<220;k++)box(X(X0+r()*MW),-r()*SKY,1.4,1.4,"#ffffff66");
   else for(let k=0;k<90;k++)blot(X0+r()*MW,-(.2+r()*.8)*SKY/S,4+r()*10,.4+r()*1.2,i?"#2a1d3022":"#eeeae030");
   // far pines
   if(i===0||i===1||i===5){g.fillStyle=["#59624e","#2d2a2c","#0b0f14","#627c73","#66513a","#414747"][i];for(let x=X0;x<X1;x+=1.6+r()*1.8){const h=SKY*(.14+r()*.22);g.beginPath();g.moveTo(X(x-1.4),3);g.lineTo(X(x),-h);g.lineTo(X(x+1.4),3);g.fill()}}
   const u=Math.max(SKY,60)/60,dim=["#000000","#000000","#000000"];
   const tower=(x,broken)=>{const px=X(x),c=["#b9b6a8","#6b5d5a","#232a36","#a3a89b","#a08b6a","#777a73"][i];g.save();g.translate(px,2);box(-6*u,-42*u,12*u,42*u,c);g.fillStyle=c;g.beginPath();g.moveTo(-16*u,-54*u);g.lineTo(16*u,-54*u);g.lineTo(11*u,-42*u);g.lineTo(-11*u,-42*u);g.fill();
    box(-14*u,-52*u,28*u,6*u,i===2?"#10151d":"#35505c");for(let k=-10;k<=10;k+=5)box(k*u,-52*u,u,6*u,c);box(-13*u,-57*u,26*u,3*u,c);box(-u,-68*u,2*u,11*u,"#222");
    if(broken){g.fillStyle="#15110ecc";g.beginPath();g.moveTo(3*u,-54*u);g.lineTo(16*u,-54*u);g.lineTo(9*u,-44*u);g.lineTo(5*u,-49*u);g.fill()}g.restore()};
   const hangar=(x,w,burnt)=>{const px=X(x),W2=X(w)/2,h=Math.min(46*u,SKY*.85),c=["#8f958c","#57504e","#1c222b","#9b9b8d","#8e7555","#666d6a"][i];g.save();g.translate(px,3);
    g.fillStyle=c;g.beginPath();g.moveTo(-W2,0);g.lineTo(-W2,-h*.5);g.quadraticCurveTo(0,-h*1.35,W2,-h*.5);g.lineTo(W2,0);g.fill();
    g.fillStyle="#0d0f10dd";g.fillRect(-W2*.7,-h*.55,W2*1.4,h*.55);g.strokeStyle="#00000055";g.lineWidth=1;for(let k=-W2;k<W2;k+=W2/8){g.beginPath();g.moveTo(k,0);g.lineTo(k,-h*.55);g.stroke()}
    if(burnt){g.fillStyle=skyc[1];for(let k=0;k<4;k++){g.beginPath();const bx=-W2*.6+k*W2*.38;g.moveTo(bx,-h*.95);g.lineTo(bx+W2*.14,-h*.72);g.lineTo(bx+W2*.24,-h*.98);g.fill()}}g.restore()};
   const mriya=(x,wreck)=>{g.save();g.translate(X(x),-6*u);const k=Math.max(u,S*.16);const c=wreck?"#4a4644":["#eceee8","#d8b59a","#666","#e3e0d5","#c7b17f","#9a9a8e"][i];g.fillStyle=c;g.strokeStyle="#22252a";g.lineWidth=1;
    if(wreck){g.rotate(.05)}g.beginPath();g.ellipse(0,0,60*k,6*k,0,0,TAU);g.fill();g.stroke();if(!wreck){box(-52*k,-1.2*k,104*k,2.4*k,"#2f6fb5")}
    poly(g,[-6*k,-4*k,-34*k,-13*k,-24*k,-13*k,16*k,-4*k],c);for(let e=0;e<3;e++){g.fillStyle="#3c4046";g.beginPath();g.ellipse((-28+e*11)*k,(-10+e*1.8)*k,4*k,2*k,0,0,TAU);g.fill()}
    poly(g,[-52*k,-3*k,-70*k,-8*k,-50*k,-6*k],c);poly(g,[-70*k,-8*k,-72*k,-22*k,-64*k,-8*k],c);poly(g,[-54*k,-6*k,-55*k,-20*k,-48*k,-6*k],c);
    if(wreck){g.fillStyle=skyc[1];g.beginPath();g.moveTo(8*k,-9*k);g.lineTo(18*k,9*k);g.lineTo(26*k,-9*k);g.fill()}for(const w of[-34,-4,8,40])disc(g,w*k,7*k,2.4*k,"#141414");g.restore()};
   if(i===0){hangar(30,46,false);mriya(32,false);tower(68,false);hangar(236,30,false)}
   if(i===1){hangar(232,48,true);tower(196,true);tower(-14,false)}
   if(i===2){hangar(70,40,true);hangar(130,54,true);mriya(132,true);hangar(204,50,true);tower(248,true)}
   if(i===3){box(X(X0),Y(1),ww,Y(6),"#4d7480");box(X(X0),Y(6),ww,Y(1.2),"#b7a27b");for(let x=X0+18;x<X1;x+=44){box(X(x),Y(2),X(1.1),Y(11),"#5c5040");box(X(x-5),Y(2),X(11),Y(.7),"#5c5040")}for(let x=35;x<230;x+=76){g.fillStyle="#303d3c";g.beginPath();g.moveTo(X(x),Y(4));g.lineTo(X(x+12),Y(1));g.lineTo(X(x+28),Y(1));g.lineTo(X(x+38),Y(4));g.fill()}}
   if(i===4){const sun=g.createRadialGradient(X(220),-SKY*.28,2,X(220),-SKY*.28,SKY*.65);sun.addColorStop(0,"#ffe3a0dd");sun.addColorStop(1,"#ffb04b00");box(X(X0),-SKY,ww,SKY,sun);for(let x=X0;x<X1;x+=36){g.fillStyle="#9a7950";g.beginPath();g.moveTo(X(x-16),Y(2));g.quadraticCurveTo(X(x+8),Y(-8-r()*5),X(x+34),Y(2));g.fill()}}
   if(i===5){for(let x=X0+10;x<X1;x+=42){const h=SKY*(.25+r()*.2);box(X(x),-h,X(10),h,"#454b48");box(X(x+3),-h-9,X(4),9,"#333a38");box(X(x+1),-h+8,X(8),Y(2),"#777b70")}}
   // ground
   const gc=[["#8d9069","#666845","#45442f"],["#8a6a45","#5f4a30","#33281c"],["#2a2e33","#1d2126","#121418"],["#8c9a83","#657b70","#3b4c48"],["#c5a46d","#8a6c42","#4b3a25"],["#77786f","#484a45","#282b29"]][i],gr=g.createLinearGradient(0,0,0,Y(DEPTH+8));gr.addColorStop(0,gc[0]);gr.addColorStop(.3,gc[1]);gr.addColorStop(1,gc[2]);box(X(X0),0,ww,Y(deep),gr);
   for(let k=0;k<700;k++)blot(X0+r()*MW,r()*deep,.6+r()*3,.2+r(),r()<.5?"#0000002e":"#d8cf9a1c");
   for(let k=0;k<9000;k++)box(X(X0+r()*MW),Y(r()*deep),1+r()*2,1+r(),r()<.55?"#10100a50":"#e0d8b025");
   const slab=(a,b,c)=>{box(X(a),Y(1),X(b-a),Y(deep),c);g.strokeStyle="#0000002a";g.lineWidth=1;for(let x=a;x<=b;x+=9){g.beginPath();g.moveTo(X(x),Y(1));g.lineTo(X(x-3),Y(deep));g.stroke()}for(let y=4;y<deep;y+=7){g.beginPath();g.moveTo(X(a),Y(y));g.lineTo(X(b),Y(y));g.stroke()}for(let k=0;k<(b-a)*3;k++)blot(a+r()*(b-a),r()*deep,.3+r()*2,.15+r()*.6,"#0000001c")};
   if(i===0){slab(X0,66,"#8b8a80ee");slab(128,206,"#55585aee");for(let y=2;y<deep;y+=7)box(X(166),Y(y),X(1.1),Y(3.8),"#e8e4d4cc");for(const x of[131,202])box(X(x),Y(1),X(.6),Y(deep),"#e8c84a99");for(let x=140;x<194;x+=5)if(Math.abs(x-166)>6)box(X(x),Y(1.5),X(2),Y(4),"#e8e4d4aa");box(X(22),Y(1),X(.5),Y(deep),"#e8c84aaa")}
   if(i===1){for(let x=X0;x<140;x+=4.5){g.strokeStyle="#2a1d1066";g.lineWidth=S*1.3;g.beginPath();g.moveTo(X(x),Y(1));g.lineTo(X(x-9),Y(deep));g.stroke()}box(X(X0),Y(23),X(154-X0),Y(7),"#7a6248cc");slab(156,X1,"#59534ddd");
    g.strokeStyle="#b9b2a2";g.lineWidth=Math.max(1,S*.14);for(let y=1;y<deep;y+=2.6){if(y>17&&y<31)continue;box(X(152),Y(y)-S*2,S*.35,S*2.2,"#8f897c");g.beginPath();g.moveTo(X(152),Y(y)-S*1.6);g.lineTo(X(152),Y(y+2.6)-S*1.6);g.stroke()}
    for(let k=0;k<26;k++){const x=r()*90,y=r()<.5?1+r()*3:37+r()*8;g.fillStyle="#2b2415";for(let j=0;j<6;j++)blot(x+(r()-.5)*4,y+(r()-.5)*2,1.6,1,j%2?"#2c3018cc":"#3d3a1ccc")}}
   if(i===2){slab(X0,X1,"#343a42cc");for(const y of[15,27]){g.strokeStyle="#c9a22a55";g.lineWidth=S*.35;g.setLineDash([S*3,S*2]);g.beginPath();g.moveTo(X(X0),Y(y));g.lineTo(X(X1),Y(y));g.stroke();g.setLineDash([])}
    for(let k=0;k<360;k++){const x=X(60+r()*200),y=Y(r()*deep);g.save();g.translate(x,y);g.rotate(r()*6);box(0,0,S*(.3+r()*1.6),S*(.1+r()*.3),r()<.5?"#7b8088aa":"#14161acc");g.restore()}}
   if(i===3){slab(X0,X1,"#8c876dcc");box(X(X0),Y(1),ww,Y(5),"#4b7180cc");box(X(X0),Y(6),ww,Y(1.3),"#b7a27b");for(let x=X0+12;x<X1;x+=28){box(X(x),Y(2),X(.35),Y(10),"#5d5242");box(X(x-4),Y(2),X(8),Y(.45),"#5d5242")}}
   if(i===4){slab(X0,X1,"#c4a36bcc");g.fillStyle="#b08a55";g.beginPath();g.moveTo(X(X0),Y(4));for(let x=X0;x<=X1;x+=18)g.lineTo(X(x),Y(2+Math.sin(x*.045)*2.5));g.lineTo(X(X1),Y(deep));g.lineTo(X(X0),Y(deep));g.closePath();g.fill();for(let k=0;k<180;k++)blot(X0+r()*MW,r()*deep,.4+r()*2,.2+r()*.7,"#d9b77b55")}
   if(i===5){slab(X0,X1,"#444a47cc");for(let x=X0+8;x<X1;x+=26){box(X(x),Y(2),X(7),Y(deep-2),"#505753");box(X(x+2),Y(4),X(3),Y(deep-4),"#777b72")}for(let y=10;y<deep;y+=11){g.strokeStyle="#20252288";g.lineWidth=S*.25;g.beginPath();g.moveTo(X(X0),Y(y));g.lineTo(X(X1),Y(y));g.stroke()}}
   for(let k=0;k<([45,110,70,58,90,120][i]||70);k++)crater(g,(i===1||i===3?80:0)+r()*(i===1||i===3?190:LEN),r()*deep,.4+r()*1.6,S);
   for(const c of G.covers){if(c.type==="trench"&&!c.dug&&c.lane===0)trench(g,c.x,r,deep,S);if(c.dug)trench(g,c.x,rnd(c.id*31+5),deep,S,LANES[c.lane]-6,LANES[c.lane]+6);if(c.type==="crater")crater(g,c.x,LANES[c.lane],3,S)}
   const grain=mk(128,128);const n=grain.getContext("2d");for(let k=0;k<2600;k++){n.fillStyle=R()<.5?"#0000001e":"#ffffff14";n.fillRect(R()*128,R()*128,1,1)}
   for(const c of G.scars)crater(g,c.x,c.y,c.r,S);for(const b of G.blood)stain(g,b,S)
  window.IRON_LINE_PIXEL?.pixelateMap(bg);
  cachedKey=cacheKey;cachedScene={bg,bgx,BGS,grain};return cachedScene;
 }
 window.IRON_LINE_CAMP_RENDERER=Object.freeze({paintCampScene});
})();
