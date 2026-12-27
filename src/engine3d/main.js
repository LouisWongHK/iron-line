import * as THREE from "three";
import RAPIER from "@dimforge/rapier2d-compat";
import { createPixelRenderer } from "./pixel-renderer.js";
import { createBattlefield, createLegacyCombatSprites } from "./pixel-map.js";
import { RapierDestruction } from "./rapier-destruction.js";
import { PixelEffects } from "./pixel-effects.js";

const canvas = document.getElementById("battlefield");
const statusElement = document.getElementById("engineStatus");
const statElement = document.getElementById("engineStats");
const primitives = window.IRON_LINE_RENDER_PRIMITIVES;

if (!primitives?.soldierSprite || !primitives?.vehicleSprite) {
  throw new Error("Current IRON LINE sprite renderer did not load.");
}

const pipeline = createPixelRenderer(canvas, { width: 480, height: 270, paletteStrength: 0.38, edgeStrength: 0.14, glowStrength: 0.20, ditherStrength: 0.08 });
const scene = new THREE.Scene();
const aspect = 16 / 9;
const viewHeight = 24.75;
const camera = new THREE.OrthographicCamera(
  -viewHeight * aspect * 0.5,
  viewHeight * aspect * 0.5,
  viewHeight * 0.5,
  -viewHeight * 0.5,
  0.1,
  100
);
const cameraHome = new THREE.Vector3(0, 4.35, 32);
camera.position.copy(cameraHome);
camera.lookAt(0, 4.35, 0);

const ambient = new THREE.AmbientLight("#d3ceb3", 1.24);
scene.add(ambient);
const skyFill = new THREE.HemisphereLight("#eee5c9", "#796347", 0.82);
scene.add(skyFill);

const sun = new THREE.DirectionalLight("#fff1d1", 2.25);
sun.position.set(-9, 13, 14);
sun.target.position.set(0, 1.0, 0);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -25;
sun.shadow.camera.right = 25;
sun.shadow.camera.top = 18;
sun.shadow.camera.bottom = -10;
sun.shadow.camera.near = 0.5;
sun.shadow.camera.far = 60;
sun.shadow.bias = -0.00045;
sun.shadow.normalBias = 0.03;
sun.shadow.radius = 1;
scene.add(sun, sun.target);
const fillLight = new THREE.DirectionalLight("#d7dcc7", 0.78);
fillLight.position.set(12, 5, 12);
fillLight.target.position.set(0, 0.8, 0);
fillLight.castShadow = false;
scene.add(fillLight, fillLight.target);

const { materials } = createBattlefield(THREE, scene);
const legacy = createLegacyCombatSprites(THREE, scene, primitives);
const effects = new PixelEffects(scene, { seed: 4701, maxParticles: 360 });

let destruction;
let clock = 0;
let accumulator = 0;
let previous = performance.now();
let shake = 0;
let nightMode = false;
let currentResolution = "480x270";
let running = true;
const FIXED_STEP = 1 / 60;

function updateLegacySprites(frame) {
  const walkingFrames = ["w0", "w1", "w2", "w3", "w4", "w5"];
  for (let i = 0; i < 5; i++) {
    const sprite = legacy.sprites[i];
    if (!sprite) continue;
    const factions = ["ua", "ua", "ua", "ru", "ru"];
    const roles = ["rifle", "mg", "rpg", "assault", "sniper"];
    const weapons = ["ak", "pkm", "rpg", "ak", "svd"];
    const pose = walkingFrames[Math.floor(frame / 7 + i * 1.7) % walkingFrames.length];
    const newCanvas = primitives.soldierSprite(factions[i], weapons[i], pose, false, 1, 0, roles[i]);
    sprite.material.map.image = newCanvas;
    sprite.material.map.needsUpdate = true;
  }

  if (legacy.helicopter && frame % 5 === 0) {
    const image = primitives.helicopterSprite(Math.floor(frame / 5) % 8, false, 3);
    legacy.helicopter.material.map.image = image;
    legacy.helicopter.material.map.needsUpdate = true;
    legacy.helicopter.position.x = 4.1 + Math.round(Math.sin(frame / 90) * 2.2 * 8) / 8;
  }
}

function triggerImpact(kind) {
  const x = 1.65;
  const y = 0.88;
  if (!destruction) return;

  if (kind === "rifle") {
    const result = destruction.damageAt(x, y, 2.25, 44, 0.036);
    effects.burst(x, y, "impact", 0.86);
    statusElement.textContent = "Small-arms impact · " + result.fractured + " cover pieces fractured";
    shake = Math.max(shake, 0.045);
  } else {
    const result = destruction.damageAt(x, y, 3.55, 164, 0.052);
    effects.burst(x, y, "explosion", 1.55);
    statusElement.textContent = "High-explosive impact · " + result.fractured + " cover pieces released to physics";
    shake = Math.max(shake, 0.32);
  }
}

function setLighting(isNight) {
  nightMode = isNight;
  if (nightMode) {
    ambient.intensity = 0.22;
    skyFill.intensity = 0.24;
    sun.intensity = 0.20;
    sun.color.set("#95a9bc");
    scene.fog.color.set("#26313a");
    scene.background.set("#26313a");
  } else {
    ambient.intensity = 1.24;
    skyFill.intensity = 0.82;
    sun.intensity = 2.25;
    sun.color.set("#f8e0b2");
    scene.fog.color.set("#737e79");
    scene.background.set("#737e79");
  }
  document.getElementById("lightToggle").textContent = nightMode ? "DAYLIGHT" : "NIGHT LIGHTING";
}

function setResolution(value) {
  const parts = value.split("x").map(Number);
  pipeline.setResolution(parts[0], parts[1]);
  currentResolution = value;
  document.getElementById("resolutionLabel").textContent = parts[0] + " × " + parts[1] + " internal";
}

function updateStats() {
  const physics = destruction?.stats() || { pieces: 0, broken: 0, moving: 0, contacts: 0 };
  const fx = effects.stats();
  statElement.textContent =
    "WEBGL2 · " + currentResolution + " · " + physics.broken + "/" + physics.pieces +
    " cover broken · " + physics.moving + " physics bodies · " + fx.particles +
    " particles · " + fx.liveLights + " live lights";
}

async function boot() {
  statusElement.textContent = "INITIALISING RAPIER2D WASM…";
  await RAPIER.init();

  destruction = new RapierDestruction(THREE, RAPIER, scene, {
    coverX: 1.65,
    coverColumns: 15,
    coverRows: 3,
    gravity: -12.5,
    onImpact: (x, y, kind) => effects.burst(x, y, kind, 0.43)
  });

  document.getElementById("rifleImpact").addEventListener("click", () => triggerImpact("rifle"));
  document.getElementById("heImpact").addEventListener("click", () => triggerImpact("he"));
  document.getElementById("repairField").addEventListener("click", () => {
    destruction.reset();
    effects.burst(1.65, 0.1, "impact", 0.55);
    statusElement.textContent = "FORTIFICATIONS REBUILT · RAPIER WORLD RESET";
  });
  document.getElementById("lightToggle").addEventListener("click", () => setLighting(!nightMode));
  document.getElementById("resolutionSelect").addEventListener("change", event => setResolution(event.target.value));

  setLighting(false);
  statusElement.textContent = "WEBGL2 RENDERER ONLINE · RAPIER2D DESTRUCTION READY";
  updateStats();

  pipeline.renderer.setAnimationLoop((now) => {
    if (!running) return;
    const elapsed = Math.min(0.08, Math.max(0, (now - previous) / 1000));
    previous = now;
    accumulator += elapsed;

    let steps = 0;
    while (accumulator >= FIXED_STEP && steps < 5) {
      clock += FIXED_STEP;
      destruction.step(FIXED_STEP);
      effects.step(FIXED_STEP);
      accumulator -= FIXED_STEP;
      steps++;
    }
    if (steps === 5 && accumulator > FIXED_STEP * 2) accumulator = FIXED_STEP * 2;

    const frame = Math.floor(clock * 60);
    if (frame % 8 === 0) updateLegacySprites(frame);

    if (shake > 0.001) {
      const snap = viewHeight / pipeline.resolution.height;
      const offsetX = Math.sin(clock * 68) * shake;
      const offsetY = Math.cos(clock * 54) * shake * 0.62;
      camera.position.x = Math.round(offsetX / snap) * snap;
      camera.position.y = cameraHome.y + Math.round(offsetY / snap) * snap;
      shake *= 0.86;
    } else {
      camera.position.x = 0;
      camera.position.y = cameraHome.y;
    }

    pipeline.render(scene, camera);
    if (frame % 20 === 0) updateStats();
  });
}

boot().catch(error => {
  console.error(error);
  statusElement.textContent = "ENGINE ERROR · " + error.message;
  document.getElementById("engineStats").textContent = "Check browser console and WebGL2 support.";
});
