/* Load catalogues from the server or the bundled copy when opened as a local file. */
(()=>{"use strict";
 const state={upgrades:null,unitSchema:null,campaigns:null,mods:[],errors:[]};
 window.IRON_LINE_CATALOGUE=state;
 const bundled=window.IRON_LINE_BUNDLED_CATALOGUE||{};
 const load=async path=>{
  const key=path.replace(/^\.\//,"");
  if(location.protocol==="file:"&&bundled[key])return bundled[key];
  try{const r=await fetch(path,{cache:"no-cache"});if(!r.ok)throw new Error("HTTP "+r.status);return await r.json()}
  catch(e){if(bundled[key])return bundled[key];state.errors.push(path+" · "+String(e.message||e));return null}
 };
 Promise.all([load("./data/upgrades.json"),load("./data/unit.schema.json"),load("./data/mods/manifest.json"),load("./data/campaigns.json")]).then(([upgrades,unitSchema,manifest,campaigns])=>{
  if(upgrades&&Array.isArray(upgrades.field)&&Array.isArray(upgrades.unit))state.upgrades=upgrades;
  if(unitSchema?.type==="object"&&unitSchema.properties)state.unitSchema=unitSchema;
  if(Array.isArray(manifest?.mods))state.mods=manifest.mods.filter(m=>m&&m.enabled===true&&typeof m.id==="string");
  const valid=c=>c&&typeof c.id==="string"&&Array.isArray(c.stages)&&c.stages.length>0;
  if(campaigns&&Array.isArray(campaigns.ukraineCampaigns)&&campaigns.ukraineCampaigns.length&&campaigns.ukraineCampaigns.every(valid)&&valid(campaigns.taiwanCampaign)&&valid(campaigns.israelPalestineCampaign)&&valid(campaigns.iranUsaCampaign)&&Array.isArray(campaigns.tutorial?.stages))state.campaigns=campaigns;
  else state.errors.push("Campaign catalogue is unavailable or invalid.");
  window.dispatchEvent(new CustomEvent("ironline:dataready",{detail:state}));
 });
})();
