/* IRON LINE squad tactics v1 — individual soldier status, ammunition and fire discipline. */
(() => {
  "use strict";
  const L = (en,zh) => uiText(en,zh);

  const AMMO = {
    rifle:[30,120,2.4], lmg:[100,300,3.2], pkm:[100,300,3.2], m2:[100,300,3.8],
    gl:[1,3,4.2], rpg:[1,2,5.0], thermo:[1,1,5.0], atgm:[1,1,6.0],
    fpv:[1,1,5.0], heavyDrone:[1,1,6.0], dmr:[10,40,2.8],
    auto:[30,120,2.8], gun100:[8,24,4.0], coax:[100,300,3.2],
    cannon:[8,24,4.5], tos:[1,2,6.0]
  };
  const profiles = (weapon) => AMMO[weapon] || [30,90,3];
  const isInfantry = (u) => !!(G && u && !u.K?.armor);
  const isPlayerInfantry = (u) => !!(isInfantry(u) && u.p === G.me);

  function ensureAmmo(m, weapon) {
    if (!m.ammoState || m.ammoState.weapon !== weapon) {
      const [mag] = profiles(weapon);
      const [,reserve] = profiles(weapon);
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
    if (!isInfantry(u)) return originalShoot(u,m,wi,wname,dt);
    if (u.fire === "hold") return false;

    const state = ensureAmmo(m,wname);
    if (state.reload > 0) return false;
    if (state.loaded <= 0) {
      if (state.reserve <= 0) { m.ammoEmpty = true; return false; }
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
  const originalStep = step;
  step = function(dt) {
    const result = originalStep(dt);
    if (G) for (const u of G.U) for (const m of u.m) {
      const state = m.ammoState;
      if (state?.reload > 0) {
        state.reload = Math.max(0,state.reload-dt);
        if (state.reload === 0) { const rounds=Math.min(state.capacity,state.reserve); state.loaded=rounds; state.reserve-=rounds; m.ammoEmpty=state.loaded<=0; }
      }
    }
    return result;
  };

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
  card.setAttribute("aria-label","Squad status");card.hidden=true;
  document.body.appendChild(card);

  let lastSignature = "";
  let collapsed = true;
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
        pin:m.pin || 0, pose:posture(u,m), loaded:state.loaded, armour:m.armourClass||0,
        reserve:state.reserve, reload:state.reload, weapon,
        team:m.fireteam||"alpha", traits:m.traits||{}
      };
    });
    const summary=u.rescueTask?"rescue":u.boundingAI?u.boundingAI.coverTeam+u.boundingAI.moveTeam:"";
    const compact=collapsed?[]:members.map(m=>[m.name,Math.round(m.hp),Math.round(m.pin),m.pose,m.loaded,m.reserve,Math.ceil(m.reload),m.weapon,m.armour,m.team]);
    const signature=JSON.stringify([u.id,u.stance,u.fire,roster,summary,compact,collapsed]);
    if (signature === lastSignature) return;
    lastSignature = signature;
    const scroll=card.scrollTop;const focus=card.contains(document.activeElement)?document.activeElement?.textContent:null;
    card.classList.toggle("compact",collapsed);card.replaceChildren();

    const header = document.createElement("header");
    const title = document.createElement("strong");
    title.textContent = "SQUAD STATUS";
    const strength = document.createElement("span");
    strength.textContent = u.rescueTask ? L("RESCUE IN PROGRESS","救援行動中") : u.boundingAI ? u.boundingAI.coverTeam.toUpperCase()+" "+L("COVERING · ","掩護 · ")+u.boundingAI.moveTeam.toUpperCase()+" "+L("MOVING","推進") : u.m.length+" / "+roster+" PERSONNEL";
    const toggle = document.createElement("button");
    toggle.type = "button"; toggle.className = "squadCollapse";
    toggle.textContent = collapsed ? "+" : "−";
    toggle.setAttribute("aria-label",collapsed ? "Expand squad status" : "Collapse squad status");
    toggle.onclick = () => { collapsed = !collapsed; lastSignature = ""; render(); };
    header.append(title,strength,toggle); card.appendChild(header);

    const men = document.createElement("div");
    men.className = "squadMembers"; men.hidden = collapsed;
    members.forEach((m,i) => {
      const item = document.createElement("article");
      item.className = "squadMember";
      const top = document.createElement("div"); top.className="squadMemberTop";
      const name = document.createElement("b"); name.textContent = m.name;
      const condition = document.createElement("span");
      condition.className = "soldierCondition "+(m.hp/m.max>.6?"healthy":m.hp/m.max>.3?"wounded":"critical");
      condition.textContent = m.hp/m.max>.6?"FIT":m.hp/m.max>.3?"WOUNDED":"CRITICAL";
      top.append(name,condition);
      const team = document.createElement("small"); team.className="squadMemberTeam";
      team.textContent = u.boundingAI&&u.k==="rifle" ? m.team.toUpperCase()+" · "+(u.boundingAI.coverTeam===m.team?"COVERING":"MOVING")+" · "+(m.traits.experience>=2?"VETERAN":"INFANTRY") : (m.traits.experience>=2?"VETERAN":"INFANTRY");
      const detail = document.createElement("small");
      detail.textContent = m.pin>=55 ? "PINNED · "+m.pose.toUpperCase()+" · "+m.weapon.toUpperCase()
        : m.reload>0 ? "RELOADING · "+m.pose.toUpperCase()+" · "+m.weapon.toUpperCase()
        : m.weapon.toUpperCase()+" · "+m.pose.toUpperCase()+" · MAG "+m.loaded+" / "+profiles(m.weapon)[0]+" · RES "+m.reserve+" · DMG "+Math.round(WP[m.weapon]?.s||0)+" · ARM "+Math.round(m.armour*100)+"%";
      const trait = document.createElement("small"); trait.className="squadTraits";
      trait.textContent = L("REACTION ","反應 ")+Math.round((m.traits.reaction||1)*100)+" · "+L("DISCIPLINE ","紀律 ")+Math.round((m.traits.discipline||1)*100)+" · "+L("MORALE ","士氣 ")+Math.round((m.traits.morale||1)*100);
      item.append(top,team,detail,trait); men.appendChild(item);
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
    controls.append(postureLabel,postureRow,fireLabel,fireRow); controls.hidden = collapsed;
    card.appendChild(controls);
    card.scrollTop=scroll;
    if(focus){const next=[...card.querySelectorAll("button")].find(b=>b.textContent===focus);next?.focus({preventScroll:true})}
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
