/* IRON LINE squad tactics v1 — individual soldier status, ammunition and fire discipline. */
(() => {
  "use strict";

  const AMMO = {
    rifle:[30,90,2.4], lmg:[100,300,3.2], pkm:[100,300,3.2], m2:[100,300,3.8],
    gl:[1,4,4.2], rpg:[1,3,5.0], thermo:[1,2,5.0], atgm:[1,2,6.0],
    fpv:[1,2,5.0], heavyDrone:[1,2,6.0], dmr:[10,30,2.8],
    auto:[30,90,2.8], gun100:[8,24,4.0], coax:[100,300,3.2],
    cannon:[8,24,4.5], tos:[1,3,6.0]
  };
  const profiles = (weapon) => AMMO[weapon] || [30,90,3];
  const isPlayerInfantry = (u) => !!(G && u && u.p === G.me && !u.K?.armor);

  function ensureAmmo(m, weapon) {
    if (!m.ammoState) {
      const [mag,reserve] = profiles(weapon);
      m.ammoState = { weapon, loaded:mag, reserve, reload:0, capacity:mag };
    }
    return m.ammoState;
  }

  function posture(u,m) {
    const mode = u.stance || "auto";
    if (mode !== "auto") return mode;
    if ((m.pin || 0) >= 55) return "prone";
    if (u.cover) return "crouch";
    return "stand";
  }

  // Keep the existing combat resolver; add per-soldier ammunition and squad fire discipline.
  const originalShoot = shoot;
  shoot = function(u,m,wi,wname,dt) {
    if (!isPlayerInfantry(u)) return originalShoot(u,m,wi,wname,dt);
    if (u.fire === "hold") return false;

    const state = ensureAmmo(m,wname);
    if (state.reload > 0) {
      state.reload = Math.max(0,state.reload-dt);
      if (state.reload === 0 && state.reserve > 0) {
        const refill = Math.min(state.capacity,state.reserve);
        state.loaded = refill;
        state.reserve -= refill;
      }
      return false;
    }
    if (state.loaded <= 0) {
      if (state.reserve <= 0) return false;
      state.reload = profiles(wname)[2] * (u.cover ? 0.85 : 1.25);
      return false;
    }

    const fired = originalShoot(u,m,wi,wname,dt);
    if (fired) {
      const rounds = Math.max(1,WP[wname]?.n || 1);
      state.loaded = Math.max(0,state.loaded-rounds);
    }
    return fired;
  };

  // Apply posture protection only in the open; existing cover protection remains authoritative.
  const originalHurt = hurt;
  hurt = function(u,m,d,by,kind) {
    if (isPlayerInfantry(u) && !u.cover) {
      const p = posture(u,m);
      if (p === "prone") d *= 0.72;
      else if (p === "crouch") d *= 0.88;
    }
    return originalHurt(u,m,d,by,kind);
  };

  const card = document.createElement("section");
  card.id = "squadTactics";
  card.setAttribute("aria-live","polite");
  document.body.appendChild(card);

  let lastSignature = "";
  function makeButton(parent,label,active,action) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    if (active) b.classList.add("active");
    b.addEventListener("click",() => { action(); lastSignature=""; render(); });
    parent.appendChild(b);
  }

  function render() {
    if (!G || G.over || !$("hud") || $("hud").style.display === "none") {
      card.hidden = true; lastSignature=""; return;
    }
    const u = G.U.find(x => x.id === G.sel && isPlayerInfantry(x));
    if (!u) { card.hidden = true; lastSignature=""; return; }
    card.hidden = false;

    u.stance = u.stance || "auto";
    u.fire = u.fire || "free";
    const roster = u.rosterSize || (u.rosterSize = u.m.length);
    const members = u.m.map((m,i) => {
      const weapon = m.w?.[0] || "rifle";
      const state = ensureAmmo(m,weapon);
      return {
        name:m.res?.name || m.label || ("SOLDIER "+(i+1)),
        hp:Math.max(0,m.hp), max:m.max || 42,
        pin:m.pin || 0, pose:posture(u,m), loaded:state.loaded,
        reserve:state.reserve, reload:state.reload, weapon,
        team:m.fireteam||"alpha", traits:m.traits||{}
      };
    });
    const signature = JSON.stringify([u.id,u.stance,u.fire,roster,u.teamAI?.mode,u.teamAI?.movingTeam,u.rescueTask,members]);
    if (signature === lastSignature) return;
    lastSignature = signature;
    card.replaceChildren();

    const header = document.createElement("header");
    const title = document.createElement("strong");
    title.textContent = "SQUAD STATUS";
    const strength = document.createElement("span");
    const alphaCount=u.m.filter(m=>m.fireteam==="alpha").length;
    const bravoCount=u.m.filter(m=>m.fireteam==="bravo").length;
    const hqCount=u.m.filter(m=>m.fireteam==="hq").length;
    strength.textContent = u.rescueTask ? L("RESCUE IN PROGRESS","救援行動中") : u.m.length+" / "+roster+" · A "+alphaCount+(hqCount?" / HQ "+hqCount:"")+" / B "+bravoCount;
    header.append(title,strength); card.appendChild(header);

    const men = document.createElement("div");
    men.className = "squadMembers";
    members.forEach((m,i) => {
      const item = document.createElement("article");
      item.className = "squadMember";
      const top = document.createElement("div"); top.className="squadMemberTop";
      const name = document.createElement("b"); name.textContent = m.name;
      const hp = document.createElement("span"); hp.textContent = Math.ceil(m.hp)+"/"+m.max+" HP";
      top.append(name,hp);
      const bar = document.createElement("div"); bar.className="soldierHp";
      const fill = document.createElement("i"); fill.style.width=(Math.max(0,Math.min(1,m.hp/m.max))*100)+"%";
      fill.className=m.hp/m.max>.6?"healthy":m.hp/m.max>.3?"wounded":"critical";
      bar.appendChild(fill);
      const team = document.createElement("small"); team.className="squadMemberTeam";
      team.textContent = (m.team==="hq"?L("SQUAD HQ","班部"):m.team==="alpha"?"ALPHA":"BRAVO")+(m.team==="hq"?"":" TEAM")+(m.fireteamLeader?" · TL":"")+(m.traits.experience>=2?" · VETERAN":"");
      const detail = document.createElement("small");
      detail.textContent = m.pin>=55 ? "PINNED · "+m.pose.toUpperCase()
        : m.reload>0 ? "RELOADING · "+m.pose.toUpperCase()
        : m.pose.toUpperCase()+" · "+m.loaded+" / "+m.reserve+" RDS";
      const trait = document.createElement("small"); trait.className="squadTraits";
      trait.textContent = L("REACTION ","反應 ")+Math.round((m.traits.reaction||1)*100)+" · "+L("DISCIPLINE ","紀律 ")+Math.round((m.traits.discipline||1)*100)+" · "+L("MORALE ","士氣 ")+Math.round((m.traits.morale||1)*100);
      item.append(top,bar,team,detail,trait); men.appendChild(item);
    });
    card.appendChild(men);

    const controls = document.createElement("div"); controls.className="squadControlGroup";
    const postureLabel = document.createElement("small"); postureLabel.textContent="POSTURE";
    const postureRow = document.createElement("div"); postureRow.className="squadControlRow";
    [["auto","AUTO"],["stand","STAND"],["crouch","CROUCH"],["prone","PRONE"]]
      .forEach(([key,label])=>makeButton(postureRow,label,u.stance===key,()=>{u.stance=key}));
    const fireLabel = document.createElement("small"); fireLabel.textContent="FIRE CONTROL";
    const fireRow = document.createElement("div"); fireRow.className="squadControlRow";
    [["free","FIRE AT WILL"],["hold","HOLD FIRE"]]
      .forEach(([key,label])=>makeButton(fireRow,label,u.fire===key,()=>{u.fire=key}));
    const teamLabel = document.createElement("small"); teamLabel.textContent=L("FIRE TEAM ORDERS","火力小組命令");
    const teamRow = document.createElement("div"); teamRow.className="squadControlRow";
    const mode=u.teamAI?.mode||"hold";
    [["bound",L("AUTO BOUND","交替掩護")],["hold",L("HOLD POSITION","原地堅守")],["retreat",L("TACTICAL WITHDRAW","分組撤退")]]
      .forEach(([key,label])=>makeButton(teamRow,label,mode===key,()=>window.IRON_LINE_SQUAD_AI?.setMode(u,key)));
    controls.append(postureLabel,postureRow,fireLabel,fireRow,teamLabel,teamRow);
    card.appendChild(controls);
  }

  // Update autonomous posture and the compact status card without rebuilding it every frame.
  setInterval(() => {
    if (!G) { card.hidden=true; return; }
    for (const u of G.U) {
      if (!isPlayerInfantry(u)) continue;
      for (const m of u.m) m.stance = posture(u,m);
    }
    render();
  },350);

  window.addEventListener("ironline:languagechange",() => { lastSignature=""; render(); });
})();
