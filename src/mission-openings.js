/* IRON LINE v0.10.1 — Ukraine campaign opening sequences.
   Three schematic briefings, synthetic radio ambience and skip controls.
   All dialogue and tactical maps are fictionalised. */
(()=>{"use strict";
 const L=(en,zh)=>uiText(en,zh);
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
 const SCENES=[
  {title:["24 FEBRUARY 2022 · ANTONOV AIRPORT","2022年2月24日 · 安托諾夫機場"],sound:"rotor",goals:[[190,96,"RUNWAY","跑道"]],enemy:[[350,20],[365,165]],lines:[["OPERATIONS: Helicopters inbound. Hold that runway.","指揮部：敵軍直升機接近，守住跑道。"],["MEDIC: Keep an evacuation route open.","醫護兵：保留一條傷員後送路線。"]]},
  {title:["MARCH 2022 · THE IRPIN LINE","2022年3月 · 伊爾平防線"],sound:"boom",goals:[[105,48,"A","甲"],[190,102,"B","乙"],[275,155,"C","丙"]],enemy:[[380,35],[380,175]],lines:[["OPERATIONS: Three approaches are contested. Secure them in sequence.","指揮部：三個接近地帶均在交戰，依次奪回據點。"],["SCOUT: Expect counterattacks. Keep the reserve behind the line.","偵察兵：預料敵軍反撲，預備隊不要過早投入。"]]},
  {title:["NIGHTFALL · HOSTOMEL HANGARS · FICTIONALISED","入夜 · 霍斯托梅利機庫 · 虛構情節"],sound:"wind",goals:[[265,96,"HANGARS","機庫"]],enemy:[],lines:[["SERGEANT: They are still inside. You will only see them at close range.","班長：敵軍仍藏在機庫內，接近後才會發現他們。"],["SERGEANT: Save your flares. Supplies are thin.","班長：照明彈要省著用，補給所剩不多。"]]}
 ];
 function map(scene){
  const arrows=scene.enemy.map(([x,y],i)=>{const g=scene.goals[i%scene.goals.length];return '<line class="mapArrow" x1="'+x+'" y1="'+y+'" x2="'+(g[0]+(x-g[0])*.22)+'" y2="'+(g[1]+(y-g[1])*.22)+'"/><circle class="mapEnemy" cx="'+x+'" cy="'+y+'" r="5"/>'}).join("");
  const goals=scene.goals.map(([x,y,en,zh],i)=>'<g class="mapGoal" style="animation-delay:'+(1+i*.75)+'s"><circle cx="'+x+'" cy="'+y+'" r="17"/><text x="'+x+'" y="'+(y+31)+'">'+L(en,zh)+'</text></g>').join("");
  const wrap=el("div","openingMap");wrap.innerHTML='<svg viewBox="0 0 400 200" role="img" aria-label="'+L("Schematic mission map","任務示意地圖")+'"><path d="M0 34 H400 M0 100 H400 M0 166 H400" stroke="#596047" stroke-width="1" stroke-dasharray="3 8"/><path d="M28 0 V200 M135 0 V200 M265 0 V200" stroke="#343b2c" stroke-width="1"/>'+arrows+goals+'</svg>';return wrap;
 }
 function noise(ctx,seconds,cutoff,volume,pulse=0){
  if(mute||!ctx)return null;
  const count=Math.floor(ctx.sampleRate*seconds),buffer=ctx.createBuffer(1,count,ctx.sampleRate),data=buffer.getChannelData(0);
  for(let i=0;i<count;i++){const t=i/ctx.sampleRate,fade=Math.min(1,t*10,(seconds-t)*3),beat=pulse?Math.pow(Math.abs(Math.sin(Math.PI*pulse*t)),5):1;data[i]=(Math.random()*2-1)*fade*beat}
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=buffer;filter.type="lowpass";filter.frequency.value=cutoff;gain.gain.value=volume;src.connect(filter).connect(gain).connect(ctx.destination);src.start();return src;
 }
 function rotor(ctx){
  if(mute||!ctx)return [];
  const osc=ctx.createOscillator(),lfo=ctx.createOscillator(),mod=ctx.createGain(),gain=ctx.createGain();
  osc.type="sawtooth";osc.frequency.value=42;lfo.frequency.value=9;mod.gain.value=7;gain.gain.value=.018;lfo.connect(mod).connect(osc.frequency);osc.connect(gain).connect(ctx.destination);osc.start();lfo.start();return [osc,lfo];
 }
 function sceneAudio(scene){
  const nodes=[];if(mute||!ac)return nodes;try{ac.resume();if(scene.sound==="rotor")nodes.push(...rotor(ac),noise(ac,7,800,.12,9));else if(scene.sound==="boom")nodes.push(noise(ac,2.8,230,.32,.55));else nodes.push(noise(ac,7,520,.075));}catch(e){}return nodes;
 }
 function opening(scene,done){
  const root=el("section","opening"),heading=el("strong","",L(...scene.title)),lines=el("div","openingLines"),skip=el("button","openingSkip",L("SKIP OPENING →","略過開場 →"));
  root.append(heading,map(scene),lines,skip);document.body.appendChild(root);
  const nodes=sceneAudio(scene),timers=scene.lines.map((line,i)=>setTimeout(()=>{if(!mute&&ac){const n=noise(ac,.22,3400,.055);if(n)nodes.push(n)}lines.appendChild(el("p","",L(...line)))},1600+i*3000));
  const close=()=>{timers.forEach(clearTimeout);clearTimeout(end);nodes.forEach(n=>{try{n.stop()}catch(e){}});root.remove();done()};
  const end=setTimeout(close,8500);skip.onclick=close;
 }
 const originalStart=campStart;
 campStart=function(i){
  originalStart(i);
  if(G?.campaignId!=="kyiv-2022"||!SCENES[i])return;
  const active=G;active.pause=true;opening(SCENES[i],()=>{if(G===active){active.pause=false;const b=$("pause");if(b)b.textContent="Pause"}});
 };
 const originalRadio=renderBriefingDialogue;
 renderBriefingDialogue=function(){
  originalRadio();if(briefingComplete)return;
  const root=$("briefingDialogue");if(!root)return;
  const skip=el("button","backLink",L("SKIP RADIO →","略過無線電 →"));
  skip.onclick=()=>{briefingComplete=true;originalRadio()};
  root.appendChild(skip);
 };
})();