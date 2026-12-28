import assert from "node:assert/strict";
import {readFileSync, existsSync, statSync} from "node:fs";
import {resolve, dirname} from "node:path";
import {fileURLToPath} from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const read=f=>readFileSync(resolve(root,f),"utf8");
const meta=JSON.parse(read("assets/terrain/materials/materials.json"));
assert.equal(meta.schema,1);assert.equal(meta.size,256);assert.deepEqual(Object.keys(meta.materials).sort(),["desert","forest","gravel","mud"]);
function jpegSize(b){assert.equal(b[0],0xff);assert.equal(b[1],0xd8);for(let i=2;i<b.length-8;){if(b[i]!==0xff){i++;continue}const m=b[i+1],n=b.readUInt16BE(i+2);if([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(m))return{height:b.readUInt16BE(i+5),width:b.readUInt16BE(i+7)};i+=2+n}throw Error("JPEG dimensions not found")}
for(const [name,item] of Object.entries(meta.materials)){const file=`assets/terrain/materials/${item.file}`,path=resolve(root,file);assert.ok(existsSync(path),`missing ${name} material`);assert.deepEqual(jpegSize(readFileSync(path)),{width:256,height:256});assert.ok(statSync(path).size<75_000,`${name} tile should stay compact`);for(const src of item.sourceMaps)assert.ok(existsSync(resolve(root,src)),`missing PBR source ${src}`)}
const terrain=read("src/terrain-materials.js"),renderer=read("src/battlefield-renderer.js"),camp=read("src/camp-renderer.js"),pixi=read("src/pixi-world.js"),loop=read("src/game.js"),combat=read("src/game-combat.js"),audio=read("src/audio-engine.js"),html=read("index.html");
for(const theme of ["airfield","urban","industrial","coastal","desert","rural"])assert.ok(terrain.includes(`${theme}:`),`missing ${theme} material profile`);
assert.ok(terrain.includes("function rng(seed)")&&terrain.includes("drawEnvironment"));assert.ok(terrain.includes("desert-sand")&&terrain.includes("kind===\"shrub\""),"desert should use sand and shrub silhouettes");
assert.ok(renderer.includes("baseKey")&&renderer.includes("detailKey")&&renderer.includes("paintGround"));
assert.ok(camp.includes("paintGround"));
assert.ok(pixi.includes("canUseWebGL")&&pixi.includes("filterAttached")&&pixi.includes("shockwave")&&pixi.includes("thermalViewBtn")&&pixi.includes("debugGridBtn"));
assert.ok(loop.includes("SIM_DT=1/60")&&loop.includes("MAX_SIM_STEPS=5"));
assert.ok(combat.includes("cam.trauma")&&combat.includes("G.hitStop"));
assert.ok(audio.includes("duckRemaining")&&audio.includes("source.playbackRate"));
assert.ok(html.indexOf("src/terrain-materials.js")<html.indexOf("src/battlefield-renderer.js"));
assert.match(html,/iron-line-version" content="0\.28\.0"/);
console.log(`Passed: ${Object.keys(meta.materials).length} baked 256px PBR tiles, recorded source maps, six biome profiles, split caches, fixed-step loop, VFX, audio and HUD hooks.`);
