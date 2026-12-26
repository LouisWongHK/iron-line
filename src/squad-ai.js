/* IRON LINE — national squad sizes, fire-team bounding, cover seeking and casualty rescue. */
(() => {
  "use strict";
  const DOCTRINE={ua:{size:10,label:"10-person gameplay baseline"},ru:{size:7,label:"7-person gameplay baseline"},tw:{size:9,label:"9-person gameplay baseline"},cn:{size:9,label:"9-person gameplay baseline"},il:{size:8,label:"8-person gameplay baseline"},ps:{size:6,label:"6-person gameplay baseline"},ir:{size:8,label:"8-person gameplay baseline"},us:{size:9,label:"9-person gameplay baseline"}};
  const EXTRA={ua:[["ak74m","ak","AK-74M rifleman"],["ak74m","ak","AK-74M rifleman"],["ak74m","ak","AK-74M rifleman"],["ak74m","ak","AK-74M rifleman"]],ru:[["rifle","ak","Rifleman"]],tw:[["rifle","t91","Rifleman"],["rifle","t91","Rifleman"],["rifle","t91","Rifleman"]],cn:[["rifle","qbz","Rifleman"],["rifle","qbz","Rifleman"]]};
  function buildRoster(P,k,entry){
    let source=(entry?.[1]||[]).map(m=>({...m}));
    if(k!=="rifle")return source;
    const size=DOCTRINE[P?.key]?.size||source.length;
    if(P?.key==="tw"&&source.length>=6){const o=source;source=[o[0],o[1],o[3],o[5],{w:"rifle",s:"t91",n:"Squad leader"},o[2],o[4],{w:"rifle",s:"t91",n:"Rifleman"},{w:"rifle",s:"t91",n:"Rifleman"}];}
    for(const [w,s,n] of (EXTRA[P?.key]||[]))if(source.length<size)source.push({w,s,n});
    while(source.length<size&&source.length)source.push({...source[source.length-1]});
    return source.slice(0,size).map(m=>({...m,role:m.n||"Rifleman"}));
  }
  function traitsFor(seed){const a=Math.abs(Math.sin((seed+1)*12.9898)),b=Math.abs(Math.sin((seed+7)*78.233)),c=Math.abs(Math.sin((seed+13)*37.719));return{reaction:.82+a*.36,discipline:.82+b*.36,morale:.82+c*.36,experience:0};}
  function persistentTraits(record){if(!record.traits)record.traits=traitsFor((record.id||0)*17+(record.slot||0)*31);record.traits.experience=record.xp||0;return{...record.traits};}
  function setMode(u,mode){if(!u||u.k!=="rifle"||mode!=="hold")return false;u.teamAI=null;u.rescueTask=null;u.boundingAI=null;u.m.forEach(m=>{m.aiGoal=null;m.aiCover=null;m.aiMoving=false;});return true;}

  const baseSpawn=spawn;
  spawn=function(...args){
    const u=baseSpawn(...args);
    if(u)u.m.forEach((m,i)=>{
      m.traits=m.traits||traitsFor(u.id*19+i*7);
      if(u.k==="rifle"&&!u.K?.armor&&u.m.length>=4)m.fireteam=i<Math.ceil(u.m.length/2)?"alpha":"bravo";
    });
    return u;
  };
  const baseEnlist=enlist;
  enlist=function(u){baseEnlist(u);if(G?.camp&&u?.p===G.me){const C=campSave();for(const m of u.m){const r=C.roster.concat(G.recs||[]).find(x=>x.id===m.rid);if(r)m.traits=persistentTraits(r);}}};

  const baseAdvance=advance;
  advance=function(u){
    baseAdvance(u);
    if(!u||u.K?.armor||u.k!=="rifle"||u.m.length<4){if(u)u.boundingAI=null;return}
    u.teamAI=null;u.rescueTask=null;
    const split=Math.ceil(u.m.length/2);
    u.m.forEach((m,i)=>{m.fireteam=i<split?"alpha":"bravo";m.aiCover=null;m.aiGoal=null;});
    u.boundingAI={mode:"bounding",coverTeam:"alpha",moveTeam:"bravo",anchorX:u.x,boundDistance:7.5,phase:0};
    if(G.sel===u.id)panel();
  };

  function updateFireTeamBounding(dt){
    if(!G)return;
    for(const u of G.U){
      const ai=u.boundingAI;if(!ai)continue;
      if(u.K?.armor||u.k!=="rifle"||u.order!=="adv"||u.charge||u.dig||u.lay||u.teamAI?.mode==="rescue"){u.boundingAI=null;continue}
      if(u.cover)continue;
      const coverAlive=u.m.some(m=>m.hp>0&&m.fireteam===ai.coverTeam),moveAlive=u.m.some(m=>m.hp>0&&m.fireteam===ai.moveTeam);
      if(!coverAlive||!moveAlive){u.boundingAI=null;continue}
      const dir=G.P[u.p].dir,progress=(u.x-ai.anchorX)*dir;
      if(progress>=ai.boundDistance){
        ai.anchorX=u.x;
        const previous=ai.coverTeam;ai.coverTeam=ai.moveTeam;ai.moveTeam=previous;
        ai.phase++;ai.boundDistance=6.5+R()*2.5;
        if(G.sel===u.id)panel();
      }
    }
  }

  function updateCoverSeeking(dt){
    if(!G)return;
    for(const u of G.U){
      if(u.K?.armor||u.cover||u.teamAI?.mode==="rescue")continue;
      if(u.order==="retreat"||u.order==="back"){u.m.forEach(m=>m.aiCover=null);continue}
      for(const m of u.m){
        if(m.hp<=0||m.res)continue;
        const closeEnemy=G.U.some(e=>e.p!==u.p&&e.lane===u.lane&&Math.abs(e.x-m.x)<12&&e.m.some(x=>x.hp>0));
        if(m.aiCover){
          if(!G.covers.includes(m.aiCover)||Math.abs(m.aiCover.x-u.x)>16)m.aiCover=null;
          else{
            m.aiCoverT=Math.max(0,(m.aiCoverT||0)-dt);
            if(m.aiCoverT<=0&&(m.pin||0)<9&&!closeEnemy)m.aiCover=null;
          }
        }
        if(m.aiCover||(m.pin||0)<22&&(m.hit||0)<.1&&!closeEnemy)continue;
        const candidates=G.covers.filter(c=>c.lane===u.lane&&Math.abs(c.x-m.x)>1.5&&Math.abs(c.x-m.x)<10&&!u.m.some(other=>other!==m&&other.aiCover===c)&&!G.U.some(other=>other!==u&&other.m.some(mm=>mm.aiCover===c)));
        candidates.sort((a,b)=>Math.abs(a.x-m.x)-Math.abs(b.x-m.x));
        if(candidates[0]){m.aiCover=candidates[0];m.aiCoverT=2.2+R()*1.5;}
      }
    }
  }

  const baseSlot=slot;
  slot=function(u,m,i){
    if(u&&!u.K?.armor&&u.teamAI?.mode==="rescue"&&m.aiGoal)return{x:m.aiGoal.x,y:m.aiGoal.y};
    if(u&&!u.K?.armor&&!u.cover&&m.aiCover){
      const members=u.m.filter(x=>x.aiCover===m.aiCover),idx=members.indexOf(m),dir=G.P[u.p].dir;
      return{x:m.aiCover.x-dir*(m.aiCover.type==="trench"?.1:1.7)+(idx%2?-.35:.35),y:LANES[u.lane]+(idx-(members.length-1)/2)*.72+.6};
    }
    if(u&&!u.K?.armor&&!u.cover&&u.boundingAI&&m.fireteam){
      const ai=u.boundingAI,team=m.fireteam,anchor=team===ai.coverTeam?ai.anchorX:u.x,members=u.m.filter(x=>x.fireteam===team),idx=members.indexOf(m),spacing=Math.min(1.5,8/Math.max(1,members.length));
      return{x:anchor-G.P[u.p].dir*(.5+(idx%2)*1.1),y:LANES[u.lane]+(idx-(members.length-1)/2)*spacing+.8};
    }
    return baseSlot(u,m,i);
  };

  const baseShoot=shoot;
  shoot=function(u,m,wi,wname,dt){
    if(m?.traits){const reaction=clamp(m.traits.reaction||1,.75,1.25),experience=clamp(m.traits.experience||0,0,8);dt*=reaction*(1+experience*.012);}
    if(u?.boundingAI&&m?.fireteam)dt*=m.fireteam===u.boundingAI.coverTeam?1.16:.88;
    return baseShoot(u,m,wi,wname,dt);
  };
  const baseHurt=hurt;
  hurt=function(u,m,d,by,kind){
    if(m?.aiCover&&!u?.cover&&Math.abs(m.x-m.aiCover.x)<2.8)d*=.58;
    return baseHurt(u,m,d,by,kind);
  };

  const baseFindRescuer=findRescuer;
  findRescuer=function(c){
    const rescuer=baseFindRescuer(c);if(!rescuer)return rescuer;
    const u=G.U.find(x=>x.m.includes(rescuer));if(!u)return rescuer;
    const countNear=(side)=>G.U.filter(x=>x.p===side).reduce((n,x)=>n+x.m.filter(m=>m.hp>0&&Math.hypot(m.x-c.x,(m.y-c.y)*1.2)<34).length,0);
    const friendCount=countNear(c.p),enemyCount=countNear(1-c.p);
    const brave=(rescuer.personality==="veteran"||rescuer.personality==="patriot"||(rescuer.traits?.discipline||1)>=1.14)&&(rescuer.traits?.experience>=2||rescuer.personality==="veteran"||rescuer.personality==="patriot")&&rescuer.hp>28&&(rescuer.pin||0)<35;
    if(enemyCount>friendCount+1&&(!brave||R()>.12))return null;
    u.teamAI={mode:"rescue",rescuer,casualty:c};u.boundingAI=null;
    u.rescueTask={soldier:c.m?.label||"Wounded soldier"};
    rescuer.aiGoal={x:c.x-c.dir*1.4,y:c.y};rescuer.aiMoving=true;return rescuer;
  };

  const baseStep=step;
  step=function(dt){
    if(G&&!G.pause&&!(G.camp&&G.deploy)){
      updateFireTeamBounding(dt);
      updateCoverSeeking(dt);
      for(const u of G.U){if(u.K?.armor||u.teamAI?.mode!=="rescue")continue;
        const c=u.teamAI.casualty;let rescuer=u.teamAI.rescuer;
        if(!c||c.gone||!G.cas.includes(c)){u.teamAI=null;u.rescueTask=null;for(const m of u.m){m.aiGoal=null;m.aiMoving=false;m.res=null;}continue;}
        if(!rescuer||rescuer.hp<=0||!u.m.includes(rescuer)){if(rescuer)rescuer.res=null;rescuer=u.m.find(m=>m.hp>0&&!m.res&&(m.pin||0)<78);if(rescuer){rescuer.res=c;c.r=rescuer;u.teamAI.rescuer=rescuer;}else{u.teamAI=null;u.rescueTask=null;continue;}}
        rescuer.aiGoal={x:c.x-c.dir*(c.stage==="drag"?1.7:1.4),y:c.y};rescuer.aiMoving=true;
      }
    }
    return baseStep(dt);
  };
  window.IRON_LINE_SQUAD_AI={doctrine:DOCTRINE,buildRoster,traitsFor,persistentTraits,setMode,updateFireTeamBounding,updateCoverSeeking,getDoctrine:key=>DOCTRINE[key]||null};
})();
