(() => {
"use strict";
const $ = id => document.getElementById(id);
const lang = () => window.IRON_LINE_I18N?.getLanguage?.() || localStorage.getItem("ironLineLang") || "en";
const t = (en, zh) => lang() === "zh" ? zh : en;
const KEY = "ironline-conquest-v1";
const SECTORS = [
 {id:"hq",name:"Ironhold HQ",zh:"鐵堡總部",x:1,y:2,type:"hq",owner:"player",income:0,terrain:"mountain-pass",reward:0,enemy:"Garrison"},
 {id:"ridge",name:"North Ridge",zh:"北嶺",x:2,y:1,type:"highland",owner:"neutral",income:18,terrain:"mountain-pass",reward:120,enemy:"Light infantry"},
 {id:"relay",name:"Relay Station",zh:"中繼站",x:2,y:2,type:"signal",owner:"neutral",income:24,terrain:"forest-road",reward:140,enemy:"Recon + rifle"},
 {id:"crossing",name:"Pine Crossing",zh:"松林渡口",x:2,y:3,type:"crossing",owner:"neutral",income:18,terrain:"forest-road",reward:120,enemy:"Rifle + MG"},
 {id:"quarry",name:"Old Quarry",zh:"舊採石場",x:3,y:1,type:"quarry",owner:"neutral",income:22,terrain:"mountain-pass",reward:140,enemy:"Rifle + engineers"},
 {id:"depot",name:"Central Depot",zh:"中央補給庫",x:3,y:2,type:"depot",owner:"neutral",income:42,terrain:"river-industrial",reward:220,enemy:"MG + armour"},
 {id:"market",name:"South Market",zh:"南方市集",x:3,y:3,type:"urban",owner:"neutral",income:20,terrain:"desert-outpost",reward:130,enemy:"Urban infantry"},
 {id:"foundry",name:"Grey Foundry",zh:"灰燼鑄造廠",x:4,y:1,type:"factory",owner:"neutral",income:48,terrain:"river-industrial",reward:240,enemy:"Armour + infantry"},
 {id:"airfield",name:"West Airfield",zh:"西部機場",x:4,y:2,type:"airfield",owner:"neutral",income:38,terrain:"kharkiv",reward:210,enemy:"Recon + mechanised"},
 {id:"causeway",name:"Stone Causeway",zh:"石堤",x:4,y:3,type:"causeway",owner:"neutral",income:24,terrain:"river-industrial",reward:150,enemy:"Defensive infantry"},
 {id:"port",name:"Ashen Port",zh:"灰港",x:5,y:2,type:"port",owner:"enemy",income:54,terrain:"river-industrial",reward:260,enemy:"Armour + support"},
 {id:"redoubt",name:"Redoubt HQ",zh:"堡壘總部",x:6,y:2,type:"enemy-hq",owner:"enemy",income:0,terrain:"bakhmut",reward:500,enemy:"Elite garrison"}
];
const EDGES = [[0,1],[0,2],[0,3],[1,4],[1,5],[2,5],[2,6],[3,6],[4,7],[5,7],[5,8],[6,8],[6,9],[7,8],[8,9],[8,10],[9,10],[10,11]];
const FACTIONS = [
 ["ua","Ukraine"],["ru","Russia"],["tw","Taiwan"],["cn","China"],
 ["il","Israel"],["ps","Palestinian Forces"],["ir","Iran"],["us","United States"]
];
const FactionFlag = {ua:"🇺🇦",ru:"🇷🇺",tw:"🇹🇼",cn:"🇨🇳",il:"🇮🇱",ps:"🇵🇸",ir:"🇮🇷",us:"🇺🇸"};
const FactionPools = {ua:["ru","cn","ir","us"],ru:["ua","us","tw","il"],tw:["cn","ru","us"],cn:["tw","us","ua"],il:["ps","ir","us"],ps:["il","us","ir"],ir:["us","il","ru"],us:["ir","ru","cn","ps"]};
const fresh = () => ({version:1,player:"ua",enemy:"ru",turn:1,supply:900,reserve:7,owned:["hq"],captured:[],sectors:SECTORS.map(s=>({id:s.id,owner:s.owner})),wins:0,losses:0,log:["Command established at Ironhold HQ."],defeated:false,victory:false});
let state;
try { state = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (_) { state = fresh(); }
function normalize(){
 const d=fresh(); if(!state||state.version!==1) state=d;
 state.sectors=SECTORS.map(s=>({id:s.id,owner:state.sectors?.find(x=>x.id===s.id)?.owner||s.owner}));
 state.owned=state.sectors.filter(s=>s.owner==="player").map(s=>s.id);
 state.captured=state.captured||[];state.turn=Math.max(1,state.turn||1);state.supply=Math.max(0,state.supply??900);
 state.reserve=Math.max(0,state.reserve??7);state.log=Array.isArray(state.log)?state.log.slice(-8):[];
 state.player=FACTIONS.some(f=>f[0]===state.player)?state.player:"ua";
 state.enemy=FACTIONS.some(f=>f[0]===state.enemy)?state.enemy:"ru";
}
normalize();
const owner = id => state.sectors.find(s=>s.id===id)?.owner || "neutral";
const sector = id => SECTORS.find(s=>s.id===id);
const neighbours = id => EDGES.filter(e=>e.some(n=>SECTORS[n].id===id)).map(e=>SECTORS[e[0]].id===id?SECTORS[e[1]].id:SECTORS[e[0]].id);
const adjacentToPlayer = id => neighbours(id).some(n=>owner(n)==="player");
const accessible = s => s.owner!=="player" && adjacentToPlayer(s.id);
const persist = () => localStorage.setItem(KEY,JSON.stringify(state));
function addLog(line){state.log.push("T"+state.turn+" · "+line);state.log=state.log.slice(-8);}
function setOwner(id,value){const item=state.sectors.find(s=>s.id===id);if(item)item.owner=value;state.owned=state.sectors.filter(s=>s.owner==="player").map(s=>s.id);}
function income(){return state.owned.reduce((n,id)=>n+(sector(id)?.income||0),0);}
function typeLabel(s){return ({hq:"COMMAND HQ",highland:"HIGH GROUND",signal:"SIGNALS",crossing:"CROSSING",quarry:"QUARRY",depot:"SUPPLY DEPOT",urban:"URBAN",factory:"INDUSTRY",airfield:"AIRFIELD",causeway:"CROSSING",port:"PORT", "enemy-hq":"ENEMY HQ"})[s.type]||"SECTOR";}
function render(){
 const root=$("conquestScreen");if(!root)return;
 const own=state.owned.length,enemy=state.sectors.filter(s=>s.owner==="enemy").length;
 const map=$("conquestMap");map.innerHTML="";
 const board=document.createElement("div");board.className="conquestBoard";
 const lines=document.createElementNS("http://www.w3.org/2000/svg","svg");lines.setAttribute("class","conquestLinks");lines.setAttribute("viewBox","0 0 600 300");lines.setAttribute("preserveAspectRatio","none");
 EDGES.forEach(([a,b])=>{const A=SECTORS[a],B=SECTORS[b],line=document.createElementNS("http://www.w3.org/2000/svg","line");line.setAttribute("x1",A.x*100-50);line.setAttribute("y1",A.y*100-50);line.setAttribute("x2",B.x*100-50);line.setAttribute("y2",B.y*100-50);line.setAttribute("class",owner(A.id)==="player"&&owner(B.id)==="player"?"ownedLink":"");lines.appendChild(line)});
 board.appendChild(lines);
 SECTORS.forEach(s=>{
  const o=owner(s.id),can=accessible(s),b=document.createElement("button");b.type="button";
  b.className="conquestSector "+o+(can?" available":"")+(s.type==="hq"||s.type==="enemy-hq"?" headquarters":"");
  b.style.gridColumn=s.x;b.style.gridRow=s.y;b.disabled=!(can&&!state.victory&&!state.defeated);
  const icon=s.type==="hq"?"⌂":s.type==="enemy-hq"?"◆":s.type==="factory"?"⚙":s.type==="port"?"⚓":s.type==="depot"?"▣":s.type==="airfield"?"✈":s.type==="signal"?"⌁":s.type==="highland"?"▲":"◇";
  b.innerHTML='<span class="sectorIcon">'+icon+'</span><b>'+t(s.name,s.zh)+'</b><small>'+typeLabel(s)+'</small><em>'+(o==="player"?t("SECURED","已控制"):o==="enemy"?t("ENEMY","敵方"):can?t("ATTACK AVAILABLE","可進攻"):t("NOT CONNECTED","未接通"))+'</em>';
  b.addEventListener("click",()=>selectSector(s.id));board.appendChild(b);
 });
 map.appendChild(board);
 $("conquestStats").innerHTML=[
  [t("TURN","回合"),state.turn],[t("SUPPLY","補給"),Math.floor(state.supply)],[t("SECTORS","控制區"),own+"/12"],[t("SECTOR INCOME","每回合收入"),"+"+income()],[t("READY SQUADS","可用小隊"),state.reserve]
 ].map(([a,b])=>'<div><small>'+a+'</small><b>'+b+'</b></div>').join("");
 $("conquestFaction").textContent=(FactionFlag[state.player]||"")+" "+FACTIONS.find(f=>f[0]===state.player)[1]+"  /  "+(FactionFlag[state.enemy]||"")+" "+FACTIONS.find(f=>f[0]===state.enemy)[1];
 $("conquestLog").innerHTML=state.log.slice().reverse().map(x=>"<p>"+x+"</p>").join("");
 $("conquestOutcome").textContent=state.victory?t("VICTORY — Redoubt HQ captured. The theatre is secured.","勝利 — 已攻佔堡壘總部，戰區已經穩定。"):state.defeated?t("DEFEAT — Ironhold HQ has fallen. The campaign is over.","戰敗 — 鐵堡總部失守，戰役結束。"):t("Select a connected sector to inspect its garrison, terrain and reward.","選擇相連區域，查看敵軍駐守、地形及戰利品。");
 $("conquestRebuild").disabled=state.reserve>=12||state.supply<150||state.victory||state.defeated;
 $("conquestRebuild").textContent=t("REBUILD A SQUAD · 150 SUPPLY","重建一支小隊 · 150 補給");
 $("conquestEndTurn").disabled=state.victory||state.defeated;
}
function selectSector(id){
 const s=sector(id);if(!s||!accessible(s))return;
 const e=owner(id),difficulty=e==="enemy"?t("Fortified enemy position","敵方堅固據點"):t("Local militia / field garrison","地方民兵／野戰守軍");
 $("conquestTarget").innerHTML='<div class="targetTop"><div><small>'+t("TARGET SECTOR","目標區域")+'</small><h2>'+t(s.name,s.zh)+'</h2><p>'+typeLabel(s)+' · '+t(s.terrain.replaceAll("-"," "),"地形")+'</p></div><span class="targetReward">+'+s.reward+' SUP</span></div><div class="targetDetails"><div><small>'+t("ENEMY GARRISON","敵方駐軍")+'</small><b>'+t(s.enemy, s.enemy)+'</b><p>'+difficulty+'</p></div><div><small>'+t("TERRAIN","地形")+'</small><b>'+s.terrain.replaceAll("-"," ").toUpperCase()+'</b><p>'+t("Existing IRON LINE battlefield map","沿用 IRON LINE 現有戰場地圖")+'</p></div><div><small>'+t("SECTOR INCOME","區域收入")+'</small><b>+'+s.income+'</b><p>'+t("Supply per turn after capture","攻佔後每回合補給")+'</p></div></div>';
 const btn=$("conquestAttack");btn.disabled=state.supply<180||state.reserve<1||state.victory||state.defeated;btn.textContent=t("DEPLOY TO SECTOR →","部署至區域 →");btn.onclick=()=>launchSector(s);
 $("conquestSelected").textContent=t("SELECTED · ","已選擇 · ")+t(s.name,s.zh);
}
function enemyCounterattack(){
 const front=SECTORS.filter(s=>s.owner==="player"&&s.type!=="hq"&&neighbours(s.id).some(n=>owner(n)==="enemy"));
 if(front.length){const target=front[Math.floor(Math.random()*front.length)];setOwner(target.id,"enemy");addLog(t("Enemy counterattack retakes ","敵軍反攻奪回 ")+t(target.name,target.zh)+".");}
 else {
  const candidates=SECTORS.filter(s=>s.owner==="neutral"&&neighbours(s.id).some(n=>owner(n)==="enemy"));
  if(candidates.length){const target=candidates[Math.floor(Math.random()*candidates.length)];setOwner(target.id,"enemy");addLog(t("Enemy reserves occupy ","敵軍預備隊進駐 ")+t(target.name,target.zh)+".");}
 }
 if(neighbours("hq").filter(id=>owner(id)==="enemy").length>=2){setOwner("hq","enemy");state.defeated=true;addLog(t("Enemy forces break through to Ironhold HQ.","敵軍突破防線並攻陷鐵堡總部。"));}
}
function advanceTurn(){
 state.turn++;state.supply+=Math.max(40,income());
 if(state.turn%3===0)enemyCounterattack();
 if(owner("hq")!=="player")state.defeated=true;
 persist();render();
}
function launchSector(s){
 if(!window.IRON_LINE_CONQUEST_BRIDGE){alert("Conquest battle bridge did not load.");return}
 if(state.supply<180||state.reserve<1)return;
 state.supply-=180;state.reserve--;persist();
 addLog(t("Deploying force to ","部隊正部署至 ")+t(s.name,s.zh)+".");
 const maps={highland:"mountain-pass",signal:"forest-road",crossing:"forest-road",quarry:"mountain-pass",depot:"river-industrial",urban:"desert-outpost",factory:"river-industrial",airfield:"kharkiv",causeway:"river-industrial",port:"river-industrial","enemy-hq":"bakhmut"};
 window.IRON_LINE_CONQUEST_BRIDGE.launch({sectorId:s.id,player:state.player,enemy:state.enemy,map:maps[s.type]||"desert-outpost",supply:420,enemySupply: s.owner==="enemy"?470:340,squadLimit:state.reserve+1});
}
function onBattleEnd(result){
 const s=sector(result.sectorId);if(!s)return;
 if(result.win){
  state.wins++;setOwner(s.id,"player");state.supply+=s.reward;state.reserve=Math.min(12,state.reserve+1);window.IRON_LINE_CONQUEST_BRIDGE?.awardCoins?.(Math.max(20,Math.round(s.reward*.25)));
  addLog(t("Sector secured: ","已控制區域：")+t(s.name,s.zh)+". "+t("Supply captured: ","取得補給：")+s.reward+" · "+t("Armory coins awarded.","已獲得軍械庫代幣。"));
  if(s.type==="enemy-hq"){state.victory=true;addLog(t("Enemy HQ captured. Conquest complete.","已攻佔敵軍總部，征服戰役完成。"));}
  else advanceTurn();
 }else{
  state.losses++;const extra=result.kia>=8?1:0;state.reserve=Math.max(0,state.reserve-extra);
  addLog(t("Attack repulsed at ","進攻受挫：")+t(s.name,s.zh)+". "+t("KIA ","陣亡 ")+result.kia+".");
  advanceTurn();
 }
 persist();render();window.__IRON_LINE_CONQUEST_RETURN=true;
}
window.IRON_LINE_CONQUEST={onBattleEnd};
$("openConquest").addEventListener("click",()=>{normalize();render();$("mainMenu").style.display="none";$("conquestScreen").style.display="block";});
$("conquestBack").addEventListener("click",()=>{ $("conquestScreen").style.display="none";$("mainMenu").style.display="block";});
$("conquestRebuild").addEventListener("click",()=>{if(state.reserve>=12||state.supply<150)return;state.supply-=150;state.reserve++;addLog(t("One squad rebuilt from the reserve pool.","已從預備隊重建一支小隊。"));persist();render()});
$("conquestEndTurn").addEventListener("click",()=>{if(state.victory||state.defeated)return;addLog(t("Command passes the initiative. Supply lines resupply the force.","指揮部結束本回合，補給線開始補充物資。"));advanceTurn()});
$("conquestNew").addEventListener("click",()=>{if(!confirm(t("Start a new Conquest campaign? Current sector progress will be lost.","開始新征服戰役？目前區域進度將會清除。")))return;state=fresh();normalize();persist();render()});
$("conquestFactionPlayer").innerHTML=FACTIONS.map(f=>'<option value="'+f[0]+'">'+(FactionFlag[f[0]]||"")+' '+f[1]+'</option>').join("");
$("conquestFactionEnemy").innerHTML=FACTIONS.map(f=>'<option value="'+f[0]+'">'+(FactionFlag[f[0]]||"")+' '+f[1]+'</option>').join("");
$("conquestFactionPlayer").value=state.player;$("conquestFactionEnemy").value=state.enemy;
$("conquestFactionPlayer").addEventListener("change",e=>{state.player=e.target.value;persist();render()});
$("conquestFactionEnemy").addEventListener("change",e=>{state.enemy=e.target.value;persist();render()});
$("again").addEventListener("click",()=>{if(window.__IRON_LINE_CONQUEST_RETURN){window.__IRON_LINE_CONQUEST_RETURN=false;setTimeout(()=>{$("end").style.display="none";$("mainMenu").style.display="none";$("conquestScreen").style.display="block";render();},0)}});
render();
})();