/* IRON LINE v0.18.2 — pointer, camera and keyboard input. */
(()=>{
"use strict";
function install(opts){
 const {canvas,minimap,getGame,getCamera,getScale,getZoom,setZoom,clampCam,clampY,mapLength,onTap,setDeployPointer,cancelDeployment}=opts;
 let drag=null,pinch=null;const points=new Map();
 const spread=()=>{const[a,b]=[...points.values()];return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0};
 canvas.onpointerdown=e=>{if(e.button>0)return;points.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);if(points.size===2){pinch={distance:spread()||1,zoom:getZoom()};drag=null}else if(points.size===1){const cam=getCamera();drag={x:e.clientX,y:e.clientY,c:cam.x,cy:cam.y,moved:false}}};
 canvas.onpointermove=e=>{if(!points.has(e.pointerId))return;points.set(e.pointerId,{x:e.clientX,y:e.clientY});const game=getGame();if(game?.armed?.[game.me])setDeployPointer(e.clientX,e.clientY);if(!game)return;if(pinch&&points.size===2){const z=pinch.zoom*spread()/pinch.distance;if(Math.abs(z-getZoom())>.08)setZoom(z);return}if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>8)drag.moved=true;if(drag.moved){const cam=getCamera(),scale=getScale();cam.x=clampCam(drag.c-dx/scale);cam.y=drag.cy-dy/scale;clampY()}};
 canvas.onpointerup=e=>{points.delete(e.pointerId);if(points.size<2)pinch=null;const game=getGame();if(!drag||!game||game.over){drag=null;return}if(!drag.moved)onTap(e.clientX,e.clientY);drag=null};
 canvas.onpointercancel=e=>{points.delete(e.pointerId);pinch=null;drag=null};
 canvas.addEventListener("wheel",e=>{if(!getGame())return;e.preventDefault();setZoom(getZoom()*(e.deltaY<0?1.12:1/1.12))},{passive:false});
 minimap.onpointerdown=e=>{const r=minimap.getBoundingClientRect();getCamera().x=clampCam((e.clientX-r.left)/r.width*mapLength())};
 window.addEventListener("keydown",e=>{const game=getGame();if(!game||document.querySelector("dialog[open]")||/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target?.tagName||""))return;if(e.key==="Escape"&&game.armed?.[game.me]){cancelDeployment();e.preventDefault();return}const cam=getCamera();if(e.key==="ArrowLeft")cam.x=clampCam(cam.x-4);if(e.key==="ArrowRight")cam.x=clampCam(cam.x+4);if(e.key==="+"||e.key==="=")setZoom(getZoom()*1.15);if(e.key==="-")setZoom(getZoom()/1.15)});
 canvas.addEventListener("contextmenu",e=>{const game=getGame();if(game?.armed?.[game.me]){e.preventDefault();cancelDeployment()}});
}
window.IRON_LINE_INPUT={install};
})();
