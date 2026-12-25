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
        member("lmg","rpk","RPK-74 automatic rifleman"),
        member("gl","gp","GP-25 grenadier"),
        member("rpg","rpg","RPG-7V operator")
      ]],
      assault:["UAR-15 assault section",[
        ...riflemen("uar15","m4","UAR-15 rifleman",4),
        member("pkm","pkm","PKM gunner"),member("gl","gp","GP-25 grenadier"),
        member("rpg","rpg","RPG-7V operator")
      ]],
      sf:["SSO · HK416 special operations",[
        member("hk416","m4","HK416 team leader"),member("hk416","m4","HK416 operator"),
        member("dmr","dmr","Designated marksman"),member("gl","gp","Grenadier"),
        member("at4","at4","AT4 operator"),medic("hk416","m4","Combat medic")
      ]]
    },
    ru: {
      rifle:["Motor rifle squad · AK-74M",[
        ...riflemen("ak74m","ak","AK-74M rifleman",4),member("lmg","rpk","RPK-74 gunner"),
        member("gl","gp","GP-25 grenadier"),member("rpg","rpg","RPG-7V operator")
      ]],
      assault:["Shturmoviki · AK-12 assault section",[
        ...riflemen("ak12","ak","AK-12 assault rifleman",3),member("pkp","pkm","PKP gunner"),
        member("gl","gp","GP-25 grenadier"),member("thermo","rpg","Thermobaric operator")
      ]],
      sf:["Spetsnaz · Special operations group",[
        member("ak12","ak","AK-12 operator"),member("ak12","ak","AK-12 operator"),
        member("pkp","pkm","PKP gunner"),member("dmr","dmr","SVD marksman"),
        member("rpg","rpg","RPG-7 operator"),medic("ak12","ak","Combat medic")
      ]]
    },
    tw: {
      rifle:["Line infantry · T91",[
        ...riflemen("t91","t91","T91 rifleman",6),member("t75","lmg","T75 automatic rifleman"),
        member("gl","t85","T85 grenadier"),member("rpg","at4","Kestrel operator")
      ]],
      assault:["Yǒngshì · Assault section",[
        ...riflemen("t91","t91","T91 assault rifleman",4),member("t75","lmg","T75 gunner"),
        member("gl","t85","T85 grenadier"),member("rpg","at4","Kestrel operator")
      ]],
      sf:["Liǎngqīng · Special operations group",[
        member("hk416","m4","HK416 operator"),member("hk416","m4","HK416 operator"),
        member("precision","dmr","Precision marksman"),member("gl","t85","Grenadier"),
        member("at4","at4","Light anti-armour operator"),medic("hk416","m4","Combat medic")
      ]]
    },
    cn: {
      rifle:["Line infantry · QBZ-191",[
        ...riflemen("qbz191","qbz","QBZ-191 rifleman",6),member("qjy201","pkm","QJY-201 gunner"),
        member("gl","gp","Grenadier"),member("thermo","rpg","PF-89 operator")
      ]],
      assault:["Zhǎnjī Bīng · Assault section",[
        ...riflemen("qbz191","qbz","QBZ-191 assault rifleman",3),member("qjy201","pkm","QJY-201 gunner"),
        member("gl","gp","Grenadier"),member("thermo","rpg","PF-89 operator")
      ]],
      sf:["Tèzhǒng Bùduì · Special operations",[
        member("qbz191","qbz","QBZ-191 operator"),member("qbz191","qbz","QBZ-191 operator"),
        member("dmr","dmr","QBU marksman"),member("qjy201","pkm","QJY-201 support gunner"),
        member("gl","gp","Grenadier"),medic("qbz191","qbz","Combat medic")
      ]]
    },
    il: {
      rifle:["Infantry section · Tavor",[
        ...riflemen("tavor","tavor","Tavor rifleman",5),member("negev","lmg","Negev gunner"),
        member("gl","gp","Grenadier"),member("rpg","rpg","MATADOR operator")
      ]],
      assault:["Givati · Assault section",[
        ...riflemen("tavor","tavor","Tavor assault rifleman",4),member("negev","lmg","Negev gunner"),
        member("gl","gp","Grenadier"),member("rpg","rpg","MATADOR operator")
      ]],
      sf:["Shayetet 13 · Special operations",[
        member("hk416","m4","HK416 operator"),member("hk416","m4","HK416 operator"),
        member("dmr","dmr","Marksman"),member("negev","lmg","Negev support gunner"),
        member("gl","gp","Grenadier"),medic("hk416","m4","Combat medic")
      ]]
    },
    ps: {
      rifle:["Light infantry group · AK-pattern",[
        ...riflemen("akpattern","ak","AK-pattern rifleman",3),member("pkm","pkm","PKM gunner"),
        member("gl","gp","Grenadier"),member("rpg","rpg","RPG operator")
      ]],
      assault:["Quwwat al-Nukhba · Assault group",[
        ...riflemen("akpattern","ak","Assault rifleman",2),member("pkm","pkm","PKM gunner"),
        member("gl","gp","Grenadier"),member("thermo","rpg","Rocket operator")
      ]],
      sf:["Special operations cell",[
        member("m4a1","m4","Carbine operator"),member("akpattern","ak","Assault operator"),
        member("dmr","dmr","Marksman"),member("pkm","pkm","Support gunner"),
        medic("akpattern","ak","Combat medic")
      ]]
    },
    ir: {
      rifle:["Line infantry · Khaybar",[
        ...riflemen("khaybar","ak","Khaybar rifleman",4),member("pkm","pkm","PKM gunner"),
        member("gl","gp","Grenadier"),member("rpg","rpg","RPG operator")
      ]],
      assault:["Niruyeh-ye Taqassomi · Assault",[
        ...riflemen("khaybar","ak","Khaybar assault rifleman",3),member("pkm","pkm","PKM gunner"),
        member("gl","gp","Grenadier"),member("thermo","rpg","Thermobaric operator")
      ]],
      sf:["Niru-ye Vizheh · Special operations",[
        member("hk416","m4","Carbine operator"),member("khaybar","ak","Assault operator"),
        member("dmr","dmr","Marksman"),member("pkm","pkm","Support gunner"),
        member("rpg","rpg","Rocket operator"),medic("hk416","m4","Combat medic")
      ]]
    },
    us: {
      rifle:["Rifle squad · M4A1",[
        ...riflemen("m4a1","m4","M4A1 rifleman",6),member("m249","m2","M249 automatic rifleman"),
        member("gl","gp","M320 grenadier"),member("at4","at4","AT4 operator")
      ]],
      assault:["Assault squad · M27",[
        ...riflemen("m27","m4","M27 IAR rifleman",4),member("m249","m2","M249 gunner"),
        member("gl","gp","M320 grenadier"),member("at4","at4","AT4 operator")
      ]],
      sf:["Special Forces · HK416 team",[
        member("hk416","m4","HK416 operator"),member("hk416","m4","HK416 operator"),
        member("dmr","dmr","M110 marksman"),member("m249","m2","M249 gunner"),
        member("gl","gp","M320 grenadier"),member("javelin","javelin","Javelin operator"),
        medic("hk416","m4","Combat medic")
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
      const source = m.hp;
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
      if (source && source < base) m.hp = Math.min(base,source);
    }
    return u;
  };

  // Unit movement and individual soldier movement use the same class doctrine.
  const originalMoveSquad = moveSquad;
  moveSquad = function(u,dt) {
    const factor = u && !u.K?.armor ? (u.moveFactor||1) : 1;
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

  // Individual movement speed also applies while soldiers form up behind the squad.
  const originalStep = step;
  step = function(dt) {
    if (G?.U) for (const u of G.U) for (const m of u.m) {
      if (!m.veh && m.moveFactor) m._doctrineMoveFactor=m.moveFactor;
    }
    return originalStep(dt);
  };

  // Give the combat medic a visible armband and special-operations troops a distinct kit.
  window.IRON_LINE_INFANTRY_DOCTRINE = Object.freeze({version:"0.13.0",profiles,weaponDrivenDamage:true});
})();
