import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';
import {fileURLToPath} from 'node:url';
import {resolve,dirname} from 'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p),'utf8');
const keys=Array.from({length:15},(_,i)=>'unit'+i);
const element=()=>({children:[],dataset:{},set innerHTML(v){if(v==='')this.children=[]},setAttribute(){},append(...x){this.children.push(...x)},appendChild(x){this.children.push(x)},getContext(){return {drawImage(){}}}});
const rootEl=element(),save={own:keys,coins:1000,loadouts:{ua:[]}};
const context=createContext({save,KEYS:keys,SIDES:{ua:{fire:[]}},pick:{player:'ua'},$:()=>rootEl,
 document:{createElement:element,querySelector:()=>null},hasUnit:()=>true,unitDisplayName:(_,k)=>k,icon:()=>({}),persist(){},menu(){},toast(){}});
const state=read('src/game-state.js');
runInContext(state.split('\n').slice(2,6).join('\n')+'\n'+state.split('\n').find(x=>x.startsWith('function renderLoadoutChoices(')),context);
runInContext('renderLoadoutChoices()',context);
for(let i=0;i<15;i++){rootEl.children[i].onclick();runInContext('renderLoadoutChoices()',context)}
assert.equal(save.loadouts.ua.length,14,'Loadout is capped at 14 cards');
assert.equal(rootEl.children[14].disabled,true,'The next card is disabled');
rootEl.children[0].onclick();
runInContext('renderLoadoutChoices()',context);
rootEl.children[14].onclick();
assert.equal(save.loadouts.ua.length,14,'A removed card can be replaced');
assert.ok(save.loadouts.ua.includes(keys[14]));
runInContext('setLoadoutFor("ua",KEYS)',context);
assert.equal(save.loadouts.ua.length,14,'The save setter also enforces the limit');
save.loadouts.ua=keys;
assert.equal(runInContext('loadoutFor("ua").length',context),14,'Legacy oversized saves are bounded on read');
const bundled={};
const fileContext=createContext({window:bundled,location:{protocol:'file:'},fetch(){throw Error('Unexpected file fetch')},CustomEvent:class{constructor(type,options){this.type=type;this.detail=options.detail}}});
bundled.dispatchEvent=()=>{};
runInContext(read('src/bundled-catalogue.js'),fileContext);
runInContext(read('src/data-loader.js'),fileContext);
await new Promise(resolve=>setImmediate(resolve));
assert.equal(bundled.IRON_LINE_CATALOGUE.errors.length,0);
assert.ok(bundled.IRON_LINE_CATALOGUE.campaigns.taiwanCampaign);
for(const [path,data] of Object.entries(bundled.IRON_LINE_BUNDLED_CATALOGUE))
 assert.equal(JSON.stringify(data),JSON.stringify(JSON.parse(read(path))),'Refresh bundle: '+path);
assert.doesNotMatch(read('src/infantry-overhaul-v020.js'),/UNIT CAP REACHED|INFANTRY PROTECTION KITS|ARMOUR_PACKAGES/);
console.log('Passed: 14-card cap, local-file catalogue and removed kit controls.');
