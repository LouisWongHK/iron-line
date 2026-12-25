/* IRON LINE v0.18.3 — audio feedback. Classic script; shares the ordered game runtime scope. */
"use strict";
/* ---------- audio ---------- */
let ac=null,mute=false,lastSnd=0;const noise={};
window.addEventListener("iron-line-audio-mute",e=>{mute=!!e.detail;const b=$("snd");if(b)b.textContent=mute?"Muted":"Sound"});
function snd(freq,dur,vol){if(mute||!ac)return;const key=dur;if(!noise[key]){const n=ac.sampleRate*dur|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(R()*2-1)*Math.pow(1-i/n,4);noise[key]=b}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise[key];f.type="lowpass";f.frequency.value=freq*(.8+R()*.4);g.gain.value=vol*(window.IRON_LINE_AUDIO?.getVolumes?.().sfx??1);s.connect(f);f.connect(g);g.connect(ac.destination);s.start()}
