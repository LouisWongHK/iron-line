import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const game = read("../src/game.js");
const tactical = read("../src/tactical-overhaul.js");
const conquest = read("../src/conquest-mode.js");
const html = read("../index.html");
const gameCss = read("../assets/css/game.css");
const armoryCss = read("../assets/css/armory.css");

assert.match(tactical, /G\.aiAllySupply=Math\.min\(900,/,
  "Guardian must have a replenishing independent supply reserve");
assert.match(tactical, /if\(ally\)P\.sup=G\.aiAllySupply/,
  "Guardian deployment must temporarily spend from its own pool");
assert.match(tactical, /SUP \\+Math\\.floor\\(G\\.aiAllySupply\\|\\|0\\)/,
  "Guardian reserve must be visible in the commander panel");
assert.match(game, /m\.max\|\|42/,
  "Squad health must use each member's actual maximum HP");
assert.match(game, /"#58aaff"/,
  "Guardian squad health bars must be blue");
assert.match(conquest, /conquestEndTurn/,
  "Conquest must expose an end-turn control");
assert.match(conquest, /Math\.max\(40,income\(\)\)/,
  "Conquest must provide minimum baseline supply per turn");
assert.match(conquest, /mainMenu.*none.*conquestScreen.*block/s,
  "Conquest Again must leave only the campaign screen visible");
assert.match(game, /if\(!game\.conquestBattle\)save\.coins/,
  "Conquest must not receive the generic duplicate battle coin award");
assert.match(game, /G\.conquestBattle\?"CONQUEST · SECTOR ASSAULT"/,
  "Conquest battle HUD must not be labelled Free Battle");
assert.match(game, /G\?\.conquestBattle&&!confirm/,
  "Leaving an active Conquest battle must ask for confirmation");
assert.match(html, /id="conquestEndTurn"/,
  "Conquest end-turn button must exist in the page");
assert.match(gameCss, /#conquestScreen>div\{max-width:1480px\}/,
  "Conquest child panels must not inherit the narrow generic screen width");
assert.match(armoryCss, /orientation:landscape/,
  "Armory must have a landscape-specific compact layout");

console.log("IRON LINE smoke checks passed (14 assertions).");
