/* IRON LINE — national roster, soldier traits and casualty rescue support.
   No fire-team bounding, autonomous cover-seeking or split tactical retreats. */
(() => {
  "use strict";
  const DOCTRINE={ua:{size:10,label:"10-person gameplay baseline"},ru:{size:7,label:"7-person gameplay baseline"},tw:{size:9,label:"9-person gameplay baseline"},cn:{size:9,label:"9-person gameplay baseline"}};
  const EXTRA={ua:[["rifle","ak","Rifleman"],["rifle","m4","Rifleman"],["rifle","ak","Rifleman"],["rifle","m4","Rifleman"]],ru:[["rifle","ak","Rifleman"]],tw:[["rifle","t91","Rifleman"],["rifle","t91","Rifleman"],["rifle","t91","Rifleman"]],cn:[["rifle","qbz","Rifleman"],["rifle","qbz","Rifleman"]]};
  function buildRoster(P,k,entry){
    const source=(entry?.[1]||[]).map(m=>({...m}));
    if(k!=="rifle")return source;
    const size=DOCTRINE[P?.key]?.size||source.length;
    if(P?.key==="tw"&&source.length>=6){const o=source;source=[o[0],o[1],o[3],o[5],{w:"rifle",s:"t91",n:"Squad leader"},o[2],o[4],{w:"rifle",s:"t91",n:"Rifleman"},{w:"rifle",s:"t91",n:"Rifleman"}];}
    for(const [w,s,n] of (EXTRA[P?.key]||[]))if(source.length<size)source.push({w,s,n});
    while(source.length<size&&source.length)source.push({...source[source.length-1]});
    return source.slice(0,size).map(m=>({...m,role:m.n||"Rifleman"}));
  }
  function traitsFor(seed){const a=Math.abs(Math.sin((seed+1)*12.9898)),b=Math.abs(Math.sin((seed+7)*78.233)),c=Math.abs(Math.sin((seed+13)*37.719));return{reaction:.82+a*.36,discipline:.82+b*.36,morale:.82+c*.36,experience:0};}
  function persistentTraits(record){if(!record.traits)record.traits=traitsFor((record.id||0)*17+(record.slot||0)*31);record.traits.experience=record.xp||0;return{...record.traits};}
  function setMode(u,mode){if(!u||u.k!=="rifle"||mode!=="hold")return false;u.teamAI=null;u.m.forEach(m=>{m.aiGoal=null;m.aiCover=null;m.aiMoving=false;});return true;}
  const baseSpawn=spawn;
  spawn=function(...args){const u=baseSpawn(...args);if(u)u.m.forEach((m,i)=>{m.traits=m.traits||traitsFor(u.id*19+i*7);});return u;};
  const baseEnlist=enlist;
  enlist=function(u){baseEnlist(u);if(G?.camp&&u?.p===G.me){const C=campSave();for(const m of u.m){const r=C.roster.concat(G.recs||[]).find(x=>x.id===m.rid);if(r)m.traits=persistentTraits(r);}}};
  const baseSlot=slot;
  slot=function(u,m,i){if(u?.k==="rifle"&&u.teamAI?.mode==="rescue"&&m.aiGoal)return{x:m.aiGoal.x,y:m.aiGoal.y};return baseSlot(u,m,i);};
  const baseShoot=shoot;
  shoot=function(u,m,wi,wname,dt){if(m?.traits){const reaction=clamp(m.traits.reaction||1,.75,1.25),experience=clamp(m.traits.experience||0,0,8);dt*=reaction*(1+experience*.012);}return baseShoot(u,m,wi,wname,dt);};
  const baseFindRescuer=findRescuer;
  findRescuer=function(c){
    const rescuer=baseFindRescuer(c);if(!rescuer)return rescuer;
    const u=G.U.find(x=>x.m.includes(rescuer));if(!u)return rescuer;
    const countNear=(side)=>G.U.filter(x=>x.p===side).reduce((n,x)=>n+x.m.filter(m=>m.hp>0&&Math.hypot(m.x-c.x,(m.y-c.y)*1.2)<34).length,0);
    const friendCount=countNear(c.p),enemyCount=countNear(1-c.p);
    const brave=(rescuer.personality==="veteran"||rescuer.personality==="patriot"||(rescuer.traits?.discipline||1)>=1.14)&&(rescuer.traits?.experience>=2||rescuer.personality==="veteran"||rescuer.personality==="patriot")&&rescuer.hp>28&&(rescuer.pin||0)<35;
    if(enemyCount>friendCount+1&&(!brave||R()>.12))return null;
    u.teamAI={mode:"rescue",rescuer,casualty:c};
    u.rescueTask={soldier:c.m?.label||"Wounded soldier"};
    rescuer.aiGoal={x:c.x-c.dir*1.4,y:c.y};rescuer.aiMoving=true;return rescuer;
  };
  const baseStep=step;
  step=function(dt){
    if(G&&!G.pause){for(const u of G.U){if(u.k!=="rifle"||u.teamAI?.mode!=="rescue")continue;
      const c=u.teamAI.casualty;let rescuer=u.teamAI.rescuer;
      if(!c||c.gone||!G.cas.includes(c)){u.teamAI=null;u.rescueTask=null;for(const m of u.m){m.aiGoal=null;m.aiMoving=false;m.res=null;}continue;}
      if(!rescuer||rescuer.hp<=0||!u.m.includes(rescuer)){if(rescuer)rescuer.res=null;rescuer=u.m.find(m=>m.hp>0&&!m.res&&(m.pin||0)<78);if(rescuer){rescuer.res=c;c.r=rescuer;u.teamAI.rescuer=rescuer;}else{u.teamAI=null;u.rescueTask=null;continue;}}
      rescuer.aiGoal={x:c.x-c.dir*(c.stage==="drag"?1.7:1.4),y:c.y};rescuer.aiMoving=true;
    }}
    return baseStep(dt);
  };
  window.IRON_LINE_SQUAD_AI={doctrine:DOCTRINE,buildRoster,traitsFor,persistentTraits,setMode,getDoctrine:key=>DOCTRINE[key]||null};
})();