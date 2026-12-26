/* IRON LINE v0.18.3 — player state and setup UI. Classic script; shares the ordered game runtime scope. */
"use strict";
const DEFAULT_LOADOUT=["rifle","assault","recon","sf","mg","eng","rpg","fire0"];
const loadoutFor=f=>Array.isArray(save.loadouts[f])?save.loadouts[f].slice(0,10):DEFAULT_LOADOUT.slice();
const setLoadoutFor=(f,a)=>{save.loadouts[f]=a.slice(0,10);persist()};
const UNIT_UNLOCK_PRICE={rifle:0,assault:0,recon:0,sf:0,mg:0,eng:0,rpg:0,atgm:0,drone:0,sniper:0,babayaga:560,scout:480,apc:450,tank2:700,spg:800,ifv:650,tank:850,tos:950,hkvol:250};
const unitUnlockPrice=(faction,k)=>Math.round((UNIT_UNLOCK_PRICE[k]??Math.max(180,KINDS[k].cost*1.8))*(SIDES[faction]?.unitPriceScale||1)*(SIDES[faction]?.unitUnlockScale?.[k]||1));
const ASSIGNMENTS={
 ua:[["rapid-response","4th Rapid Response Brigade","Cheaper infantry deployment.",{infantryCost:.88}],["93-mech","93rd Mechanized Brigade","Improved infantry accuracy and resilience.",{infantryAccuracy:.06,infantryNerve:.08}],["47-mech","47th Mechanized Brigade","Improved IFV and tank performance.",{vehicleDamage:.08,vehicleCost:.92}]],
 ru:[["motor-rifle","Motor Rifle Formation","Balanced infantry organisation.",{infantryCost:.95}],["guards-armour","Guards Armoured Group","Vehicle-focused force.",{vehicleDamage:.08,vehicleCost:.94}],["air-assault","Air Assault Detachment","More resilient mobile infantry.",{infantryNerve:.08}]],
 tw:[["coastal","Coastal Defence Command","Economical defensive infantry.",{infantryCost:.9,infantryNerve:.05}],["armour","Armoured Command","Improved vehicle performance.",{vehicleDamage:.08}],["rapid","Rapid Reaction Brigade","More accurate infantry.",{infantryAccuracy:.05}]],
 cn:[["amphibious","Amphibious Combined-Arms Group","Balanced infantry and support.",{infantryCost:.94}],["mechanised","Mechanized Group","Improved infantry accuracy.",{infantryAccuracy:.05}],["armour","Armoured Assault Group","Improved vehicle damage.",{vehicleDamage:.09}]],
 il:[["infantry","Infantry Group","Improved infantry accuracy.",{infantryAccuracy:.06}],["armour","Armoured Corps Group","Improved vehicle performance.",{vehicleDamage:.08,vehicleCost:.94}],["reserve","Reserve Mobilisation Group","Cheaper infantry and support.",{infantryCost:.9,supportCost:.94}]],
 ps:[["local","Local Defence Groups","Low-cost light infantry.",{infantryCost:.82}],["urban","Urban Resilience Group","Improved suppression resilience.",{infantryNerve:.12}],["support","Community Support Network","Cheaper support calls.",{supportCost:.82}]],
 ir:[["regular","Regular Army Formation","Balanced infantry and support.",{infantryCost:.95,supportCost:.95}],["armoured","Armoured Brigade Group","Improved vehicle performance.",{vehicleDamage:.08}],["mobile","Mobile Infantry Group","Improved infantry accuracy and resilience.",{infantryAccuracy:.04,infantryNerve:.06}]],
 us:[["airmobile","Air Mobile Task Force","Mobile infantry readiness.",{infantryAccuracy:.04,infantryNerve:.06}],["combined","Combined Arms Brigade","Balanced procurement.",{infantryCost:.96,vehicleCost:.96}],["armour","Armoured Brigade Combat Team","Improved vehicle damage.",{vehicleDamage:.09,vehicleCost:.95}]]
};
const persist=()=>{try{localStorage.setItem("ironline",JSON.stringify(save));const s=document.getElementById("saveStatus");if(s){s.textContent="SAVED";s.dataset.state="saved";s.title=uiText("Local campaign data saved","戰役資料已儲存")}}catch(e){const s=document.getElementById("saveStatus");if(s){s.textContent="SAVE FAILED";s.dataset.state="error";s.title=uiText("Could not write local save data","無法寫入本機存檔")}}};
const pick={theatre:"open",map:"hostomel",player:"ua",enemy:"ru",mode:"skirmish",ai:1,supplyIncome:"medium",assignment:"rapid-response"};
let selectedMapFilter="all";
const blankCombatStats=()=>({squadsDeployed:0,personnelCommitted:0,vehiclesDeployed:0,kia:0,wounded:0,evacuated:0,returned:0,vehiclesLost:0,vehiclesDestroyed:0,artilleryCalls:0,damageDealt:0,damageTaken:0});
const AI_LEVELS={0:{name:"CADET",desc:"Mostly infantry; rare armour and limited artillery.",cadence:5.2,supply:230,wave:50,armour:.035,artillery:.055},1:{name:"REGULAR",desc:"Occasional armour and measured fire-support calls.",cadence:3.8,supply:300,wave:42,armour:.075,artillery:.10},2:{name:"VETERAN",desc:"More frequent armour and better-timed artillery.",cadence:3.0,supply:390,wave:36,armour:.12,artillery:.15},3:{name:"ELITE",desc:"Higher chance of combined-arms pressure, without extra unit health.",cadence:2.35,supply:480,wave:31,armour:.17,artillery:.20}};
function icon(fac,k,w,h){const c=mk(w*2,h*2),g=c.getContext("2d");g.scale(2,2);const S=SIDES[fac];
 if(k[0]==="f"){const gr=g.createRadialGradient(w/2,h*.75,2,w/2,h*.7,h*.6);gr.addColorStop(0,"#ffe9a0");gr.addColorStop(.5,"#e0701f");gr.addColorStop(1,"#0000");g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle="#111";
  for(let i=0;i<(k==="fire0"?3:1);i++){g.save();g.translate(w/2+(k==="fire0"?(i-1)*13:0),h*.36+(i%2)*6);g.rotate(.5);const s=k==="fire0"?1:1.7;g.scale(s,s);poly(g,[-4,-12,4,-12,4,4,0,12,-4,4],"#3d4128");poly(g,[-4,-12,-8,-16,8,-16,4,-12],"#22241a");g.restore()}}
 else if(KINDS[k].armor){const m=w/(k==="tank"||k==="tank2"||k==="spg"?11.6:8.4),V=VEH[S.veh[k][0]],mid=(V.muzzle[0]-V.hull/2)/2;g.drawImage(vehicleSprite(VEH,S.veh[k][0],0,false,32),w/2-(7+mid)*m,h-3-4.8*m,16*m,5*m)}
 else{const list=S[k][1],s=h/82;const two=k==="rifle"?[list[2],list[0]]:[list[1],list[0]];two.forEach((m,i)=>g.drawImage(soldierSprite(fac,m.s,i?"k":"s",false,1,0,k),w*(i?.56:.3)-60*s,h+(i?3:8)-112*s,150*s,124*s))}
 return c}
function chips(el,list,cur,set){if(!el)return;el.innerHTML="";for(const [k,t,s] of list){const b=document.createElement("button");b.innerHTML="<b>"+t+"</b><small>"+s+"</small>";b.className=k===cur?"on":"";b.onclick=()=>{set(k);menu()};el.appendChild(b)}}
function factionRosterSummary(key){const side=SIDES[key];if(!side)return "";const keys=["rifle","mg","eng","rpg","atgm","drone","sniper","scout","apc","ifv","tank2","tank","spg"];return keys.filter(k=>hasUnit(side,k)).map(k=>unitDisplayName(side,k)+" ("+(KINDS[k].armor?1+" vehicle":side[k][1].length+" personnel")+")").join(" · ")||uiText("No deployable units","沒有可部署部隊")}
const FACTION_EMOJI={ua:"🇺🇦",ru:"🇷🇺",tw:"🇹🇼",cn:"🇨🇳",il:"🇮🇱",ps:"🇵🇸",ir:"🇮🇷",us:"🇺🇸"};
function factionChips(el,cur,set){
 if(!el)return;el.innerHTML="";
 for(const [key,side] of Object.entries(SIDES)){
  const b=document.createElement("button");b.type="button";b.className="factionChoice"+(key===cur?" on":"");
  const emoji=document.createElement("span");emoji.className="factionEmoji";emoji.textContent=FACTION_EMOJI[key]||"🏳️";emoji.setAttribute("aria-hidden","true");
  const copy=document.createElement("span"),name=document.createElement("b");name.textContent=side.name;copy.append(name);b.append(emoji,copy);
  b.onclick=()=>{set(key);menu()};el.appendChild(b);
 }
}
function renderBattleSummary(){const root=$("setupSummary");if(!root)return;const mode=MODES[pick.mode],ai=AI_LEVELS[pick.ai],map=MAP_PRESETS[pick.map],a=(ASSIGNMENTS[pick.player]||[]).find(x=>x[0]===pick.assignment);root.innerHTML='<div class="summaryForces"><b>'+SIDES[pick.player].name+'</b><span>VS</span><b>'+SIDES[pick.enemy].name+'</b></div><div class="summaryMeta"><span><small>MAP</small><b>'+map.name+'</b></span><span><small>THEATRE</small><b>'+THEATRES[pick.theatre].name+'</b></span><span><small>MODE</small><b>'+mode[0]+'</b></span><span><small>COMMAND</small><b>'+(pick.mode==="duo"?uiText("AI TEAM","AI隊友"):ai.name)+'</b></span><span><small>FORMATION</small><b>'+(a?.[1]||"Standard")+'</b></span><span><small>LOADOUT</small><b>'+loadoutFor(pick.player).length+' / 10</b></span></div>'}
function renderMapChoices(){
 const root=$("mMap"),filters=$("mapFilters");if(!root)return;root.innerHTML="";
 const categories=[["all","ALL MAPS"],["airfield","AIRFIELD"],["urban","URBAN"],["industrial","INDUSTRIAL"],["rural","COUNTRYSIDE"],["coastal","COASTAL / RIVER"],["desert","DESERT"]];
 if(filters){filters.innerHTML="";for(const [key,label] of categories){const b=document.createElement("button");b.type="button";b.className="mapFilter"+(selectedMapFilter===key?" on":"");b.textContent=label;b.onclick=()=>{selectedMapFilter=key;renderMapChoices()};filters.appendChild(b)}}
 const palette={airfield:"#34413d",urban:"#34383d",industrial:"#454139",rural:"#414638",coastal:"#344b4c",desert:"#695337"};
 const entries=Object.entries(MAP_PRESETS).filter(([key])=>selectedMapFilter==="all"||mapThemeFor(key)===selectedMapFilter);
 for(const [key,map] of entries){
  const theme=mapThemeFor(key),b=document.createElement("button");b.className="mapChoice"+(pick.map===key?" on":"");b.type="button";
  const preview=document.createElement("canvas");preview.width=240;preview.height=72;preview.className="mapPreview";
  const c=preview.getContext("2d");c.fillStyle=palette[theme]||"#414638";c.fillRect(0,0,240,72);
  c.strokeStyle="#a99b6338";c.lineWidth=1;for(let x=0;x<240;x+=20){c.beginPath();c.moveTo(x,0);c.lineTo(x,72);c.stroke()}
  for(let l=0;l<3;l++){const y=12+l*24;c.fillStyle="#25291f";c.fillRect(0,y-4,240,8);c.fillStyle="#a99b63";c.fillRect(0,y-1,240,2)}
  for(const [type,x,lanes] of map.rows){for(const lane of lanes){const y=12+(+lane)*24;c.fillStyle=type==="trench"?"#b9a56a":type==="teeth"?"#c5c2ad":type==="ruin"||type==="wall"?"#858477":type==="crater"?"#292a24":"#8b805a";c.fillRect(x/260*240-4,y-4,8,8)}}
  c.fillStyle="#c5a85a";for(const x of map.wires)c.fillRect(x/260*240-1,3,2,66);
  const title=document.createElement("b");title.textContent=map.name;
  b.append(preview,title);b.onclick=()=>{pick.map=key;menu()};root.appendChild(b);
 }
 if(!entries.length){root.textContent=uiText("No maps in this category yet.","此類別暫時沒有地圖。")}
}
function renderSelectedMapPreview(){
 const map=MAP_PRESETS[pick.map],canvas=$("selectedMapPreview");if(!map||!canvas)return;
 const theme=mapThemeFor(pick.map),palette={airfield:"#34413d",urban:"#34383d",industrial:"#454139",rural:"#414638",coastal:"#344b4c",desert:"#695337"},c=canvas.getContext("2d"),w=canvas.width,h=canvas.height;
 c.clearRect(0,0,w,h);c.fillStyle=palette[theme]||"#414638";c.fillRect(0,0,w,h);
 const seed=[...pick.map].reduce((n,ch)=>n+ch.charCodeAt(0),0);
 for(let i=0;i<85;i++){const x=(i*97+seed*13)%w,y=(i*53+seed*7)%h,r=8+(i%6)*5;c.fillStyle=i%3===0?"#d1c18a12":"#10170f20";c.beginPath();c.ellipse(x,y,r*1.7,r,((i%7)-3)*.12,0,Math.PI*2);c.fill()}
 c.strokeStyle="#d9d0a022";c.lineWidth=1;for(let x=0;x<w;x+=36){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=34){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
 for(let l=0;l<3;l++){const y=55+l*112;c.fillStyle="#20261e";c.fillRect(0,y-17,w,34);c.fillStyle="#b5a36c";c.fillRect(0,y-3,w,6);c.fillStyle="#d7c58b22";c.fillRect(0,y-17,w,2)}
 for(const [type,x,lanes] of map.rows){for(const lane of lanes){const y=55+(+lane)*112,px=x/260*w;c.fillStyle=type==="trench"?"#b9a56a":type==="teeth"?"#c5c2ad":type==="ruin"||type==="wall"?"#858477":type==="crater"?"#292a24":"#8b805a";c.fillRect(px-10,y-10,20,20);c.strokeStyle="#161b14";c.strokeRect(px-10,y-10,20,20)}}
 c.fillStyle="#c5a85a";for(const x of map.wires){const px=x/260*w;c.fillRect(px-2,10,4,h-20)}
 c.fillStyle="#76a9df";c.fillRect(22,18,8,8);c.fillStyle="#f1dfad";c.font="bold 15px system-ui";c.fillText("BLUE DEPLOYMENT",38,27);
 c.fillStyle="#d66d5c";c.fillRect(w-168,h-31,8,8);c.fillStyle="#f1dfad";c.fillText("RED DEPLOYMENT",w-153,h-22);
 const name=$("selectedMapName"),details=$("selectedMapDetails"),theatre=$("selectedMapTheatre"),type=$("selectedMapType"),tag=$("mapPreviewTheme");
 if(name)name.textContent=map.name;if(details)details.textContent=map.sub+" · Select this map to set the battlefield for the match.";if(theatre)theatre.textContent=THEATRES[pick.theatre]?.name||pick.theatre.toUpperCase();if(type)type.textContent=theme.toUpperCase();if(tag)tag.textContent=theme.toUpperCase()+" · TERRAIN OVERVIEW";
}
function renderLoadoutChoices(){const root=$("mLoadout");if(!root)return;const side=SIDES[pick.player],owned=new Set(save.own),loadout=loadoutFor(pick.player);root.innerHTML="";const items=KEYS.filter(k=>hasUnit(side,k)&&owned.has(k)).map(k=>({k,name:unitDisplayName(side,k)}));side.fire.forEach((name,i)=>items.push({k:"fire"+i,name}));for(const item of items){const b=document.createElement("button");b.className="loadoutChoice"+(loadout.includes(item.k)?" on":"");const art=document.createElement("canvas");art.width=72;art.height=46;art.getContext("2d").drawImage(icon(pick.player,item.k,72,46),0,0);const copy=document.createElement("span");copy.innerHTML='<b>'+item.name+'</b><small>'+item.k.toUpperCase()+'</small>';b.append(art,copy);b.onclick=()=>{const a=loadoutFor(pick.player);if(a.includes(item.k))setLoadoutFor(pick.player,a.filter(x=>x!==item.k));else if(a.length<10)setLoadoutFor(pick.player,a.concat(item.k));else toast("LOADOUT LIMIT · 10 SLOTS",1400);menu()};root.appendChild(b)}const info=$("mLoadoutInfo");if(info)info.textContent="SELECTED "+loadout.length+" / 10 · "+save.coins+" DEMO COINS"}
function menu(){
 chips($("mTheatre"),Object.entries(THEATRES).map(([k,v])=>[k,v.name,v.sub]),pick.theatre,k=>pick.theatre=k);renderMapChoices();
 factionChips($("mPlayer"),pick.player,k=>{pick.player=k;pick.assignment=(ASSIGNMENTS[k]||[])[0]?.[0]});
 factionChips($("mEnemy"),pick.enemy,k=>pick.enemy=k);
 chips($("mMode"),Object.entries(MODES).map(([k,v])=>[k,v[0],v[1]]),pick.mode,k=>pick.mode=k);
 chips($("mAI"),Object.entries(AI_LEVELS).map(([k,v])=>[+k,v.name,v.desc]),pick.ai,k=>pick.ai=k);$("mAI").style.opacity=pick.mode==="pvp"?".35":"1";$("mAI").style.pointerEvents=pick.mode==="pvp"?"none":"auto";
 chips($("mSupplyIncome"),[["low","LOW · 3/S","Slower reinforcement economy"],["medium","MEDIUM · 5/S","Standard reinforcement economy"],["high","HIGH · 8/S","Faster reinforcement economy"]],pick.supplyIncome,k=>pick.supplyIncome=k);
 const assignments=ASSIGNMENTS[pick.player]||[];if(!assignments.some(a=>a[0]===pick.assignment))pick.assignment=save.assignments[pick.player]||assignments[0]?.[0];const ar=$("mAssignment");if(ar){ar.innerHTML="";assignments.forEach(a=>{const b=document.createElement("button");b.className="assignmentChoice"+(a[0]===pick.assignment?" on":"");b.innerHTML="<b>"+a[1]+"</b><small>"+a[2]+"</small>";b.onclick=()=>{pick.assignment=a[0];save.assignments[pick.player]=a[0];persist();menu()};ar.appendChild(b)})}
 renderLoadoutChoices();$("brief").textContent=THEATRES[pick.theatre].brief+"  ·  "+MAP_PRESETS[pick.map].name+" — "+MAP_PRESETS[pick.map].sub;$("forceNote").textContent=SIDES[pick.player].name+" VS "+SIDES[pick.enemy].name+" · Armory unlocks · Maximum 10 loadout slots";renderSelectedMapPreview();renderBattleSummary()
}
