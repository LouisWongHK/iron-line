/* Shared campaign rules used by briefing, deployment, scoring and tests. */
(function(root){
 "use strict";
 const wave={mode:"waves",runtimeId:0,stars:[["Hold the airfield","守住機場"],["At most 12 personnel killed","陣亡不超過 12 人"],["Down at least one helicopter","擊落至少一架直升機"]]};
 const control={mode:"control",runtimeId:1,stars:[["Secure all three positions","控制全部三個據點"],["Complete within 6 minutes","六分鐘內完成"],["At most 6 personnel killed","陣亡不超過 6 人"]]};
 const clear={mode:"clear",runtimeId:2,stars:[["Complete the engagement","完成交戰"],["At most 6 personnel killed","陣亡不超過 6 人"],["Complete within 8 minutes","八分鐘內完成"]]};
 function forStage(id,stage){
  const index=Math.max(0,Math.floor(Number(stage)||0));
  return id==="kyiv-2022"&&index===0?wave:(id==="kyiv-2022"&&index===1)||(id==="taiwan-defence"&&index<2)?control:clear;
 }
 function score(rule,{win,kia=0,time=0,landingsPrevented=0}){
  if(!win)return [false,false,false];
  if(rule.mode==="waves")return [true,kia<=12,landingsPrevented>=1];
  if(rule.mode==="control")return [true,time<=360,kia<=6];
  return [true,kia<=6,time<=480];
 }
 const api=Object.freeze({forStage,score});
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 else root.IRON_LINE_CAMPAIGN_RULES=api;
})(globalThis);
