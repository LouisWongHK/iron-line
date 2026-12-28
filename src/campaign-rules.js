/* Shared campaign objectives. The same rules drive the briefing, HUD and results. */
(function(root){
 "use strict";
 const schedules={
  "kyiv-2022":["legacy","legacy","legacy","secure"],
  "taiwan-defence":["legacy","legacy","legacy","hold","secure"],
  "donbas-2022":["hold","secure","clear"],
  "liberation-2022":["secure","clear","hold"],
  "attrition-2023":["hold","secure","clear"],
  "eastern-front-2024-25":["secure","hold","clear"],
  "israel-palestine-2023":["secure","hold","clear","hold","secure"],
  "iran-usa-2026":["hold","secure","clear","hold","secure"]
 };
 function resolve(id,index){
  const mode=schedules[id]?.[index]||"clear";
  if(mode==="legacy")return null;
  const targets=mode==="secure"?[{x:94,lane:0},{x:143,lane:1},{x:190,lane:2}]:
   mode==="hold"?[{x:77,lane:0},{x:88,lane:2}]:[];
  const labels=mode==="secure"?[
   ["Secure all three marked positions within eight minutes","八分鐘內控制三個標記據點"],
   ["No more than 6 personnel lost","陣亡不超過 6 人"],
   ["Complete within six minutes","六分鐘內完成"]
  ]:mode==="hold"?[
   ["Keep both marked sites under control for 150 seconds","守住兩個標記地點 150 秒"],
   ["No more than 6 personnel lost","陣亡不超過 6 人"],
   ["Retain at least one active unit at the end","結束時至少保留一支現役小隊"]
  ]:[
   ["Clear the remaining opposing units","清除剩餘敵方部隊"],
   ["No more than 6 personnel lost","陣亡不超過 6 人"],
   ["Complete within six minutes","六分鐘內完成"]
  ];
  return {mode,targets,labels,limit:480,holdTime:150};
 }
 function create(rule){return {elapsed:0,flags:rule.targets.map(t=>({...t,p:0}))}}
 function update(rule,state,dt,units){
  state.elapsed+=dt;
  const alive=u=>u.m?.some(m=>m.hp>0);
  const live=units.filter(alive);
  if(rule.mode==="clear")return live.some(u=>u.p===1)?null:"win";
  for(const flag of state.flags){
   const near=u=>u.lane===flag.lane&&Math.abs(u.x-flag.x)<=11;
   const friendly=live.some(u=>u.p===0&&near(u)),enemy=live.some(u=>u.p===1&&near(u));
   if(rule.mode==="secure"){
    if(flag.p<1)flag.p=Math.max(0,Math.min(1,flag.p+(friendly&&!enemy?dt/4:enemy?-dt/8:0)));
   }else{
    // In hold missions p measures hostile control of a site.
    flag.p=Math.max(0,Math.min(1,flag.p+(enemy&&!friendly?dt/8:friendly?-dt/4:0)));
   }
  }
  if(rule.mode==="secure"){
   if(state.flags.every(f=>f.p>=1))return "win";
   if(state.elapsed>=rule.limit)return "loss";
  }else{
   if(state.flags.some(f=>f.p>=1))return "loss";
   if(state.elapsed>=rule.holdTime)return "win";
  }
  return null;
 }
 function score(rule,{won,kia,elapsed,activeSquads}){
  if(!won)return [false,false,false];
  return [true,kia<=6,rule.mode==="hold"?activeSquads>0:elapsed<=360];
 }
 root.IRON_LINE_CAMPAIGN_RULES={resolve,create,update,score};
 if(typeof module!=="undefined"&&module.exports)module.exports=root.IRON_LINE_CAMPAIGN_RULES;
})(typeof window!=="undefined"?window:globalThis);
