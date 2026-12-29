/* IRON LINE v0.18.3 — battlefield world and camera. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- world ---------- */
const LEN=260,LANES=[9,21,33],DEPTH=40,X0=-32,X1=LEN+32,PPM=2.05,FRONT=72;
let G=null,cam={x:30,shake:0},W=0,H=0,DPR=1,S=10,U=10,TOP=0,SKY=0,bg=null,bgx=null,grain=null;
const cv=$("c");let cx=cv.getContext("2d");const sx=x=>(x-cam.x)*S+W/2,sy=y=>TOP+(y-cam.y)*S;
let zoom=1,BGS=1;cam.y=0;
let dockSeen=0;const dockElement=document.querySelector(".dock");
if(typeof ResizeObserver!=="undefined"&&dockElement){new ResizeObserver(entries=>{const h=entries[0]?.contentRect?.height||dockElement.offsetHeight;if(h&&h!==dockSeen){dockSeen=h;document.documentElement.style.setProperty("--dockH",h+"px");if(G)layout()}}).observe(dockElement)}
function layout(){DPR=window.IRON_LINE_PERF?.getDpr?.()||Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;
 const short=H<520,topEl=document.querySelector("#hud .top"),barEl=$("cbar"),
 hud=G&&topEl?.offsetHeight?topEl.getBoundingClientRect().bottom+4:(short?54:76),
 dockEl=document.querySelector(".dock"),dock=dockEl?.offsetHeight||(short?84:168),
 command=G&&barEl?.offsetHeight?barEl.offsetHeight+8:0;document.documentElement.style.setProperty("--dockH",dock+"px");SKY=G&&G.camp?(short?18:35):(short?12:24);TOP=hud+SKY;
 const fit=Math.max(1,H-TOP-dock-command)/DEPTH;S=Math.min(fit,W/(W>H?84:46))*zoom;const extra=H-TOP-dock-command-DEPTH*S;if(extra>0){const d=Math.min(90,extra*.5);SKY+=d;TOP+=d}U=S*.82;cam.dock=dock+command;document.documentElement.style.setProperty("--hudTop",hud+"px");clampY();if(G){paint();cam.x=clampCam(cam.x)}}
const viewH=()=>(H-TOP-cam.dock)/S;
function clampY(){cam.y=clamp(cam.y,0,Math.max(0,DEPTH-viewH()))}
function setZoom(z){const old=zoom;zoom=clamp(z,.6,2.2);if(zoom===old)return;layout()}
if(typeof ResizeObserver!=="undefined"){
 let lastHudSize="";
 const observer=new ResizeObserver(()=>{
  const top=document.querySelector("#hud .top"),bar=$("cbar"),size=(top?.offsetHeight||0)+":"+(bar?.offsetHeight||0);
  if(size!==lastHudSize){lastHudSize=size;if(G)layout()}
 });
 const top=document.querySelector("#hud .top"),bar=$("cbar");if(top)observer.observe(top);if(bar)observer.observe(bar);
}
addEventListener("resize",layout);
const spanW=()=>W/S;
const clampCam=x=>spanW()>=LEN+40?LEN/2:clamp(x,spanW()/2-20,LEN+20-spanW()/2);
function buildMap(t){const r=rnd(t==="donbas"?71:33);G.covers=[];G.props=[];G.wire=[];G.mapId=pick.map;G.map=pick.map;G.mapTheme=mapThemeFor(pick.map);if(G.camp)return campMap();
 const cover=(type,x,lane)=>G.covers.push({type,x,lane,id:G.covers.length});
 const preset=MAP_PRESETS[pick.map]||MAP_PRESETS.hostomel;
 for(const [type,x,lanes] of preset.rows)for(const lane of lanes)cover(type,x,+lane);
 G.nextCover=G.covers.length;
 for(const x of preset.wires)for(let l=0;l<3;l++)if((l+x)%3!==1)G.wire.push({x,lane:l,width:7.5,hp:78,maxHp:78,damageStage:0});
 // Keep the selected theatre's visual atmosphere while using a hand-authored campaign-derived layout.
 if(!preset){const types=t==="donbas"?["bags","wall","crater","logs","ruin"]:["bags","teeth","crater","logs","ruin"];[0,1,2].forEach(l=>{for(const bx of[20,46,96,114,130,146,164,214,240])cover(types[r()*5|0],bx+(r()-.5)*7,l)})}
}
/* paint the whole battlefield once, then stamp scars onto it as the fight goes on */
function paint(){if(G.camp)return paintCamp();const out=window.IRON_LINE_BATTLEFIELD_RENDERER.paintBattlefieldScene({G,X0,X1,S,SKY,DEPTH,viewH,cam,DPR,mk,rnd,crater,trench,stain,LANES,R,LEN,TAU});bg=out.bg;bgx=out.bgx;BGS=out.BGS;grain=out.grain;}
window.addEventListener("iron-line-terrain-ready",()=>{if(G){if(G.camp)window.IRON_LINE_CAMP_RENDERER?.invalidate?.();paint();if(typeof render==="function")render()}});
/* ---------- game ---------- */
let decks=[null,null],toastT;
function toast(t,ms=1800,kind=""){const e=$("toast");e.classList.toggle("assault",kind==="assault");e.textContent=t;e.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>{e.style.opacity=0;e.classList.remove("assault")},ms)}

