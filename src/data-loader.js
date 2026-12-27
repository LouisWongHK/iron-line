/* Load optional catalogues independently of the synchronous game definitions. */
(()=>{"use strict";
const state={upgrades:null,unitSchema:null,campaigns:null,mods:[],errors:[]};
window.IRON_LINE_CATALOG=state;
async function load(path){try{const r=await fetch(path,{cache:"no-cache"});if(!r.ok)throw new Error("HTTP "+r.status);return await r.json()}catch(e){state.errors.push(path+" · "+String(e.message||e));return null}}
Promise.all([load("./data/upgrades.json"),load("./data/unit.schema.json"),load("./data/mods/manifest.json"),load("./data/campaigns.json")]).then(([upgrades,schema,manifest,campaigns])=>{
 if(upgrades&&Array.isArray(upgrades.field)&&Array.isArray(upgrades.unit))state.upgrades=upgrades;
 if(schema?.type==="object"&&schema.properties)state.unitSchema=schema;
 if(Array.isArray(manifest?.mods))state.mods=manifest.mods.filter(m=>m?.enabled&&typeof m.id==="string");
 const list=[...(Array.isArray(campaigns?.ukraineCampaigns)?campaigns.ukraineCampaigns:[]),campaigns?.taiwanCampaign,campaigns?.israelPalestineCampaign,campaigns?.iranUsaCampaign];
 if(typeof campaigns?.version==="string"&&list.length>=4&&list.every(c=>typeof c?.id==="string"&&Array.isArray(c.stages)&&c.stages.length&&c.stages.every(s=>typeof s.title==="string")))state.campaigns=campaigns;
 else if(campaigns)state.errors.push("Campaign catalogue has an invalid structure.");
 window.dispatchEvent(new CustomEvent("ironline:dataready",{detail:state}));
});
})();
