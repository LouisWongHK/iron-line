/* IRON LINE v0.18.3 — navigation, briefings and menus. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- layered campaign interface ---------- */
const SCREEN_IDS=["landing","mainMenu","campaignHub","difficultyScreen","introScreen","briefingScreen","armoryScreen","personnelScreen","remembranceScreen","manualScreen","quickScreen","tutorialScreen","conquestScreen"];
const DIFFICULTIES={recruit:{name:"RECRUIT",desc:"More supplies and a gentler enemy presence. Learn the systems and keep the group in the fight.",supply:1.28,income:1.25,enemy:.88},regular:{name:"REGULAR",desc:"Balanced campaign pressure and baseline logistics.",supply:1,income:1,enemy:1},veteran:{name:"VETERAN",desc:"Tighter logistics and tougher enemy formations. Preparation and casualty management matter.",supply:.84,income:.82,enemy:1.12},realism:{name:"REALISM",desc:"Severe supply limits and stronger opposition. Campaign losses remain consequential.",supply:.70,income:.68,enemy:1.24}};
let selectedDifficulty="regular",selectedMission=0;
function hideScreens(){SCREEN_IDS.forEach(id=>{const e=$(id);if(e)e.style.display="none"})}
function showScreen(id){hideScreens();const target=$(id);if(!target){console.error("IRON LINE: screen not found:",id);return}target.style.display="block";if(id==="campaignHub")campMenu();if(id==="quickScreen")menu();if(id==="tutorialScreen")renderTutorial();if(id==="remembranceScreen")renderRemembrance()}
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
 selectedMission=i;const taiwan=campaignKey()==="taiwan",campaign=selectedCampaignData(),stage=campaign?.stages?.[i],stageBrief=stage?.briefing||{},template=taiwan?TAIWAN_MIS[Math.min(i,2)]:MIS[Math.min(i,2)],generic=campaign?.id!=="kyiv-2022"&&!taiwan,M=Object.assign({},template,{name:stage?.title||template.name,nameEn:stage?.title||template.nameEn,sub:campaign?.period||template.sub,subEn:campaign?.period||template.subEn,brief:stageBrief.situation?.zh||stage?.focus||template.brief,briefEn:stageBrief.situation?.en||stage?.focus||template.briefEn,stars:stageBrief.objectives?.zh||(generic?["完成階段交戰","保存部隊及傷員","保留後續任務能力"]:template.stars),starsEn:stageBrief.objectives?.en||(generic?["Complete the stage engagement","Preserve personnel and casualties","Retain capacity for follow-on tasks"]:template.starsEn)}),zh=uiText("en","zh")==="zh";
 $("briefEyebrow").textContent=taiwan?uiText("TAIWAN 2030 · FICTIONAL OPERATION · STAGE 0","台灣 2030 · 虛構行動 · 階段 0")+(i+1):campaign.id==="kyiv-2022"?uiText("UKRAINE 2022 · ROAD TO KYIV · MISSION 0","烏克蘭 2022 · 基輔之路 · 任務 0")+(i+1):campaign.period+" · "+campaign.title.toUpperCase()+" · STAGE "+(i+1);
 $("briefTitle").innerHTML=taiwan?(["COASTAL <span>WARNING</span>","URBAN <span>RESILIENCE</span>","ISLAND <span>COUNTERMOVE</span>"][i]||stage.title.toUpperCase()):campaign.id==="kyiv-2022"?(i===0?'FIRST <span>CONTACT</span>':i===1?'THE <span>IRPIN LINE</span>':'HANGAR <span>CLEARANCE</span>'):stage.title.toUpperCase();
 $("briefSub").textContent=zh?M.sub:M.subEn;$("briefSituation").textContent=zh?M.brief:M.briefEn;$("briefObjectives").textContent=(zh?M.stars:M.starsEn).join(" · ");
 const campaignPair=campaign.id==="israel-palestine-2023"?{il:"ps",ps:"il"}:campaign.id==="iran-usa-2026"?{ir:"us",us:"ir"}:null,briefPlayer=selectedCampaignFaction,briefEnemy=campaignPair?.[briefPlayer],briefFactionText=generic?((SIDES[briefPlayer]?.name||"Selected force")+" vs "+(SIDES[briefEnemy]?.name||"Opposing force")+". "+(stageBrief.force?.[zh?"zh":"en"]||"A fictional tactical detachment with a mixed force package.")):null;$("briefForce").textContent=generic?briefFactionText:taiwan?uiText("Republic of China Armed Forces against the PLA in an entirely fictional 2030 scenario. All named officers, units and events are fictional.","中華民國國軍對抗解放軍的 2030 年完全虛構情境。所有具名軍官、部隊及事件均屬虛構。"):uiText("4th Rapid Response Brigade, National Guard of Ukraine. You are a squad leader within a fictional tactical group attached to the brigade. You command multiple subordinate elements — rifle squads, machine-gun teams, engineers and anti-armour teams. Individual names and service records are fictional.","烏克蘭國民衛隊第4快速反應旅。你是隸屬於該旅虛構戰術群的分隊指揮官，指揮多個下屬單位，包括步槍班、機槍組、工兵及反裝甲組。人物姓名及服役紀錄均屬虛構。");
 $("briefNote").textContent=generic?(stageBrief.commanderNote?.[zh?"zh":"en"]||campaign.disclaimer):taiwan?uiText("Hypothetical 2030 scenario. The mission focuses on command decisions, force preservation and the protection of civilians; it is not a forecast.","2030 年假想情境。任務重點是指揮決策、保存兵力及保護平民，並非未來預測。"):campaign.id!=="kyiv-2022"?uiText("This independent campaign is inspired by: "+(campaign.historicalFocus||[]).join(", ")+". Specific squad actions and characters are fictionalised.","此獨立戰役以以下歷史戰事為背景："+(campaign.historicalFocus||[]).join("、")+"。具體小隊行動及人物均屬虛構。"):uiText(i===0?"Establish a defensible line, use reconnaissance before committing reserves, and watch for airborne troops landing behind the forward positions.":i===1?"Secure the three crossing approaches, rotate tired teams and use engineers to prepare cover. Every captured position triggers a counterattack.":"This is a fictionalised closing engagement within the 2022 historical setting. Keep the remaining force together; survival and mission completion both matter.",i===0?"建立可防守的陣線，投入預備隊前先進行偵察，並留意敵軍空降兵在前線後方著陸。":i===1?"控制三個接近地帶，輪換疲憊小隊，並利用工兵建立掩體。每奪回一處據點，都會引發敵軍反撲。":"這是 2022 年歷史背景下的虛構收尾交戰。保持剩餘兵力協同行動，生存與完成任務同樣重要。");
 if(taiwan){briefingLines=[
 ["OC","COL. LIN WEI-CHENG","ROC OPERATIONS OFFICER","Three coastal approaches are under pressure. Keep a reserve behind the line and do not commit every unit at once.","三個沿岸接近地帶均受到壓力。防線後方要保留預備隊，不要一次投入所有部隊。"],
 ["CO","LT. COL. CHEN YU-HAO","DEFENCE GROUP COMMANDER","The M1A2T is a powerful reserve, not a substitute for infantry. Protect its flanks and keep the approaches covered.","M1A2T 是重要裝甲預備力量，不能取代步兵。保護其側翼，並確保接近地帶受到掩護。"],
 ["NCO","SGT. WU CHIH-MING","INFANTRY SECTION LEADER","Watch the gaps between positions. If one team moves, another must cover it.","留意各陣地之間的空隙。一支小隊移動時，另一支必須提供掩護。"],
 ["MED","CAPT. HUANG PEI-JU","COMBAT MEDIC","Keep evacuation routes open. The people in the towns are not objectives or counters.","保留傷員後送路線。城鎮裡的平民不是任務目標，也不是統計數字。"]
 ];}else if(generic&&Array.isArray(stageBrief.radio)){briefingLines=stageBrief.radio.map(line=>[line.tag||"OPS",line.speaker||"OPERATIONS OFFICER",line.role||"COMMAND NET",line.en||"",line.zh||""]);}else if(campaign.id!=="kyiv-2022"){briefingLines=[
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
 {event:"cover",en:"DIG IN AND BUILD COVER",zh:"挖掘陣地、建立掩護",bodyEn:"Press DIG in the unit panel. The squad needs time to prepare a trench; engineers work faster. Cover reduces incoming damage, but it does not make a unit invulnerable.",bodyZh:"在部隊面板按「挖掘」。部隊需要時間建立戰壕，工兵施工較快。掩體可減少受到的傷害，但並非無敵。"},
 {event:"recon",en:"USE RECONNAISSANCE",zh:"使用戰場偵察",bodyEn:"Press RECON in the command bar. It reveals information about the next enemy wave, including possible helicopter landing lanes. Intelligence is limited.",bodyZh:"按指揮列的「偵察」，查看下一波敵軍情報，包括直升機可能降落的通道。偵察次數有限。"},
 {event:"fire",en:"CALL IN FIRE SUPPORT",zh:"呼叫炮火支援",bodyEn:"Select the artillery card, then tap a target area. Fire support costs supplies and has a cooldown. Avoid wasting shells on empty ground.",bodyZh:"選擇炮火支援卡，再點擊目標區域。炮火支援會消耗補給並有冷卻時間，不要把炮彈浪費在空地上。"},
 {event:"retreat",en:"KNOW WHEN TO RETREAT",zh:"判斷何時撤退",bodyEn:"Use RETREAT to pull a squad back toward the nearest defensive line. Preserving trained personnel can matter more than holding one position.",bodyZh:"按「撤退」讓部隊退回最近的防線。保存受過訓練的人員，有時比死守單一陣地更重要。"}
];
function renderFieldGuide(){
 const root=$("fieldGuide");if(!root||!G?.tutorial)return;
 const t=G.tutorial,zh=uiText("en","zh")==="zh",d=FIELD_GUIDE[t.step];
 root.style.display=t.active?"block":"none";if(!t.active)return;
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
function placeFieldGuide(){const root=$("fieldGuide");if(!root||!G?.tutorial?.active)return;const bar=$("cbar"),r=bar?.getBoundingClientRect(),height=160;let top=12,max=180;if(r&&r.height>0){if(r.top>window.innerHeight*.48){max=Math.max(120,Math.min(180,r.top-230));top=Math.max(190,r.top-max-8)}else{top=Math.ceil(r.bottom+8);max=Math.max(112,Math.min(180,window.innerHeight-top-150))}}root.style.top=top+"px";root.style.bottom="auto";root.style.left="8px";root.style.right="8px";root.style.width="auto";root.style.maxHeight=max+"px";}
function highlightFieldGuideTarget(){document.querySelectorAll(".tutGlow").forEach(e=>e.classList.remove("tutGlow"));if(!G?.tutorial?.active)return;const event=FIELD_GUIDE[G.tutorial.step]?.event;let target=null;const buttons=[...document.querySelectorAll("#cbar button,#sel button,#cards button")];if(event==="deploy")target=document.querySelector("#cards button:not(:disabled)");else if(event==="start")target=buttons.find(b=>/START|開戰/.test(b.textContent));else if(event==="select")target=$("c");else if(event==="advance")target=buttons.find(b=>/GO|ADVANCE|前進/.test(b.textContent));else if(event==="hold")target=buttons.find(b=>/HOLD|堅守/.test(b.textContent));else if(event==="cover")target=buttons.find(b=>/DIG|挖掘/.test(b.textContent));else if(event==="recon")target=buttons.find(b=>/RECON|偵察/.test(b.textContent));else if(event==="fire")target=document.querySelector("#cards button:last-child")||$("c");else if(event==="retreat")target=buttons.find(b=>/RETREAT|撤退/.test(b.textContent));target?.classList.add("tutGlow");}
window.addEventListener("resize",placeFieldGuide);
function fieldGuideEvent(event){
 if(!G?.tutorial?.active)return;const t=G.tutorial,expected=FIELD_GUIDE[t.step]?.event;if(expected!==event)return;
 t.step++;
 if(t.step>=FIELD_GUIDE.length){t.active=false;localStorage.setItem("ironLineLiveTutorialComplete","1");toast(uiText("FIELD SCHOOL COMPLETE · YOU ARE IN COMMAND","新兵訓練完成 · 現在由你指揮"),2600)}
 renderFieldGuide();
}
let tutorialStageIndex=0,tutorialLessonIndex=0;
function renderTutorial(){
 const data=window.IRON_LINE_DATA?.campaigns?.tutorial,root=$("tutorialContent");if(!root)return;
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
function renderArmory(){const root=$("armoryStore");if(!root)return;const faction=armoryFaction,side=SIDES[faction],owned=new Set(save.own),activeLoadout=loadoutFor(faction),assignments=ASSIGNMENTS[faction]||[],active=assignments.find(a=>a[0]===(save.assignments[faction]||assignments[0]?.[0]));root.innerHTML='<div class="armoryEconomy"><b>DEMO COINS · '+save.coins+'</b><small>Unlocks are shared across factions; Demo Coin prices follow the selected nation’s procurement modifier. Earn funds after battles and configure up to 10 unit or support slots per faction.</small></div><div class="armoryFaction">'+Object.entries(SIDES).map(([k,s])=>'<button data-af="'+k+'" class="'+(k===faction?'on':'')+'">'+s.name+'</button>').join('')+'</div><h2>UNIT UNLOCKS</h2><div class="armoryGrid">'+KEYS.filter(k=>hasUnit(side,k)).map(k=>{const price=unitUnlockPrice(faction,k);return '<article class="armoryItem"><b>'+unitTypeMark(k)+' '+unitDisplayName(side,k)+'</b><small>'+k.toUpperCase()+'</small><button data-buy="'+k+'" '+(owned.has(k)||save.coins<price?'disabled':'')+'>'+(owned.has(k)?'UNLOCKED':'BUY · '+price+' COINS')+'</button></article>'}).join('')+'</div><h2>ACTIVE LOADOUT · '+activeLoadout.length+' / 10</h2><div id="armoryLoadout" class="loadoutGrid"></div><h2>FORMATION SPECIALISATION</h2><div class="assignmentGrid">'+assignments.map(a=>'<button data-assign="'+a[0]+'" class="assignmentChoice '+(active&&active[0]===a[0]?'on':'')+'"><b>'+a[1]+'</b><small>'+a[2]+'</small></button>').join('')+'</div><p class="setupHint">Formation bonuses are gameplay abstractions, not real-world performance claims.</p>';root.querySelectorAll('[data-af]').forEach(b=>b.onclick=()=>{armoryFaction=b.dataset.af;renderArmory()});root.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const k=b.dataset.buy,price=unitUnlockPrice(armoryFaction,k);if(save.own.includes(k)||save.coins<price)return;save.coins-=price;save.own.push(k);persist();renderArmory()});const loadoutRoot=root.querySelector("#armoryLoadout"),items=KEYS.filter(k=>hasUnit(side,k)&&owned.has(k)).map(k=>({k,name:unitDisplayName(side,k)}));side.fire.forEach((name,i)=>items.push({k:"fire"+i,name}));items.forEach(item=>{const b=document.createElement("button");b.className="loadoutChoice"+(activeLoadout.includes(item.k)?" on":"");const art=document.createElement("canvas");art.width=72;art.height=46;art.getContext("2d").drawImage(icon(faction,item.k,72,46),0,0);const copy=document.createElement("span");copy.innerHTML="<b>"+item.name+"</b><small>"+item.k.toUpperCase()+"</small>";b.append(art,copy);b.onclick=()=>{const a=loadoutFor(faction);if(a.includes(item.k))setLoadoutFor(faction,a.filter(x=>x!==item.k));else if(a.length<10)setLoadoutFor(faction,a.concat(item.k));else toast("LOADOUT LIMIT · 10 SLOTS",1400);renderArmory()};loadoutRoot.appendChild(b)});root.querySelectorAll('[data-assign]').forEach(b=>b.onclick=()=>{save.assignments[faction]=b.dataset.assign;persist();renderArmory()})}
function renderBarracks(){const C=campSave(),el=$("barracksContent");if(!el)return;const zh=window.IRON_LINE_I18N?.getLanguage?.()==="zh";const t=(en,z)=>zh?z:en;
 const threshold=[0,0,3,7,12,18],profiles=UNIT_KEYS.map(k=>{const d=UNIT_DEVELOPMENT[k],r=unitRecord(C,k),next=threshold[Math.min(5,(r.level||1)+1)]||18,prev=threshold[r.level||1]||0,pct=r.level>=5?100:Math.round(((r.xp-prev)/Math.max(1,next-prev))*100),roleZh={rifle:"機動步兵",mg:"持續火力",eng:"野戰工程",atgm:"反裝甲導彈",rpg:"火箭筒組",drone:"FPV 無人系統",babayaga:"重型無人機",hkvol:"香港志願偵察組",tos:"重型火箭炮",sniper:"偵察及精確射擊",apc:"裝甲運兵車",tank2:"次級戰車",spg:"自走砲",ifv:"步兵戰車",tank:"主戰車"},descZh={warheadDrill:"彈頭選擇訓練",sightKit:"發射器瞄具套件",displaceDrill:"發射後轉移陣地",nightFlight:"夜間飛行訓練",payloadRig:"重型任務載荷",secureLink:"抗干擾控制鏈路",fieldObservation:"野外觀測訓練",commsKit:"加密通訊套件",spotterDrill:"觀測手／射手訓練",crewDrill:"乘員資格訓練",thermalSight:"熱像觀瞄套件",batteryCoord:"火力協同訓練",marksmanship:"戰鬥準確度 +5%",combatRig:"大型裝備改良：戰場上可見背心及頭盔外觀變化",fireteam:"壓制恢復速度 +12%",gunner:"射擊準確度 +6%",tripodKit:"大型裝備改良：增加支援裝備外觀",sustained:"射速 +8%",fieldcraft:"壓制恢復速度 +12%",breachKit:"大型裝備改良：增加工兵裝備外觀",minecraft:"改善工程及佈雷作業",missileDrill:"發射器準確度 +6%",opticKit:"大型裝備改良：增加瞄具及負載裝備外觀",reloadDrill:"壓制恢復速度 +8%",flightSchool:"無人機操作準確度 +5%",payloadKit:"大型裝備改良：增加操作員裝備外觀",dataLink:"無人機傷害 +8%",observation:"射擊準確度 +6%",ghillieKit:"大型裝備改良：增加偽裝外觀",precision:"壓制恢復速度 +8%"};const upgrades=d.upgrades.map(([id,name,desc,level,cost])=>{const owned=(r.upgrades||[]).includes(id),locked=r.level<level,disabled=owned||locked||C.requisition<cost;return '<button class="barracksUpgrade '+(owned?'owned':'')+'" data-unit="'+k+'" data-upgrade="'+id+'" '+(disabled?'disabled':'')+'><b>'+t(name,({marksmanship:"射擊訓練",combatRig:"模組化戰鬥裝備",fireteam:"小隊協同",gunner:"機槍手資格訓練",tripodKit:"腳架及瞄具套件",sustained:"持續火力訓練",fieldcraft:"野戰技能訓練",breachKit:"工兵裝備套件",minecraft:"爆破程序",missileDrill:"反裝甲導彈訓練",opticKit:"先進瞄具及背帶",reloadDrill:"重新裝填及轉移陣地",flightSchool:"無人機飛行訓練",payloadKit:"任務載荷套件",dataLink:"抗干擾數據鏈",observation:"觀測訓練",ghillieKit:"偽裝及瞄具套件",precision:"精確射擊"})[id]||name)+'</b><small>'+t(desc,descZh[id]||desc)+'</small><em>'+(owned?t("INSTALLED","已裝備"):locked?t("REQUIRES LEVEL ","需要等級 ")+level:t("COST ","消耗 ") + cost+" RP")+'</em></button>'}).join("");
 return '<article class="barracksUnit"><header><div><small>'+t(d.role,roleZh[k]||d.role)+'</small><h3>'+t(d.name,({rifle:"步槍班",mg:"機槍組",eng:"戰鬥工兵組",atgm:"反裝甲導彈組",rpg:"火箭筒組",drone:"FPV 無人機組",babayaga:"Baba Yaga 重型無人機組",hkvol:"香港志願偵察組",tos:"TOS-1A 溫壓火箭炮",sniper:"偵察／精確射手組",apc:"裝甲運兵車",tank2:"次級戰車",spg:"自走砲",ifv:"步兵戰車",tank:"主戰車"})[k])+'</h3></div><strong>LVL '+r.level+'</strong></header>'+(r.level>=5?'<div class="unitDoctrine elite">'+t("ELITE CADRE · +3% ACCURACY / DAMAGE","精銳骨幹 · 準確度／傷害 +3%")+"</div>":r.level>=4?'<div class="unitDoctrine veteran">'+t("VETERAN CADRE · +5% RESILIENCE","老兵骨幹 · 抗壓能力 +5%")+"</div>":"") +'<div class="unitXp"><span>'+r.xp+' XP</span><span>'+(r.level>=5?t("MAX LEVEL","最高等級"):t("NEXT LEVEL","下一級"))+'</span><i><b style="width:'+pct+'%"></b></i></div><div class="barracksUpgrades">'+upgrades+'</div></article>'}).join("");
 el.innerHTML='<div class="barracksTop"><div><small>'+t("UNIT DEVELOPMENT","部隊訓練與發展")+'</small><b>'+t("REQUISITION","軍需點數")+': '+C.requisition+' RP</b></div><p>'+t("Units gain experience through campaign deployments. Unlock upgrades as they level up. Major equipment refits also change soldier sprites in battle.","各部隊會在戰役部署中累積經驗。升級後解鎖裝備及訓練。大型裝備改良亦會改變戰場上士兵的外觀。")+'</p></div>'+profiles;
 el.querySelectorAll("[data-upgrade]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.unit,id=b.dataset.upgrade,d=UNIT_DEVELOPMENT[k],opt=d.upgrades.find(x=>x[0]===id),r=unitRecord(C,k);if(!opt||r.level<opt[3]||r.upgrades.includes(id)||C.requisition<opt[4])return;C.requisition-=opt[4];r.upgrades.push(id);persist();renderBarracks()}));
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
 const data=window.IRON_LINE_DATA?.campaigns,allCampaigns=[...(data?.ukraineCampaigns||[]),data?.taiwanCampaign,data?.israelPalestineCampaign,data?.iranUsaCampaign].filter(Boolean),records=[],mvps=[];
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
