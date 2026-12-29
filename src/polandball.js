/* Ukraine ball infantry v2: MM-14 kit, per-role helmets, aimable detailed weapons, randomised hits */
(()=>{"use strict";
const W=150,H=124,Q=2.5,T=Math.PI*2,cache=new Map(),seen=new WeakMap(),INK="#14110d",MM=["#b9ae8c","#8f9a6c","#5f6b45","#77806a","#44483f"];
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
function mk(w,h){const c=document.createElement("canvas");c.width=w;c.height=h;return c}
/* MM-14: horizontal pixel clusters */
const tile=mk(96,96);{const c=tile.getContext("2d"),R=rng(14);c.fillStyle=MM[1];c.fillRect(0,0,96,96);
for(let i=0;i<190;i++){c.fillStyle=MM[i%5];let x=R()*96|0,y=R()*96|0;for(let j=0;j<6;j++){const w=2+(R()*3|0)*2;for(const ox of[0,-96])for(const oy of[0,-96])c.fillRect((x&~1)+ox+96*(x+w>95),(y&~1)+oy+96*(y>93),w,2);x=(x+((R()*3|0)-1)*4+96)%96;y=(y+2)%96}}}
let camo;
function P(c,pts,f,lw=1.3){c.beginPath();pts.forEach((p,i)=>p.length>2?c.quadraticCurveTo(...p):c[i?"lineTo":"moveTo"](...p));c.closePath();if(f==="camo"){camo||(camo=c.createPattern(tile,"repeat"),camo.setTransform(new DOMMatrix().scale(.42)));f=camo}c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.lineJoin="round";c.stroke()}}
const B=(c,x,y,w,h,f,lw=1)=>P(c,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],f,lw);
const O=(c,x,y,r,f,lw=1.2)=>{c.beginPath();c.arc(x,y,r,0,T);c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke()}};
const L=(c,a,f,w=1)=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.strokeStyle=f;c.lineWidth=w;c.stroke()};
function shade(c,x,y,r){c.save();c.globalCompositeOperation="source-atop";const g=c.createRadialGradient(x+r*.35,y-r*.5,1,x,y,r*1.25);g.addColorStop(0,"#fff5d644");g.addColorStop(.45,"#0000");g.addColorStop(1,"#080a18aa");c.fillStyle=g;c.fillRect(x-60,y-60,120,120);c.restore()}
function layer(fn){const cv=mk(90*Q,90*Q),c=cv.getContext("2d");c.scale(Q,Q);c.translate(45,45);camo=null;fn(c);return cv}
const parts=new Map(),part=(k,f)=>parts.get(k)||(parts.set(k,layer(f)),parts.get(k));
const KIT={rifle:"tor",assault:"fast",sf:"tan",mg:"kaska",at:"ach",atgm:"ach",sniper:"boonie",recon:"boonie",drone:"cap",medic:"med",eng:"visor",hkvol:"cap"};
function body(c,k,part){const r=25;if(part!=="ball"){
 if(k==="ach"){B(c,-33,-13,13,30,"camo");B(c,-31,-19,8,7,"#44483f");L(c,[-33,0,-20,0],INK,2)}
 if(k==="med"||k==="kaska"){P(c,[[-31,-4],[-19,-8],[-17,16],[-30,14]],"camo")}
 }if(part==="back")return;if(part!=="rig"){
 O(c,0,0,r,"#1765c0",0);c.save();c.beginPath();c.arc(0,0,r,0,T);c.clip();B(c,-r,0,2*r,r,"#ffd21f",0);
 const R=rng(7);for(let i=0;i<130;i++){const x=R()*50-25,y=R()*50-25;L(c,[x,y,x+3+R()*4,y-1-R()*3],R()<.5?"#ffffff1d":"#08153020",.7+R()*1.8)}
 c.restore();c.beginPath();c.arc(0,0,r,0,T);c.lineWidth=2.4;c.strokeStyle=INK;c.stroke();shade(c,0,0,r);return}
 c.save();c.beginPath();c.arc(0,0,r,0,T);c.clip();
 /* plate carrier */
 P(c,[[-27,12],[-13,8],[-9,12],[13,12],[17,8],[28,11],[28,28],[-27,28]],"camo");
 for(const y of[15,19])for(let x=-24;x<24;x+=7)B(c,x,y,5.5,1.8,"#3b402f90",0);
 c.restore();
 const pouch=(x,w,h)=>{B(c,x,13,w,h,"camo");P(c,[[x,13],[x+w,13],[x+w-1,16],[x+1,16]],"#77806a",.8);B(c,x+w/2-1,15,2,3,"#2c2f26",0)};
 if(k==="kaska"){B(c,-15,12,17,12,"camo");for(let x=-13;x<2;x+=3){B(c,x,10,2,5,"#c9962f",.5)}B(c,5,13,10,9,"camo")}
 else if(k==="med"){pouch(-14,13,11);B(c,-11,16,7,7,"#eee8da");B(c,-8.6,17,2.2,5,"#b3261e",0);B(c,-10,18.4,5,2.2,"#b3261e",0);pouch(3,8,9)}
 else for(let i=0;i<3;i++)pouch(-13+i*8.5,7.5,10);
 if(k==="tor"||k==="fast"){O(c,17,15,3.4,k==="fast"?"#4d5a38":"#596344");B(c,15.5,10,3,2,"#222")}
 if(k==="tan"){B(c,-23,8,6,15,"#8a7652");L(c,[-20,8,-23,-6],INK,1.2)}
 B(c,-22,6,8,5,"#1765c0",.7);B(c,-22,8.5,8,2.5,"#ffd21f",0);
 shade(c,0,0,r)}
function helmet(c,k){
 const tape=()=>{P(c,[[-24,-18],[0,-29,24,-19],[23,-15],[0,-25,-24,-14]],"#2383ef",.8);L(c,[-18,-19,-10,-22],"#bfe0ff",.8)};
 const shell=(pts,f)=>{P(c,pts,f,2);c.save();c.clip();const g=c.createRadialGradient(9,-32,1,0,-20,34);g.addColorStop(0,"#fff8d855");g.addColorStop(.5,"#0000");g.addColorStop(1,"#05060acc");c.fillStyle=g;c.fillRect(-32,-42,64,40);c.restore()};
 const strap=()=>{L(c,[-17,-11,-13,4,-6,9],"#2c2f26",2);B(c,-15,2,4,4,"#222",.5)};
 if(k==="cap"){shell([[-18,-17],[-17,-32,2,-32],[18,-32,18,-18]],"camo");P(c,[[13,-20],[30,-18],[29,-15],[13,-16]],"camo");B(c,-18,-20,36,3,"#23272a");B(c,9,-24,13,8,"#1b1e21");O(c,13,-20,2,"#59c7e0",.6);O(c,19,-20,2,"#59c7e0",.6);L(c,[-14,-19,-19,-31],INK,1.2);return}
 if(k==="boonie"){shell([[-18,-17],[-16,-33,0,-33],[17,-33,18,-18]],"camo");P(c,[[-31,-15],[0,-25,31,-16],[25,-12],[0,-18,-27,-10]],"camo",1.8);const R=rng(3);for(let i=0;i<34;i++){const x=R()*52-26,y=-18-R()*13*(1-Math.abs(x)/34);L(c,[x,y,x-2+R()*3,y+4+R()*6],MM[i%4],1.6)}return}
 strap();
 if(k==="fast"||k==="tan"){const f=k==="tan"?"#9b8559":"camo";shell([[-24,-13],[-27,-38,1,-38],[27,-38,25,-17],[13,-17],[8,-12],[1,-19],[-12,-19],[-15,-11]],f);
  B(c,-19,-21,34,3.5,"#2a2d26");for(let x=-16;x<13;x+=5)B(c,x,-20,2,1.5,"#777",0);B(c,18,-31,7,8,"#1d201c");B(c,23,-35,4,7,"#2d312b");
  if(k==="tan"){B(c,10,-42,16,7,"#22251f",1.2);O(c,27,-38.5,3.6,"#111");O(c,28,-38.5,1.6,"#4fdc9a",0);L(c,[-24,-28,-28,-31,-28,-24],"#222",3)}
  else{P(c,[[-21,-13],[-8,-14],[-7,1],[-19,1]],"#3a3f31");O(c,-13,-6,3,"#23261f");L(c,[-9,-1,8,7],INK,1.4);B(c,7,5,5,3,"#111")}tape();return}
 const deep=k==="kaska"?1:0;
 shell([[-26-deep*2,-9+deep*3],[-30,-42,2,-40-deep*2],[28,-39,27+deep,-13],[14,-19,0,-19],[-12,-18,-26-deep*2,-9+deep*3]],"camo");
 L(c,[-26,-11,-13,-20,0,-21,14,-21,27,-14],"#2c3022",2.4);
 if(k==="kaska"){for(const x of[-13,3])L(c,[x,-39,x+4,-24],"#3a3f2c",2);O(c,-18,-17,1.6,"#999")}
 else tape();
 if(k==="kaska")P(c,[[-27,-17],[-8,-22],[-8,-18],[-27,-12]],"#2383ef",.8);
 if(k==="tor"){B(c,15,-30,6,5,"#3b402f");B(c,-6,-37,12,4,"#2c2f26")}
 if(k==="ach"){P(c,[[-18,-37],[12,-37],[13,-33],[-19,-33]],"#44483f");O(c,-19,-24,4,"#2c2f26")}
 if(k==="med"){B(c,-7,-36,11,11,"#eee8da");B(c,-3,-34.5,3,8,"#b3261e",0);B(c,-5.5,-32,8,3,"#b3261e",0)}
 if(k==="visor"){P(c,[[-22,-21],[26,-22],[28,-4],[18,0],[14,-17],[-22,-17]],"#bfe4ee55");B(c,18,-26,6,6,"#222")}}
const rail=(c,x,y,n)=>{for(let i=0;i<n;i++)B(c,x+i*2.4,y,1.5,1.5,"#111",0)};
const hi=(c,x,y,w)=>L(c,[x,y,x+w,y],"#ffffff55",.6);
const mag=(c,x,f,curve)=>{P(c,[[x,2],[x+6,2],[x+7+curve*.4,9,x+7+curve,16],[x+1+curve,18],[x+curve*.3,10,x,2]],f);for(let i=1;i<4;i++)L(c,[x+1+curve*i/5,2+i*3.6,x+5+curve*i/4,1+i*3.6],"#0006",.8)};
const grip=(c,x,f)=>P(c,[[x,2],[x+5,2],[x+2,12],[x-3,11]],f);
const scope=(c,x,l)=>{B(c,x+3,-7,2,3,"#222");B(c,x+l-5,-7,2,3,"#222");B(c,x,-11,l,4.5,"#1c1f22");B(c,x-3,-12,4,6.5,"#111");B(c,x+l,-12.5,5,7.5,"#111");B(c,x+l/2-2,-14,4,3,"#333");L(c,[x+l+4,-11,x+l+4,-7],"#8fe3ff",1.2)};
const bipod=(c,x)=>{L(c,[x,2,x-4,14],"#1b1d1f",2);L(c,[x,2,x+5,14],"#1b1d1f",2)};
/* draws gun with grip near x=0; returns [muzzle,foregrip] */
const norm=w=>/stugna/.test(w)?"stugna":/uar|m110|svd|qbu|dmr|sniper|barrett|m107/.test(w)?(/m110/.test(w)?"m110":"dmr"):/gp|^gl$/.test(w)?"gp":/^rpk/.test(w)?"rpk":/^ak|khaybar/.test(w)?"ak":/^pk/.test(w)?"pkm":/m249|negev|t75|qjb|lmg|minimi|mg/.test(w)?"lmg":/^m4|hk416/.test(w)?"m4":/rpg|matador/.test(w)?"rpg":/at4|kestrel|nlaw/.test(w)?"at4":/fpv|babayaga|rq|skylark|shahed|remote|uav|drone/.test(w)?"remote":w;
const LAUNCH=/javelin|kornet|spike|hj|stugna|rpg|matador|at4|kestrel|nlaw/,GUIDED=/javelin|kornet|spike|hj|stugna/;
function gun(c,w){w=norm(w);const M="#41474d",D="#202326",OL="#56633b",WD="#8c4a22",PL="#2b2a27",TN="#a08b63";
 if(w==="remote"){P(c,[[-6,-3],[20,-5],[25,3],[20,10],[13,6],[2,6],[-5,10],[-9,3]],"#2d3135");B(c,0,-12,15,9,D);B(c,1.5,-10.5,12,6,"#6fc9d8",0);L(c,[3,-8,8,-6,12,-9],"#1b5a3a",.8);for(const x of[-2,18]){O(c,x,1,2.4,"#111");L(c,[x,1,x,-2],"#bbb",.8);L(c,[x+3,-4,x+5,-16],D,1.4)}return[0,18]}
 if(w==="stugna"){L(c,[6,3,-9,19],"#22251f",2.6);L(c,[6,3,8,20],"#22251f",2.6);L(c,[6,3,23,18],"#22251f",2.6);B(c,-24,-10,56,10,"#56633b",1.5);B(c,-28,-11,6,12,"#3c4529");B(c,30,-12,7,14,"#3c4529");for(const x of[-14,2,18])B(c,x,-10,2.5,10,"#3c4529",.5);B(c,-6,-19,17,10,"#4a5236",1.3);O(c,9,-14,3.2,"#111");O(c,10,-14,1.4,"#8fe3ff",0);B(c,-2,0,13,6,"#2c2f26");hi(c,-20,-8,46);return[38,14]}
 if(w==="javelin"||w==="spike"||w==="hj"||w==="kornet"){B(c,-28,-13,54,13,OL,1.5);B(c,-33,-15,8,17,"#3c4529",1.5);B(c,24,-15,9,17,"#3c4529",1.5);for(const x of[-18,-2,15])B(c,x,-13,2.5,13,"#3c4529",.5);B(c,-13,-9,9,2,"#e2b93b",0);hi(c,-24,-11,46);B(c,-4,0,22,9,TN,1.3);B(c,17,1,6,7,D);O(c,20,4.5,2,"#7a3fa0",.6);B(c,-7,1,4,7,D);grip(c,2,D);return[34,15]}
 if(w==="rpg"){B(c,-20,-4,44,6,"#4c5434");B(c,-7,-5,17,8,WD);hi(c,-6,-3,14);P(c,[[-20,-4],[-31,-9],[-31,7],[-20,2]],"#3c4029");P(c,[[24,-4],[31,-8],[41,-7],[51,-1],[41,5],[31,6],[24,2]],"#5d6b3a",1.5);L(c,[41,-7,41,5],"#2d351d",1);B(c,4,-11,8,6,D);grip(c,0,WD);grip(c,11,WD);return[50,14]}
 if(w==="at4"){B(c,-30,-7,62,9,OL,1.5);B(c,-33,-8,5,11,D);B(c,29,-8,5,11,D);B(c,-4,-9,3,3,D);B(c,14,-9,3,3,D);B(c,6,-3,10,2,"#e2b93b",0);grip(c,1,D);return[35,15]}
 const ak=w==="ak"||w==="rpk"||w==="gp",m4=w==="m4",pk=w==="pkm"||w==="lmg"||w==="m2",dm=w==="dmr"||w==="m110";
 if(ak){P(c,[[-21,-3],[-4,-3],[-4,3],[-19,8],[-22,7]],PL);B(c,-23,-4,3,12,D);B(c,-4,-4,19,7,M);L(c,[-3,-1,14,-1],INK,.7);B(c,8,1,6,1.5,"#15171a",0);B(c,15,-3,11,6,PL);for(let x=17;x<25;x+=3)L(c,[x,-2,x,2],"#666",.7);B(c,16,-6,12,3,D);B(c,26,-2,w==="rpk"?17:11,2.4,D);B(c,31,-7,3,6,D);B(c,12,-7,4,3,D);B(c,w==="rpk"?43:37,-3,6,4,"#14161a");mag(c,7,"#8a4a2a",w==="rpk"?9:7);grip(c,-1,PL);hi(c,-3,-3,17);if(w==="gp"){B(c,16,4,17,6,D);B(c,31,3,3,8,M);grip(c,18,D)}return[w==="rpk"?49:43,19]}
 if(m4){B(c,-21,-4,9,11,D,1.2);B(c,-13,-2,9,3,M);B(c,-5,-5,17,7,M);rail(c,-4,-6.5,7);B(c,12,-4.5,17,6.5,TN);rail(c,13,-6,6);for(let x=15;x<28;x+=4)B(c,x,-2,2.4,1.6,"#4d4330",0);B(c,29,-2,10,2.2,D);B(c,38,-3,7,4,"#14161a");mag(c,5,"#33383d",3);grip(c,-2,D);B(c,-1,-12,10,5.5,D);O(c,8,-9.3,2.3,"#7a1d1d",.8);B(c,25,2,4,7,D);hi(c,-4,-4,15);return[45,22]}
 if(pk){P(c,[[-24,-2],[-5,-3],[-5,4],[-22,10],[-25,8]],WD);P(c,[[-18,1],[-10,0],[-17,5]],"#2a180c",.6);B(c,-5,-5,22,9,M);P(c,[[-2,-5],[2,-8],[13,-8],[15,-5]],D);B(c,17,-3,11,5,D);B(c,28,-2,18,2.6,D);for(let x=29;x<39;x+=2.5)L(c,[x,-3,x,2],"#0008",.8);B(c,45,-3.5,8,5,"#121417");B(c,40,-8,2.5,6,D);L(c,[14,-8,22,-12,30,-8],D,2);
  B(c,3,6,14,12,OL,1.3);hi(c,4,8,11);for(let i=0;i<7;i++){B(c,5+i*1.3,-1+i*1.1,4.5,1.8,"#d4a63a",.4)}grip(c,-3,WD);bipod(c,36);hi(c,-4,-3,19);return[53,21]}
 if(dm){P(c,[[-23,-4],[-5,-4],[-5,3],[-13,3],[-20,9],[-24,8]],TN);B(c,-18,-6,9,2.5,D);B(c,-5,-5,19,8,w==="m110"?TN:M);B(c,14,-4,18,6,w==="m110"?TN:"#35393c");rail(c,-4,-6,15);for(let x=17;x<31;x+=4)B(c,x,-2,2.4,1.6,"#4d4330",0);B(c,32,-2,15,2.3,D);B(c,46,-3,8,4,"#121417");mag(c,6,D,1);grip(c,-2,D);scope(c,-3,18);bipod(c,28);if(w==="m110")B(c,46,-4,13,6,TN);return[54,20]}
 B(c,-16,-4,30,8,w==="tavor"?"#4a5040":D);B(c,14,-2,18,2.6,D);mag(c,-8,D,3);grip(c,1,D);B(c,-2,-9,12,4,D);return[33,15]}
const eye=(c,m)=>{for(const x of[0,13]){
 if(m==="x"){L(c,[x-4,-9,x+4,-2],INK,2.4);L(c,[x+4,-9,x-4,-2],INK,2.4)}
 else if(m==="shut"){L(c,x?[x+4,-9,x-3,-5.5,x+4,-2]:[x-4,-9,x+3,-5.5,x-4,-2],INK,2.4)}
 else if(m==="wide")O(c,x,-7,6,"#fff",1.6);
 else{const a=m==="aim"&&!x?-3:-8;P(c,[[x-5,a],[x+5,a-(m==="angry"?-3:1)],[x+6,-1,x,-1],[x-6,-1,x-5,a]],"#fff",1.6)}}};
function frame(role,w,st,f,aim=0,v=0){
 const key=[role,w,st,f,aim,v].join();let cv=cache.get(key);if(cv)return cv;
 cv=mk(W*Q,H*Q);const c=cv.getContext("2d");c.scale(Q,Q);c.translate(60,112);
 const k=KIT[role]||"tor",R=rng(v*97+13),p=f/12*T,move=st==="walk"||st==="run";
 let hop=move?Math.abs(Math.sin(p))*(st==="run"?8:4):0,sq=move?(Math.abs(Math.sin(p))-.5)*.09:0,br=Math.sin(p)*.04,lean=st==="run"?.14:st==="walk"?.05:0,dx=0,rec=0,hx=0,hy=move?Math.sin(p*2-1)*1.5:0,hr=0,ga=move?.16+Math.sin(p*2)*.05:.08+Math.sin(p)*.015,mood="idle",type=-1,t=f/11,sink=0;
 const pr=st.startsWith("p:");if(pr)st=st.slice(2);
 if(st==="death")return death(cv,c,k,w,f,v,key);
 const A=aim*Math.PI/24;
 if(!/idle|crouch/.test(st))br=0;
 if(st==="crouch"){sink=6;sq=0;mood="aim";ga=0}
 if(pr){sink=9;sq=0;lean=.06;ga=0;mood="aim"}
 if(st==="crawl"){dx=Math.sin(p)*3;hop=Math.abs(Math.sin(p))*2;lean=.06+Math.sin(p)*.09;ga=.05}
 if(st==="reload"){ga=(pr?.12:.45)*Math.sin(Math.PI*t)-(pr?.1:0);mood="aim";hy=Math.sin(Math.PI*t)*2}
 if(st==="fire"){rec=[7,5,3,1.5,.5,0][f%6]*(/pk|rpk|m249|negev/.test(w)?1:1.2);dx=(f%2?1:-1)*rec*.3;sq=f%6?0:-.05;lean=-.012*rec;hy=f%2*1.2;mood="aim";ga=A-rec*.018}
 if(st==="hit"){type=v%6;const d=1-t,s=.7+R()*.6,sh=Math.sin(t*(14+R()*10))*d;mood=["shut","x","wide","shut","angry","wide"][(type+(v/6|0))%6];ga=.2+d*(R()-.3);
  if(type===0){dx=-7*d*s;lean=-.25*d*s;sq=sh*.14}
  if(type===1){dx=-4*d;lean=-.2*d;hx=-30*t*s;hy=-70*t*s*(1-t*.9);hr=-6*t*s}
  if(type===2){dx=-20*Math.sin(t*2.6)*s;hop=Math.sin(t*3.14)*13*s;lean=-.7*Math.sin(t*3.14)*s;ga+=d}
  if(type===3){lean=-T*t*(t<.99);hop=Math.sin(t*3.14)*20;dx=-9*Math.sin(t*3.14)}
  if(type===4){sq=-.34*Math.sin(t*3.14);dx=sh*4;hy=-9*Math.sin(t*9)*d;ga=.55*d}
  if(type===5){dx=sh*9;lean=sh*.35;sq=-sh*.12;ga+=sh}}
 if(sink){c.beginPath();c.rect(-60,-112,150,119);c.clip()}c.translate(dx,sink-hop);c.translate(0,-25);c.rotate(lean);c.scale(1-sq,1+sq);
 const put=(img)=>c.drawImage(img,-45,-45,90,90);
 const layerOf=q=>part(q+k,x=>body(x,k,q));put(layerOf("back"));
 c.save();c.translate(0,25);c.scale(1-br*.7,1+br);c.translate(0,-25);put(layerOf("ball"));eye(c,mood);c.restore();put(layerOf("rig"));
 c.save();c.translate(hx,hy-22);c.rotate(hr);c.translate(0,22);put(part("h"+k,x=>helmet(x,k)));c.restore();
 c.save();c.translate(4,9);c.rotate(ga);c.translate(-rec,0);
 let mz=[0,18];put(part("g"+w,x=>{mz=gun(x,w);parts.set("m"+w,mz)}));mz=parts.get("m"+w)||mz;
 const launcher=LAUNCH.test(w);let hand=[mz[1],6];
 if(st==="reload"){const u=t<.5?t*2:(1-t)*2;hand=[mz[1]-(mz[1]-4)*u,6+13*u];
  if(t<.5){c.globalAlpha=1-t;B(c,7,8+t*t*90,6,12,"#33383d");c.globalAlpha=1}
  else if(launcher){B(c,hand[0],hand[1]-4,22,7,"#56633b");B(c,hand[0]+20,hand[1]-5,7,9,"#3c4529")}else B(c,hand[0]-3,hand[1]-10,6,12,norm(w)==="ak"?"#8a4a2a":"#33383d")}
 if(pr&&!launcher&&norm(w)!=="remote")bipod(c,mz[1]+6);
 for(const [x,y] of[[1,6],hand]){O(c,x,y,4.3,"#3d422f",1.5);B(c,x-2.5,y-2.5,5,2,"#77806a",0)}
 if(st==="fire"&&mz[0]&&!GUIDED.test(w)){if(f%6<2){const s=(f%6?.65:1)*(.85+R()*.3),pts=[];for(let i=0;i<14;i++){const a=i/14*T,r=(i%2?3.5:i?8+R()*6:20)*s;pts.push([mz[0]+5+Math.cos(a)*r,-1+Math.sin(a)*r*.55])}P(c,pts,"#ff9d1e",0);O(c,mz[0]+5,-1,4*s,"#fff4bd",0)}
  for(let i=0;i<4;i++)O(c,mz[0]+4+f*3+i*3,-2-f*1.6-R()*5,1.5+f*.8,`rgba(210,205,190,${.35-f*.055})`,0);
  if(!LAUNCH.test(w)){c.save();c.translate(5-f*4,-7-f*5+f*f*1.4);c.rotate(f*1.7);B(c,0,0,4.5,1.8,"#e0b64a",.5);c.restore()}}
 c.restore();c.restore();
 if(st==="hit"){c.setTransform(Q,0,0,Q,60*Q,112*Q);const ix=8+R()*14,iy=-40+R()*22;
  if(f<3){const pts=[];for(let i=0;i<10;i++){const a=i/10*T+v,r=i%2?3:13-f*2+R()*6;pts.push([ix+Math.cos(a)*r,iy+Math.sin(a)*r])}P(c,pts,"#fff1a8",.8)}
  for(let i=0;i<9;i++){const vx=-30+R()*55,vy=-40+R()*35,x=ix+vx*t,y=iy+vy*t+45*t*t;c.globalAlpha=1-t*.8;B(c,x,y,1.5+R()*3,1.5+R()*2,i<5?MM[i]:"#ffd46a",0)}
  for(let i=0;i<5;i++)O(c,dx-18+i*9+(i-2)*t*10,-3-R()*5,2+t*6,`rgba(150,128,92,${.55*(1-t)})`,0);c.globalAlpha=1}
 return keep(key,cv)}
function keep(key,cv){cache.set(key,cv);if(cache.size>360)cache.delete(cache.keys().next().value);return cv}
/* swell, burst, collapse. Frame 15 is the resting body */
function death(cv,c,k,w,f,v,key){const R=rng(v*31+5),t=Math.max(0,(f-4)/11),e=1-(1-t)*(1-t),RED=["#c4121c","#8e0b14","#e3282b"],img=q=>part(q+k,x=>body(x,k,q));
 const blob=(x,y,rx,ry,col)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);c.fillStyle=col;c.fill()};
 const star=(x,y,r,n,col,lw)=>{const q=[];for(let i=0;i<n*2;i++){const g=i/n*Math.PI,d=(i%2?.55:1)*r*(.75+R()*.5);q.push([x+Math.cos(g)*d,y+Math.sin(g)*d*.75])}P(c,q,col,lw)};
 if(f<4){const z=1+f*.13;c.save();c.translate((f%2?2.5:-2.5),-25*z);c.scale(z*(1+f*.02),z);for(const q of["ball","rig"])c.drawImage(img(q),-45,-45,90,90);eye(c,"wide");for(let i=0;i<f*2;i++){const g=R()*T;L(c,[Math.cos(g)*25,Math.sin(g)*25,Math.cos(g+.2)*15,Math.sin(g+.2)*15,Math.cos(g)*8,Math.sin(g)*8],RED[1],1.6)}c.restore();
  c.save();c.translate(0,-25-(z-1)*30);c.drawImage(part("h"+k,x=>helmet(x,k)),-45,-45,90,90);c.restore();
  c.save();c.translate(4,-16);c.drawImage(part("g"+w,x=>{parts.set("m"+w,gun(x,w))}),-45,-45,90,90);c.restore();return keep(key,cv)}
 /* pool */
 blob(0,-2,18+30*e,5+6*e,RED[1]);for(let i=0;i<11;i++)blob((R()*2-1)*52*e,-2+(R()*2-1)*8,3+R()*8*e,1.5+R()*3,RED[i%3]);
 /* deflated skin */
 const h=30*(1-e)+8,wd=24+12*e;c.save();const skin=()=>{c.beginPath();c.moveTo(-wd,0);c.quadraticCurveTo(-wd*.8,-h*1.5,-8,-h);c.lineTo(-2,-h*.5);c.lineTo(5,-h*1.15);c.quadraticCurveTo(wd*.9,-h*1.3,wd,0);c.quadraticCurveTo(0,6,-wd,0)};skin();c.fillStyle="#ffd21f";c.fill();c.save();c.clip();B(c,-40,-60,80,60-h*.45,"#1765c0",0);c.restore();skin();c.lineWidth=2.2;c.strokeStyle=INK;c.stroke();c.restore();
 c.save();c.translate(-6,-h*.55+8);c.scale(.75,.6);eye(c,"x");c.restore();
 for(let i=0;i<7;i++)blob((R()-.5)*wd*1.4,-R()*h*.8,2+R()*4,1+R()*2,RED[i%3]);
 /* flying drops and flag scraps */
 for(let i=0;i<34;i++){const g=-R()*Math.PI,d=30+R()*45,x=Math.cos(g)*d*e*1.3,land=-R()*7,y=Math.min(land,-25+Math.sin(g)*d*e+95*t*t),sz=1.5+R()*4;
  if(i%5)blob(x,y,sz,y>=land?sz*.4:sz,RED[i%3]);else{c.save();c.translate(x,y);c.rotate(y>=land?0:t*9+i);P(c,[[-4,-2],[5,-3],[1,4]],i%2?"#1765c0":"#ffd21f",1);c.restore()}}
 if(f<8){const s=(f-3)/4;star(0,-28,30+26*s,11,RED[2],2);if(f<6){star(0,-28,22+8*s,9,"#fff3b0",0);c.beginPath();c.arc(0,-28,30+40*s,0,T);c.lineWidth=5-s*3;c.strokeStyle="#ffffffaa";c.stroke()}}
 const air=Math.sin(Math.PI*Math.min(1,t*1.15)),side=v%2?1:-1;
 c.save();c.translate(side*30*e,-47+44*e-air*(34+R()*10));c.rotate(side*(T+2.9)*e);c.translate(0,24);c.drawImage(part("h"+k,x=>helmet(x,k)),-45,-45,90,90);c.restore();
 c.save();c.translate(4-side*22*e,-16+13*e-air*16);c.rotate(.12*e-side*air);c.drawImage(part("g"+w,x=>{parts.set("m"+w,gun(x,w))}),-45,-45,90,90);c.restore();
 return keep(key,cv)}
function pick(pose,flash,m,w){const t=performance.now()/1000;let s=m&&seen.get(m);
 if(m){if(!s)seen.set(m,s={hp:m.hp,t:-9,o:Math.random()*9,v:0,n:0,f:false,r:-9});if(m.hp<s.hp){s.t=t;s.v=Math.random()*36|0}s.hp=m.hp;
  if(flash&&!s.f)s.n++;s.f=flash;
  if(t-s.t<.72)return["hit",Math.min(11,(t-s.t)/.06|0),0,s.v];
  const cap=LAUNCH.test(w)?1:/pk|m2|m249|rpk/.test(w)?20:8;
  if(!flash&&s.n>=cap&&norm(w)!=="remote"){s.n=0;s.r=t}
  if(!flash&&t-s.r<1.4)return["reload",Math.min(11,(t-s.r)/1.4*12|0),0,0]}
 const st=flash?"fire":pose[0]==="w"?"walk":pose==="r"?"run":pose==="k"?"crouch":"idle",o=s?s.o:0;
 const aim=st==="fire"?Math.max(-9,Math.min(9,Math.round((m?.aim||0)*24/Math.PI))):0;
 return[st,st==="fire"?Math.floor((t+o)*30)%6:Math.floor((t+o)*(st==="run"?24:st==="walk"?16:6))%12,aim,0]}
/* used by armory, title screen and any other UI through render-primitives */
function sprite(w,pose,flash,role){const st=flash?"fire":pose[0]==="w"?"walk":pose==="r"?"run":pose==="k"?"crouch":"idle";return frame(role||"rifle",w,st,st==="walk"?(parseInt(pose.slice(1))||0)*3%12:0)}
function low(key,src){let c=cache.get(key);if(c)return c;c=mk(150*Q,70*Q);c.getContext("2d").drawImage(src,10*Q,-54*Q);return keep(key,c)}
function prone(mode,flash,w,role="rifle"){const g=w||"ak",st=mode==="dead"?"death":mode==="crawl2"?"p:crawl":flash?"p:fire":"p:idle",f=mode==="dead"?15:mode==="crawl2"?3:0;return low("low"+[role,g,st,f],frame(role,g,st,f))}
window.PB={kit:{part,body,helmet,gun,eye,KIT},frame,pick,sprite,prone,m:null};
if(typeof window.drawProne==="function"){const old=window.drawProne;
 window.drawProne=function(fac,mode,weapon,flash,x,y,dir,alpha=1){const m=PB.m;PB.m=null;if(fac!=="ua")return old.apply(this,arguments);
  const k=U/21,t=performance.now()/1000,role=m?.squadKind||"rifle",w=weapon||m?.s||"ak";let a;
  if(mode==="dead"){let b=m&&seen.get(m);if(m&&!b)seen.set(m,b={d:t,style:Math.random()*2|0,seed:Math.random()*2|0});const z=PB.corpseSize;
   blit(PB.corpse(role,w,b?(t-b.d)*20|0:z.LAST,b?b.style:0,b?b.seed:0),x,y,z.W*k,z.H*k,z.AX*k,z.AY*k,dir,alpha,1,true);return}
  if(mode==="fire"){const [st,f,aim,v]=pick("s",flash,m,w);a=["p:"+st,f,Math.max(-2,Math.min(3,aim)),v]}
  else a=mode==="crawl2"?["p:crawl",Math.floor(t*10)%12]:["p:idle",Math.floor(t*4)%12];
  blit(frame(role,w,...a),x,y,150*k,124*k,60*k,112*k,dir,alpha,1,true)}}
if(typeof window.drawSoldier==="function"){const old=window.drawSoldier;
 window.drawSoldier=function(fac,weapon,pose,flash,x,y,dir,alpha,kit,role,crop=1){const m=PB.m;PB.m=null;if(fac!=="ua")return old.apply(this,arguments);
  const k=U/21,a=pick(String(pose||"s"),flash,m,weapon);blit(frame(role||"rifle",weapon,...a),x,y,150*k,124*k,60*k,112*k,dir,alpha,crop,true)}}
})();

/* in-game deaths: A = balloon pop, B = shell shatter, baked to frames on demand */
(()=>{"use strict";
const K=window.PB.kit,T=Math.PI*2,INK="#14110d",RED=["#d5121d","#a50c15","#6e060c","#ee3a2e"];
const rng=s=>()=>(s=s*16807%2147483647)/2147483647,cl=x=>Math.max(0,Math.min(1,x));
const ROLES=[["rifle","ak74m","步槍手"],["assault","m4a1","突擊兵"],["mg","pkm","機槍手"],["atgm","stugna","反坦克"],["sniper","uar10","狙擊手"],["sf","m4a1","特種兵"],["drone","fpv","無人機手"],["medic","ak74m","醫療兵"]];
let c;
const img=(k,q,fn)=>c.drawImage(K.part(q+k,fn),-45,-45,90,90);
const ball=k=>{for(const q of["back","ball","rig"])img(k,q,x=>K.body(x,k,q))};
const hat=k=>img(k,"h",x=>K.helmet(x,k));
const gun=w=>img(w,"g",x=>K.gun(x,w));
const at=(x,y,r,f)=>{c.save();c.translate(x,y);c.rotate(r);f();c.restore()};
const oval=(x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),r,0,T);c.fillStyle=f;c.fill()};
const poly=(p,f,lw=1.4)=>{c.beginPath();p.forEach((q,i)=>c[i?"lineTo":"moveTo"](...q));c.closePath();c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke()}};
const line=(p,f,w)=>{c.beginPath();p.forEach((q,i)=>c[i?"lineTo":"moveTo"](...q));c.strokeStyle=f;c.lineWidth=w;c.lineCap="round";c.stroke()};
/* ballistic flight: returns position, landed flag and time of flight */
function fly(t,x,y,vx,vy,land,g=420){const tl=(-vy+Math.sqrt(vy*vy-2*g*(y-land)))/g,u=Math.min(t,tl);return{x:x+vx*u,y:t>=tl?land:y+vy*u+g*u*u/2,down:t>=tl,u,vx,vy:vy+g*u,after:Math.max(0,t-tl)}}
function spray(t,R,n,dir,spread,sp,sz){for(let i=0;i<n;i++){const a=dir+(R()-.5)*spread,v=sp*(.25+R()),s=sz*(.35+R()*R()*1.8),col=RED[i%4],p=fly(t,(R()-.5)*16,-30+(R()-.5)*16,Math.cos(a)*v,Math.sin(a)*v,-8+R()*18);
 if(p.down)oval(p.x,p.y,s*(1.4+Math.min(1,p.after*6)),s*.55,col);else{line([[p.x-p.vx*.035,p.y-p.vy*.035],[p.x,p.y]],col,s);oval(p.x,p.y,s*.75,s*.75,col)}}}
function pool(t,R,r){const e=1-Math.exp(-t*1.6);oval(0,0,r*e,r*.22*e,RED[2]);for(let i=0;i<9;i++){const a=R()*T,d=r*e*(.7+R()*.5);oval(Math.cos(a)*d,Math.sin(a)*d*.22,8*e+R()*8*e,3*e+R()*2,RED[2])}oval(-r*.2,-1,r*.55*e,r*.1*e,RED[1]);oval(r*.25,-3,r*.18*e,1.6*e,"#ff8a7a66")}
/* each role leaves its own remains */
function remains(k,t,R){const toss=(f,sp=80)=>{const a=-Math.PI*(.1+R()*.8),p=fly(t,0,-28,Math.cos(a)*sp*(.6+R()),Math.sin(a)*sp*2,-4+R()*12);at(p.x,p.y,p.down?(R()-.5):p.u*11,f)};
 const mag=()=>poly([[-3,-7],[3,-7],[6,7],[0,8]],"#8a4a2a"),box=(w,h,f)=>poly([[-w,-h],[w,-h],[w,h],[-w,h]],f);
 if(k==="kaska"){for(let i=0;i<9;i++)toss(()=>box(3.5,1.3,"#d4a63a"));toss(()=>box(8,6,"#56633b"))}
 else if(k==="ach"){toss(()=>{box(20,4,"#56633b");box(3,5,"#2f3822")})}
 else if(k==="med"){toss(()=>{box(8,7,"#eee8da");box(1.6,5,"#b3261e");box(5,1.6,"#b3261e")});for(let i=0;i<3;i++)toss(()=>{line([[-9,0],[-2,-4],[4,2],[11,-1]],"#efeada",3)})}
 else if(k==="cap"){for(let i=0;i<4;i++)toss(()=>{line([[-8,0],[8,0]],"#222",2.5);oval(8,0,5,1.5,"#999")});toss(()=>box(9,6,"#2d3135"))}
 else if(k==="boonie"){toss(()=>{box(9,3,"#1c1f22");oval(9,0,2,4,"#8fe3ff")});toss(mag)}
 else if(k==="tan"){toss(()=>{box(9,4,"#22251f");oval(10,0,3,3,"#4fdc9a")});toss(mag)}
 else{toss(mag);toss(mag);toss(()=>{oval(0,0,5,6,"#596344");box(2,8,"#333")},60)}}
function gear(k,w,t,R,roll){const h=fly(t,0,-47,-45-R()*35,-190-R()*60,-6),b=h.down?Math.abs(Math.sin(h.after*11))*9*Math.exp(-h.after*4):0;
 const hx=h.x-(h.down?roll*(1-Math.exp(-h.after*3))*26:0);at(hx,h.y-b,h.down?-3.6-roll*(1-Math.exp(-h.after*3))*2+Math.sin(h.after*9)*.5*Math.exp(-h.after*2):-t*8,()=>{c.translate(0,24);hat(k)});
 const g=fly(t,4,-16,40+R()*30,-120,-5);at(g.x,g.y,g.down?.12:t*7,()=>gun(w))}
function scrap(t,R,n){for(let i=0;i<n;i++){const a=R()*T,v=60+R()*130,p=fly(t,Math.cos(a)*14,-28+Math.sin(a)*14,Math.cos(a)*v,Math.sin(a)*v-90,-6+R()*14),s=3+R()*5;at(p.x,p.y,p.down?R()*3:p.u*14,()=>poly([[-s,-s*.5],[s,-s*.3],[s*.2,s*.7],[-s*.4,s*.3]],["#1765c0","#ffd21f","#5f6b45","#b9ae8c"][i%4],1))}}
const skin=(e,w,h)=>{const p=[[-w,0],[-w*.8,-h*.8],[-w*.4,-h*.35],[-8,-h],[-1,-h*.4],[8,-h*1.1],[w*.5,-h*.45],[w*.85,-h*.7],[w,0],[w*.4,5],[-w*.5,4]];poly(p,"#ffd21f",2);c.save();c.clip();c.fillStyle="#1765c0";c.fillRect(-w,-h*2,w*2,h*1.45);oval(-6,-h*.3,w*.4,h*.2,RED[1]);oval(12,-h*.5,w*.2,h*.25,RED[0]);c.restore()};
/* timeline: 0 hit, .12 swell, .34 cracks, .72 freeze, .8 burst */
const BURST=.8;
function charge(t,k,w,style){const s=cl((t-.12)/.6),hit=cl(1-t/.16),z=1+s*s*(style===1?.22:.48),sh=t<.72?s*s*4.5:0,dx=-13*hit+Math.sin(t*95)*sh;
 at(4+dx-hit*8,-16,hit*.7,()=>gun(w));
 c.save();c.translate(dx,-25*z+Math.cos(t*83)*sh*.6);c.rotate(-.35*hit);c.scale(z*(1+.18*hit),z*(1-.2*hit));ball(k);
 if(t<.72)K.eye(c,t<.16?"shut":"wide");else K.eye(c,"x");
 const cr=cl((t-.34)/.4),R=rng(9);for(let i=0;i<7;i++){const a=i*.9+R()*.4,p=[[Math.cos(a)*25,Math.sin(a)*25]];for(let j=1;j<=4;j++){const d=25-j*5.5*cr,q=a+(R()-.5)*.9;p.push([Math.cos(q)*d,Math.sin(q)*d])}if(cr){line(p,INK,1+3*cr);line(p,t>.66?"#fff1a0":RED[3],.4+1.8*cr)}}
 if(s>.3)for(let i=0;i<5;i++){const u=(t*3+i*.21)%1,a=i*1.7;oval(Math.cos(a)*(25+u*20),Math.sin(a)*(25+u*20),2.4*(1-u),2.4*(1-u),RED[0])}
 c.restore();
 at(dx*.4,-25-(z-1)*46-hit*6,-.25*hit,()=>hat(k));
 if(hit){line([[95,-34],[22,-28]],"#fff3b0",3*hit);const p=[];for(let i=0;i<14;i++){const a=i/14*T,r=(i%2?6:24)*hit+3;p.push([20+Math.cos(a)*r,-28+Math.sin(a)*r])}poly(p,"#fff",1)}}
function flash(u,big){if(u>.3)return;const k=u/.3,p=[],R=rng(4);for(let i=0;i<26;i++){const a=i/26*T,r=(i%2?20:big)*(.45+k*.8)*(.8+R()*.4);p.push([Math.cos(a)*r,-30+Math.sin(a)*r*.8])}c.globalAlpha=1-k;poly(p,RED[0],2);c.globalAlpha=cl(1-k*2.4);oval(0,-30,30+k*30,26+k*26,"#fffbe0");c.globalAlpha=1-k;c.beginPath();c.arc(0,-30,30+k*110,0,T);c.lineWidth=7*(1-k)+1;c.strokeStyle="#fff";c.stroke();c.globalAlpha=1}
const STYLES=[
/* A: juicy balloon pop */(t,u,k,w,R)=>{pool(u,R,66);spray(u,R,110,-Math.PI/2,T,170,3.4);const h=10+34*Math.exp(-u*5);skin(u,30+16*cl(u*4),h);at(-8,-h*.45,-.3,()=>{c.scale(.8,.55);K.eye(c,"x")});remains(k,u,R);gear(k,w,u,R,1);scrap(u,R,16);flash(u,85)},
/* B: the ball shatters into shell pieces */(t,u,k,w,R)=>{pool(u,R,50);spray(u,R,75,-Math.PI/2,T,220,2.6);for(let i=0;i<11;i++){const a=i/11*T,b=(i+1.15)/11*T,m=(a+b)/2,v=90+R()*120,p=fly(u,Math.cos(m)*14,-32+Math.sin(m)*14,Math.cos(m)*v,Math.sin(m)*v-110,-9+R()*16),cx=Math.cos(m)*17,cy=Math.sin(m)*17;
 at(p.x,p.y,p.down?(R()-.5)*3:p.u*(R()*16-8),()=>{c.translate(-cx,-cy);const q=[[Math.cos(m)*5,Math.sin(m)*5],[Math.cos(a)*27,Math.sin(a)*27],[Math.cos(m)*(21+R()*7),Math.sin(m)*(21+R()*7)],[Math.cos(b)*27,Math.sin(b)*27]];poly(q,RED[2],3.5);c.save();c.clip();ball(k);c.restore();line([q[1],q[0],q[3]],RED[0],2.6)})}
 const e=fly(u,6,-34,70,-200,-4);at(e.x,e.y,e.down?.4:u*12,()=>{c.translate(-6,6);K.eye(c,"x")});remains(k,u,R);gear(k,w,u,R,.4);flash(u,100)}];
const done=new Map(),S=1.5,W=260,H=170,AX=130,AY=145,LAST=52;
window.PB.corpse=(role,w,f,style,seed)=>{f=Math.max(0,Math.min(LAST,f));const key=[role,w,f,style,seed].join();let cv=done.get(key);
 if(!cv){cv=document.createElement("canvas");cv.width=W*S;cv.height=H*S;c=cv.getContext("2d");c.scale(S,S);c.translate(AX,AY);c.scale(.85,.85);
  const k=K.KIT[role]||"tor",R=rng(seed*977+style*131+role.length*7+11),t=f/20,u=t-BURST;oval(0,0,34,6,"#0004");if(u<0)charge(t,k,w,style);else STYLES[style](t,u,k,w,R);
  done.set(key,cv);if(done.size>260)done.delete(done.keys().next().value)}
 return cv};
window.PB.corpseSize={W,H,AX,AY,LAST};
})();
