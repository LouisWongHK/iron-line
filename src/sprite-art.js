/* IRON LINE v0.23.0 — asset-first chibi tactical sprite runtime.
 * Generated PNG sprite sheets are loaded as external art assets. Missing assets
 * intentionally fall back to the legacy renderer until each faction is complete.
 */
(()=>{
 "use strict";
 const ROOT="assets/sprites/v023/";
 const cache=new Map();
 const failed=new Set();
 const infantryRows={idle:0,walk:1,run:2,crouch:3,fire:4,reload:5,hit:6,down:7};
 const vehicleRows={idle:0,move:1,fire:2,damaged:3,wreck:4};
 const aliases={assault:"assault",rifle:"rifle",recon:"recon",sf:"specialist",mg:"machine-gunner",eng:"engineer",at:"anti-tank",atgm:"anti-tank",sniper:"sniper",drone:"drone",hkvol:"volunteer",medic:"medic",ifv:"crew",tank:"crew"};
 const roleOf=(role,weapon)=>aliases[role]||(/javelin|spike|kornet|at4|rpg|hj/i.test(weapon||"")?"anti-tank":/pkm|lmg|rpk|m2/i.test(weapon||"")?"machine-gunner":"rifle");
 function load(path){
  if(failed.has(path))return null;
  let img=cache.get(path);
  if(img)return img.complete&&img.naturalWidth?img:null;
  img=new Image();img.decoding="async";img.src=ROOT+path;img.onerror=()=>{failed.add(path);cache.delete(path)};cache.set(path,img);
  return null;
 }
 function drawSheet(path,cols,rows,row,frame,ctx,dx,dy,dw,dh,alpha=1,flip=1){
  const img=load(path);if(!img)return false;
  const fw=img.naturalWidth/cols,fh=img.naturalHeight/rows;
  if(!fw||!fh)return false;
  const sx=(frame%cols)*fw,sy=Math.min(rows-1,row)*fh;
  ctx.save();ctx.globalAlpha*=alpha;ctx.imageSmoothingEnabled=false;
  if(flip<0){ctx.translate(dx+dw,dy);ctx.scale(-1,1);ctx.drawImage(img,sx,sy,fw,fh,0,0,dw,dh)}
  else ctx.drawImage(img,sx,sy,fw,fh,dx,dy,dw,dh);
  ctx.restore();return true;
 }
 function drawInfantry(o){
  const role=roleOf(o.role,o.weapon),pose=String(o.pose||"s");
  let state=pose[0]==="w"?"walk":pose==="r"?"run":pose==="k"?"crouch":o.flash?"fire":"idle";
  if(o.hit)state="hit";
  const row=infantryRows[state]??0,frames=state==="walk"||state==="run"?8:state==="reload"?8:6;
  const frame=Math.floor((o.time||0)*(state==="walk"?9:state==="run"?12:state==="idle"?2:8))%frames;
  const key=o.faction+"/"+role+".png";
  const k=o.scale;
  return drawSheet("infantry/"+key,8,8,row,frame,o.ctx,-60*k,-112*k,150*k,124*k,o.alpha??1,o.dir||1);
 }
 function drawVehicle(o){
  const state=o.wreck?"wreck":o.damage>0?"damaged":o.flash?"fire":o.moving?"move":"idle";
  const row=vehicleRows[state]??0,frame=Math.floor((o.time||0)*(state==="move"?8:state==="idle"?2:7))%6;
  const path="vehicles/"+String(o.type).toLowerCase()+".png";
  const m=o.scale;
  return drawSheet(path,6,5,row,frame,o.ctx,-7*m,-4.8*m,16*m,5*m,1,o.dir||1);
 }
 function drawHelicopter(o){
  const row=o.crashed?4:o.moving?1:0,frame=Math.floor((o.time||0)*8)%6,s=o.scale;
  return drawSheet("aircraft/"+o.type+".png",6,5,row,frame,o.ctx,-90*s,-53*s,180*s,100*s,1,o.dir||1);
 }
 window.IRON_LINE_SPRITES={version:"0.23.0",drawInfantry,drawVehicle,drawHelicopter,
  status(){return {loaded:cache.size-failed.size,failed:[...failed],root:ROOT}},
  clearFailures(){failed.clear()}
 };
})();
