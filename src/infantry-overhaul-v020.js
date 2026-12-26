/* IRON LINE v0.20.0 — national infantry packages, armour, optics and force caps.
   Loaded after all game modules so this layer changes the live battle roster.
*/
(()=>{
"use strict";
const VERSION="0.20.1";
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));

// Rebuild the live national roster before the next battle. Every assistant carries a personal rifle;
// launcher/LMG operators retain their specialist weapon. CLS is a trained rifleman, not a dedicated medic.
const member=(w,s,n,extra={})=>M(w,s,n,extra);
const team=(w,s,n,count,extra={})=>Array.from({length:count},(_,i)=>member(w,s,count>1?n+" "+(i+1):n,extra));
const nationalRoster={
 us:{
  rifle:["US rifle squad · M4A1 / two fire teams",[...team("m4a1","m4","M4A1 rifleman",3),member("m249","lmg","M249 automatic rifleman · Alpha"),member("m249","lmg","M249 automatic rifleman · Bravo"),member("m320","gp","M320 grenadier · Alpha"),member("m320","gp","M320 grenadier · Bravo"),member("at4","at4","AT4 light anti-armour rifleman"),member("m4a1","m4","M4A1 rifleman · CLS trained",{cls:true})]],
  assault:["US assault squad · M27 IAR",[...team("m27","m4","M27 IAR rifleman",3),member("m240b","m2","M240B support gunner"),member("m27","m4","M27 IAR machine-gun assistant"),member("m320","gp","M320 grenadier"),member("at4","at4","AT4 assault anti-armour rifleman"),member("m27","m4","M27 IAR assault rifleman")]],
  recon:["US reconnaissance patrol",[...team("m4a1","m4","M4A1 scout",2),member("m110","dmr","M110 marksman"),member("m4a1","m4","M4A1 observer")]],
  sf:["US special operations team",[...team("mk18","m4","Mk 18 CQBR operator",2),member("m110","dmr","M110 precision marksman"),member("m249","lmg","Mk 46 support gunner"),member("m320","gp","M320 grenadier"),member("mk18","m4","Mk 18 CLS-trained operator",{cls:true}),member("mk18","m4","Mk 18 CQBR operator")]],
  mg:["US M240B machine-gun team",[member("m240b","m2","M240B gunner"),member("m4a1","m4","M4A1 assistant gunner"),member("m4a1","m4","M4A1 security")]],
  eng:["US combat engineer assault section",[...team("m4a1","m4","M4A1 assault engineer",3),member("m249","lmg","M249 engineer support gunner"),member("m4a1","m4","M4A1 breacher · CLS trained",{cls:true})]],
  rpg:["US light anti-armour team",[member("at4","at4","AT4 operator"),member("m4a1","m4","M4A1 assistant / security")]],
  atgm:["US Javelin anti-tank team",[member("javelin","javelin","Javelin gunner"),member("m4a1","m4","M4A1 assistant / CLU carrier"),member("m4a1","m4","M4A1 security")]],
  drone:["FPV / drone team",[member("fpv","remote","FPV / drone operator"),member("m4a1","m4","M4A1 security"),member("m4a1","m4","M4A1 assistant")]],
  sniper:["US sniper pair",[member("m110","dmr","M110 marksman"),member("m4a1","m4","M4A1 spotter")]]
 },
 cn:{
  rifle:["PLA line squad · QBZ-95",[...team("qbz95","qbz","QBZ-95 rifleman",4),member("qjb201","lmg","QJB-201 automatic rifleman"),member("qlg10","gp","QLG-10 grenadier"),member("pf89","rpg","PF-89 anti-armour operator"),member("qbz95","qbz","QBZ-95 anti-armour assistant"),member("qbz95","qbz","QBZ-95 rifleman · CLS trained",{cls:true})]],
  assault:["PLA assault squad · QBZ-95",[...team("qbz95","qbz","QBZ-95 assault rifleman",3),member("qjb201","lmg","QJB-201 automatic rifleman"),member("qlg10","gp","QLG-10 grenadier"),member("pf89","rpg","PF-89 assault anti-armour operator"),member("qbz95","qbz","QBZ-95 CLS-trained rifleman",{cls:true}),member("qbz95","qbz","QBZ-95 assault rifleman")]],
  recon:["PLA reconnaissance squad",[...team("qbz95","qbz","QBZ-95 scout",2),member("qbu191","dmr","QBU-191 marksman"),member("qbz95","qbz","QBZ-95 observer")]],
  sf:["PLA special operations squad",[...team("qbz191","qbz","QBZ-191 operator",2),member("qbu191","dmr","QBU-191 marksman"),member("qjy201","lmg","QJY-201 support gunner"),member("qlg10","gp","QLG-10 grenadier"),member("qbz191","qbz","QBZ-191 CLS-trained operator",{cls:true})]],
  mg:["PLA QJY-201 machine-gun team",[member("qjy201","lmg","QJY-201 gunner"),member("qbz95","qbz","QBZ-95 assistant"),member("qbz95","qbz","QBZ-95 security")]],
  eng:["PLA assault engineer section",[...team("qbz95","qbz","QBZ-95 assault engineer",3),member("qjb201","lmg","QJB-201 engineer support gunner"),member("qbz95","qbz","QBZ-95 breacher · CLS trained",{cls:true})]],
  rpg:["PLA PF-89 rocket team",[member("pf89","rpg","PF-89 operator"),member("qbz95","qbz","QBZ-95 assistant"),member("qbz95","qbz","QBZ-95 security")]],
  atgm:["PLA HJ-12 anti-tank team",[member("hj12","hj","HJ-12 missile operator"),member("qbz95","qbz","QBZ-95 assistant / sight carrier"),member("qbz95","qbz","QBZ-95 security")]],
  drone:["FPV / drone team",[member("ch901","remote","CH-901 / FPV drone operator"),member("qbz95","qbz","QBZ-95 security"),member("qbz95","qbz","QBZ-95 assistant")]],
  sniper:["PLA sniper pair",[member("qbu202","dmr","QBU-202 precision marksman"),member("qbz95","qbz","QBZ-95 spotter")]]
 },
 ru:{
  rifle:["Motostrelki · AK-74M (7 personnel)",[...team("ak74m","ak","AK-74M rifleman",3),member("rpk74","rpk","RPK-74M automatic rifleman"),member("gp25","gp","GP-25 grenadier"),member("rpg7v","rpg","RPG-7V anti-armour rifleman"),member("ak74m","ak","AK-74M rifleman · CLS trained",{cls:true})]],
  assault:["Shturmoviki · AK-12",[...team("ak12","ak","AK-12 assault rifleman",3),member("pkp","pkm","PKP support gunner"),member("gp25","gp","GP-25 grenadier"),member("rpg7v","rpg","RPG-7V assault anti-armour rifleman"),member("ak12","ak","AK-12 CLS-trained rifleman",{cls:true}),member("ak12","ak","AK-12 assault rifleman")]],
  recon:["Razvedka patrol",[...team("ak74m","ak","AK-74M scout",2),member("svd","dmr","SVD marksman"),member("ak74m","ak","AK-74M observer")]],
  sf:["Spetsnaz assault group",[...team("ak12","ak","AK-12 operator",2),member("pkp","pkm","PKP support gunner"),member("svd","dmr","SVD marksman"),member("rpg7v","rpg","RPG-7V specialist"),member("ak12","ak","AK-12 CLS-trained operator",{cls:true})]],
  mg:["PKP machine-gun team",[member("pkp","pkm","PKP gunner"),member("ak74m","ak","AK-74M assistant"),member("ak74m","ak","AK-74M security")]],
  eng:["Shturmovaya inzhenernaya gruppa · assault engineers",[...team("ak12","ak","AK-12 assault engineer",3),member("pkp","pkm","PKP engineer support gunner"),member("ak12","ak","AK-12 breacher · CLS trained",{cls:true})]],
  rpg:["RPG-7V rocket team",[member("rpg7v","rpg","RPG-7V operator"),member("ak74m","ak","AK-74M assistant")]],
  atgm:["Kornet anti-tank team",[member("kornet","kornet","Kornet missile operator"),member("ak74m","ak","AK-74M assistant / tripod carrier"),member("ak74m","ak","AK-74M security")]],
  drone:["FPV / drone team",[member("fpv","remote","FPV / drone operator"),member("ak74m","ak","AK-74M security"),member("ak74m","ak","AK-74M assistant")]],
  babayaga:["Baba Yaga heavy bomber team",[member("babayaga","babayaga","Baba Yaga heavy UAV operator"),member("ak12","ak","AK-12 payload assistant"),member("ak12","ak","AK-12 security")]],
  sniper:["SVD sniper pair",[member("svd","dmr","SVD marksman"),member("ak74m","ak","AK-74M spotter")]],
  thermo:["RShG-2 thermobaric rocket team",[member("rshg2","rpg","RShG-2 thermobaric operator"),member("ak74m","ak","AK-74M assistant")]]
 },
 ua:{
  rifle:["Line infantry · AK-74M + SVD",[...team("ak74m","ak","AK-74M rifleman",4),member("rpk74","rpk","RPK-74 automatic rifleman"),member("gp25","gp","GP-25 grenadier"),member("rpg7v","rpg","RPG-7V anti-armour rifleman"),member("svd","dmr","SVD marksman"),member("ak74m","ak","AK-74M rifleman · CLS trained",{cls:true})]],
  assault:["Assault section · UAR-15",[...team("uar15","m4","UAR-15 assault rifleman",3),member("pkm","pkm","PKM support gunner"),member("gp25","gp","GP-25 grenadier"),member("rpg7v","rpg","RPG-7V assault anti-armour rifleman"),member("uar15","m4","UAR-15 CLS-trained rifleman",{cls:true}),member("uar15","m4","UAR-15 assault rifleman")]],
  recon:["Ukrainian reconnaissance patrol",[...team("ak74m","ak","AK-74M scout",2),member("uar10","dmr","UAR-10 marksman"),member("ak74m","ak","AK-74M observer")]],
  sf:["SSO special operations team",[...team("hk416","m4","HK416 operator",2),member("uar10","dmr","UAR-10 marksman"),member("pkm","pkm","PKM support gunner"),member("gp25","gp","GP-25 grenadier"),member("hk416","m4","HK416 CLS-trained operator",{cls:true})]],
  mg:["PKM machine-gun team",[member("pkm","pkm","PKM gunner"),member("ak74m","ak","AK-74M assistant"),member("ak74m","ak","AK-74M security")]],
  eng:["Ukrainian assault engineer section",[...team("ak74m","ak","AK-74M assault engineer",3),member("pkm","pkm","PKM engineer support gunner"),member("ak74m","ak","AK-74M breacher · CLS trained",{cls:true})]],
  rpg:["RPG-7V rocket team",[member("rpg7v","rpg","RPG-7V operator"),member("ak74m","ak","AK-74M assistant")]],
  atgm:["Stugna-P anti-tank team",[member("stugna","javelin","Stugna-P operator"),member("ak74m","ak","AK-74M assistant / sight carrier"),member("ak74m","ak","AK-74M security")]],
  drone:["FPV / drone team",[member("fpv","remote","FPV / drone operator"),member("ak74m","ak","AK-74M security"),member("ak74m","ak","AK-74M assistant")]],
  babayaga:["Baba Yaga heavy bomber team",[member("babayaga","babayaga","Baba Yaga heavy UAV operator"),member("ak74m","ak","AK-74M payload assistant"),member("ak74m","ak","AK-74M security")]],
  sniper:["UAR-10 sniper pair",[member("uar10","dmr","UAR-10 marksman"),member("ak74m","ak","AK-74M spotter")]],
  thermo:["Thermobaric rocket team",[member("rshg2","rpg","RShG-2 thermobaric operator"),member("ak74m","ak","AK-74M assistant")]]
 },
 tw:{
  rifle:["ROC line infantry · T91",[...team("t91","t91","T91 rifleman",4),member("t74","lmg","T74 machine-gunner"),member("t85gl","t85","T85 grenade-launcher rifleman"),member("kestrel","at4","Kestrel light anti-armour operator"),member("t91","t91","T91 anti-armour assistant"),member("t91","t91","T91 rifleman · CLS trained",{cls:true})]],
  assault:["ROC assault section",[...team("t91","t91","T91 assault rifleman",3),member("t74","lmg","T74 support gunner"),member("t85gl","t85","T85 grenadier"),member("kestrel","at4","Kestrel assault anti-armour operator"),member("t91","t91","T91 CLS-trained rifleman",{cls:true}),member("t91","t91","T91 assault rifleman")]],
  recon:["ROC reconnaissance patrol",[...team("t91","t91","T91 scout",2),member("t93","dmr","T93 marksman"),member("t91","t91","T91 observer")]],
  sf:["ROC special operations team",[...team("t91","t91","T91 special operations rifleman",2),member("t93","dmr","T93 precision marksman"),member("t74","lmg","T74 support gunner"),member("kestrel","at4","Kestrel anti-armour operator"),member("t91","t91","T91 CLS-trained operator",{cls:true})]],
  mg:["T74 machine-gun team",[member("t74","lmg","T74 gunner"),member("t91","t91","T91 assistant"),member("t91","t91","T91 security")]],
  eng:["ROC assault engineer section",[...team("t91","t91","T91 assault engineer",3),member("t74","lmg","T74 engineer support gunner"),member("t91","t91","T91 breacher · CLS trained",{cls:true})]],
  rpg:["Kestrel light anti-armour team",[member("kestrel","at4","Kestrel operator"),member("t91","t91","T91 assistant")]],
  atgm:["Javelin anti-tank team",[member("javelin","javelin","Javelin operator"),member("t91","t91","T91 assistant"),member("t91","t91","T91 security")]],
  drone:["FPV / drone team",[member("fpv","remote","FPV / drone operator"),member("t91","t91","T91 security"),member("t91","t91","T91 assistant")]],
  sniper:["T93 sniper pair",[member("t93","dmr","T93 marksman"),member("t91","t91","T91 spotter")]]
 },
 il:{
  rifle:["Israeli infantry section · Tavor X95",[...team("tavorx95","tavor","Tavor X95 rifleman",4),member("negev","lmg","Negev light machine-gunner"),member("gl40","gp","40 mm grenade-launcher rifleman"),member("matador","rpg","MATADOR anti-armour rifleman"),member("tavorx95","tavor","Tavor X95 rifleman · CLS trained",{cls:true})]],
  assault:["Israeli assault section",[...team("tavorx95","tavor","Tavor X95 assault rifleman",3),member("negev","lmg","Negev assault gunner"),member("gl40","gp","40 mm grenadier"),member("matador","rpg","MATADOR assault anti-armour rifleman"),member("tavorx95","tavor","Tavor X95 CLS-trained rifleman",{cls:true}),member("tavorx95","tavor","Tavor X95 assault rifleman")]],
  recon:["Israeli reconnaissance patrol",[...team("tavorx95","tavor","Tavor X95 scout",2),member("sr25","dmr","SR-25 marksman"),member("tavorx95","tavor","Tavor X95 observer")]],
  sf:["Israeli special operations team",[...team("tavorx95","tavor","Tavor X95 operator",2),member("sr25","dmr","SR-25 marksman"),member("negev","lmg","Negev support gunner"),member("gl40","gp","40 mm grenadier"),member("tavorx95","tavor","Tavor X95 CLS-trained operator",{cls:true})]],
  mg:["Negev machine-gun team",[member("negev","lmg","Negev gunner"),member("tavorx95","tavor","Tavor X95 assistant"),member("tavorx95","tavor","Tavor X95 security")]],
  eng:["Israeli assault engineer section",[...team("tavorx95","tavor","Tavor X95 assault engineer",3),member("negev","lmg","Negev engineer support gunner"),member("tavorx95","tavor","Tavor X95 breacher · CLS trained",{cls:true})]],
  rpg:["MATADOR anti-armour team",[member("matador","rpg","MATADOR operator"),member("tavorx95","tavor","Tavor X95 assistant")]],
  atgm:["SPIKE anti-tank team",[member("spike","spike","SPIKE missile operator"),member("tavorx95","tavor","Tavor X95 assistant"),member("tavorx95","tavor","Tavor X95 security")]],
  drone:["FPV / drone team",[member("fpv","remote","FPV / drone operator"),member("tavorx95","tavor","Tavor X95 security")]],
  sniper:["SR-25 sniper pair",[member("sr25","dmr","SR-25 marksman"),member("tavorx95","tavor","Tavor X95 spotter")]]
 },
 ir:{
  rifle:["Iranian line squad · G3A3",[...team("g3a3","ak","G3A3 rifleman",4),member("pkm","pkm","PKM gunner"),member("hk79","gp","HK79 rifle-mounted grenade launcher"),member("rpg7v","rpg","RPG-7 anti-armour rifleman"),member("g3a3","ak","G3A3 rifleman · CLS trained",{cls:true})]],
  assault:["Iranian assault squad · Khaybar",[...team("khaybar","ak","Khaybar assault rifleman",3),member("pkm","pkm","PKM support gunner"),member("hk79","gp","HK79 grenadier"),member("rpg7v","rpg","RPG-7 assault anti-armour rifleman"),member("khaybar","ak","Khaybar CLS-trained rifleman",{cls:true}),member("khaybar","ak","Khaybar assault rifleman")]],
  recon:["Iranian reconnaissance patrol",[...team("khaybar","ak","Khaybar scout",2),member("svd","dmr","SVD marksman"),member("g3a3","ak","G3A3 observer")]],
  sf:["Iranian special operations team",[...team("khaybar","ak","Khaybar operator",2),member("svd","dmr","SVD marksman"),member("pkm","pkm","PKM support gunner"),member("hk79","gp","HK79 grenadier"),member("khaybar","ak","Khaybar CLS-trained operator",{cls:true})]],
  mg:["PKM machine-gun team",[member("pkm","pkm","PKM gunner"),member("g3a3","ak","G3A3 assistant"),member("g3a3","ak","G3A3 security")]],
  eng:["Iranian assault engineer section",[...team("g3a3","ak","G3A3 assault engineer",3),member("pkm","pkm","PKM engineer support gunner"),member("g3a3","ak","G3A3 breacher · CLS trained",{cls:true})]],
  rpg:["RPG-7 rocket team",[member("rpg7v","rpg","RPG-7 operator"),member("g3a3","ak","G3A3 assistant")]],
  atgm:["Dehlavieh anti-tank team",[member("dehlavieh","kornet","Dehlavieh missile operator"),member("g3a3","ak","G3A3 assistant"),member("g3a3","ak","G3A3 security")]],
  drone:["FPV / drone team",[member("fpv","remote","FPV / drone operator"),member("akm","ak","AKM security"),member("akm","ak","AKM assistant")]],
  sniper:["SVD sniper pair",[member("svd","dmr","SVD marksman"),member("g3a3","ak","G3A3 spotter")]]
 },
 ps:{
  rifle:["Light irregular infantry group · AKM",[...team("akm","ak","AKM rifleman",2),member("pkm","pkm","PKM gunner"),member("gp25","gp","GP-25 grenade-launcher rifleman"),member("rpg7v","rpg","RPG-7 anti-armour rifleman"),member("akm","ak","AKM rifleman · CLS trained",{cls:true})]],
  assault:["Urban assault group · AKM",[...team("akm","ak","AKM assault rifleman",2),member("pkm","pkm","PKM support gunner"),member("gp25","gp","GP-25 grenadier"),member("rpg7v","rpg","RPG-7 assault anti-armour rifleman"),member("akm","ak","AKM CLS-trained rifleman",{cls:true})]],
  recon:["Irregular reconnaissance cell",[...team("akm","ak","AKM scout",2),member("svd","dmr","SVD marksman")]],
  sf:["Scenario special operations cell",[...team("akm","ak","AKM operator",2),member("svd","dmr","SVD marksman"),member("pkm","pkm","PKM support gunner"),member("akm","ak","AKM CLS-trained operator",{cls:true})]],
  mg:["PKM machine-gun team",[member("pkm","pkm","PKM gunner"),member("akm","ak","AKM assistant")]],
  eng:["Field assault engineering group",[member("akm","ak","AKM assault engineer"),member("pkm","pkm","PKM support gunner"),member("akm","ak","AKM breacher · CLS trained",{cls:true})]],
  rpg:["RPG-7 team",[member("rpg7v","rpg","RPG-7 operator"),member("akm","ak","AKM assistant")]],
  atgm:["Reported ATGM team",[member("kornet","kornet","ATGM operator · scenario-specific"),member("akm","ak","AKM assistant")]],
  drone:["FPV / drone team",[member("fpv","remote","FPV / drone operator"),member("akm","ak","AKM security")]],
  sniper:["SVD sniper pair",[member("svd","dmr","SVD marksman"),member("akm","ak","AKM spotter")]]
 }
};
for(const [f,classes] of Object.entries(nationalRoster))for(const [k,[name,items]] of Object.entries(classes))SIDES[f][k]=[name,items];
const riflePersonnel={ua:10,ru:7,tw:9,cn:9,il:8,ps:6,ir:8,us:9};
for(const [f,n] of Object.entries(riflePersonnel)){SIDES[f].unitCostScale=SIDES[f].unitCostScale||{};SIDES[f].unitCostScale.rifle=(SIDES[f].unitCostScale.rifle||1)*(.85+(n-6)*.05)}
delete SIDES.ru.babayaga;
for(const f of Object.keys(SIDES)){if(SIDES[f].drone)SIDES[f].drone[0]="FPV / Drone Team";if(SIDES[f].babayaga)SIDES[f].babayaga[0]="Baba Yaga heavy bomber team"}
Object.assign(WP,{hk79:{...WP.gl,r:32,s:20,a:.71,cd:5.2,n:1,sp:2.5,sup:30}});
KINDS.rifle.cost=160;KINDS.assault.cost=210;KINDS.recon.cost=190;KINDS.sf.cost=330;KINDS.mg.cost=145;KINDS.eng.cost=180;KINDS.rpg.cost=130;KINDS.atgm.cost=225;KINDS.drone.cost=185;KINDS.babayaga.cost=295;KINDS.sniper.cost=180;
KINDS.thermo={cost:145,cd:24};if(!KEYS.includes("thermo"))KEYS.push("thermo");
for(const f of ["ru","ua"]){if(!SIDES[f].thermo)SIDES[f].thermo=[f==="ru"?"RShG-2 thermobaric rocket team":"Thermobaric rocket team",[member("rshg2","rpg","RShG-2 thermobaric operator"),member(f==="ru"?"ak74m":"ak74m","ak",f==="ru"?"AK-74M assistant":"AK-74M assistant")]]}

const basePackages={
  us:{rifle:[["M4A1 standard","m4a1","m4",0,0],["M4A1 + combat optics","m4a1","m4",1,12],["M27 IAR rifle package","m27","m4",1,20]],assault:[["M27 IAR assault","m27","m4",0,0],["M27 IAR + optics","m27","m4",1,12]],sf:[["Mk 18 CQBR","mk18","m4",1,0]]},
  cn:{rifle:[["QBZ-95 standard","qbz95","qbz",0,0],["QBZ-191 modernisation","qbz191","qbz",1,15]],assault:[["QBZ-191 assault","qbz191","qbz",0,0],["QBZ-191 + optics","qbz191","qbz",1,12]],sf:[["QBZ-191 special operations","qbz191","qbz",1,0]]},
  ru:{rifle:[["AK-74M standard","ak74m","ak",0,0],["AK-12 modernisation","ak12","ak",1,15]],assault:[["AK-12 assault","ak12","ak",0,0],["AK-12 + optics","ak12","ak",1,12]],sf:[["AK-12 special operations","ak12","ak",1,0]]},
  ua:{rifle:[["AK-74M standard","ak74m","ak",0,0],["UAR-15 modernisation","uar15","m4",1,18]],assault:[["UAR-15 assault","uar15","m4",0,0],["UAR-15 + optics","uar15","m4",1,12]],sf:[["HK416 / UAR-15 package","hk416","m4",1,0]]},
  tw:{rifle:[["T91 standard","t91","t91",0,0],["T91 + optic","t91","t91",1,10]],assault:[["T91 assault","t91","t91",0,0],["T91 optic assault","t91","t91",1,10]],sf:[["T91 special operations","t91","t91",1,0]]},
  il:{rifle:[["Tavor X95 standard","tavorx95","tavor",0,0],["Tavor X95 + optic","tavorx95","tavor",1,10]],assault:[["Tavor X95 assault","tavorx95","tavor",0,0],["Tavor X95 optic assault","tavorx95","tavor",1,10]],sf:[["Tavor X95 special operations","tavorx95","tavor",1,0]]},
  ir:{rifle:[["G3A3 standard","g3a3","ak",0,0],["Khaybar modernisation","khaybar","ak",1,18]],assault:[["Khaybar assault","khaybar","ak",0,0],["Khaybar + optics","khaybar","ak",1,12]],sf:[["Khaybar special operations","khaybar","ak",1,0]]},
  ps:{rifle:[["AKM standard","akm","ak",0,0],["AK-pattern + optic","akm","ak",1,10]],assault:[["AKM assault","akm","ak",0,0],["AK-pattern optic assault","akm","ak",1,10]],sf:[["AKM special operations","akm","ak",1,0]]}
};
Object.assign(WP,{qbz95:{...WP.rifle,r:32,s:9.5,a:.49,cd:1.38,n:3,sup:4}});
Object.assign(WP,{pf89:{...WP.pf89,r:34,s:24,h:90,a:.38,cd:9.2,sp:2.1,sup:36},rshg2:{...WP.rshg2,r:34,s:30,h:24,a:.38,cd:10,sp:2.2,sup:40}});
Object.assign(WP,{ak74m:{...WP.ak74m,r:39},qbz95:{...WP.qbz95,r:37},t91:{...WP.t91,r:40},g3a3:{...WP.g3a3,r:38},akm:{...WP.akm,r:35},m4a1:{...WP.m4a1,r:42},tavorx95:{...WP.tavorx95,r:40},ak12:{...WP.ak12,r:40},qbz191:{...WP.qbz191,r:42},uar15:{...WP.uar15,r:43},hk416:{...WP.hk416,r:44},m27:{...WP.m27,r:44}});
const isRifleRole=m=>/rifleman|rifle operator|team leader|assistant|security|spotter|observer|combat lifesaver|cls|sapper|engineer/i.test(m.label||"");
function pkgFor(f,k){return basePackages[f]?.[k]||null}
function currentPackage(f,k){const opts=pkgFor(f,k);if(!opts)return 0;const id=save.infantryPackages?.[f]?.[k]||0;return clampN(Number(id)||0,0,opts.length-1)}
function selectedPackage(f,k){const opts=pkgFor(f,k);return opts?.[currentPackage(f,k)]||null}
window.IRON_LINE_INFANTRY_PACKAGE_COSTS=Object.fromEntries(Object.entries(basePackages).map(([f,classes])=>[f,Object.fromEntries(Object.entries(classes).map(([k,opts])=>[k,opts.map(p=>p[4]||0)]))]));
window.IRON_LINE_INFANTRY_SELECTED_PACKAGES=save.infantryPackages||{};
function configureMember(m, pkg){
 if(!pkg||!isRifleRole(m))return;
 m.w=[pkg[1]];m.s=pkg[2];m.weaponPackage=pkg[0];m.cls=/CLS trained/i.test(m.label||"");const labelSwap={qbz191:["QBZ-95","QBZ-191"],ak12:["AK-74M","AK-12"],uar15:["AK-74M","UAR-15"],khaybar:["G3A3","Khaybar"],m27:["M4A1","M27 IAR"]}[pkg[1]];if(labelSwap&&m.label)m.label=m.label.replace(labelSwap[0],labelSwap[1]);
 if(pkg[3]){m.unitAcc=(m.unitAcc||0)+.075;m.unitRange=(m.unitRange||1)*1.06;m.optics=true}
}
const ARMOUR_PACKAGES={
 standard:{label:"Standard field kit",cost:0,dr:0,mobility:1},
 reinforced:{label:"Reinforced soft armour",cost:10,dr:.025,mobility:.99},
 plate:{label:"Plate carrier / heavy protection",cost:20,dr:.05,mobility:.96}
};
const ARMOUR_CLASSES=["rifle","assault","recon","sf","mg","eng","rpg","atgm","sniper","thermo"];
const selectedArmour=(f,k)=>{const v=save.infantryArmourPackages?.[f]?.[k]||"standard";return ARMOUR_PACKAGES[v]?v:"standard"};
window.IRON_LINE_INFANTRY_ARMOUR_COSTS=Object.fromEntries(ARMOUR_CLASSES.map(k=>[k,{standard:0,reinforced:10,plate:20}]));
window.IRON_LINE_INFANTRY_SELECTED_ARMOUR=save.infantryArmourPackages||{};
const caps={rifle:4,assault:3,recon:3,sf:2,mg:3,eng:3,rpg:3,atgm:3,drone:3,babayaga:2,sniper:2,thermo:2};
const oldSpawn=spawn;
spawn=function(p,k,lane,free,at){
 const side=G?.P?.[p]?.key||G?.P?.[p]?.D?.key;
 const cap=caps[k];
 if(!free&&Number.isFinite(cap)){
  const used=(G.U||[]).filter(u=>u.p===p&&u.k===k&&u.m?.some(m=>m.hp>0)).length;
  if(used>=cap){if(p===G.me||G.mode==="pvp")toast("UNIT CAP REACHED · "+k.toUpperCase()+" "+used+"/"+cap,1300);return null}
 }
 const u=oldSpawn(p,k,lane,free,at);
 if(!u||u.K?.armor)return u;
 if(k==="assault")for(const m of u.m){m.hp=50;m.max=50}
 const nation=G.P[p].key;
 const pkg=selectedPackage(nation,k);
 const baseArmour={rifle:.035,assault:.18,recon:.06,sf:.22,mg:.05,eng:.10,rpg:.04,atgm:.04,drone:.025,babayaga:.025,sniper:.06,thermo:.04}[k]||.035;
  const armourKit=selectedArmour(nation,k),armour= Math.min(.28,baseArmour+ARMOUR_PACKAGES[armourKit].dr);
 const training={rifle:1,assault:1.20,recon:1.08,sf:1.28,mg:1.03,eng:1.1,rpg:1.02,atgm:1.05,drone:1.04,babayaga:1.05,sniper:1.14,thermo:1.02}[k]||1;
 for(const m of u.m){
  configureMember(m,pkg);
  m.armourClass=armour;
  m.damageReduction=armour;
  m.trainingTier=training;
  m.unitAcc=(m.unitAcc||0)+({rifle:0,assault:.18,recon:.09,sf:.22,mg:.02,eng:.08,rpg:.02,atgm:.04,drone:.03,babayaga:.03,sniper:.15,thermo:.02}[k]||0);
  m.unitRate=(m.unitRate||0)+({rifle:0,assault:.18,recon:.06,sf:.20,mg:.03,eng:.05,rpg:.02,atgm:.03,drone:.02,babayaga:.02,sniper:.05,thermo:.02}[k]||0);
  m.unitNerve=(m.unitNerve||0)+({rifle:0,assault:.20,recon:.08,sf:.26,mg:.04,eng:.08,rpg:.02,atgm:.04,drone:.04,babayaga:.04,sniper:.12,thermo:.02}[k]||0);
  m._infantry20=true;
 }
 u.doctrinePackage=pkg?.[0]||"National standard";
 u.armourProfile=armour;u.armourKit=ARMOUR_PACKAGES[armourKit].label;u.armourMobility=ARMOUR_PACKAGES[armourKit].mobility;
 return u;
};
// A direct hard cap applies equally to the player and all AI commanders because all deploy through spawn().
const oldFindRescuer=findRescuer;
findRescuer=function(casualty){
 const ordinary=oldFindRescuer(casualty);
 const side=casualty.p,lane=casualty.lane??0;
 let best=null,score=Infinity;
 for(const u of G.U||[]){if(u.p!==side||u.K?.armor||u.lane!==lane)continue;
  for(const m of u.m||[]){if(!m.cls||m.hp<=0||m.res||(m.pin||0)>78)continue;
   const d=Math.hypot(m.x-casualty.x,m.y-casualty.y);if(d<46&&d<score){best=m;score=d}
  }
 }
 if(!best)return ordinary;
 if(!ordinary)return best;
 const normal=Math.hypot(ordinary.x-casualty.x,ordinary.y-casualty.y);
 return score<=normal+10?best:ordinary;
};
const oldShoot=shoot;
shoot=function(u,m,wi,wname,dt){
 // Hardened training reduces the incoming suppression penalty before accuracy and reload are calculated.
 if(m&&u?.k==="assault")m.pin=Math.max(0,(m.pin||0)*.60);
 else if(m&&u?.k==="sf")m.pin=Math.max(0,(m.pin||0)*.45);
 return oldShoot(u,m,wi,wname,dt);
};
// Special forces deploy a short defensive smoke screen on first contact, with a squad-level cooldown.
const oldHurt=hurt;
hurt=function(u,m,d,by,kind){
 const was=m?.hp||0;
 const out=oldHurt(u,m,d,by,kind);
 if(was>0&&m&&u&&!u.K?.armor&&u.k==="sf"&&d>0&&(u.autoSmokeT||0)<=0){
  const alive=u.m.filter(x=>x.hp>0);
  if(alive.length){
   const x=alive.reduce((n,x)=>n+x.x,0)/alive.length,y=alive.reduce((n,x)=>n+x.y,0)/alive.length;
   G.smokeZones=G.smokeZones||[];G.smokeZones.push({x,y,r:10,t:5.5,auto:true});
   if(typeof smoke==="function")for(let i=0;i<5;i++)smoke(x+(Math.random()-.5)*5,y+(Math.random()-.5)*2,.2,2.2,3.5,"#77786f",.5);
   u.autoSmokeT=24;
   u.moraleShieldT=5.5;
  }
 }
 return out;
};
const oldStep=step;
step=function(dt){
 if(G?.U)for(const u of G.U){u.autoSmokeT=Math.max(0,(u.autoSmokeT||0)-dt);if(u.moraleShieldT>0){u.moraleShieldT=Math.max(0,u.moraleShieldT-dt);for(const m of u.m||[])if(m.hp>0)m.unitNerve=Math.max(m.unitNerve||0,(m._baseNerve||0)+.12)}}
 return oldStep(dt);
};
// Make armour and equipment visible in the selected squad's detail panel without hiding individual weapons.
const oldPanel=panel;
panel=function(){const r=oldPanel();try{
 const u=G?.U?.find(x=>x.id===G.sel);if(!u||u.K?.armor)return r;
 const node=document.querySelector(".unitPanel,.unitDetail,.selectedUnit,.panelUnit");
 if(node&&!node.querySelector(".infantry20Summary")){
  const b=document.createElement("div");b.className="infantry20Summary";
  b.textContent="ARMOUR "+Math.round((u.armourProfile||0)*100)+"%  ·  "+(u.armourKit||"Standard field kit")+"  ·  "+(u.doctrinePackage||"National standard")+"  ·  "+u.m.length+" PERSONNEL";
  node.appendChild(b);
 }
 }catch(e){}return r};
function renderPackageSelector(){
 const root=document.getElementById("armoryStore");if(!root||typeof armoryFaction==="undefined")return;
 root.querySelector(".infantryPackagePanel")?.remove();
 const f=armoryFaction;
 const section=document.createElement("section");section.className="infantryPackagePanel";
 const title=document.createElement("h2");title.textContent="INFANTRY WEAPON PACKAGES";
 const sub=document.createElement("p");sub.textContent="Select national weapon modernisation packages. Changes affect the actual soldiers deployed in battle; optics improve accuracy and effective range, not weapon damage.";
 section.append(title,sub);
 for(const k of ["rifle","assault","sf"]){
  const opts=pkgFor(f,k);if(!opts)continue;
  const row=document.createElement("div");row.className="infantryPackageRow";
  const label=document.createElement("b");label.textContent=k.toUpperCase();row.append(label);
  opts.forEach((opt,i)=>{
   const b=document.createElement("button");b.type="button";b.className="infantryPackageChoice"+(currentPackage(f,k)===i?" active":"");
   b.textContent=opt[0]+(opt[3]?" · OPTICS":"")+(opt[4]?" · +"+opt[4]+" SUP":"");
   b.onclick=()=>{save.infantryPackages=save.infantryPackages||{};save.infantryPackages[f]=save.infantryPackages[f]||{};save.infantryPackages[f][k]=i;persist();renderArmory()};
   row.append(b);
  });
  section.append(row);
 }
 const armourTitle=document.createElement("h2");armourTitle.textContent="INFANTRY PROTECTION KITS";
 section.append(armourTitle);
 const armourSub=document.createElement("p");armourSub.textContent="Choose protection per infantry class. Better protection adds a small supply surcharge and slightly reduces mobility.";section.append(armourSub);
 const armourStyle=document.createElement("style");armourStyle.textContent=".infantryArmourChoice{margin:4px;padding:8px 10px;border:1px solid #59634c;background:#20271f;color:#e5e8dc;border-radius:4px;cursor:pointer}.infantryArmourChoice.active{border-color:#c4ad69;background:#3a3a29}.infantryArmourRow{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin:8px 0}.infantryArmourRow b{min-width:76px}";section.append(armourStyle);
 for(const k of ARMOUR_CLASSES){if(!SIDES[f][k])continue;const row=document.createElement("div");row.className="infantryArmourRow";const label=document.createElement("b");label.textContent=k.toUpperCase();row.append(label);
  for(const id of Object.keys(ARMOUR_PACKAGES)){const opt=ARMOUR_PACKAGES[id],b=document.createElement("button");b.type="button";b.className="infantryArmourChoice"+(selectedArmour(f,k)===id?" active":"");b.textContent=opt.label+(opt.cost?" · +"+opt.cost+" SUP":"");b.onclick=()=>{save.infantryArmourPackages=save.infantryArmourPackages||{};save.infantryArmourPackages[f]=save.infantryArmourPackages[f]||{};save.infantryArmourPackages[f][k]=id;window.IRON_LINE_INFANTRY_SELECTED_ARMOUR=save.infantryArmourPackages;persist();renderArmory()};row.append(b)}
  section.append(row);
 }
 const note=document.createElement("small");note.textContent="Unit hard caps apply to both player and AI. Rifle squads are capped at 4; assault 3; recon 3; special forces 2 per commander.";
 section.append(note);root.append(section);
}
const oldRender=renderArmory;
renderArmory=function(){const v=oldRender();renderPackageSelector();return v};
window.IRON_LINE_INFANTRY_V020=Object.freeze({version:VERSION,caps,packages:basePackages,armourPackages:ARMOUR_PACKAGES,armour:{rifle:.035,assault:.18,recon:.06,sf:.22},weaponDamageSource:"individual WP profile"});
window.dispatchEvent(new CustomEvent("ironline:infantry-ready",{detail:{version:VERSION}}));
})();