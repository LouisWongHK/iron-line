(() => {
  "use strict";
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const volumes={music:.12,sfx:.78,ambience:.25};
  let ctx=null,buses={},muted=false,windStarted=false,musicStarted=false,sampleBedsStarted=false,sampleBedsReady=0,weaponSamplesStarted=false;
  let view={x:130,width:110},ambientClock=4,activeVoices=0,duckRemaining=0,ducked=false;
  const sampleBuffers={};
  const weaponSampleFiles={
    rifle:"assets/audio/microsammy-ak-47-firing-8760.mp3",
    artillery:"assets/audio/freesound_community-artillery-gunfire-14607.mp3"
  };
  const sampleBeds=[
    {url:"assets/audio/freesound_community-ambientgunfire-24696.mp3",gain:.13}
  ];
  const last={};
  function applyVolumes(){
    if(!ctx)return;
    for(const k of Object.keys(volumes))if(buses[k]){const duck=k==="music"&&ducked?.28:k==="ambience"&&ducked?.84:1;buses[k].gain.setTargetAtTime(muted?0:volumes[k]*duck,ctx.currentTime,.12)}
  }
  function init(){
    if(ctx){if(ctx.state==="suspended")ctx.resume().catch(()=>{});return true;}
    try{
      const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
      ctx=new AC();
      for(const k of Object.keys(volumes)){const g=ctx.createGain();g.gain.value=muted?0:volumes[k];g.connect(ctx.destination);buses[k]=g}
      startWind();startMusic();startSampledAmbience();loadWeaponSamples();applyVolumes();return true;
    }catch(e){ctx=null;return false}
  }
  function loadWeaponSamples(){
    if(weaponSamplesStarted||!ctx||location.protocol==="file:")return;weaponSamplesStarted=true;
    for(const [kind,url] of Object.entries(weaponSampleFiles)){
      fetch(url).then(response=>{if(!response.ok)throw new Error("optional sample not installed");return response.arrayBuffer()})
        .then(data=>ctx.decodeAudioData(data)).then(buffer=>{sampleBuffers[kind]=buffer}).catch(()=>{});
    }
  }
  function playSample(type,panNode,output,intensity,attenuation,pitch=1){
    const buffer=sampleBuffers[type];if(!buffer||!ctx)return;
    const source=ctx.createBufferSource(),gain=ctx.createGain();source.buffer=buffer;source.playbackRate.value=pitch;
    gain.gain.value=Math.min(.85,intensity*attenuation*.82);source.connect(gain);
    if(panNode)gain.connect(panNode);else gain.connect(output);
    source.start();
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
    const pitch=.955+Math.random()*.09;
    if(["explosion","cannon","artillery","collapse"].includes(type)){duckRemaining=Math.max(duckRemaining,type==="explosion"||type==="collapse"?1.05:.72);ducked=false}
    const gain=ctx.createGain(),panner=ctx.createStereoPanner?ctx.createStereoPanner():null;
    gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(Math.min(.9,intensity*attenuation),now+.008);
    const output=(type==="distant"||type==="vehicle"||type==="tracks")?buses.ambience:buses.sfx;
    if(panner){panner.pan.value=pan;gain.connect(panner);panner.connect(output)}else gain.connect(output);
    if(type==="rifle"||type==="machinegun"||type==="cannon"||type==="artillery"||type==="wound")playSample(type,panner,output,intensity,attenuation,pitch);
    const makeNoise=(duration,filterType,frequency,q,level,delay=0)=>{
      const src=ctx.createBufferSource();noise=noise||noiseBuffer(1.5);src.buffer=noise;
      const f=ctx.createBiquadFilter();f.type=filterType;f.frequency.value=frequency*pitch;f.Q.value=q||.7;
      const g=ctx.createGain();g.gain.setValueAtTime(level,now+delay);g.gain.exponentialRampToValueAtTime(.001,now+delay+duration);
      src.connect(f);f.connect(g);g.connect(gain);src.start(now+delay);src.stop(now+delay+duration+.02);
    };
    const tone=(freq,endFreq,duration,wave,level,delay=0)=>{
      const o=ctx.createOscillator(),g=ctx.createGain();o.type=wave;o.frequency.setValueAtTime(freq*pitch,now+delay);o.frequency.exponentialRampToValueAtTime(Math.max(1,endFreq*pitch),now+delay+duration);
      g.gain.setValueAtTime(level,now+delay);g.gain.exponentialRampToValueAtTime(.001,now+delay+duration);
      o.connect(g);g.connect(gain);o.start(now+delay);o.stop(now+delay+duration+.02);
    };
    if(type==="rifle"){makeNoise(.075,"highpass",1450,1.1,.82);makeNoise(.11,"bandpass",520,.65,.42,.008);makeNoise(.18,"lowpass",145,.65,.24,.015);tone(118,52,.14,"triangle",.24)}
    else if(type==="machinegun"){makeNoise(.19,"bandpass",1120,1.2,.72);makeNoise(.14,"lowpass",155,.7,.34);for(let n=0;n<3;n++){makeNoise(.035,"highpass",1750,.9,.35,n*.052)}tone(92,42,.18,"sawtooth",.16)}
    else if(type==="cannon"||type==="artillery"){makeNoise(.72,"lowpass",245,.48,1);makeNoise(.28,"highpass",880,.7,.35,.018);makeNoise(.5,"bandpass",390,.55,.3,.08);tone(66,22,.8,"sine",.48)}
    else if(type==="distant"){makeNoise(.55,"lowpass",420,.55,.38);makeNoise(.22,"bandpass",760,.6,.12,.05);tone(68,42,.5,"sine",.12)}
    else if(type==="explosion"){makeNoise(.82,"lowpass",230,.45,1);makeNoise(.22,"bandpass",1150,.8,.45);tone(58,24,.85,"sine",.48)}
    else if(type==="grenade"){makeNoise(.36,"lowpass",390,.7,.85);makeNoise(.16,"highpass",1300,.8,.32);tone(82,35,.38,"triangle",.28)}
    else if(type==="rocket"){makeNoise(.32,"bandpass",620,.7,.55);tone(130,52,.34,"sawtooth",.2)}
    else if(type==="vehicle"||type==="tracks"){makeNoise(.42,"lowpass",115,.5,.3);makeNoise(.28,"bandpass",420,.7,.22);tone(48,42,.4,"sawtooth",.16)}
    else if(type==="armourHit"){makeNoise(.22,"bandpass",520,.9,.55);tone(115,48,.3,"triangle",.22)}
    else if(type==="whizz"){makeNoise(.22,"highpass",2100,1.1,.3);tone(1200,450,.2,"sine",.12)}
    else if(type==="suppression"){makeNoise(.72,"lowpass",285,.55,.48);makeNoise(.2,"highpass",1850,.8,.2,.035);tone(96,42,.68,"sine",.22)}
    else if(type==="casing"){makeNoise(.055,"highpass",3800,1.2,.16);tone(1700,900,.06,"triangle",.12)}
    else if(type==="mortar"){makeNoise(.38,"lowpass",360,.65,.72);tone(88,34,.44,"sine",.32)}
    else if(type==="fire"){makeNoise(.32,"bandpass",700,.5,.12)}
    else if(type==="collapse"){makeNoise(.9,"lowpass",190,.45,.7);tone(45,20,.9,"sine",.3)}
    else if(type==="alarm"){tone(760,540,.8,"sawtooth",.18)}
    else if(type==="turret"){makeNoise(.25,"bandpass",260,.7,.18);tone(90,70,.3,"triangle",.1)}
    else {makeNoise(.24,"bandpass",520,.6,.45)}
    if(type==="rifle"||type==="machinegun"||type==="cannon"||type==="artillery"){
      const delay=ctx.createDelay(.35),echo=ctx.createGain();delay.delayTime.value=type==="rifle"?.065:type==="machinegun"?.085:.19;echo.gain.value=type==="rifle"?.16:type==="machinegun"?.13:.24;
      gain.connect(delay);delay.connect(echo);echo.connect(output);
    }
    setTimeout(()=>{activeVoices=Math.max(0,activeVoices-1)},1100);
  }
  function startWind(){
    if(windStarted||!ctx)return;windStarted=true;
    const src=ctx.createBufferSource();src.buffer=noiseBuffer(2);src.loop=true;
    const f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=390;
    const g=ctx.createGain();g.gain.value=.018;src.connect(f);f.connect(g);g.connect(buses.ambience);src.start();
    const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=.08;lg.gain.value=.006;lfo.connect(lg);lg.connect(g.gain);lfo.start();
  }
  function startSampledAmbience(){
    // Browsers block media-element audio routed through Web Audio on file: URLs.
    // The generated wind and distant sounds remain available in local-file mode.
    if(sampleBedsStarted||!ctx||location.protocol==="file:")return;sampleBedsStarted=true;
    for(const item of sampleBeds){
      const audio=new Audio();audio.crossOrigin="anonymous";audio.loop=true;audio.preload="auto";audio.src=item.url;
      const gain=ctx.createGain();gain.gain.value=item.gain;gain.connect(buses.ambience);
      let connected=false;
      audio.addEventListener("canplay",()=>{
        if(connected)return;try{const source=ctx.createMediaElementSource(audio);source.connect(gain);connected=true;sampleBedsReady++;audio.play().catch(()=>{});}catch(e){}
      },{once:true});
      audio.addEventListener("error",()=>{audio.removeAttribute("src");},{once:true});
      audio.load();
    }
  }
  function startMusic(){
    if(musicStarted||!ctx)return;musicStarted=true;
    const master=ctx.createGain();master.gain.value=.012;master.connect(buses.music);
    [55,82.41,110].forEach((hz,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=i===1?"triangle":"sine";o.frequency.value=hz;g.gain.value=i===0?.55:i===1?.22:.08;o.connect(g);g.connect(master);o.start()});
  }
  function tick(dt,state={}){
    if(!ctx||muted)return;
    if(duckRemaining>0){duckRemaining=Math.max(0,duckRemaining-dt);if(!ducked){buses.music?.gain.setTargetAtTime(volumes.music*.28,ctx.currentTime,.045);buses.ambience?.gain.setTargetAtTime(volumes.ambience*.84,ctx.currentTime,.08);ducked=true}if(duckRemaining<=0){buses.music?.gain.setTargetAtTime(volumes.music,ctx.currentTime,.38);buses.ambience?.gain.setTargetAtTime(volumes.ambience,ctx.currentTime,.52);ducked=false}}
    ambientClock-=dt;if(ambientClock>0)return;
    const intensity=clamp(state.intensity||.25,.1,1);
    ambientClock=5+Math.random()*9;
    if(Math.random()<.52&&sampleBedsReady===0)burst("distant",view.x+(Math.random()-.5)*view.width*1.5,.04+intensity*.07);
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
