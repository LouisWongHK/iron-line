/* IRON LINE squad tactics v1.2 — soldier status, posture and fire control. */
(() => {
  "use strict";

  const T = (en,zh) => uiText(en,zh);
  const isPlayerInfantry = (u) => !!(G && u && u.p === G.me && !u.K?.armor);
  const posture = (u,m) => {
    const mode = u.stance || "auto";
    if (mode !== "auto") return mode;
    if ((m.pin || 0) >= 55) return "prone";
    if (u.cover) return "crouch";
    return "stand";
  };

  // Posture only changes exposure; the original weapon/ammunition model stays untouched.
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
    const members = u.m.map((m,i) => ({
      name:m.res?.name || m.label || ("SOLDIER "+(i+1)),
      hp:Math.max(0,m.hp), max:m.max || 42,
      pin:m.pin || 0, pose:posture(u,m),
      rescuing:!!m.res
    }));
    const signature = JSON.stringify([u.id,u.stance,u.fire,roster,members]);
    if (signature === lastSignature) return;
    lastSignature = signature;
    card.replaceChildren();

    const header = document.createElement("header");
    const title = document.createElement("strong");
    title.textContent = T("SQUAD STATUS","小隊狀態");
    const strength = document.createElement("span");
    strength.textContent = u.m.length+" / "+roster+" EFFECTIVE";
    header.append(title,strength); card.appendChild(header);

    const men = document.createElement("div");
    men.className = "squadMembers";
    members.forEach((m,i) => {
      const item = document.createElement("article");
      item.className = "squadMember";
      const top = document.createElement("div"); top.className="squadMemberTop";
      const name = document.createElement("b"); name.textContent = m.name;
      top.append(name);
      const bar = document.createElement("div"); bar.className="soldierHp";
      const fill = document.createElement("i");
      fill.style.width=(Math.max(0,Math.min(1,m.hp/m.max))*100)+"%";
      fill.className=m.hp/m.max>.6?"healthy":m.hp/m.max>.3?"wounded":"critical";
      bar.appendChild(fill);
      const detail = document.createElement("small");
      detail.textContent = m.rescuing ? T("WOUNDED","受傷") : m.pin>=55 ? T("PINNED","受壓制")+" · "+T(m.pose.toUpperCase(),({"STAND":"站立","CROUCH":"蹲姿","PRONE":"臥倒"})[m.pose.toUpperCase()]||"自動") : T(m.pose.toUpperCase(),({"STAND":"站立","CROUCH":"蹲姿","PRONE":"臥倒","AUTO":"自動"})[m.pose.toUpperCase()]||"");
      item.append(top,bar,detail); men.appendChild(item);
    });
    card.appendChild(men);

    const controls = document.createElement("div"); controls.className="squadControlGroup";
    const postureLabel = document.createElement("small"); postureLabel.textContent=T("POSTURE","姿勢");
    const postureRow = document.createElement("div"); postureRow.className="squadControlRow";
    [["auto",T("AUTO","自動")],["stand",T("STAND","站立")],["crouch",T("CROUCH","蹲姿")],["prone",T("PRONE","臥倒")]]
      .forEach(([key,label])=>makeButton(postureRow,label,u.stance===key,()=>{u.stance=key}));
    const fireLabel = document.createElement("small"); fireLabel.textContent=T("FIRE CONTROL","射擊控制");
    const fireRow = document.createElement("div"); fireRow.className="squadControlRow";
    [["free",T("FIRE AT WILL","自由射擊")],["hold",T("HOLD FIRE","停止射擊")]]
      .forEach(([key,label])=>makeButton(fireRow,label,u.fire===key,()=>{u.fire=key}));
    controls.append(postureLabel,postureRow,fireLabel,fireRow);
    card.appendChild(controls);
  }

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
