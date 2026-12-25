
"use strict";
const $=id=>document.getElementById(id),R=Math.random,uiText=(en,zh)=>((window.IRON_LINE_I18N?.getLanguage?.()||localStorage.getItem("ironLineLang")||"en")==="zh"?zh:en),clamp=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2;
const {mk,rnd,poly,limb,disc,gun,spriteCache,proneSprite,soldierSprite,vehicleSprite,helicopterSprite,VEH,crater,trench,stain}=window.IRON_LINE_RENDER_PRIMITIVES;
function drawFlag(cv,key){const g=cv.getContext("2d"),f=(c,y,h)=>{g.fillStyle=c;g.fillRect(0,y,60,h)};
 if(key==="il"){f("#fff",0,40);f("#1767a8",6,7);f("#1767a8",27,7);g.strokeStyle="#1767a8";g.lineWidth=2;g.beginPath();g.moveTo(25,12);g.lineTo(35,28);g.moveTo(35,12);g.lineTo(25,28);g.stroke()}else if(key==="ps"){f("#fff",0,40);f("#111",0,13);f("#16864b",27,13);g.fillStyle="#d22";g.beginPath();g.moveTo(0,0);g.lineTo(24,20);g.lineTo(0,40);g.fill()}else if(key==="ir"){f("#23965b",0,13);f("#fff",13,14);f("#d22",27,13)}else if(key==="us"){f("#b22234",0,40);for(let y=4;y<40;y+=6)f("#fff",y,3);g.fillStyle="#3c3b6e";g.fillRect(0,0,26,22)}else if(key==="ua"){f("#1f6fc4",0,20);f("#f2cf2e",20,20)}else if(key==="ru"){f("#eee",0,14);f("#2a4da0",14,13);f("#c8362c",27,13)}
 else{f(key==="tw"?"#c8262c":"#d8261c",0,40);g.fillStyle="#1c3a8c";if(key==="tw"){g.fillRect(0,0,30,20);disc(g,15,10,6,"#fff")}else{g.fillStyle="#ffd93a";const star=(x,y,r)=>{g.beginPath();for(let i=0;i<10;i++){const a=i*TAU/10-TAU/4,q=i%2?r*.4:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};star(12,11,8);for(const p of[[23,4],[27,9],[27,16],[23,21]])star(p[0],p[1],2.8)}}}
/* ---------- data ---------- */
// range, dmg vs soft, vs armour, hit chance, seconds between, rounds per burst, splash, kind
const WP={rifle:{r:34,s:11,h:0,a:.52,cd:1.3,n:3,sup:5},lmg:{r:46,s:9,h:0,a:.38,cd:1.1,n:8,sup:17},pkm:{r:54,s:11,h:.5,a:.42,cd:1.15,n:11,sup:25},m2:{r:60,s:17,h:4,a:.44,cd:1.35,n:9,sup:34},
 gl:{r:32,s:22,h:6,a:.75,cd:5,n:1,sp:2.6,sup:34,k:"gl"},rpg:{r:48,s:18,h:130,a:.62,cd:7,n:1,sp:2.6,sup:30,k:"rocket"},atgm:{r:85,s:14,h:230,a:.9,cd:10,n:1,sp:2.2,sup:30,k:"missile"},thermo:{r:32,s:78,h:25,a:.32,cd:9,n:1,sp:4.4,sup:40,k:"rocket"},heavyDrone:{r:88,s:62,h:85,a:.72,cd:9,n:1,sp:4,sup:75,k:"fpv"},tos:{r:92,s:125,h:45,a:.8,cd:8,n:1,sp:7,sup:100,k:"shell"},
 dmr:{r:68,s:34,h:0,a:.75,cd:2.8,n:1,sup:30},precision:{r:108,s:46,h:0,a:.91,cd:4.1,n:1,sup:36},fpv:{r:110,s:30,h:150,a:.75,cd:7.5,n:1,sp:2.6,sup:40,k:"fpv"},none:{r:0,s:0,h:0,a:0,cd:9,n:0},
 autocannon:{r:62,s:24,h:74,a:.68,cd:2.3,n:1,sp:2.4,sup:34,k:"shell"},how:{r:135,s:46,h:80,a:.6,cd:9,n:1,sp:5,sup:65,k:"shell"},cannon:{r:80,s:36,h:190,a:.82,cd:4.8,n:1,sp:3.6,sup:60,k:"shell"},auto:{r:60,s:15,h:30,a:.58,cd:1.3,n:4,sup:18},gun100:{r:66,s:34,h:95,a:.76,cd:4.2,n:1,sp:3.2,sup:55,k:"shell"},coax:{r:46,s:8,h:0,a:.36,cd:1.2,n:9,sup:19}};
Object.assign(WP,{
 ak74m:{...WP.rifle,a:.55,cd:1.25,sup:5},ak12:{...WP.rifle,a:.57,cd:1.22,sup:5},
 t91:{...WP.rifle,a:.56,cd:1.2,sup:5},qbz191:{...WP.rifle,a:.57,cd:1.22,sup:5},
 tavor:{...WP.rifle,a:.59,cd:1.25,sup:5},akpattern:{...WP.rifle,a:.49,cd:1.4,sup:4},
 khaybar:{...WP.rifle,a:.54,cd:1.3,sup:5},m4a1:{...WP.rifle,a:.58,cd:1.22,sup:5},
 at4:{...WP.rpg,r:42,s:14,h:92,a:.68,cd:7.2,n:1,sp:2.2,sup:25},
 stugna:{...WP.atgm,r:82,h:215,a:.86,cd:11},kornet:{...WP.atgm,r:88,h:235,a:.88,cd:10.5},
 javelin:{...WP.atgm,r:84,h:225,a:.9,cd:11.5},hj12:{...WP.atgm,r:80,h:220,a:.86,cd:11.5},
 spike:{...WP.atgm,r:92,h:245,a:.91,cd:12},dehlavieh:{...WP.atgm,r:86,h:230,a:.87,cd:11},
 m240:{...WP.lmg,r:52,s:12,a:.44,cd:1.15,n:9,sup:22},m249:{...WP.lmg,r:48,s:10,a:.43,cd:1.08,n:9,sup:20},pkp:{...WP.pkm,r:55,s:12,a:.43,cd:1.12,n:11,sup:24},negev:{...WP.lmg,r:50,s:11,a:.45,cd:1.05,n:9,sup:21},t75:{...WP.lmg,r:47,s:10,a:.42,cd:1.08,n:8,sup:18},qjy201:{...WP.lmg,r:49,s:11,a:.42,cd:1.1,n:9,sup:20}
});
// member = [weapon stats, sprite weapon, label]
const M=(w,s,n,extra={})=>Object.assign({w,s,n},extra);
const SIDES={
ua:{name:"Ukraine",unitPriceScale:1,supplyScale:1,unitCostScale:{rifle:.90,mg:1.05,atgm:1.05,drone:.62},unitUnlockScale:{rifle:.90,drone:.80},eng:["Sapper section",[M("rifle","ak","Sapper (leader)"),M("rifle","m4","Sapper"),M("rifle","ak","Sapper"),M("rifle","m4","Sapper")]],short:"UKRAINE",tag:"#54a8ff",fire:["155 mm artillery","HIMARS rocket strike","FPV drone strike"],fireProfiles:["barrage","precision","drone"],veh:{ifv:["bradley","M2 Bradley","auto"],tank:["leo","Leopard 2A6","cannon"]},
 rifle:["Infantry squad",[M("ak74m","ak","AK-74 (leader)"),M("lmg","rpk","RPK-74"),M("pkm","pkm","PKM"),M("rpg","rpg","RPG-7"),M("gl","gp","AK + GP-25"),M("rifle","m4","M4 carbine"),M("rifle","ak","AK-74 rifleman"),M("rifle","m4","M4 carbine rifleman"),M("gl","gp","Grenadier / GP-25"),M("rifle","ak","Rifleman / assistant")]],
 mg:["Heavy gun team",[M("m240","m2","M240 machine gun"),M("rifle","ak","AK-74"),M("rifle","m4","M4 carbine")]],
 rpg:["RPG team",[M("rpg","rpg","RPG launcher"),M("rifle","m4","Assistant / security"),M("rifle","m4","Assistant / security")]],
 atgm:["ATGM team",[M("stugna","javelin","Stugna-P guided missile"),M("rifle","m4","Assistant / security"),M("rifle","m4","Assistant / security")]],
 drone:["Large FPV drone section",[M("fpv","remote","FPV pilot 1"),M("rifle","ak","Security / payload operator 1"),M("fpv","remote","FPV pilot 2"),M("rifle","m4","Security / payload operator 2"),M("rifle","ak","Section leader / spotter")]],babayaga:["Baba Yaga heavy bomber team",[M("heavyDrone","remote","Heavy UAV pilot"),M("rifle","ak","Security / payload operator"),M("rifle","m4","Security / payload operator")]],hkvol:["Hong Kong volunteer reconnaissance team · fictional",[M("dmr","dmr","Volunteer observer / marksman"),M("rifle","m4","Reconnaissance partner")]],sniper:["Sniper pair",[M("dmr","dmr","Sniper rifle"),M("rifle","m4","Spotter M4")]]},
ru:{name:"Russia",unitPriceScale:.94,supplyScale:.92,unitCostScale:{rifle:.82,mg:.95,eng:1.30,rpg:.92,atgm:1.08},unitUnlockScale:{rifle:.85,eng:1.22},eng:["Armoured assault engineer section",[M("ak12","ak","Assault engineer (leader)",{hp:54,max:54,damageReduction:.16}),M("pkm","pkm","Assault engineer / gunner",{hp:54,max:54,damageReduction:.16}),M("ak12","ak","Assault engineer",{hp:54,max:54,damageReduction:.16}),M("ak12","ak","Assault engineer",{hp:54,max:54,damageReduction:.16}),M("ak12","ak","Assault engineer",{hp:54,max:54,damageReduction:.16}),M("ak12","ak","Assault engineer",{hp:54,max:54,damageReduction:.16})]],short:"RUSSIA",tag:"#ff6b52",fire:["152 mm artillery","FAB glide bomb","Grad rocket salvo"],fireProfiles:["barrage","precision","salvo"],veh:{ifv:["bmp","BMP-3","gun100"],tank:["t90","T-90M","cannon"],tos:["tos","TOS-1A Solntsepyok","tos"]},
 rifle:["Motor rifle squad",[M("ak12","ak","AK-12 (leader)"),M("lmg","rpk","RPK-74"),M("pkm","pkm","PKM"),M("rpg","rpg","RPG-7V"),M("gl","gp","AK + GP-25"),M("rifle","ak","AK-74M"),M("rifle","ak","Motor rifleman")]],
 mg:["PKP team",[M("pkp","pkm","PKP machine gun"),M("pkm","pkm","PKM"),M("rifle","ak","AK-74M")]],
 rpg:["Thermobaric RPG team",[M("thermo","rpg","Thermobaric rocket operator"),M("rifle","ak","Assistant / security"),M("rifle","ak","Assistant / security")]],
 atgm:["ATGM team",[M("kornet","kornet","Kornet guided missile"),M("rifle","ak","Assistant / security"),M("rifle","ak","Assistant / security")]],
 drone:["FPV crew",[M("fpv","remote","FPV pilot"),M("rifle","ak","AK-74M"),M("rifle","ak","AK-12")]],sniper:["Marksman pair",[M("dmr","dmr","SVD"),M("rifle","ak","AK-74M")]]},
tw:{name:"Taiwan (ROC)",unitPriceScale:1.05,supplyScale:1,unitCostScale:{rifle:1.02,mg:1.08,eng:1.02,sniper:1.45,atgm:1.08},unitUnlockScale:{sniper:1.50},eng:["Engineer section",[M("rifle","t91","Sapper (leader)"),M("rifle","t91","Sapper"),M("rifle","t91","Sapper"),M("rifle","t91","Sapper")]],short:"TAIWAN",tag:"#4fd2f0",fire:["155 mm artillery","Thunderbolt-2000 rocket barrage","Air-support call"],fireProfiles:["barrage","salvo","precision"],veh:{ifv:["cm34","CM-34 Clouded Leopard","auto"],tank:["abrams","M1A2T Abrams","cannon"]},
 rifle:["Infantry squad",[M("t91","t91","T91 (leader)"),M("lmg","lmg","T75 SAW"),M("lmg","lmg","T75 SAW"),M("rpg","at4","Kestrel rocket"),M("gl","t85","T91 + T85"),M("rifle","t91","T91"),M("rifle","t91","T91 rifleman"),M("rifle","t91","T91 rifleman"),M("rifle","t91","T91 grenadier / assistant")]],
 mg:["T75 gun team",[M("t75","lmg","T75 squad automatic weapon"),M("pkm","pkm","T74 GPMG"),M("rifle","t91","T91")]],
 rpg:["RPG team",[M("rpg","rpg","RPG launcher"),M("rifle","t91","Assistant / security"),M("rifle","t91","Assistant / security")]],
 atgm:["ATGM team",[M("javelin","javelin","Guided anti-armour system"),M("rifle","t91","Assistant / security"),M("rifle","t91","Assistant / security")]],
 drone:["Drone crew",[M("fpv","remote","FPV pilot"),M("rifle","t91","T91"),M("rifle","t91","T91")]],sniper:["Elite reconnaissance team",[M("precision","dmr","Precision sniper 1"),M("precision","dmr","Precision sniper 2"),M("rifle","t91","Reconnaissance spotter 1"),M("rifle","t91","Reconnaissance spotter 2")]]},
cn:{name:"China (PLA)",unitPriceScale:.86,supplyScale:.84,unitCostScale:{rifle:.96,mg:1.05,rpg:1.25,atgm:1.28,drone:.90},unitUnlockScale:{rpg:1.22,atgm:1.30},eng:["Engineer section",[M("rifle","qbz","Sapper (leader)"),M("rifle","qbz","Sapper"),M("rifle","qbz","Sapper"),M("rifle","qbz","Sapper")]],short:"CHINA",tag:"#ff6b52",fire:["Naval gunfire","PHL-16 rocket barrage","Air-support call"],fireProfiles:["barrage","salvo","precision"],veh:{ifv:["zbd","ZBD-05 amphibious IFV","auto"],tank:["ztd","ZTD-05 assault gun","gun100"]},
 rifle:["Amphibious squad",[M("qbz191","qbz","QBZ-191 (leader)"),M("lmg","lmg","QJB-201"),M("lmg","lmg","QJB-201"),M("rifle","qbz","Rifleman"),M("dmr","dmr","QBU-191"),M("rifle","qbz","QBZ-191"),M("rifle","qbz","QBZ-191"),M("rifle","qbz","QBZ-191 rifleman"),M("gl","gp","Grenadier / QBZ-191")]],
 mg:["QJY-201 team",[M("qjy201","pkm","QJY-201"),M("qjy201","pkm","QJY-201"),M("rifle","qbz","QBZ-191")]],
 rpg:["Thermobaric rocket team",[M("thermo","rpg","Thermobaric rocket operator 1"),M("thermo","rpg","Thermobaric rocket operator 2"),M("rifle","qbz","Assistant / ammunition bearer 1"),M("rifle","qbz","Assistant / ammunition bearer 2"),M("rifle","qbz","Security / spotter")]],
 atgm:["ATGM section",[M("hj12","hj","HJ-12 launcher 1"),M("hj12","hj","HJ-12 launcher 2"),M("rifle","qbz","Assistant / ammunition bearer 1"),M("rifle","qbz","Assistant / ammunition bearer 2"),M("rifle","qbz","Spotter / security")]],
 drone:["Drone crew",[M("fpv","remote","FPV pilot"),M("rifle","qbz","QBZ-191"),M("rifle","qbz","QBZ-191")]],sniper:["Sniper pair",[M("dmr","dmr","QBU-202"),M("rifle","qbz","QBZ-191")]]},

il:{name:"Israel",unitCostScale:{rifle:1.08,mg:1.12,eng:1.06,rpg:1.05,atgm:1.12,drone:1.08,sniper:1.25},unitUnlockScale:{atgm:1.15,sniper:1.25},short:"IDF",tag:"#78b9d6",fire:["Mortar support","Air-support call","Precision-guided strike"],fireProfiles:["barrage","precision","precision"],unitPriceScale:1.16,supplyScale:1.12,veh:{ifv:["namer","Namer armoured personnel carrier","auto"],tank:["merkava","Merkava Mk.4 main battle tank","cannon"]},
 eng:["Combat engineering section",[M("rifle","m4","Engineer (leader)"),M("rifle","m4","Engineer"),M("rifle","m4","Engineer"),M("rifle","m4","Engineer")]],
 rifle:["Infantry section",[M("tavor","tavor","Tavor rifle (leader)"),M("lmg","lmg","Squad automatic weapon"),M("rifle","m4","Rifleman"),M("rifle","m4","Rifleman"),M("rifle","m4","Rifleman"),M("rifle","m4","Rifleman"),M("rpg","rpg","Support operator"),M("rifle","m4","Rifleman")]],
 mg:["Negev support team",[M("negev","lmg","Negev light machine gun"),M("rifle","m4","Assistant"),M("rifle","m4","Security")]],rpg:["Anti-armour team",[M("rpg","rpg","Launcher operator"),M("rifle","m4","Assistant"),M("rifle","m4","Security")]],atgm:["Guided support team",[M("spike","spike","SPIKE guided system operator"),M("rifle","m4","Assistant"),M("rifle","m4","Security")]],drone:["Reconnaissance drone team",[M("fpv","remote","Remote operator"),M("rifle","m4","Security")]],sniper:["Reconnaissance pair",[M("dmr","dmr","Marksman"),M("rifle","m4","Observer")]]},
ps:{name:"Palestinian Forces",unitCostScale:{rifle:.78,mg:.90,eng:.86,rpg:.88,atgm:1.22,drone:1.05,sniper:1.10},unitUnlockScale:{rifle:.80,rpg:.85},short:"PALESTINIAN",tag:"#7eaa70",fire:["Limited mortar support","Short-range rocket barrage","Observer-directed fire"],fireProfiles:["barrage","salvo","precision"],unitPriceScale:.72,supplyScale:.68,veh:{},
 eng:["Field support team",[M("rifle","ak","Team lead"),M("rifle","ak","Field support"),M("rifle","ak","Field support")]],
 rifle:["Light infantry group",[M("akpattern","ak","Group lead"),M("lmg","rpk","Automatic rifle"),M("rifle","ak","Rifleman"),M("rifle","ak","Rifleman"),M("rpg","rpg","Support operator")]],
 mg:["Light support team",[M("pkm","pkm","Machine gunner"),M("rifle","ak","Assistant")]],rpg:["Support team",[M("rpg","rpg","Launcher operator"),M("rifle","ak","Assistant")]],atgm:["Guided support team",[M("kornet","kornet","Guided system operator"),M("rifle","ak","Assistant")]],drone:["Small reconnaissance team",[M("fpv","remote","Remote operator"),M("rifle","ak","Assistant")]],sniper:["Observer pair",[M("dmr","dmr","Observer"),M("rifle","ak","Partner")]]},
ir:{name:"Iran",unitCostScale:{rifle:.90,mg:.98,rpg:1.02,atgm:1.05,drone:.68,sniper:1.04},unitUnlockScale:{drone:.80},short:"IRAN",tag:"#65ad77",fire:["Rocket-support call","Drone-support call","Ballistic rocket barrage"],fireProfiles:["barrage","drone","salvo"],unitPriceScale:.92,supplyScale:.9,veh:{ifv:["bmp","BMP-family armoured carrier","auto"],tank:["t90","T-72S / Karrar-family main battle tank","cannon"]},
 eng:["Engineering section",[M("rifle","ak","Engineer (leader)"),M("rifle","ak","Engineer"),M("rifle","ak","Engineer"),M("rifle","ak","Engineer")]],
 rifle:["Infantry squad",[M("khaybar","ak","Squad leader"),M("lmg","rpk","Automatic rifle"),M("pkm","pkm","Machine gunner"),M("rpg","rpg","Support operator"),M("rifle","ak","Rifleman"),M("rifle","ak","Rifleman"),M("rifle","ak","Rifleman")]],
 mg:["Machine-gun team",[M("pkm","pkm","Machine gunner"),M("pkm","pkm","Assistant"),M("rifle","ak","Security")]],rpg:["Support team",[M("rpg","rpg","Launcher operator"),M("rifle","ak","Assistant"),M("rifle","ak","Security")]],atgm:["Guided support team",[M("dehlavieh","kornet","Dehlavieh guided system operator"),M("rifle","ak","Assistant")]],drone:["Large uncrewed systems team",[M("fpv","remote","Drone operator 1"),M("rifle","ak","Payload / security operator 1"),M("fpv","remote","Drone operator 2"),M("rifle","ak","Payload / security operator 2"),M("rifle","ak","Section leader / spotter")]],sniper:["Marksman pair",[M("dmr","dmr","Marksman"),M("rifle","ak","Observer")]]},
us:{name:"United States",unitCostScale:{rifle:1.08,mg:1.28,eng:1.10,rpg:1.08,atgm:1.10,drone:1.10,ifv:.88,tank:.90,sniper:1.15},unitUnlockScale:{mg:1.25,ifv:.92,tank:.92},short:"US ARMY",tag:"#70a7df",fire:["Artillery support","Joint air-support call","Naval gunfire"],fireProfiles:["barrage","precision","salvo"],unitPriceScale:1.12,supplyScale:1.15,veh:{ifv:["bradley","M2 Bradley","auto"],tank:["abrams","M1 Abrams","cannon"]},
 eng:["Combat engineer squad",[M("rifle","m4","Engineer (leader)"),M("rifle","m4","Engineer"),M("rifle","m4","Engineer"),M("rifle","m4","Engineer")]],
 rifle:["Mechanised infantry squad",[M("m4a1","m4","M4A1 squad leader"),M("lmg","m2","Automatic weapon"),M("rifle","m4","Grenadier"),M("rifle","m4","Rifleman"),M("rifle","m4","Rifleman"),M("rifle","m4","Rifleman"),M("rpg","rpg","Support operator"),M("rifle","m4","Rifleman"),M("rifle","m4","Rifleman")]],
 mg:["Heavy machine-gun section",[M("m240","m2","M240 gunner 1"),M("m240","m2","M240 gunner 2"),M("rifle","m4","Assistant gunner 1"),M("rifle","m4","Assistant gunner 2"),M("rifle","m4","Ammunition bearer"),M("rifle","m4","Section security")]],rpg:["Anti-armour team",[M("rpg","rpg","Launcher operator"),M("rifle","m4","Assistant"),M("rifle","m4","Security")]],atgm:["Guided anti-armour team",[M("javelin","javelin","Javelin system operator"),M("rifle","m4","Assistant"),M("rifle","m4","Security")]],drone:["Reconnaissance drone team",[M("fpv","remote","Remote operator"),M("rifle","m4","Assistant")]],sniper:["Reconnaissance pair",[M("dmr","dmr","Marksman"),M("rifle","m4","Observer")]]},
};

 // New faction-specific vehicle data. Profiles are balance multipliers, not real-world specifications.
 Object.assign(SIDES.ua.veh,{apc:["btr4","BTR-4E Bucephalus","autocannon",{hp:.98,speed:1.04}],tank2:["t64","T-64BV","cannon",{hp:.92,speed:1}],spg:["bohdana","2S22 Bohdana","how",{hp:.82,speed:1.10}]});
 Object.assign(SIDES.ru.veh,{apc:["btr82","BTR-82A","autocannon",{hp:.90,speed:1.05}],tank2:["t72","T-72B3","cannon",{hp:1,speed:1}],spg:["msta","2S19 Msta-S","how",{hp:1,speed:.84}]});
 Object.assign(SIDES.tw.veh,{apc:["cm32","CM-32 armoured vehicle","m2",{hp:1.06,speed:1}],tank2:["cm11","CM-11 Brave Tiger","cannon",{hp:.84,speed:.96}],spg:["m109tw","M109A5","how",{hp:.92,speed:.90}]});
 Object.assign(SIDES.cn.veh,{apc:["zbl08","ZBL-08","autocannon",{hp:.98,speed:1.04}],tank2:["t99","Type 99A","cannon",{hp:1.12,speed:.98}],spg:["plz05","PLZ-05","how",{hp:.96,speed:.90}]});
 Object.assign(SIDES.il.veh,{apc:["eitan","Eitan APC","m2",{hp:1.22,speed:.90}],tank2:["merk3","Merkava Mk.3","cannon",{hp:1,speed:.96}],spg:["m109il","M109 Doher","how",{hp:.92,speed:.88}]});
 Object.assign(SIDES.ir.veh,{apc:["btr60","BTR-60PB","m2",{hp:.82,speed:.90}],tank2:["chief","Mobarez (Chieftain derivative)","cannon",{hp:.82,speed:.88}],spg:["raad","Raad-2","how",{hp:.94,speed:.90}]});
 Object.assign(SIDES.us.veh,{apc:["stryker","Stryker M1126","m2",{hp:1.12,speed:.96}],spg:["paladin","M109A7 Paladin","how",{hp:1,speed:.88}]});
 Object.assign(SIDES.ps.veh,{apc:["technical","Armed technical (improvised)","m2",{hp:.62,speed:1.18}]});

// National infantry identity packs. Squad configurations are game abstractions, not universal real-world establishments.
const NATIONAL_INFANTRY={"ua":{"assault":["Shturmovyky · Assault section",[["ak74m","ak","AK-74M leader"],["pkm","pkm","PKM gunner"],["gl","gp","GP-25 grenadier"],["rpg","rpg","RPG-7V operator"],["ak74m","ak","AK-74M rifleman"],["ak74m","ak","AK-74M rifleman"],["rifle","m4","Carbine rifleman"]]],"recon":["Rozvidnyky · Recon patrol",[["dmr","dmr","DMR marksman"],["ak74m","ak","AK-74M scout"],["ak74m","ak","AK-74M scout"],["rifle","m4","Radio / observer"]]],"sf":["SSO · Special operations group",[["m4a1","m4","Suppressed carbine operator"],["dmr","dmr","Designated marksman"],["gl","gp","Grenadier"],["at4","at4","Light anti-armour operator"],["rifle","m4","Combat medic / security"]]]},"ru":{"assault":["Shturmoviki · Assault section",[["ak12","ak","AK-12 leader"],["pkp","pkm","PKP gunner"],["gl","gp","GP-25 grenadier"],["thermo","rpg","Thermobaric operator"],["ak12","ak","AK-12 rifleman"],["ak12","ak","AK-12 rifleman"]]],"recon":["Razvedka · Recon patrol",[["dmr","dmr","SVD marksman"],["ak12","ak","AK-12 scout"],["ak12","ak","AK-12 scout"],["rifle","ak","Radio operator"]]],"sf":["Spetsnaz · Special operations group",[["ak12","ak","AK-12 operator"],["pkp","pkm","Machine-gun operator"],["dmr","dmr","SVD marksman"],["rpg","rpg","RPG-7 operator"],["rifle","ak","Medic / security"]]]},"tw":{"assault":["Yǒngshì · Assault section",[["t91","t91","T91 leader"],["t75","lmg","T75 automatic rifleman"],["gl","t85","T85 grenadier"],["rpg","at4","Kestrel operator"],["t91","t91","T91 rifleman"],["t91","t91","T91 rifleman"],["t91","t91","T91 rifleman"]]],"recon":["Zhēnchá Bīng · Recon patrol",[["precision","dmr","Precision marksman"],["t91","t91","T91 scout"],["t91","t91","T91 scout"],["rifle","t91","Observer / radio"]]],"sf":["Liǎngqīng · Special operations group",[["m4a1","m4","Carbine operator"],["precision","dmr","Precision marksman"],["gl","t85","Grenadier"],["at4","at4","Light anti-armour operator"],["rifle","t91","Medic / security"]]]},"cn":{"assault":["Zhǎnjī Bīng · Assault section",[["qbz191","qbz","QBZ-191 leader"],["qjy201","pkm","QJY-201 gunner"],["gl","gp","Grenadier"],["thermo","rpg","PF-89 thermobaric operator"],["qbz191","qbz","QBZ-191 rifleman"],["qbz191","qbz","QBZ-191 rifleman"],["qbz191","qbz","QBZ-191 rifleman"]]],"recon":["Zhēnchá Bīng · Recon patrol",[["dmr","dmr","QBU marksman"],["qbz191","qbz","QBZ-191 scout"],["qbz191","qbz","QBZ-191 scout"],["rifle","qbz","Observer / radio"]]],"sf":["Tèzhǒng Bùduì · Special operations group",[["m4a1","m4","Special operator"],["dmr","dmr","QBU marksman"],["qjy201","pkm","Machine-gun operator"],["gl","gp","Grenadier"],["rifle","qbz","Medic / security"]]]},"il":{"assault":["Givati · Assault section",[["tavor","tavor","Tavor leader"],["negev","lmg","Negev gunner"],["gl","gp","Grenadier"],["rpg","rpg","MATADOR operator"],["tavor","tavor","Tavor rifleman"],["tavor","tavor","Tavor rifleman"]]],"recon":["Rovait · Recon patrol",[["dmr","dmr","DMR marksman"],["tavor","tavor","Tavor scout"],["tavor","tavor","Tavor scout"],["rifle","m4","Observer / radio"]]],"sf":["Shayetet 13 · Special operations group",[["m4a1","m4","Suppressed carbine operator"],["dmr","dmr","Precision marksman"],["negev","lmg","Automatic weapon operator"],["gl","gp","Grenadier"],["rifle","m4","Medic / security"]]]},"ps":{"assault":["Quwwat al-Nukhba · Assault group",[["akpattern","ak","Assault leader"],["pkm","pkm","PKM gunner"],["gl","gp","Grenadier"],["thermo","rpg","Thermobaric operator"],["akpattern","ak","Rifleman"],["akpattern","ak","Rifleman"]]],"recon":["Kashshafa · Recon patrol",[["dmr","dmr","Marksman / observer"],["akpattern","ak","Scout"],["akpattern","ak","Scout"]]],"sf":["Special operations cell · Scenario elite",[["m4a1","m4","Carbine operator"],["dmr","dmr","Marksman"],["pkm","pkm","Machine-gun operator"],["rpg","rpg","Anti-armour operator"]]]},"ir":{"assault":["Niruyeh-ye Taqassomi · Assault section",[["khaybar","ak","Khaybar leader"],["pkm","pkm","PKM gunner"],["gl","gp","Grenadier"],["thermo","rpg","Thermobaric operator"],["khaybar","ak","Rifleman"],["khaybar","ak","Rifleman"]]],"recon":["Goruh-e Shenasayi · Recon patrol",[["dmr","dmr","Marksman"],["khaybar","ak","Scout"],["khaybar","ak","Scout"],["rifle","ak","Observer / radio"]]],"sf":["Niru-ye Vizheh · Special operations group",[["m4a1","m4","Carbine operator"],["dmr","dmr","Precision marksman"],["pkm","pkm","Machine-gun operator"],["rpg","rpg","Rocket operator"],["rifle","ak","Medic / security"]]]},"us":{"assault":["Rifle Squad · Assault package",[["m4a1","m4","M4A1 leader"],["m249","m2","M249 automatic rifleman"],["gl","gp","M320 grenadier"],["at4","at4","AT4 operator"],["m4a1","m4","Rifleman"],["m4a1","m4","Rifleman"],["m4a1","m4","Rifleman"]]],"recon":["Scout Platoon · Recon patrol",[["dmr","dmr","M110 marksman"],["m4a1","m4","M4A1 scout"],["m4a1","m4","M4A1 scout"],["rifle","m4","JTAC / observer"]]],"sf":["Special Forces · Direct-action team",[["m4a1","m4","CQBR operator"],["dmr","dmr","M110 marksman"],["m249","m2","M249 gunner"],["gl","gp","M320 grenadier"],["javelin","javelin","Javelin operator"],["rifle","m4","Medic / security"]]]}};
for(const [nation,roles] of Object.entries(NATIONAL_INFANTRY))for(const [role,[name,items]] of Object.entries(roles))SIDES[nation][role]=[name,items.map(([w,s,n])=>M(w,s,n))];
Object.entries(SIDES).forEach(([key,side])=>side.key=key);

const KINDS={rifle:{cost:100,cd:5},assault:{cost:145,cd:8},recon:{cost:175,cd:10,vision:70,conceal:.72},sf:{cost:285,cd:18,vision:62,conceal:.65},mg:{cost:175,cd:8},eng:{cost:165,cd:10},rpg:{cost:155,cd:11},atgm:{cost:245,cd:15},at:{cost:245,cd:15},drone:{cost:220,cd:15},babayaga:{cost:300,cd:22},hkvol:{cost:180,cd:14},sniper:{cost:160,cd:11,price:300},tos:{cost:620,cd:38,price:1200,armor:1,hp:680},apc:{cost:220,cd:16,price:350,armor:1,hp:300},tank2:{cost:380,cd:26,price:700,armor:1,hp:620},spg:{cost:420,cd:34,price:850,armor:1,hp:280},ifv:{cost:300,cd:20,price:500,armor:1,hp:420},tank:{cost:460,cd:30,price:900,armor:1,hp:750}};
const KEYS=Object.keys(KINDS).filter(k=>k!=="at");
// Faction-wide supply modifiers are separate from one-time Demo Coin unlock prices.
const scaledSupplyCost=(P,base,factor=1)=>Math.max(5,Math.floor((base*(P?.supplyScale||1)*factor)/5)*5);
const FIRE_SUPPORT_PROFILES={barrage:{cost:220,cooldown:26,count:7,spreadX:16,spreadY:8,delay:2,interval:.38,radius:4.2,damage:80},precision:{cost:350,cooldown:45,count:1,spreadX:0,spreadY:0,delay:3.2,interval:0,radius:9,damage:260},salvo:{cost:300,cooldown:36,count:12,spreadX:22,spreadY:10,delay:1.8,interval:.24,radius:3.6,damage:68},drone:{cost:280,cooldown:34,count:3,spreadX:7,spreadY:5,delay:1.4,interval:.9,radius:5.2,damage:125}};
const fireProfileFor=(P,i)=>FIRE_SUPPORT_PROFILES[P?.D?.fireProfiles?.[i]]||FIRE_SUPPORT_PROFILES[i===0?"barrage":"precision"];
const fireSupportCost=(P,i)=>scaledSupplyCost(P,fireProfileFor(P,i).cost,P?.assignment?.supportCost||1);
const unitSupplyCost=(P,k)=>{const K=KINDS[k];if(!K)return 0;const doctrine=P?.assignment||{},cat=K.armor?"vehicle":(["rifle","assault","recon","sf","mg","eng","rpg","atgm","sniper"].includes(k)?"infantry":"support"),factor=cat==="vehicle"?(doctrine.vehicleCost||1):cat==="infantry"?(doctrine.infantryCost||1):(doctrine.supportCost||1);return scaledSupplyCost(P,K.cost,factor*(P?.D?.unitCostScale?.[k]||1))};
const COVER={trench:{n:"Trench",dmg:.3,acc:1.15},bunker:{n:"Reinforced bunker",dmg:.2,acc:1.2},building:{n:"Concrete building",dmg:.36,acc:1.12},bags:{n:"Sandbags",dmg:.45,acc:1.12},wall:{n:"Ruined wall",dmg:.5,acc:1.08},ruin:{n:"Collapsed building",dmg:.48,acc:1.1},logs:{n:"Log barricade",dmg:.55,acc:1.08},crater:{n:"Shell crater",dmg:.65,acc:1},teeth:{n:"Concrete blocks",dmg:.55,acc:1.05}};
const normalizeUnitKey=k=>k==="at"?"atgm":k;
const hasUnit=(S,k)=>{const K=KINDS[k];if(!S||!K)return false;if(K.armor){const v=S.veh?.[k];return Array.isArray(v)&&v.length>=3}const e=S[k];return Array.isArray(e)&&Array.isArray(e[1])&&e[1].length>0};
const resolveUnitKey=(S,k)=>{k=normalizeUnitKey(k);if(hasUnit(S,k))return k;if(k==="atgm"&&hasUnit(S,"at"))return "at";if(k==="at"&&hasUnit(S,"atgm"))return "atgm";if(hasUnit(S,"rifle"))return "rifle";return KEYS.find(x=>hasUnit(S,x))||null};
const NATIONAL_UNIT_NAMES={
 ua:{rifle:"Pikhotne viddilennia",assault:"Shturmovyi pidrozdil",recon:"Rozviduvalna hrupa",sf:"Sily spetsialnykh operatsii",mg:"Kulemetna hrupa",eng:"Sapernyi pidrozdil",rpg:"Hranatometna hrupa",atgm:"Rozrakhunok PTRK",drone:"Operatori BPLA",babayaga:"Vazhki BPLA",hkvol:"Hong Kong Dobrovolcha Hrupa",sniper:"Snaiperska para",apc:"Bronetransporter",ifv:"Boyova mashyna pikhoty",tank2:"Rezervnyi tank",tank:"Osnovnyi boyovyi tank",spg:"Samokhidna artyleriia",tos:"Vazhka reaktyvna systema"},
 ru:{rifle:"Motostrelkovoye otdeleniye",assault:"Shturmovaya gruppa",recon:"Razvedyvatelnaya gruppa",sf:"Spetsnaz",mg:"Pulemyotnaya gruppa",eng:"Inzhenerno-sapernoye otdeleniye",rpg:"Granatomyotnyy raschyot",atgm:"Raschyot PTRK",drone:"Raschyot BPLA",babayaga:"Tyazhyolye BPLA",sniper:"Snayperskaya para",apc:"Bronetransportyor",ifv:"Boyevaya mashina pekhoty",tank2:"Rezervnyy tank",tank:"Osnovnoy boyevoy tank",spg:"Samokhodnaya artilleriya",tos:"Tyazhyolaya ognemyotnaya sistema"},
 tw:{rifle:"Bùbīng bān",assault:"Tūjí bīng",recon:"Zhēnchá bīng",sf:"Tèzhàn bùduì",mg:"Jīqiāng zǔ",eng:"Gōngbīng bān",rpg:"Huǒjiàntǒng zǔ",atgm:"Fǎn zhuāngjiǎ dǎodàn zǔ",drone:"Wúrénjī cāozuò zǔ",sniper:"Jūjí / zhēnchá zǔ",apc:"Zhuāngjiǎ yùnbīng chē",ifv:"Bùbīng zhàndòu chē",tank2:"Èrxiàn zhànchē",tank:"Zhǔlì zhànchē",spg:"Zìzǒu pào"},
 cn:{rifle:"Zhànshì bān",assault:"Tūjí bīng",recon:"Zhēnchá bīng",sf:"Tèzhǒng bùduì",mg:"Jīqiāng zǔ",eng:"Gōngbīng bān",rpg:"Huǒjiàntǒng zǔ",atgm:"Fǎn tǎnkè dǎodàn zǔ",drone:"Wúrénjī cāozuò zǔ",sniper:"Jūjí / zhēnchá zǔ",apc:"Zhuāngjiǎ shūsòng chē",ifv:"Bùbīng zhànchē",tank2:"Èrxiàn tǎnkè",tank:"Zhǔzhàn tǎnkè",spg:"Zìxíng huǒpào",tos:"Zhòngxíng huǒjiànpào"},
 il:{rifle:"Kitat Khayal",assault:"Koa Histaarut",recon:"Tzevet Siyur",sf:"Kohot Meyuhadim",mg:"Tzevet Makle'a",eng:"Holiyat Handasa",rpg:"Tzevet N.T.",atgm:"Tzevet Tilim Neged Tankim",drone:"Tzevet Klei Tayasah Bilti Meyu'ashim",sniper:"Tzevet Tzalafim",apc:"NagMash",ifv:"Rekhev Lochema",tank2:"Tank Milu'im",tank:"Tank Merkava",spg:"Totah Mitna'ed"},
 ps:{rifle:"Fasila Mashat",assault:"Majmu'at Iqtiham",recon:"Dawriyat Isttla",sf:"Wahda Khassa",mg:"Taqm Rashash",eng:"Fariq Handasi",rpg:"Fariq Qadhif",atgm:"Fariq Sawarikh Muwajaha",drone:"Fariq Tayarat Musayyara",sniper:"Thuna'i Qans",apc:"Naqilat Afrad",ifv:"Markabat Qital Mashat",tank2:"Dabbaba Ihtiyat",tank:"Dabbabat Qital Ra'isiya",spg:"Madfa'iyya Dhatiyat al-Haraka"},
 ir:{rifle:"Goruh-e Piyadeh",assault:"Niru-ye Tejomi",recon:"Goruh-e Shenasaei",sf:"Niru-ye Vizheh",mg:"Goruh-e Masinal",eng:"Goruh-e Mohandesi",rpg:"Team-e Raketandaz",atgm:"Team-e Mushak-e Zedzeh",drone:"Goruh-e Pahpadi",sniper:"Goruh-e Tak Tirandaz",apc:"Naqliyeh-ye Zerehi",ifv:"Niru-ye Zerehi-ye Piyadeh",tank2:"Tank-e Zakhireh",tank:"Tank-e Asli",spg:"Topkhaneh-ye Khodkesh"},
 us:{rifle:"Rifle Squad",assault:"Assault Squad",recon:"Recon Team",sf:"Special Operations Team",mg:"Machine-Gun Team",eng:"Combat Engineer Team",rpg:"Rocket Team",atgm:"Anti-Tank Missile Team",drone:"UAV Team",babayaga:"Heavy UAV Team",sniper:"Sniper Pair",apc:"Armoured Personnel Carrier",ifv:"Infantry Fighting Vehicle",tank2:"Reserve Tank",tank:"Main Battle Tank",spg:"Self-Propelled Artillery",tos:"Heavy Rocket Launcher"}
};
const unitName=(S,k)=>{k=normalizeUnitKey(k);const K=KINDS[k];if(!K)return String(k||"UNIT").toUpperCase();if(K.armor){const v=S?.veh?.[k];return v?.[1]||({ifv:"Infantry fighting vehicle",tank:"Main battle tank"}[k]||k.toUpperCase())}const entry=hasUnit(S,k)?S[k]:null;return Array.isArray(entry)?(entry[0]||k.toUpperCase()):k.toUpperCase()};
const unitDisplayName=(S,k)=>{k=normalizeUnitKey(k);return NATIONAL_UNIT_NAMES[S?.key]?.[k]||unitName(S,k)};
const THEATRES={
 open:{name:"Open Battlefield",sub:"No historical theatre restriction",brief:"OPEN BATTLEFIELD — a neutral combined-arms setting. Choose any nation against any nation; the matchup is entirely player-created."},
 donbas:{name:"Eastern Ukraine",sub:"Trenches, mud and a ruined village",brief:"A fictional Eastern Ukraine battlefield with trenches, ruined buildings and open approaches. Any nation can fight here."},
 taiwan:{name:"Taiwan Coast",sub:"Coastal obstacles and defensive positions",brief:"HYPOTHETICAL SETTING — a fictional coastal battlefield. Any nation can fight here; this is not a prediction or reconstruction."}};
const MAP_PRESETS={
 hostomel:{name:"Hostomel Airfield",sub:"Campaign map · open runway and scattered defensive cover",rows:[["trench",72,"012"],["bags",30,"02"],["wall",48,"1"],["bags",96,"02"],["crater",112,"1"],["teeth",128,"0"],["crater",150,"12"],["ruin",176,"02"],["logs",205,"1"]],wires:[140,158]},
 irpin:{name:"Irpin Crossing",sub:"Campaign map · layered approaches and crossing lanes",rows:[["trench",62,"012"],["logs",40,"02"],["crater",88,"012"],["logs",104,"1"],["trench",120,"012"],["wall",142,"02"],["teeth",154,"1"],["bags",170,"012"],["crater",190,"1"],["trench",214,"012"],["wall",234,"02"]],wires:[108,158]},
 hangars:{name:"Hostomel Hangars",sub:"Campaign map · dense obstacles and short firing lanes",rows:[["bags",40,"012"],["teeth",66,"02"],["wall",84,"012"],["bags",108,"1"],["teeth",124,"02"],["ruin",140,"1"],["bags",158,"02"],["teeth",178,"012"],["wall",198,"02"],["bags",216,"1"],["wall",236,"012"]],wires:[96]},
 sievierodonetsk:{name:"Industrial Quarter",sub:"Campaign-inspired · broken walls and rubble",rows:[["ruin",34,"012"],["wall",54,"02"],["crater",82,"1"],["logs",104,"02"],["ruin",126,"012"],["wall",148,"1"],["crater",172,"02"],["ruin",194,"012"],["bags",222,"1"]],wires:[92,136,184]},
 kharkiv:{name:"Kharkiv Approaches",sub:"Campaign-inspired · open lanes and mobile approaches",rows:[["trench",38,"012"],["crater",70,"1"],["bags",96,"02"],["logs",122,"1"],["crater",148,"02"],["wall",174,"1"],["trench",204,"012"],["bags",232,"02"]],wires:[112,180]},
 bakhmut:{name:"Bakhmut Defensive Belt",sub:"Campaign-inspired · dense trenches and layered strongpoints",rows:[["trench",32,"012"],["bags",50,"02"],["trench",76,"012"],["ruin",98,"1"],["crater",120,"02"],["trench",144,"012"],["wall",166,"1"],["bags",188,"02"],["trench",216,"012"],["ruin",238,"1"]],wires:[62,132,202]},
 taiwan:{name:"Coastal Defence Line",sub:"Taiwan campaign-inspired · obstacles and staggered positions",rows:[["teeth",34,"012"],["bags",58,"02"],["trench",82,"1"],["crater",108,"02"],["wall",134,"1"],["teeth",158,"012"],["bags",184,"02"],["trench",210,"1"],["logs",236,"02"]],wires:[76,154,220]}
 ,"taoyuan-airport":{name:"Taoyuan International Airport",sub:"Fictional Taiwan campaign · airport perimeter, service roads and cargo aprons",rows:[["wall",34,"02"],["bags",52,"1"],["crater",76,"02"],["teeth",96,"012"],["bags",122,"1"],["wall",148,"02"],["crater",170,"1"],["logs",194,"02"],["bags",220,"1"],["wall",240,"02"]],wires:[88,156,208]}
 ,"forest-road":{name:"Forest Road",sub:"Woodland map · broken sightlines, tree cover and narrow clearings",rows:[["logs",28,"012"],["bags",54,"1"],["crater",78,"02"],["logs",104,"012"],["trench",132,"1"],["ruin",158,"02"],["logs",184,"012"],["bags",210,"1"],["crater",236,"02"]],wires:[90,176]},
"mountain-pass":{name:"Mountain Pass",sub:"Highland map · exposed ridges, rock cover and constricted routes",rows:[["wall",34,"1"],["crater",58,"02"],["bags",82,"1"],["trench",108,"012"],["wall",136,"02"],["crater",164,"1"],["bags",190,"02"],["trench",216,"012"],["wall",242,"1"]],wires:[74,150,222]},
"desert-outpost":{name:"Desert Outpost",sub:"Arid map · sparse hard cover, service compounds and long open lanes",rows:[["bags",36,"02"],["wall",62,"1"],["crater",88,"02"],["teeth",116,"012"],["bags",144,"1"],["wall",172,"02"],["crater",198,"1"],["bags",226,"02"]],wires:[106,188]},
"river-industrial":{name:"River Industrial Zone",sub:"Industrial map · loading yards, retaining walls and riverside obstacles",rows:[["wall",30,"02"],["ruin",52,"1"],["bags",76,"02"],["logs",100,"1"],["ruin",126,"012"],["wall",152,"02"],["crater",178,"1"],["bags",204,"02"],["wall",232,"1"]],wires:[88,164,218]},
"taipei-city":{name:"Taipei City",sub:"Fictional Taiwan campaign · dense blocks, elevated roads and metro approaches",rows:[["ruin",30,"02"],["wall",48,"1"],["bags",66,"02"],["ruin",88,"012"],["wall",108,"1"],["crater",128,"02"],["ruin",148,"012"],["bags",170,"1"],["wall",192,"02"],["ruin",216,"012"],["logs",238,"1"]],wires:[74,136,198]}
 ,"danshui-beach":{name:"淡水 River and Coast",sub:"Fictional Taiwan campaign · estuary, beach frontage and riverside warehouses",rows:[["logs",30,"02"],["bags",52,"1"],["teeth",76,"012"],["wall",98,"02"],["crater",122,"1"],["bags",146,"02"],["logs",170,"1"],["trench",194,"012"],["wall",218,"02"],["bags",240,"1"]],wires:[84,160,220]}
 ,"hong-kong":{name:"Hong Kong Harbour Crossroads",sub:"Fictional alternate-history campaign · harbourfront, container yards and steep urban terrain",rows:[["wall",30,"012"],["ruin",50,"02"],["bags",70,"1"],["logs",92,"02"],["ruin",114,"012"],["wall",136,"1"],["bags",158,"02"],["ruin",180,"012"],["crater",202,"1"],["wall",224,"02"],["bags",242,"1"]],wires:[62,130,194]}
 ,"tiananmen-square":{name:"Tiananmen Square",sub:"Fictional alternate-history crisis · broad civic plaza and surrounding urban approaches",rows:[["wall",34,"02"],["bags",58,"1"],["ruin",82,"02"],["crater",106,"1"],["wall",130,"02"],["bags",154,"1"],["ruin",178,"02"],["logs",202,"1"],["wall",226,"02"],["bags",244,"1"]],wires:[92,166,222]},
"gaza-urban-edge":{name:"Gaza · Urban Edge",sub:"Fictional composite map · mixed urban cover and open approaches",rows:[["ruin",34,"02"],["wall",54,"1"],["bags",78,"02"],["crater",102,"1"],["ruin",126,"02"],["wall",150,"1"],["bags",174,"02"],["ruin",198,"1"],["wall",224,"02"]],wires:[88,160]},
"gaza-displacement":{name:"Gaza · Displacement Zone",sub:"Fictional composite map · shelters and service corridors",rows:[["bags",30,"02"],["wall",52,"1"],["ruin",76,"02"],["logs",100,"1"],["bags",124,"02"],["ruin",148,"1"],["wall",172,"02"],["bags",196,"1"],["ruin",222,"02"]],wires:[90,182]},
"gaza-ruined-district":{name:"Gaza · Ruined District",sub:"Fictional composite map · dense rubble and short sightlines",rows:[["ruin",28,"012"],["wall",48,"02"],["crater",72,"1"],["ruin",96,"02"],["bags",120,"1"],["wall",144,"02"],["ruin",168,"012"],["crater",194,"1"],["wall",220,"02"]],wires:[80,156,210]},
"gaza-ceasefire":{name:"Gaza · Ceasefire Corridor",sub:"Fictional composite map · protected access routes",rows:[["bags",36,"02"],["wall",62,"1"],["logs",88,"02"],["bags",114,"1"],["wall",140,"02"],["logs",166,"1"],["bags",192,"02"],["wall",220,"1"]],wires:[100,180]},
"gaza-recovery":{name:"Gaza · Recovery Zone",sub:"Fictional composite map · damaged blocks and cleared access lanes",rows:[["ruin",34,"02"],["bags",60,"1"],["wall",86,"02"],["crater",112,"1"],["logs",138,"02"],["ruin",164,"1"],["bags",190,"02"],["wall",218,"1"]],wires:[96,174]},
"iran-gulf-alert":{name:"Persian Gulf · Alert",sub:"Fictional 2026 map · coastal infrastructure and open terrain",rows:[["bags",34,"02"],["teeth",60,"1"],["wall",86,"02"],["crater",112,"1"],["bags",138,"02"],["logs",164,"1"],["teeth",190,"02"],["wall",218,"1"]],wires:[104,184]},
"iran-airbase":{name:"Iran · Airbase Perimeter",sub:"Fictional 2026 map · hardened facilities and service roads",rows:[["wall",30,"02"],["bags",54,"1"],["teeth",78,"02"],["crater",102,"1"],["wall",126,"02"],["bags",150,"1"],["teeth",174,"02"],["wall",198,"1"],["crater",224,"02"]],wires:[90,170]},
"iran-strait":{name:"The Strait · Coastal Logistics",sub:"Fictional 2026 map · shoreline infrastructure and logistics lanes",rows:[["logs",32,"02"],["bags",58,"1"],["wall",84,"02"],["teeth",110,"1"],["crater",136,"02"],["logs",162,"1"],["bags",188,"02"],["wall",216,"1"]],wires:[100,190]},
"iran-spillover":{name:"Regional Spillover",sub:"Fictional 2026 map · desert edge and urban service district",rows:[["crater",30,"1"],["bags",54,"02"],["wall",78,"1"],["logs",102,"02"],["crater",126,"1"],["ruin",150,"02"],["bags",174,"1"],["wall",198,"02"],["crater",224,"1"]],wires:[92,176]},
"iran-last-channel":{name:"The Last Channel",sub:"Fictional 2026 map · urban edge and humanitarian access",rows:[["wall",34,"02"],["bags",60,"1"],["ruin",86,"02"],["logs",112,"1"],["bags",138,"02"],["wall",164,"1"],["crater",190,"02"],["ruin",218,"1"]],wires:[98,180]}
 ,"kyiv-outskirts":{name:"Kyiv · Outskirts and Evacuation Route",sub:"Campaign map · village edges, tree lines and a protected road corridor",rows:[["trench",34,"012"],["logs",52,"02"],["wall",76,"1"],["crater",98,"02"],["bags",122,"1"],["ruin",148,"02"],["trench",174,"012"],["logs",202,"1"],["bags",230,"02"]],wires:[88,166,214]}
 ,"lysychansk-crossings":{name:"Lysychansk · Last Crossings",sub:"Campaign map · broken river approaches, roadblocks and exposed crossing lanes",rows:[["wall",32,"02"],["crater",54,"1"],["bags",78,"02"],["logs",102,"1"],["trench",126,"012"],["wall",152,"02"],["crater",178,"1"],["bags",204,"02"],["logs",232,"1"]],wires:[92,164,216]}
 ,"siverskyi-donets":{name:"Siverskyi Donets · River Rearguard",sub:"Campaign map · riverside cover, crossing approaches and wooded banks",rows:[["logs",30,"02"],["trench",54,"012"],["bags",80,"1"],["crater",106,"02"],["wall",132,"1"],["logs",158,"02"],["trench",184,"012"],["bags",210,"1"],["crater",236,"02"]],wires:[74,146,220]}
 ,"izyum-forest-road":{name:"Izium · Forest Road",sub:"Campaign map · tree-line cover, narrow road and scattered strongpoints",rows:[["logs",30,"012"],["trench",54,"1"],["crater",78,"02"],["bags",102,"1"],["wall",128,"02"],["logs",154,"012"],["crater",180,"1"],["trench",206,"02"],["bags",234,"1"]],wires:[88,172]}
 ,"kherson-riverfront":{name:"Kherson · Riverfront",sub:"Campaign map · waterfront warehouses, open embankment and damaged crossings",rows:[["wall",32,"02"],["bags",56,"1"],["logs",80,"02"],["crater",104,"1"],["ruin",130,"02"],["trench",156,"012"],["bags",184,"1"],["wall",210,"02"],["crater",236,"1"]],wires:[92,168,224]}
 ,"robotyne-belt":{name:"Robotyne · Layered Defensive Belt",sub:"Campaign map · successive trench lines, obstacles and exposed approaches",rows:[["trench",30,"012"],["teeth",50,"02"],["bags",72,"1"],["trench",94,"012"],["crater",118,"02"],["teeth",142,"1"],["bags",166,"02"],["trench",190,"012"],["wall",216,"1"],["crater",240,"02"]],wires:[62,132,202]}
 ,"orikhiv-fields":{name:"Orikhiv · Open Fields",sub:"Campaign map · long sightlines, field tracks and sparse cover",rows:[["trench",36,"012"],["logs",62,"1"],["crater",88,"02"],["bags",114,"1"],["teeth",140,"02"],["trench",166,"012"],["crater",192,"1"],["logs",218,"02"],["bags",242,"1"]],wires:[102,178]}
 ,"avdiivka-urban":{name:"Avdiivka · Defensive Arc",sub:"Campaign map · apartment-block ruins, rubble and broken road cover",rows:[["ruin",30,"012"],["wall",50,"02"],["crater",72,"1"],["ruin",94,"02"],["bags",116,"1"],["wall",140,"02"],["ruin",164,"012"],["crater",190,"1"],["wall",216,"02"],["bags",240,"1"]],wires:[82,154,218]}
 ,"kursk-borderland":{name:"Kursk · Borderland",sub:"Campaign map · mixed woodland, field boundaries and village-edge positions",rows:[["logs",32,"012"],["bags",58,"02"],["trench",84,"1"],["crater",110,"02"],["wall",136,"1"],["logs",162,"012"],["bags",188,"02"],["trench",214,"1"],["crater",240,"02"]],wires:[96,174]}
 ,"pokrovsk-railhub":{name:"Pokrovsk · Rail and Logistics Hub",sub:"Campaign map · rail-yard barriers, industrial cover and damaged service roads",rows:[["wall",30,"02"],["ruin",52,"1"],["bags",76,"02"],["crater",100,"1"],["logs",124,"02"],["ruin",148,"012"],["wall",174,"1"],["bags",200,"02"],["crater",226,"1"]],wires:[86,158,218]}

};
function mapThemeFor(key){
 if(/hostomel|taoyuan|airport/.test(key))return "airfield";
 if(/gaza|taipei|hong-kong|tiananmen|avdiivka/.test(key))return "urban";
 if(/sievierodonetsk|hangars|pokrovsk|bakhmut/.test(key))return "industrial";
 if(/taiwan$|danshui|kherson|siverskyi|lysychansk|iran-gulf-alert|iran-strait/.test(key))return "coastal";
 if(/iran-airbase|iran-spillover/.test(key))return "desert";
 if(/iran-last-channel/.test(key))return "urban";
 return "rural";
}
const MODES={defend:["Endless Defence","Survive unlimited enemy waves. The pressure escalates every wave."],skirmish:["1 vs 1 · AI","Fight one adaptive AI opponent in a national matchup."],duo:["2 vs 2 · AI TEAMMATE","Lead your force alongside an AI commander against two independent AI commanders."]};
let save={coins:1000,own:["rifle","mg","eng","rpg"],customPersonnel:[],customMvpRecords:[],customPersonnelNextId:1};
try{const s=JSON.parse(localStorage.getItem("ironline"));if(s&&Array.isArray(s.own))save=s}catch(e){}
save.coins=Number.isFinite(save.coins)?save.coins:1000;save.own=Array.isArray(save.own)?save.own:["rifle","mg","eng","rpg"];if(!save.own.length)save.own=["rifle","mg","eng","rpg"];for(const k of ["atgm","drone","sniper","assault","recon","sf"])if(!save.own.includes(k))save.own.push(k);save.loadouts=save.loadouts&&typeof save.loadouts==="object"?save.loadouts:{};save.assignments=save.assignments&&typeof save.assignments==="object"?save.assignments:{};save.customPersonnel=Array.isArray(save.customPersonnel)?save.customPersonnel:[];save.customMvpRecords=Array.isArray(save.customMvpRecords)?save.customMvpRecords:[];save.customPersonnelNextId=Number.isFinite(save.customPersonnelNextId)?save.customPersonnelNextId:save.customPersonnel.length+1;
const DEFAULT_LOADOUT=["rifle","assault","recon","sf","mg","eng","rpg","fire0"];
const loadoutFor=f=>Array.isArray(save.loadouts[f])?save.loadouts[f].slice(0,10):DEFAULT_LOADOUT.slice();
const setLoadoutFor=(f,a)=>{save.loadouts[f]=a.slice(0,10);persist()};
const UNIT_UNLOCK_PRICE={rifle:0,assault:0,recon:0,sf:0,mg:0,eng:0,rpg:0,atgm:0,drone:0,sniper:0,babayaga:560,apc:450,tank2:700,spg:800,ifv:650,tank:850,tos:950,hkvol:250};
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
const pick={theatre:"open",map:"hostomel",player:"ua",enemy:"ru",mode:"skirmish",ai:1,assignment:"rapid-response"};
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
function factionRosterSummary(key){const side=SIDES[key];if(!side)return "";const keys=["rifle","mg","eng","rpg","atgm","drone","sniper","apc","ifv","tank2","tank","spg"];return keys.filter(k=>hasUnit(side,k)).map(k=>unitDisplayName(side,k)+" ("+(KINDS[k].armor?1+" vehicle":side[k][1].length+" personnel")+")").join(" · ")||uiText("No deployable units","沒有可部署部隊")}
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
function renderBattleSummary(){const root=$("setupSummary");if(!root)return;const mode=MODES[pick.mode],ai=AI_LEVELS[pick.ai],map=MAP_PRESETS[pick.map],a=(ASSIGNMENTS[pick.player]||[]).find(x=>x[0]===pick.assignment);root.innerHTML='<small>'+uiText("MISSION CONFIGURATION","作戰設定")+'</small><div class="summaryForces"><b>'+SIDES[pick.player].name+'</b><span>VS</span><b>'+SIDES[pick.enemy].name+'</b></div><p>'+map.name+' · '+THEATRES[pick.theatre].name+'</p><p>'+mode[0]+' · '+(pick.mode==="duo"?uiText("AI TEAMMATE + TWO AI COMMANDERS","AI隊友 + 兩名AI指揮官"):ai.name+" · "+ai.desc)+'</p><p>FORMATION · '+(a?.[1]||"Standard")+'</p><p>LOADOUT · '+loadoutFor(pick.player).length+' / 10</p>'}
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
  const title=document.createElement("b");title.textContent=map.name;const sub=document.createElement("small");sub.textContent=theme.toUpperCase()+" · "+map.sub;
  b.append(preview,title,sub);b.onclick=()=>{pick.map=key;menu()};root.appendChild(b);
 }
 if(!entries.length){root.textContent=uiText("No maps in this category yet.","此類別暫時沒有地圖。")}
}
function renderLoadoutChoices(){const root=$("mLoadout");if(!root)return;const side=SIDES[pick.player],owned=new Set(save.own),loadout=loadoutFor(pick.player);root.innerHTML="";const items=KEYS.filter(k=>hasUnit(side,k)&&owned.has(k)).map(k=>({k,name:unitDisplayName(side,k)}));side.fire.forEach((name,i)=>items.push({k:"fire"+i,name}));for(const item of items){const b=document.createElement("button");b.className="loadoutChoice"+(loadout.includes(item.k)?" on":"");const art=document.createElement("canvas");art.width=72;art.height=46;art.getContext("2d").drawImage(icon(pick.player,item.k,72,46),0,0);const copy=document.createElement("span");copy.innerHTML='<b>'+item.name+'</b><small>'+item.k.toUpperCase()+'</small>';b.append(art,copy);b.onclick=()=>{const a=loadoutFor(pick.player);if(a.includes(item.k))setLoadoutFor(pick.player,a.filter(x=>x!==item.k));else if(a.length<10)setLoadoutFor(pick.player,a.concat(item.k));else toast("LOADOUT LIMIT · 10 SLOTS",1400);menu()};root.appendChild(b)}const info=$("mLoadoutInfo");if(info)info.textContent="SELECTED "+loadout.length+" / 10 · "+save.coins+" DEMO COINS"}
function menu(){
 chips($("mTheatre"),Object.entries(THEATRES).map(([k,v])=>[k,v.name,v.sub]),pick.theatre,k=>pick.theatre=k);renderMapChoices();
 factionChips($("mPlayer"),pick.player,k=>{pick.player=k;pick.assignment=(ASSIGNMENTS[k]||[])[0]?.[0]});
 factionChips($("mEnemy"),pick.enemy,k=>pick.enemy=k);
 chips($("mMode"),Object.entries(MODES).map(([k,v])=>[k,v[0],v[1]]),pick.mode,k=>pick.mode=k);
 chips($("mAI"),Object.entries(AI_LEVELS).map(([k,v])=>[+k,v.name,v.desc]),pick.ai,k=>pick.ai=k);$("mAI").style.opacity=pick.mode==="pvp"?".35":"1";$("mAI").style.pointerEvents=pick.mode==="pvp"?"none":"auto";
 const assignments=ASSIGNMENTS[pick.player]||[];if(!assignments.some(a=>a[0]===pick.assignment))pick.assignment=save.assignments[pick.player]||assignments[0]?.[0];const ar=$("mAssignment");if(ar){ar.innerHTML="";assignments.forEach(a=>{const b=document.createElement("button");b.className="assignmentChoice"+(a[0]===pick.assignment?" on":"");b.innerHTML="<b>"+a[1]+"</b><small>"+a[2]+"</small>";b.onclick=()=>{pick.assignment=a[0];save.assignments[pick.player]=a[0];persist();menu()};ar.appendChild(b)})}
 renderLoadoutChoices();$("brief").textContent=THEATRES[pick.theatre].brief+"  ·  "+MAP_PRESETS[pick.map].name+" — "+MAP_PRESETS[pick.map].sub;$("forceNote").textContent=SIDES[pick.player].name+" VS "+SIDES[pick.enemy].name+" · Armory unlocks · Maximum 10 loadout slots";renderBattleSummary()
}
/* ---------- audio ---------- */
let ac=null,mute=false,lastSnd=0;const noise={};
window.addEventListener("iron-line-audio-mute",e=>{mute=!!e.detail;const b=$("snd");if(b)b.textContent=mute?"Muted":"Sound"});
function snd(freq,dur,vol){if(mute||!ac)return;const key=dur;if(!noise[key]){const n=ac.sampleRate*dur|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(R()*2-1)*Math.pow(1-i/n,4);noise[key]=b}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise[key];f.type="lowpass";f.frequency.value=freq*(.8+R()*.4);g.gain.value=vol*(window.IRON_LINE_AUDIO?.getVolumes?.().sfx??1);s.connect(f);f.connect(g);g.connect(ac.destination);s.start()}
/* ---------- world ---------- */
const LEN=260,LANES=[9,21,33],DEPTH=40,X0=-32,X1=LEN+32,PPM=2.05,FRONT=72;
let G=null,cam={x:30,shake:0},W=0,H=0,DPR=1,S=10,U=10,TOP=0,SKY=0,bg=null,bgx=null,grain=null;
const cv=$("c"),cx=cv.getContext("2d"),sx=x=>(x-cam.x)*S+W/2,sy=y=>TOP+(y-cam.y)*S;
let zoom=1,BGS=1;cam.y=0;
let dockSeen=0;const dockElement=document.querySelector(".dock");
if(typeof ResizeObserver!=="undefined"&&dockElement){new ResizeObserver(entries=>{const h=entries[0]?.contentRect?.height||dockElement.offsetHeight;if(h&&h!==dockSeen){dockSeen=h;document.documentElement.style.setProperty("--dockH",h+"px");if(G)layout()}}).observe(dockElement)}
function layout(){DPR=window.IRON_LINE_PERF?.getDpr?.()||Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;
 const short=H<520,hud=short?54:(G&&G.mode==="pvp"?160:76),dockEl=document.querySelector(".dock"),dock=dockEl?.offsetHeight||(short?84:168);document.documentElement.style.setProperty("--dockH",dock+"px");SKY=G&&G.camp?(short?46:112):(short?26:58);TOP=hud+SKY;
 const fit=(H-TOP-dock)/DEPTH;S=Math.min(fit,W/(W>H?84:46))*zoom;const extra=H-TOP-dock-DEPTH*S;if(extra>0){const d=Math.min(90,extra*.5);SKY+=d;TOP+=d}U=S*.82;cam.dock=dock;clampY();if(G){paint();cam.x=clampCam(cam.x)}}
const viewH=()=>(H-TOP-cam.dock)/S;
function clampY(){cam.y=clamp(cam.y,0,Math.max(0,DEPTH-viewH()))}
function setZoom(z){const old=zoom;zoom=clamp(z,.6,2.2);if(zoom===old)return;layout()}
addEventListener("resize",layout);
const spanW=()=>W/S;
const clampCam=x=>spanW()>=LEN+40?LEN/2:clamp(x,spanW()/2-20,LEN+20-spanW()/2);
function buildMap(t){const r=rnd(t==="donbas"?71:33);G.covers=[];G.props=[];G.wire=[];G.mapId=pick.map;G.map=pick.map;G.mapTheme=mapThemeFor(pick.map);if(G.camp)return campMap();
 const cover=(type,x,lane)=>G.covers.push({type,x,lane,id:G.covers.length});
 const preset=MAP_PRESETS[pick.map]||MAP_PRESETS.hostomel;
 for(const [type,x,lanes] of preset.rows)for(const lane of lanes)cover(type,x,+lane);
 G.nextCover=G.covers.length;
 for(const x of preset.wires)for(let l=0;l<3;l++)if((l+x)%3!==1)G.wire.push({x,lane:l});
 // Keep the selected theatre's visual atmosphere while using a hand-authored campaign-derived layout.
 if(!preset){const types=t==="donbas"?["bags","wall","crater","logs","ruin"]:["bags","teeth","crater","logs","ruin"];[0,1,2].forEach(l=>{for(const bx of[20,46,96,114,130,146,164,214,240])cover(types[r()*5|0],bx+(r()-.5)*7,l)})}
}
/* paint the whole battlefield once, then stamp scars onto it as the fight goes on */
function paint(){if(G.camp)return paintCamp();const out=window.IRON_LINE_BATTLEFIELD_RENDERER.paintBattlefieldScene({G,X0,X1,S,SKY,DEPTH,viewH,cam,DPR,mk,rnd,crater,trench,stain,LANES,R,LEN,TAU});bg=out.bg;bgx=out.bgx;BGS=out.BGS;grain=out.grain;}
/* ---------- game ---------- */
let decks=[null,null],toastT;
function toast(t,ms=1800,kind=""){const e=$("toast");e.classList.toggle("assault",kind==="assault");e.textContent=t;e.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>{e.style.opacity=0;e.classList.remove("assault")},ms)}

/* ---------- faction chatter: subtitle-first voice layer ---------- */
const VOICE_LINES={
 ua:{
  idle:[
   ["I wish there was no war.","Якби ж не було війни…","如果沒有戰爭就好了。","family"],
   ["I wonder if the kids are asleep.","Цікаво, чи діти вже сплять.","不知道孩子們睡了沒有。","family"],
   ["My wife said she'd keep the light on.","Дружина сказала, що залишить світло.","老婆說她會留一盞燈。","family"],
   ["I haven't called my mother in days.","Я кілька днів не дзвонив матері.","我已經好幾天沒打給媽媽了。","family"],
   ["When this is over, we're going to the sea.","Коли все закінчиться, поїдемо до моря.","等一切結束，我要帶家人去海邊。","hope"],
   ["I used to complain about my boring job.","Раніше я скаржився на нудну роботу.","以前我還嫌自己的工作沉悶。","reflection"],
   ["This coffee tastes like burnt rubber.","Ця кава на смак як палена гума.","這咖啡喝起來像燒焦的橡膠。","banter"],
   ["You still owe me that beer.","Ти ще винен мені пиво.","你仲欠我一杯啤酒。","banter"]
  ],
  contact:[["Contact! Front!","Контакт! Попереду!","接敵！正前方！"],["Enemy infantry ahead!","Ворожа піхота попереду!","前方發現敵軍步兵！"],["Taking fire! Get down!","Під обстрілом! Лягай!","受到攻擊！趴下！"]],
  stress:[["Fuck! Keep your heads down!","Бляха! Не висовуйтесь!","幹！不要探頭！"],["We're pinned here!","Нас притиснули!","我們被火力壓住了！"],["Where is our support?","Де наша підтримка?","我們的支援在哪裡？"]],
  wounded:[["Medic! I'm hit!","Медик! Мене поранено!","醫護兵！我中槍了！"],["Help me! I can't move!","Допоможіть! Я не можу рухатись!","救我！我動不了！"]],
  assault:[["Forward! For Ukraine!","Вперед! За Україну!","前進！為了烏克蘭！"],["Move! Move!","Рушай! Рушай!","前進！前進！"],["For home! Keep moving!","За дім! Вперед!","為了家園！繼續前進！"],["One more push!","Ще трохи!","再堅持一下！"],["No one gets left behind!","Нікого не залишимо!","任何人都不能被留下！"],["Let's get everyone home!","Повернімо всіх додому!","讓大家都平安回家！"]]
 },
 ru:{
  idle:[
   ["I just want to go home.","Я просто хочу домой.","我只想回家。","family"],
   ["My boy should be starting school soon.","Мой сын скоро пойдёт в школу.","我兒子快要上學了。","family"],
   ["I promised my mother I'd come back.","Я обещал матери вернуться.","我答應過媽媽會回去。","family"],
   ["I miss my wife. That's all.","Я скучаю по жене. Вот и всё.","我想我老婆了，就這樣。","family"],
   ["They said three days. Remember?","Говорили, три дня. Помнишь?","他們當初說三天，記得嗎？","cynic"],
   ["One more washing machine and I'm rich.","Ещё одна стиральная машина — и я богат.","再搶一部洗衣機，我就發達了。","looter"],
   ["Forget medals. I want a refrigerator.","К чёрту медали. Мне нужен холодильник.","勳章見鬼去吧，我想要一部雪櫃。","looter"],
   ["This tea tastes like mud.","Чай на вкус как грязь.","這茶喝起來像泥水。","banter"],
   ["Shoigu promised we'd be home by now.","Шойгу обещал, что мы уже будем дома.","紹伊古說我們現在應該已經到家了。","cynic"]
  ],
  contact:[["Contact! Front!","Контакт! Впереди!","接敵！正前方！"],["Enemy infantry!","Вражеская пехота!","敵軍步兵！"],["We're taking fire!","По нам ведут огонь!","我們正在挨打！"]],
  stress:[["Cyka blyat! Take cover!","Сука блядь! В укрытие!","Cyka blyat！找掩護！"],["Where the hell is our ammunition?","Где, чёрт возьми, боеприпасы?","彈藥到底在哪裡？"],["They left us here!","Нас здесь бросили!","他們把我們丟在這裡！"]],
  wounded:[["Medic! I'm hit!","Медик! Я ранен!","醫護兵！我中槍了！"],["Help! Don't leave me!","Помогите! Не бросайте меня!","救命！不要丟下我！"]],
  assault:[["Ура! Forward!","Ура! Вперёд!","烏拉！前進！"],["Move! For the Motherland!","Вперёд! За Родину!","前進！為了祖國！"],["For home! Keep moving!","За дом! Вперёд!","為了家園！繼續前進！"],["Come on, lads!","Давайте, парни!","弟兄們，跟上！"],["One step at a time!","Шаг за шагом!","一步一步來！"]]
 },
 tw:{
  idle:[["When can we finally get some rest?","靠北，什麼時候才能休息？"],["Leave is for taking the family on a trip.","休假一定要帶家人去旅行。"],["Mum keeps asking when I am coming home.","我媽又問我什麼時候回家。"],["This coffee is bloody awful.","這咖啡有夠難喝。"],["When this is over, I just want a proper night's sleep.","等這一切結束，我想好好睡一覺。"],["My girlfriend told me to come back in one piece.","我女朋友叫我一定要平安回去。"],["I used to complain about ordinary life. Now I miss it.","以前覺得日常生活很煩，現在反而很想念。"]],
  contact:[["Contact! Enemy ahead!","接觸！前方有敵軍！"],["Enemy spotted!","注意！敵人出現！"],["Damn it, we are taking fire!","靠北！受到攻擊！"]],
  stress:[["幹你娘! Get to cover!","姦恁娘！找掩護！"],["Shit! Incoming fire is heavy!","幹！火力太猛了！"],["Where is our support?","支援在哪裡？"]],
  wounded:[["Medic! I'm hit!","衛生兵！我中彈了！"],["Help! I'm wounded!","救我！我受傷了！"]],
  assault:[["Charge! Hold the line!","衝啊！守住陣地！"],["Move! Move! Move!","上！上！上！"],["Taiwan No.1!","台灣第一！"],["This is our home. Hold fast!","這是我們的家園，守住陣地！"],["For the bubble tea!","為了珍珠奶茶！"],["For the night market!","為了夜市！"],["One last push, then stinky tofu!","再衝一次，打完去吃臭豆腐！"],["Protect the 7-Eleven!","守住便利商店！"],["Taiwan, hold together!","台灣人，團結守住！"],["Come on! My tea is getting warm!","快點啦！我的奶茶都快不冰了！"]]
 },
 cn:{
  idle:[["I wonder when I can go home.","不知道什麼時候才能回家。"],["Mum keeps asking when I will find a girlfriend.","我媽又催我找女朋友了。"],["I will visit home as soon as I get leave.","等休假一定要回去看看。"],["This place is no place to live.","這地方真不是人待的。"],["I just want a quiet, ordinary life.","我只想安安穩穩過日子。"]],
  contact:[["Enemy contact!","發現敵情！"],["Enemy ahead!","前方有敵人！"],["Take cover!","注意隱蔽！"]],
  stress:[["Fuck! Get down!","我操！快找掩護！"],["Where is the ammunition?","彈藥呢？彈藥在哪裡？"],["Where the hell is our support?","支援到底在哪裡？"]],
  wounded:[["Medic! I'm wounded!","衛生員！我受傷了！"],["Help! I've been hit!","救命！我中彈了！"]],
  assault:[["Advance! Keep moving!","衝鋒！跟上！"],["Everyone forward!","全體前進！"],["Leave no man behind on the island!","登島後，一個弟兄都不能落下！"],["Keep moving. Keep your comrades close.","繼續前進，照顧身邊的戰友。"],["For the family waiting at home!","為了在家等候的家人！"],["Keep your heads up!","抬起頭，繼續前進！"],["Finish this and get some hotpot!","打完這仗去吃火鍋！"],["Don't let the squad leader get all the credit!","別讓班長獨佔功勞！"]]
 },
 il:{
  idle:[["Anyone seen the coffee?","מי ראה את הקפה?","有人看到咖啡嗎？"],["My family is waiting for my call.","המשפחה מחכה לשיחה שלי.","家人還在等我的電話。"],["Let's get everyone home safely.","בואו נחזיר את כולם הביתה בשלום.","讓大家都平安回家。"]],
  contact:[["Contact! Stay sharp!","מגע! להיות ערניים!","接敵！保持警覺！"],["Movement ahead!","תנועה מלפנים!","前方有動靜！"]],
  stress:[["Take cover! Keep your heads down!","לתפוס מחסה!","找掩護！不要探頭！"],["Where is our support?","איפה הסיוע שלנו?","我們的支援在哪裡？"]],
  wounded:[["Medic! We have a casualty!","חובש! יש פצוע!","醫護兵！有人受傷！"]],
  assault:[["Move together!","קדימה!","一起前進！"],["For our people!","למען העם שלנו!","為了我們的人民！"],["Stay with your team!","תישארו עם הצוות!","跟緊你的小隊！"],["Yalla! Keep moving!","יאללה! קדימה!","走吧！繼續前進！"],["For the team!","בשביל הצוות!","為了小隊！"],["Let's get home in one piece!","בואו נחזור הביתה בשלום!","大家都要平安回家！"]]
 },
 ps:{
  idle:[["I want to see my family again.","أريد أن أرى عائلتي مجدداً.","我想再次見到家人。"],["Keep the children away from danger.","أبعدوا الأطفال عن الخطر.","不要讓孩子靠近危險。"],["We need a future beyond this war.","نحتاج إلى مستقبل بعد هذه الحرب.","我們需要一個不再有戰爭的未來。"]],
  contact:[["Contact ahead!","اتصال أمامنا!","前方接敵！"],["Stay alert!","ابقوا متيقظين!","保持警覺！"]],
  stress:[["Take cover!","احتموا!","找掩護！"],["Protect the civilians!","احموا المدنيين!","保護平民！"]],
  wounded:[["Medic! Help!","مسعف! ساعدوني!","醫護兵！救命！"]],
  assault:[["Move together!","تحركوا معاً!","一起前進！"],["Hold your ground!","اثبتوا في مواقعكم!","守住陣地！"],["Look after one another!","اعتنوا ببعضكم!","互相照應！"],["Yalla! Stay together!","يلا! ابقوا معاً!","走吧！保持隊形！"],["For the people waiting at home!","من أجل من ينتظروننا في البيت!","為了在家等我們回去的人！"],["Keep moving, brothers!","واصلوا التقدم يا إخوة!","弟兄們，繼續前進！"]]
 },
 ir:{
  idle:[["I miss home and the mountains.","دلم برای خانه و کوه‌ها تنگ شده.","我想念家鄉和山。"],["I hope this ends without more loss.","امیدوارم این ماجرا بدون تلفات بیشتر تمام شود.","希望一切不要再有更多傷亡。"],["Someone owes me a proper cup of tea.","یکی به من یک چای درست حسابی بدهکار است.","有人欠我一杯正經的茶。"]],
  contact:[["Contact! Front!","تماس! جلو!","接敵！正前方！"],["Movement ahead!","حرکت در جلو!","前方有動靜！"]],
  stress:[["Take cover!","پناه بگیرید!","找掩護！"],["Where is the support?","پشتیبانی کجاست؟","支援在哪裡？"]],
  wounded:[["Medic! I'm wounded!","امدادگر! زخمی شدم!","醫護兵！我受傷了！"]],
  assault:[["Keep moving!","به حرکت ادامه دهید!","繼續前進！"],["Stay together!","کنار هم بمانید!","保持隊形！"],["Yalla, move!","یالا، حرکت کنید!","走吧，前進！"],["For the ones waiting at home!","برای کسانی که در خانه منتظرند!","為了在家等待的人！"],["Keep your courage!","شجاع بمانید!","保持勇氣！"]]
 },
 us:{
  idle:[["I could use a decent coffee.","I could use a decent coffee.","真想喝杯像樣的咖啡。"],["Tell my folks I'll call when we get a signal.","Tell my folks I'll call when we get a signal.","有訊號時我會打電話給家人。"],["One day at a time. Bring everyone home.","One day at a time. Bring everyone home.","一步一步來，讓大家平安回家。"]],
  contact:[["Contact front!","Contact front!","正前方接敵！"],["Eyes up! Movement!","Eyes up! Movement!","注意！發現動靜！"]],
  stress:[["Get down! Incoming!","Get down! Incoming!","趴下！有來襲火力！"],["Need support over here!","Need support over here!","這裡需要支援！"]],
  wounded:[["Medic! Man down!","Medic! Man down!","醫護兵！有人倒下！"]],
  assault:[["Let's move! Cover each other!","Let's move! Cover each other!","前進！互相掩護！"],["Move out!","Move out!","出發！"],["For the team! Move!","For the team! Move!","為了全隊！前進！"],["Let's go earn our dinner!","Let's go earn our dinner!","出發，掙我們的晚餐！"],["Nobody gets left behind!","Nobody gets left behind!","任何人都不能被留下！"],["This is what we trained for!","This is what we trained for!","這就是我們訓練的目的！"]]
 }
};
function voiceFaction(p){const k=G.P[p].key;return VOICE_LINES[k]||VOICE_LINES.ua}
function voiceSay(p,kind,unit){
 const pack=voiceFaction(p),pool=pack[kind];if(!pool||!pool.length)return;
 const lang=window.IRON_LINE_I18N?.getLanguage?.()||(localStorage.getItem("ironLineLang")||"en");
 let line=pool[Math.floor(R()*pool.length)];
 if(kind==="idle"&&G.camp&&unit){
  const member=unit.m.find(m=>m.rid),C=campSave(),record=member&&C.roster.concat(G.recs||[]).find(r=>r.id===member.rid);
  if(record){ensureSoldierRecord(record);const memory=record.memory,thought={
   family:["I keep thinking about home.","我一直在想家。"],
   veteran:["Another day. Keep the others alive.","又一天過去了，先照顧好身邊的人。"],
   young:["I wonder when I can go home.","不知道何時才能回家。"],
   cynic:["Another order… hope supplies actually arrive.","又一份命令……希望這次真的有補給。"],
   patriot:["We are defending our home.","我們正在保衛自己的家園。"],
   joker:["When this is over, I am taking a long holiday.","戰爭結束後，我要放個長假。"]
  ,idealistic:["There has to be a better way than this.","一定有比戰爭更好的解決方法。"],
   quiet:["No point wasting words. Watch the line.","不必多說，留意防線。"],
   medic:["Stay with me. I still have work to do.","撐住，我還有工作要做。"],
   bookworm:["I had a book waiting on my desk.","我的書桌上還有一本未看完的書。"],
   musician:["I promised I'd play that song again.","我答應過會再奏一次那首歌。"],
   optimist:["We'll see the morning. We always do.","我們會看到明天的早晨，一定會。"],
   worrier:["I should have written home yesterday.","我昨天就應該寫信回家。"],
   stoic:["Breathe. One thing at a time.","呼吸，一件事一件事處理。"],
   peacemaker:["I hope they find a way to stop this.","希望他們終有辦法讓這一切停止。"],
   mechanic:["Listen to that engine. She's still got life.","聽聽引擎聲，它還能繼續跑。"],
   dreamer:["After this, I want to see the mountains.","這一切結束後，我想去看看群山。"],
   protector:["Stay behind me. That's an order.","躲在我身後，這是命令。"],
   hothead:["Come on then!","來吧！"],
   storyteller:["This will make one hell of a story.","這一定會成為一個驚人的故事。"],
   leader:["Keep them together. Nobody gets left behind.","保持隊形，任何人都不能被留下。"],
   homesick:["I miss the sound of my own street.","我想念家鄉街道的聲音。"]
  };const chosen=thought[record.personality]||thought.family;let en=chosen[0],zh=chosen[1];
   if(memory.comradesLost>0){en="I won't forget the ones who never made it home.";zh="我不會忘記那些再也沒能回家的人。"}
   else if(memory.wounds>0){en="I've been wounded. Still here.";zh="我受過傷，但我還在這裡。"}
   else if(memory.deployments>1){en="Back at the front again. This time, stay sharp.";zh="又一次回到前線。這次要更加小心。"}
   line=[en,"",zh];
  }
 }
 const textLine=Array.isArray(line)?(lang==="zh"?(line.length>=3?(line[2]||line[0]):(line[1]||line[0])):line[0]):line;
 if(kind==="assault"){
  const cultural=G.P[p].key==="ru"?"УРА!":G.P[p].key==="ua"?"ВПЕРЕД!":"";
  toast((cultural?cultural+"  ·  ":"")+(lang==="zh"?(line.length>=3?(line[2]||line[0]):(line[1]||line[0])):line[0]),2600,"assault");return;
 }
 if(kind==="wounded"){const casualty=G.cas[G.cas.length-1];if(casualty&&casualty.p===p){say(casualty,textLine,2.8);return;}}
 const speaker=unit&&unit.m.find(m=>m.hp>0);
 if(speaker){say(speaker,textLine,kind==="idle"?3.6:2.8);return;}
 toast(textLine,kind==="idle"?3600:2800);
}
function voiceTick(dt){
 if(!G||G.over||G.pause)return;
 G.voice=G.voice||{idle:8+R()*5,contact:false,cas:0,stress:0};
 const v=G.voice;v.idle-=dt;v.stress-=dt;
 const live=G.U.filter(u=>u.m.some(m=>m.hp>0));
 const near=live.some(a=>live.some(b=>a.p!==b.p&&a.lane===b.lane&&Math.abs(a.x-b.x)<27));
 const wounded=G.cas.length;
 if(wounded>v.cas){const c=G.cas[G.cas.length-1];voiceSay(c?c.p:G.me,"wounded");v.cas=wounded;v.idle=Math.max(v.idle,5);return}
 if(near&&!v.contact){const u=live.find(a=>live.some(b=>a.p!==b.p&&a.lane===b.lane&&Math.abs(a.x-b.x)<27));if(u)voiceSay(u.p,"contact",u);v.contact=true;v.idle=Math.max(v.idle,5);return}
 if(!near)v.contact=false;
 const pinned=live.some(u=>u.m.some(m=>m.hp>0&&(m.pin||0)>55));
 if(pinned&&v.stress<=0){const u=live.find(x=>x.m.some(m=>m.hp>0&&(m.pin||0)>55));if(u){voiceSay(u.p,"stress",u);v.stress=12;return}}
 if(!near&&!G.deploy&&v.idle<=0&&live.length){const u=live[Math.floor(R()*live.length)];voiceSay(u.p,"idle",u);v.idle=10+R()*12}
}

const WEATHER_TYPES={clear:{label:"Clear skies",labelZh:"晴朗",kind:"clear",vision:1,accuracy:1,move:1},overcast:{label:"Overcast",labelZh:"陰天",kind:"overcast",vision:.98,accuracy:.99,move:1},rain:{label:"Rain",labelZh:"下雨",kind:"rain",vision:.88,accuracy:.94,move:.94},storm:{label:"Thunderstorm",labelZh:"雷暴",kind:"storm",vision:.68,accuracy:.84,move:.82},fog:{label:"Ground fog",labelZh:"地面濃霧",kind:"fog",vision:.64,accuracy:.88,move:.98},snow:{label:"Snowfall",labelZh:"降雪",kind:"snow",vision:.84,accuracy:.93,move:.88},haze:{label:"Heat haze",labelZh:"熱霾",kind:"haze",vision:.86,accuracy:.94,move:.98},dust:{label:"Dust haze",labelZh:"塵霾",kind:"dust",vision:.72,accuracy:.86,move:.91},sandstorm:{label:"Sandstorm",labelZh:"沙塵暴",kind:"sandstorm",vision:.52,accuracy:.76,move:.82},humid:{label:"Humid coastal haze",labelZh:"沿岸濕霧",kind:"haze",vision:.86,accuracy:.95,move:.98}};
const CAMPAIGN_WEATHER={ukraine:["overcast","rain","fog","snow","haze"],taiwan:["humid","rain","storm","fog","overcast"],"israel-palestine":["haze","dust","rain","overcast","clear"],"iran-usa":["haze","dust","sandstorm","storm","overcast"]};
const campaignWeather=(key,stage)=>{const pool=CAMPAIGN_WEATHER[key]||CAMPAIGN_WEATHER.ukraine,id=pool[Math.min(Math.max(0,stage|0),pool.length-1)];return Object.assign({id},WEATHER_TYPES[id])};
const weatherForTheatre=theatre=>{const pool=theatre==="taiwan"?["humid","rain","storm","clear"]:theatre==="donbas"?["overcast","rain","fog","snow"]:["clear","overcast","haze","dust"];const id=pool[Math.floor(R()*pool.length)];return Object.assign({id},WEATHER_TYPES[id])};
function drawWeatherOverlay(){const w=G?.weather;if(!w)return;const kind=w.kind;if(kind==="overcast"||kind==="haze"||kind==="fog"||kind==="sandstorm"||kind==="storm"){cx.fillStyle=kind==="overcast"?"#8b928f12":kind==="haze"?"#c2a66a20":kind==="fog"?"#d6d9d333":kind==="sandstorm"?"#b88e4b42":"#3c465044";cx.fillRect(0,0,W,H)}if(kind==="fog"){const grad=cx.createLinearGradient(0,TOP,0,H);grad.addColorStop(0,"#d9ddd122");grad.addColorStop(.6,"#d9ddd155");grad.addColorStop(1,"#d9ddd111");cx.fillStyle=grad;cx.fillRect(0,TOP,W,H-TOP)}const count=kind==="storm"||kind==="sandstorm"?90:kind==="rain"?58:kind==="snow"?44:kind==="dust"?38:0;if(!count)return;cx.save();cx.lineWidth=kind==="snow"?1.5:1;for(let i=0;i<count;i++){const x=(i*83+G.t*(kind==="snow"?8:kind==="dust"?5:24))%(W+30)-15,y=(i*47+G.t*(kind==="snow"?14:kind==="dust"?7:62))%(H+20)-10;if(kind==="snow"){cx.fillStyle="#e9eee8aa";cx.beginPath();cx.arc(x,y,1+(i%3)*.45,0,TAU);cx.fill()}else{cx.strokeStyle=kind==="dust"||kind==="sandstorm"?"#d2b68155":"#c5d5dd66";cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-(kind==="dust"?5:4),y+(kind==="dust"?1:9));cx.stroke()}}cx.restore()}
function start(){const mode=pick.mode,me=0;
 const side=i=>{const key=i===0?pick.player:pick.enemy,a=(ASSIGNMENTS[key]||[]).find(x=>x[0]===(i===0?pick.assignment:(ASSIGNMENTS[key]||[])[0]?.[0]));return {key,D:SIDES[key],assignment:a?.[3]||{},morale:100,sup:mode==="defend"?420:380,supplyScale:SIDES[key].supplyScale||1,cd:{},up:{},xp:0,pts:0,dir:i?-1:1}};
 const ai=AI_LEVELS[pick.ai]||AI_LEVELS[1];G={t:0,mode,custom:true,battleId:"custom-"+Date.now()+"-"+Math.floor(Math.random()*1000000),recs:[],used:new Set(),fowEnabled:mode!=="pvp",me,theatre:pick.theatre,map:pick.map,P:[side(0),side(1)],stats:[blankCombatStats(),blankCombatStats()],personnel:[],U:[],fx:[],shots:[],bombs:[],scars:[],armed:[null,null],sel:null,over:false,pause:false,wave:0,waveT:ai.wave,counter:false,uid:0,ai:ai.cadence,aiLevel:pick.ai,aiCadence:ai.cadence,aiWave:ai.wave,aiTendency:ai,cas:[],mines:[],blood:[],helis:[],saved:[0,0],voice:{idle:8+R()*5,contact:false,cas:0,stress:0}};
 G.P[1].sup=ai.supply;G.weather=weatherForTheatre(pick.theatre);buildMap(pick.theatre);layout();cam.y=0;cam.x=clampCam(FRONT);
 hideScreens();$("end").style.display="none";$("hud").style.display="block";$("upg").style.display="none";$("dock2").style.display=mode==="pvp"?"block":"none";$("pause").textContent="Pause";
 $("n1").textContent=G.P[0].D.short;$("n2").textContent=G.P[1].D.short;drawFlag($("f1"),G.P[0].key);drawFlag($("f2"),G.P[1].key);
 decks=[null,null];deck(0,$("cards"));if(mode==="pvp")deck(1,$("cards2"));panel();requestAnimationFrame(()=>layout());
 const tx=G.covers.filter(c=>c.type==="trench");[0,1].forEach(p=>{if(mode==="defend"&&p!==me)return;const c=tx.find(c=>c.lane===1&&(p?c.x>LEN/2:c.x<LEN/2)),startX=c?c.x:(p?LEN-22:22),u=spawn(p,"rifle",1,true,startX);if(c)dig(u,c);u.m.forEach(m=>{const q=slot(u,m,u.m.indexOf(m));m.x=q.x;m.y=q.y})});
 toast((mode==="defend"?"ENDLESS DEFENCE · WAVE 0":"FIGHT!")+" · "+uiText("WEATHER · "+G.weather.label,"天氣 · "+G.weather.labelZh),2400);try{ac=ac||new AudioContext();ac.resume();window.IRON_LINE_AUDIO?.init()}catch(e){}}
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
 apc:["APC","運兵車","Fast infantry transport and light fire support","快速輸送步兵及輕型火力支援","Less protection and firepower than an IFV","防護及火力均低於步兵戰車","M3 8h18v8H3zM6 18h.1M12 18h.1M18 18h.1"],
 tank2:["Legacy Tank","次級戰車","Lower-cost armoured gun platform","成本較低的裝甲直射火力","Less protection than a modern MBT","防護低於現代主戰車","M4 13h16v5H4zM8 9h7v4H8zM15 11h7"],
 spg:["SPG","自走砲","Long-range indirect fire from a protected platform","以裝甲平台提供遠程間接火力","Slow, fragile and vulnerable when spotted","機動較慢、裝甲較薄，暴露後容易受攻擊","M2 21h20M5 17l10-11 8 8"],
 ifv:["IFV","步戰車","Protected infantry transport","具防護力的步兵支援","Dedicated anti-tank teams","專職反坦克小組","M3 9h18v6H3zM7 18h.1M12 18h.1M17 18h.1"],
 tank:["Tank","戰車","Armour and frontline pressure","裝甲與正面壓力","ATGMs and drones","反坦克導彈與無人機","M4 13h16v5H4zM8 9h7v4H8zM15 11h7"],
 tos:["TOS","溫壓火箭","Area effect against dug-in troops","大範圍攻擊掩體步兵","Long cooldown and anti-tank threats","冷卻時間長且懼怕反坦克火力","M4 16h16M6 12l12-7M8 15l12-7"],
 fire0:["Artillery","炮火","Area suppression and damage","範圍壓制與傷害","Moving targets","移動目標","M6 4v7M12 9v11M18 4v7"],
 fire1:["Strike","重擊","Heavy concentrated strike","集中重型打擊","Long cooldown","冷卻時間較長","M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"],
  fire2:["Support","支援","A national speciality support call","國家專屬作戰支援","Limited availability and long cooldown","使用次數有限且冷卻時間較長","M4 12h16M12 4v16"],
 facility:["Facility","設施","Faction-specific rear support","國家專屬後方支援","Must be built in the rear area","必須在後方區域建造","M3 21V8l9-5 9 5v13M8 21v-8h8v8"]
};
function unitCardMeta(k,name){return UNIT_CARD_META[k]||[name,name,"Specialist battlefield role","專職戰場角色","Limited tactical flexibility","戰術用途較專一","M4 12h16"];}
function unitCardPortrait(fac,k){if(k!=="facility")return icon(fac,k,80,46);const c=mk(160,92),g=c.getContext("2d");g.fillStyle="#4b5140";g.fillRect(28,34,104,48);g.fillStyle="#24291f";g.fillRect(43,47,24,35);g.fillRect(91,47,24,35);g.fillStyle="#7d8064";g.fillRect(20,28,120,9);g.fillStyle="#c3ad6a";g.fillRect(75,10,10,18);return c}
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
 const nd=NATIONAL_DOCTRINE[P.key];if(nd){const built=G.structures?.filter(st=>st.p===p).length||0;list.push({k:"facility",name:nd.structureName+" · REAR",cost:scaledSupplyCost(P,nd.cost,1+built*.42),built,cap:nd.facilityLimit||1})}
 el.style.setProperty("--cols",Math.ceil(list.length/2));
 for(const c of list){const d=unitCardMeta(c.k,c.name),b=document.createElement("button");b.type="button";b.className="card"+(c.k[0]==="f"?" support":"")+(c.k==="facility"?" facilityCard":"");b.title=c.name+(c.size?" · "+c.size:"");b.setAttribute("aria-label",c.name+", "+c.cost+" supplies");b.setAttribute("aria-describedby","unitTip");
  b.appendChild(unitCardPortrait(G.camp&&c.k==="ifv"?"ru":P.key,c.k));
  const badge=document.createElement("i"),svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),path=document.createElementNS("http://www.w3.org/2000/svg","path");svg.setAttribute("viewBox","0 0 24 24");path.setAttribute("d",d[6]);svg.appendChild(path);badge.appendChild(svg);
  const label=document.createElement("span");label.textContent=uiText(d[0],d[1]);const price=document.createElement("em");price.textContent=c.k==="facility"?(c.built>=c.cap?"LIMIT":c.cost):String(c.cost);const shade=document.createElement("u");shade.dataset.s="";b.append(badge,label,price,shade);
  if(c.k==="facility"&&c.built>=c.cap)b.disabled=true;
  b.onclick=()=>{G.armed[p]=G.armed[p]===c.k?null:c.k;if(G.armed[p]){toast(c.k==="facility"?uiText("CLICK A REAR-AREA POSITION TO BUILD","點擊後方區域以建造"):uiText("SELECT A HIGHLIGHTED LANE · ESC TO CANCEL","選擇發光戰線部署 · 按 ESC 取消"),1600);showUnitTip(c,b,2200)}else hideUnitTip()};
  b.onpointerenter=e=>{if(e.pointerType==="mouse")showUnitTip(c,b)};b.onpointerleave=e=>{if(e.pointerType==="mouse")hideUnitTip()};b.onfocus=()=>{if(b.matches(":focus-visible"))showUnitTip(c,b)};b.onblur=hideUnitTip;
  el.appendChild(b);c.el=b}
 decks[p]=list}
function spawn(p,k,lane,free,at){const P=G.P[p];k=resolveUnitKey(P?.D,k);if(!k)return null;const K=KINDS[k];if(!K)return null;if(G.conquestBattle&&p===0&&!free&&(G.conquestSquadsUsed||0)>=(G.conquestSquadLimit||8)){toast(uiText("RESERVE LIMIT REACHED · REBUILD SQUADS AT HQ","已達預備隊上限 · 請返回總部重建小隊"),1800);return null}let supplyPaid=0;if(!free){const unitCost=unitSupplyCost(P,k);if(P.sup<unitCost||P.cd[k]>0)return null;supplyPaid=unitCost;P.sup-=unitCost;P.cd[k]=K.cd}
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
 G.U.push(u);if(G.conquestBattle&&p===0&&!free)G.conquestSquadsUsed=(G.conquestSquadsUsed||0)+1;if(G.camp&&p===0&&G.M.id===0&&G.deploy)fieldGuideEvent("deploy");return u}
function dig(u,c){
 const dir=G.P[u.p].dir;let occupied=G.U.filter(o=>o!==u&&o.p===u.p&&o.cover===c);
 if(occupied.length>=2){const alt=G.covers.filter(v=>v!==c&&v.lane===u.lane&&!u.skip.has(v.id)&&G.U.filter(o=>o!==u&&o.p===u.p&&o.cover===v).length<2).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];if(!alt)return false;c=alt;occupied=G.U.filter(o=>o!==u&&o.p===u.p&&o.cover===c)}
 const used=new Set();occupied.forEach((o,i)=>{if(Number.isInteger(o.coverSlot))used.add(o.coverSlot);else{o.coverSlot=i;used.add(i)}});
 u.cover=c;u.coverSlot=used.has(0)?1:0;
 u.x=c.x-dir*(c.type==="trench"?.1:1.7)+dir*(u.coverSlot===0?-1.35:1.35);u.botT=9+R()*9;return true
 }
function advance(u){cancelWork(u);u.repairTarget=null;u.retreatX=null;u.retreatCover=null;if(u.cover){u.skip.add(u.cover.id);u.cover=null;u.coverSlot=null}u.order="adv";panel();if(G?.camp&&u.p===0)fieldGuideEvent("advance")}
function slot(u,m,i){const n=u.m.length,d=G.P[u.p].dir,ly=LANES[u.lane];if(m.veh)return{x:u.x,y:ly+1};
 if(u.cover){const t=u.cover.type==="trench",gap=Math.min(2.2,11/n);return{x:u.x+(t?(i%2?-.45:.45):-d*(i%2)*1.6),y:ly+(i-(n-1)/2)*gap+.8}}
 return{x:u.x-d*((i*2)%3)*2.8,y:ly+(i-(n-1)/2)*Math.min(1.5,8.5/n)+.8}}
function fireSupport(p,i,x,y){const P=G.P[p],profile=fireProfileFor(P,i),cost=fireSupportCost(P,i),k="fire"+i;if(P.sup<cost||P.cd[k]>0)return false;P.sup-=cost;P.cd[k]=profile.cooldown;if(G.stats?.[p])G.stats[p].artilleryCalls++;
  const fireLabel=String(P.D.fire[i]||"").toLowerCase(),supportSound=fireLabel.includes("mortar")?"mortar":"artillery";
  for(let s=0;s<profile.count;s++)G.bombs.push({x:x+(R()-.5)*profile.spreadX,y:y+(R()-.5)*profile.spreadY,t:profile.delay+s*profile.interval,r:profile.radius,d:profile.damage,p,supportSound,supportLead:s===0});
  toast(P.D.fire[i].toUpperCase()+" INBOUND",1200);if(G.camp&&G.M.id===0&&p===0)fieldGuideEvent("fire");return true}
const puffCache={};
function puff(col){if(puffCache[col])return puffCache[col];const c=mk(64,64),g=c.getContext("2d");for(let i=0;i<9;i++){const x=32+(R()-.5)*26,y=32+(R()-.5)*26,gr=g.createRadialGradient(x,y,1,x,y,17);gr.addColorStop(0,col+"cc");gr.addColorStop(1,col+"00");g.fillStyle=gr;g.fillRect(0,0,64,64)}return puffCache[col]=c}
function smoke(x,y,z,s,life,col,vz,fire){G.fx.push({type:"puff",x,y,z,s,t:life,max:life,col,vx:(R()-.3)*1.2,vz,fire,rot:R()*6})}
function explode(x,y,r,big){cam.shake=Math.max(cam.shake,r*(big?2.4:.9));snd(big?280:600,big?1.3:.6,big?.9:.35);window.IRON_LINE_AUDIO?.play(big?"explosion":"grenade",x,big?1:.55);window.IRON_LINE_VFX?.burst("explosion",x,y,Math.min(4,r*.45));
 for(let i=0;i<r*2;i++)smoke(x+(R()-.5)*r*.8,y,R()*r*.7,r*(.35+R()*.4),.3+R()*.4,i%2?"#ffb52c":"#ff641a",1+R()*3,1);
 for(let i=0;i<r*2.4;i++)smoke(x+(R()-.5)*r,y,.5+R()*r*.6,r*(.4+R()*.5),1.6+R()*2.4,i%3?"#33302a":"#6b604a",1+R()*2);
 for(let i=0;i<r*8;i++)G.fx.push({type:"dirt",x,y:y+(R()-.5),z:.2,vx:(R()-.5)*r*5,vz:4+R()*r*4,t:.6+R()*.8,s:.1+R()*.25});
 G.fx.push({type:"flash",x,y,t:.14,max:.14,s:r*2.2});
 if(r>=2.4){const s={x,y,r:r*.62};G.scars.push(s);if(G.scars.length>120)G.scars.shift();if(bgx)crater(bgx,x,y,s.r,S)}}
function award(p,xp,sup){const P=G.P[p];P.xp+=xp;P.sup+=sup;while(P.xp>=45){P.xp-=45;if(!G.camp){P.pts++;if(p===G.me)toast("FIELD REQUISITION READY ★",1000)}}}
function hurt(u,m,d,by,kind){if(m.hp<=0)return;const armor=!!m.veh;if(!armor){if(u.cover)d*=COVER[u.cover.type].dmg*(G.P[u.p].up.cover?.75:1);else if((m.pin||0)>55&&!m.moving)d*=.75}
 if(u.cover&&m.coverDamageReduction)d*=1-m.coverDamageReduction;if(m.damageReduction)d*=1-m.damageReduction;
 const raw=d,actual=Math.min(m.hp,d),attacker=G.currentAttacker||null;if(G.stats){G.stats[u.p].damageTaken+=actual;G.stats[by].damageDealt+=actual;if(attacker?.combatStats)attacker.combatStats.damage+=actual}m.hp-=d;m.hit=.12;if(armor)window.IRON_LINE_AUDIO?.play("armourHit",m.x,.38);if(m.hp>0)return;const P=G.P[u.p];if(armor){if(G.stats){G.stats[u.p].vehiclesLost++;G.stats[by].vehiclesDestroyed++}if(attacker?.combatStats)attacker.combatStats.vehicleKills++}else m.killer=attacker;award(by,armor?40:4,armor?80:7);if(m.res){const c=m.res;c.r=null;c.stage=null;m.res=null}
 if(armor){P.morale-=9;explode(m.x,m.y,5,true);G.fx.push({type:"wreck",veh:m.veh,x:m.x,y:m.y,dir:P.dir,t:90,smk:0});
  if(R()<.6){const n={id:++G.uid,p:u.p,k:"rifle",K:KINDS.rifle,lane:u.lane,x:m.x-P.dir*6,m:[],order:"hold",cover:null,skip:new Set(),charge:false,botT:0,mines:0};
   for(let i=0;i<2;i++)n.m.push({x:m.x-P.dir*(3+i*2),y:m.y+(i?1.5:-1.5),hp:24,max:42,w:["rifle"],s:P.key==="ru"?"ak":P.key==="cn"?"qbz":P.key==="tw"?"t91":"m4",label:"Bailed-out crew",limp:true,pin:80,cool:0,flash:0,walk:0,moving:false,hit:0,wcool:[1,1]});G.U.push(n);toast("CREW BAILING OUT",900)}}
 else{P.morale-=.6;const kill=(m.wounds||0)>=2||(kind==="blast"?R()<(raw>48?.8:.3):R()<(raw>30?.5:.25));
  if(kill){m.lastOutcome="KIA";soldierLastWords(m,u.p);P.morale-=.55;fallBody(P.key,m.x,m.y,P.dir)}else down(u,m)}}
function splash(x,y,r,soft,hard,by,friendly){for(const u of G.U.slice()){if(!friendly&&u.p===by)continue;for(const m of u.m){const d=Math.hypot(m.x-x,(m.y-y)*1.3),reach=r+(m.veh?5:0);if(d<reach)hurt(u,m,(m.veh?hard:soft)*(1-d/reach*.6),by,"blast")}}
 for(const c of G.cas)if(!c.gone&&(friendly||c.p!==by)&&Math.hypot(c.x-x,(c.y-y)*1.3)<r*.6)dies(c,true);
 pinArea(x,y,r*3,Math.min(75,18+r*7),friendly?-1:by)}
function smokeObscures(x1,y1,x2,y2){if(!G.smokeZones)return false;return G.smokeZones.some(z=>{const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1,t=clamp(((z.x-x1)*dx+(z.y-y1)*dy)/l,0,1),px=x1+t*dx,py=y1+t*dy;return Math.hypot(z.x-px,(z.y-py)*1.2)<z.r&&z.t>0})}
function findTarget(u,m,w){const P=G.P[u.p];let best=null,bu=null,bs=1e9;
 for(const e of G.U){if(e.p===u.p||(G.fowEnabled&&!isUnitSpotted(u.p,e)))continue;if(Math.abs(e.lane-u.lane)>1)continue;
  for(const t of e.m){if(t.hp<=0||t.x<-3||t.x>LEN+3)continue;if(smokeObscures(m.x,m.y,t.x,t.y))continue;if(t.veh&&!w.h)continue;const dx=Math.abs(t.x-m.x),dy=Math.abs(t.y-m.y);const d=dx+dy*.6;if(d>w.r*(m.nationRange||1)*(m.unitRange||1)*(u.cover?1.08:1)*(u.k==="rifle"&&P.up.rifleOptics?1.15:1))continue;
   let sc=d+R()*7;if(t.veh)sc-=w.h>=20?100:0;if(Math.abs(e.lane-u.lane))sc+=8;if(sc<bs){bs=sc;best=t;bu=e}}}
 return best?{t:best,u:bu}:null}
function shoot(u,m,wi,wname,dt){const w=WP[wname],P=G.P[u.p],pin=(m.pin||0)/100;const traits=m.traits||{};m.wcool[wi]-=dt*(1-.5*pin)*clamp(traits.reaction||1,.75,1.25)*(1+Math.min(.12,(traits.experience||0)*.012))*(1+(m.vetStars||0)*.05)*(m.nationRate||1);if(m.wcool[wi]>0||!w.n)return false;
 // Limited game abstraction: specialist RPG / ATGM teams may engage exposed helicopters.
 if(G.camp&&u.p===0&&(u.k==="rpg"||u.k==="atgm")&&(wname==="rpg"||wname==="atgm")&&G.helis?.length){
  const airRange=wname==="atgm"?86:42,airAcc=wname==="atgm"?.58:.24,heli=G.helis.filter(h=>!h.done&&!h.down&&Math.abs(h.px-m.x)<=airRange&&Math.abs(LANES[h.lane]-m.y)<=(wname==="atgm"?30:14)).sort((a,b)=>Math.abs(a.px-m.x)-Math.abs(b.px-m.x))[0];
  if(heli){m.wcool[wi]=wname==="atgm"?13:9;const hit=R()<airAcc;toast(uiText(hit?(wname==="atgm"?"ATGM HIT — AIRCRAFT DOWN":"RPG AIRBURST — AIRCRAFT HIT"):(wname==="atgm"?"ATGM MISSED":"RPG AIR ENGAGEMENT MISSED"),hit?(wname==="atgm"?"反坦克導彈命中，直升機墜落":"火箭彈空中攔截命中"):(wname==="atgm"?"反坦克導彈未命中":"火箭彈防空射擊未命中")),1500);
   if(hit){heli.down=true;heli.t=0;G.helidown++;explode(heli.px,LANES[heli.lane]-7,4,true);G.fx.push({type:"heliwreck",x:heli.px,y:LANES[heli.lane]-7,dir:-1,t:1e9,smk:0,frame:0})}
   return true}
 }
 const tg=findTarget(u,m,w);if(!tg){m.wcool[wi]=.3+R()*.3;return false}
 m.wcool[wi]=w.cd*(u.k==="mg"&&P.up.mgBarrel?.88:1)/(1+(m.unitRate||0))/(m.nationReload||1)*(.8+R()*.45);m.flash=.16;m.face=tg.t.x>m.x?1:-1;
 const t=tg.t,dist=Math.abs(t.x-m.x),deployed=u.k==="mg"&&(m.still||0)>2;
 window.IRON_LINE_VFX?.burst(m.veh?(w.k==="shell"?"cannon":"mgMuzzle"):(m.w[0]==="m2"||w.n>4?"mgMuzzle":"muzzle"),m.x+m.face*2,m.y,m.veh?1.5:1);
 const acc=Math.min(.97,w.a*(1+(m.unitAcc||0))*(1+(m.vetStars||0)*.065)*(m.nationAcc||1)*(u.counterAttackT>0&&P.key==="ua"?1.10:1)*(P.key==="ru"&&dist<w.r*.48?1.12:1)*(u.cover?1+(m.nationCoverAccuracy||0):1)*(u.cover?COVER[u.cover.type].acc:1)*(deployed?1.3:1)*(m.moving&&!m.veh?.5:1)*(P.morale<30?.75:1)*(P.up.combinedArmsDrill?1.08:1)*(u.k==="rifle"&&P.up.rifleAccuracy?1.12:1)*(smokeObscures(m.x,m.y,tg.t.x,tg.t.y)?.55:1)*(G.weather?.accuracy||1)*(1-.7*pin)*(m.stance==="prone"?1.18:m.stance==="crouch"?1.08:1)*(m.traits?.discipline||1)*(1+Math.min(.1,(m.traits?.experience||0)*.015))*(1-(w.k==="missile"||w.k==="fpv"?0:.38)*Math.min(1,dist/(w.r*(m.nationRange||1)*(m.unitRange||1))))),dm=(P.up.optics?1.18:1)*(1+(m.unitDamage||0))*(1+(m.vetStars||0)*.055)*(m.nationDamage||1)*(P.key==="ru"&&dist<w.r*.48?1.08:1)*(u.counterAttackT>0&&P.key==="ua"?1.08:1);
 let sz=2.3,x0=m.x+m.face*2,y0=m.y;if(m.veh){const V=VEH[m.veh];sz=(wi?V.muzzle[1]+.2:V.muzzle[1])*PPM*1.47;x0=m.x+m.face*(wi?2.5:V.muzzle[0])*PPM}
 if(w.k){const miss=R()>acc,dur=w.k==="fpv"?1+dist/50:w.k==="missile"?.5+dist/90:w.k==="gl"?.3+dist/45:w.k==="rocket"?.15+dist/70:.08+dist/220;
  G.shots.push({k:w.k,weapon:wname,team:u.p,x0,y0,z0:sz,t:0,dur,tg:miss?null:t,x1:t.x+(miss?(R()-.5)*9:0),y1:t.y+(miss?(R()-.5)*3:0),w,by:u.p,dm,attacker:m});
  const soundType=w.k==="shell"?"cannon":w.k==="rocket"||w.k==="missile"?"rocket":w.k==="gl"?"grenade":"machinegun";
  snd(w.k==="shell"?500:900,w.k==="shell"?.6:.3,(w.k==="shell"?.45:.18)*(.3+.7*hearing(m.x)));window.IRON_LINE_AUDIO?.play(soundType,m.x,w.k==="shell"?.9:.6);return true}
 for(let i=0;i<w.n;i++)G.shots.push({k:"tr",weapon:wname,team:u.p,x0,y0,z0:sz,x1:t.x+(R()-.5)*3,y1:t.y+(R()-.5)*1.5,t:-i*.055,dur:.06+dist/450});
 if(G.t-lastSnd>.07){lastSnd=G.t;snd(m.w[0]==="m2"?900:2600,w.n>4?.3:.14,(m.w[0]==="m2"?.22:.1)*(.3+.7*hearing(m.x)));window.IRON_LINE_AUDIO?.play(m.w[0]==="m2"||w.n>4?"machinegun":"rifle",m.x,m.w[0]==="m2"?.65:.38);window.IRON_LINE_AUDIO?.play("casing",m.x,.12)}
 // incoming fire suppresses the man aimed at and those around him, hit or not
 if(!t.veh){const v=w.sup*(deployed?1.35:1);addPin(tg.u,t,v*.5);pinArea(t.x,t.y,w.n>6?6:3,v*.55,u.p)}
 if(R()<acc){G.currentAttacker=m;hurt(tg.u,t,(t.veh?w.h:w.s)*dm,u.p);G.currentAttacker=null;window.IRON_LINE_VFX?.burst("impact",t.x,t.y,t.veh?1.8:1)}else{smoke(t.x+(R()-.5)*3,t.y,.1,.6,.4,"#b3a27a",1);window.IRON_LINE_AUDIO?.play("whizz",m.x,.16);window.IRON_LINE_VFX?.burst("impact",t.x,t.y,.65)}
 return true}
function moveSquad(u,dt){const P=G.P[u.p],armor=u.K.armor,retreating=u.order==="retreat",d=retreating?Math.sign((u.retreatX??u.x)-u.x):P.dir*(u.order==="back"?-1:1);if(u.repairTarget){const target=G.U.find(o=>o.id===u.repairTarget&&o.p===u.p&&o.K.armor),vehicle=target?.m.find(m=>m.veh&&m.hp>0);if(!vehicle){u.repairTarget=null;if(u.order==="repair")u.order="hold";if(G.sel===u.id)panel()}else{const desired=clamp(vehicle.x-P.dir*5,4,LEN-4),delta=desired-u.x;if(Math.abs(delta)>3)u.x+=Math.sign(delta)*Math.min(Math.abs(delta),3.7*dt);else u.x=desired;return}}if(u.cover||u.order==="hold")return;
 let speed=(armor?(u.k==="tank"||u.k==="tank2"?3.6:u.k==="spg"?3:u.k==="apc"?4.6:4.4)*(u.vehicleProfile?.speed||1):3.7)*(G.weather?.move||1);
 if(armor&&u.m[0].limp)speed*=.35;
 if(!armor&&G.wire.some(w=>w.lane===u.lane&&Math.abs(w.x-u.x)<1.4))speed*=.4;
 if(!armor&&u.order==="adv"){const pin=squadPin(u);speed*=pin>55?.16:1-.6*pin/100}
 if(u.order==="adv"){// halt to fight when the enemy is close
  const stop=armor?42:u.charge?7:u.k==="mg"?36:u.k==="sniper"||u.k==="at"||u.k==="atgm"||u.k==="rpg"||u.k==="drone"?48:22;for(const e of G.U){if(e.p===u.p||e.lane!==u.lane)continue;const g=(e.x-u.x)*P.dir;if(g>-2&&g<stop&&e.x>-2&&e.x<LEN+2)return}}
 const nx=u.x+d*speed*dt;
 if(!armor&&!u.charge&&!retreating){for(const c of G.covers){if(c.lane!==u.lane||u.skip.has(c.id))continue;const at=c.x-P.dir*(c.type==="trench"?.1:1.7);
   if((at-u.x)*d>=-.05&&(at-nx)*d<=0&&G.U.filter(o=>o!==u&&o.p===u.p&&o.cover===c).length<2){dig(u,c);if(G.sel===u.id)panel();return}}}
 u.x=clamp(nx,-6,LEN+6);
 if(retreating&&((d<0&&u.x<=u.retreatX)||(d>0&&u.x>=u.retreatX)||Math.abs(u.x-u.retreatX)<.25)){u.x=u.retreatX;u.order="hold";const c=u.retreatCover;u.retreatCover=null;u.retreatX=null;if(c&&!armor)dig(u,c);if(G.sel===u.id)panel()}
 if(u.order==="adv"&&!(G.camp&&u.p===0)&&(P.dir>0?u.x>=LEN:u.x<=0)){const E=G.P[1-u.p];E.morale-=armor?25:4*u.m.length;u.m.forEach(m=>m.hp=0);toast(P.D.short+" BREAKS THROUGH")}}
function autoAssignEngineerRepairs(){if(!G||G.deploy)return;for(const u of G.U){if(u.K.armor||u.k!=="eng"||u.repairTarget||u.order==="retreat"||u.charge||u.dig||u.lay||u.m.some(m=>(m.pin||0)>55))continue;const immediateThreat=G.U.some(e=>e.p!==u.p&&e.lane===u.lane&&Math.abs(e.x-u.x)<22&&e.m.some(m=>m.hp>0));if(immediateThreat)continue;const targets=G.U.filter(v=>v.p===u.p&&v.K.armor&&v.lane===u.lane&&v.m.some(m=>m.veh&&m.hp>0&&m.hp<m.max*.999)&&Math.abs(v.x-u.x)<=65&&!G.U.some(other=>other!==u&&other.p===u.p&&other.repairTarget===v.id)&&!G.U.some(e=>e.p!==u.p&&e.lane===v.lane&&Math.abs(e.x-v.x)<19&&e.m.some(m=>m.hp>0)));targets.sort((a,b)=>{const score=v=>{const m=v.m.find(x=>x.veh&&x.hp>0);return (1-m.hp/m.max)*48+(v.k==="tank"?5:0)-Math.abs(v.x-u.x)*.65};return score(b)-score(a)});const target=targets[0];if(target){u.repairTarget=target.id;u.order="repair";u.cover=null;target.order="hold";target.retreatX=null;target.retreatCover=null;if(G.sel===u.id)panel()}}}
function autoGrenades(){if(!G)return;for(const u of G.U){if(u.K.armor||!u.m.some(m=>m.hp>0))continue;const enemies=G.U.filter(e=>e.p!==u.p&&e.lane===u.lane).flatMap(e=>e.m.filter(m=>m.hp>0&&!m.veh).map(m=>({m,u:e,d:Math.abs(m.x-u.x)}))).sort((a,b)=>a.d-b.d);const nearest=enemies[0];if(nearest&&nearest.d<=13&&(u.fragCd||0)<=0){const target=nearest.m,cluster=enemies.filter(e=>Math.abs(e.m.x-target.x)<6).length,friendlyTooClose=G.U.filter(f=>f.p===u.p&&f.lane===u.lane).some(f=>f.m.some(m=>m.hp>0&&Math.abs(m.x-target.x)<5.2));if(!friendlyTooClose&&cluster>=1){G.bombs.push({x:target.x,y:target.y,t:.85,r:3,d:58,p:u.p,grenade:true});u.fragCd=G.P[u.p].up.grenadeTraining?17.6:22;}}}}function step(dt){if(G.camp&&G.deploy){effects(dt);return}if(!G.tutorial?.active)G.t+=dt;voiceTick(dt);window.IRON_LINE_AUDIO?.setView(cam.x,spanW());window.IRON_LINE_AUDIO?.tick(dt,{intensity:Math.min(1,G.U.length/18),armour:G.U.some(u=>u.K.armor),vehicleX:G.U.find(u=>u.K.armor)?.x});
 if(G.smokeZones){G.smokeZones.forEach(z=>z.t-=dt);G.smokeZones=G.smokeZones.filter(z=>z.t>0)}
 G.P.forEach((P,i)=>{let inc=15*(P.up.supply?1.25:1);if(G.mode==="defend"&&i!==G.me)inc=0;if(G.mode==="skirmish"&&i!==G.me)inc*=.76;if(G.camp)inc=i?0:G.M.inc;const supplyCap=G.camp?2200:1500;P.sup=Math.min(supplyCap,P.sup+inc*dt);for(const k in P.cd)P.cd[k]-=dt});
 if(G.camp){if(!G.tutorial?.active){campBot(dt);campStep(dt);if(G.over)return}}else if(G.mode!=="pvp")bot(dt);autoAssignEngineerRepairs();
 for(const u of G.U){if(G.tutorial?.active&&u.p!==G.me)continue;u.smokeCd=Math.max(0,(u.smokeCd||0)-dt);u.fragCd=Math.max(0,(u.fragCd||0)-dt);moveSquad(u,dt);work(u,dt);const P=G.P[u.p];
  u.m.forEach((m,i)=>{if(m.hp<=0)return;m.sayT-=dt;if(m.res)return;const personalityNerve=m.personality==="veteran"?1.2:m.personality==="young"?.82:m.personality==="cynic"?.9:m.personality==="patriot"?1.08:1;const nerve=personalityNerve*(m.memoryNerve||1)*(1+(m.unitNerve||0))*(m.traits?.discipline||1)*(m.traits?.morale||1)*(1+(m.vetStars||0)*.06)*(m.nationNerve||1);m.pin=Math.max(0,(m.pin||0)-dt*(u.cover?22:15)*nerve*(P.up.combinedArmsDrill?1.1:1));m.still=m.moving?0:(m.still||0)+dt;const q=slot(u,m,i),dx=q.x-m.x,dy=q.y-m.y,dist=Math.hypot(dx,dy),sp=(m.veh?(m.limp?1.6:4.8):4.6*(m.moveFactor||1)*(m.limp?.65:1)*(1-.75*m.pin/100)*(m.pin>55?.18:1))*dt;
   m.moving=dist>.12;if(m.moving){const k=Math.min(1,sp/dist);m.x+=dx*k;m.y+=dy*k;m.walk+=dt*8.5;if(m.veh&&R()<dt*.12)window.IRON_LINE_AUDIO?.play("tracks",m.x,.14)}
   m.flash-=dt;m.hit-=dt;if(m.flash<=0)m.face=m.moving&&Math.abs(dx)>.3?Math.sign(dx):P.dir;
   if(m.x>-3&&m.x<LEN+3&&u.order!=="back"&&u.order!=="retreat")m.w.forEach((w,wi)=>shoot(u,m,wi,w,dt))})}autoGrenades();
 for(const s of G.shots){s.t+=dt;if(s.tg&&s.tg.hp>0){s.x1=s.tg.x;s.y1=s.tg.y}
  if((s.k==="missile"||s.k==="rocket")&&s.t>0&&R()<dt*30){const k=s.t/s.dur;smoke(s.x0+(s.x1-s.x0)*k,s.y0+(s.y1-s.y0)*k,arc(s,k),.7,.6,"#cfc8b4",.3)}
  if(s.t>=s.dur&&s.w){explode(s.x1,s.y1,s.w.sp,false);G.currentAttacker=s.attacker||null;splash(s.x1,s.y1,s.w.sp,s.w.s*s.dm,s.w.h*s.dm,s.by);G.currentAttacker=null}}
 G.shots=G.shots.filter(s=>s.t<s.dur);
 for(const b of G.bombs){b.t-=dt;if(b.t<=0){if(b.supportLead&&b.supportSound)window.IRON_LINE_AUDIO?.play(b.supportSound,b.x,.58);explode(b.x,b.y,b.r,true);splash(b.x,b.y,b.r,b.d,b.d*.8,b.p,true)}}
 G.bombs=G.bombs.filter(b=>b.t>0);
 casualties(dt);mines(dt);
 let changed=false;for(const u of G.U){const n=u.m.length;u.m=u.m.filter(m=>m.hp>0);if(n!==u.m.length&&u.id===G.sel)changed=true}
 G.U=G.U.filter(u=>u.m.length||G.cas.some(c=>c.r&&c.uid===u.id));G.U=G.U.filter(u=>u.m.length);if(changed){if(!G.U.some(u=>u.id===G.sel))G.sel=null;panel()}
 effects(dt);
 if(G.mode==="defend"){if(G.P[G.me].morale<=0)finish(1-G.me);else if(G.P[1-G.me].morale<=0){G.P[1-G.me].morale=100;G.waveT=Math.min(G.waveT,5);toast(uiText("ENEMY LINE BROKEN · NEXT WAVE INBOUND","敵軍防線崩潰 · 下一波攻勢即將到達"),1800)}}else{const lost=G.P.findIndex(P=>P.morale<=0);if(lost>=0)finish(1-lost)}}
function effects(dt){
 // Damaged vehicles vent smoke; critical vehicles occasionally show small flame bursts.
 for(const u of G.U)for(const m of u.m)if(m.veh&&m.hp>0){
  const integrity=m.hp/(m.max||1);
  if(integrity<.68){
   m.damageSmoke=(m.damageSmoke||0)-dt;
   if(m.damageSmoke<=0){m.damageSmoke=integrity<.34?.34:.82;smoke(m.x-.4,m.y,2.4,integrity<.34?1.25:.85,1.8,integrity<.34?"#29231d":"#514b40",integrity<.34?1.6:1.1)}
   if(integrity<.28){m.damageFire=(m.damageFire||0)-dt;if(m.damageFire<=0){m.damageFire=.48;smoke(m.x+(R()-.5)*2,m.y,.7,.55,.35,"#ff7924",1.1,1);window.IRON_LINE_AUDIO?.play("fire",m.x,.12)}}
  }
 }
 for(const f of G.fx){f.t-=dt;
  if(f.type==="puff"){f.x+=f.vx*dt;f.z+=f.vz*dt;f.vz*=f.fire?.95:.985;f.s*=1+dt*(f.fire?.8:.35)}
  else if(f.type==="dirt"){f.x+=f.vx*dt;f.z+=f.vz*dt;f.vz-=22*dt;if(f.z<0)f.t=0}
  else if(f.type==="body")f.fall=Math.min(1,f.fall+dt*3.5);
  else if(f.type==="wreck"||f.type==="heliwreck"){f.smk-=dt;if(f.smk<0){f.smk=.22;smoke(f.x+(R()-.5),f.y,3.5,1.6,2.6,"#1e1c18",2.2);if(R()<.6)smoke(f.x+(R()-.5)*2,f.y,2.2,.9,.4,"#ff8a22",1,1)}}}
 G.fx=G.fx.filter(f=>f.t>0);if(G.fx.length>900){let n=G.fx.length-900;G.fx=G.fx.filter(f=>f.type==='body'||f.type==='wreck'||n--<=0)}}
function bot(dt){const e=1-G.me,P=G.P[e];
 
 for(const u of G.U){if(u.p!==e||u.K.armor||u.aiCommander)continue;
  const pin=squadPin(u),contact=G.U.some(o=>o.p!==e&&o.lane===u.lane&&Math.abs(o.x-u.x)<34);
  if(!u.cover&&!u.dig&&(pin>34||contact&&u.k==="mg")){
   // Score usable cover by distance, protection and tactical direction.
   const candidates=G.covers.filter(c=>c.lane===u.lane&&!u.skip.has(c.id)&&!G.U.some(o=>o!==u&&o.p===e&&o.cover===c)&&Math.abs(c.x-u.x)<25);
   candidates.sort((a,b)=>{const score=c=>Math.abs(c.x-u.x)+(c.type==="trench"?-4:c.type==="ruin"?-2:c.type==="crater"?-1:0)+((c.x-u.x)*P.dir<-5?3:0);return score(a)-score(b)});
   const near=candidates[0];if(near)dig(u,near);else if(pin>54&&u.x>5&&u.x<LEN-5)startDig(u)
  }
  if(u.k==="eng"&&u.mines&&!u.lay&&!u.dig&&!u.repairTarget&&u.x>40&&u.x<LEN-40&&R()<dt*.08)startMines(u);
  else if(u.k==="eng"&&u.order==="hold"&&!u.lay&&!u.dig&&!u.cover&&!contact)advance(u)}
 for(const u of G.U){if(u.p!==e||!u.cover||u.aiCommander)continue;u.botT-=dt;if(u.botT<=0){const friends=G.U.filter(o=>o.p===e&&o.lane===u.lane).length;if(friends>1||R()<.55||(G.mode==="defend"&&!G.counter))advance(u);else u.botT=5}}
 const tendency=G.aiTendency||AI_LEVELS[G.aiLevel]||AI_LEVELS[1];
 const rawRoll=(lane=1)=>{
  if(P.key==="ru"&&G.t>48&&R()<.055)return "tos";
  if(P.key==="ua"&&G.t>35&&R()<.11)return R()<.48?"babayaga":"drone";
  const local=G.U.filter(u=>u.p===G.me&&u.lane===lane),armour=local.some(u=>u.K.armor);
  const infantry=local.reduce((n,u)=>n+(u.K.armor?0:u.m.length),0),r=R();
  const enemyArmour=G.U.filter(u=>u.p===e&&u.K.armor).length;
  const armourPool=["apc","ifv","tank2","tank"].filter(k=>hasUnit(P.D,k));
  if(G.t>88&&hasUnit(P.D,"spg")&&R()<.035+G.aiLevel*.012)return "spg";
  if(G.t>28&&enemyArmour<(G.aiLevel>=2?2:1)&&r<tendency.armour){if(P.key==="ru"&&R()<.18&&hasUnit(P.D,"tos"))return "tos";return armourPool.length?armourPool[Math.floor(R()*armourPool.length)]:"rifle"}
  // Counter the actual lane threat instead of reacting to armour elsewhere.
  if(armour&&r<.48)return r<.34?"atgm":"drone";
  if(infantry>=10&&r<.28)return "mg";
  if(G.t>65&&r<.12)return "sniper";
  return r<.42?"rifle":r<.57?"mg":r<.65?"eng":r<.76?"atgm":r<.84?"drone":r<.90?"sniper":r<.935&&G.t>55?"apc":r<.97&&G.t>60?"ifv":G.t>110?(hasUnit(P.D,"tank2")?"tank2":hasUnit(P.D,"tank")?"tank":hasUnit(P.D,"ifv")?"ifv":"apc"):"rifle"
 };
 const roll=(lane=1)=>resolveUnitKey(P.D,rawRoll(lane))||"rifle";
 if(G.mode==="defend"){G.waveT-=dt;if(G.waveT<=0){G.wave++;G.waveT=Math.max(16,G.aiWave-Math.min(24,G.wave-1)*1.15);toast("INCOMING · WAVE "+G.wave,2400);
   const first=R()*3|0,count=Math.min(16,2+G.wave+Math.floor(G.aiLevel/2));
   for(let i=0;i<count;i++){let k=i<3?"rifle":roll((first+i)%3);if(G.wave>=3&&i===0)k=G.wave%5===0?"tank":"ifv";if(G.wave>=8&&i===1)k="tank";spawn(e,k,(first+i)%3,true,P.dir>0?55-(i/3|0)*9:LEN-55+(i/3|0)*9)}
   if(G.wave%5===0){G.P[G.me].sup=Math.min(1500,G.P[G.me].sup+180);toast("MILESTONE · SUPPLY DROP +180",1800)}
  }return}
 G.ai-=dt;if(G.ai>0)return;G.ai=G.aiCadence+R()*.7;
 const mine=G.U.filter(u=>u.p===G.me);
 const artilleryTarget=mine.slice().sort((a,b)=>mine.filter(u=>u.lane===b.lane).length-mine.filter(u=>u.lane===a.lane).length)[0];
 if(G.t>32&&P.sup>=scaledSupplyCost(P,220)&&mine.length>=2&&!(P.cd.fire0>0)&&R()<tendency.artillery){const target=artilleryTarget||mine[0];if(target&&fireSupport(e,0,target.x,LANES[target.lane]))return}
 const pressure=[0,1,2].map(l=>{
  const squads=mine.filter(u=>u.lane===l);
  const bodies=squads.reduce((n,u)=>n+(u.K.armor?2:Math.max(1,u.m.length/4)),0);
  const suppression=squads.reduce((n,u)=>n+squadPin(u)/100*.65,0);
  const armour=squads.some(u=>u.K.armor)?1.15:0;
  return bodies+suppression+armour
 });
 // Prefer the least defended lane, but retain uncertainty so the AI is not robotic.
 let lane=pressure.indexOf(Math.min(...pressure));if(R()<.18)lane=R()*3|0;
 const laneCount=G.U.filter(u=>u.p===e&&u.lane===lane).length;
 const spawnX=(P.dir>0?12:LEN-12)+P.dir*Math.min(8,laneCount*2.6);
 const preferred=roll(lane),armourCount=G.U.filter(u=>u.p===e&&u.K.armor).length;let chosen=preferred;if(KINDS[preferred]?.armor&&armourCount>=(G.aiLevel>=2?2:1))chosen="rifle";if(!spawn(e,chosen,lane,false,spawnX))spawn(e,"rifle",lane,false,spawnX);
 if(P.pts){const k=["supply","optics","cover","armor","rations"].find(k=>!P.up[k]||k==="rations");P.pts--;P.up[k]=1;if(k==="rations")P.morale+=15}}
function finish(w){if(G.camp)return campFinish(w);if(G.over)return;G.over=true;const win=w===G.me,pvp=G.mode==="pvp",game=G;if(game.conquestBattle)window.IRON_LINE_CONQUEST?.onBattleEnd?.({win,sectorId:game.conquestSectorId,kia:game.stats?.[0]?.kia||0,wounded:game.stats?.[0]?.wounded||0,stats:game.stats?.[0],time:Math.round(game.t)});if(!game.conquestBattle)save.coins+=win?100:35;saveCustomBattleRecords(game,w);persist();
 setTimeout(()=>{if(G!==game)return;$("hud").style.display="none";$("end").style.display="block";$("eTitle").textContent=pvp?G.P[w].D.name+" wins":win?"VICTORY":"DEFEAT";
  const result=pvp?G.P[w].D.name+" "+uiText("WINS","獲勝"):win?uiText("VICTORY","勝利"):uiText("DEFEAT","戰敗");
  const modeName=G.conquestBattle?uiText("CONQUEST · SECTOR BATTLE","征服模式 · 區域戰鬥"):G.mode==="defend"?uiText("ENDLESS DEFENCE","無盡防守"):G.mode==="duo"?uiText("2 VS 2 · AI TEAMMATE","2對2 · AI隊友"):uiText("FREE BATTLE","自由戰鬥");
  $("eText").innerHTML='<div class="aarLead"><small>'+modeName+' · '+result+'</small><p>'+uiText("After-action report · Both forces accounted for","戰後報告 · 雙方兵力統計")+'</p>'+(G.mode==="defend"?'<b>'+uiText("Highest wave reached: ","最高抵達波次：")+G.wave+'</b>':'')+'</div>'+combatReportHTML(game);$("eText").insertAdjacentHTML("beforeend",'<p class="saveStamp">✓ AUTO-SAVED · LOCAL RECORD UPDATED</p>');
 },1500)}
/* ---------- suppression ---------- */
function addPin(u,m,v){if(m.veh||m.hp<=0)return;if(u&&u.cover)v*=u.cover.type==="trench"?.55:.75;if(G.smokeZones?.some(z=>z.t>0&&Math.hypot(m.x-z.x,(m.y-z.y)*1.2)<z.r))v*=.48;m.pin=Math.min(100,(m.pin||0)+v)}
// everyone near the point of impact keeps their head down, hit or not
function pinArea(x,y,rad,v,by){for(const u of G.U){if(u.p===by)continue;for(const m of u.m){const d=Math.hypot(m.x-x,(m.y-y)*1.3);if(d<rad)addPin(u,m,v*(1-d/rad*.5))}}
 for(const u of G.U){if(u.p===by)continue;for(const m of u.m)if(m.res&&Math.hypot(m.x-x,m.y-y)<rad)m.pin=Math.min(100,(m.pin||0)+v*.3)}}
const squadPin=u=>u.m.reduce((a,m)=>a+(m.pin||0),0)/(u.m.length||1);
/* ---------- voices ---------- */
const LINES={
 hit:{en:["I'm hit!","I've been hit!","My leg! I can't feel my leg!","That hurts…","I'm bleeding!"],zh:["我中槍了！","我中彈了！","我的腿！我的腿！","好痛……！","我流了很多血……"]},
 cry:{en:["Mum…","Mum, I want to go home…","Mother, help me…","Medic!","Help!","Don't leave me!","Is anyone there?","I'm so cold…"],zh:["媽媽……","媽……我想回家","媽媽……救我","醫護兵！！","救命！","不要丟下我！","有人嗎……","好冷……好冷……"]},
 weak:{en:["…Mum…","…cold…","…don't go…"],zh:["……媽……","……好冷……","……不要走……"]},
 res:{en:["Hang on! I'm coming!","Don't move. I'll get you out!","Look at me! Stay awake!","Cover me! We've got a casualty!"],zh:["撐住！我來了！","不要動，我帶你走！","看著我！不要睡！","掩護我！有人受傷！"]},
 ok:{en:["Bleeding stopped.","You're going to be okay. Hang on.","Get him evacuated!"],zh:["止血了。","你會沒事的，撐住。","把他送去後送點！"]}
};
const pickLine=k=>{const lang=window.IRON_LINE_I18N?.getLanguage?.()||localStorage.getItem("ironLineLang")||"en",list=LINES[k][lang==="zh"?"zh":"en"];return list[R()*list.length|0]};
function say(o,text,t=2.4){o.say=text;o.sayT=t}
const hearing=x=>clamp(1-Math.abs(x-cam.x)/(spanW()*.9),0,1);
let lastCry=-9,lastTalk=-9;
function cry(x,weak,fresh){if(mute||!ac||!G)return;const v=hearing(x);if(v<=.03||G.t-lastCry<(fresh?.25:1.1))return;lastCry=G.t;
 const t=ac.currentTime,d=fresh?.45+R()*.4:.7+R()*.7,o=ac.createOscillator(),lfo=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain(),f0=(fresh?330:200)+R()*130;
 o.type="sawtooth";o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*(fresh?1.35:1.08),t+d*.25);o.frequency.exponentialRampToValueAtTime(f0*.6,t+d);
 lfo.frequency.value=6+R()*4;lg.gain.value=f0*.045;lfo.connect(lg);lg.connect(o.frequency);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*(weak?.05:fresh?.17:.11),t+.07);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 g.gain.value*=window.IRON_LINE_AUDIO?.getVolumes?.().sfx??1;
 for(const[fr,q,a]of[[750+R()*150,6,1],[1250+R()*200,8,.6],[2700,10,.2]]){const b=ac.createBiquadFilter(),bg2=ac.createGain();b.type="bandpass";b.frequency.value=fr;b.Q.value=q;bg2.gain.value=a*2.2;o.connect(b);b.connect(bg2);bg2.connect(g)}
 g.connect(ac.destination);o.start(t);lfo.start(t);o.stop(t+d);lfo.stop(t+d)}
function talk(){/* Troop speech is disabled; battlefield effects remain active. */}
/* ---------- casualties ---------- */
const BLEED=[100,62,36];
function fallBody(f,x,y,dir,t=150){G.fx.push({type:"body",fac:f,x,y,dir,t,fall:0});const b=G.fx.filter(q=>q.type==="body");if(b.length>90)b[0].t=0;blood(x,y,1)}
function blood(x,y,s){if(!bgx)return;const r={x,y,s};G.blood.push(r);if(G.blood.length>260)G.blood.shift();stain(bgx,r,S)}
function down(u,m){const P=G.P[u.p],wounds=(m.wounds||0)+1;m.lastOutcome="WIA / DOWN";m.res=null;if(!m.woundedLogged){m.woundedLogged=true;if(G.stats?.[u.p])G.stats[u.p].wounded++}
 const c={m:Object.assign(m,{hp:0,wounds,pin:0,moving:false}),p:u.p,uid:u.id,k:u.k,lane:u.lane,fac:P.key,dir:P.dir,x:m.x,y:m.y,bleed:BLEED[wounds-1],r:null,stage:null,t:0,age:0,cryT:2+R()*2,state:"down",seed:R()*9,killer:m.killer||null};
 G.cas.push(c);blood(c.x,c.y,.9);const l=pickLine("hit");say(c,l,1.8);window.IRON_LINE_AUDIO?.play("wound",c.x,.42);cry(c.x,false,true)}
function release(c){if(c.r){c.r.res=null;c.r=null}c.stage=null}
function soldierLastWords(m,p){if(!m)return "";const record=m.rid?((G.recs||[]).find(r=>r.id===m.rid)||(G.camp?campSave().roster.find(r=>r.id===m.rid):null)):null,quote=record?assignLastWords(record):LAST_WORDS[Math.floor(R()*LAST_WORDS.length)],line=window.IRON_LINE_I18N?.getLanguage?.()==="zh"?(quote.zh||quote.en):quote.en;toast((m.label||m.name||"Soldier")+" — "+line,3600);return line}
function dies(c,quiet){release(c);c.gone=true;if(c.m){c.m.lastOutcome="KIA";soldierLastWords(c.m,c.p)}G.P[c.p].morale-=.55;if(!c.kiaLogged){c.kiaLogged=true;if(G.stats?.[c.p])G.stats[c.p].kia++;if(c.killer?.combatStats)c.killer.combatStats.kills++}fallBody(c.fac,c.x,c.y,c.dir);if(!quiet)cry(c.x,true)}
let findRescuer=c=>{const casualtyLane=c.lane??LANES.reduce((best,y,i)=>Math.abs(y-c.y)<Math.abs(LANES[best]-c.y)?i:best,0);let best=null,bd=46;for(const u of G.U){if(u.p!==c.p||u.K.armor||u.lane!==casualtyLane)continue;for(const m of u.m){if(m.hp<=0||m.res||(m.pin||0)>78||m.s==="remote")continue;const d=Math.hypot(m.x-c.x,m.y-c.y)+(u.id===c.uid?0:4)+(u.k==="eng"?2:0);if(d<bd){bd=d;best=m}}}return best};
function safeSpot(c){const casualtyLane=c.lane??LANES.reduce((best,y,i)=>Math.abs(y-c.y)<Math.abs(LANES[best]-c.y)?i:best,0);let best=null,bd=22;for(const cv2 of G.covers){if(cv2.lane!==casualtyLane)continue;const back=(c.x-cv2.x)*c.dir;if(back<-2)continue;const d=Math.abs(cv2.x-c.x);if(d<bd){bd=d;best=cv2}}
 return best?{x:best.x-c.dir*(best.type==="trench"?.1:1.7),y:c.y,cover:best}:{x:c.x-c.dir*14,y:c.y,cover:null}}
function stepTo(o,x,y,sp,dt){const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy);if(d<.01)return true;const k=Math.min(1,sp*dt/d);o.x+=dx*k;o.y+=dy*k;return d<.5}
function revive(c){const P=G.P[c.p],m=c.m;let u=G.U.find(u=>u.id===c.uid);
 if(!u){let bd=30;for(const o of G.U){if(o.p!==c.p||o.K.armor||o.lane!==c.lane)continue;const d=Math.abs(o.x-c.x);if(d<bd){bd=d;u=o}}}
 if(!u){const lane=c.lane??LANES.reduce((b,y,i)=>Math.abs(y-c.y)<Math.abs(LANES[b]-c.y)?i:b,0),k=c.k==="eng"?"eng":c.k;u={id:++G.uid,p:c.p,k,K:KINDS[k],lane,x:c.x,m:[],order:"hold",cover:null,skip:new Set(),charge:false,botT:0,mines:0};G.U.push(u)}
 Object.assign(m,{hp:22,x:c.x,y:c.y,limp:true,pin:30,res:null,hit:0,flash:0,lastOutcome:"RETURNED TO DUTY"});u.m.push(m);P.morale=Math.min(100,P.morale+.5);if(u.id===G.sel)panel()}
let scanT=0;
function casualties(dt){scanT-=dt;const scan=scanT<=0;if(scan)scanT=.5;
 for(const c of G.cas){if(c.gone)continue;c.age+=dt;c.sayT-=dt;
  const r=c.r;if(r&&(r.hp<=0||r.res!==c)){r.res=null;c.r=null;c.stage=null}
  c.bleed-=dt*(c.stage==="treat"?0:c.stage==="drag"?.35:1);if(c.bleed<=0){dies(c);continue}
  c.cryT-=dt;if(c.cryT<=0){c.cryT=4+R()*6;const weak=c.bleed<18,l=pickLine(weak?"weak":"cry");say(c,l);cry(c.x,weak);if(!weak)talk(l,c.x)}
  if(!c.r){
   if(c.age<14&&c.bleed>20){const ox=c.x;c.x-=c.dir*.22*dt;c.moving=true;if((ox*2|0)!==(c.x*2|0))blood(c.x,c.y,.3)}else c.moving=false;
   if(scan){const m=findRescuer(c);if(m){c.r=m;m.res=c;c.stage="go";if(R()<.6)say(m,pickLine("res"),2)}}continue}
  const m=c.r,sp=(m.limp?.65:1)*(1-.75*(m.pin||0)/100);m.pin=Math.max(0,(m.pin||0)-dt*14);
  m.moving=false;c.moving=false;
  if(c.stage==="go"){m.face=c.x>m.x?1:-1;m.moving=sp>.1;if(stepTo(m,c.x-c.dir*1.4,c.y,5.2*sp,dt)){c.stage="drag";c.to=safeSpot(c)}}
  else if(c.stage==="drag"){const ox=c.x;c.moving=true;m.moving=sp>.1;m.face=c.dir;const done=stepTo(c,c.to.x,c.to.y,1.9*sp,dt);m.x=c.x-c.dir*1.7;m.y=c.y+.1;
   if((ox|0)!==(c.x|0))blood(c.x,c.y,.35);if(done){c.stage="treat";c.t=c.k==="eng"?5:6.5}}
  else{c.t-=dt;m.face=c.x>m.x?1:-1;if(c.t<=0){say(m,pickLine("ok"),1.8);if(R()<(c.m.wounds>1?.3:.55)+(G.medic&&c.p===0?.3:0)){revive(c);if(G.stats?.[c.p])G.stats[c.p].returned++}else{c.m.lastOutcome="WIA / EVACUATED";if(G.camp&&c.m.rid)G.evac.push(c.m.rid);const P=G.P[c.p];P.morale=Math.min(100,P.morale+.6);P.sup+=12;G.saved[c.p]++;if(G.stats?.[c.p])G.stats[c.p].evacuated++}release(c);c.gone=true}}
  if(m.moving)m.walk+=dt*7}
 G.cas=G.cas.filter(c=>!c.gone)}
/* ---------- digging and mines ---------- */
function startDig(u){if(u.K.armor||u.cover||u.dig)return false;u.repairTarget=null;const x=u.m.reduce((a,m)=>a+m.x,0)/u.m.length;
 if(x<2||x>LEN-2){toast("MOVE ONTO THE FIELD FIRST",900);return false}
 if(G.covers.some(c=>c.lane===u.lane&&Math.abs(c.x-x)<4)){toast("TOO CLOSE TO OTHER COVER",900);return false}
 u.order="hold";u.x=x;u.lay=null;u.dig={t:0,need:u.k==="eng"?(G.P[u.p].key==="tw"?4.5:7):22};if(G.camp&&G.M.id===0&&u.p===0)fieldGuideEvent("cover");return true}
function cancelWork(u){u.dig=null;u.lay=null}
function startMines(u){if(u.k!=="eng"||!u.mines||u.lay||u.dig)return false;u.repairTarget=null;if(u.cover){u.skip.add(u.cover.id);u.cover=null}u.order="hold";u.x=u.m.reduce((a,m)=>a+m.x,0)/u.m.length;u.lay={t:0,need:5};return true}
function work(u,dt){if(u.repairTarget){const target=G.U.find(o=>o.id===u.repairTarget&&o.p===u.p&&o.K.armor),vehicle=target?.m.find(m=>m.veh&&m.hp>0);if(!vehicle){u.repairTarget=null;if(u.order==="repair")u.order="hold";if(G.sel===u.id)panel();return}const workers=u.m.filter(m=>m.hp>0&&!m.res&&(m.pin||0)<42&&!m.limp&&!m.moving).length,threat=G.U.some(o=>o.p!==u.p&&(o.lane===target.lane&&Math.abs(o.x-vehicle.x)<18||o.lane===u.lane&&Math.abs(o.x-u.x)<16)&&o.m.some(m=>m.hp>0));if(Math.abs(u.x-vehicle.x)<=9&&!threat&&workers){const repairRate=vehicle.max/30;vehicle.hp=Math.min(vehicle.max,vehicle.hp+repairRate*dt);u.repairHudT=(u.repairHudT||0)-dt;if(u.repairHudT<=0){u.repairHudT=.65;if(G.sel===u.id)panel()}if(vehicle.hp>=vehicle.max-0.01){vehicle.hp=vehicle.max;u.repairTarget=null;u.order="hold";toast(uiText("VEHICLE REPAIRS COMPLETE","裝甲載具維修完成"),1400);if(G.sel===u.id)panel()}}return}const job=u.dig||u.lay;if(!job)return;const busy=u.m.filter(m=>!m.res&&(m.pin||0)<60&&!m.moving).length/(u.m.length||1);job.t+=dt*busy*(1+(u.m[0]?.unitWork||0))*(u.k==="eng"&&G.P[u.p].key==="tw"?1.45:1);
 if(busy>0&&R()<dt*5){const m=u.m[R()*u.m.length|0];G.fx.push({type:"dirt",x:m.x+(R()-.5)*2,y:m.y,z:.3,vx:(R()-.5)*3,vz:5+R()*3,t:.5,s:.22})}
 if(job.t<job.need)return;if(u.lay&&G.mines.filter(n=>n.p===u.p).length>=20){u.lay=null;if(u.p===G.me)toast("NO MORE MINES IN RESERVE",900);return}const d=G.P[u.p].dir;
 if(u.dig){const c={type:"trench",x:u.x,lane:u.lane,id:G.nextCover++,dug:true};G.covers.push(c);u.dig=null;if(bgx)trench(bgx,c.x,rnd(c.id*31+5),DEPTH,S,LANES[c.lane]-6,LANES[c.lane]+6);dig(u,c);u.botT=25+R()*15;if(u.p===G.me)toast("TRENCH READY",900)}
 else{u.lay=null;u.mines--;const x=clamp(u.x+d*7,3,LEN-3);for(let i=0;i<5;i++)G.mines.push({x:x+(R()-.5)*3,y:LANES[u.lane]-4.6+i*2.3,p:u.p,arm:1.5,det:0});if(u.p===G.me)toast("MINEFIELD LAID",900)}
 if(G.sel===u.id)panel()}
function mines(dt){for(const n of G.mines){n.arm-=dt;let swept=false;
  for(const u of G.U){if(u.p===n.p)continue;
   for(const m of u.m){const dx=Math.abs(m.x-n.x),dy=Math.abs(m.y-n.y);
    if(u.k==="eng"){if(dx<6&&dy<3){swept=true;n.det+=dt/u.m.length*2}continue} // sappers probe carefully
    if(n.arm<=0&&!n.gone&&dx<(m.veh?5:1.3)&&dy<(m.veh?3.5:1.5)){n.gone=true;explode(n.x,n.y,2.6,false);if(m.veh){hurt(u,m,280,n.p,"blast");m.limp=true}splash(n.x,n.y,3.4,75,40,n.p,false)}}}
  if(swept&&n.det>2){n.gone=true;if(n.p!==G.me)toast("MINE DETECTED",500)}}
 G.mines=G.mines.filter(n=>!n.gone)}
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
 const loaded=window.IRON_LINE_DATA?.upgrades?.[kind];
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
 div("nm",base+(cover?" · "+cover:u.repairTarget?" · "+uiText("Repairing vehicle","維修裝甲載具"):u.dig?" · "+uiText("Digging","挖掘陣地中"):u.lay?" · "+uiText("Laying mines","佈設地雷中"):""));
 const vehicleCondition=repairVehicle?repairVehicle.hp/Math.max(1,repairVehicle.max):0,conditionText=vehicleCondition>.75?uiText("LIGHT DAMAGE","輕微受損"):vehicleCondition>.45?uiText("DAMAGED","已受損"):vehicleCondition>.2?uiText("HEAVY DAMAGE","嚴重受損"):uiText("CRITICAL DAMAGE","瀕臨摧毀");
 const wp=div("wp",repairVehicle?uiText("REPAIR TARGET · ","維修目標 · ")+(repairVehicle.veh||"vehicle").toUpperCase()+" · "+conditionText:u.K.armor?uiText("Main gun + coaxial machine gun","主炮＋同軸機槍"):u.m.map(m=>m.label).join(" · "));
 if(repairVehicle){const track=document.createElement("div"),fill=document.createElement("div");track.style.cssText="height:5px;background:#393b36;border-radius:4px;overflow:hidden;margin-top:6px";fill.style.cssText="height:100%;width:"+Math.round(vehicleCondition*100)+"%;background:"+(vehicleCondition<.25?"#c34d3f":vehicleCondition<.5?"#d49b43":"#8caa78")+";transition:width .2s";track.appendChild(fill);wp.appendChild(track)}
 const a=div("acts",""),btn=(t,f,on,off)=>{const b=document.createElement("button");b.textContent=t;if(on)b.className="on";if(off)b.disabled=true;b.onclick=f;a.appendChild(b)};
 btn(uiText("▶ Go","▶ 前進"),()=>advance(u),!u.cover&&u.order==="adv"&&!u.charge);
 btn(uiText("■ Hold","■ 堅守"),()=>{u.repairTarget=null;window.IRON_LINE_SQUAD_AI?.setMode(u,"hold");u.order="hold";u.retreatX=null;u.retreatCover=null;panel();if(G.camp&&u.p===0)fieldGuideEvent("hold")},u.order==="hold"&&!u.dig&&!u.lay);
 if(!u.K.armor){if(u.k==="eng")btn(u.repairTarget?uiText("✕ CANCEL REPAIR","✕ 取消維修"):uiText("🔧 REPAIR VEHICLE","🔧 維修裝甲載具"),()=>{if(u.repairTarget){u.repairTarget=null;u.order="hold";toast(uiText("REPAIR ORDER CANCELLED","已取消維修命令"),900)}else{const candidates=G.U.filter(o=>o.p===u.p&&o.K.armor&&o.lane===u.lane&&o.m.some(m=>m.veh&&m.hp>0&&m.hp<m.max-1)&&!G.U.some(e=>e!==u&&e.p===u.p&&e.repairTarget===o.id)).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x)),target=candidates[0];if(!target||Math.abs(target.x-u.x)>70){toast(uiText("NO DAMAGED FRIENDLY VEHICLE NEARBY IN THIS LANE","同一戰線附近沒有可維修的受損友軍裝甲載具"),1500)}else{u.repairTarget=target.id;u.order="repair";u.cover=null;target.order="hold";target.retreatX=null;toast(uiText("ENGINEERS MOVING TO REPAIR "+unitDisplayName(P.D,target.k).toUpperCase(),"工兵正前往維修"+unitDisplayName(P.D,target.k)),1500)}}panel()},!!u.repairTarget);
  btn(uiText("⛏ Dig","⛏ 挖掘"),()=>{startDig(u);if(G.camp&&G.deploy)instantWork(u);panel()},!!u.dig,!!u.cover);
  if(u.k==="eng")btn(uiText("✸ Mines ","✸ 地雷 ")+u.mines,()=>{startMines(u);if(G.camp&&G.deploy)instantWork(u);panel()},!!u.lay,!u.mines);
  btn(uiText("» Charge","» 衝鋒"),()=>{u.charge=!u.charge;if(u.charge)advance(u);else panel()},u.charge);
  if(u.k==="rpg"){const ammo=document.createElement("small"),thermo=P.key==="ru"||P.key==="cn";ammo.textContent=thermo?uiText("FIXED AMMO · THERMOBARIC · ANTI-INFANTRY","固定彈藥 · 溫壓彈 · 反步兵"):uiText("FIXED AMMO · ANTI-ARMOUR","固定彈藥 · 反裝甲");a.appendChild(ammo)}
  const nearbyEnemy=G.U.some(o=>o.p!==u.p&&o.lane===u.lane&&o.m.some(m=>m.hp>0&&Math.abs(m.x-u.x)<=17));
  btn(uiText("✹ FRAG GRENADE","✹ 破片手榴彈"),()=>throwFrag(u),false,!nearbyEnemy||(u.fragCd||0)>0);
  btn(uiText("▧ SMOKE GRENADE","▧ 煙霧彈"),()=>throwSmoke(u),false,(u.smokeCd||0)>0);
 }
 btn(uiText("↙ RETREAT","↙ 撤退"),()=>{cancelWork(u);u.repairTarget=null;const dir=P.dir;const lines=G.covers.filter(c=>c.lane===u.lane&&c.x*dir<u.x*dir-1).sort((a,b)=>(a.x-b.x)*dir);const line=lines[0]||null;u.cover=null;u.skip.clear();u.charge=false;u.retreatCover=line;u.retreatX=line?line.x-dir*(line.type==="trench"?.1:1.7):(dir>0?8:LEN-8);u.order="retreat";panel();if(G.camp&&G.M.id===0&&u.p===0)fieldGuideEvent("retreat")},u.order==="retreat");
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
/* ---------- render ---------- */
function arc(s,k){return s.z0*(1-k)+1.2*k+(s.k==="fpv"?Math.sin(k*3.14)*9:s.k==="gl"?Math.sin(k*3.14)*4:s.k==="missile"?Math.sin(k*3.14)*5:0)}
const spx=k=>Math.min(2.5,Math.max(.25,Math.ceil(k*DPR*4)/4));
function drawSoldier(fac,weapon,pose,flash,x,y,dir,alpha,kit=0,role=""){const k=U/21,px=spx(k),img=soldierSprite(fac,weapon,pose,flash,px,kit,role);
 cx.save();cx.translate(x,y);cx.scale(dir,1);if(alpha<1)cx.globalAlpha=alpha;cx.drawImage(img,-60*k,-112*k,150*k,124*k);cx.restore()}
function drawProne(fac,mode,weapon,flash,x,y,dir,alpha=1){const k=U/21,img=proneSprite(fac,mode,weapon,flash,spx(k));cx.save();cx.translate(x,y);cx.scale(dir,1);cx.globalAlpha=alpha;cx.drawImage(img,-70*k,-58*k,150*k,70*k);cx.restore()}
function drawVehicle(type,x,y,dir,frame,flash,wreck,damage=0,kitTier=0){const m=PPM*S,ppm=Math.max(6,Math.min(110,Math.ceil(m*DPR/4)*4)),img=vehicleSprite(VEH,type,frame,flash,ppm,wreck,damage,kitTier);
 cx.save();cx.translate(x,y);cx.scale(dir,1);cx.drawImage(img,-7*m,-4.8*m,16*m,5*m);cx.restore()}
function drawHelicopter(x,y,dir=1,frame=0,crashed=false){
 const scale=Math.max(.35,U/8),img=helicopterSprite(frame,crashed,Math.max(1,Math.ceil(scale*2))/2);
 cx.save();cx.translate(x,y);cx.scale(dir*scale,scale);cx.drawImage(img,-90,-53,180,100);cx.restore();
}
function bubble(x,y,text,col){cx.font="700 "+clamp(U*1.5,11,15)+"px sans-serif";const w=cx.measureText(text).width+10;cx.fillStyle="#f4efdcee";cx.fillRect(x-w/2,y-18,w,17);cx.beginPath();cx.moveTo(x-3,y-1);cx.lineTo(x,y+4);cx.lineTo(x+3,y-1);cx.fill();cx.fillStyle=col||"#3a0d08";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(text,x,y-9)}
function shadow(x,y,w){cx.fillStyle="#0c080455";cx.beginPath();cx.ellipse(x,y,w,w*.22,0,0,TAU);cx.fill()}
function drawRoleBadge(u,x,y){
 const roles={
  rifle:{label:"RIFLE",color:"#91a978",mark:"chevron"},
  assault:{label:"ASSAULT",color:"#d17c52",mark:"chevron"},
  recon:{label:"RECON",color:"#7ba9c8",mark:"scope"},
  sf:{label:"SPEC OPS",color:"#c2a36a",mark:"diamond"},
  mg:{label:"MG",color:"#d0ad59",mark:"bars"},
  eng:{label:"ENG",color:"#c69a68",mark:"cross"},
  at:{label:"AT",color:"#d7785d",mark:"diamond"},
  drone:{label:"UAV",color:"#70b8c8",mark:"rotor"},
  sniper:{label:"REC",color:"#aaa0d0",mark:"scope"},
  ifv:{label:"IFV",color:"#83a8b8",mark:"tracks"},
  tank:{label:"MBT",color:"#b4a65f",mark:"tracks"}
 };
 const role=roles[u.k]||{label:String(u.k||"UNIT").toUpperCase(),color:"#aeb4a0",mark:"dot"};
 const count=u.K&&u.K.armor?"":String(u.m.length);
 const text=role.label+(count?" "+count:"");
 cx.save();
 cx.font="800 "+clamp(U*1.02,8,10)+"px sans-serif";
 const height=14,markW=13,textW=cx.measureText(text).width,width=textW+markW+10;
 const bx=x-width/2,by=y-15;
 cx.fillStyle="#10130fee";cx.fillRect(bx,by,width,height);
 cx.fillStyle=role.color;cx.fillRect(bx,by,3,height);
 // Compact role insignia: distinct shapes remain legible at phone scale.
 const mx=bx+8,my=by+height/2;
 cx.strokeStyle=role.color;cx.fillStyle=role.color;cx.lineWidth=1.25;
 if(role.mark==="chevron"){
  cx.beginPath();cx.moveTo(mx-3,my-3);cx.lineTo(mx,my);cx.lineTo(mx+3,my-3);cx.stroke();
  cx.beginPath();cx.moveTo(mx-3,my+1);cx.lineTo(mx,my+4);cx.lineTo(mx+3,my+1);cx.stroke();
 }else if(role.mark==="bars"){
  for(let i=0;i<3;i++)cx.fillRect(mx-4+i*3,my-4,1.7,8);
 }else if(role.mark==="cross"){
  cx.fillRect(mx-1,my-4,2,8);cx.fillRect(mx-4,my-1,8,2);
 }else if(role.mark==="diamond"){
  cx.beginPath();cx.moveTo(mx,my-5);cx.lineTo(mx+4,my);cx.lineTo(mx,my+5);cx.lineTo(mx-4,my);cx.closePath();cx.stroke();
 }else if(role.mark==="rotor"){
  cx.beginPath();cx.arc(mx,my,1.5,0,TAU);cx.fill();
  for(const a of[0,Math.PI/2,Math.PI,Math.PI*1.5]){
   cx.beginPath();cx.moveTo(mx+Math.cos(a)*2,my+Math.sin(a)*2);cx.lineTo(mx+Math.cos(a)*5,my+Math.sin(a)*5);cx.stroke();
  }
 }else if(role.mark==="scope"){
  cx.beginPath();cx.arc(mx,my,4,0,TAU);cx.stroke();
  cx.beginPath();cx.moveTo(mx-5,my);cx.lineTo(mx+5,my);cx.moveTo(mx,my-5);cx.lineTo(mx,my+5);cx.stroke();
 }else if(role.mark==="tracks"){
  cx.strokeRect(mx-4,my-4,8,8);cx.fillRect(mx-2,my-3,4,6);
 }else{
  cx.beginPath();cx.arc(mx,my,3,0,TAU);cx.fill();
 }
 cx.fillStyle="#f1eee2";cx.textAlign="left";cx.textBaseline="middle";
 cx.fillText(text,bx+markW+5,my);
 if(u.id===G.sel){
  cx.strokeStyle="#ffe36b";cx.lineWidth=1.25;cx.strokeRect(bx+.5,by+.5,width-1,height-1);
  cx.fillStyle="#ffe36b";cx.fillRect(bx+width-3,by+2,2,2);
 }
 cx.restore();
}
function prop(c){const x=sx(c.x),ly=LANES[c.lane];if(x<-60||x>W+60)return[];const out=[];
 if(c.type==="bags")for(let row=0;row<9;row++){const y=ly-4.4+row*1.15;out.push({y:y+.8,f:()=>{const X=x+Math.sin(row*.7)*S*.45,Y=sy(y+.8);shadow(X,Y,S*1.1);cx.lineWidth=1;cx.strokeStyle="#2c2414";for(const [dx,dz,col] of[[-.1,.4,"#8a7a52"],[.25,.4,"#9b8a5f"],[.05,1.05,"#a8976a"]]){cx.fillStyle=col;cx.beginPath();cx.ellipse(X+dx*S,Y-dz*S,S*.8,S*.46,dx*.4,0,TAU);cx.fill();cx.stroke();cx.strokeStyle="#d6c69a88";cx.lineWidth=.7;cx.beginPath();cx.moveTo(X+dx*S-S*.45,Y-dz*S);cx.lineTo(X+dx*S+S*.42,Y-dz*S-S*.08);cx.stroke()}}})}
 else if(c.type==="wall"){const r=rnd(c.id*91+7);for(let row=0;row<6;row++){const y=ly-4+row*1.65,h=.9+r()*2.2,col=r()<.5?"#8f8571":"#7a7260";out.push({y:y+.8,f:()=>{const Y=sy(y+.8);shadow(x,Y,S*1.2);cx.lineWidth=1.2;cx.strokeStyle="#2a2620";cx.fillStyle=col;cx.beginPath();cx.moveTo(x-S*.6,Y);cx.lineTo(x-S*.6,Y-h*S);cx.lineTo(x-S*.1,Y-h*S*.8);cx.lineTo(x+S*.6,Y-h*S*1.08);cx.lineTo(x+S*.7,Y);cx.closePath();cx.fill();cx.stroke();cx.beginPath();for(let k=.45;k<h;k+=.45){cx.moveTo(x-S*.6,Y-k*S);cx.lineTo(x+S*.65,Y-k*S)}cx.globalAlpha=.4;cx.stroke();cx.globalAlpha=1}})}}
 else if(c.type==="bunker"){out.push({y:ly+.8,f:()=>{const Y=sy(ly+.8);shadow(x,Y,S*2.2);cx.fillStyle="#5d5c51";cx.strokeStyle="#262820";cx.lineWidth=1.6;poly(cx,[x-S*1.8,Y,x-S*1.5,Y-S*1.7,x-S*.9,Y-S*2.3,x+S*.9,Y-S*2.3,x+S*1.5,Y-S*1.7,x+S*1.8,Y],"#66665a");cx.fillStyle="#171b1b";cx.fillRect(x-S*.58,Y-S*1.2,S*1.16,S*.55);cx.strokeStyle="#aaa994";cx.strokeRect(x-S*.58,Y-S*1.2,S*1.16,S*.55);cx.fillStyle="#393b35";cx.fillRect(x-S*1.4,Y-S*.35,S*2.8,S*.35)}})}
 else if(c.type==="building"){out.push({y:ly+1,f:()=>{const Y=sy(ly+1);shadow(x,Y,S*2);cx.fillStyle="#827c6d";cx.strokeStyle="#302d26";cx.lineWidth=1.4;cx.fillRect(x-S*1.4,Y-S*3,S*2.8,S*3);cx.strokeRect(x-S*1.4,Y-S*3,S*2.8,S*3);cx.fillStyle="#282923";for(let q=-1;q<=1;q++)cx.fillRect(x+q*S*.72-S*.23,Y-S*2.25,S*.46,S*.72);cx.fillRect(x-S*.3,Y-S*.9,S*.6,S*.9);cx.fillStyle="#b2a78d";cx.fillRect(x-S*1.5,Y-S*3.1,S*3,S*.18)}})}
 else if(c.type==="crater"){out.push({y:ly+.7,f:()=>{const Y=sy(ly+.7);cx.save();cx.translate(x,Y);cx.scale(1,.42);const gr=cx.createRadialGradient(0,0,S*.15,0,0,S*2.8);gr.addColorStop(0,"#100e0bdc");gr.addColorStop(.58,"#292319d9");gr.addColorStop(1,"#76644700");cx.fillStyle=gr;cx.beginPath();cx.arc(0,0,S*2.8,0,TAU);cx.fill();cx.strokeStyle="#a18a5b88";cx.lineWidth=1.4;cx.beginPath();cx.arc(0,0,S*1.9,0,TAU);cx.stroke();cx.restore()}})}
 else if(c.type==="ruin"){out.push({y:ly+1.2,f:()=>{const Y=sy(ly+1.2);shadow(x,Y,S*1.9);cx.lineWidth=1.2;cx.strokeStyle="#28251e";cx.fillStyle="#817866";cx.beginPath();cx.moveTo(x-S*1.5,Y);cx.lineTo(x-S*1.35,Y-S*2.2);cx.lineTo(x-S*.55,Y-S*1.4);cx.lineTo(x-S*.15,Y-S*2.8);cx.lineTo(x+S*.35,Y-S*1.2);cx.lineTo(x+S*1.25,Y-S*1.9);cx.lineTo(x+S*1.4,Y);cx.closePath();cx.fill();cx.stroke();cx.fillStyle="#25221c";cx.fillRect(x-S*.55,Y-S*.8,S*.45,S*.8);cx.fillRect(x+S*.35,Y-S*.65,S*.35,S*.65);cx.fillStyle="#a99a7a";for(let k=0;k<5;k++){const rx=x-S*1.05+k*S*.52,ry=Y-S*(.18+(k%2)*.12);cx.fillRect(rx,ry,S*.18,S*.13)}cx.strokeStyle="#40392e";cx.lineWidth=1;cx.beginPath();cx.moveTo(x-S*1.1,Y-S*.18);cx.lineTo(x-S*.72,Y-S*.48);cx.lineTo(x-S*.35,Y-S*.12);cx.lineTo(x+.05*S,Y-S*.4);cx.stroke()}})}
 else if(c.type==="logs")for(let row=0;row<4;row++){const y=ly-3.6+row*2.4;out.push({y:y+1.4,f:()=>{const Y=sy(y+.6);shadow(x,Y+S*.7,S*1.3);cx.lineCap="round";for(const [dz,dx] of[[0,.3],[0,-.5],[.75,-.1]]){limb(cx,[x+dx*S-S*.2,Y-dz*S-S*.6,x+dx*S+S*.2,Y-dz*S+S*.8],S*.7,"#5d4428");disc(cx,x+dx*S+S*.2,Y-dz*S+S*.8,S*.3,"#a5814f")}}})}
 else if(c.type==="teeth")for(let row=0;row<4;row++){const y=ly-3.4+row*2.3;out.push({y:y+.8,f:()=>{const Y=sy(y+.8);shadow(x,Y,S*1.3);cx.lineWidth=1.2;cx.strokeStyle="#2a2a24";poly(cx,[x-S,Y,x-S*.5,Y-S*1.7,x+S*.2,Y-S*1.8,x+S*.2,Y],"#a3a191");poly(cx,[x+S*.2,Y,x+S*.2,Y-S*1.8,x+S*.8,Y-S*1.4,x+S*1.1,Y],"#77766a")}})}
 return out}
function wire(w){const x=sx(w.x),out=[];if(x<-40||x>W+40)return out;for(let i=0;i<3;i++){const y=LANES[w.lane]-3+i*3.4;out.push({y,f:()=>{const Y=sy(y);limb(cx,[x-S*.2,Y,x,Y-S*1.8],Math.max(1.5,S*.2),"#4a3826");cx.strokeStyle="#22201b";cx.lineWidth=1;for(let k=0;k<7;k++){cx.beginPath();cx.ellipse(x+Math.sin(k*2)*2,Y-S*.7+(k-3)*S*.45,S*.7,S*.55,.4,0,TAU);cx.stroke()}}})}return out}
const renderQueue=[];
const sortByDepth=(a,b)=>a.y-b.y;
function render(){cx.setTransform(DPR,0,0,DPR,0,0);const sh=cam.shake,ox=(R()-.5)*sh,oy=(R()-.5)*sh*.6;cx.fillStyle="#22201a";cx.fillRect(0,0,W,H);cx.translate(ox,oy);
 if(!bg||!bg.height)paint();if(!bg||!bg.height)return;const bx=(cam.x-W/2/S-X0)*S;cx.drawImage(bg,bx*BGS,0,W*BGS,bg.height,0,TOP-SKY-cam.y*S,W,bg.height/BGS);
 for(const p of[0,1]){const x=sx(p?LEN:0);cx.strokeStyle=G.P[p].D.tag+"88";cx.setLineDash([6,8]);cx.lineWidth=2;cx.beginPath();cx.moveTo(x,sy(2));cx.lineTo(x,sy(DEPTH));cx.stroke();cx.setLineDash([])}
 const L=renderQueue;L.length=0;for(const c of G.covers)L.push(...prop(c));for(const w of G.wire)L.push(...wire(w));
 for(const n of G.mines){if(n.p!==G.me&&G.mode!=="pvp")continue;const x=sx(n.x),y=sy(n.y);cx.fillStyle="#2b2e1c";cx.beginPath();cx.ellipse(x,y,U*.6,U*.28,0,0,TAU);cx.fill();cx.strokeStyle="#e3b94f99";cx.lineWidth=1;cx.stroke()}
 for(const c of G.cas){const x=sx(c.x);if(x<-60||x>W+60)continue;L.push({y:c.y,f:()=>{const y=sy(c.y);drawProne(c.fac,c.moving&&Math.floor(G.t*2.2+c.seed)%2?"crawl2":"down","",false,x,y+(c.moving?0:Math.sin(G.t*2+c.seed)*.6),c.dir)}})}
 for(const h of (Array.isArray(G.helis)?G.helis:[])){if(!h.down&&!h.done){const hx=sx(h.px),hy=sy(LANES[h.lane]-8);if(hx>-130&&hx<W+130)L.push({y:LANES[h.lane]-8,f:()=>drawHelicopter(hx,hy,-1,Math.floor(G.t*8)%8,false)})}}
 for(const f of G.fx){if(f.type==="body")L.push({y:f.y-.3,f:()=>drawProne(f.fac,"dead","",false,sx(f.x),sy(f.y),f.dir,Math.min(1,f.t/8))});
  else if(f.type==="heliwreck")L.push({y:f.y,f:()=>{shadow(sx(f.x),sy(f.y),U*5);drawHelicopter(sx(f.x),sy(f.y),f.dir,0,true)}});
  else if(f.type==="wreck")L.push({y:f.y,f:()=>{shadow(sx(f.x),sy(f.y),VEH[f.veh].hull*.55*PPM*S);drawVehicle(f.veh,sx(f.x),sy(f.y),f.dir,0,false,true)}})}
 for(const u of G.U){if(G.fowEnabled&&u.p!==G.me&&!isUnitSpotted(G.me,u))continue;const P=G.P[u.p],trenchy=u.cover&&u.cover.type==="trench";
  for(const m of u.m){const x=sx(m.x);if(x<-S*24||x>W+S*24)continue;
   L.push({y:m.y,f:()=>{const y=sy(m.y),dir=m.face||P.dir;
    if(m.veh){const integrity=clamp(m.hp/(m.max||1),0,1),damage=integrity<=.34?2:integrity<=.68?1:0;shadow(x,y,VEH[m.veh].hull*.55*PPM*S);drawVehicle(m.veh,x-(m.flash>.08?dir*2:0),y+(m.moving?Math.sin(m.walk*3)*.7:0),dir,m.moving?Math.floor(m.walk*2)%3:0,m.flash>0,false,damage,Math.max(m.kitTier||0,m.visualKit||0));return}
    if(!trenchy&&!m.res&&((m.pin||0)>55||m.stance==="prone")){shadow(x,y,U*1.6);drawProne(P.key,"fire",m.s,m.flash>.07,x,y,dir);drawVeterancy(m,x,y-U*1.8);if(m.hit>0)disc(cx,x,y-U,U*.35,"#b8321ecc");return}
    if(m.res&&m.res.stage==="treat"){shadow(x,y,U*.8);drawSoldier(P.key,m.s,"k",false,x,y,dir,1,Math.max(m.kitTier||0,m.visualKit||0),m.squadKind);drawVeterancy(m,x,y-U*1.8);return}
    const inT=trenchy&&!m.moving&&!m.res,pose=m.moving?"w"+(Math.floor(m.walk)%6):m.stance==="crouch"?"k":(u.cover&&!inT)||u.dig||u.lay||(m.pin||0)>55?"k":"s",fl=m.flash>.07&&m.s!=="remote";
    if(inT){cx.save();cx.beginPath();cx.rect(x-U*7,y-U*9,U*14,U*9-U*.9);cx.clip();drawSoldier(P.key,m.s,pose,fl,x,y+U*.75,dir,1,Math.max(m.kitTier||0,m.visualKit||0),m.squadKind);cx.restore();drawVeterancy(m,x,y-U*1.4);cx.fillStyle="#2a2013";cx.fillRect(x-U*.9,y-U*.9,U*1.9,U*.22)}
    else{shadow(x,y,U*.8);drawSoldier(P.key,m.s,pose,fl,x-(m.flash>.1?dir:0),y,dir,1,Math.max(m.kitTier||0,m.visualKit||0),m.squadKind);drawVeterancy(m,x,y-U*1.8)}
    if(m.hit>0)disc(cx,x,y-U*2,U*.35,"#b8321ecc")}})}}
 L.sort(sortByDepth);for(const o of L)o.f();
 window.IRON_LINE_DYNAMIC_EFFECTS.draw({cx,G,sx,sy,U,W,H,TAU,LANES,arc,limb,puff});
 // squad markers
 G.hot=[];for(const u of G.U){if(G.fowEnabled&&u.p!==G.me&&!isUnitSpotted(G.me,u))continue;const P=G.P[u.p],xs=u.m.map(m=>m.x),mid=xs.reduce((a,b)=>a+b)/xs.length,x=sx(mid),y=sy(Math.min(...u.m.map(m=>m.y)))-(u.K.armor?VEH[u.m[0].veh].top*PPM*S+8:U*5.2);if(x<-30||x>W+30)continue;
  const hp=u.m.reduce((a,m)=>a+m.hp,0)/Math.max(1,u.m.reduce((a,m)=>a+(m.max||42),0));
  cx.fillStyle="#100e08cc";cx.fillRect(x-17,y,34,5);cx.fillStyle=u.aiControlled&&u.aiCommander==="Guardian"?"#58aaff":P.D.tag;cx.fillRect(x-16,y+1,32*clamp(hp,0,1),3);
  drawRoleBadge(u,x,y);
  const pin=u.K.armor?0:squadPin(u);if(pin>8){cx.fillStyle="#100e08cc";cx.fillRect(x-17,y+6,34,4);cx.fillStyle=pin>55?"#ff9a2a":"#e8d27a";cx.fillRect(x-16,y+7,32*pin/100,2);if(pin>55){cx.fillStyle="#ffb347";cx.font="bold 10px sans-serif";cx.textAlign="center";cx.textBaseline="bottom";cx.fillText("PINNED",x,y-1)}}
  const job=u.dig||u.lay;if(job){cx.fillStyle="#100e08cc";cx.fillRect(x-20,y+11,40,6);cx.fillStyle="#9fd46a";cx.fillRect(x-19,y+12,38*clamp(job.t/job.need,0,1),4)}
  if(u.id===G.sel){
   // Selected element: pulsing ground halo, individual contact rings and command brackets.
   const pulse=.5+.5*Math.sin(G.t*4.2),ys=u.m.map(m=>m.y),minY=Math.min(...ys),maxY=Math.max(...ys);
   const left=Math.min(...u.m.map(m=>sx(m.x)))-U*1.35,right=Math.max(...u.m.map(m=>sx(m.x)))+U*1.35;
   const top=sy(minY)-U*1.25,bottom=sy(maxY)+U*.35,corner=Math.max(5,U*.48);
   cx.save();cx.strokeStyle=`rgba(255,220,112,${.52+.35*pulse})`;cx.lineWidth=1.5;cx.setLineDash([5,4]);
   // Horizontal squad oval and individual contact rings communicate the selected element footprint; these are visual cues, not weapon ranges.
   cx.beginPath();cx.ellipse((left+right)/2,(top+bottom)/2,Math.max(U*1.2,(right-left)/2),Math.max(U*.45,(bottom-top)/2),0,0,TAU);cx.stroke();cx.setLineDash([]);
   cx.strokeStyle="#ffe36b";cx.lineWidth=2;
   for(const [x,y,dx,dy] of [[left,top,1,1],[right,top,-1,1],[left,bottom,1,-1],[right,bottom,-1,-1]]){
    cx.beginPath();cx.moveTo(x+corner*dx,y);cx.lineTo(x,y);cx.lineTo(x,y+corner*dy);cx.stroke();
   }
   for(const m of u.m){cx.beginPath();cx.ellipse(sx(m.x),sy(m.y),m.veh?VEH[m.veh].hull*.6*PPM*S:U*.9,m.veh?U*1.6:U*.3,0,0,TAU);cx.stroke()}
   // Small command-direction chevron above the element, distinct from cover/advance markers.
   const ax=(left+right)/2,ay=top-U*.65,face=P.dir;
   cx.fillStyle=`rgba(255,226,130,${.72+.25*pulse})`;cx.beginPath();cx.moveTo(ax+face*U*.65,ay);cx.lineTo(ax-face*U*.25,ay-U*.34);cx.lineTo(ax-face*U*.25,ay+U*.34);cx.closePath();cx.fill();
   cx.restore();
  }
  if(u.cover&&(u.p===G.me||G.mode==="pvp")){const by=y-(pin>55?22:13);cx.fillStyle="#e3b94f";cx.strokeStyle="#221a04";cx.lineWidth=1.5;cx.beginPath();cx.arc(x,by,11,0,TAU);cx.fill();cx.stroke();cx.fillStyle="#221a04";cx.font="bold 13px sans-serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(P.dir>0?"»":"«",x,by);G.hot.push({x,y:by,u})}}
 for(const c of G.cas){const x=sx(c.x),y=sy(c.y);if(x<-40||x>W+40)continue;
  cx.fillStyle="#fff";cx.fillRect(x-5,y-U*2.4-5,10,10);cx.fillStyle="#c8231a";cx.fillRect(x-1.5,y-U*2.4-4,3,8);cx.fillRect(x-4,y-U*2.4-1.5,8,3);
  cx.fillStyle="#100e08cc";cx.fillRect(x-9,y-U*2.4+6,18,3);cx.fillStyle="#e5483a";cx.fillRect(x-9,y-U*2.4+6,18*clamp(c.bleed/100,0,1),3);
  if(c.sayT>0)bubble(x,y-U*2.4-9,c.say)}
 for(const u of G.U)for(const m of u.m)if(m.sayT>0){const x=sx(m.x);if(x>-40&&x<W+40)bubble(x,sy(m.y)-U*5,m.say,"#123417")}
 for(const b of G.bombs){cx.strokeStyle="#ff4a32cc";cx.lineWidth=1.5;cx.beginPath();cx.ellipse(sx(b.x),sy(b.y),b.r*S,b.r*S*.45,0,0,TAU);cx.stroke()}
 campOverlay();cx.setTransform(DPR,0,0,DPR,0,0);drawWeatherOverlay();drawDeploymentGuides();
 // haze, vignette and grain
 let g=cx.createLinearGradient(0,TOP-20,0,TOP+S*9);g.addColorStop(0,"#d5cfb866");g.addColorStop(1,"#d5cfb800");cx.fillStyle=g;cx.fillRect(0,TOP-20,W,S*9+20);
 g=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,"#0000");g.addColorStop(1,"#0a0804aa");cx.fillStyle=g;cx.fillRect(0,0,W,H);
 const pat=cx.createPattern(grain,"repeat");cx.save();const gx=(G.t*640)%128;cx.translate(-gx,-gx);cx.fillStyle=pat;cx.fillRect(0,0,W+128,H+128);cx.restore()}
const mini=$("mini"),mx=mini.getContext("2d");
function updateBattleIntel(){
 const friendly=G.U.filter(u=>u.p===G.me),enemy=G.U.filter(u=>u.p!==G.me&&!(G.camp&&G.M.night&&!u.seen));
 const strength=friendly.reduce((n,u)=>n+u.m.filter(m=>m.hp>0).length,0);
 const wia=G.cas.filter(c=>c.p===G.me).length;
 const pinned=friendly.reduce((n,u)=>n+u.m.filter(m=>(m.pin||0)>=30).length,0);
 const set=(id,value)=>{const e=$(id);if(e)e.textContent=value};
 set("intelFriendly",friendly.length+" SQD · "+strength+" PERS");
 set("intelContacts",enemy.length+" ENEMY");
 set("intelWia",String(wia));
 set("intelPinned",String(pinned));
 const u=G.U.find(x=>x.id===G.sel&&x.p===G.me);
 const order=u?(u.teamAI?.mode==="rescue"?"CASUALTY RESCUE":u.order==="adv"?"ADVANCING":u.order==="retreat"?"RETREATING":u.charge?"CHARGING":u.dig?"DIGGING":u.lay?"MINELAYING":u.cover?"IN COVER":"HOLDING"):"NO SQUAD SELECTED";
 set("intelPosture",u?(unitDisplayName(G.P[u.p].D,u.k)+" · "+order+" · LANE "+(u.lane+1)):order);
}
function hud(){const P=G.P[G.me];$("m1").style.width=clamp(G.P[0].morale,0,100)+"%";$("m2").style.width=clamp(G.P[1].morale,0,100)+"%";
 $("sup").textContent=P.sup|0;$("inc").textContent="+"+(G.camp?G.M.inc:Math.round(15*(P.up.supply?1.25:1)))+"/s";$("upBtn").textContent="★ "+P.pts+" "+uiText("Upgrade","升級");$("upBtn").classList.toggle("on",P.pts>0);$("upBtn").style.display=G.camp?"none":"";
 $("stat").textContent=G.conquestBattle?"CONQUEST · SECTOR ASSAULT":G.mode==="pvp"?"P1 "+(G.P[0].sup|0)+" · P2 "+(G.P[1].sup|0):G.mode==="defend"?"ENDLESS · WAVE "+G.wave+" · NEXT "+Math.ceil(G.waveT)+"s":"FREE BATTLE";
 if(G.camp){const i=G.M.id;$("stat").textContent=G.deploy?uiText("DEPLOYMENT","佈防中"):i===0?uiText("WAVE ","第 ")+G.wave+"/4":i===1?uiText("OBJECTIVES ","據點 ")+G.flags.filter(f=>f.p>=1).length+"/3 · "+uiText("RELIEF COLUMN ","增援縱隊 ")+(G.limit/60|0)+":"+String((G.limit%60)|0).padStart(2,"0"):uiText("ENEMY UNITS ","殘敵 ")+G.U.filter(u=>u.p===1).length;const k=G.wave+"|"+G.helis.length+"|"+G.deploy;if(k!==G.ck){G.ck=k;cbar()}}
 if(G.cas.length){const n=G.cas.filter(c=>c.p===G.me).length;if(n&&G.mode!=="pvp")$("stat").textContent+=" · ✚ "+n+" down"}
 updateBattleIntel();
 decks.forEach((d,p)=>{if(!d)return;for(const c of d){const cd=G.P[p].cd[c.k]||0,max=c.k==="facility"?1:(c.k[0]==="f"?(c.k==="fire1"?45:26):(KINDS[c.k]?.cd||1));if(G.camp&&c.k==="ifv"&&!G.bmd)c.el.style.display="none";const shade=c.el.querySelector("u");shade.style.height=cd>0?cd/max*100+"%":"0";shade.dataset.s=cd>0?String(Math.ceil(cd)):"";c.el.style.filter=G.P[p].sup<c.cost?"grayscale(1) brightness(.65)":"";c.el.classList.toggle("on",G.armed[p]===c.k)}});
 const w=mini.clientWidth,h=mini.clientHeight;if(!w)return;if(mini.width!==w){mini.width=w;mini.height=h}mx.clearRect(0,0,w,h);const mapx=x=>x/LEN*w;
 mx.fillStyle="#7a6a44";for(const c of G.covers)mx.fillRect(mapx(c.x)-1,c.lane*h/3+1,2,h/3-2);
 for(const u of G.U){if(G.camp&&G.M.night&&u.p===1&&!u.seen)continue;mx.fillStyle=G.P[u.p].D.tag;const s=u.K.armor?7:4;mx.fillRect(mapx(u.x)-s/2,u.lane*h/3+h/6-s/2,s,s)}
 mx.fillStyle="#fff";for(const c of G.cas)mx.fillRect(mapx(c.x)-1,c.y/DEPTH*h-1,2,2);
 mx.strokeStyle="#fff9";mx.strokeRect(mapx(cam.x-spanW()/2),1,mapx(spanW()),h-2)}

function deploymentFailureReason(k,wx,wy,p){
 if(!G||!G.P[p])return uiText("NO ACTIVE BATTLE","目前沒有進行中的戰鬥");
 const P=G.P[p],cost=k?.[0]==="f"?fireSupportCost(P,+k[4]):unitSupplyCost(P,k);
 if(G.conquestBattle&&p===0&&(G.conquestSquadsUsed||0)>=(G.conquestSquadLimit||8))return uiText("RESERVE LIMIT REACHED · REBUILD AT HQ","預備隊已滿 · 請返回總部重建");
 if((P.sup||0)<cost)return uiText("INSUFFICIENT SUPPLIES · NEED "+cost,"補給不足 · 需要 "+cost);
 if(!(G.camp&&G.deploy)&&(P.cd?.[k]||0)>0)return uiText("UNIT REFORMING · "+Math.ceil(P.cd[k])+"s","部隊整補中 · "+Math.ceil(P.cd[k])+" 秒");
 if(G.camp&&G.deploy&&k[0]!=="f"&&wx>G.M.deploy+1)return uiText("OUTSIDE THE DEPLOYMENT AREA","超出部署區域");
 return "";
}
function drawDeploymentGuides(){
 if(!G||G.over||G.pause)return;
 const p=G.mode==="pvp"?(G.armed[0]&&G.armed[1]?(deployPointer.x<W/2?0:1):G.armed[1]?1:0):G.me,k=G.armed?.[p];
 if(!k||k==="facility"||k[0]==="f")return;
 const left=G.camp&&G.deploy?sx(6):sx(0),right=G.camp&&G.deploy?sx(G.M.deploy):sx(LEN);
 cx.save();cx.lineWidth=1.5;
 for(let lane=0;lane<3;lane++){
  const y=sy(LANES[lane]),h=Math.max(13,S*8);
  cx.fillStyle="rgba(130,190,105,.10)";cx.fillRect(Math.max(0,left),y-h/2,Math.max(0,Math.min(W,right)-Math.max(0,left)),h);
  cx.strokeStyle="rgba(174,220,135,.72)";cx.setLineDash([7,5]);cx.strokeRect(Math.max(0,left),y-h/2,Math.max(0,Math.min(W,right)-Math.max(0,left)),h);cx.setLineDash([]);
  cx.fillStyle="#d9e9b8";cx.font="bold 10px system-ui";cx.textAlign="left";cx.textBaseline="bottom";cx.fillText(uiText("LANE ","戰線 ")+(lane+1),Math.max(8,left+7),y-h/2-3);
 }
 for(const c of G.covers||[]){
  const occupied=G.U.filter(u=>u.p===p&&u.cover===c).length,valid=occupied<2,x=sx(c.x),y=sy(LANES[c.lane]);
  if(x<-12||x>W+12)continue;
  cx.beginPath();cx.arc(x,y,Math.max(5,S*1.15),0,TAU);cx.fillStyle=valid?"rgba(176,224,130,.9)":"rgba(220,153,83,.75)";cx.fill();cx.strokeStyle="#171b12";cx.stroke();
  cx.fillStyle="#1b2117";cx.font="bold 9px system-ui";cx.textAlign="center";cx.textBaseline="middle";cx.fillText(valid?String(2-occupied):"×",x,y);
 }
 const px=deployPointer.x,py=deployPointer.y;
 cx.strokeStyle="#f6e7a2";cx.lineWidth=2;cx.beginPath();cx.arc(px,py,13+Math.sin((G.t||0)*7)*2,0,TAU);cx.stroke();
 cx.beginPath();cx.moveTo(px-20,py);cx.lineTo(px-7,py);cx.moveTo(px+7,py);cx.lineTo(px+20,py);cx.moveTo(px,py-20);cx.lineTo(px,py-7);cx.moveTo(px,py+7);cx.lineTo(px,py+20);cx.stroke();
 cx.fillStyle="#f6e7a2";cx.font="900 10px system-ui";cx.textAlign="center";cx.textBaseline="top";cx.fillText(uiText("DROP "+unitDisplayName(G.P[p].D,k).toUpperCase(),"部署 "+unitDisplayName(G.P[p].D,k)),px,py+18);
 cx.restore();
}

/* ---------- input ---------- */
let drag=null,pinch=null,deployPointer={x:W/2,y:H/2};const pts=new Map();
const spread=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
cv.onpointerdown=e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});cv.setPointerCapture(e.pointerId);if(pts.size===2){pinch={d:spread()||1,z:zoom};drag=null}else if(pts.size===1)drag={x:e.clientX,y:e.clientY,c:cam.x,cy:cam.y,moved:false}};
cv.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(G?.armed?.[G.me])deployPointer={x:e.clientX,y:e.clientY};if(!G)return;
 if(pinch&&pts.size===2){const z=pinch.z*spread()/pinch.d;if(Math.abs(z-zoom)>.08)setZoom(z);return}
 if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>8)drag.moved=true;if(drag.moved){cam.x=clampCam(drag.c-dx/S);cam.y=drag.cy-dy/S;clampY()}};
cv.onpointerup=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;if(!drag||!G||G.over){drag=null;return}if(!drag.moved)tap(e.clientX,e.clientY);drag=null};
cv.onpointercancel=e=>{pts.delete(e.pointerId);pinch=null;drag=null};
cv.addEventListener("wheel",e=>{if(!G)return;e.preventDefault();setZoom(zoom*(e.deltaY<0?1.12:1/1.12))},{passive:false});
function tap(px,py){deployPointer={x:px,y:py};const wx=(px-W/2)/S+cam.x,wy=(py-TOP)/S+cam.y;$("upg").style.display="none";
 let p=G.me;if(G.mode==="pvp")p=G.armed[0]&&G.armed[1]?(wx<LEN/2?0:1):G.armed[1]?1:0;
 const k=G.armed[p];
 if(k){if(G.pause)return;
  if(k==="facility"){if(buildNationalStructure(p,wx,wy))G.armed[p]=null;return}
  if(G.camp&&G.deploy&&k[0]!=="f"){const reason=deploymentFailureReason(k,wx,wy,p);if(reason){toast(reason,1500);return}if(deployAt(k,wx,wy)){if(k==="ifv")G.bmd=false;G.armed[p]=null}else toast(uiText("DEPLOYMENT REJECTED · CHECK THE LANE AND SUPPLIES","部署失敗 · 請檢查戰線及補給"),1500);return}
  if(G.camp&&G.deploy){toast(uiText("ARTILLERY IS AVAILABLE AFTER THE BATTLE STARTS","開戰後才能呼叫炮火支援"),800);return}
  if(k[0]==="f"){if(fireSupport(p,+k[4],clamp(wx,0,LEN),clamp(wy,2,DEPTH-1)))G.armed[p]=null;else toast("NOT READY",700)}
  else{const reason=deploymentFailureReason(k,wx,wy,p);if(reason){toast(reason,1500);return}const lane=LANES.reduce((b,y,i)=>Math.abs(y-wy)<Math.abs(LANES[b]-wy)?i:b,0);if(spawn(p,k,lane,false)){if(G.camp&&k==="ifv")G.bmd=false;G.armed[p]=null}else toast(uiText("DEPLOYMENT REJECTED · CHECK THE LANE AND SUPPLIES","部署失敗 · 請檢查戰線及補給"),1500)}
  return}
 const chev=(G.hot||[]).find(h=>Math.hypot(h.x-px,h.y-py)<18&&!(G.mode==="duo"&&h.u?.aiControlled));if(chev){if(!G.pause)advance(chev.u);return}
 let hit=null,bd=30;for(const u of G.U){if(u.p!==G.me&&G.mode!=="pvp")continue;if(G.mode==="duo"&&u.aiControlled)continue;for(const m of u.m){const d=m.veh?Math.hypot(Math.max(0,Math.abs(sx(m.x)-px)-VEH[m.veh].hull*.5*PPM*S),sy(m.y)-1.4*PPM*S-py):Math.hypot(sx(m.x)-px,sy(m.y)-U*2-py);if(d<bd){bd=d;hit=u}}}
 if(window.IRON_LINE_TRENCH?.tap?.(hit,wx,wy,p))return;G.sel=hit?hit.id:null;panel();if(hit&&hit.p===0&&G.camp)fieldGuideEvent("select")}
mini.onpointerdown=e=>{const r=mini.getBoundingClientRect();cam.x=clampCam((e.clientX-r.left)/r.width*LEN)};
addEventListener("keydown",e=>{if(!G)return;if(e.key==="Escape"&&G.armed?.[G.me]){G.armed[G.me]=null;hideUnitTip();toast(uiText("DEPLOYMENT CANCELLED","已取消部署"),850);e.preventDefault();return}if(e.key==="ArrowLeft")cam.x=clampCam(cam.x-4);if(e.key==="ArrowRight")cam.x=clampCam(cam.x+4);if(e.key==="+"||e.key==="=")setZoom(zoom*1.15);if(e.key==="-")setZoom(zoom/1.15)});cv.addEventListener("contextmenu",e=>{if(G?.armed?.[G.me]){e.preventDefault();G.armed[G.me]=null;hideUnitTip();toast(uiText("DEPLOYMENT CANCELLED","已取消部署"),850)}});
$("zIn").onclick=()=>setZoom(zoom*1.2);$("zOut").onclick=()=>setZoom(zoom/1.2);
$("start").onclick=()=>{$("cbar").style.display="none";start()};$("pause").onclick=()=>{G.pause=!G.pause;$("pause").textContent=G.pause?"Resume":"Pause"};
$("snd").onclick=()=>{mute=!mute;window.IRON_LINE_AUDIO?.setMuted(mute);$("snd").textContent=mute?"Muted":"Sound"};
$("upBtn").onclick=()=>{$("upg").style.display==="flex"?$("upg").style.display="none":upgrades()};
$("allBtn").onclick=()=>{for(const u of G.U)if(u.p===G.me&&!(G.mode==="duo"&&u.aiControlled)){if(u.cover){u.skip.add(u.cover.id);u.cover=null}u.order="adv";cancelWork(u)}panel();voiceSay(G.me,"assault");};
$("quit").onclick=$("again").onclick=()=>{if(G?.conquestBattle&&!confirm(uiText("Abandon this Conquest battle? The committed supply and squad will be lost.","放棄這場征服戰鬥？已投入的補給及小隊將會損失。")))return;G=null;hideUnitTip();$("cbar").style.display="none";$("cend").innerHTML="";window.IRON_LINE_AUDIO?.setMuted(false);$("hud").style.display="none";$("end").style.display="none";showScreen("mainMenu")};
let last=0,hudT=0;
function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;
 if(G){if(!G.pause&&!G.over)step(dt);else if(G.over)effects(dt);cam.shake*=Math.pow(.02,dt);if(!window.IRON_LINE_PERF?.shouldRender||window.IRON_LINE_PERF.shouldRender(t))render();hudT-=dt;if(hudT<=0){hudT=.1;hud()}}
 requestAnimationFrame(loop)}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&G&&!G.pause&&!G.over){G.pause=true;const b=$("pause");if(b)b.textContent=uiText("Resume","繼續");hud()}});
/* ================= CAMPAIGN: 安托諾夫機場 ================= */
const MIS=[
{id:0,name:"第一關 · 守住跑道",nameEn:"01 · HOLD THE RUNWAY",sub:"2022年2月24日 早上 · VDV 直升機機降",subEn:"24 February 2022 · Morning · VDV helicopter assault",units:["rifle","mg","eng","rpg","atgm"],fires:[0],sup:620,inc:4.8,deploy:100,recon:2,
 brief:"俄軍空降兵（VDV）乘直升機突襲霍斯托梅利嘅安托諾夫機場，想開一條空中走廊直指基輔。守住跑道，擊退四波進攻。小心：有直升機會喺你背後落兵。RPG 組及 ATGM 組可嘗試攔截低空直升機，但命中率及射程各有不同。",
 briefEn:"Russian VDV airborne troops assault Antonov Airport by helicopter, seeking an air corridor toward Kyiv. Hold the runway and repel four attack waves. Watch your rear: helicopters may land troops behind your line. RPG and ATGM teams can attempt to engage low-flying helicopters, with different ranges and hit probabilities.",
 stars:["守住機場","陣亡 12 人或以下","以 RPG 或 ATGM 擊落最少 1 架直升機"],starsEn:["Hold the airfield","No more than 12 KIA","Down at least one helicopter with an RPG or ATGM team"]},
{id:1,name:"第二關 · 伊爾平防線",nameEn:"02 · THE IRPIN LINE",sub:"2022年3月 · 基輔西北側接近地帶",subEn:"March 2022 · North-western approaches to Kyiv",units:["rifle","mg","eng","rpg","atgm","drone","babayaga","hkvol","sniper"],fires:[0,1],sup:680,inc:5.2,deploy:85,recon:2,
 brief:"【虛構戰術情境】俄軍正試圖沿基輔西北側推進。你要守住三個關鍵接近地帶：步兵進入黃色標記區域，清除附近敵軍後便可建立控制。每奪回一處，部署線便向前推進，但敵軍會反撲。八分鐘後敵方增援縱隊抵達；未能控制全部三處便告失敗。",
 briefEn:"FICTIONALISED TACTICAL SCENARIO — Russian forces are pressing along the north-western approaches to Kyiv. Secure three key crossing approaches: move infantry into each marked zone and clear nearby defenders to establish control. Each position advances your deployment line, but triggers an enemy counterattack. An opposing reinforcement column arrives after eight minutes; all three positions must be secured before then.",
 stars:["控制三個接近地帶","6 分鐘內完成","陣亡 4 人或以下"],starsEn:["Secure all three approach positions","Complete within 6 minutes","No more than 4 KIA"]},
{id:2,name:"第三關 · 機庫清剿",nameEn:"03 · CLEAR THE HANGARS",sub:"入夜 · 改編情節",subEn:"Nightfall · Fictionalised scenario",units:["rifle","mg","eng","rpg","atgm","drone","babayaga","hkvol","sniper","ifv","tank"],fires:[0,1],sup:560,inc:2.2,deploy:58,recon:3,night:true,
 brief:"【改編，並非史實】機庫區仲有 VDV 殘部匿喺黑暗入面。行近先見到佢哋。照明彈可以短暫照亮全場。補給有限，兵死一個少一個。",
 briefEn:"FICTIONALISED SCENARIO — VDV remnants remain concealed in the hangar district. Enemy positions become visible at close range. Flares briefly illuminate the battlefield. Supplies are limited; every casualty matters.",
 stars:["清除全部殘敵","陣亡 3 人或以下","所有老兵生還"],starsEn:["Eliminate all remaining enemies","No more than 3 KIA","All veterans survive"]}];
const TAIWAN_MIS=[
{id:1,name:"第一關 · 海岸警戒",nameEn:"01 · COASTAL WARNING",sub:"2030年 · 虛構台灣海岸防衛情境",subEn:"2030 · Fictional Taiwan coastal-defence scenario",units:["rifle","mg","eng","rpg","atgm","drone","ifv","tank"],fires:[0],sup:650,inc:4.5,deploy:90,recon:2,brief:"【完全虛構】解放軍部隊已在沿岸形成威脅。守住三個接近地帶，避免防線被分割。",briefEn:"ENTIRELY FICTIONAL 2030 SCENARIO — Hold three coastal approaches and prevent the defensive line from being split.",stars:["守住三個沿岸據點","陣亡 12 人或以下","六分鐘內完成"],starsEn:["Hold all three coastal positions","No more than 12 KIA","Complete within six minutes"]},
{id:1,name:"第二關 · 城鎮韌性",nameEn:"02 · URBAN RESILIENCE",sub:"2030年 · 虛構城鎮防衛情境",subEn:"2030 · Fictional urban-defence scenario",units:["rifle","mg","eng","rpg","atgm","drone","sniper","ifv","tank"],fires:[0,1],sup:720,inc:4.2,deploy:84,recon:2,brief:"【完全虛構】防線退入城鎮外圍。輪換疲勞部隊，保護疏散通道，並阻止敵軍突破三個控制點。",briefEn:"ENTIRELY FICTIONAL 2030 SCENARIO — Rotate exhausted units, protect evacuation routes and prevent a breakthrough at three control points.",stars:["控制三個城鎮據點","六分鐘內完成","陣亡 4 人或以下"],starsEn:["Secure all three urban positions","Complete within six minutes","No more than 4 KIA"]},
{id:2,name:"第三關 · 島嶼反制",nameEn:"03 · ISLAND COUNTERMOVE",sub:"2030年 · 虛構反擊情境",subEn:"2030 · Fictional counter-move scenario",units:["rifle","mg","eng","rpg","atgm","drone","babayaga","sniper","ifv","tank"],fires:[0],sup:680,inc:3.2,deploy:70,recon:3,night:true,brief:"【完全虛構】在有限情報下重整部隊，奪回關鍵位置並保存預備隊。",briefEn:"ENTIRELY FICTIONAL 2030 SCENARIO — Regroup under incomplete intelligence, retake a key position and preserve the reserve.",stars:["清除所有敵軍","陣亡 3 人或以下","所有老兵生還"],starsEn:["Clear all enemy forces","No more than 3 KIA","All veterans survive"]}
];const NAMES=[
"Oleksandr Koval","Dmytro Hrytsenko","Andriy Melnyk","Yurii Bondar","Mykhailo Shevchenko","Ivan Tkachenko","Oleh Marchenko","Petro Kovalenko","Vasyl Moroz","Roman Savchuk","Taras Boyko","Maksym Kravets","Artem Lysenko","Viktor Polishchuk","Daniil Kravchenko","Serhii Tkachenko","Nazar Oliinyk","Ostap Pavlenko","Stepan Klymenko","Yevhen Rudenko","Mykola Doroshenko","Bohdan Shulha","Vladyslav Romaniuk","Kateryna Hnatiuk","Iryna Melnyk","Olena Kovtun"];

const NATIONAL_PERSON_NAMES={
 ua:["Oleksandr Koval","Dmytro Hrytsenko","Andrii Melnyk","Yurii Bondar","Mykhailo Shevchenko","Ivan Tkachenko","Oleh Marchenko","Petro Kovalenko","Vasyl Moroz","Roman Savchuk","Taras Boyko","Maksym Kravets","Artem Lysenko","Viktor Polishchuk","Daniil Kravchenko","Serhii Tkachenko","Nazar Oliinyk","Ostap Pavlenko","Stepan Klymenko","Yevhen Rudenko","Mykola Doroshenko","Bohdan Shulha","Vladyslav Romaniuk","Kateryna Hnatiuk","Iryna Melnyk","Olena Kovtun"],
 ru:["Aleksandr Volkov","Dmitry Sokolov","Sergey Morozov","Andrey Kuznetsov","Mikhail Petrov","Ivan Smirnov","Nikolai Orlov","Pavel Lebedev","Viktor Kozlov","Alexey Novikov","Roman Fedorov","Artyom Belov","Yevgeny Pavlov","Maxim Zaitsev","Denis Makarov","Irina Volkova","Anna Sokolova","Ekaterina Morozova"],
 tw:["Chen Wei-jie","Lin Yu-hao","Huang Chih-ming","Chang Po-yu","Liu Kuan-ting","Wang Chia-wei","Wu Chih-hung","Tsai Ming-hsuan","Yang Chien-hung","Hsu Po-cheng","Chou Yu-ting","Kuo Chih-hao","Liao Wen-jie","Pan Kuan-yu","Su Chih-wei","Chen Ya-ting","Lin Hsin-yi","Huang Pei-chen"],
 cn:["Zhang Wei","Wang Jun","Li Hao","Liu Yang","Chen Jie","Yang Fan","Huang Lei","Zhao Qiang","Wu Tao","Zhou Ming","Xu Feng","Sun Peng","Ma Chao","Hu Bo","Guo Kai","Lin Xiaoyu","He Jing","Tang Rui"],
 il:["Noam Cohen","Eitan Levi","Amit Mizrahi","Omer Peretz","Yossi Ben-David","Itay Shapiro","Daniel Avraham","Yonatan Katz","Lior Biton","Ariel Barak","Maya Rosen","Yael Azulai","Noa Friedman","Shira Dayan"],
 ps:["Ahmad Khalil","Omar Nasser","Yusuf Darwish","Khaled Mansour","Mahmoud Hamdan","Tariq Barakat","Samir Haddad","Fadi Najjar","Rami Qassem","Hassan Saleh","Lina Khalil","Mariam Nasser","Nour Darwish"],
 ir:["Mohammad Rezaei","Ali Hosseini","Reza Karimi","Amir Mohammadi","Hassan Rahimi","Mehdi Jafari","Saeed Moradi","Farhad Ebrahimi","Majid Ahmadi","Nima Ghasemi","Sara Rahimi","Zahra Karimi"],
 us:["James Miller","Michael Carter","David Brooks","Daniel Foster","Ryan Mitchell","Christopher Hayes","Matthew Reed","Joshua Bennett","Andrew Collins","Ethan Walker","Sarah Parker","Emily Turner","Olivia Hayes"]
};
function nationalSoldierName(faction,id,taken){const pool=NATIONAL_PERSON_NAMES[faction]||NAMES,index=Math.abs(Number(String(id).replace(/\D/g,""))||0),base=pool[(index*7)%pool.length]||pool[index%pool.length]||"Soldier";if(!taken?.has(base))return base;for(let n=1;n<=pool.length;n++){const candidate=pool[(index*7+n)%pool.length];if(!taken.has(candidate))return candidate}return base+" "+id}
const PERKS={optics:["Thermal Optics","+18% damage for all units","熱像鏡","全隊傷害 +18%"],cover:["Field Fortifications","+25% cover effectiveness","野戰工事","掩體效果再好 25%"],medic:["Combat Medic","Improved chance of returning wounded soldiers to duty","戰地急救","傷兵歸隊機會大增"],ammo:["Additional Ammunition","+250 starting supplies","額外彈藥","開局補給 +250"]};
const fresh=()=>({n:1,stars:[0,0,0],roster:[],perks:[],bmd:false,nid:1,history:[],units:{},requisition:3});
let selectedCampaignId="kyiv-2022",selectedTheatreId="ukraine",selectedCampaignFaction="il";
const campaignKey=()=>selectedCampaignId==="taiwan-defence"?"taiwan":selectedCampaignId==="israel-palestine-2023"?"israel-palestine":selectedCampaignId==="iran-usa-2026"?"iran-usa":"ukraine";
const campaignSaveKey=()=>selectedCampaignId==="taiwan-defence"?"taiwan":selectedCampaignId==="kyiv-2022"?"ukraine":"campaign:"+selectedCampaignId;
const selectedCampaignData=()=>{const data=window.IRON_LINE_DATA?.campaigns;return data?[...data.ukraineCampaigns,data.taiwanCampaign,data.israelPalestineCampaign,data.iranUsaCampaign].filter(Boolean).find(x=>x.id===selectedCampaignId)||data.ukraineCampaigns[0]:null;};
const campSave=()=>{save.campaigns=save.campaigns||{};if(selectedCampaignId==="kyiv-2022"&&!save.campaigns.ukraine&&save.camp)save.campaigns.ukraine=save.camp;const key=campaignSaveKey(),C=save.campaigns[key]||(save.campaigns[key]=fresh());C.n=C.n??1;C.stars=Array.isArray(C.stars)?C.stars:[0,0,0];C.perks=Array.isArray(C.perks)?C.perks:[];C.bmd=!!C.bmd;C.units=C.units||{};C.requisition=C.requisition??3;C.roster=C.roster||[];C.history=C.history||[];C.mvpRecords=C.mvpRecords||[];return C;};
function renderCampaignCatalogue(){
 const root=$("campaignCatalogue");if(!root)return;const data=window.IRON_LINE_DATA?.campaigns;
 if(!data){const errors=window.IRON_LINE_DATA?.errors||[];root.textContent=errors.length?uiText("Campaign data failed to load: "+errors.join(" · "),"戰役資料載入失敗："+errors.join(" · ")):uiText("Loading campaign catalogue…","正在載入戰役資料…");return}
 root.innerHTML="";
 const theatres=[
  {id:"taiwan",title:"Taiwan — Island Shield",period:"2030 · Hypothetical",flags:["🇹🇼"],desc:"Five-stage fictional campaign · Taiwan"},
  {id:"israel-palestine",title:"Israel–Palestine War",period:"Gaza War · 2023 onward",flags:["🇮🇱","🇵🇸"],desc:"Historical setting · five fictionalised missions"},
  {id:"iran-usa",title:"Iran–USA War",period:"2026 · Fictional what-if",flags:["🇮🇷","🇺🇸"],desc:"Alternate-history setting · five missions"},
  {id:"ukraine",title:"Ukraine War",period:"2022–2025 · Historical setting",flags:["🇺🇦"],desc:"Five campaign operations · persistent personnel and progression"}
 ];
 const chooser=document.createElement("div");chooser.className="theatreChooser";
 const intro=document.createElement("div");intro.className="theatreChooserHead";intro.innerHTML="<span>SELECT THEATRE</span><small>Choose a national flag to open its campaign command screen</small>";chooser.appendChild(intro);
 const grid=document.createElement("div");grid.className="theatreGrid";
 theatres.forEach(t=>{const b=document.createElement("button");b.type="button";b.className="theatreCard"+(selectedTheatreId===t.id?" selected":"")+(t.locked?" planned":"");
  const flags=document.createElement("span");flags.className="theatreFlags";flags.textContent=t.flags.join("  ");
  const name=document.createElement("b");name.textContent=t.title;const period=document.createElement("small");period.textContent=t.period;
  const desc=document.createElement("span");desc.className="theatreDesc";desc.textContent=t.desc;
  const status=document.createElement("em");status.textContent=selectedTheatreId===t.id?"SELECTED · OPEN BELOW":"SELECT CAMPAIGN";
  b.append(flags,name,period,desc,status);b.onclick=()=>{selectedTheatreId=t.id;if(t.id==="taiwan")selectedCampaignId="taiwan-defence";if(t.id==="ukraine")selectedCampaignId="kyiv-2022";if(t.id==="israel-palestine"){selectedCampaignId="israel-palestine-2023";selectedCampaignFaction="il"}if(t.id==="iran-usa"){selectedCampaignId="iran-usa-2026";selectedCampaignFaction="ir"}renderCampaignCatalogue()};grid.appendChild(b);
 });chooser.appendChild(grid);root.appendChild(chooser);

 const isTaiwan=selectedTheatreId==="taiwan",isIsrael=selectedTheatreId==="israel-palestine",isIran=selectedTheatreId==="iran-usa",all=isTaiwan?[data.taiwanCampaign]:isIsrael?[data.israelPalestineCampaign]:isIran?[data.iranUsaCampaign]:data.ukraineCampaigns,selected=all.find(x=>x.id===selectedCampaignId)||all[0];selectedCampaignId=selected.id;
 const hub=$("campaignHub"),hubHead=hub?.querySelector(".pageHead"),banner=hub?.querySelector(".campaignBanner");
 if(hubHead){hubHead.querySelector(".eyebrow").textContent=isTaiwan?"CAMPAIGN · TAIWAN 2030":isIsrael?"CAMPAIGN · GAZA WAR · HISTORICAL SETTING":isIran?"CAMPAIGN · 2026 · FICTIONAL WHAT-IF":"CAMPAIGN · UKRAINE 2022–2025";hubHead.querySelector("h1").textContent=selected.title.toUpperCase();hubHead.querySelector("p").textContent=selected.period;}
 if(banner){const stamp=isTaiwan?"TAIWAN<br><strong>2030</strong>":isIsrael?"🇮🇱 <strong>GAZA</strong> 🇵🇸":isIran?"🇮🇷 <strong>2026</strong> 🇺🇸":"UKRAINE<br><strong>2022–25</strong>";banner.innerHTML='<div class="mapStamp">'+stamp+'</div><div><b>'+selected.title.toUpperCase()+'</b><p>'+selected.disclaimer+'</p></div>';}
 const assignment=hub?.querySelector(".commandStrip b");if(assignment)assignment.textContent=isTaiwan?"REPUBLIC OF CHINA ARMED FORCES":isIsrael?"ISRAELI / PALESTINIAN FACTIONS":isIran?"IRANIAN / UNITED STATES FACTIONS":selected.title;
 if(!isTaiwan&&!isIsrael&&!isIran){const tabs=document.createElement("div");tabs.className="campaignTabs";all.forEach(c=>{const btn=document.createElement("button");btn.className="campaignTab"+(c.id===selectedCampaignId?" selected":"");const name=document.createElement("b"),period=document.createElement("small");name.textContent=c.title;period.textContent=c.period;btn.append(name,period);btn.onclick=()=>{selectedCampaignId=c.id;renderCampaignCatalogue()};tabs.appendChild(btn)});root.appendChild(tabs);}
 if(isIsrael||isIran){const factionBox=document.createElement("section");factionBox.className="campaignFactionPicker";const fh=document.createElement("h3");fh.textContent="CHOOSE YOUR FACTION";const fp=document.createElement("p");fp.textContent="Choose the side you will command. The opposing faction is assigned automatically.";factionBox.append(fh,fp);const fg=document.createElement("div");fg.className="campaignFactionGrid";const choices=isIsrael?[["il","🇮🇱","ISRAEL","Professional infantry · protected mobility · higher supply costs"],["ps","🇵🇸","PALESTINIAN FORCES","Smaller light-infantry groups · lower deployment costs"]]:[["ir","🇮🇷","IRAN","Balanced infantry · uncrewed-systems support abstraction"],["us","🇺🇸","UNITED STATES","Larger mechanised squads · broad support options"]];choices.forEach(([key,flag,label,desc])=>{const button=document.createElement("button");button.className="campaignFaction"+(selectedCampaignFaction===key?" selected":"");const f=document.createElement("strong");f.textContent=flag;const n=document.createElement("b");n.textContent=label;const d=document.createElement("small");d.textContent=desc;const roster=document.createElement("small");roster.className="campaignFactionRoster";roster.textContent=factionRosterSummary(key);button.append(f,n,d,roster);button.onclick=()=>{selectedCampaignFaction=key;renderCampaignCatalogue()};fg.appendChild(button)});factionBox.append(fg);root.appendChild(factionBox);}
 const panel=document.createElement("div");panel.className="campaignDetail";const head=document.createElement("div");head.className="campaignDetailHead";
 const title=document.createElement("h3");title.textContent=selected.title;const period=document.createElement("span");period.textContent=selected.period;const note=document.createElement("p");note.textContent=selected.disclaimer||uiText("Historical battles are the setting; individual squad scenes and dialogue are fictionalised.","歷史戰事作為背景；個別小隊情節及對話均屬虛構。");head.append(title,period,note);panel.appendChild(head);
 const focus=document.createElement("p");focus.className="campaignFocus";focus.textContent=(selected.historicalFocus||[]).join("  /  ");panel.appendChild(focus);
 const stages=document.createElement("div");stages.className="campaignStages";const campaignProgress=campSave();const launchCampaign=document.createElement("button");launchCampaign.className="go campaignLaunch";launchCampaign.textContent=uiText("START / CONTINUE CAMPAIGN →","開始／繼續戰役 →");launchCampaign.onclick=()=>{selectedMission=Math.min(Math.max(0,campaignProgress.n-1),selected.stages.length-1);renderDifficulty();showScreen("difficultyScreen")};panel.appendChild(launchCampaign);
 selected.stages.forEach((stage,i)=>{const unlocked=i<campaignProgress.n;const card=document.createElement("button");card.className="campaignStage"+(unlocked?" available":" planned");card.disabled=!unlocked;
  const no=document.createElement("span");no.className="stageNo";no.textContent=String(i+1).padStart(2,"0");const copy=document.createElement("span");copy.className="stageCopy";const name=document.createElement("b");name.textContent=stage.title;const desc=document.createElement("small");desc.textContent=stage.focus;const status=document.createElement("em");status.textContent=unlocked?(uiText("AVAILABLE","可部署")+"  ·  "+"★".repeat(campaignProgress.stars[i]||0)+"☆".repeat(3-(campaignProgress.stars[i]||0))):uiText("LOCKED · Complete the previous stage in this campaign","未解鎖 · 完成此戰役的上一階段");copy.append(name,desc,status);card.append(no,copy);card.onclick=()=>{if(!unlocked)return;selectedMission=i;renderDifficulty();showScreen("difficultyScreen")};stages.appendChild(card)});panel.appendChild(stages);root.appendChild(panel);
 if(data.tutorial?.stages){const training=document.createElement("div");training.className="tutorialTeaser";const th=document.createElement("b");th.textContent=uiText("FIELD SCHOOL · GUIDED TUTORIAL","新兵訓練 · 完整引導教學");const tp=document.createElement("p");tp.textContent=uiText(data.tutorial.stages.length+" lessons: command, deployment, orders, cover, reconnaissance, logistics, casualties and after-action reports.","共 "+data.tutorial.stages.length+" 個章節：指揮、部署、命令、掩護、偵察、補給、傷亡及戰後報告。");const ts=document.createElement("small");ts.textContent=localStorage.getItem("ironLineTutorialComplete")==="1"?uiText("FIELD SCHOOL COMPLETED · REPLAY ANYTIME","已完成新兵訓練 · 可隨時重溫"):uiText("GUIDED FIELD SCHOOL · 8 CHAPTERS","引導式新兵訓練 · 8 個章節");const launch=document.createElement("button");launch.className="go tutorialLaunch";launch.textContent=uiText("START GUIDED TUTORIAL →","開始完整引導教學 →");launch.onclick=openTutorial;training.append(th,tp,ts,launch);root.appendChild(training);}
}
function campMenu(){const C=campSave(),alive=C.roster.filter(r=>!r.dead),dead=C.roster.filter(r=>r.dead),hub=$("campaignMissions");renderCampaignCatalogue();const selected=selectedCampaignData();if(hub){hub.innerHTML="";(selected?.stages||[]).forEach((stage,i)=>{const b=document.createElement("button");b.className="missionCard";b.disabled=i>=C.n;b.innerHTML='<span class="missionNo">0'+(i+1)+'</span><span><b>'+stage.title+'</b><small>'+(i>=C.n?uiText("LOCKED · Complete the previous mission","未解鎖 · 完成上一項任務"):stage.focus)+' · '+'★'.repeat(C.stars[i]||0)+'☆'.repeat(3-(C.stars[i]||0))+'</small></span>';b.onclick=()=>{selectedMission=i;renderDifficulty();showScreen("difficultyScreen")};hub.appendChild(b)})}const summary=C.roster.length?uiText("PERSONNEL: ","人員：")+alive.length+uiText(" active · "," 現役 · ")+alive.filter(r=>r.xp>=2).length+uiText(" veterans · "," 老兵 · ")+dead.length+" KIA":uiText("No campaign personnel records yet. Your tactical group will be registered after its first deployment.","目前沒有戰役人事紀錄。首次部署後將建立分隊名冊。");const hubRoster=$("hubRoster"),roster=$("roster"),reset=$("creset");if(hubRoster)hubRoster.textContent=summary+(C.history&&C.history.length?"\n\n"+uiText("LAST ACTION: ","最近行動：")+C.history[C.history.length-1].result+" · "+C.history[C.history.length-1].mission:" ");if(roster)roster.textContent=summary;if(reset)reset.onclick=()=>{if(reset.dataset.arm){save.campaigns=save.campaigns||{};save.campaigns[campaignSaveKey()]=fresh();persist();delete reset.dataset.arm;reset.textContent=uiText("RESET CAMPAIGN","重設戰役");campMenu()}else{reset.dataset.arm="1";reset.textContent=uiText("TAP AGAIN TO CONFIRM RESET","再按一次確認重設")}}}
const CAMPAIGN_UNIT_TIERS=[["rifle","mg","eng","rpg"],["rifle","mg","eng","rpg","atgm","assault","recon","sniper","drone"],["rifle","assault","recon","sf","mg","eng","rpg","atgm","drone","sniper","ifv","tank"],["rifle","assault","recon","sf","mg","eng","rpg","atgm","drone","babayaga","hkvol","sniper","apc","ifv","tank2","tank","spg","tos"]];
function campaignUnitTier(key,faction,stage,templateUnits){const tier=CAMPAIGN_UNIT_TIERS[Math.min(Math.max(0,stage|0),CAMPAIGN_UNIT_TIERS.length-1)],side=SIDES[faction],legacyLimit=(key==="ukraine"||key==="taiwan")&&stage<3&&Array.isArray(templateUnits)?new Set(templateUnits):null;return tier.filter(k=>hasUnit(side,k)&&(!legacyLimit||legacyLimit.has(k)))}
function campaignFireTier(stage){return stage<=0?[0]:stage===1?[0,1]:[0,1,2]}
function campStart(i){const key=campaignKey(),campaign=selectedCampaignData(),stage=campaign?.stages?.[i],C=campSave(),D=DIFFICULTIES[selectedDifficulty]||DIFFICULTIES.regular,template=key==="taiwan"?TAIWAN_MIS[Math.min(i,2)]:key==="ukraine"?MIS[Math.min(i,2)]:MIS[2];if(!stage||!template){toast(uiText("This campaign stage is not available yet.","此戰役階段暫未能部署。"),1800);return}const runtimeId=key==="taiwan"||key==="ukraine"?Math.min(i,2):2,generic=selectedCampaignId!=="kyiv-2022"&&key!=="taiwan",base=Object.assign({},template,{name:stage.title,nameEn:stage.title,sub:campaign.period,subEn:campaign.period,brief:stage.briefing?.situation?.zh||stage.focus||template.brief,briefEn:stage.briefing?.situation?.en||stage.focus||template.briefEn,stars:stage.briefing?.objectives?.zh||(generic?["完成階段交戰","保存部隊及傷員","保留後續任務能力"]:template.stars),starsEn:stage.briefing?.objectives?.en||(generic?["Complete the stage engagement","Preserve personnel and casualties","Retain capacity for follow-on tasks"]:template.starsEn),sup:stage.supply??template.sup,inc:stage.income??template.inc}),M=Object.assign({},base,{id:runtimeId,stageIndex:i,sup:Math.round(base.sup*D.supply*1.30),inc:base.inc*D.income*1.20,weather:campaignWeather(key,i)});
 const pair=key==="israel-palestine"?{il:"ps",ps:"il"}:key==="iran-usa"?{ir:"us",us:"ir"}:null,playerKey=pair?(pair[selectedCampaignFaction]?selectedCampaignFaction:Object.keys(pair)[0]):key==="taiwan"?"tw":"ua",enemyKey=pair?pair[playerKey]:key==="taiwan"?"cn":"ru",playerData=Object.assign({},SIDES[playerKey],{veh:Object.assign({},SIDES[playerKey].veh)}),enemyData=Object.assign({},SIDES[enemyKey],{veh:Object.assign({},SIDES[enemyKey].veh)});if(generic){const economyScale=playerData.supplyScale||1;M.sup=Math.round(M.sup*economyScale);M.inc*=economyScale;}M.units=campaignUnitTier(key,playerKey,i,base.units);M.fires=campaignFireTier(i);
 if(key==="ukraine"){enemyData.short="VDV";enemyData.name="VDV";playerData.veh.ifv=[SIDES.ru.veh.ifv[0],uiText("Captured BMD-2","繳獲 BMD-2"),SIDES.ru.veh.ifv[2]];}
 const side=(k,D,dir,sup)=>({key:k,D,morale:100,sup,cd:{},up:{},xp:0,pts:0,dir,supplyScale:D.supplyScale||1});
 G={t:0,mode:"campaign",fowEnabled:true,campaignKey:key,campaignId:selectedCampaignId,campaignStage:i,weather:M.weather,me:0,theatre:key==="taiwan"?"taiwan":"donbas",camp:true,M,P:[side(playerKey,playerData,1,M.sup),side(enemyKey,enemyData,-1,0)],stats:[blankCombatStats(),blankCombatStats()],personnel:[],U:[],fx:[],shots:[],bombs:[],scars:[],armed:[null,null],sel:null,over:false,pause:false,wave:0,waveT:0,counter:false,uid:0,ai:3,cas:[],mines:[],blood:[],saved:[0,0],
  deploy:true,tutorial:selectedCampaignId==="kyiv-2022"&&i===0&&!localStorage.getItem("ironLineLiveTutorialComplete")?{active:true,step:0}:null,difficulty:selectedDifficulty,enemyScale:D.enemy,used:new Set(),recs:[],evac:[],helis:[],flags:[],helidown:0,recon:M.recon,flare:0,spawnX:undefined,medic:C.perks.includes("medic"),bmd:selectedCampaignId==="kyiv-2022"&&i===2&&C.bmd,intel:0};
 for(const p of C.perks){if(p==="ammo")G.P[0].sup+=250;else if(p!=="medic")G.P[0].up[p]=1}
 buildMap();layout();cam.y=0;cam.x=clampCam(i===0?75:i===1?95:55);
 hideScreens();$("end").style.display="none";$("hud").style.display="block";$("upg").style.display="none";$("dock2").style.display="none";$("pause").textContent="Pause";$("cbar").style.display="flex";
 $("fieldGuide").style.display=G.tutorial?.active?"block":"none";renderFieldGuide();$("n1").textContent=playerData.short||playerData.name.toUpperCase();$("n2").textContent=enemyData.short||enemyData.name.toUpperCase();drawFlag($("f1"),playerKey);drawFlag($("f2"),enemyKey);
 decks=[null,null];deck(0,$("cards"));setupEnemies();panel();cbar();
 toast(uiText("DEPLOYMENT PHASE: Select units → tap the map to position them. Press START when ready.","佈防階段：選擇部隊 → 點擊地圖部署。準備好後按「開戰」。"),4200);
 try{ac=ac||new AudioContext();ac.resume();window.IRON_LINE_AUDIO?.init()}catch(e){}}
/* ---- maps ---- */
function campMap(){
 const campaign=selectedCampaignData(),stage=campaign?.stages?.[G.campaignStage],legacy={"kyiv-2022":["hostomel","irpin","hangars","kyiv-outskirts"],"donbas-2022":["sievierodonetsk","lysychansk-crossings","siverskyi-donets"],"liberation-2022":["kharkiv","izyum-forest-road","kherson-riverfront"],"attrition-2023":["bakhmut","robotyne-belt","orikhiv-fields"],"eastern-front-2024-25":["avdiivka-urban","kursk-borderland","pokrovsk-railhub"],"taiwan-defence":["taoyuan-airport","taipei-city","danshui-beach","hong-kong","tiananmen-square"]};
 const list=legacy[G.campaignId]||legacy["kyiv-2022"],mapId=stage?.mapId||list[Math.min(G.campaignStage,list.length-1)],preset=MAP_PRESETS[mapId]||MAP_PRESETS.hostomel;
 G.mapId=mapId;G.map=mapId;G.mapTheme=mapThemeFor(mapId);G.M.mapId=mapId;
 const cov=(type,x,lane)=>G.covers.push({type,x,lane,id:G.covers.length});
 for(const [t,x,ls] of preset.rows)for(const l of ls)cov(t,x,+l);G.nextCover=G.covers.length;
 for(const x of preset.wires)for(let l=0;l<3;l++)if((l+x)%3!==1)G.wire.push({x,lane:l});
 const wreckSets=[[],[["t90",138,4],["leo",100,37],["t90",196,27]],[["t90",100,3],["leo",170,38],["t90",226,15]]],wrecks=wreckSets[Math.min(Math.max(0,G.campaignStage|0),wreckSets.length-1)]||[];
 for(const [v,x,y] of wrecks){const spr=VEH[v]?v:Object.keys(VEH)[0];G.fx.push({type:"wreck",veh:spr,x,y,dir:x%2?1:-1,t:1e9,smk:R()})}
}
/* ---- scenery ---- */
function paintCamp(){const out=window.IRON_LINE_CAMP_RENDERER.paintCampScene({G,X0,X1,S,SKY,DEPTH,viewH,cam,DPR,mk,rnd,poly,disc,crater,trench,stain,LANES,R,LEN,TAU});bg=out.bg;bgx=out.bgx;BGS=out.BGS;grain=out.grain;}
 /* ---- roster & persistent soldier identity ---- */
const PERSONALITIES=["family","veteran","young","cynic","patriot","joker","idealistic","quiet","medic","bookworm","musician","optimist","worrier","stoic","peacemaker","mechanic","dreamer","protector","hothead","storyteller","leader","homesick"];
const PERSONALITY_LABELS={family:"Family First",veteran:"Old Hand",young:"Young Recruit",cynic:"Cynic",patriot:"Patriot",joker:"Barracks Comedian",idealistic:"Idealist",quiet:"Quiet Professional",medic:"Caregiver",bookworm:"Bookworm",musician:"Musician",optimist:"Optimist",worrier:"Worrier",stoic:"Stoic",peacemaker:"Peacemaker",mechanic:"Fixer",dreamer:"Dreamer",protector:"Protector",hothead:"Hothead",storyteller:"Storyteller",leader:"Natural Leader",homesick:"Homesick"};
const LAST_WORDS=[
{en:"Mama…",zh:"媽媽……"},{en:"Tell them I tried.",zh:"告訴他們，我盡力了。"},{en:"War is hell.",zh:"戰爭就是地獄。"},{en:"Cherish your life.",zh:"珍惜生命。"},{en:"Grenade!",zh:"手榴彈！"},{en:"Take cover!",zh:"找掩護！"},{en:"Go. Don't wait for me.",zh:"走吧，不要等我。"},{en:"Tell my sister I love her.",zh:"告訴我妹妹，我愛她。"},{en:"I want to see the sea again.",zh:"我還想再看一次海。"},{en:"Keep the photograph.",zh:"留下那張照片。"},{en:"It's so cold…",zh:"好冷……"},{en:"I can't feel my hands.",zh:"我感覺不到雙手了。"},{en:"Keep moving!",zh:"繼續前進！"},{en:"We did our part.",zh:"我們已盡了本分。"},{en:"I was almost home.",zh:"我差一點就到家了。"},{en:"Tell her I love her.",zh:"告訴她，我愛她。"},{en:"Medic!",zh:"醫護兵！"},{en:"Take my radio…",zh:"拿走我的無線電……"},{en:"Not today…",zh:"今天還不是時候……"},{en:"I hope they remember us.",zh:"希望他們記得我們。"},{en:"Look after the others.",zh:"照顧好其他人。"},{en:"I don't want to die.",zh:"我不想死。"},{en:"See you on the other side.",zh:"我們彼岸再見。"},{en:"Tell Mum I was brave.",zh:"告訴媽媽，我很勇敢。"},{en:"Don't let them take the flag.",zh:"不要讓他們奪走旗幟。"},{en:"The radio is yours now.",zh:"無線電現在交給你。"},{en:"I should have called home.",zh:"我早該打電話回家。"},{en:"At least we got them out.",zh:"至少我們把他們救出去了。"},{en:"Remember the good days.",zh:"記住那些美好的日子。"},{en:"Just one more sunrise…",zh:"只想再看一次日出……"},{en:"I'm not ready.",zh:"我還未準備好。"},{en:"Tell my brother to finish school.",zh:"告訴我弟弟，一定要完成學業。"},{en:"It was an honour.",zh:"這是一份榮譽。"},{en:"Don't waste your life on revenge.",zh:"不要為了復仇浪費自己的人生。"},{en:"I can hear the birds.",zh:"我聽到鳥兒的聲音。"},{en:"This is not how I thought it would end.",zh:"我從沒想過會以這種方式結束。"}
];
LAST_WORDS.push(
{en:"I am still single…",zh:"我到死還是單身……"},{en:"Can my wife get the pension?",zh:"我老婆能領到撫卹金嗎？"},{en:"Tell my mum I paid the phone bill.",zh:"告訴我媽，我已經繳電話費了。"},{en:"I never got to use my annual leave.",zh:"我連年假都還沒放過。"},{en:"I was promised a promotion.",zh:"他們還答應過要升我職……"},{en:"Who is feeding my cat?",zh:"到底誰會餵我的貓？"},{en:"I left the stove on.",zh:"我出門前好像忘了關爐火。"},{en:"I still owe you twenty bucks.",zh:"我還欠你二十蚊……"},{en:"Delete my search history.",zh:"幫我刪掉搜尋紀錄。"},{en:"I should have bought the good boots.",zh:"早知道就買那雙好一點的靴。"},{en:"At least I don't have to do the paperwork.",zh:"至少不用再填那些文件了。"},{en:"Is it payday yet?",zh:"今天出糧了嗎？"},{en:"I wanted to retire by the beach.",zh:"我本來想在海邊退休。"},{en:"Tell the lads I called dibs on my locker.",zh:"告訴弟兄，我的儲物櫃先到先得。"},{en:"I never finished that game.",zh:"那款遊戲我還沒破關……"},{en:"My food delivery is outside.",zh:"我的外賣好像送到了……"},{en:"I was supposed to get married in June.",zh:"我原定六月結婚的。"},{en:"Please water the plants.",zh:"記得幫我淋花。"},{en:"I wanted one more cup of tea.",zh:"我還想再喝一杯茶。"},{en:"This is going to ruin my weekend.",zh:"這下整個週末都泡湯了。"},{en:"Tell my boss I'm not coming in Monday.",zh:"告訴老闆，星期一我不回去上班了。"},{en:"I never returned that library book.",zh:"我還沒把圖書館那本書還回去。"},{en:"Can someone cancel my subscription?",zh:"有人可以幫我取消訂閱嗎？"},{en:"I was saving that chocolate.",zh:"那塊朱古力我還留著……"},{en:"Don't let them use my good mug.",zh:"別讓他們用我的那個好杯子。"},{en:"I wanted to see the world.",zh:"我本來想去看看世界。"},{en:"Tell my brother he was right. Just once.",zh:"告訴我弟弟，這次算他對……就這一次。"},{en:"I forgot my password.",zh:"我忘記密碼了。"},{en:"Who gets my gaming account?",zh:"我的遊戲帳號要交給誰？"},{en:"I was promised better coffee.",zh:"他們明明答應過會有好咖啡。"},{en:"I never got my refund.",zh:"我的退款還沒到帳。"},{en:"Tell the cook the soup was excellent.",zh:"告訴廚師，今天的湯真的很好喝。"},{en:"I hope the dog understands.",zh:"希望那隻狗會明白。"},{en:"Don't make a statue of me. Fix the roads.",zh:"別替我立雕像，去修好道路吧。"},{en:"War is hell. The paperwork is worse.",zh:"戰爭是地獄，文書工作更是。"},{en:"I can't believe I queued for that.",zh:"我真不敢相信自己為那個排過隊。"},{en:"Tell them I want the last dumpling.",zh:"告訴他們，最後一顆餃子是我的。"},{en:"I regret nothing. Except that haircut.",zh:"我沒有遺憾……除了那個髮型。"},{en:"I should have brought snacks.",zh:"早知道就帶點零食。"},{en:"Don't let the lieutenant sing.",zh:"千萬別讓中尉唱歌。"},{en:"I want a refund on this war.",zh:"這場戰爭可以退款嗎？"},{en:"Somebody finish my noodles.",zh:"誰來幫我吃完那碗麵。"},{en:"I forgot to feed the goldfish.",zh:"我忘了餵金魚。"},{en:"I was promised a quiet posting.",zh:"他們說過會派我去安靜的地方。"},{en:"Can I get hazard pay for this?",zh:"這種工作有危險津貼嗎？"},{en:"Well, this is awkward.",zh:"嗯，這下有點尷尬。"},{en:"Tell them I was funny.",zh:"告訴他們，我其實很有趣。"},{en:"I was saving that joke for later.",zh:"那個笑話我本來想留到之後才講。"},{en:"I want my deposit back.",zh:"我想拿回押金……"},{en:"At least the rent stops here.",zh:"至少不用再交租了。"},{en:"I should have read the instructions.",zh:"我早該看清楚說明書。"},{en:"I was just about to eat.",zh:"我正準備開飯……"},{en:"Keep the change.",zh:"不用找了……"}
);
function soldierSeed(r){const value=String(r?.id??r?.name??"soldier");let h=2166136261;for(let i=0;i<value.length;i++)h=Math.imul(h^value.charCodeAt(i),16777619);return h>>>0}
function soldierServiceYear(r){if(Number.isFinite(r?.serviceYear))return r.serviceYear;const id=String(r?.campaignId||r?.battleId||"");if(/taiwan/i.test(id))return 2030;const match=id.match(/20\d{2}/);return match?Number(match[0]):(r?.custom?new Date().getFullYear():2026)}
function serviceYearForGame(){if(G?.campaignKey==="taiwan")return 2030;const id=String(G?.campaignId||"");const match=id.match(/20\d{2}/);return match?Number(match[0]):new Date().getFullYear()}
function soldierAge(r){return Math.max(0,soldierServiceYear(r)-(Number(r?.birthYear)||soldierServiceYear(r)))}
function personalityLabel(r){return PERSONALITY_LABELS[r?.personality]||"Soldier"}
function assignLastWords(r){if(!r||r.lastWords)return r?.lastWords||null;const phrase=LAST_WORDS[soldierSeed(r)%LAST_WORDS.length]||LAST_WORDS[0];r.lastWords={en:phrase.en,zh:phrase.zh};return r.lastWords}
function ensureSoldierRecord(r){if(!r.personality)r.personality=PERSONALITIES[soldierSeed(r)%PERSONALITIES.length];if(!r.serviceYear)r.serviceYear=soldierServiceYear(r);if(!r.sex)r.sex=soldierSeed(r)%100<72?"Male":"Female";if(!Number.isFinite(r.birthYear))r.birthYear=r.serviceYear-(18+(soldierSeed(r)%28));r.age=r.serviceYear-r.birthYear;if(!r.memory)r.memory={deployments:0,survived:0,wounds:0,kia:0,comradesLost:0,lastMission:-1,lastOutcome:""};if(r.dead&&!r.lastWords)assignLastWords(r);return r}
function lastWordsText(r){const q=r?.lastWords;if(!q)return "";return uiText(q.en||"No final words were recorded.",q.zh||"沒有留下最後說話。")}
function enlistCustom(u){G.recs=G.recs||[];G.used=G.used||new Set();save.customPersonnel=Array.isArray(save.customPersonnel)?save.customPersonnel:[];const id=save.customPersonnelNextId++,taken=new Set(save.customPersonnel.map(r=>r.name)),base=nationalSoldierName(G.P[u.p].key,id,taken),name=taken.has(base)?base+" "+id:base,r={id:"custom-"+id,name,k:u.k,slot:0,xp:0,rest:0,dead:false,custom:true,faction:G.P[u.p].key,unitKey:u.k,battleId:G.battleId,battleLabel:(MAP_PRESETS[G.map]?.name||THEATRES[G.theatre]?.name||"Free Battle"),serviceYear:serviceYearForGame()};ensureSoldierRecord(r);G.recs.push(r);G.used.add(r.id);const m=u.m[0];if(m){m.rid=r.id;m.personality=r.personality;m.label=r.name+" ("+m.label+")"}return r}
function saveCustomBattleRecords(game,winner){
 if(!game?.custom)return;const records=game.recs||[];if(!records.length)return;
 save.customPersonnel=Array.isArray(save.customPersonnel)?save.customPersonnel:[];save.customMvpRecords=Array.isArray(save.customMvpRecords)?save.customMvpRecords:[];
 const matchId=game.battleId||("custom-"+Date.now()),date=new Date().toISOString(),label=MAP_PRESETS[game.map]?.name||THEATRES[game.theatre]?.name||"Free Battle";
 const byId=new Map((game.personnel||[]).filter(m=>m.rid).map(m=>[m.rid,m])),casualtyById=new Map((game.cas||[]).filter(c=>c.m?.rid&&!c.gone).map(c=>[c.m.rid,c])),savedIds=new Set(save.customPersonnel.map(r=>r.id));
 for(const r of records){const m=byId.get(r.id);ensureSoldierRecord(r);r.battleId=matchId;r.battleLabel=label;r.lastBattleDate=date;r.serviceYear=serviceYearForGame();r.age=soldierAge(r);r.memory.deployments=(r.memory.deployments||0)+1;r.memory.lastMission=matchId;
  if(m?.lastOutcome==="KIA"){r.dead=true;r.rest=0;r.memory.kia=(r.memory.kia||0)+1;r.memory.lastOutcome="KIA";assignLastWords(r)}
  else if(m?.lastOutcome==="WIA / EVACUATED"||(m&&m.hp<=0)){r.dead=false;r.rest=1;r.memory.wounds=(r.memory.wounds||0)+1;r.memory.lastOutcome=m?.lastOutcome||"WIA / RECOVERING"}
  else{r.dead=false;r.rest=0;r.memory.survived=(r.memory.survived||0)+1;r.memory.lastOutcome="SURVIVED";if(m?.lastOutcome==="RETURNED TO DUTY")r.memory.wounds=(r.memory.wounds||0)+1}
  if(casualtyById.has(r.id)&&!r.dead){r.rest=1;r.memory.lastOutcome="WIA / RECOVERING"}
  if(!savedIds.has(r.id)){save.customPersonnel.push(r);savedIds.add(r.id)}
 }
 const candidates=(game.personnel||[]).filter(m=>m.rid&&m.combatStats&&(game.mode==="pvp"||m.combatOwner===game.me)).map(m=>({m,score:(m.combatStats.kills||0)*100+(m.combatStats.vehicleKills||0)*180+(m.combatStats.damage||0)*.12})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
 candidates.forEach((x,rank)=>{const m=x.m,r=records.find(q=>q.id===m.rid);if(!r)return;save.customMvpRecords.push({soldierId:r.id,name:r.name,unit:m.squadKind||r.k||"rifle",faction:r.faction||game.P[m.combatOwner]?.key||"ua",sex:r.sex||"Unknown",birthYear:r.birthYear||null,age:soldierAge(r),lastWords:r.lastWords||null,kills:m.combatStats.kills||0,vehicleKills:m.combatStats.vehicleKills||0,damage:Math.round(m.combatStats.damage||0),rank:rank+1,mission:label,campaignLabel:"CUSTOM BATTLE · "+label,battleId:matchId,result:game.P[winner]?.D?.name?game.P[winner].D.name+" victory":"Battle concluded",date})});
 save.customPersonnel=save.customPersonnel.slice(-300);save.customMvpRecords=save.customMvpRecords.slice(-100);
}

const UNIT_DEVELOPMENT=window.IRON_LINE_UNIT_DEVELOPMENT;
const UNIT_KEYS=Object.keys(UNIT_DEVELOPMENT);

function unitRecord(C,k){C.units=C.units||{};if(k==="atgm"&&!C.units.atgm&&C.units.at)C.units.atgm=C.units.at;return C.units[k]||(C.units[k]={level:1,xp:0,upgrades:[]})}
function unitBonus(C,k){const r=unitRecord(C,k),u=new Set(r.upgrades||[]),lv=r.level||1,major=["combatRig","tripodKit","breachKit","opticKit","payloadKit","ghillieKit","sightKit","payloadRig","commsKit","thermalSight"].some(x=>u.has(x));return {level:lv,acc:(["marksmanship","gunner","missileDrill","flightSchool","observation","warheadDrill","nightFlight","fieldObservation","crewDrill","thermalSight"].some(x=>u.has(x))?.05:0)+(["missileDrill","observation","warheadDrill"].some(x=>u.has(x))?.01:0)+(lv>=5?.03:0),rate:["sustained","displaceDrill","secureLink","batteryCoord"].some(x=>u.has(x))?.08:0,nerve:(["fireteam","fieldcraft","reloadDrill","precision","displaceDrill","spotterDrill"].some(x=>u.has(x))?.12:0)+(lv>=4?.05:0),damage:(["dataLink","secureLink","batteryCoord"].some(x=>u.has(x))?.08:0)+(lv>=5?.03:0),work:u.has("minecraft")?.25:0,kit:major||lv>=5?2:(lv>=4?1:0)}}
function ensureSoldierRecord(r){if(!r)return r;if(!r.personality)r.personality=PERSONALITIES[soldierSeed(r)%PERSONALITIES.length];if(!r.serviceYear)r.serviceYear=soldierServiceYear(r);if(!r.sex)r.sex=soldierSeed(r)%100<72?"Male":"Female";if(!Number.isFinite(r.birthYear))r.birthYear=r.serviceYear-(18+(soldierSeed(r)%28));r.age=r.serviceYear-r.birthYear;if(r.faction&&r.faction!=="ua"&&NAMES.includes(r.name)){const roster=G?.camp?campSave().roster:[],taken=new Set([...(G?.recs||[]),...roster].filter(q=>q!==r&&q.faction===r.faction).map(q=>q.name));r.name=nationalSoldierName(r.faction,r.id,taken)}if(!r.memory)r.memory={deployments:0,survived:0,wounds:0,kia:0,comradesLost:0,lastMission:-1,lastOutcome:""};if(r.dead&&!r.lastWords)assignLastWords(r);return r}
function enlist(u){const C=campSave();u.m.forEach((m,i)=>{if(m.veh)return;let r=C.roster.concat(G.recs).find(r=>!r.dead&&!r.rest&&r.k===u.k&&r.slot===i&&!G.used.has(r.id));
 if(!r){const id=C.nid++,taken=new Set(C.roster.concat(G.recs).map(q=>q.name));let name=nationalSoldierName(G.P[u.p].key,id,taken);if(taken.has(name))name=name+" "+id;r={id,name,k:u.k,slot:i,xp:0,rest:0,dead:false,faction:G.P[u.p].key,campaignId:G.campaignId,unitKey:u.k,serviceYear:serviceYearForGame()};G.recs.push(r)}
 r.faction=r.faction||G.P[u.p].key;r.campaignId=r.campaignId||G.campaignId;r.unitKey=r.unitKey||u.k;r.serviceYear=serviceYearForGame();ensureSoldierRecord(r);
 const ub=unitBonus(C,u.k);G.used.add(r.id);m.rid=r.id;m.personality=r.personality;m.unitLevel=ub.level;m.unitAcc=ub.acc;m.unitRate=ub.rate;m.unitNerve=ub.nerve;m.unitDamage=ub.damage;m.unitWork=ub.work;m.kitTier=ub.kit;m.memoryNerve=clamp(1+Math.min(.10,r.xp*.025)-Math.min(.18,r.memory.comradesLost*.025)-Math.min(.08,r.memory.wounds*.04),.72,1.1);if(r.xp>=2){m.hp=m.max=54}m.label=(r.xp>=2?"★":"")+r.name+"（"+m.label+"）"})}
/* ---- enemies & flow ---- */
function foe(k,lane,x,hold,attack){const u=spawn(1,k,lane,true,x);if(!u)return null;if(G.enemyScale&&G.enemyScale!==1)u.m.forEach(m=>{m.hp*=G.enemyScale;m.max*=G.enemyScale});u.m.forEach((m,j)=>{const q=slot(u,m,j);m.x=q.x;m.y=q.y});if(hold){u.order="hold";const c=G.covers.find(c=>c.lane===lane&&Math.abs(c.x-x)<5);if(c&&!u.K.armor)dig(u,c)}u.attack=!!attack;return u}
function setupEnemies(){const i=G.M.id;
 if(G.campaignKey==="israel-palestine"||G.campaignKey==="iran-usa"){const stage=G.campaignStage||0;const sets=[["rifle","mg","rifle","rpg"],["rifle","rifle","mg","sniper","ifv"],["rifle","mg","rpg","rifle","ifv"],["rifle","eng","mg","rifle","sniper"],["rifle","mg","ifv","rifle"]];sets[Math.min(stage,4)].forEach((k,j)=>{if(hasUnit(G.P[1].D,k))foe(k,j%3,82+j*30,true)});if(stage>=2&&hasUnit(G.P[1].D,"atgm"))foe("atgm",1,202,true);if(stage===4&&hasUnit(G.P[1].D,"tank"))foe("tank",2,222,true);return;}
 if(G.campaignKey==="taiwan"){
  if(i===1&&G.campaignStage===0){G.flags=[{x:112,p:0},{x:164,p:0},{x:212,p:0}];G.limit=480;foe("rifle",0,110,1);foe("mg",1,116,1);foe("rpg",2,120,1);foe("rifle",0,162,1);foe("atgm",1,168,1);foe("ifv",2,178,1);foe("rifle",0,210,1);foe("mg",1,216,1);foe("tank",2,224,1);}
  else if(i===1){G.flags=[{x:116,p:0},{x:166,p:0},{x:216,p:0}];G.limit=480;foe("rifle",0,112,1);foe("mg",1,118,1);foe("drone",2,124,1);foe("rifle",0,164,1);foe("atgm",1,170,1);foe("ifv",2,180,1);foe("sniper",0,210,1);foe("mg",1,216,1);foe("tank",2,224,1);foe("drone",1,232,1);}
  else if(i===2){foe("rifle",0,88,1);foe("mg",2,112,1);foe("atgm",1,122,1);foe("rifle",0,148,1);foe("sniper",2,164,1);foe("ifv",1,184,1);foe("drone",0,204,1);foe("tank",2,218,1);}
  return;
 }
 if(i===1){G.flags=[{x:120,p:0},{x:170,p:0},{x:214,p:0}];G.limit=480;
  // Three fictionalised crossing approaches: layered defenders, interlocking MG fire and a mobile reserve.
  foe("rifle",0,116,1);foe("mg",1,120,1);foe("rifle",2,124,1);
  foe("mg",0,166,1);foe("at",1,172,1);foe("rifle",2,176,1);foe("ifv",1,188,1);
  foe("rifle",0,210,1);foe("mg",1,214,1);foe("rifle",2,218,1);foe("sniper",0,232,1);foe("ifv",2,234,1)}
 if(i===2){foe("rifle",0,84,1);foe("mg",2,108,1);foe("rifle",1,108,1);foe("rifle",0,140,1);foe("sniper",2,158,1);foe("mg",1,178,1);foe("rifle",2,198,1);foe("ifv",1,208,1);foe("at",0,216,1);foe("rifle",1,236,1);foe("mg",2,236,1)}}
const H_=(x,lane,squads)=>({x,lane,squads});
const WAVES=[{t:6,heli:[H_(128,1,["rifle"])],ground:[["rifle",2]]},
 {t:50,heli:[H_(116,2,["rifle","mg"])],ground:[["rifle",1]],strafe:0},
 {t:100,heli:[H_(46,0,["rifle"]),H_(134,2,["at"])],ground:[["rifle",1],["eng",1],["mg",0],["rifle",2]],strafe:1},
 {t:155,heli:[H_(122,0,["rifle"]),H_(122,2,["rifle"]),H_(56,1,["mg"])],ground:[["ifv",1],["rifle",2],["ifv",0],["rifle",1],["mg",2]],strafe:2}];
function launch(w){if(G.campaignId==="kyiv-2022"){const seen=new Set();w.heli.forEach((h,j)=>{const key=h.x+":"+h.lane;if(seen.has(key))return;seen.add(key);G.helis.push(Object.assign({id:"mi8-"+G.wave+"-"+j,px:LEN+30+j*26,t:0,done:false,hover:0,down:false},h))})}
 (w.ground||[]).forEach(([k,l],j)=>foe(k,l,LEN-18-j*7,false,true));
 if(G.campaignId==="kyiv-2022"&&w.strafe!==undefined){for(let s=0;s<5;s++)G.bombs.push({x:68+s*5,y:LANES[w.strafe],t:4+s*.25,r:3.2,d:55,p:1});toast(uiText("MI-8 ROCKET ATTACK! WATCH FOR THE RED IMPACT ZONE","Mi-8 火箭攻擊！留意紅色攻擊區域"),2200)}else if(G.campaignId==="kyiv-2022")toast(uiText("HELICOPTER! VDV AIR ASSAULT INBOUND","直升機！VDV 正在空降"),2200);else toast(uiText("ENEMY GROUND ASSAULT INBOUND","敵軍地面攻勢即將到達"),2200)}
function campBot(dt){for(const u of G.U){if(u.p!==1||!u.attack||!u.cover)continue;u.botT-=dt;if(u.botT<=0)advance(u)}}
function campStep(dt){const M=G.M,me=G.P[0],i=M.id;G.P[1].morale=Math.max(G.P[1].morale,5);G.flare=Math.max(0,G.flare-dt);G.intel=Math.max(0,G.intel-dt);
 const mine=G.U.filter(u=>u.p===0),foes=G.U.filter(u=>u.p===1);
 for(const u of mine)if(u.x>=LEN-3&&u.order==="adv"){u.order="hold";u.x=LEN-3}
 for(const u of foes){if(!u.seen&&(G.flare>0||u.m.some(m=>m.flash>0||mine.some(o=>Math.abs(o.x-m.x)<(o.k==="drone"||o.k==="sniper"?55:40)))))u.seen=true}
 for(const h of (G.helis||[])){if(h.down){h.t+=dt;continue}const tx=h.x;
  if(!h.done){h.px=Math.max(tx,h.px-34*dt);if(h.px<=tx){h.hover+=dt;if(h.hover>2){h.squads.forEach((k,j)=>foe(k,(h.lane+j)%3,h.x+j*4,false,true));h.done=true}}}else h.px+=40*dt;
  if(R()<dt*2)snd(90,.12,.12)}
 G.helis=(G.helis||[]).filter(h=>h.down?h.t<.1:!(h.done&&h.px>LEN+50));
 if(i===0){const w=WAVES[G.wave];if(w){G.waveT+=dt;if(G.waveT>=w.t||(G.wave>0&&!foes.length&&!(G.helis||[]).some(h=>!h.done)&&w.t-G.waveT>6)){G.waveT=w.t;G.wave++;launch(w)}}
  else if(!foes.length&&!(G.helis||[]).some(h=>!h.done))finish(0)}
 if(i===1){const f=G.flags.find(f=>f.p<1);G.limit-=dt;
  if(!f)finish(0);else{const near=(u,d)=>!u.K.armor&&u.m.some(m=>Math.abs(m.x-f.x)<d);const a=mine.some(u=>near(u,9)),b=foes.some(u=>u.m.some(m=>Math.abs(m.x-f.x)<14));
   if(a&&!b){f.p+=dt/5;if(f.p>=1){f.p=1;me.sup+=300;me.morale=Math.min(100,me.morale+15);G.spawnX=f.x-20;const n=G.flags.indexOf(f);toast(uiText("OBJECTIVE "+(n+1)+" RECAPTURED! REINFORCEMENT POINT ADVANCED","已奪回據點 "+(n+1)+"！增援部署點前移"),2600);
     if(n<2){["rifle","rifle","mg"].forEach((k,j)=>foe(k,j,LEN-14-j*5,false,true));if(n){foe("ifv",1,LEN-8,false,true);foe("rifle",1,LEN-30,false,true)}G.bombs.push({x:f.x-4,y:LANES[1],t:6,r:9,d:150,p:1});toast(uiText("COUNTERATTACK AT THE APPROACH! HOLD YOUR GROUND","接近地帶遭到反撲！守住陣地"),2600)}}}
   if(G.limit<=0){toast(uiText("RUSSIAN GROUND COLUMN HAS ARRIVED","俄軍地面縱隊已抵達"),2500);finish(1)}}}
 if(i===2){if(!foes.length)finish(0);
  if(G.t>70&&!G.patrol){G.patrol=1;let n=0;for(const u of foes)if(u.k==="rifle"&&n++<2){u.attack=true;u.botT=1;if(!u.cover)u.order="adv"}toast(uiText("ENEMY PATROL APPROACHING…","敵軍巡邏隊正在接近……"),2200)}}
 if(!G.over&&!mine.length&&me.sup<100&&!G.cas.some(c=>c.p===0))finish(1)}
/* ---- deploy, buttons ---- */
function deployAt(k,wx,wy){const lane=LANES.reduce((b,y,j)=>Math.abs(y-wy)<Math.abs(LANES[b]-wy)?j:b,0),x=clamp(wx,6,G.M.deploy);G.P[0].cd[k]=0;
 const u=spawn(0,k,lane,false,x);if(!u)return false;G.P[0].cd[k]=0;u.order="hold";
 const c=!u.K.armor&&G.covers.filter(c=>c.lane===lane&&Math.abs(c.x-x)<7&&!G.U.some(o=>o!==u&&o.p===0&&o.cover===c)).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];
 if(c&&G.U.filter(o=>o!==u&&o.p===0&&o.cover===c).length<2)dig(u,c);u.m.forEach((m,j)=>{const q=slot(u,m,j);m.x=q.x;m.y=q.y});u.playerDeployed=true;G.sel=u.id;panel();cbar();return true}
function instantWork(u){const j=u.dig||u.lay;if(j){j.t=j.need;work(u,0)}}
function resetCampaignDeployment(){if(!G?.camp||!G.deploy)return false;const removed=G.U.filter(u=>u.p===0&&u.playerDeployed);if(!removed.length)return false;let refund=0;const ids=new Set(),members=new Set();for(const u of removed){refund+=u.supplyPaid||0;for(const m of u.m){if(m.rid)ids.add(m.rid);members.add(m)}}G.U=G.U.filter(u=>!removed.includes(u));G.personnel=(G.personnel||[]).filter(m=>!members.has(m));G.recs=(G.recs||[]).filter(r=>!ids.has(r.id));ids.forEach(id=>G.used.delete(id));for(const u of removed)G.P[0].cd[u.k]=0;G.P[0].sup+=refund;G.sel=null;deck(0,$("cards"));panel();toast(uiText("DEPLOYMENT RESET · SUPPLIES REFUNDED","已重設部署 · 補給已退還"),1800);return true}
function cbar(){const el=$("cbar");el.innerHTML="";if(!G||!G.camp)return;const btn=(t,f,off,hot)=>{const b=document.createElement("button");b.textContent=t;b.disabled=!!off;if(hot)b.className="hot";b.onclick=()=>{f();cbar()};el.appendChild(b)};
 if(G.deploy)btn(uiText("START ▶","開戰 ▶"),()=>{G.deploy=false;fieldGuideEvent("start");toast(G.M.id===0?uiText("HOLD THE RUNWAY!","守住跑道！"):uiText("ADVANCE! PRESS ALL GO OR ISSUE ORDERS TO EACH UNIT","前進！按「全線推進」或逐隊下達命令"),2600)},false,true);
  if(G.deploy&&G.U.some(u=>u.p===0&&u.playerDeployed))btn(uiText("RESET DEPLOYMENT","重設部署"),resetCampaignDeployment);
 if(G.M.id===2)btn(uiText("FLARE ","照明彈 ")+G.recon,()=>{G.recon--;G.flare=9;toast(uiText("FLARE DEPLOYED","已發射照明彈"),900)},!G.recon||G.deploy);
 else btn(uiText("RECON ","偵察 ")+G.recon,()=>{G.recon--;G.intel=14;fieldGuideEvent("recon");const w=WAVES[G.wave];if(G.M.id===0&&w){toast(uiText("NEXT WAVE: ","下一波：")+w.heli.map(h=>uiText("HELICOPTER → LANE ","直升機→第")+(h.lane+1)+(h.x<70?uiText(" (REAR!)","路（後方！）"):" lane")).concat((w.ground||[]).map(g=>uiText(g[0]==="ifv"?"IFV → LANE ":"INFANTRY → LANE ",g[0]==="ifv"?"步戰車→第":"步兵→第")+(g[1]+1)+" lane"),w.strafe!==undefined?[uiText("MI-8 ROCKET ATTACK LANE ","Mi-8 火箭攻擊第")+(w.strafe+1)]:[]).join(" · "),6000)}else{const f=G.flags.find(f=>f.p<1);if(f)toast(uiText("NEARBY OBJECTIVES: ","目標附近：")+G.U.filter(u=>u.p===1&&Math.abs(u.x-f.x)<22).map(u=>unitDisplayName(G.P[1].D,u.k)+uiText(" (LANE ","（第")+(u.lane+1)+uiText(")","路）")).join(", "),6000)}},!G.recon||(G.M.id===0&&!WAVES[G.wave]));
 if(G.weather){const badge=document.createElement("span");badge.className="campaignWeather";badge.textContent=uiText("WEATHER · "+G.weather.label,"天氣 · "+G.weather.labelZh);el.appendChild(badge)}
  if(G.tutorial?.active){placeFieldGuide();highlightFieldGuideTarget()}
 }
/* ---- overlay ---- */
let dark=null;
function campOverlay(){if(!G.camp)return;
 for(const f of G.flags){const x=sx(f.x),y=sy(3);limb(cx,[x,y+S*3,x,y-S*5],3,"#2a2a22");poly(cx,[x,y-S*5,x+S*4,y-S*4,x,y-S*2.8],f.p>=1?"#3f8fe8":"#e3b94f");cx.fillStyle="#0008";cx.fillRect(x-S*3,y+S*3.4,S*6,5);cx.fillStyle="#54a8ff";cx.fillRect(x-S*3,y+S*3.4,S*6*f.p,5);
  cx.strokeStyle="#e3b94f55";cx.setLineDash([4,8]);cx.beginPath();cx.moveTo(x,y+S*5);cx.lineTo(x,sy(DEPTH));cx.stroke();cx.setLineDash([])}
 for(const h of (G.helis||[])){if(h.down)continue;const x=sx(h.px),y=sy(LANES[h.lane])-U*(h.done?17:h.px>h.x?15:11),u=U*.9;if(x<-u*14||x>W+u*14)continue;cx.save();cx.translate(x,y+Math.sin(G.t*4+h.x)*2);cx.scale(h.done?-1:1,1);cx.strokeStyle="#15170f";cx.lineWidth=1.3;
  poly(cx,[-7*u,0,-5*u,-2.4*u,3*u,-2.4*u,5*u,-u,13*u,-1.4*u,14*u,-4*u,15*u,-4*u,14.6*u,0,4*u,1.6*u,-5*u,1.8*u],"#4a5236");disc(cx,-5*u,-.6*u,1.2*u,"#8fb0bc");cx.fillStyle="#c9231a";cx.fillRect(u,-1.2*u,1.4*u,1.4*u);
  cx.strokeStyle="#111c";cx.lineWidth=2;const s=Math.cos(G.t*38);cx.beginPath();cx.moveTo(-11*u*s,-3.2*u);cx.lineTo(11*u*s,-3.2*u);cx.moveTo(14.6*u-2.5*u*s,-4*u);cx.lineTo(14.6*u+2.5*u*s,-4*u);cx.stroke();cx.restore();
  if(!h.done&&h.px<=h.x+.1){cx.strokeStyle="#ddd8";cx.lineWidth=1;cx.beginPath();cx.moveTo(x,y+u);cx.lineTo(x,sy(LANES[h.lane]));cx.stroke()}}
 if(G.intel>0&&G.M.id===0){const w=WAVES[G.wave];if(w)for(const h of w.heli){const x=sx(h.x),y=sy(LANES[h.lane]);cx.strokeStyle="#ff5a3a";cx.lineWidth=2;cx.setLineDash([5,4]);cx.beginPath();cx.ellipse(x,y,S*5,S*2.4,0,0,TAU);cx.stroke();cx.setLineDash([])}}
 if(G.M.night){const dw=Math.ceil(W/3),dh=Math.ceil(H/3);if(!dark||dark.width!==dw||dark.height!==dh)dark=mk(dw,dh);const d=dark.getContext("2d");d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation="source-over";d.clearRect(0,0,dw,dh);d.fillStyle=G.flare>0?"#02061633":"#02061688";d.fillRect(0,0,dw,dh);d.scale(1/3,1/3);d.globalCompositeOperation="destination-out";
  const lamp=(x,y,rad,a)=>{if(x<-rad||x>W+rad)return;const g=d.createRadialGradient(x,y,2,x,y,rad);g.addColorStop(0,"rgba(0,0,0,"+a+")");g.addColorStop(1,"#0000");d.fillStyle=g;d.fillRect(x-rad,y-rad,rad*2,rad*2)};
  for(const u of G.U)if(u.p===0)lamp(sx(u.x),sy(LANES[u.lane])-U*2,S*22,1);
  for(const f of G.fx){if(f.type==="wreck")lamp(sx(f.x),sy(f.y)-U*2,S*(14+Math.sin(G.t*9+f.x)),.85);else if(f.type==="flash")lamp(sx(f.x),sy(f.y),S*f.s*1.6,1)}
  for(const s of G.shots)if(s.t>=0&&s.t<.12)lamp(sx(s.x0),sy(s.y0),S*9,.8);
  for(const x of[70,132,204])lamp(sx(x),sy(0)-SKY*.3,S*22+Math.sin(G.t*7+x)*S,.8);
  cx.drawImage(dark,0,0,W,H);cx.globalCompositeOperation="lighter";for(const x of[70,132,204]){const X=sx(x+8),Y=sy(0)-SKY*.18,rad=S*(9+Math.sin(G.t*11+x));if(X<-rad||X>W+rad)continue;const g=cx.createRadialGradient(X,Y,1,X,Y,rad);g.addColorStop(0,"#ffb34acc");g.addColorStop(.35,"#d5521a55");g.addColorStop(1,"#0000");cx.fillStyle=g;cx.fillRect(X-rad,Y-rad,rad*2,rad*2);if(!G.pause&&R()<.08)smoke(x+8+(R()-.5)*4,1,4,2.2,3,"#1a1714",2)}cx.globalCompositeOperation="source-over"}}
function combatReportHTML(game){
 const t=(en,zh)=>uiText(en,zh),stats=game.stats||[blankCombatStats(),blankCombatStats()],sides=game.P||[];
 const number=v=>Math.max(0,Math.round(v||0)),rows=stats.map((s,i)=>{
  const kia=number(s.kia),wounded=Math.max(0,number(s.wounded)-kia),committed=number(s.personnelCommitted),survivors=Math.max(0,committed-kia-wounded);
  return {side:sides[i]?.D?.name||("SIDE "+(i+1)),committed,kia,wounded,evacuated:number(s.evacuated),returned:number(s.returned),survivors,vehiclesLost:number(s.vehiclesLost),vehiclesDestroyed:number(s.vehiclesDestroyed),artillery:number(s.artilleryCalls),squads:number(s.squadsDeployed),vehicles:number(s.vehiclesDeployed),damage:number(s.damageDealt)};
 });
 const table='<div class="aarTableWrap"><table class="aarTable"><thead><tr><th>'+t('FORCE','部隊')+'</th><th>'+t('PERSONNEL','人員')+'</th><th>'+t('SQUADS','分隊')+'</th><th>'+t('AFV','裝甲車投入')+'</th><th>'+t('KIA','陣亡')+'</th><th>'+t('WIA','受傷')+'</th><th>'+t('EVAC','後送')+'</th><th>'+t('SURVIVED','無傷生還')+'</th><th>'+t('AFV LOST','裝甲車損失')+'</th><th>'+t('ARTY','炮火')+'</th><th>'+t('DAMAGE','傷害')+'</th></tr></thead><tbody>'+rows.map(r=>'<tr><th>'+r.side+'</th><td>'+r.committed+'</td><td>'+r.squads+'</td><td>'+r.vehicles+'</td><td class="aarBad">'+r.kia+'</td><td class="aarWarn">'+r.wounded+'</td><td>'+r.evacuated+'</td><td>'+r.survivors+'</td><td>'+r.vehiclesLost+'</td><td>'+r.artillery+'</td><td>'+Math.round(r.damage)+'</td></tr>').join('')+'</tbody></table></div>';
 const personnel=(game.personnel||[]).filter(m=>m.combatStats).map(m=>({m,score:m.combatStats.kills*100+m.combatStats.vehicleKills*180+m.combatStats.damage*.12})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
 const mvp=personnel.length?personnel.map((x,i)=>'<article class="mvpCard"><small>'+t('MVP #','MVP 第 ')+(i+1)+' · '+String(x.m.combatSide||'').replace(/</g,'&lt;')+'</small><b><span class="unitTypeMark" aria-label="'+String(x.m.squadKind||'rifle')+' unit">'+unitTypeMark(x.m.squadKind||'rifle')+'</span> '+String(x.m.combatName||x.m.label||'Unknown').replace(/</g,'&lt;')+'</b><span>'+unitDisplayName(game.P[x.m.combatOwner]?.D,x.m.squadKind||'rifle')+' · '+t('KILLS','擊殺')+' '+x.m.combatStats.kills+' · '+t('VEHICLES','裝甲車')+' '+x.m.combatStats.vehicleKills+' · '+t('DAMAGE','傷害')+' '+Math.round(x.m.combatStats.damage)+'</span></article>').join(''):'<p class="aarMuted">'+t('No individual confirmed kills recorded. Support, suppression and survival still matter.','未有可確認的個人擊殺紀錄；支援、壓制及生還同樣重要。')+'</p>';
 const duration=number(game.t),time=Math.floor(duration/60)+'m '+String(duration%60).padStart(2,'0')+'s';
 const meta='<div class="aarGrid"><div><small>'+t('BATTLE DURATION','作戰時間')+'</small><b>'+time+'</b></div><div><small>'+t('MAP','戰場')+'</small><b>'+((MAP_PRESETS[game.map]?.name)||t('Campaign theatre','戰役戰場'))+'</b></div><div><small>'+t('SQUADS DEPLOYED','投入分隊')+'</small><b>'+rows.reduce((n,r)=>n+r.squads,0)+'</b></div><div><small>'+t('VEHICLES DEPLOYED','投入裝甲車')+'</small><b>'+rows.reduce((n,r)=>n+r.vehicles,0)+'</b></div><div><small>'+t('VEHICLES DESTROYED','摧毀裝甲車')+'</small><b>'+rows.reduce((n,r)=>n+r.vehiclesDestroyed,0)+'</b></div><div><small>'+t('DAMAGE DEALT','造成傷害')+'</small><b>'+Math.round(rows.reduce((n,r)=>n+r.damage,0))+'</b></div></div>';
 return '<section class="combatAAR"><h3>'+t('BATTLEFIELD LOSSES & FORCE ACCOUNTING','戰場損失與兵力統計')+'</h3>'+meta+table+'<h3>'+t('DISTINGUISHED PERSONNEL · MVP','傑出人員 · MVP')+'</h3><div class="mvpGrid">'+mvp+'</div><p class="aarFootnote">'+t('WIA counts personnel who were wounded and survived; evacuated and returned-to-duty figures are subsets of WIA. KIA is reported separately. Vehicle losses are tracked separately from personnel casualties.','受傷（WIA）包括戰鬥期間曾經受傷的人員，亦包括其後重返崗位者；後送人數屬受傷人數的一部分。裝甲車損失與人員傷亡分開統計。')+'</p></section>';
}
/* ---- end ---- */
function campFinish(w){if(G.over)return;G.over=true;const game=G,M=G.M,i=G.campaignStage??M.id,C=campSave(),win=w===0;
 const alive=new Set(),hurtS=new Set(G.evac);for(const u of G.U)if(u.p===0)for(const m of u.m)if(m.rid&&m.hp>0)alive.add(m.rid);for(const c of G.cas)if(c.p===0&&!c.gone&&c.m.rid)hurtS.add(c.m.rid);
 const all=C.roster.concat(G.recs),used=all.filter(r=>G.used.has(r.id));const dead=used.filter(r=>!alive.has(r.id)&&!hurtS.has(r.id)),ev=used.filter(r=>!alive.has(r.id)&&hurtS.has(r.id));
 const vets=C.roster.filter(r=>G.used.has(r.id)&&r.xp>=2);
 const taiwan=G.campaignKey==="taiwan",isKyiv=G.campaignId==="kyiv-2022",stageCount=selectedCampaignData()?.stages?.length||3;const got=!win?[false,false,false]:taiwan?(i===0?[true,dead.length<=12,G.t<=360]:i===1?[true,G.t<=360,dead.length<=6]:[true,dead.length<=6,!vets.some(r=>dead.includes(r))]):isKyiv?[true,[dead.length<=12,G.t<=360,dead.length<=3][Math.min(i,2)],[G.helidown>=1,dead.length<=4,!vets.some(r=>dead.includes(r))][Math.min(i,2)]]:[true,dead.length<=(i===0?12:6),G.t<=480];
 const n=got.filter(Boolean).length;
 // Persist personnel outcomes even after a failed attempt: the battlefield has consequences.
 for(const r of C.roster)if(r.rest)r.rest=Math.max(0,(r.rest|0)-1);
 const merged=new Map();for(const r of all)merged.set(r.id,r);C.roster=[...merged.values()];
 for(const r of used){ensureSoldierRecord(r);const mem=r.memory;mem.deployments++;mem.lastMission=i;mem.comradesLost+=dead.length;if(dead.includes(r)){r.dead=true;r.rest=0;mem.kia++;mem.lastOutcome="KIA";assignLastWords(r)}else if(ev.includes(r)){r.rest=1;r.recoveryMissions=1;mem.wounds++;mem.lastOutcome="WIA / EVACUATED"}else{r.xp++;r.rest=0;mem.survived++;mem.lastOutcome="SURVIVED";if(r.xp>=2)r.veteran=true}}
 const deployedKinds=[...new Set(G.U.filter(u=>u.p===0&&(u.K.armor||(G.used.size&&u.m.some(m=>m.rid&&G.used.has(m.rid))))).map(u=>u.k).filter(k=>UNIT_DEVELOPMENT[k]))];
 for(const k of deployedKinds){const ur=unitRecord(C,k);ur.xp+=(win?2:1);const thresholds=[0,0,3,7,12,18];while(ur.level<5&&ur.xp>=thresholds[ur.level+1]){ur.level++;toast(UNIT_DEVELOPMENT[k].name+" PROMOTED · LEVEL "+ur.level,1800)}}
 C.requisition=(C.requisition??3)+(win?2:1)+n+(win&&dead.length===0?2:dead.length<=3?1:0);
 if(win){C.stars[i]=Math.max(C.stars[i]||0,n);C.n=Math.max(C.n,Math.min(stageCount,i+2));if(isKyiv&&i===1)C.bmd=G.t<=360}
 const report={mission:i,result:win?"MISSION COMPLETE":"MISSION FAILED",time:Math.round(G.t),kia:dead.length,wounded:ev.length,personnel:used.length,enemy:G.P[1].pts||0,stars:win?n:0,lowCasualtyBonus:win?(dead.length===0?2:dead.length<=3?1:0):0,date:new Date().toISOString()};
 C.history=C.history||[];C.history.push(report);C.history=C.history.slice(-12);save.coins+=win?120:45;
 const mvpCandidates=(game.personnel||[]).filter(m=>m.combatOwner===0&&m.rid&&m.combatStats).map(m=>({m,score:(m.combatStats.kills||0)*100+(m.combatStats.vehicleKills||0)*180+(m.combatStats.damage||0)*.12})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
 C.mvpRecords=C.mvpRecords||[];mvpCandidates.forEach((x,rank)=>{const record=C.roster.find(r=>r.id===x.m.rid);C.mvpRecords.push({soldierId:x.m.rid,name:record?.name||x.m.combatName||"Unknown",unit:x.m.squadKind||"rifle",faction:record?.faction||G.P[0].key,sex:record?.sex||"Unknown",birthYear:record?.birthYear||null,age:record?soldierAge(record):null,lastWords:record?.lastWords||null,kills:x.m.combatStats.kills||0,vehicleKills:x.m.combatStats.vehicleKills||0,damage:Math.round(x.m.combatStats.damage||0),rank:rank+1,mission:M.nameEn||M.name,campaignId:G.campaignId,date:new Date().toISOString()})});C.mvpRecords=C.mvpRecords.slice(-60);persist();
 setTimeout(()=>{if(G!==game)return;$('hud').style.display='none';$('end').style.display='block';$('cbar').style.display='none';const zh=uiText("en","zh")==="zh";
  $('eTitle').textContent=win?uiText("MISSION COMPLETE","任務完成"):uiText("AFTER ACTION REPORT · MISSION FAILED","戰後報告 · 任務失敗");
  const names=a=>a.map(r=>r.name).join(zh?"、":", ")||(zh?"無":"None");
  const objectives=zh?M.stars:M.starsEn;
  const objective=win?objectives.map((label,j)=>(got[j]?'✔ ':'✘ ')+label).join('<br>'):uiText("Mission objectives not completed","未能完成任務目標");
  const lowBonus=win?(dead.length===0?2:dead.length<=3?1:0):0;
  const aar=(en,zhText)=>uiText(en,zhText);
  $('eText').innerHTML='<p class="saveStamp">✓ AUTO-SAVED · CAMPAIGN PROGRESS UPDATED</p><div class="aarGrid"><div><small>'+aar('MISSION','任務')+'</small><b>'+ (zh?M.name:M.nameEn) +'</b></div><div><small>'+aar('RESULT','結果')+'</small><b>'+(win?aar('SUCCESS','成功'):aar('FAILED','失敗'))+'</b></div><div><small>'+aar('TIME ELAPSED','作戰時間')+'</small><b>'+(G.t/60|0)+'m '+(G.t%60|0)+'s</b></div><div><small>'+aar('PERSONNEL COMMITTED','投入人員')+'</small><b>'+used.length+'</b></div><div><small>'+aar('KILLED IN ACTION','陣亡')+'</small><b class="aarBad">'+dead.length+'</b></div><div><small>'+aar('WOUNDED / EVACUATED','受傷／後送')+'</small><b class="aarWarn">'+ev.length+'</b></div></div><h3>'+aar('OBJECTIVES & PERFORMANCE','任務目標與表現')+'</h3>'+objective+'<h3>'+aar('PERSONNEL STATUS','人員狀況')+'</h3><p>'+aar('KIA: ','陣亡：')+names(dead)+'</p><p>'+aar('Evacuated / unavailable next mission: ','已後送／下場任務未能出勤：')+names(ev)+'</p><p>'+aar('Survivors gain experience. Wounded personnel will be unavailable for the next deployment.','倖存人員會獲得經驗值。受傷人員將無法參與下一場部署。')+'</p>'+(lowBonus?'<p class="aarGood"><b>'+aar('LOW-CASUALTY REQUISITION BONUS: ','低傷亡徵用點數獎勵：')+'+'+lowBonus+'</b></p>':'')+(win&&G.campaignId==="kyiv-2022"&&i===1&&G.t<=360?'<p class="aarGood"><b>'+aar('RECOVERED EQUIPMENT:','繳獲裝備：')+'</b> BMD-2 '+aar('available for the final mission.','可供最後一關使用。')+'</p>':'')+combatReportHTML(game);
  const box=$('cend');box.innerHTML='';const add=(t,s,f)=>{const b=document.createElement('button');b.innerHTML='<b>'+t+'</b><small>'+s+'</small>';b.onclick=f;box.appendChild(b)};
  if(win&&i<stageCount-1){const opts=Object.keys(PERKS).filter(k=>!C.perks.includes(k)).slice(0,3);if(C.perks.length>i){add(uiText('NEXT MISSION ▶','下一關 ▶'),selectedCampaignData().stages[i+1].title,()=>campStart(i+1))}else for(const k of opts)add(uiText(PERKS[k][0],PERKS[k][2]),uiText(PERKS[k][1],PERKS[k][3])+' · '+uiText('select and continue','選擇後繼續'),()=>{C.perks.push(k);persist();campStart(i+1)})}
  else if(!win)add(uiText('REDEPLOY','重新部署'),uiText(M.nameEn,M.name),()=>campStart(i));
  else add(uiText('RETURN TO HQ','返回總部'),uiText('Review campaign status and personnel','查看戰役進度及人員狀況'),()=>{G=null;$('end').style.display='none';showScreen('campaignHub')});
 },1200)}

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
const enterBtn=$("enterGame");
if(enterBtn){enterBtn.type="button";enterBtn.style.touchAction="manipulation";enterBtn.addEventListener("click",enterTheatre);enterBtn.addEventListener("pointerup",e=>{if(e.pointerType==="touch")enterTheatre();});enterBtn.addEventListener("touchend",enterTheatre,{passive:true});}
$("backLanding").onclick=()=>showScreen("landing");$("openCampaign").onclick=()=>showScreen("campaignHub");$("openQuick").onclick=()=>showScreen("quickScreen");$("openArmory").onclick=()=>{renderArmory();showScreen("armoryScreen")};$("openBarracks").onclick=()=>{renderBarracks();showScreen("personnelScreen")};$("openRemembrance").onclick=()=>showScreen("remembranceScreen");$("openManual").onclick=()=>showScreen("manualScreen");$("hubBack").onclick=()=>showScreen("mainMenu");$("chooseDifficulty").onclick=()=>{renderDifficulty();showScreen("difficultyScreen")};$("difficultyBack").onclick=()=>showScreen("campaignHub");$("beginIntro").onclick=()=>{const taiwan=campaignKey()==="taiwan",frame=$("introScreen").querySelector(".storyFrame"),eyebrow=frame.querySelector(".eyebrow"),title=frame.querySelector("h1"),paras=frame.querySelectorAll("p");if(taiwan){eyebrow.textContent="TAIWAN 2030 · HYPOTHETICAL SCENARIO";title.innerHTML="DEFENCE OF <span>TAIWAN</span>";paras[0].textContent="This is an entirely fictional 2030 scenario. It is not a prediction of future events.";paras[1].textContent="The campaign follows a hypothetical defence by the Republic of China Armed Forces. All missions, units, named characters and outcomes are fictional.";paras[2].textContent="The Ukraine campaign is separate and remains grounded in the historical 2022–2025 Russo-Ukrainian War.";paras[3].textContent="This campaign is a work of fiction. It does not assert that a conflict has occurred or will occur.";}else if(selectedCampaignId==="kyiv-2022"){eyebrow.textContent="UKRAINE · FEBRUARY 2022";title.innerHTML="THE SKY OVER <span>KYIV</span>";paras[0].textContent="The campaign is set during Russia’s full-scale invasion of Ukraine, which began on 24 February 2022.";paras[1].textContent="The missions draw on the historical context of Hostomel, the Irpin line and the defence of Kyiv. Specific squad actions and mission events are fictionalised.";paras[2].textContent="The separate Taiwan campaign takes place in a hypothetical 2030 setting.";paras[3].textContent="The player-led tactical group and named personnel are fictional; they do not represent documented service records of real soldiers.";}else{const campaign=selectedCampaignData(),stage=campaign?.stages?.[selectedMission];eyebrow.textContent=campaign.period;title.textContent=campaign.title.toUpperCase();paras[0].textContent=stage?.focus||campaign.title;paras[1].textContent="Historical focus: "+(campaign.historicalFocus||[]).join(", ")+". This campaign has its own independent progression.";paras[2].textContent=campaign.disclaimer||"Specific squad actions and named personnel are fictionalised.";paras[3].textContent="You can play this campaign without completing any other campaign. Its personnel, history and unlocks are saved separately.";}showScreen("introScreen")};$("introBack").onclick=()=>showScreen("difficultyScreen");$("introContinue").onclick=()=>showBriefing(selectedMission);$("briefBack").onclick=()=>showScreen("campaignHub");$("deployMission").onclick=()=>campStart(selectedMission);$("armoryBack").onclick=$("personnelBack").onclick=$("remembranceBack").onclick=$("manualBack").onclick=$("customBack").onclick=()=>showScreen("mainMenu");$("tutorialBack").onclick=()=>showScreen("campaignHub");
window.addEventListener("ironline:dataready",()=>{if($("campaignHub")?.style.display!=="none")campMenu()});
window.addEventListener("ironline:languagechange",()=>{const visible=id=>$(id)?.style.display!=="none";if(visible("campaignHub"))campMenu();if(visible("difficultyScreen"))renderDifficulty();if(visible("briefingScreen"))showBriefing(selectedMission);if(visible("personnelScreen"))renderBarracks();if(visible("remembranceScreen"))renderRemembrance();if(G&&G.camp){cbar();panel()}});


/* ---------- v0.11.7 national doctrine, field works and veterancy ---------- */
const NATIONAL_DOCTRINE={
 // All multipliers are explicit gameplay abstractions, not national capability ratings.
 ua:{accuracy:1.18,rate:1.06,reload:1.08,nerve:1.16,range:1.10,damage:1.02,coverReduction:.12,coverAccuracy:.04,counterAttack:1.10,facilityLimit:3,vision:1.22,structure:"droneWorkshop",structureName:"Drone workshop",cost:280,interval:42},
 ru:{accuracy:1.04,rate:1.10,reload:1.12,nerve:1.08,range:1.02,damage:1.02,closeCombat:1.12,facilityLimit:2,vision:1.00,structure:"missileSilo",structureName:"Missile command post",cost:340,interval:52},
 tw:{accuracy:1.22,rate:1.07,reload:1.08,nerve:1.16,range:1.16,damage:1.02,coverReduction:.22,coverAccuracy:.10,engineerWork:1.45,facilityLimit:3,vision:1.25,structure:"coastalBunker",structureName:"Coastal defence bunker",cost:260,interval:0},
 cn:{accuracy:1.10,rate:1.08,reload:1.15,nerve:1.06,range:1.10,damage:1.03,facilityLimit:2,vision:1.08,structure:"forwardHQ",structureName:"Forward command post",cost:300,interval:0},
 il:{accuracy:1.23,rate:1.06,reload:1.08,nerve:1.18,range:1.13,damage:1.02,facilityLimit:2,vision:1.22,structure:"sensorPost",structureName:"Recon sensor post",cost:300,interval:0},
 ps:{accuracy:.95,rate:1.04,reload:1.03,nerve:.96,range:.97,damage:.98,facilityLimit:1,vision:.94,structure:"tunnelNetwork",structureName:"Tunnel network",cost:220,interval:38},
 ir:{accuracy:1.06,rate:1.09,reload:1.14,nerve:1.06,range:1.05,damage:1.01,facilityLimit:2,vision:1.18,structure:"rocketBattery",structureName:"Rocket support cell",cost:320,interval:46},
 us:{accuracy:1.20,rate:1.07,reload:1.08,nerve:1.18,range:1.12,damage:1.03,vehicleHealth:1.20,vehicleArmour:.12,facilityLimit:3,vision:1.12,structure:"supplyDepot",structureName:"Forward supply depot",cost:360,interval:0}
};
function unitVisionRange(u){const base={rifle:31,assault:34,recon:70,sf:62,mg:36,eng:30,rpg:34,atgm:38,drone:86,babayaga:100,hkvol:88,sniper:78,ifv:47,tank:52,tos:50}[u.k]||30;const key=G?.P?.[u.p]?.key,vision=(NATIONAL_DOCTRINE?.[key]?.vision)||1;return base*vision*(G?.weather?.vision||1)}
function isUnitSpotted(observer,target){if(!G?.fowEnabled||observer===target?.p)return true;if(!target)return false;if(G.camp&&G.M?.night&&G.flare>0)return true;const conceal=(target.cover?.type?0.68:1)*((target.k==="recon"||target.k==="sf"||target.k==="sniper"||target.k==="hkvol")?(KINDS[target.k]?.conceal||0.72):1);if((G.structures||[]).some(st=>st.p===observer&&st.type==="sensorPost"&&Math.abs(st.x-target.x)<112&&Math.abs(st.lane-target.lane)<=1))return true;return G.U.some(v=>v.p===observer&&v.m.some(m=>m.hp>0)&&Math.abs(v.lane-target.lane)<=1&&(Math.abs(v.x-target.x)+Math.abs(v.lane-target.lane)*13)<=unitVisionRange(v)*conceal)}
let fogLayer=null;
function drawFogOverlay(){if(!G?.fowEnabled)return;if(!fogLayer||fogLayer.width!==Math.ceil(W)||fogLayer.height!==Math.ceil(H))fogLayer=mk(Math.ceil(W),Math.ceil(H));const g=fogLayer.getContext("2d");g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,fogLayer.width,fogLayer.height);g.globalCompositeOperation="source-over";g.fillStyle="rgba(7,10,12,.78)";g.fillRect(0,0,fogLayer.width,fogLayer.height);g.globalCompositeOperation="destination-out";for(const u of G.U)if(u.p===G.me&&u.m.some(m=>m.hp>0)){const x=sx(u.x),y=sy(LANES[u.lane]),r=unitVisionRange(u)*PPM*S;if(x+r<0||x-r>W||y+r<0||y-r>H)continue;const grad=g.createRadialGradient(x,y,r*.45,x,y,r);grad.addColorStop(0,"rgba(0,0,0,1)");grad.addColorStop(.72,"rgba(0,0,0,.88)");grad.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=grad;g.fillRect(x-r,y-r,r*2,r*2)}g.globalCompositeOperation="source-over";cx.save();cx.setTransform(DPR,0,0,DPR,0,0);cx.drawImage(fogLayer,0,0);cx.restore()}
function drawVeterancy(m,x,y){
 const stars=Math.max(0,Math.min(3,m?.vetStars|0));if(!stars)return;
 cx.save();cx.font="bold "+clamp(U*.95,8,12)+"px sans-serif";cx.textAlign="center";cx.textBaseline="middle";
 cx.lineWidth=2;cx.strokeStyle="#3a2b0d";cx.fillStyle=stars===3?"#ffe08a":"#f2cf70";
 cx.strokeText("★".repeat(stars),x,y);cx.fillText("★".repeat(stars),x,y);cx.restore();
}
function veteranRank(m){
 const xp=m.vetXp||0,k=m.vetKills||0;
 return xp>=650||k>=6?3:xp>=320||k>=3?2:xp>=120||k>=1?1:0;
}
const baseHurtForVeterancy=hurt;
hurt=function(u,m,d,by,kind){
 const before=m?.hp||0,attacker=G?.currentAttacker||null;
 baseHurtForVeterancy(u,m,d,by,kind);
 if(attacker&&attacker!==m&&before>0){
  const dealt=Math.max(0,Math.min(before,before-(m.hp||0)));
  attacker.vetXp=(attacker.vetXp||0)+dealt+(m.hp<=0?80:0);
  if(m.hp<=0)attacker.vetKills=(attacker.vetKills||0)+1;
  const old=attacker.vetStars||0,next=veteranRank(attacker);
  if(next>old){attacker.vetStars=next;if(G?.camp&&attacker.rid){const C=campSave(),record=C.roster.concat(G.recs||[]).find(r=>r.id===attacker.rid);if(record){record.vetXp=attacker.vetXp;record.vetKills=attacker.vetKills;record.vetStars=next;persist()}}if(G&&attacker.combatOwner===G.me)toast("VETERANCY PROMOTED · "+"★".repeat(next),1300)}
 }
};
const baseSpawnForDoctrine=spawn;
spawn=function(p,k,lane,free,at){
 const u=baseSpawnForDoctrine(p,k,lane,free,at);if(!u)return u;
 const P=G.P[p],n=NATIONAL_DOCTRINE[P.key]||NATIONAL_DOCTRINE.ua;
 if(u.k==="rpg"&&(P.key==="ru"||P.key==="cn"))for(const m of u.m)if(m.w[0]==="rpg")m.w[0]="thermo";
 for(const m of u.m){
  m.nationAcc=n.accuracy;m.nationRate=n.rate;m.nationReload=n.reload||1;m.nationRange=n.range||1;m.nationNerve=n.nerve;m.nationDamage=n.damage||1;
  m.coverDamageReduction=n.coverReduction||0;m.nationCoverAccuracy=n.coverAccuracy||0;
  if(u.k==="sniper"&&P.key==="tw"){m.unitAcc=(m.unitAcc||0)+.12;m.unitRange=1.38;m.unitDamage=(m.unitDamage||0)+.12}
  if((u.k==="atgm"||u.k==="rpg")&&P.key==="cn"){m.unitAcc=(m.unitAcc||0)+(u.k==="atgm"?.08:.06);m.unitRange=1.20;m.unitDamage=(m.unitDamage||0)+.10;m.nationDamage*=1.06}
  if(u.k==="drone"&&(P.key==="ua"||P.key==="ir")){m.unitAcc=(m.unitAcc||0)+.06;m.unitRange=1.12;m.unitDamage=(m.unitDamage||0)+.05}
  if(u.k==="eng"&&P.key==="ru"&&!m.veh){m.hp=Math.max(m.hp||0,54);m.max=Math.max(m.max||0,54);m.damageReduction=Math.max(m.damageReduction||0,.16)}
  if(m.veh&&P.key==="us"&&n.vehicleHealth){m.hp*=n.vehicleHealth;m.max*=n.vehicleHealth;m.damageReduction=Math.max(m.damageReduction||0,n.vehicleArmour||0)}
  if(G.camp&&p===G.me&&m.rid){const r=campSave().roster.concat(G.recs||[]).find(q=>q.id===m.rid);if(r){m.vetXp=r.vetXp||0;m.vetKills=r.vetKills||0;m.vetStars=r.vetStars||0}}
 }
 return u;
};
const baseAdvanceForNationalDoctrine=advance;
advance=function(u){const fromCover=!!u?.cover;baseAdvanceForNationalDoctrine(u);if(fromCover&&G?.P?.[u.p]?.key==="ua")u.counterAttackT=8};
function placeNationalStructure(p,x,lane){
 G.structures=G.structures||[];const P=G.P[p],d=NATIONAL_DOCTRINE[P.key];if(!d)return false;
 const built=G.structures.filter(st=>st.p===p).length,cap=d.facilityLimit||1;if(built>=cap){toast("NATIONAL FACILITY LIMIT REACHED · "+cap,1300);return false}
 const cost=scaledSupplyCost(P,d.cost,1+built*.42);if(P.sup<cost){toast("INSUFFICIENT SUPPLIES · "+cost,1200);return false}
 P.sup-=cost;const st={id:"ns"+p+"_"+(built+1),p,key:P.key,type:d.structure,name:d.structureName,x:clamp(x,8,LEN-8),lane,hp:100,timer:d.interval||0};G.structures.push(st);
 if(st.type==="coastalBunker"||st.type==="tunnelNetwork"){G.covers=G.covers||[];G.nextCover=G.nextCover||G.covers.length;const type=st.type==="coastalBunker"?"bunker":"building";G.covers.push({type,x:st.x-P.dir*2,lane,id:G.nextCover++,national:true})}
 toast(d.structureName.toUpperCase()+" ESTABLISHED · −"+cost+" SUPPLIES",1800);if(typeof decks!=="undefined"&&decks[p])deck(p,$(p===0?"cards":"cards2"));panel();return true;
}
function buildNationalStructure(p,worldX,worldY){
 if(!G||!G.P[p])return false;const P=G.P[p],rearMin=P.dir>0?8:LEN-36,rearMax=P.dir>0?36:LEN-8;
 if(worldX<rearMin||worldX>rearMax){toast("FACILITIES MUST BE BUILT IN YOUR REAR AREA",1400);return false}
 const lane=LANES.reduce((best,y,i)=>Math.abs(y-worldY)<Math.abs(LANES[best]-worldY)?i:best,0);return placeNationalStructure(p,worldX,lane);
}
function updateNationalStructures(dt){
 if(!G||G.deploy)return;
 G.structures=G.structures||[];
 // AI builds from its rear reserve; no engineer unit or front-line construction order is required.
 if(G.mode!=="pvp"&&G.t>24&&G.t>=(G.nationalAiBuildT||0)){
  for(let p=0;p<2;p++)if(p!==G.me){const P=G.P[p],d=NATIONAL_DOCTRINE[P.key],built=G.structures.filter(st=>st.p===p).length;
   if(d&&built<(d.facilityLimit||1)){const lane=[0,1,2].sort((a,b)=>G.U.filter(u=>u.p===p&&u.lane===a).length-G.U.filter(u=>u.p===p&&u.lane===b).length)[0];if(placeNationalStructure(p,P.dir>0?22:LEN-22,lane)){G.nationalAiBuildT=G.t+18;break}}
  }
 }
 for(const st of G.structures){
  const P=G.P[st.p],enemy=1-st.p;
  if(st.type==="supplyDepot")P.sup=Math.min(1500,P.sup+2.5*dt);
  if(st.type==="forwardHQ"){P.sup=Math.min(1500,P.sup+1.35*dt);P.morale=Math.min(100,P.morale+.035*dt)}
  if(st.type==="sensorPost"){
   for(const e of G.U)if(e.p===enemy&&Math.abs(e.x-st.x)<112)e.seen=true;
  }
  if(st.type==="tunnelNetwork"){
   st.timer-=dt;
   if(st.timer<=0&&G.U.filter(u=>u.p===st.p).length<9){
    const u=spawn(st.p,"rifle",st.lane,true,clamp(st.x+P.dir*3,5,LEN-5));
    if(u){u.order="hold";u.nationalReinforcement=true;toast("TUNNEL REINFORCEMENTS ARRIVED",1000)}
    st.timer=38;
   }
  }
  if(st.type==="droneWorkshop"||st.type==="missileSilo"||st.type==="rocketBattery"){
   st.timer-=dt;
   if(st.timer<=0){
    const targets=G.U.filter(u=>u.p===enemy&&u.m.some(m=>m.hp>0));
    const target=targets.sort((a,b)=>Math.abs(a.x-st.x)-Math.abs(b.x-st.x))[0];
    const x=target?target.x:(P.dir>0?LEN*.72:LEN*.28),y=LANES[target?.lane??st.lane];
    if(st.type==="droneWorkshop"){
     for(let i=0;i<3;i++)G.bombs.push({x:x+(i-1)*3,y,t:2.2+i*.22,r:3.2,d:105,p:st.p,supportSound:"artillery",supportLead:i===0});
     toast("WORKSHOP DRONE STRIKE INBOUND",1200);
    }else if(st.type==="missileSilo"){
     G.bombs.push({x,y,t:3.1,r:8,d:230,p:st.p,supportSound:"artillery",supportLead:true});
     toast("MISSILE COMMAND STRIKE INBOUND",1200);
    }else{
     for(let i=0;i<5;i++)G.bombs.push({x:x+(R()-.5)*9,y:y+(R()-.5)*4,t:2+i*.25,r:3.4,d:92,p:st.p,supportSound:"artillery",supportLead:i===0});
     toast("ROCKET BATTERY FIRING",1100);
    }
    st.timer=NATIONAL_DOCTRINE[P.key]?.interval||38;
   }
  }
 }
}
function drawNationalStructures(){
 if(!G?.structures?.length)return;
 cx.save();cx.setTransform(DPR,0,0,DPR,0,0);
 for(const st of G.structures){
  const x=sx(st.x),y=sy(LANES[st.lane]),col=G.P[st.p].D.tag;
  if(x<-50||x>W+50)continue;
  cx.fillStyle="#171812";cx.strokeStyle="#0a0b08";cx.lineWidth=2;
  if(st.type==="tunnelNetwork"){
   cx.beginPath();cx.ellipse(x,y-3,U*1.7,U*.7,0,Math.PI,TAU);cx.fillStyle="#514536";cx.fill();cx.stroke();
   cx.fillStyle="#17130f";cx.fillRect(x-U*.9,y-U*.35,U*1.8,U*.4);
   cx.strokeStyle="#a08a65";cx.strokeRect(x-U*.9,y-U*.35,U*1.8,U*.4);
  }else if(st.type==="supplyDepot"||st.type==="forwardHQ"){
   cx.fillStyle=st.type==="supplyDepot"?"#77705b":"#6d7160";cx.fillRect(x-U*1.8,y-U*1.7,U*3.6,U*1.7);cx.strokeRect(x-U*1.8,y-U*1.7,U*3.6,U*1.7);
   cx.fillStyle="#282923";cx.fillRect(x-U*.8,y-U*1.2,U*.7,U*.55);cx.fillRect(x+U*.2,y-U*1.2,U*.7,U*.55);
  }else if(st.type==="coastalBunker"){
   cx.fillStyle="#66685e";cx.beginPath();cx.moveTo(x-U*2,y);cx.lineTo(x-U*1.4,y-U*1.5);cx.lineTo(x+U*1.4,y-U*1.5);cx.lineTo(x+U*2,y);cx.closePath();cx.fill();cx.stroke();
   cx.fillStyle="#1b1e1d";cx.fillRect(x-U*.7,y-U*.85,U*1.4,U*.45);
  }else if(st.type==="sensorPost"){
   cx.fillStyle="#62665b";cx.fillRect(x-U*.35,y-U*2.7,U*.7,U*2.7);cx.fillRect(x-U*1.2,y-U*2.7,U*2.4,U*.35);cx.fillRect(x-U*.9,y-U*3.2,U*1.8,U*.25);
  }else{
   cx.fillStyle="#65594b";cx.fillRect(x-U*1.2,y-U*1.8,U*2.4,U*1.8);cx.strokeRect(x-U*1.2,y-U*1.8,U*2.4,U*1.8);
   cx.fillStyle="#28251f";cx.fillRect(x-U*.45,y-U*1.3,U*.9,U*.5);
  }
  cx.fillStyle=col;cx.fillRect(x-U*1.6,y-U*2.05,U*3.2,2);
  cx.font="800 9px sans-serif";cx.textAlign="center";cx.textBaseline="bottom";cx.fillStyle="#f1ead7";cx.fillText(st.key.toUpperCase()+" · "+st.name.toUpperCase(),x,y-U*2.15);
 }
 cx.restore();
}

const baseFireSupportForDoctrine=fireSupport;
fireSupport=function(p,i,x,y){
 const start=G?.bombs?.length||0,ok=baseFireSupportForDoctrine(p,i,x,y);if(!ok||i!==1)return ok;
 const P=G.P[p],key=P.key;G.bombs.splice(start);
 const add=(dx,dy,t,r,d,lead=false)=>G.bombs.push({x:x+dx,y:y+dy,t,r,d,p,supportSound:"artillery",supportLead:lead});
 if(key==="ua"){for(let n=0;n<5;n++)add((n-2)*2.2,0,2+n*.22,3.1,105,n===0)}
 else if(key==="ru")add(0,0,3.2,10,280,true);
 else if(key==="tw"){for(let n=0;n<7;n++)add((n-3)*2.5,0,2+n*.2,3.8,112,n===0)}
 else if(key==="cn"){for(let n=0;n<9;n++)add((n-4)*2.1,(R()-.5)*3,1.8+n*.17,2.8,92,n===0)}
 else if(key==="il"){add(0,0,2.4,7,250,true);add(2,1,2.8,5,150,false)}
 else if(key==="ps"){for(let n=0;n<4;n++)add((n-1.5)*3,0,2+n*.3,2.8,72,n===0)}
 else if(key==="ir"){for(let n=0;n<6;n++)add((n-2.5)*2.4,(R()-.5)*3,2+n*.2,3.2,105,n===0)}
 else{add(-2,0,2.2,7,175,true);add(2,0,2.6,7,175,false);add(0,2,3,6,140,false)}
 return true;
};
const baseBuildMapForTerrain=buildMap;
buildMap=function(t){
 baseBuildMapForTerrain(t);if(!G?.covers)return;
 const map=String(G.mapId||pick.map||"").toLowerCase(),urban=/city|gaza|hong|tiananmen|airport|taoyuan|danshui|taipei/.test(map);
 let id=G.nextCover||G.covers.length;
 if(urban){
  G.covers.push({type:"building",x:48,lane:0,id:id++},{type:"bunker",x:88,lane:1,id:id++},{type:"building",x:146,lane:2,id:id++});
 }else{
  G.covers.push({type:"bunker",x:74,lane:1,id:id++});
 }
 G.nextCover=id;
};
const baseStepForNational=step;
step=function(dt){baseStepForNational(dt);if(G?.U)for(const u of G.U)u.counterAttackT=Math.max(0,(u.counterAttackT||0)-dt);updateNationalStructures(dt)};
const baseRenderForNational=render;
render=function(){baseRenderForNational();drawNationalStructures();drawFogOverlay()};
const baseRenderArmoryForDoctrine=renderArmory;
renderArmory=function(){
 baseRenderArmoryForDoctrine();
 const root=$("armoryStore");if(!root)return;
 const d=window.IRON_LINE_DATA?.nationalDoctrine?.factions?.[armoryFaction],n=NATIONAL_DOCTRINE[armoryFaction];
 const card=document.createElement("section");card.className="armoryEconomy";
 const title=document.createElement("b");title.textContent=(d?.name||SIDES[armoryFaction]?.name||armoryFaction)+" · NATIONAL DOCTRINE";
 const feature=document.createElement("small");feature.textContent="FEATURE UNIT · "+(d?.featureUnit||"National specialist roster");
 const weapons=document.createElement("small");weapons.textContent="SIGNATURE WEAPONS · "+(d?.signatureWeapons||[]).join(" · ");
 const structure=document.createElement("small");structure.textContent="FIELD STRUCTURE · "+(d?.structure?.name||n?.structureName||"Field works")+" · "+(d?.structure?.effect||"Unique faction infrastructure");
 const stats=document.createElement("small"),fmt=v=>Math.round(((v||1)-1)*100),s=d?.stats||{};
 stats.textContent="DOCTRINE · ACCURACY "+(fmt(s.accuracy)>=0?"+":"")+fmt(s.accuracy)+"% · FIRE CYCLE +"+fmt(s.fireRate)+"% · RELOAD +"+fmt(s.reloadSpeed)+"% · RANGE +"+fmt(s.range)+"% · SUPPRESSION RECOVERY "+(fmt(s.suppressionRecovery)>=0?"+":"")+fmt(s.suppressionRecovery)+"%";
 const playstyle=document.createElement("small");playstyle.textContent="FIELD STYLE · "+(d?.playstyle||"Faction-specific combined-arms doctrine");
 const facilityLimit=document.createElement("small");facilityLimit.textContent="FIELD INFRASTRUCTURE · UP TO "+(d?.facilityLimit||1)+" FACILITIES · EACH ADDITIONAL BUILD COSTS MORE";
 const support=document.createElement("small");support.textContent="UNIQUE SUPPORT · "+(d?.support||"Faction-specific fire support");
 card.append(title,feature,weapons,stats,playstyle,structure,facilityLimit,support);
 const heading=root.querySelector("h2");if(heading)root.insertBefore(card,heading);
};

showScreen("landing");requestAnimationFrame(loop);

window.IRON_LINE_CONQUEST_BRIDGE={
 factions:Object.keys(SIDES).map(key=>({key,name:SIDES[key].name})),
 awardCoins(amount){save.coins+=Math.max(0,Math.floor(amount||0));persist();},
 launch(config={}){
  pick.theatre="open";pick.map=config.map||"desert-outpost";pick.player=config.player||"ua";pick.enemy=config.enemy||"ru";pick.mode="skirmish";pick.ai=1;
  pick.assignment=(ASSIGNMENTS[pick.player]||[])[0]?.[0]||"";
  start();
  G.conquestBattle=true;G.conquestSectorId=config.sectorId||"";G.conquestSquadLimit=Math.max(2,config.squadLimit||8);G.conquestSquadsUsed=0;
  G.P[0].sup=Math.max(180,config.supply||420);G.P[1].sup=Math.max(220,config.enemySupply||360);
  panel();toast(uiText("CONQUEST RESERVE · "+G.conquestSquadLimit+" SQUADS AVAILABLE","征服預備隊 · 可部署 "+G.conquestSquadLimit+" 支小隊"),2200);
 }
};
