/* IRON LINE v0.18.3 — runtime bootstrap and cross-module event wiring. */
"use strict";
let deployPointer={x:W/2,y:H/2};
function tap(px,py){deployPointer={x:px,y:py};const wx=(px-W/2)/S+cam.x,wy=(py-TOP)/S+cam.y;$("upg").style.display="none";
 let p=G.me;if(G.mode==="pvp")p=G.armed[0]&&G.armed[1]?(wx<LEN/2?0:1):G.armed[1]?1:0;
 const k=G.armed[p];
 if(k){if(G.pause&&!G.deploy)return;
  if(G.custom&&G.deploy&&(k==="facility"||k==="depot")){toast(uiText("BUILDINGS UNLOCK AFTER THE BATTLE STARTS","正式開戰後才能建造設施"),1200);return}
  if(k==="depot"){if(buildSupplyDepot(p,wx,wy))G.armed[p]=null;return}
  if(G.custom&&G.deploy&&k[0]!=="f"){const reason=deploymentFailureReason(k,wx,wy,p);if(reason){toast(reason,1500);return}const lane=LANES.reduce((b,y,i)=>Math.abs(y-wy)<Math.abs(LANES[b]-wy)?i:b,0),dropX=p===0?clamp(wx,8,72):clamp(wx,LEN-72,LEN-8);if(spawn(p,k,lane,false,dropX)){G.armed[p]=null;panel();cbar()}else toast(uiText("DEPLOYMENT REJECTED · CHECK THE ZONE, POINTS AND SUPPLIES","部署失敗 · 請檢查部署區、點數及補給"),1500);return}
  if(G.custom&&G.deploy&&k[0]==="f"){toast(uiText("FIRE SUPPORT UNLOCKS AFTER THE BATTLE STARTS","正式開戰後才能呼叫炮火支援"),1000);return}
  if(G.camp&&G.deploy&&k[0]!=="f"){const reason=deploymentFailureReason(k,wx,wy,p);if(reason){toast(reason,1500);return}if(deployAt(k,wx,wy)){if(k==="ifv")G.bmd=false;G.armed[p]=null}else toast(uiText("DEPLOYMENT REJECTED · CHECK THE LANE AND SUPPLIES","部署失敗 · 請檢查戰線及補給"),1500);return}
  if(G.camp&&G.deploy){toast(uiText("ARTILLERY IS AVAILABLE AFTER THE BATTLE STARTS","開戰後才能呼叫炮火支援"),800);return}
  if(k[0]==="f"){if(fireSupport(p,+k[4],clamp(wx,0,LEN),clamp(wy,2,DEPTH-1)))G.armed[p]=null;else toast("NOT READY",700)}
  else{const reason=deploymentFailureReason(k,wx,wy,p);if(reason){toast(reason,1500);return}const lane=LANES.reduce((b,y,i)=>Math.abs(y-wy)<Math.abs(LANES[b]-wy)?i:b,0);if(spawn(p,k,lane,false)){if(G.camp&&k==="ifv")G.bmd=false;G.armed[p]=null}else toast(uiText("DEPLOYMENT REJECTED · CHECK THE LANE AND SUPPLIES","部署失敗 · 請檢查戰線及補給"),1500)}
  return}
 let hit=null,bd=30;for(const u of G.U){if(u.p!==G.me&&G.mode!=="pvp")continue;if(G.mode==="duo"&&u.aiControlled)continue;for(const m of u.m){const d=m.veh?Math.hypot(Math.max(0,Math.abs(sx(m.x)-px)-VEH[m.veh].hull*.5*PPM*S),sy(m.y)-1.4*PPM*S-py):Math.hypot(sx(m.x)-px,sy(m.y)-U*2-py);if(d<bd){bd=d;hit=u}}}
 if(window.IRON_LINE_TRENCH?.tap?.(hit,wx,wy,p))return;G.sel=hit?hit.id:null;panel();if(hit&&hit.p===0&&G.camp)fieldGuideEvent("select")}
window.IRON_LINE_INPUT.install({canvas:cv,minimap:mini,getGame:()=>G,getCamera:()=>cam,getScale:()=>S,getZoom:()=>zoom,setZoom,clampCam,clampY,mapLength:()=>LEN,onTap:(x,y)=>tap(x,y),setDeployPointer:(x,y)=>{deployPointer={x,y}},cancelDeployment:()=>{G.armed[G.me]=null;hideUnitTip();toast(uiText("DEPLOYMENT CANCELLED","已取消部署"),850)}});
$("zIn").onclick=()=>setZoom(zoom*1.2);$("zOut").onclick=()=>setZoom(zoom/1.2);
$("start").onclick=()=>{$("cbar").style.display="none";start()};$("pause").onclick=()=>{if(G?.deploy)return;G.pause=!G.pause;$("pause").textContent=G.pause?"Resume":"Pause"};
$("snd").onclick=()=>{mute=!mute;window.IRON_LINE_AUDIO?.setMuted(mute);$("snd").textContent=mute?"Muted":"Sound"};
$("upBtn").onclick=()=>{$("upg").style.display==="flex"?$("upg").style.display="none":upgrades()};
$("allBtn").onclick=()=>{for(const u of G.U)if(u.p===G.me&&!(G.mode==="duo"&&u.aiControlled)){if(u.cover){u.skip.add(u.cover.id);u.cover=null}u.order="adv";cancelWork(u)}panel();voiceSay(G.me,"assault");};
$("quit").onclick=$("again").onclick=()=>{if(G?.camp&&!G.over&&!G.deploy&&!confirm(uiText("Leave this mission? Unfinished battle progress will be discarded.","離開此任務？尚未結算的戰鬥進度將會捨棄。")))return;const returnCampaign=!!G?.camp;if(G?.conquestBattle&&!confirm(uiText("Abandon this Conquest battle? The committed supply and squad will be lost.","放棄這場征服戰鬥？已投入的補給及小隊將會損失。")))return;G=null;hideUnitTip();$("cbar").style.display="none";$("cend").innerHTML="";window.IRON_LINE_AUDIO?.setMuted(false);$("hud").style.display="none";$("end").style.display="none";showScreen(returnCampaign?"campaignHub":"mainMenu")};
let last=0,hudT=0,simAccumulator=0,fpsFrames=0,fpsElapsed=0,fpsValue=0;
const SIM_DT=1/60,MAX_SIM_STEPS=5;
function loop(t){const frameDt=last?Math.min(.25,Math.max(0,(t-last)/1000)):0;last=t;
 if(G){
  if(!G.pause||G.over){
   if(G.hitStop>0){G.hitStop=Math.max(0,G.hitStop-frameDt);simAccumulator=0}
   else{simAccumulator=Math.min(SIM_DT*MAX_SIM_STEPS,simAccumulator+frameDt);let steps=0;while(simAccumulator>=SIM_DT&&steps<MAX_SIM_STEPS){if(!G.over)step(SIM_DT);else effects(SIM_DT);cam.trauma=Math.max(0,(cam.trauma||0)-2.8*SIM_DT);cam.shake=Math.pow(cam.trauma,2)*18;simAccumulator-=SIM_DT;hudT-=SIM_DT;steps++}}
  }else simAccumulator=0;
  if(!window.IRON_LINE_PERF?.shouldRender||window.IRON_LINE_PERF.shouldRender(t))render();
  if(hudT<=0){hudT=.1;hud()}
 }
 fpsFrames++;fpsElapsed+=frameDt;if(fpsElapsed>=.5){fpsValue=Math.round(fpsFrames/fpsElapsed);fpsFrames=0;fpsElapsed=0;const e=document.getElementById("fpsReadout");if(e)e.textContent=fpsValue+" FPS"}
 requestAnimationFrame(loop)}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&G&&!G.pause&&!G.over){G.pause=true;const b=$("pause");if(b)b.textContent=uiText("Resume","繼續");hud()}});
const enterBtn=$("enterGame");
if(enterBtn){enterBtn.type="button";enterBtn.style.touchAction="manipulation";enterBtn.addEventListener("click",enterTheatre);}
$("backLanding").onclick=()=>showScreen("landing");$("openCampaign").onclick=()=>showScreen("campaignHub");$("openQuick").onclick=()=>showScreen("quickScreen");$("openArmory").onclick=()=>{renderArmory();showScreen("armoryScreen")};$("openBarracks").onclick=()=>{renderBarracks();showScreen("personnelScreen")};$("openRemembrance").onclick=()=>showScreen("remembranceScreen");$("openManual").onclick=()=>showScreen("manualScreen");$("hubBack").onclick=()=>showScreen("mainMenu");$("chooseDifficulty").onclick=()=>{const c=selectedCampaignData();if(!c)return;selectedMission=Math.min(campSave().n-1,c.stages.length-1);renderDifficulty();showScreen("difficultyScreen")};$("difficultyBack").onclick=()=>showScreen("campaignHub");$("beginIntro").onclick=()=>{const taiwan=campaignKey()==="taiwan",frame=$("introScreen").querySelector(".storyFrame"),eyebrow=frame.querySelector(".eyebrow"),title=frame.querySelector("h1"),paras=frame.querySelectorAll("p");if(taiwan){eyebrow.textContent="TAIWAN 2030 · HYPOTHETICAL SCENARIO";title.innerHTML="DEFENCE OF <span>TAIWAN</span>";paras[0].textContent="This is an entirely fictional 2030 scenario. It is not a prediction of future events.";paras[1].textContent="The campaign follows a hypothetical defence by the Republic of China Armed Forces. All missions, units, named characters and outcomes are fictional.";paras[2].textContent="The Ukraine campaign is separate and remains grounded in the historical 2022–2025 Russo-Ukrainian War.";paras[3].textContent="This campaign is a work of fiction. It does not assert that a conflict has occurred or will occur.";}else if(selectedCampaignId==="kyiv-2022"){eyebrow.textContent="UKRAINE · FEBRUARY 2022";title.innerHTML="THE SKY OVER <span>KYIV</span>";paras[0].textContent="The campaign is set during Russia’s full-scale invasion of Ukraine, which began on 24 February 2022.";paras[1].textContent="The missions draw on the historical context of Hostomel, the Irpin line and the defence of Kyiv. Specific squad actions and mission events are fictionalised.";paras[2].textContent="The separate Taiwan campaign takes place in a hypothetical 2030 setting.";paras[3].textContent="The player-led tactical group and named personnel are fictional; they do not represent documented service records of real soldiers.";}else{const campaign=selectedCampaignData(),stage=campaign?.stages?.[selectedMission];eyebrow.textContent=campaign.period;title.textContent=campaign.title.toUpperCase();paras[0].textContent=stage?.focus||campaign.title;paras[1].textContent="Historical focus: "+(campaign.historicalFocus||[]).join(", ")+". This campaign has its own independent progression.";paras[2].textContent=campaign.disclaimer||"Specific squad actions and named personnel are fictionalised.";paras[3].textContent="You can play this campaign without completing any other campaign. Its personnel, history and unlocks are saved separately.";}showScreen("introScreen")};$("introBack").onclick=()=>showScreen("difficultyScreen");$("introContinue").onclick=()=>showBriefing(selectedMission);$("briefBack").onclick=()=>showScreen("campaignHub");$("deployMission").onclick=()=>campStart(selectedMission);$("armoryBack").onclick=$("personnelBack").onclick=$("remembranceBack").onclick=$("manualBack").onclick=$("customBack").onclick=()=>showScreen("mainMenu");$("tutorialBack").onclick=()=>showScreen("campaignHub");
window.addEventListener("ironline:dataready",()=>{if($("campaignHub")?.style.display!=="none")campMenu()});
window.addEventListener("ironline:languagechange",()=>{const visible=id=>$(id)?.style.display!=="none";if(visible("campaignHub"))campMenu();if(visible("difficultyScreen"))renderDifficulty();if(visible("briefingScreen"))showBriefing(selectedMission);if(visible("personnelScreen"))renderBarracks();if(visible("remembranceScreen"))renderRemembrance();if(G&&G.camp){cbar();panel()}});


showScreen("landing");requestAnimationFrame(loop);

window.IRON_LINE_CONQUEST_BRIDGE={
 factions:Object.keys(SIDES).map(key=>({key,name:SIDES[key].name})),
 awardCoins(amount){save.coins+=Math.max(0,Math.floor(amount||0));persist();},
 launch(config={}){
  pick.theatre="open";pick.map=config.map||"desert-outpost";pick.player=config.player||"ua";pick.enemy=config.enemy||"ru";pick.mode="skirmish";pick.ai=1;
  start({skipDeployment:true});
  G.conquestBattle=true;G.conquestSectorId=config.sectorId||"";G.conquestSquadLimit=Math.max(2,config.squadLimit||8);G.conquestSquadsUsed=0;
  G.P[0].sup=Math.max(180,config.supply||420);G.P[1].sup=Math.max(220,config.enemySupply||360);
  panel();toast(uiText("CONQUEST RESERVE · "+G.conquestSquadLimit+" SQUADS AVAILABLE","征服預備隊 · 可部署 "+G.conquestSquadLimit+" 支小隊"),2200);
 }
};
