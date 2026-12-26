/* IRON LINE v0.19.4 — unit picker and squad creation. Classic script; shares the ordered game runtime scope. */
"use strict";
/* Warfare-inspired unit picker: portraits, role marks and concise tactical notes. */
const UNIT_CARD_META={
 rifle:["Rifle","步槍","Flexible line infantry","全能線列步兵","Heavy armour","重型裝甲","M4 8l8 5 8-5M4 14l8 5 8-5"],
 assault:["Assault","突擊","Close and mid-range attacks","中近距離突擊","Long-range engagements","遠距離交戰","M4 4l16 16M16 4l4 4-4 4"],
 recon:["Recon","偵察","Spotting and concealment","偵察與隱蔽","Sustained firefights","持久正面交火","M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"],
 sf:["Special","特戰","High survivability and discipline","高生存力與戰鬥紀律","High requisition cost","徵召成本較高","M12 2l3 6 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1z"],
 mg:["MG","機槍","Suppressing exposed infantry","壓制暴露步兵","Armoured targets","裝甲目標","M6 4v16M12 4v16M18 4v16"],
 eng:["Sapper","工兵","Trenches, mines and repairs","壕溝、地雷與維修","Direct firefights","正面火力交戰","M5 19L15 9M12 5l7 7"],
 rpg:["RPG","火箭筒","Short-range anti-vehicle work","近距離反載具","Dispersed infantry","分散步兵","M3 12h13M16 8l6 4-6 4zM4 8v8"],
 atgm:["ATGM","反坦克","Tanks at extended range","遠距離攻擊戰車","Massed infantry","大批步兵","M12 2v6M12 16v6M2 12h6M16 12h6M12 10v4"],
 drone:["FPV","無人機","Precision strikes and scouting","精準打擊與偵察","Close combat","近距離交戰","M7 7l10 10M17 7L7 17M5 3v4H3M19 3v4h2M5 21v-4H3M19 21v-4h2"],
 babayaga:["Bomber","重型無人機","Heavy strikes on dug-in troops","重型投彈打擊掩體步兵","Close-range threats","近距離威脅","M12 3v5M5 8h14M9 12h6l-3 9z"],
 hkvol:["Volunteer","志願兵","Additional infantry presence","增加步兵兵力","Armoured threats","裝甲威脅","M12 3l3 6 6 1-5 4 2 7-6-4-6 4 2-7-5-4 6-1z"],
 sniper:["Sniper","狙擊手","Long-range anti-infantry fire","遠距離反步兵","Armour and close assaults","裝甲與近距離突擊","M12 4a8 8 0 100 16 8 8 0 000-16M12 1v8M12 15v8M1 12h8M15 12h8"],
 apc:["APC","運兵車","Transports infantry and replenishes up to four casualties nearby","輸送步兵，並可在附近補充最多四名傷亡人員","Less protection than an IFV","防護力低於步兵戰車","M3 8h18v8H3zM6 18h.1M12 18h.1M18 18h.1"],
 scout:["Scout","偵察車","Fast reconnaissance vehicle with extended spotting range","高速偵察車，具備較遠觀測距離","Light protection and limited staying power","裝甲防護較弱，不適合長時間正面交戰","M3 8h18v8H3zM6 18h.1M12 18h.1M18 18h.1"],
 tank2:["Legacy Tank","次級戰車","Lower-cost armoured gun platform","成本較低的裝甲直射火力","Less protection than a modern MBT","防護低於現代主戰車","M4 13h16v5H4zM8 9h7v4H8zM15 11h7"],
 spg:["SPG","自走砲","Long-range indirect fire from a protected platform","以裝甲平台提供遠程間接火力","Slow, fragile and vulnerable when spotted","機動較慢、裝甲較薄，暴露後容易受攻擊","M2 21h20M5 17l10-11 8 8"],
 ifv:["IFV","步戰車","Protected infantry transport with three casualty-replenishment seats","具防護力的步兵運輸車，可補充三名傷亡人員","Dedicated anti-tank teams","專職反坦克小組","M3 9h18v6H3zM7 18h.1M12 18h.1M17 18h.1"],
 tank:["Tank","戰車","Armour and frontline pressure","裝甲與正面壓力","ATGMs and drones","反坦克導彈與無人機","M4 13h16v5H4zM8 9h7v4H8zM15 11h7"],
 tos:["TOS","溫壓火箭","Area effect against dug-in troops","大範圍攻擊掩體步兵","Long cooldown and anti-tank threats","冷卻時間長且懼怕反坦克火力","M4 16h16M6 12l12-7M8 15l12-7"],
 fire0:["Artillery","炮火","Area suppression and damage","範圍壓制與傷害","Moving targets","移動目標","M6 4v7M12 9v11M18 4v7"],
 fire1:["Strike","重擊","Heavy concentrated strike","集中重型打擊","Long cooldown","冷卻時間較長","M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"],
  fire2:["Support","支援","A national speciality support call","國家專屬作戰支援","Limited availability and long cooldown","使用次數有限且冷卻時間較長","M4 12h16M12 4v16"],
 facility:["Facility","設施","Faction-specific rear support","國家專屬後方支援","Must be built in the rear area","必須在後方區域建造","M3 21V8l9-5 9 5v13M8 21v-8h8v8"],depot:["Supply Depot","補給站","Rear logistics site · +2 supply/sec","後方補給設施 · 每秒增加 2 點補給","Rear area only · maximum five","只可在後方建造 · 最多五座","M3 7h18v14H3zM7 7V3h10v4M7 12h10M7 16h10"]
};
function unitCardMeta(k,name){return UNIT_CARD_META[k]||[name,name,"Specialist battlefield role","專職戰場角色","Limited tactical flexibility","戰術用途較專一","M4 12h16"];}
function unitCardPortrait(fac,k){if(k!=="facility"&&k!=="depot")return icon(fac,k,80,46);const c=mk(160,92),g=c.getContext("2d");g.fillStyle=k==="depot"?"#59634a":"#4b5140";g.fillRect(28,34,104,48);g.fillStyle="#24291f";g.fillRect(43,47,24,35);g.fillRect(91,47,24,35);g.fillStyle="#7d8064";g.fillRect(20,28,120,9);if(k==="depot"){g.fillStyle="#c5b477";g.fillRect(52,12,56,14);g.fillStyle="#252b22";g.fillRect(58,16,44,6)}g.fillStyle="#c3ad6a";g.fillRect(75,10,10,18);return c}
let tipEl=null,tipTimer=0;
function hideUnitTip(){clearTimeout(tipTimer);if(tipEl)tipEl.style.display="none"}
function showUnitTip(c,el,ms=0){const d=unitCardMeta(c.k,c.name);clearTimeout(tipTimer);if(!tipEl){tipEl=document.createElement("div");tipEl.id="unitTip";tipEl.setAttribute("role","tooltip");$("hud").appendChild(tipEl)}
 tipEl.replaceChildren();const head=document.createElement("header"),name=document.createElement("b"),cost=document.createElement("em");name.textContent=c.name;cost.textContent=c.k==="facility"?c.cost+" SUP":c.cost+" SUP";head.append(name,cost);
 const good=document.createElement("p"),weak=document.createElement("p");good.textContent=uiText("Good: ","擅長：")+uiText(d[2],d[3]);weak.textContent=uiText("Weak: ","弱點：")+uiText(d[4],d[5]);tipEl.append(head,good,weak);tipEl.style.display="block";
 const r=el.getBoundingClientRect(),w=tipEl.offsetWidth,h=tipEl.offsetHeight;let left=clamp(r.left+r.width/2-w/2,6,innerWidth-w-6),top=r.top-h-8;if(top<6)top=Math.min(innerHeight-h-6,r.bottom+8);tipEl.style.left=left+"px";tipEl.style.top=top+"px";if(ms)tipTimer=setTimeout(hideUnitTip,ms)}
function deck(p,el){el.innerHTML="";hideUnitTip();const P=G.P[p],list=[];
 const campaignUnits=!G.camp?KEYS:(G.M.units||[]).concat(G.bmd?["ifv"]:[]);
 const campaignUnlocks=[];
 (G.camp?campaignUnits.concat(campaignUnlocks):KEYS).forEach(k=>{if(!hasUnit(P.D,normalizeUnitKey(k)))return;const key=normalizeUnitKey(k);if(!G.camp&&(!save.own.includes(key)||!loadoutFor(P.key).includes(key)))return;list.push({k:key,name:unitDisplayName(P.D,key),size:KINDS[key].armor?"1 vehicle":P.D[key][1].length+" personnel",cost:unitSupplyCost(P,key)})});
 P.D.fire.forEach((n,i)=>(!G.camp||(G.M.fires||[]).includes(i))&&(G.camp||loadoutFor(P.key).includes("fire"+i))&&list.push({k:"fire"+i,name:n,cost:fireSupportCost(P,i)}));
 const depotCount=G.structures?.filter(st=>st.p===p&&st.type==="supplyDepot").length||0;list.push({k:"depot",name:"Supply Depot · REAR",cost:300,built:depotCount,cap:5});const nd=NATIONAL_DOCTRINE[P.key];if(nd){const built=G.structures?.filter(st=>st.p===p&&st.type!=="supplyDepot").length||0;list.push({k:"facility",name:nd.structureName+" · REAR",cost:scaledSupplyCost(P,nd.cost,1+built*.42),built,cap:nd.facilityLimit||1})}
 el.style.setProperty("--cols",Math.ceil(list.length/2));
 for(const c of list){const d=unitCardMeta(c.k,c.name),b=document.createElement("button");b.type="button";b.className="card"+(c.k[0]==="f"?" support":"")+(c.k==="facility"||c.k==="depot"?" facilityCard":"");b.title=c.name+(c.size?" · "+c.size:"");b.setAttribute("aria-label",c.name+", "+c.cost+" supplies");b.setAttribute("aria-describedby","unitTip");
  b.appendChild(unitCardPortrait(G.camp&&c.k==="ifv"?"ru":P.key,c.k));
  const badge=document.createElement("i"),svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),path=document.createElementNS("http://www.w3.org/2000/svg","path");svg.setAttribute("viewBox","0 0 24 24");path.setAttribute("d",d[6]);svg.appendChild(path);badge.appendChild(svg);
  const label=document.createElement("span");label.textContent=KINDS[c.k]?.armor?c.name:uiText(d[0],d[1]);const price=document.createElement("em");price.textContent=(c.k==="facility"||c.k==="depot")?(c.built>=c.cap?"LIMIT":c.cost):String(c.cost);const shade=document.createElement("u");shade.dataset.s="";b.append(badge,label,price,shade);
  if((c.k==="facility"||c.k==="depot")&&c.built>=c.cap)b.disabled=true;
  b.onclick=()=>{G.armed[p]=G.armed[p]===c.k?null:c.k;if(G.armed[p]){toast((c.k==="facility"||c.k==="depot")?uiText("CLICK A REAR-AREA POSITION TO BUILD","點擊後方區域以建造"):uiText("SELECT A HIGHLIGHTED LANE · ESC TO CANCEL","選擇發光戰線部署 · 按 ESC 取消"),1600);showUnitTip(c,b,2200)}else hideUnitTip()};
  b.onpointerenter=e=>{if(e.pointerType==="mouse")showUnitTip(c,b)};b.onpointerleave=e=>{if(e.pointerType==="mouse")hideUnitTip()};b.onfocus=()=>{if(b.matches(":focus-visible"))showUnitTip(c,b)};b.onblur=hideUnitTip;
  el.appendChild(b);c.el=b}
 decks[p]=list}
function spawn(p,k,lane,free,at){const P=G.P[p];k=resolveUnitKey(P?.D,k);if(!k)return null;const K=KINDS[k];if(!K)return null;if(G.conquestBattle&&p===0&&!free&&(G.conquestSquadsUsed||0)>=(G.conquestSquadLimit||8)){toast(uiText("RESERVE LIMIT REACHED · REBUILD SQUADS AT HQ","已達預備隊上限 · 請返回總部重建小隊"),1800);return null}let supplyPaid=0;if(!free){const unitCost=unitSupplyCost(P,k);if(G.custom&&G.deploy&&(G.deploymentSpent?.[p]||0)+unitCost>(G.deploymentBudget?.[p]??260))return null;if(P.sup<unitCost||P.cd[k]>0)return null;supplyPaid=unitCost;P.sup-=unitCost;if(G.custom&&G.deploy)G.deploymentSpent[p]=(G.deploymentSpent[p]||0)+unitCost;const cooldownScale=(["ru","ir","ps"].includes(P.key)?.78:["ua","tw","il","us"].includes(P.key)?1.16:1);P.cd[k]=K.cd*cooldownScale}
 const vehicleProfile=K.armor?(P.D.veh?.[k]?.[3]||{}):null;
 const x=at!==undefined?at:(P.dir>0?(G.camp&&G.spawnX!==undefined?G.spawnX:12):LEN-12),u={id:++G.uid,p,k,K,lane,x,m:[],order:k==="spg"?"hold":"adv",cover:null,skip:new Set(),charge:false,botT:0,mines:k==="eng"?2:0,vehicleProfile,supplyPaid};
 const add=(o)=>u.m.push(Object.assign({x:x-P.dir*R()*3,pin:0,y:LANES[lane]+(R()-.5)*3,cool:R()*2,flash:0,walk:R()*6,moving:false,hit:0,wcool:[R()*2,R()*2]},o));
 if(K.armor){const [spr,,main,profile]=P.D.veh[k],hp=K.hp*(profile?.hp||1)*(P.up.armor?1.3:1);add({veh:spr,hp,max:hp,w:[main,"coax"],y:LANES[lane]})}
 else {const entry=hasUnit(P.D,k)?P.D[k]:null;if(!entry)return null;const members=window.IRON_LINE_SQUAD_AI?.buildRoster(P,k,entry)||entry[1];members.forEach(m=>add({hp:m.hp||42,max:m.max||m.hp||42,w:[m.w],s:m.s,label:m.n,role:m.role||m.n,damageReduction:m.damageReduction||0}))}
 if(G.camp&&p===G.me)enlist(u);else if(G.custom&&(p===G.me||G.mode==="pvp")){for(let i=0;i<u.m.length;i++)enlistCustom({...u,m:[u.m[i]]})}
 if(G.camp&&p===G.me){const b=unitBonus(campSave(),k);for(const m of u.m){m.unitAcc=b.acc;m.unitRate=b.rate;m.unitDamage=b.damage;m.unitNerve=b.nerve;m.unitWork=b.work;m.kitTier=b.kit}}
 const doctrine=P.assignment||{};for(const m of u.m){if(!m.veh){m.unitAcc=(m.unitAcc||0)+(doctrine.infantryAccuracy||0);m.unitDamage=(m.unitDamage||0)+(doctrine.infantryDamage||0);m.unitNerve=(m.unitNerve||0)+(doctrine.infantryNerve||0)}else m.unitDamage=(m.unitDamage||0)+(doctrine.vehicleDamage||0)}
 const st=G.stats?.[p];if(st){st.squadsDeployed++;if(K.armor)st.vehiclesDeployed++;else{st.personnelCommitted+=u.m.length}}
 for(const m of u.m)if(!m.veh){m.squadKind=k;m.combatOwner=p;m.combatSide=P.D.name;m.combatStats=m.combatStats||{kills:0,vehicleKills:0,damage:0};m.combatName=m.rid?m.label:(m.label+" · "+unitDisplayName(P.D,k)+" "+u.id);G.personnel?.push(m)}
 u.initialPersonnel=u.m.length;G.U.push(u);if(G.conquestBattle&&p===0&&!free)G.conquestSquadsUsed=(G.conquestSquadsUsed||0)+1;if(G.camp&&p===0&&G.M.id===0&&G.deploy)fieldGuideEvent("deploy");return u}
function dig(u,c){
 const dir=G.P[u.p].dir;let occupied=G.U.filter(o=>o!==u&&o.p===u.p&&o.cover===c);
 if(occupied.length>=2){const alt=G.covers.filter(v=>v!==c&&v.lane===u.lane&&!u.skip.has(v.id)&&G.U.filter(o=>o!==u&&o.p===u.p&&o.cover===v).length<2).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];if(!alt)return false;c=alt;occupied=G.U.filter(o=>o!==u&&o.p===u.p&&o.cover===c)}
 const used=new Set();occupied.forEach((o,i)=>{if(Number.isInteger(o.coverSlot))used.add(o.coverSlot);else{o.coverSlot=i;used.add(i)}});
 u.cover=c;u.coverSlot=used.has(0)?1:0;
 u.x=c.x-dir*(c.type==="trench"?.1:1.7)+dir*(u.coverSlot===0?-1.35:1.35);u.botT=9+R()*9;return true
 }
function advance(u){cancelWork(u);u.repairTarget=null;u.repairPause=null;u.repairNoSupply=false;u.retreatX=null;u.retreatCover=null;if(u.cover){u.skip.add(u.cover.id);u.cover=null;u.coverSlot=null}u.order="adv";panel();if(G?.camp&&u.p===0)fieldGuideEvent("advance")}
function slot(u,m,i){const n=u.m.length,d=G.P[u.p].dir,ly=LANES[u.lane];if(m.veh)return{x:u.x,y:ly+1};
 if(u.cover){const t=u.cover.type==="trench",gap=Math.min(2.2,11/n);return{x:u.x+(t?(i%2?-.45:.45):-d*(i%2)*1.6),y:ly+(i-(n-1)/2)*gap+.8}}
 return{x:u.x-d*((i*2)%3)*2.8,y:ly+(i-(n-1)/2)*Math.min(1.5,8.5/n)+.8}}
function fireSupport(p,i,x,y){const P=G.P[p],profile=fireProfileFor(P,i),cost=fireSupportCost(P,i),k="fire"+i;if(P.sup<cost||P.cd[k]>0)return false;P.sup-=cost;P.cd[k]=profile.cooldown;if(G.stats?.[p])G.stats[p].artilleryCalls++;
  const fireLabel=String(P.D.fire[i]||"").toLowerCase(),supportSound=fireLabel.includes("mortar")?"mortar":"artillery";
  for(let s=0;s<profile.count;s++)G.bombs.push({x:x+(R()-.5)*profile.spreadX,y:y+(R()-.5)*profile.spreadY,t:profile.delay+s*profile.interval,r:profile.radius,d:profile.damage,p,supportSound,supportLead:s===0});
  toast(P.D.fire[i].toUpperCase()+" INBOUND",1200);if(G.camp&&G.M.id===0&&p===0)fieldGuideEvent("fire");return true}
const puffCache={};
