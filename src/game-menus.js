/* IRON LINE v0.18.3 — navigation, briefings and menus. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- layered campaign interface ---------- */
const SCREEN_IDS=["landing","mainMenu","campaignHub","difficultyScreen","introScreen","briefingScreen","armoryScreen","personnelScreen","remembranceScreen","manualScreen","quickScreen","tutorialScreen","conquestScreen"];
const DIFFICULTIES={recruit:{name:"RECRUIT",desc:"More supplies and a gentler enemy presence. Learn the systems and keep the group in the fight.",supply:1.28,income:1.25,enemy:.88},regular:{name:"REGULAR",desc:"Balanced campaign pressure and baseline logistics.",supply:1,income:1,enemy:1},veteran:{name:"VETERAN",desc:"Tighter logistics and tougher enemy formations. Preparation and casualty management matter.",supply:.84,income:.82,enemy:1.12},realism:{name:"REALISM",desc:"Severe supply limits and stronger opposition. Campaign losses remain consequential.",supply:.70,income:.68,enemy:1.24}};
let selectedDifficulty="regular",selectedMission=0;
function hideScreens(){SCREEN_IDS.forEach(id=>{const e=$(id);if(e)e.style.display="none"})}
function showScreen(id){hideScreens();const target=$(id);if(!target){console.error("IRON LINE: screen not found:",id);return}target.style.display="block";if(id==="campaignHub")campMenu();if(id==="quickScreen")menu();if(id==="tutorialScreen")renderTutorial();if(id==="armoryScreen")renderArmory();if(id==="remembranceScreen")renderRemembrance()}
let briefingSpeakerIndex=0,briefingLines=[],briefingComplete=false;
function renderBriefingDialogue(){
 const root=$("briefingDialogue"),btn=$("deployMission");if(!root)return;
 const zh=uiText("en","zh")==="zh",line=briefingLines[briefingSpeakerIndex];
 root.innerHTML="";
 const progress=document.createElement("div");progress.className="briefingProgress";
 const label=document.createElement("span");label.textContent=uiText("COMMAND NET · TRANSMISSION ","指揮通訊 · 對話 ")+(briefingSpeakerIndex+1)+" / "+briefingLines.length;
 const meter=document.createElement("div");meter.className="briefingMeter";const fill=document.createElement("i");fill.style.width=((briefingSpeakerIndex+1)/briefingLines.length*100)+"%";meter.appendChild(fill);progress.append(label,meter);
 const card=document.createElement("article");card.className="dialogueCard dialogueActive";
 const avatar=document.createElement("div");avatar.className="dialoguePortrait";avatar.setAttribute("role","img");avatar.setAttribute("aria-label",line[1]+" · "+line[2]);avatar.innerHTML='<span class="portraitHead"></span><span class="portraitBody"></span><span class="portraitMark"></span>';avatar.querySelector(".portraitMark").textContent=line[0];
 const body=document.createElement("div");body.className="dialogueBody";const meta=document.createElement("div");meta.className="dialogueMeta";
 const who=document.createElement("b");who.textContent=line[1];const job=document.createElement("small");job.textContent=line[2];meta.append(who,job);
 const quote=document.createElement("p");quote.className="dialogueQuote";quote.textContent=zh?line[4]:line[3];body.append(meta,quote);card.append(avatar,body);
 const controls=document.createElement("div");controls.className="briefDialogueControls";
 const prev=document.createElement("button");prev.className="backLink";prev.textContent=uiText("← PREVIOUS","← 上一位");prev.disabled=briefingSpeakerIndex===0;prev.onclick=()=>{briefingSpeakerIndex--;renderBriefingDialogue()};
 const next=document.createElement("button");next.className="go";const last=briefingSpeakerIndex===briefingLines.length-1;next.textContent=last?uiText("TRANSMISSION COMPLETE ✓","通訊完畢 ✓"):uiText("NEXT SPEAKER →","下一位發言 →");next.onclick=()=>{if(!last){briefingSpeakerIndex++;renderBriefingDialogue()}else{controls.remove();briefingComplete=true;if(btn){btn.disabled=false;btn.textContent=uiText("PROCEED TO DEPLOYMENT →","前往部署 →")}}};
 controls.append(prev,next);root.append(progress,card,controls);
 if(btn){btn.disabled=!briefingComplete;btn.textContent=uiText(briefingComplete?"PROCEED TO DEPLOYMENT →":"LISTEN TO COMMAND NET FIRST","前往部署 →");}
}
function showBriefing(i){
 selectedMission=i;const taiwan=campaignKey()==="taiwan",campaign=selectedCampaignData(),stage=campaign?.stages?.[i],stageBrief=stage?.briefing||{},template=taiwan?TAIWAN_MIS[Math.min(i,2)]:MIS[Math.min(i,2)],generic=(campaign?.id!=="kyiv-2022"&&!taiwan)||i>=3,rule=window.IRON_LINE_CAMPAIGN_RULES.resolve(campaign?.id,i),M=Object.assign({},template,{name:stage?.title||template.name,nameEn:stage?.title||template.nameEn,sub:campaign?.period||template.sub,subEn:campaign?.period||template.subEn,brief:stageBrief.situation?.zh||stage?.focus||template.brief,briefEn:stageBrief.situation?.en||stage?.focus||template.briefEn,stars:generic?rule.labels.map(x=>x[1]):template.stars,starsEn:generic?rule.labels.map(x=>x[0]):template.starsEn}),zh=uiText("en","zh")==="zh";
 $("briefEyebrow").textContent=taiwan?uiText("TAIWAN 2030 · FICTIONAL OPERATION · STAGE 0","台灣 2030 · 虛構行動 · 階段 0")+(i+1):campaign.id==="kyiv-2022"?uiText("UKRAINE 2022 · ROAD TO KYIV · MISSION 0","烏克蘭 2022 · 基輔之路 · 任務 0")+(i+1):campaign.period+" · "+campaign.title.toUpperCase()+" · STAGE "+(i+1);
 $("briefTitle").innerHTML=taiwan?(["COASTAL <span>WARNING</span>","URBAN <span>RESILIENCE</span>","ISLAND <span>COUNTERMOVE</span>"][i]||stage.title.toUpperCase()):campaign.id==="kyiv-2022"&&i<3?(i===0?'FIRST <span>CONTACT</span>':i===1?'THE <span>IRPIN LINE</span>':'HANGAR <span>CLEARANCE</span>'):stage.title.toUpperCase();
 $("briefSub").textContent=zh?M.sub:M.subEn;$("briefSituation").textContent=zh?M.brief:M.briefEn;$("briefObjectives").textContent=(zh?M.stars:M.starsEn).join(" · ");
 const campaignPair=campaign.id==="israel-palestine-2023"?{il:"ps",ps:"il"}:campaign.id==="iran-usa-2026"?{ir:"us",us:"ir"}:null,briefPlayer=campaignPair?selectedCampaignFaction:"ua",briefEnemy=campaignPair?.[briefPlayer]||"ru",briefFactionText=generic?((SIDES[briefPlayer]?.name||"Selected force")+" vs "+(SIDES[briefEnemy]?.name||"Opposing force")+". "+(stageBrief.force?.[zh?"zh":"en"]||"A fictional tactical detachment with a mixed force package.")):null;$("briefForce").textContent=generic?briefFactionText:taiwan?uiText("Republic of China Armed Forces against the PLA in an entirely fictional 2030 scenario. All named officers, units and events are fictional.","中華民國國軍對抗解放軍的 2030 年完全虛構情境。所有具名軍官、部隊及事件均屬虛構。"):uiText("4th Rapid Response Brigade, National Guard of Ukraine. You are a squad leader within a fictional tactical group attached to the brigade. You command multiple subordinate elements — rifle squads, machine-gun teams, engineers and anti-armour teams. Individual names and service records are fictional.","烏克蘭國民衛隊第4快速反應旅。你是隸屬於該旅虛構戰術群的分隊指揮官，指揮多個下屬單位，包括步槍班、機槍組、工兵及反裝甲組。人物姓名及服役紀錄均屬虛構。");
 $("briefNote").textContent=generic?(stageBrief.commanderNote?.[zh?"zh":"en"]||campaign.disclaimer):taiwan?uiText("Hypothetical 2030 scenario. The mission focuses on command decisions, force preservation and the protection of civilians; it is not a forecast.","2030 年假想情境。任務重點是指揮決策、保存兵力及保護平民，並非未來預測。"):campaign.id!=="kyiv-2022"?uiText("This independent campaign is inspired by: "+(campaign.historicalFocus||[]).join(", ")+". Specific squad actions and characters are fictionalised.","此獨立戰役以以下歷史戰事為背景："+(campaign.historicalFocus||[]).join("、")+"。具體小隊行動及人物均屬虛構。"):uiText(i===0?"Establish a defensible line, use reconnaissance before committing reserves, and watch for airborne troops landing behind the forward positions.":i===1?"Secure the three crossing approaches, rotate tired teams and use engineers to prepare cover. Every captured position triggers a counterattack.":"This is a fictionalised closing engagement within the 2022 historical setting. Keep the remaining force together; survival and mission completion both matter.",i===0?"建立可防守的陣線，投入預備隊前先進行偵察，並留意敵軍空降兵在前線後方著陸。":i===1?"控制三個接近地帶，輪換疲憊小隊，並利用工兵建立掩體。每奪回一處據點，都會引發敵軍反撲。":"這是 2022 年歷史背景下的虛構收尾交戰。保持剩餘兵力協同行動，生存與完成任務同樣重要。");
 if(taiwan&&!generic){briefingLines=[
 ["OC","COL. LIN WEI-CHENG","ROC OPERATIONS OFFICER","Three coastal approaches are under pressure. Keep a reserve behind the line and do not commit every unit at once.","三個沿岸接近地帶均受到壓力。防線後方要保留預備隊，不要一次投入所有部隊。"],
 ["CO","LT. COL. CHEN YU-HAO","DEFENCE GROUP COMMANDER","The M1A2T is a powerful reserve, not a substitute for infantry. Protect its flanks and keep the approaches covered.","M1A2T 是重要裝甲預備力量，不能取代步兵。保護其側翼，並確保接近地帶受到掩護。"],
 ["NCO","SGT. WU CHIH-MING","INFANTRY SECTION LEADER","Watch the gaps between positions. If one team moves, another must cover it.","留意各陣地之間的空隙。一支小隊移動時，另一支必須提供掩護。"],
 ["MED","CAPT. HUANG PEI-JU","COMBAT MEDIC","Keep evacuation routes open. The people in the towns are not objectives or counters.","保留傷員後送路線。城鎮裡的平民不是任務目標，也不是統計數字。"]
 ];}else if(generic&&Array.isArray(stageBrief.radio)&&stageBrief.radio.length){briefingLines=stageBrief.radio.map(line=>Array.isArray(line)?[line[0]||"OPS",line[1]||"OPERATIONS OFFICER",line[2]||"COMMAND NET",line[3]||"",line[4]||""]:[line.tag||"OPS",line.speaker||"OPERATIONS OFFICER",line.role||"COMMAND NET",line.en||"",line.zh||""]);}else if(generic||campaign.id!=="kyiv-2022"){briefingLines=[
 ["OC","CAPT. IRYNA MARCHENKO","OPERATIONS OFFICER",campaign.title.toUpperCase()+" — "+stage.focus,"作戰簡報："+stage.focus],
 ["CO","MAJ. ANDRII MELNYK","TACTICAL GROUP COMMANDER","This is a separate campaign with its own personnel record and progression. Complete this stage on its own merits; no earlier campaign is required.","這是獨立戰役，擁有自己的部隊名冊及進度。只需完成本階段任務，無須先完成其他戰役。"],
 ["NCO","SGT. MAKSYM HNATIUK","SECTION LEADER","Keep your squads mutually supporting. Do not advance beyond the reach of your support weapons.","確保各分隊互相支援，不要推進至支援武器無法掩護的位置。"],
 ["MED","CORP. OLENA KOVAL","COMBAT MEDIC","Keep evacuation routes open and account for every wounded soldier.","保持傷員後送路線暢通，並確認每一名傷兵的去向。"]
 ];}else{ briefingLines=i===0?[
 ["OC","CAPT. IRYNA MARCHENKO","OPERATIONS OFFICER","The airfield is contested. Keep the runway denied and prevent an organised push beyond the perimeter.","機場正受敵軍爭奪。阻止敵方控制跑道，並守住外圍防線。"],
 ["CO","MAJ. ANDRII MELNYK","TACTICAL GROUP COMMANDER","You command several teams, not one fireteam. Keep riflemen covered and hold the anti-armour reserve until we identify the main effort.","你指揮多個作戰小組，而非單一火力小隊。步兵要善用掩護，未確認敵軍主攻方向前，先保留反裝甲預備隊。"],
 ["NCO","SGT. MAKSYM HNATIUK","SECTION LEADER","Recon first. If those helicopters are carrying troops, I want the warning before they reach our rear positions.","先做偵察。如果直升機載有敵軍，我要在他們抵達後方陣地前收到警告。"],
 ["MED","CORP. OLENA KOVAL","COMBAT MEDIC","I can stabilise casualties, not erase them. Keep an evacuation route open and do not leave wounded personnel behind.","我可以穩定傷者情況，但不能令傷亡消失。保留後送路線，不要遺下傷員。"]
 ]:i===1?[
 ["OC","CAPT. IRYNA MARCHENKO","OPERATIONS OFFICER","Three approach positions are contested. Secure them in sequence and keep the route open for the reserve.","三個接近地帶都在交戰。依次控制各處，並確保預備隊仍有通道可以投入。"],
 ["CO","MAJ. ANDRII MELNYK","TACTICAL GROUP COMMANDER","Each position will trigger a counterattack. Do not outrun your support. Engineers should prepare cover while rifle teams clear the approaches.","每奪回一處都會引來敵軍反撲。不要推進得太快而脫離支援。步槍班清理接近地帶時，工兵要同步建立掩體。"],
 ["NCO","SGT. MAKSYM HNATIUK","SECTION LEADER","The forward teams are tired. Rotate them if you can. We need all three positions before the relief column arrives.","前線小組已經疲憊。可行的話安排輪換。我們必須在增援縱隊抵達前控制全部三處。"]
 ]:[
 ["OC","CAPT. IRYNA MARCHENKO","OPERATIONS OFFICER","The situation is deteriorating. Preserving the group is now part of the mission.","局勢正在惡化。保存整支分隊亦已成為任務的一部分。"],
 ["CO","MAJ. ANDRII MELNYK","TACTICAL GROUP COMMANDER","You are authorised to disengage in good order. Do not trade veterans for ground we cannot keep.","你可以有序脫離接觸。不要為無法守住的土地犧牲老兵。"],
 ["MED","CORP. OLENA KOVAL","COMBAT MEDIC","Account for every person. Wounded, missing and killed are not just numbers on a report.","確認每一名人員的去向。傷者、失蹤者及陣亡者都不只是報告上的數字。"]
 ];}
 briefingSpeakerIndex=0;briefingComplete=false;renderBriefingDialogue();showScreen("briefingScreen")
}
/* In-mission tutorial: actions are demonstrated in the live Hostomel battle. */
const FIELD_GUIDE=[
 {event:"deploy",en:"DEPLOY A UNIT",zh:"部署一支部隊",bodyEn:"Choose a unit card along the bottom, then tap one of the three lanes on the battlefield. Your squad will deploy and take nearby cover.",bodyZh:"先選擇畫面下方的兵種卡，再點擊戰場三條通道其中一條。部隊會部署並嘗試使用附近掩體。"},
 {event:"start",en:"START THE BATTLE",zh:"開始戰鬥",bodyEn:"Your force is positioned. Press START in the command bar to begin the live battle. Enemy waves will now advance.",bodyZh:"部隊已經就位。按指揮列的「開戰」正式開始，敵軍攻勢亦會隨即展開。"},
 {event:"select",en:"SELECT YOUR SQUAD",zh:"選取自己的部隊",bodyEn:"Tap one of your soldiers or vehicles on the battlefield. The unit panel will show its weapons and available orders.",bodyZh:"在戰場上點擊自己的士兵或車輛。部隊面板會顯示武器及可用命令。"},
 {event:"advance",en:"ISSUE AN ADVANCE ORDER",zh:"下達前進命令",bodyEn:"With a squad selected, press ▶ GO in its unit panel. The squad leaves its current position and advances. Do not leave it exposed for too long.",bodyZh:"選取部隊後，在單位面板按「▶ 前進」。部隊會離開目前位置向前推進，但不要讓它長時間暴露在敵火之下。"},
 {event:"hold",en:"ORDER YOUR SQUAD TO HOLD",zh:"命令部隊堅守",bodyEn:"Press HOLD to stop an advance and maintain the current position. A squad that keeps moving can lose the protection of its cover.",bodyZh:"按「堅守」停止前進並維持現有位置。部隊持續移動可能會失去掩體保護。"},
 {event:"cover",en:"DIG IN AND BUILD COVER",zh:"挖掘陣地、建立掩護",bodyEn:"Select an infantry squad and press DIG in its panel. Nearby cover can be occupied immediately. Otherwise the squad needs time to prepare a trench.",bodyZh:"選擇步兵小隊並在面板按「挖掘」。部隊可立即使用附近掩體，否則需要時間建立戰壕。"},
 {event:"recon",en:"USE RECONNAISSANCE",zh:"使用戰場偵察",bodyEn:"Press RECON in the command bar. It reveals information about the next enemy wave, including possible helicopter landing lanes. Intelligence is limited.",bodyZh:"按指揮列的「偵察」，查看下一波敵軍情報，包括直升機可能降落的通道。偵察次數有限。"},
 {event:"fire",en:"CALL IN FIRE SUPPORT",zh:"呼叫炮火支援",bodyEn:"Select the artillery card, then tap a target area. Fire support costs supplies and has a cooldown. Avoid wasting shells on empty ground.",bodyZh:"選擇炮火支援卡，再點擊目標區域。炮火支援會消耗補給並有冷卻時間，不要把炮彈浪費在空地上。"},
 {event:"retreat",en:"KNOW WHEN TO RETREAT",zh:"判斷何時撤退",bodyEn:"Use RETREAT to pull a squad back toward the nearest defensive line. Preserving trained personnel can matter more than holding one position.",bodyZh:"按「撤退」讓部隊退回最近的防線。保存受過訓練的人員，有時比死守單一陣地更重要。"}
];
function renderFieldGuide(){
 const root=$("fieldGuide");if(!root||!G?.tutorial)return;
 const t=G.tutorial,zh=uiText("en","zh")==="zh",d=FIELD_GUIDE[t.step];
 root.style.display=t.active?"block":"none";if(!t.active){highlightFieldGuideTarget();return}
 root.innerHTML="";
 const top=document.createElement("div");top.className="fieldGuideTop";
 const tag=document.createElement("small");tag.textContent=uiText("FIELD SCHOOL · LIVE EXERCISE","新兵訓練 · 即時演習");
 const count=document.createElement("b");count.textContent=(t.step+1)+" / "+FIELD_GUIDE.length;top.append(tag,count);
 const title=document.createElement("h3");title.textContent=zh?d.zh:d.en;
 const body=document.createElement("p");body.textContent=zh?d.bodyZh:d.bodyEn;
 const progress=document.createElement("div");progress.className="fieldGuideProgress";const fill=document.createElement("i");fill.style.width=((t.step)/FIELD_GUIDE.length*100)+"%";progress.appendChild(fill);
 const skip=document.createElement("button");skip.className="fieldGuideSkip";skip.textContent=uiText("SKIP TUTORIAL","略過教學");skip.onclick=()=>{t.active=false;localStorage.setItem("ironLineLiveTutorialComplete","1");renderFieldGuide()};
 root.append(top,title,body,progress,skip);placeFieldGuide();highlightFieldGuideTarget();
}
function placeFieldGuide(){
 const root=$("fieldGuide");if(!root||!G?.tutorial?.active)return;
 const hud=document.querySelector("#hud .top")?.getBoundingClientRect(),bar=$("cbar")?.getBoundingClientRect(),dock=document.querySelector("#hud .dock")?.getBoundingClientRect();
 let top=(hud?.bottom||0)+8,bottom=(dock?.top||window.innerHeight)-8;
 if(bar?.height){if(bar.top<window.innerHeight*.5)top=Math.max(top,bar.bottom+8);else bottom=Math.min(bottom,bar.top-8)}
 root.style.top=Math.max(4,Math.ceil(top))+"px";root.style.bottom="auto";root.style.left="8px";root.style.right="auto";
 root.style.width="min(400px, calc(100vw - 16px))";root.style.maxHeight=Math.max(48,Math.floor(Math.min(190,bottom-top)))+"px";
}
function highlightFieldGuideTarget(){document.querySelectorAll(".tutGlow").forEach(e=>e.classList.remove("tutGlow"));if(!G?.tutorial?.active)return;const event=FIELD_GUIDE[G.tutorial.step]?.event;let target=null;const buttons=[...document.querySelectorAll("#cbar button,#sel button,#cards button")];if(event==="deploy")target=document.querySelector("#cards button:not(:disabled)");else if(event==="start")target=buttons.find(b=>/START|開戰/.test(b.textContent));else if(event==="advance")target=buttons.find(b=>/^Go$|ADVANCE|前進/i.test(b.textContent));else if(event==="hold")target=buttons.find(b=>/^Hold$|堅守/i.test(b.textContent));else if(event==="cover")target=buttons.find(b=>/DIG|挖掘/i.test(b.textContent));else if(event==="recon")target=buttons.find(b=>/RECON|偵察/i.test(b.textContent));else if(event==="fire")target=document.querySelector('#cards button[data-unit-key^="fire"]:not(:disabled)');else if(event==="retreat")target=buttons.find(b=>/^Retreat$|撤退/i.test(b.textContent));target?.classList.add("tutGlow");}
window.addEventListener("resize",placeFieldGuide);
function fieldGuideEvent(event){
 if(!G?.tutorial?.active)return;const t=G.tutorial,expected=FIELD_GUIDE[t.step]?.event;
 const selected=G.U.find(u=>u.id===G.sel);
 if(expected==="cover"&&event==="select"&&selected?.cover&&!selected.K.armor)event="cover";
 if(expected!==event)return;
 t.step++;
 // Recon can be spent before its lesson. Keep one charge available for the exercise.
 if(FIELD_GUIDE[t.step]?.event==="recon"&&G.recon<=0){G.recon=1;cbar()}
 if(FIELD_GUIDE[t.step]?.event==="cover"&&selected?.cover&&!selected.K.armor){fieldGuideEvent("cover");return}
 if(t.step>=FIELD_GUIDE.length){t.active=false;localStorage.setItem("ironLineLiveTutorialComplete","1");toast(uiText("FIELD SCHOOL COMPLETE · YOU ARE IN COMMAND","新兵訓練完成 · 現在由你指揮"),2600)}
 renderFieldGuide();
}
let tutorialStageIndex=0,tutorialLessonIndex=0;
function renderTutorial(){
 const data=window.IRON_LINE_CATALOGUE?.campaigns?.tutorial,root=$("tutorialContent");if(!root)return;
 if(!data){root.textContent=uiText("Loading field school…","正在載入新兵訓練…");return}
 const stage=data.stages[tutorialStageIndex]||data.stages[0],lesson=stage.lessons[tutorialLessonIndex]||stage.lessons[0],zh=uiText("en","zh")==="zh";
 root.innerHTML="";
 const layout=document.createElement("div");layout.className="tutorialLayout";
 const nav=document.createElement("nav");nav.className="tutorialNav";nav.setAttribute("aria-label","Tutorial chapters");
 data.stages.forEach((s,i)=>{const b=document.createElement("button");b.className="tutorialNavItem"+(i===tutorialStageIndex?" active":"")+(i<tutorialStageIndex?" visited":"");b.innerHTML="<b>"+String(i+1).padStart(2,"0")+"</b><span>"+s.title+"</span>";b.onclick=()=>{tutorialStageIndex=i;tutorialLessonIndex=0;renderTutorial()};nav.appendChild(b)});
 const article=document.createElement("article");article.className="tutorialLesson";
 const kicker=document.createElement("div");kicker.className="eyebrow";kicker.textContent=uiText("FIELD SCHOOL · CHAPTER ","新兵訓練 · 章節 ")+(tutorialStageIndex+1)+" / "+data.stages.length;
 const title=document.createElement("h2");title.textContent=stage.title;
 const goal=document.createElement("p");goal.className="tutorialGoal";goal.textContent=uiText("MISSION: ","本章目標：")+stage.goal;
 const progress=document.createElement("div");progress.className="tutorialProgress";progress.textContent=uiText("LESSON ","課堂 ")+(tutorialLessonIndex+1)+" / "+stage.lessons.length;
 const explanation=document.createElement("p");explanation.className="tutorialExplanation";explanation.textContent=lesson;
 const task=document.createElement("div");task.className="tutorialTask";const taskTitle=document.createElement("b");taskTitle.textContent=uiText("FIELD EXERCISE","實地練習");const taskText=document.createElement("p");taskText.textContent=stage.completion;task.append(taskTitle,taskText);
 const controls=document.createElement("div");controls.className="tutorialControls";
 const prev=document.createElement("button");prev.className="backLink";prev.textContent=uiText("← PREVIOUS","← 上一項");prev.disabled=tutorialStageIndex===0&&tutorialLessonIndex===0;prev.onclick=()=>{if(tutorialLessonIndex>0)tutorialLessonIndex--;else if(tutorialStageIndex>0){tutorialStageIndex--;tutorialLessonIndex=data.stages[tutorialStageIndex].lessons.length-1}renderTutorial()};
 const next=document.createElement("button");next.className="go";const last=tutorialStageIndex===data.stages.length-1&&tutorialLessonIndex===stage.lessons.length-1;next.textContent=last?uiText("FINISH FIELD SCHOOL","完成新兵訓練"):uiText("NEXT LESSON →","下一課 →");next.onclick=()=>{if(tutorialLessonIndex<stage.lessons.length-1)tutorialLessonIndex++;else if(tutorialStageIndex<data.stages.length-1){tutorialStageIndex++;tutorialLessonIndex=0}else{localStorage.setItem("ironLineTutorialComplete","1");showScreen("campaignHub");return}renderTutorial()};
 controls.append(prev,next);article.append(kicker,title,goal,progress,explanation,task,controls);layout.append(nav,article);root.appendChild(layout);
}
function openTutorial(){tutorialStageIndex=0;tutorialLessonIndex=0;renderTutorial();showScreen("tutorialScreen")}
function renderDifficulty(){const el=$("difficultyOptions");el.innerHTML="";for(const [k,d] of Object.entries(DIFFICULTIES)){const b=document.createElement("button");b.className="difficultyCard"+(selectedDifficulty===k?" selected":"");b.innerHTML='<b>'+d.name+'</b><small>'+d.desc+'</small>';b.onclick=()=>{selectedDifficulty=k;renderDifficulty()};el.appendChild(b)}}
let armoryFaction="ua";
function renderArmory(){const root=$("armoryStore");if(root)root.textContent=uiText("Armory is loading.","軍械庫載入中。")}
function renderBarracks(){
 const C=campSave(),el=$("barracksContent");if(!el)return;
 el.replaceChildren();
 const head=document.createElement("div");head.className="barracksTop";
 const title=document.createElement("b");title.textContent=uiText("UNIT SERVICE RECORDS","部隊服役紀錄");
 const note=document.createElement("p");note.textContent=uiText("Campaign experience is recorded here. Unit upgrades are currently disabled.","此處顯示戰役經驗紀錄。目前已停用部隊升級。");
 head.append(title,note);el.append(head);
 for(const k of UNIT_KEYS){const d=UNIT_DEVELOPMENT[k],r=unitRecord(C,k),card=document.createElement("article");card.className="barracksUnit";
 const name=document.createElement("h3");name.textContent=d.name;
 const xp=document.createElement("p");xp.textContent="LVL "+r.level+" · "+r.xp+" XP";card.append(name,xp);el.append(card)}
}
function unitTypeMark(k){return ({rifle:"♟",mg:"▤",eng:"⚒",atgm:"◎",rpg:"◈",drone:"✦",babayaga:"✦",hkvol:"⌖",sniper:"⌖",apc:"▰",ifv:"▰",tank2:"▣",tank:"▣",spg:"▥",tos:"▥"})[k]||"◆"}
function renderPersonnel(){
 const C=campSave(),el=$("personnelContent");if(!el)return;
 if(!C.roster.length){el.textContent="No personnel records yet. Soldiers are registered as units deploy during the campaign.";return}
 el.innerHTML="";C.roster.forEach(r=>{ensureSoldierRecord(r);const card=document.createElement("article");card.className="rosterEntry"+(r.dead?" fallenEntry":"");
  const name=document.createElement("b");name.textContent=r.name+" · "+(r.dead?"KILLED IN ACTION":r.rest?"WOUNDED · RESTING":"ACTIVE");
  const bio=document.createElement("small");bio.textContent=personalityLabel(r)+" · "+r.sex+" · Born "+r.birthYear+" · Age "+soldierAge(r);
  const detail=document.createElement("small");detail.textContent="Role: "+r.k+" · XP: "+r.xp+" · Deployments: "+r.memory.deployments;
  const memory=document.createElement("small");memory.textContent="MEMORY: "+(r.dead?"Service ended in action.":r.memory.comradesLost>0?"Remembers "+r.memory.comradesLost+" fallen comrade(s).":r.memory.wounds>0?"Wounded "+r.memory.wounds+" time(s); still serving.":r.memory.deployments>1?"Returned to the line after "+r.memory.deployments+" deployments.":"No combat record yet.");
  card.append(name,bio,detail,memory);if(r.dead&&r.lastWords){const quote=document.createElement("p");quote.className="lastWords";quote.textContent="LAST WORDS · “"+lastWordsText(r)+"”";card.appendChild(quote)}el.appendChild(card);
 });
}
function renderRemembrance(){
 const stats=$("remembranceStats"),mvpRoot=$("mvpContent"),fallenRoot=$("fallenContent"),rollRoot=$("serviceRollContent");if(!stats||!mvpRoot||!fallenRoot||!rollRoot)return;
 const labels={"ukraine":"UKRAINE · 2022–25","taiwan":"TAIWAN · 2030","campaign:israel-palestine-2023":"ISRAEL–PALESTINE · GAZA","campaign:iran-usa-2026":"IRAN–USA · FICTIONAL 2026"};
 const data=window.IRON_LINE_CATALOGUE?.campaigns,allCampaigns=[...(data?.ukraineCampaigns||[]),data?.taiwanCampaign,data?.israelPalestineCampaign,data?.iranUsaCampaign].filter(Boolean),records=[],mvps=[];
 for(const [key,C] of Object.entries(save.campaigns||{})){
  const campaignId=key.startsWith("campaign:")?key.slice(9):(key==="ukraine"?"kyiv-2022":key==="taiwan"?"taiwan-defence":key),campaign=allCampaigns.find(c=>c.id===campaignId),campaignLabel=labels[key]||campaign?.title||campaignId.toUpperCase();
  (C.roster||[]).forEach(r=>{r.campaignId=r.campaignId||campaignId;ensureSoldierRecord(r);records.push({r,campaignLabel,campaignId})});
  (C.mvpRecords||[]).forEach(m=>mvps.push({...m,campaignLabel}));
 }
 (save.customPersonnel||[]).forEach(r=>{ensureSoldierRecord(r);records.push({r,campaignLabel:"CUSTOM BATTLE · "+(r.battleLabel||"FREE BATTLE"),campaignId:"custom"})});
 (save.customMvpRecords||[]).forEach(m=>mvps.push({...m,campaignLabel:m.campaignLabel||"CUSTOM BATTLE"}));
 const fallen=records.filter(x=>x.r.dead),active=records.filter(x=>!x.r.dead),kiaCount=fallen.length,wiaCount=records.filter(x=>!x.r.dead&&x.r.rest).length;
 stats.innerHTML="";[[records.length,"PERSONNEL RECORDED"],[active.length,"ACTIVE / RESERVE"],[kiaCount,"FALLEN IN SERVICE"],[wiaCount,"WOUNDED / RESTING"],[mvps.length,"MVP COMMENDATIONS"]].forEach(([n,label])=>{const card=document.createElement("div");card.className="remembranceStat";const b=document.createElement("b");b.textContent=String(n);const s=document.createElement("small");s.textContent=label;card.append(b,s);stats.appendChild(card)});
 const makeCard=(r,campaignLabel,status,kind)=>{
  const article=document.createElement("article");article.className="remembranceCard "+kind;
  const portrait=icon(r.faction||"ua",r.k||"rifle",88,54);portrait.className="remembrancePortrait";portrait.setAttribute("aria-label",(r.k||"rifle")+" unit portrait");
  const body=document.createElement("div"),name=document.createElement("b"),meta=document.createElement("small"),detail=document.createElement("p"),bio=document.createElement("small"),memory=document.createElement("small"),m=r.memory||{};
  name.textContent=r.name||"Unknown soldier";meta.textContent=(r.k||"rifle").toUpperCase()+" · "+campaignLabel+" · "+status;
  detail.textContent="XP "+(r.xp||0)+" · "+personalityLabel(r)+" · "+(m.deployments||0)+" deployments · "+(m.survived||0)+" survived";
  bio.textContent=r.sex+" · Born "+r.birthYear+" · Age "+soldierAge(r)+" at time of service";
  memory.textContent="Memory: "+(m.wounds||0)+" WIA · "+(m.kia||0)+" KIA · "+(m.comradesLost||0)+" comrades lost · "+(m.lastOutcome||"No combat record");
  body.append(name,meta,detail,bio,memory);if(r.dead&&r.lastWords){const quote=document.createElement("p");quote.className="lastWords";quote.textContent="LAST WORDS · “"+lastWordsText(r)+"”";body.appendChild(quote)}
  article.append(portrait,body);return article;
 };
 const empty=(root,msg)=>{const p=document.createElement("p");p.className="remembranceEmpty";p.textContent=msg;root.appendChild(p)};
 mvpRoot.innerHTML="";mvps.sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
 if(!mvps.length)empty(mvpRoot,"No MVP commendations recorded yet. Complete a campaign mission or custom battle to earn the first entry.");
 else mvps.slice(0,100).forEach(m=>{
  const record=records.find(x=>String(x.r.id)===String(m.soldierId))?.r,article=document.createElement("article");article.className="remembranceCard mvp";
  const portrait=icon(m.faction||"ua",m.unit||"rifle",88,54);portrait.className="remembrancePortrait";
  const body=document.createElement("div"),name=document.createElement("b"),meta=document.createElement("small"),detail=document.createElement("p"),bio=document.createElement("small"),battle=document.createElement("small");
  name.textContent=m.name||"Unknown soldier";meta.textContent="MVP #"+(m.rank||1)+" · "+m.campaignLabel;
  detail.textContent=(m.unit||"rifle").toUpperCase()+" · "+(m.kills||0)+" kills · "+(m.vehicleKills||0)+" vehicle kills · "+(m.damage||0)+" damage";
  const sex=m.sex||record?.sex,birthYear=m.birthYear||record?.birthYear,age=m.age??(record?soldierAge(record):null);
  bio.textContent=(sex||"Unknown sex")+(birthYear?" · Born "+birthYear:"")+(age!==null?" · Age "+age:"");
  battle.textContent=m.mission||"Campaign mission";body.append(name,meta,detail,bio,battle);
  const finalWords=m.lastWords||record?.lastWords;if(finalWords){const quote=document.createElement("p");quote.className="lastWords";quote.textContent="LAST WORDS · “"+uiText(finalWords.en,finalWords.zh)+"”";body.appendChild(quote)}
  article.append(portrait,body);mvpRoot.appendChild(article);
 });
 fallenRoot.innerHTML="";if(!fallen.length)empty(fallenRoot,"No fallen personnel recorded. Every soldier's service record will remain here if they are lost.");else fallen.sort((a,b)=>String(b.r.lastBattleDate||b.r.memory?.lastMission||"").localeCompare(String(a.r.lastBattleDate||a.r.memory?.lastMission||""))).forEach(x=>fallenRoot.appendChild(makeCard(x.r,x.campaignLabel,"KILLED IN ACTION","fallen")));
 rollRoot.innerHTML="";if(!records.length)empty(rollRoot,"No personnel have been deployed yet. The roll of service will grow as your campaign and custom battles progress.");else records.forEach(x=>rollRoot.appendChild(makeCard(x.r,x.campaignLabel,x.r.dead?"KILLED IN ACTION":x.r.rest?"WOUNDED / RESTING":"ACTIVE","service")));
}
// Mobile Safari-safe title-screen navigation. Keep both native click and pointer/touch activation.
function enterTheatre(){try{showScreen("mainMenu");}catch(err){console.error("IRON LINE navigation error:",err);}}
