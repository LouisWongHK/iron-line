/* IRON LINE — national squad doctrine, fire-team AI, rescue support and tactical withdrawal. */
(() => {
  "use strict";

  // Gameplay roster baselines. Real formations vary by unit, period and task.
  const DOCTRINE = {
    ua:{size:10,alpha:5,label:"Reinforced 10-person section",note:"10-person reinforced gameplay roster requested for IRON LINE; not a universal Ukrainian establishment."},
    ru:{size:7,alpha:4,label:"7 dismount infantry",note:"Models a seven-person dismount element; mounted squad totals and field strengths vary."},
    tw:{size:9,alpha:4,label:"9-person infantry squad",note:"Based on a documented 4 + squad leader + 4 model; actual ROC formations vary."},
    cn:{size:9,alpha:5,label:"9-person gameplay baseline",note:"Configurable baseline; exact PLA squad composition varies by unit and role."}
  };

  const EXTRA = {
    ua:[["rifle","ak","Rifleman"],["rifle","m4","Bravo team leader"],["rifle","ak","Combat medic / rifleman"],["rifle","m4","Rifleman"]],
    ru:[["rifle","ak","Rifleman"]],
    tw:[["rifle","t91","Rifleman"],["rifle","t91","Combat medic / rifleman"],["rifle","t91","Rifleman"]],
    cn:[["rifle","qbz","Rifleman"],["rifle","qbz","Rifleman"]]
  };

  function buildRoster(P,k,entry) {
    let source=(entry?.[1]||[]).map(m=>({...m}));
    if(k!=="rifle") return source;
    const profile=DOCTRINE[P?.key]||{size:source.length,alpha:Math.ceil(source.length/2)};
    if(P?.key==="tw"&&source.length>=6){
      const original=source;
      source=[original[0],original[1],original[3],original[5],
        {w:"rifle",s:"t91",n:"Squad leader"},
        original[2],original[4],
        {w:"rifle",s:"t91",n:"Rifleman"},
        {w:"rifle",s:"t91",n:"Rifleman"}];
    }
    for(const [w,s,n] of (EXTRA[P?.key]||[])) if(source.length<profile.size) source.push({w,s,n});
    while(source.length<profile.size) source.push({...source[source.length%Math.max(1,source.length)]});
    const alpha=Math.min(profile.size,profile.alpha||Math.ceil(profile.size/2));
    return source.slice(0,profile.size).map((m,i)=>({
      ...m,fireteam:P?.key==="tw"&&i===4?"hq":i<alpha?"alpha":"bravo",
      fireteamLeader:i===0||(P?.key==="tw"?i===5:i===alpha),
      role:m.n||"Rifleman"
    }));
  }

  function traitsFor(seed) {
    const a=Math.abs(Math.sin((seed+1)*12.9898)),b=Math.abs(Math.sin((seed+7)*78.233)),c=Math.abs(Math.sin((seed+13)*37.719));
    return {reaction:.82+a*.36,discipline:.82+b*.36,morale:.82+c*.36,experience:0};
  }
  function persistentTraits(record) {
    if(!record.traits) record.traits=traitsFor((record.id||0)*17+(record.slot||0)*31);
    record.traits.experience=record.xp||0;
    return {...record.traits};
  }

  const average=(members,key)=>members.length?members.reduce((n,m)=>n+m[key],0)/members.length:0;
  const membersOf=(u,team)=>u.m.filter(m=>((m.fireteam||"alpha")===team||(team==="alpha"&&m.fireteam==="hq"))&&m.hp>0);
  const direction=u=>G.P[u.p].dir;
  const coverPosition=(c,dir)=>c.x-dir*(c.type==="trench"?.1:1.7);

  function nearestCover(x,lane,dir,kind="any",used=[]) {
    if(!G?.covers)return null;
    const choices=G.covers.filter(c=>{
      if(c.lane!==lane||used.includes(c.id))return false;
      if(G._coverOwner&&G.U.some(o=>o!==G._coverOwner&&o.p===G._coverOwner.p&&o.cover===c))return false;
      const delta=(c.x-x)*dir;
      if(kind==="forward"&&(delta<1.2||delta>27))return false;
      if(kind==="rear"&&(delta>-.8||delta< -28))return false;
      if(kind==="near"&&Math.abs(delta)>13)return false;
      return true;
    });
    choices.sort((a,b)=>{
      const score=c=>Math.abs(c.x-x)+(c.type==="trench"?-3:c.type==="ruin"?-2:c.type==="bags"?-1:0);
      return score(a)-score(b);
    });
    return choices[0]||null;
  }

  function setMemberGoal(m,x,y,cover,moving) {
    m.aiGoal={x,y};
    m.aiCover=cover||null;
    m.aiMoving=!!moving;
  }
  function teamGoal(u,team,x,cover,moving) {
    const group=membersOf(u,team),dir=direction(u),mid=(group.length-1)/2;
    group.forEach((m,i)=>{
      const spread=(i-mid)*.72;
      setMemberGoal(m,x+((i%2)?spread*.28:-spread*.28),LANES[u.lane]+spread,cover,moving);
    });
  }
  function holdTeam(u,team,coverOverride=null) {
    const group=membersOf(u,team);
    group.forEach(m=>{
      G._coverOwner=u;
      const c=coverOverride||m.aiCover||(u.cover||nearestCover(m.x,u.lane,direction(u),"near"));
      G._coverOwner=null;
      const close=c&&Math.abs(m.x-coverPosition(c,direction(u)))<4;
      if(c&&close){
        setMemberGoal(m,coverPosition(c,direction(u)),LANES[u.lane]+(m.y-LANES[u.lane])*.35,c,false);
      } else if(c){
        setMemberGoal(m,coverPosition(c,direction(u)),LANES[u.lane]+(m.y-LANES[u.lane])*.35,c,true);
      } else setMemberGoal(m,m.x,m.y,null,false);
    });
  }
  function pickTeamCover(u,team,kind,used=[]) {
    const group=membersOf(u,team),x=average(group,"x");
    G._coverOwner=u;
    const c=nearestCover(x,u.lane,direction(u),kind,used);
    G._coverOwner=null;
    return c;
  }

  function startBoundPhase(u,team) {
    const group=membersOf(u,team),other=team==="alpha"?"bravo":"alpha";
    if(!group.length){u.teamAI={mode:"hold"};u.order="hold";return}
    const x=average(group,"x"),used=u.aiUsedCovers||[];
    const cover=pickTeamCover(u,team,"forward",used);
    const target=cover?coverPosition(cover,direction(u)):clamp(x+direction(u)*10,3,LEN-3);
    u.teamAI={mode:"bound",movingTeam:team,targetX:target,targetCover:cover,elapsed:0};
    teamGoal(u,team,target, null,true);
    holdTeam(u,other);
    if(u.order!=="retreat")u.order="adv";
  }

  function finishBoundPhase(u) {
    const state=u.teamAI,team=state.movingTeam,group=membersOf(u,team);
    group.forEach(m=>{
      const c=state.targetCover||nearestCover(m.x,u.lane,direction(u),"near");
      const settled=c&&Math.abs(m.x-coverPosition(c,direction(u)))<3.2;
      setMemberGoal(m,m.x,m.y,settled?c:null,false);
    });
    if(state.targetCover) (u.aiUsedCovers||(u.aiUsedCovers=[])).push(state.targetCover.id);
    const next=team==="alpha"?"bravo":"alpha";
    const x=average(membersOf(u,next),"x");
    if((direction(u)>0&&x>=LEN-5)||(direction(u)<0&&x<=5)){
      u.teamAI={mode:"hold"};u.order="hold";return;
    }
    startBoundPhase(u,next);
  }

  function startRetreatPhase(u,team) {
    const group=membersOf(u,team),other=team==="alpha"?"bravo":"alpha";
    if(!group.length){u.teamAI={mode:"retreat",movingTeam:other,targetX:null,elapsed:0};return}
    const x=average(group,"x"),used=u.retreatUsedCovers||[];
    const cover=pickTeamCover(u,team,"rear",used);
    const target=cover?coverPosition(cover,direction(u)):clamp(x-direction(u)*10,3,LEN-3);
    u.teamAI={mode:"retreat",movingTeam:team,targetX:target,targetCover:cover,elapsed:0};
    teamGoal(u,team,target,null,true);
    holdTeam(u,other);
    u.order="hold";
  }
  function finishRetreatPhase(u) {
    const state=u.teamAI,team=state.movingTeam,group=membersOf(u,team);
    group.forEach(m=>{
      const c=state.targetCover||nearestCover(m.x,u.lane,direction(u),"near");
      const settled=c&&Math.abs(m.x-coverPosition(c,direction(u)))<3.2;
      setMemberGoal(m,m.x,m.y,settled?c:null,false);
    });
    if(state.targetCover)(u.retreatUsedCovers||(u.retreatUsedCovers=[])).push(state.targetCover.id);
    const next=team==="alpha"?"bravo":"alpha";
    if(!membersOf(u,next).length){setMode(u,"hold");toast("TACTICAL WITHDRAWAL COMPLETE",1300);return}
    startRetreatPhase(u,next);
  }

  function setMode(u,mode) {
    if(!u||u.k!=="rifle")return false;
    u.teamTactics=mode;
    u.aiUsedCovers=[];
    if(mode==="bound"){
      const previous=u.cover;
      u.cover=null;u.charge=false;u.order="adv";
      const first=membersOf(u,"alpha").length?"alpha":"bravo";
      if(previous){
        membersOf(u,"bravo").forEach(m=>m.aiCover=previous);
      }
      startBoundPhase(u,first);
    } else if(mode==="retreat"){
      u.cover=null;u.charge=false;u.retreatUsedCovers=[];u.order="hold";
      startRetreatPhase(u,membersOf(u,"alpha").length?"alpha":"bravo");
    } else {
      u.order="hold";u.cover=u.cover||null;u.teamAI={mode:"hold"};
      for(const team of ["alpha","bravo"])holdTeam(u,team,u.cover);
    }
    if(u.id===G?.sel&&typeof panel==="function")panel();
    return true;
  }

  function initSquad(u) {
    if(u.k!=="rifle")return;
    const half=Math.ceil(u.m.length/2);
    u.rosterSize=u.m.length;
    u.m.forEach((m,i)=>{
      m.fireteam=m.fireteam||(i<half?"alpha":"bravo");
      m.fireteamLeader=!!m.fireteamLeader||i===0||i===half;
      m.traits=m.traits||traitsFor(u.id*19+i*7);
    });
    if(!u.teamAI){
      if(u.order==="adv"&&!u.cover)setMode(u,"bound");
      else setMode(u,"hold");
    }
  }

  function updateSquads(dt) {
    if(!G||G.deploy)return;
    for(const u of G.U){
      if(u.k!=="rifle")continue;
      if(!u.teamAI)initSquad(u);
      if(u.order==="retreat"&&u.teamAI.mode!=="retreat")setMode(u,"retreat");
      if(u.order==="adv"&&u.teamAI.mode!=="bound")setMode(u,"bound");
      if(G.camp&&u.order==="hold"&&u.teamAI.mode==="bound"&&((direction(u)>0&&u.x>=LEN-3)||(direction(u)<0&&u.x<=3)))setMode(u,"hold");
      const state=u.teamAI;
      if(!state)continue;
      if(state.mode==="bound"||state.mode==="retreat"){
        state.elapsed=(state.elapsed||0)+dt;
        const group=membersOf(u,state.movingTeam),avg=average(group,"x");
        const reached=state.targetX==null||Math.abs(avg-state.targetX)<1.65;
        if(reached||state.elapsed>16){
          if(state.mode==="bound")finishBoundPhase(u);
          else finishRetreatPhase(u);
        }
        u.x=average(u.m,"x");
        if(!G.camp&&u.order==="adv"&&(direction(u)>0?u.x>=LEN-3:u.x<=3)){
          const enemy=G.P[1-u.p];enemy.morale-=u.m.length*4;u.m.forEach(m=>m.hp=0);u.order="hold";u.teamAI={mode:"hold"};toast(G.P[u.p].D.short+" BREAKS THROUGH",1500);
        }
      } else if(state.mode==="rescue"){
        u.x=average(u.m,"x");
        const casualty=G.cas.find(c=>!c.gone&&c.uid===u.id);
        const active=!!casualty;
        if(casualty&&state.rescuer){
          if(casualty.stage==="go")state.rescuer.aiGoal={x:casualty.x-casualty.dir*1.4,y:casualty.y};
          else if(casualty.stage==="drag")state.rescuer.aiGoal={x:casualty.x-casualty.dir*1.7,y:casualty.y+.1};
        }
        if(!active){
          const resume=u.resumeOrder==="adv"?"bound":"hold";
          u.rescueTask=null;u.resumeOrder=null;setMode(u,resume);
        }
      } else if(state.mode==="hold"){
        u.x=average(u.m,"x");
        // Seek nearby usable cover if the squad is exposed and under pressure.
        for(const m of u.m){
          if(m.hp<=0)continue;
          if(m.aiMoving&&m.aiGoal&&Math.hypot(m.x-m.aiGoal.x,m.y-m.aiGoal.y)<1.15){
            m.aiMoving=false;m.aiGoal={x:m.x,y:m.y};
          }
          if(m.aiCover||m.aiMoving)continue;
          if((m.pin||0)<18&&!G.U.some(e=>e.p!==u.p&&e.lane===u.lane&&e.m.some(n=>n.hp>0&&Math.abs(n.x-m.x)<18)))continue;
          const c=pickTeamCover(u,m.fireteam||"alpha","near",[]);
          if(c&&Math.abs(m.x-coverPosition(c,direction(u)))<12){
            setMemberGoal(m,coverPosition(c,direction(u)),LANES[u.lane],c,true);
          }
        }
      }
    }
  }

  // National roster and individual traits are applied before the first battle tick.
  const baseSpawn=spawn;
  spawn=function(...args){
    const u=baseSpawn(...args);
    if(u&&u.k==="rifle"){
      const half=Math.ceil(u.m.length/2);u.rosterSize=u.m.length;u.teamAI=null;
      u.m.forEach((m,i)=>{m.fireteam=m.fireteam||(i<half?"alpha":"bravo");m.fireteamLeader=!!m.fireteamLeader||i===0||i===half;m.traits=m.traits||traitsFor(u.id*19+i*7)});
    } else if(u)u.m.forEach((m,i)=>{m.traits=m.traits||traitsFor(u.id*19+i*7)});
    return u;
  };

  const baseEnlist=enlist;
  enlist=function(u){
    baseEnlist(u);
    if(G?.camp&&u?.p===G.me){
      const C=campSave();
      for(const m of u.m){
        const record=C.roster.concat(G.recs||[]).find(r=>r.id===m.rid);
        if(record)m.traits=persistentTraits(record);
      }
    }
  };

  const baseSlot=slot;
  slot=function(u,m,i){
    if(u?.k==="rifle"&&m.aiGoal&&u.teamAI)return {x:m.aiGoal.x,y:m.aiGoal.y};
    return baseSlot(u,m,i);
  };

  const baseMove=moveSquad;
  moveSquad=function(u,dt){
    if(u?.k==="rifle"&&u.teamAI&&["bound","retreat","rescue","hold"].includes(u.teamAI.mode))return;
    return baseMove(u,dt);
  };

  const baseHurt=hurt;
  hurt=function(u,m,d,by,kind){
    if(u?.k==="rifle"&&m){
      const shared=u.cover;
      if(m.aiMoving)u.cover=null;
      else if(m.aiCover)u.cover=m.aiCover;
      try{return baseHurt(u,m,d,by,kind)}finally{u.cover=shared}
    }
    return baseHurt(u,m,d,by,kind);
  };

  const baseShoot=shoot;
  shoot=function(u,m,wi,wname,dt){
    if(m?.traits){
      const reaction=clamp(m.traits.reaction||1,.75,1.25);
      const experience=clamp(m.traits.experience||0,0,8);
      dt*=reaction*(1+experience*.012);
    }
    return baseShoot(u,m,wi,wname,dt);
  };

  const baseAdvance=advance;
  advance=function(u){
    const result=baseAdvance(u);
    if(u?.k==="rifle")setMode(u,"bound");
    return result;
  };

  const baseFindRescuer=findRescuer;
  findRescuer=function(c){
    const rescuer=baseFindRescuer(c);
    if(!rescuer)return rescuer;
    const u=G.U.find(x=>x.id===c.uid&&x.k==="rifle");
    if(!u)return rescuer;
    u.resumeOrder=u.order;
    u.order="hold";
    u.cover=null;
    u.teamAI={mode:"rescue",rescuer};
    u.rescueTask={soldier:c.m?.label||"Wounded soldier",fireteam:c.m?.fireteam||"alpha"};
    rescuer.aiGoal={x:c.x-c.dir*1.4,y:c.y};rescuer.aiMoving=true;
    for(const m of u.m){
      if(m===rescuer)continue
      setMemberGoal(m,m.x,m.y,nearestCover(m.x,u.lane,direction(u),"near"),false);
    }
    const enemyNear=G.U.some(e=>e.p!==u.p&&e.lane===u.lane&&e.m.some(m=>m.hp>0&&Math.abs(m.x-c.x)<24));
    if(enemyNear&&(u.smokeCd||0)<=0){
      G.smokeZones=G.smokeZones||[];
      G.smokeZones.push({x:c.x,y:c.y,r:8,t:14});
      for(let n=0;n<16;n++)smoke(c.x+(R()-.5)*5,c.y+(R()-.5)*2,.2+R()*1.5,1.5+R()*2,3+R()*3,"#77766c",.5);
      u.smokeCd=30;
    }
    return rescuer;
  };

  const baseStep=step;
  step=function(dt){
    if(G&&!G.pause)updateSquads(dt);
    return baseStep(dt);
  };

  window.IRON_LINE_SQUAD_AI={
    doctrine:DOCTRINE,
    buildRoster,
    traitsFor,
    persistentTraits,
    setMode,
    update:updateSquads,
    getDoctrine:key=>DOCTRINE[key]||null
  };
})();
