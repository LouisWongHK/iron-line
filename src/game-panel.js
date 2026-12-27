/* IRON LINE v0.18.3 — command panels and upgrades. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- panel ---------- */
const FIELD_UPGRADES={
 supply:{name:"Improved Logistics",desc:"+25% supply income",cost:1,apply:P=>{P.up.supply=1}},
 rations:{name:"Field Rations",desc:"+15 current morale",cost:1,apply:P=>{P.morale=Math.min(100,P.morale+15);P.up.rations=1}},
 reserve:{name:"Emergency Reserves",desc:"+300 immediate supplies",cost:1,apply:P=>{P.sup+=300;P.up.reserve=1}},
 cover:{name:"Field Fortification",desc:"25% less damage in cover",cost:2,apply:P=>{P.up.cover=1}}
};
const UNIT_UPGRADES={
 rifleAccuracy:{name:"Combat Marksmanship",desc:"Rifle infantry accuracy +12%",unit:"Rifle Infantry",cost:1},
 rifleOptics:{name:"Rifle Optics",desc:"Rifle infantry effective range +15%",unit:"Rifle Infantry",cost:2},
 rifleSmoke:{name:"Smoke Grenades",desc:"Rifle infantry gains a tactical smoke order",unit:"Rifle Infantry",cost:2},
 mgBarrel:{name:"Sustained-Fire Kit",desc:"Machine-gun team fire rate +12%",unit:"Machine Gun Team",cost:2},
 armor:{name:"Armour Protection Kit",desc:"New vehicles gain +30% health",unit:"Armoured Units",cost:2},
 optics:{name:"Thermal / Enhanced Optics",desc:"All friendly units deal +18% damage",unit:"All Units",cost:3},
 combinedArmsDrill:{name:"Combined-Arms Combat Drills",desc:"All friendly units gain +8% accuracy and recover suppression 10% faster",unit:"All Units",cost:3},
 grenadeTraining:{name:"Infantry Grenade Drills",desc:"All infantry and specialist teams reduce fragmentation grenade cooldown by 20%",unit:"All Units",cost:2},
 smokeTraining:{name:"Smoke Discipline",desc:"All infantry and specialist teams increase smoke grenade radius by 17%",unit:"All Units",cost:1}
};
const UNIT_UPGRADE_IDS=new Set(Object.keys(UNIT_UPGRADES));
const UPGRADE_ZH={
 supply:["改善後勤","補給收入 +25%"],rations:["野戰口糧","目前士氣 +15"],reserve:["緊急儲備","即時增加 300 補給"],cover:["野戰工事","在掩體內承受傷害減少 25%"],
 rifleAccuracy:["戰鬥射擊訓練","步槍兵準確度 +12%"],rifleOptics:["步槍瞄具","步槍兵有效射程 +15%"],rifleSmoke:["煙霧彈","解鎖步槍班煙霧彈命令"],mgBarrel:["持續火力套件","機槍組射速 +12%"],armor:["裝甲防護套件","新部署載具生命值 +30%"],optics:["強化瞄具","全軍傷害 +18%"],combinedArmsDrill:["協同作戰訓練","全軍準確度 +8%，壓制恢復速度 +10%"],grenadeTraining:["步兵手榴彈訓練","全軍步兵及專業小隊手榴彈冷卻縮短 20%"],smokeTraining:["煙幕運用訓練","全軍步兵及專業小隊煙霧範圍增加 17%"]
};
function upgradeRows(kind){
 const loaded=window.IRON_LINE_CATALOG?.upgrades?.[kind];
 if(Array.isArray(loaded)&&loaded.length)return loaded.filter(o=>o&&typeof o.id==="string"&&Number.isFinite(Number(o.cost)));
 const fallback=kind==="field"?FIELD_UPGRADES:UNIT_UPGRADES;
 return Object.entries(fallback).map(([id,o])=>({id,name:o.name,description:o.desc,cost:o.cost,...(kind==="unit"?{unit:o.unit}:{})}));
}
function upgradeLabel(row,field){
 const pair=UPGRADE_ZH[row.id];
 if(field==="name"&&pair)return uiText(row.name,pair[0]);
 if(field==="description"&&pair)return uiText(row.description,pair[1]);
 return String(row[field]??"");
}
function escapeUpgradeHTML(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
function applyUnitUpgrade(P,id){if(!UNIT_UPGRADE_IDS.has(id))return false;P.up[id]=1;return true}
function throwFrag(u){if(!u||u.K.armor||(u.fragCd||0)>0)return false;const foes=G.U.filter(o=>o.p!==u.p&&!o.K.armor&&o.lane===u.lane).flatMap(o=>o.m.filter(m=>m.hp>0).map(m=>({m,d:Math.abs(m.x-u.x)}))).filter(x=>x.d<=17).sort((a,b)=>a.d-b.d);if(!foes.length)return false;const target=foes[0].m;G.bombs.push({x:target.x,y:target.y,t:.82,r:3.2,d:68,p:u.p,grenade:true});u.fragCd=G.P[u.p].up.grenadeTraining?16:20;toast(uiText("FRAGMENTATION GRENADE!","投擲破片手榴彈！"),850);panel();return true}
function throwSmoke(u){if(!u||u.K.armor||(u.smokeCd||0)>0)return false;const x=clamp(u.x+G.P[u.p].dir*2,4,LEN-4),y=LANES[u.lane],radius=G.P[u.p].up.smokeTraining?10.5:9;G.smokeZones=G.smokeZones||[];G.smokeZones.push({x,y,r:radius,t:18});for(let n=0;n<24;n++)smoke(x+(R()-.5)*6,y+(R()-.5)*2,.2+R()*1.8,2+R()*2,4+R()*4,"#77766c",.6);u.smokeCd=G.P[u.p].up.smokeTraining?25:30;toast(uiText("SMOKE SCREEN DEPLOYED","已施放煙幕"),1000);panel();return true}
function playerCanCommand(u){return !!(u&&G&&u.p===G.me&&!(G.mode==="duo"&&u.aiControlled))}
function panel(){const el=$("sel");if(!G)return;let u=G.U.find(u=>u.id===G.sel);el.innerHTML="";if(u&&!playerCanCommand(u)){G.sel=null;u=null}
 const div=(c,t)=>{const d=document.createElement("div");d.className=c;d.textContent=t;el.appendChild(d);return d};
 if(!u){div("nm",uiText("Select a squad","選擇部隊"));div("wp",uiText("Tap a squad to see its weapons and give orders.","點選部隊以查看裝備及下達命令"));return}
 const P=G.P[u.p],names={rifle:["Infantry squad","步槍班"],mg:["Heavy gun team","重機槍組"],eng:["Sapper section","戰鬥工兵組"],at:["Javelin team","標槍反裝甲組"],drone:["FPV crew","FPV 無人機組"],sniper:["Sniper pair","狙擊手組"],ifv:["Infantry fighting vehicle","步兵戰車"],tank:["Main battle tank","主戰車"]},coverNames={trench:["Trench","戰壕"],bags:["Sandbags","沙包掩體"],wall:["Ruined wall","殘垣牆壁"],ruin:["Collapsed building","倒塌建築"],logs:["Log barricade","木材路障"],crater:["Shell crater","彈坑"],teeth:["Concrete blocks","混凝土障礙物"]};
 const base=names[u.k]?uiText(...names[u.k]):unitDisplayName(P.D,u.k),cover=u.cover?(coverNames[u.cover.type]?uiText(...coverNames[u.cover.type]):COVER[u.cover.type].n):"",repairTarget=u.repairTarget?G.U.find(o=>o.id===u.repairTarget):null,repairVehicle=repairTarget?.m.find(m=>m.veh&&m.hp>0);
 div("nm",base+(cover?" · "+cover:u.repairTarget?" · "+uiText(u.repairPause==="SUPPLY"?"Waiting for supplies":u.repairPause==="THREAT"?"Repair paused · enemy nearby":u.repairPause==="SUPPRESSED"?"Repair paused · under fire":u.repairPause==="MOVING"?"Moving to repair vehicle":"Repairing vehicle",u.repairPause==="SUPPLY"?"等待補給":u.repairPause==="THREAT"?"敵軍接近 · 暫停維修":u.repairPause==="SUPPRESSED"?"遭受壓制 · 暫停維修":u.repairPause==="MOVING"?"前往維修載具":"維修裝甲載具"):u.dig?" · "+uiText("Digging","挖掘陣地中"):u.lay?" · "+uiText("Laying mines","佈設地雷中"):""));
 if(!u.K.armor&&u.m.filter(m=>m.hp>0).length<(u.initialPersonnel||u.m.length)&&u.reinforceState){const states={WORKING:["MECH REPLENISHMENT","機械化補充中"],SUPPLY:["WAITING FOR SUPPLIES","等待補給"],THREAT:["ENEMY NEARBY · REPLENISHMENT PAUSED","敵軍接近 · 暫停補充"],RANGE:["MOVE CLOSER TO APC / IFV","靠近運兵車／步戰車"],VEHICLE:["VEHICLE TOO DAMAGED","載具受損過重"],CAPACITY:["TRANSPORT CAPACITY USED","運兵載具容量已用盡"],COMPLETE:["REINFORCEMENT ARRIVED","補充兵員已抵達"]},label=states[u.reinforceState]||["MECH REPLENISHMENT","機械化補充中"];div("wp",uiText(label[0],label[1])+" · "+u.m.filter(m=>m.hp>0).length+"/"+(u.initialPersonnel||u.m.length)+" · "+Math.floor((u.reinforceProgress||0)/7*100)+"%")};
 const vehicleCondition=repairVehicle?repairVehicle.hp/Math.max(1,repairVehicle.max):0,conditionText=vehicleCondition>.75?uiText("LIGHT DAMAGE","輕微受損"):vehicleCondition>.45?uiText("DAMAGED","已受損"):vehicleCondition>.2?uiText("HEAVY DAMAGE","嚴重受損"):uiText("CRITICAL DAMAGE","瀕臨摧毀");
 const repairState=u.repairPause==="SUPPLY"?uiText(" · WAITING FOR SUPPLIES"," · 等待補給"):u.repairPause==="THREAT"?uiText(" · ENEMY NEARBY · REPAIR PAUSED"," · 敵軍接近 · 暫停維修"):u.repairPause==="SUPPRESSED"?uiText(" · UNDER FIRE · REPAIR PAUSED"," · 遭受壓制 · 暫停維修"):u.repairPause==="MOVING"?uiText(" · MOVING TO VEHICLE"," · 前往載具"):repairVehicle?uiText(" · ENGINEERS WORKING"," · 工兵維修中"):"";const wp=div("wp",repairVehicle?uiText("REPAIR TARGET · ","維修目標 · ")+(repairVehicle.veh||"vehicle").toUpperCase()+" · "+conditionText+repairState:u.K.armor?uiText("Main gun + coaxial machine gun","主炮＋同軸機槍"):u.m.map(m=>m.label).join(" · "));
 if(repairVehicle){const track=document.createElement("div"),fill=document.createElement("div");track.style.cssText="height:5px;background:#393b36;border-radius:4px;overflow:hidden;margin-top:6px";fill.style.cssText="height:100%;width:"+Math.round(vehicleCondition*100)+"%;background:"+(vehicleCondition<.25?"#c34d3f":vehicleCondition<.5?"#d49b43":"#8caa78")+";transition:width .2s";track.appendChild(fill);wp.appendChild(track)}
 const a=div("acts",""),btn=(t,f,on,off)=>{const b=document.createElement("button");b.textContent=t;if(on)b.className="on";if(off)b.disabled=true;b.onclick=f;a.appendChild(b)};
 btn(uiText("▶ Go","▶ 前進"),()=>advance(u),!u.cover&&u.order==="adv"&&!u.charge);
 btn(uiText("■ Hold","■ 堅守"),()=>{u.repairTarget=null;u.repairPause=null;u.repairNoSupply=false;window.IRON_LINE_SQUAD_AI?.setMode(u,"hold");u.order="hold";u.retreatX=null;u.retreatCover=null;panel();if(G.camp&&u.p===0)fieldGuideEvent("hold")},u.order==="hold"&&!u.dig&&!u.lay);
 if(!u.K.armor){if(u.k==="eng")btn(u.repairTarget?uiText("✕ CANCEL REPAIR","✕ 取消維修"):uiText("🔧 REPAIR VEHICLE","🔧 維修裝甲載具"),()=>{if(u.repairTarget){u.repairTarget=null;u.repairPause=null;u.repairNoSupply=false;u.order="hold";toast(uiText("REPAIR ORDER CANCELLED","已取消維修命令"),900)}else{const candidates=G.U.filter(o=>o.p===u.p&&o.K.armor&&o.lane===u.lane&&o.m.some(m=>m.veh&&m.hp>0&&m.hp<m.max-1)&&!G.U.some(e=>e!==u&&e.p===u.p&&e.repairTarget===o.id)).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x)),target=candidates[0];if(!target||Math.abs(target.x-u.x)>70){toast(uiText("NO DAMAGED FRIENDLY VEHICLE NEARBY IN THIS LANE","同一戰線附近沒有可維修的受損友軍裝甲載具"),1500)}else{u.repairTarget=target.id;u.order="repair";u.cover=null;target.order="hold";target.retreatX=null;toast(uiText("ENGINEERS MOVING TO REPAIR "+unitDisplayName(P.D,target.k).toUpperCase(),"工兵正前往維修"+unitDisplayName(P.D,target.k)),1500)}}panel()},!!u.repairTarget);
  btn(uiText("⛏ Dig","⛏ 挖掘"),()=>{startDig(u);if(G.camp&&G.deploy)instantWork(u);panel()},!!u.dig,!!u.cover);
  if(u.k==="eng")btn(uiText("✸ Mines ","✸ 地雷 ")+u.mines,()=>{startMines(u);if(G.camp&&G.deploy)instantWork(u);panel()},!!u.lay,!u.mines);
  btn(uiText("» Charge","» 衝鋒"),()=>{u.charge=!u.charge;if(u.charge)advance(u);else panel()},u.charge);
  if(u.k==="rpg"){const ammo=document.createElement("small"),thermo=P.key==="ru"||P.key==="cn";ammo.textContent=thermo?uiText("FIXED AMMO · THERMOBARIC · ANTI-INFANTRY","固定彈藥 · 溫壓彈 · 反步兵"):uiText("FIXED AMMO · ANTI-ARMOUR","固定彈藥 · 反裝甲");a.appendChild(ammo)}
  const nearbyEnemy=G.U.some(o=>o.p!==u.p&&o.lane===u.lane&&o.m.some(m=>m.hp>0&&Math.abs(m.x-u.x)<=17));
  btn(uiText("✹ FRAG GRENADE","✹ 破片手榴彈"),()=>throwFrag(u),false,!nearbyEnemy||(u.fragCd||0)>0);
  btn(uiText("▧ SMOKE GRENADE","▧ 煙霧彈"),()=>throwSmoke(u),false,(u.smokeCd||0)>0);
 }
 btn(uiText("↙ RETREAT","↙ 撤退"),()=>{cancelWork(u);u.repairTarget=null;u.repairPause=null;u.repairNoSupply=false;const dir=P.dir;const lines=G.covers.filter(c=>c.lane===u.lane&&c.x*dir<u.x*dir-1).sort((a,b)=>(a.x-b.x)*dir);const line=lines[0]||null;u.cover=null;u.skip.clear();u.charge=false;u.retreatCover=line;u.retreatX=line?line.x-dir*(line.type==="trench"?.1:1.7):(dir>0?8:LEN-8);u.order="retreat";panel();if(G.camp&&G.M.id===0&&u.p===0)fieldGuideEvent("retreat")},u.order==="retreat");
}
function upgrades(){const el=$("upg"),P=G.P[G.me];el.innerHTML="";if(G.camp){el.innerHTML='<div class="upgradeHead"><b>'+uiText("CAMPAIGN DEVELOPMENT","戰役部隊發展")+'</b></div><p>'+uiText("Campaign upgrades are persistent and managed at HQ between missions. Return to the Barracks to spend requisition on unit training and equipment.","戰役升級會永久保存，並於任務之間在總部軍營進行。請返回軍營使用軍需點數訓練部隊及改善裝備。")+"</p>";const close=document.createElement("button");close.className="upgradeClose";close.textContent=uiText("RETURN TO BATTLE","返回戰場");close.onclick=()=>{el.style.display="none"};el.appendChild(close);el.style.display="grid";return;}
 const head=document.createElement("div");head.className="upgradeHead";head.innerHTML='<b>'+uiText("CUSTOM BATTLE REQUISITIONS","自訂戰鬥臨時徵用升級")+'</b><span>'+uiText("POINTS · RESET AFTER THIS BATTLE: ","點數 · 戰鬥結束後重設：")+P.pts+'</span>';el.appendChild(head);
 const grid=document.createElement("div");grid.className="upgradeGrid";el.appendChild(grid);
 const group=(title,sub)=>{const box=document.createElement("section");box.className="upgradeGroup";box.innerHTML='<h3>'+title+'</h3><p>'+sub+'</p>';grid.appendChild(box);return box};
 const field=group(uiText("FIELD UPGRADES","全軍升級"),uiText("Force-wide logistics, morale and defensive capability","改善全軍後勤、士氣及防禦能力"));
 const globalUnits=group(uiText("GLOBAL UNIT UPGRADES","全軍單位升級"),uiText("Applied to every friendly squad and vehicle, including units deployed later","同時作用於所有友軍步兵、專業小隊及裝甲車，包括其後部署的單位"));const units=group(uiText("SPECIALIST UPGRADES","專業兵種升級"),uiText("Focused improvements for selected unit classes","針對特定兵種的專項強化"));
 const add=(box,row,isField)=>{
  const k=row.id,cost=Math.max(0,Number(row.cost)||0),owned=!!P.up[k],name=upgradeLabel(row,"name"),desc=upgradeLabel(row,"description");
  const target=isField?"FORCE-WIDE":({rifle:"Rifle Infantry",mg:"Machine-Gun Team",armoured:"Armoured Units",all:"All Units"}[row.unit]||row.unit||"UNIT");
  const b=document.createElement("button");b.className="upgradeCard"+(owned?" purchased":"");b.disabled=!P.pts||owned||P.pts<cost;
  b.innerHTML='<span class="upgradeName">'+escapeUpgradeHTML(name)+'</span><span class="upgradeDesc">'+escapeUpgradeHTML(desc)+'</span><span class="upgradeMeta">'+escapeUpgradeHTML(target)+' · COST '+cost+'</span><span class="upgradeState">'+(owned?"INSTALLED":"PURCHASE")+'</span>';
  b.onclick=()=>{if(P.pts<cost||P.up[k])return;if(isField){const effect=FIELD_UPGRADES[k]?.apply;if(!effect)return;effect(P)}else if(!applyUnitUpgrade(P,k))return;P.pts-=cost;upgrades();hud()};
  box.appendChild(b)
 };
 upgradeRows("field").forEach(row=>add(field,row,true));
 upgradeRows("unit").forEach(row=>add(row.unit==="all"?globalUnits:units,row,false));
 const close=document.createElement("button");close.className="upgradeClose";close.textContent=uiText("RETURN TO BATTLE","返回戰場");close.onclick=()=>{el.style.display="none"};el.appendChild(close);
 el.style.display="grid"}
window.addEventListener("ironline:dataready",()=>{if(G&&$("upg")?.style.display==="grid")upgrades()});
