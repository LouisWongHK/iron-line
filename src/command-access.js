/* Keyboard-accessible battlefield navigation and placement. */
(()=>{
 "use strict";
 const dialog=document.createElement("dialog");dialog.id="commandAccess";dialog.setAttribute("aria-labelledby","commandAccessTitle");
 document.body.append(dialog);
 const button=document.createElement("button");button.type="button";button.id="commandAccessOpen";
 const label=()=>button.textContent=uiText("Command list","指揮清單");label();
 $("zOut").parentElement.append(button);
 window.addEventListener("ironline:languagechange",label);
 let previousPause=false,session=null;
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n};
 const field=(label,control)=>{const l=el("label");l.append(el("span",label),control);return l};
 const option=(value,label)=>{const o=el("option",label);o.value=value;return o};
 function close(){if(G===session&&G)G.pause=previousPause;if(dialog.open)dialog.close()}
 dialog.addEventListener("close",()=>{if(G===session&&G)G.pause=previousPause;session=null;button.focus()});
 button.onclick=()=>{
  if(!G||G.over)return;
  session=G;previousPause=G.pause;G.pause=true;dialog.replaceChildren();
  const title=el("h2",uiText("COMMAND LIST","指揮清單"));title.id="commandAccessTitle";
  const help=el("p",uiText("Select a unit to open its orders, or place a selected unit using a lane and position.","選擇部隊以開啟命令，或透過戰線與位置部署部隊。"));
  dialog.append(title,help);
  const list=el("select");list.append(option("",uiText("Choose a unit","選擇部隊")));
  for(const u of G.U)if(u.p===G.me&&u.m.some(m=>m.hp>0)&&!u.aiControlled)list.append(option(String(u.id),unitDisplayName(G.P[u.p].D,u.k)+" · "+uiText("LANE ","戰線 ")+(u.lane+1)+" · #"+u.id));
  const select=el("button",uiText("OPEN UNIT ORDERS","開啟部隊命令"));select.type="button";
  select.onclick=()=>{const u=G?.U.find(u=>String(u.id)===list.value&&u.p===G.me);if(!u)return;G.sel=u.id;G.armed[G.me]=null;cam.x=clampCam(u.x);panel();close()};
  select.disabled=true;list.onchange=()=>select.disabled=!list.value;
  dialog.append(field(uiText("ACTIVE UNITS","現役部隊"),list),select);
  const cards=(decks[G.me]||[]).filter(c=>KINDS[c.k]);
  if(cards.length){
   const section=el("section"),unit=el("select"),lane=el("select"),position=el("input"),value=el("output");
   for(const c of cards)unit.append(option(c.k,c.name));
   for(let i=0;i<LANES.length;i++)lane.append(option(String(i),uiText("Lane ","戰線 ")+(i+1)));
   position.type="range";position.min="6";position.max=String(G.deploy?(G.camp?G.M.deploy:74):LEN-6);position.value="24";
   const refresh=()=>value.textContent=position.value;position.oninput=refresh;refresh();
   const place=el("button",uiText("PLACE UNIT","部署部隊"));place.type="button";
   place.onclick=()=>{
    if(!G||G!==session)return;const k=unit.value,x=Number(position.value),l=Number(lane.value),p=G.me;
    close();G.armed[p]=k;tap(sx(x),sy(LANES[l]));panel();
   };
   section.append(el("h3",uiText("PLACEMENT","部署位置")),field(uiText("UNIT","部隊"),unit),field(uiText("LANE","戰線"),lane),field(uiText("POSITION","位置"),position),value,place);dialog.append(section);
  }
  const done=el("button",uiText("CLOSE","關閉"));done.type="button";done.onclick=close;dialog.append(done);dialog.showModal();list.focus();
 };
})();
