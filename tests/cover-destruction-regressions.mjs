import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../src/tactical-overhaul.js', import.meta.url), 'utf8');
const paintCalls = { count: 0 };
const context = {
  window: {
    IRON_LINE_VFX: { burst() {} },
    IRON_LINE_AUDIO: { play() {} },
  },
  G: { covers: [], destroyedCovers: [], scars: [], U: [], t: 10 },
  LANES: [0, 24, 48],
  S: 1,
  bgx: { canvas: null },
  document: { readyState: "loading", addEventListener() {} },
  setInterval() { return 0; },
  enlistCustom() {},
  spawn() {},
  shoot() {},
  campMap() {},
  campStart() {},
  paint() { paintCalls.count += 1; },
  explode() {},
  hurt() {},
  step() {},
};
vm.createContext(context);
vm.runInContext(source, context, { filename: 'tactical-overhaul.js' });

const api = context.window.IRON_LINE_TACTICAL;
assert.equal(api.version, '0.16.3', 'the tactical API exposes the destructible-cover revision');

const wrappedBarrier = { type: 'teeth', id: 90, x: 50, lane: 1, hp: 165, maxHp: 165, damageStage: 0 };
context.G.covers = [wrappedBarrier];
context.explode(50, 24, 3.2, true);
assert.ok(wrappedBarrier.hp < 165, 'the normal explosion hook applies damage to concrete barriers');
assert.equal(wrappedBarrier.damageStage, 1, 'the explosion hook also advances the visible damage stage');

const barrier = { type: 'teeth', id: 1, x: 50, lane: 1, hp: 165, maxHp: 165, damageStage: 0 };
const squad = { cover: barrier, dig: { active: true } };
context.G.covers = [barrier];
context.G.U = [squad];

api.damageFieldworks(50, 24, 3.2, true);
assert.ok(barrier.hp < 165 && barrier.hp > 0, 'a heavy blast damages but does not instantly erase a concrete barrier');
assert.equal(barrier.damageStage, 1, 'first heavy impact advances the barrier to its cracked visual stage');
const afterFirstHit = barrier.hp;

api.damageFieldworks(50, 24, 3.2, true);
assert.ok(barrier.hp < afterFirstHit, 'damage accumulates across repeated heavy impacts');
assert.equal(barrier.damageStage, 2, 'sustained damage advances the barrier to its badly damaged visual stage');
assert.equal(context.G.covers.length, 1, 'a badly damaged but surviving barrier remains in the battlefield');

api.damageFieldworks(50, 24, 3.2, true);
assert.equal(context.G.covers.length, 0, 'a barrier is removed from active cover when its durability reaches zero');
assert.equal(context.G.destroyedCovers.length, 1, 'a destroyed barrier leaves a persistent rubble record');
assert.equal(context.G.destroyedCovers[0].material, 'concrete', 'rubble retains its concrete material identity');
assert.equal(squad.cover, null, 'units stop claiming cover from a destroyed barrier');
assert.equal(squad.dig, null, 'units stop digging against a destroyed barrier');
assert.ok(paintCalls.count > 0, 'the battlefield is repainted after damage changes the cover state');

const grenadeBarrier = { type: 'teeth', id: 2, x: 80, lane: 1, hp: 165, maxHp: 165, damageStage: 0 };
context.G.covers = [grenadeBarrier];
api.damageFieldworks(80, 24, 3.2, false);
assert.ok(grenadeBarrier.hp < 165 && grenadeBarrier.hp > 145, 'a grenade damages concrete but is strongly resisted');
assert.equal(grenadeBarrier.damageStage, 0, 'a minor blast does not prematurely show structural cracking');

const bag = { type: 'bags', id: 3, x: 110, lane: 1, hp: 70 };
context.G.covers = [bag];
api.damageFieldworks(110, 24, 3.2, false);
assert.ok(bag.hp < 70, 'the existing non-concrete fieldwork damage path remains active');

console.log('Cover destruction regressions passed: cumulative damage, staged cracks, concrete resistance, rubble persistence, and squad cover cleanup.');
