/* Deck-builder Armory: nation tabs, category tabs, deck bar, unit grid, hangar preview, stat panel and upgrades.
   Loaded after game.js; replaces renderArmory() and reuses its save data. */
(()=>{"use strict";
const DECK_MAX=10;
const CATS=[
 ["all","ALL","全部",null],
 ["inf","INF","步兵",["rifle","assault","sf","mg","eng"]],
 ["rec","REC","偵察",["recon","sniper","hkvol"]],
 ["at","AT","反裝甲",["rpg","atgm","thermo"]],
 ["uav","UAV","無人機",["drone","babayaga"]],
 ["veh","VHC","戰車支援",["apc","ifv"]],
 ["tnk","TNK","坦克",["tank2","tank"]],
 ["art","ART","砲兵",["spg","tos"]],
 ["sup","SUP","火力支援",["fire"]]
];
const WEAPON_NAMES={rifle:"Assault rifle",lmg:"Light machine gun",pkm:"PKM",m2:".50 HMG",gl:"Grenade launcher",rpg:"RPG",atgm:"ATGM",thermo:"Thermobaric rocket",heavyDrone:"Heavy bomber UAV",tos:"220 mm thermobaric rockets",dmr:"Marksman rifle",precision:"Sniper rifle",fpv:"FPV drone",autocannon:"Autocannon",how:"155/152 mm howitzer",cannon:"Tank main gun",auto:"Autocannon",gun100:"100 mm gun",coax:"Coaxial MG"};
const state={cat:"all",sel:null,pin:null};
const t=(en,zh)=>uiText(en,zh);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const btn=(cls,text,fn)=>{const b=el("button",cls,text);b.type="button";b.onclick=fn;return b};

const isFire=k=>k.startsWith("fire");
const catOf=k=>isFire(k)?"sup":(CATS.find(c=>c[3]&&c[3].includes(k))||["inf"])[0];
const allKeys=f=>KEYS.filter(k=>hasUnit(SIDES[f],k)).concat(SIDES[f].fire.map((_,i)=>"fire"+i));
const nameOf=(f,k)=>isFire(k)?SIDES[f].fire[+k.slice(4)]:unitDisplayName(SIDES[f],k);
const isOwned=k=>isFire(k)||save.own.includes(k);
const deckOf=f=>loadoutFor(f).filter(k=>allKeys(f).includes(k)&&isOwned(k));
const supplyOf=(f,k)=>{const P={key:f,D:SIDES[f],supplyScale:SIDES[f].supplyScale};return isFire(k)?fireSupportCost(P,+k.slice(4)):unitSupplyCost(P,k)};
const development=k=>window.IRON_LINE_UNIT_DEVELOPMENT?.[k];
const rosterOf=(f,k)=>window.IRON_LINE_SQUAD_AI?.buildRoster({key:f,D:SIDES[f]},k,SIDES[f][k])||SIDES[f][k][1];
const recordOf=k=>development(k)?unitRecord(campSave(),k):null;

/* ---------- art ---------- */
function canvas(w,h,cls){const c=document.createElement("canvas");c.width=w;c.height=h;if(cls)c.className=cls;return c}
function thumb(f,k,w=88,h=54){const c=canvas(w*2,h*2),g=c.getContext("2d");g.drawImage(icon(f,k,w,h),0,0,w*2,h*2);return c}
function hangar(g,w,h){
 const floor=h*.68,sky=g.createLinearGradient(0,0,0,floor);sky.addColorStop(0,"#14170f");sky.addColorStop(1,"#3c3d2c");g.fillStyle=sky;g.fillRect(0,0,w,floor);
 g.strokeStyle="#0d0f09";g.lineWidth=7;for(let x=20;x<w;x+=150){g.beginPath();g.moveTo(x,0);g.lineTo(x,floor);g.moveTo(x,34);g.lineTo(x+150,0);g.moveTo(x,0);g.lineTo(x+150,34);g.stroke()}
 g.beginPath();g.moveTo(0,36);g.lineTo(w,36);g.stroke();
 for(let x=95;x<w;x+=150){const l=g.createRadialGradient(x,44,2,x,44,120);l.addColorStop(0,"#ffe9ad55");l.addColorStop(1,"#0000");g.fillStyle=l;g.fillRect(x-120,36,240,160)}
 const ground=g.createLinearGradient(0,floor,0,h);ground.addColorStop(0,"#4a4a39");ground.addColorStop(1,"#1c1e15");g.fillStyle=ground;g.fillRect(0,floor,w,h-floor);
 g.strokeStyle="#c9b36a55";g.lineWidth=3;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(w/2+i*95,floor);g.lineTo(w/2+i*230,h);g.stroke()}
 g.beginPath();g.moveTo(0,h*.88);g.lineTo(w,h*.88);g.stroke();
}
function preview(f,k){
 const W=720,H=380,c=canvas(W,H,"arPreview"),g=c.getContext("2d"),foot=H*.84;hangar(g,W,H);
 c.setAttribute("role","img");c.setAttribute("aria-label",nameOf(f,k));
 if(isFire(k)){g.drawImage(icon(f,k,240,150),W/2-240,H*.18,480,300);return c}
 g.fillStyle="#0008";g.beginPath();g.ellipse(W/2,foot,W*.36,14,0,0,TAU);g.fill();
 if(KINDS[k].armor){
  const spr=SIDES[f].veh[k][0],V=VEH[spr],ppm=60,mid=(V.muzzle[0]-V.hull/2)/2,r=recordOf(k),kit=r?unitBonus(campSave(),k).kit:0;
  g.drawImage(vehicleSprite(VEH,spr,0,false,ppm,false,0,kit),W/2-(7+mid)*ppm,foot-4.8*ppm,16*ppm,5*ppm);
 }else{
  const list=rosterOf(f,k).slice(0,6),r=recordOf(k),kit=r?unitBonus(campSave(),k).kit:0,s=list.length>4?1.75:2.2,gap=Math.min(150,(W-130)/Math.max(1,list.length-1));
  list.forEach((m,i)=>{const x=W/2+(i-(list.length-1)/2)*gap;g.drawImage(soldierSprite(f,m.s,i%2?"k":"s",false,3,kit,k),x-60*s,foot-112*s,150*s,124*s)});
 }
 return c;
}

/* ---------- stats ---------- */
function weaponsOf(f,k){
 if(isFire(k))return [];
 const side=SIDES[f],found=new Map();
 const add=(w,label)=>{if(!WP[w]||!WP[w].n)return;const e=found.get(w);if(e)e.count++;else found.set(w,{id:w,label,count:1,...WP[w]})};
 if(KINDS[k].armor){add(side.veh[k][2],WEAPON_NAMES[side.veh[k][2]]);add("coax",WEAPON_NAMES.coax)}
 else rosterOf(f,k).forEach(m=>add(m.w,WEAPON_NAMES[m.w]||m.n));
 return [...found.values()].sort((a,b)=>(b.s+b.h+b.sup)-(a.s+a.h+a.sup)).slice(0,3);
}
function summaryOf(f,k){
 if(isFire(k)){const p=FIRE_SUPPORT_PROFILES[SIDES[f].fireProfiles[+k.slice(4)]]||{};return [["SUPPLY","補給",p.cost],["COOLDOWN","冷卻",p.cooldown,"s",true],["ROUNDS","彈數",p.count],["DAMAGE","傷害",p.damage],["BLAST RADIUS","爆炸半徑",p.radius,"m"],["DELAY","到達時間",p.delay,"s",true]]}
 const K=KINDS[k],side=SIDES[f],rows=[["SUPPLY","補給",supplyOf(f,k),"",true],["COOLDOWN","冷卻",K.cd,"s",true]];
 if(K.armor){const p=side.veh[k][3]||{};rows.push(["ARMOUR HP","裝甲耐久",Math.round(K.hp*(p.hp||1))],["MOBILITY","機動",Math.round((p.speed||1)*100),"%"])}
 else {const roster=rosterOf(f,k),profile=window.IRON_LINE_INFANTRY_DOCTRINE?.profiles?.[k],hp=k==="assault"?50:profile?.hp||42;
 rows.push(["PERSONNEL","人數",roster.length],["SQUAD HP","總耐久",roster.length*hp],["PROTECTION","防護",Math.round(({rifle:.035,assault:.18,recon:.06,sf:.22,mg:.05,eng:.10,rpg:.04,atgm:.04,sniper:.06,thermo:.04}[k]||.035)*100)+"%"]);}
 return rows;
}
const WEAPON_ROWS=[["RANGE","射程","r",135,w=>w.r+" m"],["ACCURACY","準確","a",1,w=>Math.round(w.a*100)+"%"],["HE / SOFT","對步兵","s",125,w=>w.s],["AP POWER","穿甲","h",245,w=>w.h],["SUPPRESSION","壓制","sup",100,w=>w.sup||0],["RATE","射速","rpm",600,w=>Math.round(w.rpm)+" /min"]];
function statPanel(f,k){
 const box=el("aside","arStats"),head=el("header");head.append(el("b","",nameOf(f,k)),el("span","arCost",String(supplyOf(f,k)??"—")));box.append(head);
 const weapons=weaponsOf(f,k).map(w=>({...w,rpm:60*w.n/w.cd}));
 if(weapons.length){
  const table=el("div","arWeapons");table.style.gridTemplateColumns="repeat("+weapons.length+",minmax(0,1fr))";
  for(const w of weapons){const col=el("section");col.append(el("h4","",w.label+(w.count>1?" ×"+w.count:"")));
   if(w.sp)col.append(el("em","","AoE "+w.sp+" m"));
   for(const [en,zh,key,max,fmt] of WEAPON_ROWS){const row=el("div","arBar");row.append(el("small","",t(en,zh)));const track=el("i"),fill=el("b");fill.style.width=Math.min(100,(w[key]||0)/max*100)+"%";track.append(fill);row.append(track,el("span","",String(fmt(w))));col.append(row)}
   table.append(col)}
  box.append(table);
 }
 const dl=el("dl","arSummary"),pinned=state.pin&&(state.pin.f!==f||state.pin.k!==k)?summaryOf(state.pin.f,state.pin.k):null;
 for(const [en,zh,val,unit="",lowerBetter] of summaryOf(f,k)){
  const dd=el("dd","",val+(unit||""));const other=pinned?.find(r=>r[0]===en);
  if(other&&other[2]!==val){const d=Math.round((val-other[2])*10)/10;dd.append(el("span",(lowerBetter?d<0:d>0)?"better":"worse",(d>0?" +":" ")+d))}
  dl.append(el("dt","",t(en,zh)),dd);
 }
 box.append(dl);
 if(state.pin)box.append(el("p","arPinNote",t("Comparing with: ","比較對象：")+nameOf(state.pin.f,state.pin.k)));
 return box;
}

/* ---------- upgrades ---------- */
function upgradeBar(f,k){
 const box=el("section","arUpgrades"),d=isFire(k)?null:development(k);
 if(!d){box.append(el("p","arNone",t("No upgrades for this unit yet.","此部隊暫未有升級項目。")));return box}
 const C=campSave(),r=unitRecord(C,k),head=el("header");
 head.append(el("b","",t("UPGRADES","升級")),el("span","arVet","▲".repeat(r.level)+"△".repeat(Math.max(0,5-r.level))+"  LVL "+r.level),el("span","arRp",C.requisition+" RP"));
 const row=el("div","arUpgradeRow");
 for(const [id,name,desc,level,cost] of d.upgrades){
  const owned=r.upgrades.includes(id),locked=r.level<level;
  const b=btn("arUpgrade"+(owned?" owned":locked?" locked":""),undefined,()=>{if(owned||locked||C.requisition<cost)return;C.requisition-=cost;r.upgrades.push(id);persist();render()});
  b.disabled=owned||locked||C.requisition<cost;
  b.append(el("b","",name),el("small","",desc),el("em","",owned?t("INSTALLED","已裝備"):locked?t("NEEDS LVL ","需要等級 ")+level:cost+" RP"));
  row.append(b);
 }
 box.append(head,row,el("p","arNone",t("Upgrades use campaign RP and apply in campaign battles.","升級使用戰役 RP，只在戰役中生效。")));
 return box;
}

/* ---------- actions ---------- */
function toggleDeck(f,k){
 if(!isOwned(k))return;const deck=deckOf(f);
 if(deck.includes(k))setLoadoutFor(f,deck.filter(x=>x!==k));
 else if(deck.length<DECK_MAX)setLoadoutFor(f,deck.concat(k));
 else toast("LOADOUT LIMIT · 10 SLOTS",1400);
 render();
}
function buy(f,k){const price=unitUnlockPrice(f,k);if(save.own.includes(k)||save.coins<price)return;save.coins-=price;save.own.push(k);persist();render()}

/* ---------- screen ---------- */
function render(){
 const root=$("armoryStore");if(!root)return;
 const screen=$("armoryScreen"),scroll=screen.scrollTop,gridScroll=root.querySelector(".arGrid")?.scrollTop||0;
 const f=armoryFaction,keys=allKeys(f),deck=deckOf(f),cat=CATS.find(c=>c[0]===state.cat)||CATS[0];
 const shown=keys.filter(k=>cat[0]==="all"||catOf(k)===cat[0]);
 if(!shown.includes(state.sel)&&!(deck.includes(state.sel)&&cat[0]==="all"))state.sel=shown[0]||keys[0];
 const k=state.sel;root.textContent="";

 const nations=el("nav","arNations");
 for(const [key,side] of Object.entries(SIDES)){const b=btn(key===f?"on":"",undefined,()=>{armoryFaction=key;render()}),flag=canvas(60,40);drawFlag(flag,key);b.append(flag,el("span","",side.name));b.setAttribute("aria-pressed",key===f);nations.append(b)}

 const cats=el("nav","arCats");
 for(const [id,en,zh,list] of CATS){
  if(list&&!keys.some(x=>catOf(x)===id))continue;
  const n=deck.filter(x=>!list||catOf(x)===id).length;
  const b=btn(id===state.cat?"on":"",undefined,()=>{state.cat=id;render()});b.append(el("small","","["+n+"]"),el("span","",t(en,zh)));cats.append(b);
 }

 const bar=el("section","arDeck"),top=el("header");
 top.append(el("b","",SIDES[f].name.toUpperCase()+" "+t("DECK","部隊配置")),el("span","arCoins",save.coins+" COINS"),el("span","",t("SLOTS ","欄位 ")+deck.length+"/"+DECK_MAX));
 const slots=el("div","arSlots");
 for(let i=0;i<DECK_MAX;i++){
  const id=deck[i];
  if(!id){slots.append(el("div","arSlot empty",String(i+1)));continue}
  const wrap=el("div","arSlot"+(id===k?" sel":""));
  const pickIt=btn("arSlotPick",undefined,()=>{state.sel=id;state.cat="all";render()});pickIt.setAttribute("aria-label",nameOf(f,id));pickIt.title=nameOf(f,id);pickIt.append(thumb(f,id,72,46),el("small","",nameOf(f,id)));
  const x=btn("arSlotRemove","×",()=>toggleDeck(f,id));x.setAttribute("aria-label",t("Remove ","移除 ")+nameOf(f,id));
  wrap.append(pickIt,x);slots.append(wrap);
 }
 bar.append(top,slots);

 const grid=el("div","arGrid");
 for(const id of shown){
  const owned=isOwned(id),b=btn("arCard"+(id===k?" sel":"")+(owned?"":" locked")+(deck.includes(id)?" indeck":""),undefined,()=>{state.sel=id;render()});
  b.dataset.k=id;b.ondblclick=()=>toggleDeck(f,id);
  b.append(thumb(f,id),el("small","",nameOf(f,id)),el("span","arCost",String(supplyOf(f,id)??"—")),el("em","",owned?(deck.includes(id)?"✔":""):"🔒 "+unitUnlockPrice(f,id)));
  grid.append(b);
 }

 const stage=el("div","arStage"),actions=el("div","arActions");
 stage.append(preview(f,k));
 if(!isOwned(k)){const price=unitUnlockPrice(f,k),b=btn("arMain",t("UNLOCK · ","解鎖 · ")+price+" COINS",()=>buy(f,k));b.disabled=save.coins<price;actions.append(b)}
 else actions.append(btn("arMain"+(deck.includes(k)?" remove":""),deck.includes(k)?t("REMOVE FROM DECK","從配置移除"):t("ADD TO DECK","加入配置"),()=>toggleDeck(f,k)));
 const pinned=state.pin&&state.pin.f===f&&state.pin.k===k;
 actions.append(btn("arPin"+(pinned?" on":""),pinned?t("UNPIN","取消比較"):t("PIN TO COMPARE","釘選比較"),()=>{state.pin=pinned?null:{f,k};render()}));
 stage.append(actions);
 const protection=window.IRON_LINE_PROTECTION_UI?.(f,k);if(protection)stage.append(protection);
 stage.append(upgradeBar(f,k));

 const main=el("div","arMainRow");main.append(grid,stage,statPanel(f,k));

 root.append(nations,cats,bar,main);
 screen.scrollTop=scroll;grid.scrollTop=gridScroll;
}
renderArmory=render;
window.addEventListener("ironline:dataready",()=>{if($("armoryScreen").style.display!=="none")render()});
})();
