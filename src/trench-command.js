/* IRON LINE v0.17.0 — trench command menu */
(()=>{
"use strict";
let active=null,frame=0;
const menu=document.createElement("div");
menu.id="coverMenu";menu.hidden=true;
menu.innerHTML='<div class="cmRow cmSlots"></div><div class="cmRow"><button type="button" class="cmBtn cmLock"></button><button type="button" class="cmBtn cmClose"></button></div>';
$("hud").appendChild(menu);
const slots=menu.querySelector(".cmSlots"),lock=menu.querySelector(".cmLock"),closeBtn=menu.querySelector(".cmClose");
const svg=(path,cls)=>'<svg class="'+(cls||"")+'" viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
const GO="M4 4l8 8-8 8M12 4l8 8-8 8",LOCK="M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0",CROSS="M5 5l14 14M19 5L5 19";
closeBtn.innerHTML=svg(CROSS);closeBtn.title=uiText("Close","關閉");closeBtn.setAttribute("aria-label",closeBtn.title);
function close(){active=null;menu.hidden=true;cancelAnimationFrame(frame)}
function squads(){if(!active||!G)return[];return G.U.filter(u=>u.p===active.p&&u.cover===active.c&&u.m.some(m=>m.hp>0)).sort((a,b)=>(a.coverSlot??0)-(b.coverSlot??0)||a.id-b.id)}
const buttons=[0,1].map(()=>{const b=document.createElement("button");b.type="button";b.className="cmBtn cmUnit";b.onclick=()=>{if(!active||!G||G.pause||G.deploy||G.over)return;const u=squads().find(u=>String(u.id)===b.dataset.id);if(!u)return;advance(u);update()};slots.appendChild(b);return b});
lock.onclick=()=>{if(!active||!G||G.over)return;const c=active.c;c.auto=c.auto||{};c.auto[active.p]=!c.auto[active.p];update()};
closeBtn.onclick=close;
function update(){
 const list=squads();
 buttons.forEach((b,i)=>{
  const u=list[i];
  if(!u){b.dataset.id="";b.disabled=true;b.classList.add("empty");b.innerHTML='<small>EMPTY</small>';b.title=uiText("Empty slot","空位");b.setAttribute("aria-label",b.title);return}
  if(b.dataset.id!==String(u.id)){
   const meta=UNIT_CARD_META[u.k]||UNIT_CARD_META.rifle,name=uiText(meta[0],meta[1]);
   b.dataset.id=u.id;b.classList.remove("empty");
   b.innerHTML='<i class="cmHp"><b></b></i><span class="cmIcons">'+svg(meta[6],"cmRole")+svg(GO,"cmGo")+'</span><small></small>';
   b.querySelector("small").textContent=name;b.title=uiText("Advance ","前進：")+name;b.setAttribute("aria-label",b.title);
  }
  b.disabled=!!(G.pause||G.deploy||G.over);
  const hp=u.m.reduce((n,m)=>n+Math.max(0,m.hp),0),max=u.m.reduce((n,m)=>n+(m.max||m.hp||0),0);
  b.querySelector(".cmHp b").style.width=Math.min(100,hp/(u.fullHp||max||1)*100)+"%";
 });
 const on=!!active.c.auto?.[active.p];
 lock.dataset.on=String(on);lock.classList.toggle("on",on);lock.setAttribute("aria-pressed",String(on));
 lock.innerHTML=svg(LOCK)+(on?'<small>AUTO</small>':'<small>HOLD</small>');
 lock.title=on?uiText("AUTO: squads leave when suppression eases","自動前進：壓制減退後離開"):uiText("HOLD: squads remain in cover","留守：小隊留在掩體");
 lock.setAttribute("aria-label",lock.title);lock.disabled=!!(G.pause||G.deploy||G.over);
}
function place(){
 if(!active||!G)return;
 const c=active.c,w=menu.offsetWidth,h=menu.offsetHeight,x=sx(c.x);
 const floor=$("cards")?.getBoundingClientRect().top||innerHeight;
 let y=sy(LANES[c.lane]+7),left=x-w/2;
 if(y+h>floor-6){y=sy(LANES[c.lane]-7)-h;if(y<96){y=floor-h-6;left=x+34+w>innerWidth?x-w-34:x+34}}
 menu.style.left=Math.max(6,Math.min(innerWidth-w-6,left))+"px";
 menu.style.top=Math.max(6,Math.min(floor-h-6,y))+"px";
}
function tick(){
 if(!active)return;
 if(!G||G!==active.game||G.over||!G.covers.includes(active.c))return close();
 update();place();frame=requestAnimationFrame(tick);
}
function show(c,p){cancelAnimationFrame(frame);active={c,p,game:G};buttons.forEach(b=>b.dataset.id="");menu.hidden=false;update();place();frame=requestAnimationFrame(tick)}
function tap(hit,wx,wy,p){
 if(!G||G.over)return false;
 // Selecting a squad takes priority over the cover menu.
 if(hit)return false;
 if(!hit){
  const c=G.covers.filter(c=>Math.abs(c.x-wx)<3.5&&Math.abs(LANES[c.lane]-wy)<7).sort((a,b)=>Math.abs(a.x-wx)-Math.abs(b.x-wx))[0];
  if(c){show(c,p);return true}
 }
 return false;
}
function autoAdvance(){
 if(!G||G.over||G.pause||G.deploy||G.tutorial?.active)return;
 for(const u of G.U){
  if(!u.cover||!u.cover.auto?.[u.p]||u.order==="retreat"||u.charge||u.dig||u.lay||u.repairTarget)continue;
  if(typeof squadPin==="function"&&squadPin(u)>=35)continue;
  advance(u);
 }
}
const baseStep=step;
step=function(dt){baseStep(dt);autoAdvance()};
addEventListener("keydown",e=>{if(e.key==="Escape")close()});
window.IRON_LINE_TRENCH={tap,close,show};
})();