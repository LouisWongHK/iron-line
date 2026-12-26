/* IRON LINE v0.13.0 — individual infantry combat doctrine.
   Weapon performance belongs to each soldier's weapon profile; class doctrine
   changes survivability, movement, nerve, medical skill and visual kit.
*/
(() => {
  "use strict";

  const profiles = {
    rifle:   {hp:34, armour:0.00, speed:.94, nerve:.88, kit:0},
    assault: {hp:43, armour:.08, speed:1.03, nerve:1.03, kit:1},
    recon:   {hp:35, armour:.025,speed:1.16, nerve:1.00, kit:2},
    sf:      {hp:50, armour:.18, speed:1.08, nerve:1.16, kit:3}
  };

  // Individual weapon profiles. Damage is per shooter, never a squad-wide value.
  Object.assign(WP, {
    rifle:{...WP.rifle,r:31,s:8.5,h:0,a:.46,cd:1.48,n:3,sup:4},
    ak74m:{r:35,s:10,h:.2,a:.54,cd:1.34,n:3,sup:5},
    uar15:{r:40,s:13,h:.3,a:.68,cd:1.18,n:3,sup:5},
    hk416:{r:42,s:14,h:.4,a:.72,cd:1.12,n:3,sup:5},
    m27:{r:42,s:13,h:.3,a:.68,cd:1.18,n:3,sup:6},
    ak12:{r:37,s:11,h:.3,a:.58,cd:1.25,n:3,sup:5},
    t91:{r:36,s:10,h:.2,a:.56,cd:1.27,n:3,sup:5},
    qbz191:{r:38,s:11,h:.3,a:.59,cd:1.24,n:3,sup:5},
    tavor:{r:37,s:11,h:.2,a:.61,cd:1.22,n:3,sup:5},
    akpattern:{r:31,s:8,h:0,a:.47,cd:1.52,n:3,sup:4},
    khaybar:{r:34,s:9.5,h:.2,a:.53,cd:1.38,n:3,sup:5},
    m4a1:{r:40,s:12,h:.3,a:.64,cd:1.2,n:3,sup:5},
    pkm:{...WP.pkm,r:49,s:10.5,h:.3,a:.39,cd:1.25,n:8,sup:21},
    lmg:{...WP.lmg,r:42,s:8.5,h:0,a:.38,cd:1.2,n:7,sup:16},
    m249:{...WP.m249,r:46,s:10.5,a:.45,cd:1.06,n:9,sup:20},
    m240:{...WP.m240,r:52,s:12,a:.46,cd:1.14,n:9,sup:23},
    negev:{...WP.negev,r:48,s:10.5,a:.46,cd:1.04,n:9,sup:21},
    t75:{...WP.t75,r:44,s:9.5,a:.44,cd:1.08,n:8,sup:18},
    qjy201:{...WP.qjy201,r:49,s:11,a:.44,cd:1.1,n:9,sup:21},
    rpk74:{...WP.rpk74,r:48,s:9,a:.43,cd:1.12,n:8,sup:18},rpg7v:{...WP.rpg7v,r:46,s:17,h:126,a:.61,cd:7.1},
    gp25:{...WP.gp25,r:31,s:21,h:6,a:.73,cd:5.1},m203:{...WP.m203,r:34,s:22,h:6,a:.76,cd:4.9},m320:{...WP.m320,r:35,s:23,h:7,a:.78,cd:4.8},
    m240b:{...WP.m240b,r:54,s:13,a:.46,cd:1.13},qjb201:{...WP.qjb201,r:49,s:11,a:.44,cd:1.12,n:9,sup:20},t85gl:{...WP.gl,r:32,s:21,h:6,a:.73,cd:5.1,n:1,sp:2.6,sup:32},qbu191:{...WP.qbu191,r:76,s:37,a:.79,cd:2.65},
    qbu202:{...WP.qbu202,r:112,s:52,a:.92,cd:4.4},svd:{...WP.svd,r:70,s:35,a:.76,cd:2.9},uar10:{...WP.uar10,r:74,s:37,a:.79,cd:2.7},
    sr25:{...WP.sr25,r:78,s:39,a:.81,cd:2.7},m110:{...WP.m110,r:104,s:45,a:.89,cd:4.0},t93:{...WP.t93,r:106,s:48,a:.90,cd:4.2},
    kestrel:{...WP.kestrel,r:43,s:15,h:95,a:.69,cd:7.3},matador:{...WP.matador,r:52,s:22,h:138,a:.67,cd:7.4},pf89:{...WP.pf89,r:34,s:80,h:27,a:.34,cd:9.2},
    tavorx95:{...WP.tavorx95,a:.60,cd:1.2},akm:{...WP.akm,a:.51,cd:1.34},rpk:{...WP.rpk,r:49,s:10,a:.41,cd:1.16,n:9,sup:20},
    rshg2:{...WP.thermo,r:34,s:78,h:25,a:.34,cd:9.0},qlg10:{...WP.gl,r:38,s:25,h:8,a:.78,cd:5.4,n:1,sp:3,sup:35},
    gl40:{...WP.gl,r:34,s:22,h:6,a:.76,cd:4.9},
    lancet:{...WP.fpv,r:104,s:36,h:142,a:.78,cd:8.2},albatross2:{...WP.fpv,r:112,s:28,h:90,a:.72,cd:9.2},ch901:{...WP.fpv,r:96,s:32,h:112,a:.74,cd:8.8},skylark:{...WP.fpv,r:88,s:20,h:40,a:.7,cd:9.8},shahed136:{...WP.heavyDrone,r:118,s:70,h:110,a:.7,cd:12},rq11:{...WP.fpv,r:90,s:18,h:35,a:.76,cd:10},
    g3a3:{...WP.rifle,r:35,s:10,h:.2,a:.52,cd:1.36,n:3,sup:5},mk18:{...WP.m4a1,r:42,s:13,h:.3,a:.68,cd:1.14,n:3,sup:5},
    gp:{...WP.gl,s:20,a:.72,cd:5.2,n:1,sp:2.5,sup:31}
  });

  const member = (w,s,n,extra={}) => M(w,s,n,extra);
  const riflemen = (w,s,n,count,extra={}) => Array.from({length:count},(_,i)=>member(w,s,n+(count>1?" "+(i+1):""),extra));
  const medic = (w,s,label) => member(w,s,label,{medic:true});

  const set = (nation,kind,label,items) => { SIDES[nation][kind]=[label,items]; };
  const loadouts = {
    ua: {
      rifle:["Line infantry · AK-74M",[
        ...riflemen("ak74m","ak","AK-74M rifleman",7),
        member("rpk74","rpk","RPK-74 automatic rifleman"),
        member("gp25","gp","GP-25 grenadier"),
        member("rpg7v","rpg","RPG-7V operator")
      ]],
      assault:["UAR-15 assault section",[
        ...riflemen("uar15","m4","UAR-15 rifleman",4),
        member("pkm","pkm","PKM gunner"),member("gp25","gp","GP-25 grenadier"),
        member("rpg7v","rpg","RPG-7V operator")
      ]],
      sf:["SSO · HK416 special operations",[
        member("hk416","m4","HK416 team leader"),member("hk416","m4","HK416 operator"),
        member("uar10","dmr","UAR-10 designated marksman rifle"),member("gp25","gp","GP-25 grenadier"),
        member("at4","at4","AT4 operator"),medic("hk416","m4","Combat medic")
      ]]
    },
    ru: {
      rifle:["Motor rifle squad · AK-74M",[
        ...riflemen("ak12","ak","AK-12 rifleman",4),member("rpk74","rpk","RPK-74M automatic rifleman"),
        member("gp25","gp","GP-25 grenadier"),member("rpg7v","rpg","RPG-7V operator")
      ]],
      assault:["Shturmoviki · AK-12 assault section",[
        ...riflemen("ak12","ak","AK-12 assault rifleman",3),member("pkp","pkm","PKP gunner"),
        member("gp25","gp","GP-25 grenadier"),member("rshg2","rpg","RShG-2 thermobaric rocket operator")
      ]],
      sf:["Spetsnaz · Special operations group",[
        member("ak12","ak","AK-12 operator"),member("ak12","ak","AK-12 operator"),
        member("pkp","pkm","PKP gunner"),member("svd","dmr","SVD marksman rifle"),
        member("rpg7v","rpg","RPG-7V operator"),medic("ak12","ak","Combat medic")
      ]]
    },
    tw: {
      rifle:["Line infantry · T91",[
        ...riflemen("t91","t91","T91 rifleman",6),member("t75","lmg","T75 automatic rifleman"),
        member("t85gl","t85","T85 40 mm grenade launcher operator"),member("kestrel","at4","Kestrel 66 mm light anti-armour rocket operator")
      ]],
      assault:["Yǒngshì · Assault section",[
        ...riflemen("t91","t91","T91 assault rifleman",4),member("t75","lmg","T75 gunner"),
        member("t85gl","t85","T85 40 mm grenade launcher operator"),member("kestrel","at4","Kestrel 66 mm light anti-armour rocket operator")
      ]],
      sf:["Liǎngqīng · Special operations group",[
        member("t91","t91","T91 rifle operator"),member("t91","t91","T91 rifle operator"),
        member("t93","dmr","T93 sniper rifle marksman"),member("t85gl","t85","T85 40 mm grenade launcher operator"),
        member("kestrel","at4","Kestrel 66 mm light anti-armour operator"),medic("t91","t91","Combat medic")
      ]]
    },
    cn: {
      rifle:["Line infantry · QBZ-191",[
        ...riflemen("qbz191","qbz","QBZ-191 rifleman",6),member("qjb201","lmg","QJB-201 light machine gunner"),
        member("qlg10","gp","QLG-10 automatic grenade launcher operator"),member("pf89","rpg","PF-89 anti-armour rocket operator")
      ]],
      assault:["Zhǎnjī Bīng · Assault section",[
        ...riflemen("qbz191","qbz","QBZ-191 assault rifleman",3),member("qjb201","lmg","QJB-201 light machine gunner"),
        member("qlg10","gp","QLG-10 automatic grenade launcher operator"),member("pf89","rpg","PF-89 anti-armour rocket operator")
      ]],
      sf:["Tèzhǒng Bùduì · Special operations",[
        member("qbz191","qbz","QBZ-191 operator"),member("qbz191","qbz","QBZ-191 operator"),
        member("qbu191","dmr","QBU-191 marksman rifle operator"),member("qjy201","pkm","QJY-201 general-purpose machine gunner"),
        member("qlg10","gp","QLG-10 automatic grenade launcher operator"),medic("qbz191","qbz","Combat medic")
      ]]
    },
    il: {
      rifle:["Infantry section · Tavor",[
        ...riflemen("tavorx95","tavor","Tavor X95 rifleman",5),member("negev","lmg","Negev gunner"),
        member("gl40","gp","GL-40 under-barrel grenade launcher operator"),member("matador","rpg","MATADOR RGW-90 operator")
      ]],
      assault:["Givati · Assault section",[
        ...riflemen("tavorx95","tavor","Tavor X95 assault rifleman",4),member("negev","lmg","Negev gunner"),
        member("gl40","gp","GL-40 under-barrel grenade launcher operator"),member("matador","rpg","MATADOR RGW-90 operator")
      ]],
      sf:["Shayetet 13 · Special operations",[
        member("tavorx95","tavor","Tavor X95 special operations operator"),member("tavorx95","tavor","Tavor X95 special operations operator"),
        member("sr25","dmr","SR-25 designated marksman rifle"),member("negev","lmg","Negev support gunner"),
        member("gl40","gp","GL-40 under-barrel grenade launcher operator"),medic("tavorx95","tavor","Combat medic")
      ]]
    },
    ps: {
      rifle:["Light infantry group · AK-pattern",[
        ...riflemen("akm","ak","AKM rifleman",2),member("pkm","pkm","PKM gunner"),
        member("gp25","gp","GP-25 grenade launcher operator"),member("rpg7v","rpg","RPG-7 operator")
      ]],
      assault:["Quwwat al-Nukhba · Assault group",[
        ...riflemen("akm","ak","AKM assault rifleman",2),member("pkm","pkm","PKM gunner"),
        member("gp25","gp","GP-25 grenade launcher operator"),member("rpg7v","rpg","RPG-7 operator")
      ]],
      sf:["Special operations cell",[
        member("akm","ak","AKM operator"),member("akm","ak","AKM operator"),
        member("svd","dmr","SVD marksman rifle"),member("pkm","pkm","Support gunner"),
        medic("akm","ak","Combat medic")
      ]]
    },
    ir: {
      rifle:["Line infantry · Khaybar",[
        ...riflemen("g3a3","ak","G3A3 rifleman",4),member("pkm","pkm","PKM gunner"),
        member("gp25","gp","GP-25 grenade launcher operator"),member("rpg7v","rpg","RPG-7 operator")
      ]],
      assault:["Niruyeh-ye Taqassomi · Assault",[
        ...riflemen("g3a3","ak","G3A3 assault rifleman",3),member("pkm","pkm","PKM gunner"),
        member("gp25","gp","GP-25 grenade launcher operator"),member("rpg7v","rpg","RPG-7 operator")
      ]],
      sf:["Niru-ye Vizheh · Special operations",[
        member("khaybar","ak","Khaybar special operations rifleman"),member("g3a3","ak","G3A3 special operations rifleman"),
        member("svd","dmr","SVD marksman rifle"),member("pkm","pkm","Support gunner"),
        member("rpg7v","rpg","RPG-7V operator"),medic("khaybar","ak","Combat medic")
      ]]
    },
    us: {
      rifle:["Rifle squad · M4A1",[
        ...riflemen("m4a1","m4","M4A1 rifleman",6),member("m249","lmg","M249 automatic rifleman"),
        member("m320","gp","M320 grenade launcher operator"),member("at4","at4","AT4 anti-armour rocket operator")
      ]],
      assault:["Assault squad · M27",[
        ...riflemen("m27","m4","M27 IAR rifleman",4),member("m240b","m2","M240B machine gunner"),
        member("m320","gp","M320 grenade launcher operator"),member("at4","at4","AT4 anti-armour rocket operator")
      ]],
      sf:["Special Forces · HK416 team",[
        member("mk18","m4","Mk 18 CQBR operator"),member("mk18","m4","Mk 18 CQBR operator"),
        member("m110","dmr","M110 semi-automatic sniper system marksman"),member("m240b","m2","M240B machine gunner"),
        member("m320","gp","M320 grenade launcher operator"),member("javelin","javelin","Javelin operator"),
        medic("mk18","m4","Combat medic")
      ]]
    }
  };

  for (const [nation,classes] of Object.entries(loadouts)) {
    for (const [kind,[label,items]] of Object.entries(classes)) set(nation,kind,label,items);
  }

  const originalSpawn = spawn;
  spawn = function(p,k,lane,free,at) {
    const u = originalSpawn(p,k,lane,free,at);
    if (!u || u.K?.armor) return u;
    const role = profiles[u.k];
    if (!role) return u;
    u.moveFactor = role.speed;
    for (const m of u.m) {
      const base = role.hp;
      m.hp = base;
      m.max = base;
      m.classRole = u.k;
      m.armourClass = role.armour;
      const oldReduction = clamp(m.damageReduction||0,0,.8);
      m.damageReduction = 1-(1-oldReduction)*(1-role.armour);
      m.moveFactor = role.speed;
      m.unitNerve = (m.unitNerve||0)+(role.nerve-1);
      m.visualKit = role.kit;
      if (m.medic || /medic|corpsman|doc/i.test(m.label||"")) {
        m.medic = true;
        m.visualKit = role.kit+4;
      }
    }
    return u;
  };

  // Unit movement and individual soldier movement use the same class doctrine.
  const originalMoveSquad = moveSquad;
  moveSquad = function(u,dt) {
    const factor = u && !u.K?.armor ? infantryCostMoveFactor(u) : 1;
    return originalMoveSquad(u,dt*factor);
  };

  // A medic is preferentially selected for casualty care; lane restrictions remain unchanged.
  const originalFindRescuer = findRescuer;
  findRescuer = function(c) {
    const ordinary = originalFindRescuer(c);
    if (!ordinary) return ordinary;
    const lane = c.lane ?? LANES.reduce((best,y,i)=>Math.abs(y-c.y)<Math.abs(LANES[best]-c.y)?i:best,0);
    let best=ordinary, bestScore=Math.hypot(ordinary.x-c.x,ordinary.y-c.y)+(ordinary.medic?-10:0);
    for (const u of G.U) {
      if (u.p!==c.p||u.K.armor||u.lane!==lane) continue;
      for (const m of u.m) {
        if (m.hp<=0||m.res||(m.pin||0)>78||m.s==="remote") continue;
        const score=Math.hypot(m.x-c.x,m.y-c.y)+(u.id===c.uid?0:4)+(u.k==="eng"?2:0)-(m.medic?10:0);
        if (score<bestScore&&Math.hypot(m.x-c.x,m.y-c.y)<46){best=m;bestScore=score}
      }
    }
    return best;
  };

  // Medical personnel treat faster and improve the chance of returning a casualty.
  const originalCasualties = casualties;
  casualties = function(dt) {
    if (G?.cas) for (const c of G.cas) {
      if (c.stage==="treat"&&c.r?.medic) c.t=Math.max(0,(c.t||0)-dt*.65);
    }
    return originalCasualties(dt);
  };

  // Give the combat medic a visible armband and special-operations troops a distinct kit.
  window.IRON_LINE_INFANTRY_DOCTRINE = Object.freeze({version:"0.13.0",profiles,weaponDrivenDamage:true});
})();
