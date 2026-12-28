/* PixiJS world layer: ground, props, units and vehicles. #c stays on top for effects and HUD.
   Falls back to plain canvas if PixiJS or WebGL is unavailable. */
"use strict";
const PW=(()=>{
 let app=null,ready=false,used=0,size="",bgTex=null,bgSrc=null,bgMark="",propScale=0;
 const pool=[],crops=new Map(),props=new Map(),bgSprite=window.PIXI?new PIXI.Sprite():null,layer=window.PIXI?new PIXI.Container():null;
 if(window.PIXI){
  const a=new PIXI.Application();
  a.init({width:1,height:1,background:"#22201a",autoStart:false,autoDensity:true,antialias:false,preference:"webgl"}).then(()=>{
   app=a;a.canvas.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none";
   cv.before(a.canvas);a.stage.addChild(bgSprite,layer);ready=true;
  }).catch(e=>console.warn("PixiJS unavailable, using canvas",e));
 }
 const texture=img=>{const t=PIXI.Texture.from(img);t.source.scaleMode="nearest";return t};
 function next(){let s=pool[used];if(!s){s=pool[used]=new PIXI.Sprite();layer.addChild(s)}used++;s.visible=true;return s}
 /* Same geometry as: translate(x,y); scale(dir,1); drawImage(img,-ax,-ay,w,h). crop keeps the top fraction. */
 function sprite(img,x,y,w,h,ax,ay,dir=1,alpha=1,crop=1){
  let t=texture(img);const tw=t.width,th=t.height;
  if(crop<1){const key=t.uid+":"+crop.toFixed(2);let c=crops.get(key);
   if(!c){c=new PIXI.Texture({source:t.source,frame:new PIXI.Rectangle(0,0,tw,Math.round(th*crop))});crops.set(key,c)}t=c}
  const s=next();s.texture=t;s.pivot.set(ax/w*tw,ay/h*th);s.position.set(x,y);s.scale.set(dir*w/tw,h/th);s.alpha=alpha;
 }
 let soft=null;
 function shadow(x,y,w){
  if(!soft){soft=mk(64,64);const g=soft.getContext("2d"),r=g.createRadialGradient(32,32,4,32,32,32);
   r.addColorStop(0,"#0c0804aa");r.addColorStop(.6,"#0c080466");r.addColorStop(1,"#0c080400");g.fillStyle=r;g.fillRect(0,0,64,64)}
  sprite(soft,x,y,w*2.5,w*.6,w*1.25,w*.3);
 }
 /* Static scenery is painted once per zoom level, then reused as a texture. */
 function prop(key,x,y,paint){
  if(propScale!==S){for(const p of props.values())p.tex.destroy(true);props.clear();propScale=S}
  let p=props.get(key);
  if(!p){const w=S*12,h=S*14,c=mk(Math.ceil(w*DPR),Math.ceil(h*DPR)),g=c.getContext("2d"),main=cx;
   g.setTransform(DPR,0,0,DPR,(w/2-x)*DPR,(S*10-y)*DPR);cx=g;try{paint()}finally{cx=main}
   p={tex:texture(c),w,h};props.set(key,p)}
  const s=next();s.texture=p.tex;s.pivot.set(0,0);s.position.set(x-p.w/2,y-S*10);s.scale.set(p.w/p.tex.width,p.h/p.tex.height);s.alpha=1;
 }
 function begin(ox,oy){
  if(!ready)return false;
  const key=W+"x"+H+"@"+DPR;if(key!==size){size=key;app.renderer.resize(W,H,DPR)}
  app.stage.position.set(ox,oy);used=0;return true;
 }
 function ground(img,x,y,scale){
  const mark=[G.covers.length,G.scars?.at(-1),G.blood?.at(-1)].map(v=>v?.x??v??"").join();
  if(img!==bgSrc){const old=bgTex;bgTex=texture(img);bgSprite.texture=bgTex;bgSrc=img;bgMark=mark;old?.destroy(true);props.forEach(p=>p.tex.destroy(true));props.clear()}
  else if(mark!==bgMark){bgTex.source.update();bgMark=mark}
  bgSprite.position.set(x,y);bgSprite.scale.set(1/scale);
 }
 function end(){for(let i=used;i<pool.length;i++)pool[i].visible=false;app.render()}
 return {get ready(){return ready},begin,ground,sprite,shadow,prop,end};
})();
