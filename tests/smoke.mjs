import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const game = read("../src/game.js");
const input = read("../src/input.js");
const moduleNames = ["game-core","game-state","game-audio","game-world","game-voice","game-units","game-combat","game-casualties","game-panel","game-render","game-campaign","game-menus","game-doctrine"];
const gameModules = moduleNames.map(name => read(`../src/${name}.js`));
const gameSource = [game, ...gameModules, input].join("\n");
const gameData = read("../src/game-data.js");
const tactical = read("../src/tactical-overhaul.js");
const conquest = read("../src/conquest-mode.js");
const html = read("../index.html");
const gameCss = read("../assets/css/game.css");
const armoryCss = read("../assets/css/armory.css");
const trench = read("../src/trench-command.js");
const trenchCss = read("../assets/css/trench-command.css");
const awareness = read("../src/artillery-awareness.js");

const loadOrder = ["src/game-data.js?v=0.19.0", ...moduleNames.map(name => "src/" + name + ".js?v=" + (["game-state","game-render"].includes(name) ? "0.18.9" : "0.18.3")), "src/input.js?v=0.18.3", "src/game.js?v=0.18.3"];
let previousIndex = -1;
for (const asset of loadOrder) {
  const currentIndex = html.indexOf(asset);
  assert.ok(currentIndex > previousIndex, "Script load order is incorrect at " + asset);
  previousIndex = currentIndex;
}
assert.ok(game.split("\n").length < 100, "game.js must remain a small runtime bootstrap");
assert.match(gameSource, /const \{WP,M,SIDES,NATIONAL_INFANTRY,KINDS,KEYS,/,
  "The game engine must import shared data from the data module");
assert.match(gameData, /const WP=\{/,
  "Weapon definitions must live in the extracted data module");
assert.match(gameData, /const SIDES=\{/,
  "Faction definitions must live in the extracted data module");
assert.match(gameData, /const MAP_PRESETS=\{/,
  "Map presets must live in the extracted data module");
assert.match(gameData, /scout:\{cost:270,cd:25,price:420,armor:1,hp:290\}/,
  "Scout vehicle must be a deployable armoured unit with a distinct cost and cooldown");
assert.match(gameData, /side\.veh\.scout=\[base\[0\],"Reconnaissance vehicle",base\[2\]/,
  "Each faction must receive a scout vehicle adapted to its APC visual and weapon");
assert.match(gameSource, /u\.k==="scout"\?5\.8/,
  "Scout vehicles must move faster than standard APCs");
assert.match(gameSource, /scout:108/,
  "Scout vehicles must extend friendly spotting range");
assert.match(awareness, /"hkvol","scout"/,
  "Scout vehicles must provide artillery spotting and accuracy support");
assert.match(gameSource, /const armourPool=\["scout","apc"/,
  "AI commanders must consider scout vehicles when choosing an armoured reserve");
assert.match(gameSource, /scout:480/,
  "Scout vehicles must have a distinct armory unlock price");
assert.match(gameData, /window\.IRON_LINE_DATA=Object\.freeze\(/,
  "The data module must expose a stable shared namespace");
assert.doesNotMatch(gameSource, /const WP=\{|const SIDES=\{|const MAP_PRESETS=\{/,
  "The game engine must not duplicate extracted data definitions");

assert.match(tactical, /G\.aiAllySupply=Math.min\(900,/,
  "Guardian must have a replenishing independent supply reserve");
assert.match(tactical, /if\(ally\)P\.sup=G\.aiAllySupply/,
  "Guardian deployment must temporarily spend from its own pool");
assert.ok(tactical.includes('+" · SUP "+Math.floor(G.aiAllySupply||0)'),
  "Guardian reserve must be visible in the commander panel");
assert.match(gameSource, /m\.max\|\|42/,
  "Squad health must use each member's actual maximum HP");
assert.match(gameSource, /"#58aaff"/,
  "Guardian squad health bars must be blue");
assert.match(conquest, /conquestEndTurn/,
  "Conquest must expose an end-turn control");
assert.match(conquest, /Math\.max\(40,income\(\)\)/,
  "Conquest must provide minimum baseline supply per turn");
assert.match(conquest, /mainMenu.*none.*conquestScreen.*block/s,
  "Conquest Again must leave only the campaign screen visible");
assert.match(gameSource, /if\(!game\.conquestBattle\)save\.coins/,
  "Conquest must not receive the generic duplicate battle coin award");
assert.match(gameSource, /G\.conquestBattle\?"CONQUEST · SECTOR ASSAULT"/,
  "Conquest battle HUD must not be labelled Free Battle");
assert.match(gameSource, /G\?\.conquestBattle&&!confirm/,
  "Leaving an active Conquest battle must ask for confirmation");
assert.match(html, /id="conquestEndTurn"/,
  "Conquest end-turn button must exist in the page");
assert.match(gameCss, /#conquestScreen>div\{max-width:1480px\}/,
  "Conquest child panels must not inherit the narrow generic screen width");
assert.match(armoryCss, /orientation:landscape/,
  "Armory must have a landscape-specific compact layout");


assert.match(gameSource, /G\.U\.filter\(o=>o!==u&&o\.p===u\.p&&o\.cover===c\)\.length<2/,
  "A cover must admit up to two squads from the same side");
assert.match(gameSource, /u\.coverSlot=used\.has\(0\)\?1:0/,
  "Squads sharing a cover must receive distinct cover slots");
assert.match(gameSource, /u\.coverSlot=null/,
  "Leaving cover must release the squad's slot");
assert.match(gameSource, /IRON_LINE_TRENCH\?\.tap\?\.\(hit,wx,wy,p\)/,
  "Battlefield taps must open the trench menu for a covered squad or cover");
assert.match(tactical, /G\.U\.filter\(o=>o!==u&&o\.p===u\.p&&o\.cover===c\)\.length<2/,
  "AI cover selection must respect the two-squad side capacity");
assert.match(trench, /c\.auto\[active\.p\]/,
  "AUTO/HOLD state must be stored independently for each side");
assert.match(trench, /if\(!G\|\|G\.over\|\|G\.pause\|\|G\.deploy\|\|G\.tutorial\?\.active\)return/,
  "AUTO must not issue orders while paused, deploying or in the tutorial");
assert.match(trench, /squadPin\(u\)>=35/,
  "AUTO squads must wait until suppression falls below the release threshold");
assert.match(trench, /AUTO: squads leave when suppression eases/,
  "The menu must explain AUTO behaviour");
assert.match(trench, /HOLD: squads remain in cover/,
  "The menu must clearly explain HOLD behaviour");
assert.match(trenchCss, /#coverMenu\[hidden\]\{display:none\}/,
  "The trench menu must support hidden state");
assert.match(html, /src\/trench-command\.js\?v=0\.17\.0/,
  "The trench command script must load after the tactical layer");
assert.match(html, /trench-command\.css\?v=0\.17\.0/,
  "The trench command stylesheet must load");


assert.match(gameSource, /drawDeploymentGuides\(\)/,
  "Selected deployment cards must show valid battlefield lanes and cover positions");
assert.match(gameSource, /deploymentFailureReason\(k,wx,wy,p\)/,
  "Rejected deployment must explain the reason");
assert.match(input, /e\.key==="Escape"&&game\.armed\?\.\[game\.me\]/,
  "Escape must cancel a selected deployment card");
assert.match(gameSource, /IRON_LINE_INPUT\.install\(/, "Game engine must delegate controls to the input module");
assert.match(input, /addEventListener\("contextmenu"/,
  "Right-click must cancel deployment without placing a unit");
assert.match(gameCss, /\.card\.on\{border:2px solid/,
  "Selected deployment cards must have a prominent visual state");


assert.match(gameSource, /s\.textContent="SAVED"/,
  "Successful local saves must expose a visible saved status");
assert.match(gameSource, /s\.textContent="SAVE FAILED"/,
  "Failed local saves must expose a visible error status");
assert.match(gameSource, /AUTO-SAVED · LOCAL RECORD UPDATED/,
  "Battle results must confirm the mission autosave");
assert.match(gameSource, /AUTO-SAVED · CAMPAIGN PROGRESS UPDATED/,
  "Campaign results must confirm campaign autosave");
assert.match(html, /id="saveStatus"/,
  "The HUD must include a visible local save indicator");
assert.match(gameCss, /#saveStatus\[data-state="error"\]/,
  "Save failures must have a distinct visible state");

console.log("IRON LINE modular runtime smoke checks passed.");
