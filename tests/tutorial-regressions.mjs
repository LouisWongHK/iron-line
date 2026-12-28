import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p),'utf8');

// A file-origin session must never request a media element or fetch samples.
let requests=0;
const node=()=>({gain:{value:0,setTargetAtTime(){}},frequency:{value:0},connect(){},start(){}});
class AudioContext {
  constructor(){this.sampleRate=8;this.currentTime=0;this.state='running';this.destination={}}
  createGain(){return node()}
  createBufferSource(){return node()}
  createBiquadFilter(){return node()}
  createOscillator(){return node()}
  createBuffer(_,n){return {getChannelData:()=>new Float32Array(n)}}
}
const win={AudioContext};
const audioContext=createContext({window:win,location:{protocol:'file:'},
 document:{readyState:'loading',addEventListener(){}},
 Audio:class{constructor(){requests++;throw Error('Unexpected media request')}},
 fetch(){requests++;throw Error('Unexpected fetch')}});
runInContext(read('src/audio-engine.js'),audioContext);
assert.equal(win.IRON_LINE_AUDIO.init(),true);
assert.equal(requests,0);

// Selecting a squad must never elevate the canvas over the interface.
const canvas={classList:{add(){throw Error('Canvas highlighted')}}};
const menuContext=createContext({window:{addEventListener(){}},G:{tutorial:{active:true,step:2}},
 $:id=>id==='c'?canvas:null,
 document:{querySelectorAll:()=>[],querySelector:()=>null}});
const menus=read('src/game-menus.js');
const guide=menus.slice(menus.indexOf('const FIELD_GUIDE='),menus.indexOf('let tutorialStageIndex='));
runInContext(guide,menuContext);
runInContext('highlightFieldGuideTarget()',menuContext);
assert.match(read('assets/css/display-fixes.css'),/#c\.tutGlow\s*\{position:fixed!important;z-index:0!important/);

// Starting with an active tutorial requires a deployed squad.
const elements={};
const element=()=>({children:[],style:{},appendChild(x){this.children.push(x)}});
const get=id=>elements[id]||(elements[id]=element());
const game={camp:true,deploy:true,me:0,tutorial:{active:true,step:0},U:[],M:{id:0},recon:2,helis:[],armed:[null,null]};
let events=[],messages=[];
const campaignContext=createContext({G:game,$:get,document:{createElement:element},
 uiText:a=>a,toast:m=>messages.push(m),fieldGuideEvent:e=>events.push(e),
 renderFieldGuide(){},placeFieldGuide(){},highlightFieldGuideTarget(){},WAVES:[{}]});
const campaign=read('src/game-campaign.js');
runInContext(campaign.slice(campaign.indexOf('function cbar(){'),campaign.indexOf('/* ---- overlay ---- */')),campaignContext);
runInContext('cbar()',campaignContext);
get('cbar').children[0].onclick();
assert.equal(game.deploy,true);
assert.match(messages[0],/DEPLOY A SQUAD/);
game.U.push({p:0,playerDeployed:true,m:[{hp:1}]});
get('cbar').children[0].onclick();
assert.equal(game.deploy,false);
assert.deepEqual(events,['start']);
// Existing cover and previously spent recon charges cannot strand the lesson.
const covered={id:1,K:{armor:false},cover:{id:4}};
const training={tutorial:{active:true,step:4},U:[covered],sel:1,recon:0};
let refreshes=0;
const guideContext=createContext({window:{addEventListener(){}},G:training,
 $:()=>null,document:{querySelectorAll:()=>[]},cbar(){refreshes++},toast(){},
 localStorage:{setItem(){}},uiText:a=>a});
runInContext(guide,guideContext);
runInContext('renderFieldGuide=()=>{};fieldGuideEvent("hold")',guideContext);
assert.equal(training.tutorial.step,6,'Existing cover advances the cover lesson');
assert.equal(training.recon,1,'Recon charge restored for the lesson');
assert.equal(refreshes,1);
training.tutorial.step=5;
runInContext('fieldGuideEvent("select")',guideContext);
assert.equal(training.tutorial.step,6,'Selecting a covered squad advances the lesson');

const digs=read('src/game-casualties.js');
let occupied=false,advanced=false;
const squad={K:{armor:false},p:0,lane:0,m:[{x:20}],cover:null};
const digGame={me:0,tutorial:{active:true,step:5},covers:[{x:21,lane:0}],U:[squad]};
const digContext=createContext({G:digGame,LEN:260,FIELD_GUIDE:Array.from({length:9},(_,i)=>({event:i===5?'cover':''})),
 dig(){occupied=true;return true},fieldGuideEvent(){advanced=true},toast(){},uiText:a=>a});
runInContext(digs.slice(digs.indexOf('function startDig('),digs.indexOf('function cancelWork(')),digContext);
assert.equal(runInContext('startDig(G.U[0])',digContext),true);
assert.ok(occupied&&advanced,'Nearby cover remains usable in the lesson');
console.log('Passed: local-file audio, canvas layering and tutorial progression regressions.');
