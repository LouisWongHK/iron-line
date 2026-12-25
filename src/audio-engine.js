(() => {
  "use strict";
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const volumes={music:.12,sfx:.78,ambience:.38};
  let ctx=null,buses={},muted=false,windStarted=false,musicStarted=false;
  let view={x:130,width:110},ambientClock=4,activeVoices=0;
  const last={};
  function applyVolumes(){
    if(!ctx)return;
    for(const k of Object.keys(volumes))if(buses[k])buses[k].gain.setTargetAtTime(muted?0:volumes[k],ctx.currentTime,.12);
  }
  function init(){
    if(ctx){if(ctx.state==="suspended")ctx.resume().catch(()=>{});return true;}
    try{
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
      ctx=new AC();
      for(const k of Object.keys(volumes)){const g=ctx.createGain();g.gain.value=muted?0:volumes[k];g.connect(ctx.destination);buses[k]=g}
      startWind();startMusic();applyVolumes();return true;
    }catch(e){ctx=null;return false}
  }
  function noiseBuffer(seconds){
    const n=Math.max(1,Math.floor(ctx.sampleRate*seconds)),b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(.8+.2*Math.random());
    return b;
  }
  let noise=null;
  function burst(type,x,intensity=1){
    if(!ctx||muted||activeVoices>=18)return;
    const now=ctx.currentTime,stamp=now;
    if(last[type]&&stamp-last[type]<(type==="rifle"?.035:type==="machinegun"?.08:.16))return;
    last[type]=stamp;activeVoices++;
    const pan=clamp((x-view.x)/(Math.max(25,view.width*.52)),-1,1);
    const attenuation=clamp(1-Math.abs(x-view.x)/(Math.max(35,view.width*.95)),.12,1);
    const gain=ctx.createGain(),panner=ctx.createStereoPanner?ctx.createStereoPanner():null;
    gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(Math.min(.9,intensity*attenuation),now+.008);
    const output=(type==="distant"||type==="vehicle"||type==="tracks")?buses.ambience:buses.sfx;
    if(panner){panner.pan.value=pan;gain.connect(panner);panner.connect(output)}else gain.connect(output);
    const makeNoise=(duration,filterType,frequency,q,level,delay=0)=>{
      const src=ctx.createBufferSource();noise=noise||noiseBuffer(1.5);src.buffer=noise;
      const f=ctx.createBiquadFilter();f.type=filterType;f.frequency.value=frequency;f.Q.value=q||.7;
      const g=ctx.createGain();g.gain.setValueAtTime(level,now+delay);g.gain.exponentialRampToValueAtTime(.001,now+delay+duration);
      src.connect(f);f.connect(g);g.connect(gain);src.start(now+delay);src.stop(now+delay+duration+.02);
    };
    const tone=(freq,endFreq,duration,wave,level,delay=0)=>{
      const o=ctx.createOscillator(),g=ctx.createGain();o.type=wave;o.frequency.setValueAtTime(freq,now+delay);o.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq),now+delay+duration);
      g.gain.setValueAtTime(level,now+delay);g.gain.exponentialRampToValueAtTime(.001,now+delay+duration);
      o.connect(g);g.connect(gain);o.start(now+delay);o.stop(now+delay+duration+.02);
    };
    if(type==="rifle"){makeNoise(.105,"highpass",850,0.7,.65);makeNoise(.055,"lowpass",190,0.8,.25,.012);tone(105,55,.11,"triangle",.2)}
    else if(type==="machinegun"){makeNoise(.18,"bandpass",950,1.1,.7);makeNoise(.1,"lowpass",170,0.8,.28);tone(95,48,.15,"sawtooth",.12)}
    else if(type==="cannon"||type==="artillery"){makeNoise(.58,"lowpass",310,.55,.95);makeNoise(.24,"highpass",700,0.6,.28,.015);tone(72,28,.65,"sine",.42)}
    else if(type==="explosion"){makeNoise(.82,"lowpass",230,.45,1);makeNoise(.22,"bandpass",1150,.8,.45);tone(58,24,.85,"sine",.48)}
    else if(type==="grenade"){makeNoise(.36,"lowpass",390,.7,.85);makeNoise(.16,"highpass",1300,.8,.32);tone(82,35,.38,"triangle",.28)}
    else if(type==="rocket"){makeNoise(.32,"bandpass",620,.7,.55);tone(130,52,.34,"sawtooth",.2)}
    else if(type==="vehicle"||type==="tracks"){makeNoise(.42,"lowpass",115,.5,.3);makeNoise(.28,"bandpass",420,.7,.22);tone(48,42,.4,"sawtooth",.16)}
    else if(type==="armourHit"){makeNoise(.22,"bandpass",520,.9,.55);tone(115,48,.3,"triangle",.22)}
    else if(type==="whizz"){makeNoise(.22,"highpass",2100,1.1,.3);tone(1200,450,.2,"sine",.12)}
    else if(type==="casing"){makeNoise(.055,"highpass",3800,1.2,.16);tone(1700,900,.06,"triangle",.12)}
    else if(type==="mortar"){makeNoise(.38,"lowpass",360,.65,.72);tone(88,34,.44,"sine",.32)}
    else if(type==="fire"){makeNoise(.32,"bandpass",700,.5,.12)}
    else if(type==="collapse"){makeNoise(.9,"lowpass",190,.45,.7);tone(45,20,.9,"sine",.3)}
    else if(type==="alarm"){tone(760,540,.8,"sawtooth",.18)}
    else if(type==="turret"){makeNoise(.25,"bandpass",260,.7,.18);tone(90,70,.3,"triangle",.1)}
    else {makeNoise(.24,"bandpass",520,.6,.45)}
    setTimeout(()=>{activeVoices=Math.max(0,activeVoices-1)},1000);
  }
  function startWind(){
    if(windStarted||!ctx)return;windStarted=true;
    const src=ctx.createBufferSource();src.buffer=noiseBuffer(2);src.loop=true;
    const f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=390;
    const g=ctx.createGain();g.gain.value=.018;src.connect(f);f.connect(g);g.connect(buses.ambience);src.start();
    const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.08;lg.gain.value=.006;lfo.connect(lg);lg.connect(g.gain);lfo.start();
  }
  function startMusic(){
    if(musicStarted||!ctx)return;musicStarted=true;
    const master=ctx.createGain();master.gain.value=.012;master.connect(buses.music);
    [55,82.41,110].forEach((hz,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=i===1?"triangle":"sine";o.frequency.value=hz;g.gain.value=i===0?.55:i===1?.22:.08;o.connect(g);g.connect(master);o.start()});
  }
  function tick(dt,state={}){
    if(!ctx||muted)return;
    ambientClock-=dt;if(ambientClock>0)return;
    const intensity=clamp(state.intensity||.25,.1,1);
    ambientClock=5+Math.random()*9;
    if(Math.random()<.72)burst(Math.random()<.14?"artillery":"distant",view.x+(Math.random()-.5)*view.width*1.5,.08+intensity*.12);
    if(state.armour&&Math.random()<.38)burst("vehicle",Number.isFinite(state.vehicleX)?state.vehicleX:view.x+(Math.random()-.5)*view.width*.6,.08+intensity*.1);
  }
  function setView(x,width){view={x:Number(x)||130,width:Math.max(30,Number(width)||110)}}
  function setVolume(kind,value){if(!(kind in volumes))return;volumes[kind]=clamp(Number(value)||0,0,1);applyVolumes()}
  function setMuted(value){muted=!!value;applyVolumes();window.dispatchEvent(new CustomEvent("iron-line-audio-mute",{detail:muted}))}
  function buildControls(){
    const info=document.getElementById("info");if(!info||document.getElementById("audioSettingsBtn"))return;
    const btn=document.createElement("button");btn.id="audioSettingsBtn";btn.type="button";btn.textContent="Audio";btn.setAttribute("aria-expanded","false");
    const panel=document.createElement("div");panel.id="audioSettingsPanel";
    panel.style.cssText="display:none;position:absolute;z-index:80;right:12px;top:42px;width:min(280px,calc(100vw - 24px));padding:12px;background:#171b19;border:1px solid #77715e;color:#eee8d8;box-shadow:0 8px 28px #000b;font:12px/1.5 system-ui";
    panel.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b>FIELD AUDIO</b><button type="button" id="audioMuteBtn">Mute</button></div>';
    [["music","Music"],["sfx","Sound effects"],["ambience","Battle ambience"]].forEach(([key,label])=>{
      const row=document.createElement("label");row.style.cssText="display:block;margin:8px 0";
      const head=document.createElement("span");head.textContent=label;head.style.cssText="display:block;margin-bottom:3px";
      const range=document.createElement("input");range.type="range";range.min="0";range.max="1";range.step=".01";range.value=String(volumes[key]);range.style.width="100%";
      range.addEventListener("input",()=>setVolume(key,range.value));row.append(head,range);panel.appendChild(row);
    });
    info.style.position="relative";info.appendChild(btn);info.appendChild(panel);
    btn.addEventListener("click",()=>{const open=panel.style.display==="none";panel.style.display=open?"block":"none";btn.setAttribute("aria-expanded",String(open));init()});
    panel.querySelector("#audioMuteBtn").addEventListener("click",()=>{setMuted(!muted);panel.querySelector("#audioMuteBtn").textContent=muted?"Unmute":"Mute"});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",buildControls);else buildControls();
  window.IRON_LINE_AUDIO={init,play:burst,tick,setView,setVolume,setMuted,getVolumes:()=>({...volumes})};
})();