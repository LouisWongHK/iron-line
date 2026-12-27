import assert from "node:assert/strict";
import {readFileSync, existsSync, readdirSync} from "node:fs";
import {Script} from "node:vm";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url);
const root=new URL("../",import.meta.url);
const read=p=>readFileSync(new URL(p,root),"utf8");
const html=read("index.html");
const scripts=[...html.matchAll(/<script\s+src="([^"]+)"/g)].map(m=>m[1].split("?")[0]);
assert.equal(new Set(scripts).size,scripts.length,"Scripts should load once");
for(const path of scripts){
 assert.ok(existsSync(new URL(path,root)),`Missing script ${path}`);
 new Script(read(path),{filename:path});
}
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length,"HTML IDs must be unique");
const before=(a,b)=>assert.ok(scripts.indexOf("src/"+a+".js")>=0&&scripts.indexOf("src/"+a+".js")<scripts.indexOf("src/"+b+".js"),`${a} must load before ${b}`);
for(const pair of [["game-data","game-core"],["campaign-rules","game-campaign"],["game-combat","game-field-systems"],["game-menus","armory-ui"],["armory-ui","infantry-overhaul-v020"]])before(...pair);
const rules=require("../src/campaign-rules.js");
assert.equal(rules.forStage("kyiv-2022",0).mode,"waves");
assert.equal(rules.forStage("kyiv-2022",1).mode,"control");
assert.equal(rules.forStage("kyiv-2022",3).mode,"clear");
for(let i=0;i<5;i++){
 assert.equal(rules.forStage("taiwan-defence",i).mode,i<2?"control":"clear");
 assert.equal(rules.forStage("iran-usa-2026",i).mode,"clear");
}
assert.deepEqual(rules.score(rules.forStage("kyiv-2022",0),{win:true,kia:12,landingsPrevented:1}),[true,true,true]);
assert.deepEqual(rules.score(rules.forStage("taiwan-defence",0),{win:true,kia:7,time:361}),[true,false,false]);
assert.deepEqual(rules.score(rules.forStage("kyiv-2022",3),{win:false,kia:0,time:0}),[false,false,false]);
const catalog=JSON.parse(read("data/campaigns.json"));
for(const campaign of [...catalog.ukraineCampaigns,catalog.taiwanCampaign,catalog.israelPalestineCampaign,catalog.iranUsaCampaign]){
 assert.ok(campaign.stages.length>0);
 campaign.stages.forEach((stage,i)=>{
  assert.ok(stage.title&&stage.mapId);
  const rule=rules.forStage(campaign.id,i);
  assert.equal(rule.stars.length,3);
  assert.ok(["waves","control","clear"].includes(rule.mode));
 });
}
const active= scripts.filter(p=>!p.includes("vendor/")).map(read).join("\n");
for(const removed of ["NATIONAL_DOCTRINE","ASSIGNMENTS","IRON_LINE_INFANTRY_PACKAGE_COSTS","INFANTRY WEAPON PACKAGES","FORMATION SPECIALISATION"])
 assert.ok(!active.includes(removed),`Removed system still referenced: ${removed}`);
assert.ok(!html.includes('id="mAssignment"'));
assert.ok(!read("src/data-loader.js").includes("national-doctrine"));
assert.ok(read("src/game-campaign.js").includes("setupStandardEncounter"),"Later stages require an encounter");
assert.ok(read("src/game-campaign.js").includes("campaignSaveKey"),"Campaign saves must be scoped");
for(const f of readdirSync(new URL("src/",root)).filter(f=>f.endsWith(".js")))new Script(read("src/"+f),{filename:f});
console.log("IRON LINE v0.24 smoke checks passed.");
