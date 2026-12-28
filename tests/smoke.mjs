import assert from "node:assert/strict";
import {readFileSync, existsSync} from "node:fs";
import {resolve, dirname, extname} from "node:path";
import {fileURLToPath} from "node:url";
import {Script, createContext, runInContext} from "node:vm";
import {createRequire} from "node:module";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const read=f=>readFileSync(resolve(root,f),"utf8");
const html=read("index.html"), ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length,"Duplicate HTML IDs");
for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
 const url=m[1].split("?")[0];
 if(!/^(?:data:|https?:|#)/.test(url))assert.ok(existsSync(resolve(root,url)),`Missing asset ${url}`);
}
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1].split("?")[0]);
for(const f of scripts)if(!f.includes("/vendor/"))new Script(read(f),{filename:f});
for(const [before,after] of [["src/game-data.js","src/game-core.js"],["src/campaign-rules.js","src/game-campaign.js"],["src/game-campaign.js","src/game.js"],["src/game.js","src/command-access.js"]])
 assert.ok(scripts.indexOf(before)>=0&&scripts.indexOf(before)<scripts.indexOf(after),`Load order: ${before}, ${after}`);
const require=createRequire(import.meta.url),rules=require("../src/campaign-rules.js");
const data=JSON.parse(read("data/campaigns.json"));
const campaigns=[...data.ukraineCampaigns,data.taiwanCampaign,data.israelPalestineCampaign,data.iranUsaCampaign];
const context=createContext({window:{}});
runInContext(read("src/game-data.js"),context);
for(const c of campaigns)for(const [i,stage] of c.stages.entries()){
 assert.ok(context.window.IRON_LINE_DATA.MAP_PRESETS[stage.mapId],`${c.id}: missing map`);
 const rule=rules.resolve(c.id,i);
 if(rule){assert.equal(rule.labels.length,3);assert.ok(["secure","hold","clear"].includes(rule.mode))}
 const radio=stage.briefing?.radio;if(radio)for(const line of radio)assert.ok(Array.isArray(line)?line[3]:line.en,"Empty radio message");
}
const unit=(p,x,lane,hp=1)=>({p,x,lane,m:[{hp}]});
{
 const rule=rules.resolve("kyiv-2022",3),state=rules.create(rule);
 const allies=rule.targets.map(t=>unit(0,t.x,t.lane));
 assert.equal(rules.update(rule,state,4,[...allies,unit(1,rule.targets[0].x,0)]),null);
 assert.equal(state.flags[0].p,0);
 assert.equal(rules.update(rule,state,4,allies),"win");
 const timeout=rules.create(rule);assert.equal(rules.update(rule,timeout,480,[]),"loss");
}
{
 const rule=rules.resolve("taiwan-defence",3);
 assert.equal(rules.update(rule,rules.create(rule),150,[]),"win");
 assert.equal(rules.update(rule,rules.create(rule),8,[unit(1,77,0)]),"loss");
 const defended=rules.create(rule);
 assert.equal(rules.update(rule,defended,150,[unit(0,77,0),unit(1,77,0)]),"win");
}
{
 const rule=rules.resolve("donbas-2022",2),state=rules.create(rule);
 assert.equal(rules.update(rule,state,1,[unit(1,20,0)]),null);
 assert.equal(rules.update(rule,state,1,[unit(1,20,0,0)]),"win");
 assert.deepEqual(rules.score(rule,{won:true,kia:6,elapsed:360,activeSquads:1}),[true,true,true]);
 assert.deepEqual(rules.score(rule,{won:false,kia:0,elapsed:1,activeSquads:1}),[false,false,false]);
}
for(const f of ["src/game-state.js","src/game-data.js","src/game-campaign.js","src/armory-ui.js","src/squad-ai.js","src/infantry-overhaul-v020.js"]){
 assert.doesNotMatch(read(f),/\bASSIGNMENTS\b|\bNATIONAL_DOCTRINE\b|nationalDoctrine|basePackages|selectedPackage|INFANTRY_PACKAGE_COSTS/,f);
}
// Exercise campaign start and settlement for every stage in an isolated runtime.
const sides=Object.fromEntries(Object.keys(context.window.IRON_LINE_DATA.SIDES).map(k=>[k,{...context.window.IRON_LINE_DATA.SIDES[k]}]));
const element=()=>({style:{},dataset:{},innerHTML:"",textContent:"",appendChild(){},querySelector(){return null}});
const elements=new Map(),get=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id)};
const noop=()=>{};
const sandbox={
 window:{IRON_LINE_UNIT_DEVELOPMENT:{},IRON_LINE_CATALOGUE:{campaigns:data},IRON_LINE_CAMPAIGN_RULES:rules},
 SIDES:sides,save:{own:[],coins:1000},G:null,decks:[],cam:{},LANES:[9,21,33],LEN:260,
 DIFFICULTIES:{regular:{supply:1,income:1,enemy:1}},selectedDifficulty:"regular",
 document:{getElementById:get,createElement:element},$:get,localStorage:{getItem:()=>null},
 uiText:(en)=>en,hasUnit:(s,k)=>!!s[k]||!!s.veh?.[k],blankCombatStats:()=>({}),
 clamp:(n,a,b)=>Math.max(a,Math.min(b,n)),clampCam:n=>n,
 campaignWeather:()=>({label:"Clear"}),buildMap:noop,layout:noop,hideScreens:noop,drawFlag:noop,deck:noop,panel:noop,cbar:noop,
 renderFieldGuide:noop,toast:noop,persist:()=>true,setTimeout:noop,
 UNIT_DEVELOPMENT:{},unitRecord:()=>({}),console,Math,Date
};
createContext(sandbox);runInContext(read("src/game-campaign.js"),sandbox);
runInContext('cbar=()=>{};setupEnemies=()=>{if(G.M.id===3)G.rule=window.IRON_LINE_CAMPAIGN_RULES.resolve(G.campaignId,G.campaignStage)}',sandbox);
for(const c of campaigns){
 sandbox.testCampaign=c;
 runInContext(`selectedCampaignId=testCampaign.id;selectedTheatreId=selectedCampaignId==="taiwan-defence"?"taiwan":selectedCampaignId==="israel-palestine-2023"?"israel-palestine":selectedCampaignId==="iran-usa-2026"?"iran-usa":"ukraine";selectedCampaignFaction=selectedTheatreId==="iran-usa"?"ir":"il";save.campaigns={};`,sandbox);
 for(let i=0;i<c.stages.length;i++){
  sandbox.stageIndex=i;
  runInContext("campStart(stageIndex)",sandbox);
  assert.equal(sandbox.G.campaignStage,i,`${c.id}: start ${i}`);
  runInContext("G.t=100;campFinish(0)",sandbox);
  const progress=runInContext("campSave()",sandbox);
  assert.equal(progress.n,Math.min(c.stages.length,i+2),`${c.id}: progress ${i}`);
  assert.ok(progress.stars[i]>=1);
 }
}
console.log(`Passed: ${scripts.length} scripts, ${campaigns.length} campaigns, ${campaigns.reduce((n,c)=>n+c.stages.length,0)} stages and objective rules.`);
