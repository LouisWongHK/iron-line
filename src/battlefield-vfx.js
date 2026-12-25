/* IRON LINE battlefield VFX — Proton particle simulation with a custom Canvas renderer.
 * Proton v7.1.5 is MIT-licensed; see src/vendor/PROTON-LICENSE.txt.
 * Particles are simulated in world coordinates and rendered through the game's camera.
 */
(() => {
  "use strict";
  const Lib=window.Proton;
  if(!Lib?.default||!Lib.Emitter){window.IRON_LINE_VFX={burst:()=>{},draw:()=>{}};return;}
  const engine=new Lib.default();
  engine.fps=60;
  const emitter=new Lib.Emitter();
  emitter.stop();
  emitter.bindEmitter=false;
  emitter.damping=.035;
  engine.addEmitter(emitter);
  const MAX=520;
  const rand=(a,b)=>a+Math.random()*(b-a);
  const palettes={
    muzzle:["#fff7cf","#ffd27a","#ff9d42"],
    mgMuzzle:["#fff5c2","#ffd16a","#ff8a35"],
    cannon:["#fff4d1","#ffd08a","#e9a45a"],
    impact:["#f7dca0","#a99a78","#6e6250"],
    explosion:["#fff0bd","#ffb347","#e46a32","#6b6257"],
    smoke:["#aaa69a","#77766e","#514f49"]
  };
  function spawn(kind,x,y,scale=1){
    if(!Number.isFinite(x)||!Number.isFinite(y)||emitter.particles.length>=MAX)return;
    const spark=kind==="muzzle"||kind==="mgMuzzle"||kind==="cannon"||kind==="impact"||kind==="explosion";
    const count=kind==="explosion"?Math.round(34*scale):kind==="impact"?Math.round(11*scale):kind==="smoke"?5:kind==="cannon"?16:kind==="mgMuzzle"?9:7;
    const colors=palettes[kind]||palettes.impact;
    for(let i=0;i<count&&emitter.particles.length<MAX;i++){
      const p=emitter.createParticle();
      const angle=rand(-Math.PI,Math.PI);
      const speed=kind==="explosion"?rand(4,20)*scale:kind==="impact"?rand(2,9):kind==="smoke"?rand(.2,1.8):rand(3,12);
      p.p.set(x+rand(-.45,.45)*scale,y+rand(-.3,.3)*scale);
      p.v.set(Math.cos(angle)*speed,Math.sin(angle)*speed+(kind==="smoke"?-rand(.4,1.5):rand(-1,1)));
      p.life=kind==="smoke"?rand(.7,1.5):kind==="explosion"?rand(.22,.9):rand(.07,.28);
      p.radius=kind==="smoke"?rand(1.2,3.4)*scale:kind==="explosion"?rand(.3,1.5)*scale:rand(.18,.75)*scale;
      p.alpha=1;
      p.color=colors[(Math.random()*colors.length)|0];
      p.data.kind=kind==="smoke"?"smoke":spark&&Math.random()<.65?"spark":"dust";
      p.data.rotation=rand(0,Math.PI*2);
      p.data.stretch=rand(1.2,3.8);
    }
  }
  function burst(kind,x,y,scale=1){spawn(kind,x,y,Math.max(.25,Math.min(4,scale)));}
  function draw({cx,sx,sy,U,W,H}){
    if(!emitter.particles.length)return;
    engine.update();
    cx.save();
    for(const p of emitter.particles){
      const x=sx(p.p.x),y=sy(p.p.y),age=p.age/Math.max(.001,p.life),alpha=Math.max(0,1-age);
      const radius=Math.max(.5,p.radius*U*(p.data.kind==="smoke"?1+age*1.5:1));
      if(x<-radius||x>W+radius||y<-radius||y>H+radius)continue;
      cx.globalAlpha=alpha*(p.data.kind==="smoke"?.34:.88);
      if(p.data.kind==="spark"){
        cx.strokeStyle=p.color;cx.lineWidth=Math.max(.7,radius*.8);cx.beginPath();
        cx.moveTo(x-p.v.x*.025*U,y-p.v.y*.025*U);cx.lineTo(x,y);cx.stroke();
      }else if(p.data.kind==="smoke"){
        cx.fillStyle=p.color;cx.beginPath();cx.arc(x,y,radius,0,Math.PI*2);cx.fill();
      }else{
        cx.fillStyle=p.color;cx.beginPath();cx.ellipse(x,y,radius,radius*.58,p.data.rotation,0,Math.PI*2);cx.fill();
      }
    }
    cx.restore();
  }
  window.IRON_LINE_VFX={burst,draw,getParticleCount:()=>emitter.particles.length};
})();
