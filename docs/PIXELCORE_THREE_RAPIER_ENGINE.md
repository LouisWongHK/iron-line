# IRON LINE — Pixelcore WebGL2 / Three.js / Rapier2D migration

## Purpose

This branch starts an **opt-in renderer migration**, not a replacement of the live Canvas battle. The previous 64×64 procedural sprite experiment is abandoned. Existing faction, infantry, vehicle and helicopter artwork remains the visual source.

The reference workflow is [Pixelcore](https://github.com/xikhar/pixelcore): lit, layered pixel art built from scene planes, shapes, forms, materials, computed light, deterministic motion and post-render palette treatment.

## Technology boundaries

| Responsibility | Technology | Role |
|---|---|---|
| Scene graph / renderer | Three.js r0.188.0 | WebGL2 scene, camera, geometry, materials, sprites, lights and shadow maps |
| Pixel presentation | Custom Three.js post pass | Low-resolution render target, nearest-neighbour presentation, stepped value palette, restrained ordered dither, edge ink and emissive lift |
| Destruction / rigid bodies | Rapier2D 0.21.0 | Fixed and dynamic colliders, damage-to-fracture transitions, impulses, gravity, collision contacts and rubble settling |
| Existing battle simulation | Current JavaScript systems | Factions, unit data, AI, movement, orders, weapon logic, campaign, HUD and match flow |
| Existing artwork | `src/render-primitives.js` | Retained as billboard source for the current soldier, vehicle and helicopter art |

Three.js is the rendering and scene-graph engine; it does not replace JavaScript as a language. Rapier supplies physics. The existing game rules continue to run in JavaScript while renderer responsibilities are migrated.

## Pixelcore frame model

Every map view is assembled in depth layers: far landscape, near landscape, play plane and foreground. World materials use deterministic albedo clusters rather than painted light. Three.js lights and shadows respond to those materials. The final low-resolution pass applies nearest sampling, luminance ramps, light dithering and subtle edge definition.

The target is recognisable pixel clusters at 1×, stable at integer scales and quiet where the eye should read silhouette. Avoid random pixel speckle, subpixel motion and over-aggressive outlines.

The animation clock advances on fixed 1/60-second steps. Scene randomness is seeded and is not regenerated per frame.

## Current prototype

Open `/engine-preview.html` on the Vercel preview branch. The page includes:

- Layered side-view map planes, ground material, trench floor, bunker, craters, rocks, trees, power poles, barbed wire and crates.
- Existing IRON LINE infantry, BTR-4 and helicopter artwork presented as nearest-filtered Three.js billboards.
- Ambient, hemisphere, directional and secondary fill light; directional shadows; day/night presets.
- Three internal render sizes (320×180, 480×270 and 640×360).
- A fixed-timestep 2D Rapier world with 45 destructible sandbag sections. Small-arms damage accumulates; high explosive releases sections as dynamic bodies; gravity and contact resolve their motion; rebuild resets the field.
- Instanced smoke lobes, dust/debris and sparks, with short-lived point lights for impacts and muzzle/explosion flashes.

This is a working render/physics laboratory, not yet the in-match renderer. It uses a representative test battlefield and the current art pipeline, rather than reading live unit positions or fortifications from `G` in an active match.

## Next migration stages

1. **Scene bridge:** read the existing match state through a read-only adapter and place live units / vehicles into the Three.js scene at their game coordinates.
2. **Terrain and cover:** replace the representative blockout with data-driven battlefield maps; build trenches, fieldworks, fences, buildings and ruins from reusable lit materials and layered surfaces.
3. **Object systems:** map each real vehicle catalogue ID, weapon mount, fortification and environmental prop to a scene-graph object while preserving the current silhouette language.
4. **Destruction:** replace the sandbag demo with data-driven Rapier structures: damage thresholds, jointed or tiled sections, fracture patterns, falling debris and persistent rubble. Keep game HP and Rapier mass/impulse separate but bridged.
5. **Lighting and atmosphere:** add material-aware muzzle / explosion flashes, lamps, searchlights, soft smoke, dust, rain, fog, contact shadows, reflection where useful and palette fitting.
6. **Battle integration:** route the existing camera, player input, fog-of-war and unit visibility through the bridge; retain the Canvas fallback until gameplay parity and performance are proven.
7. **Migration review:** compare representative maps and battle states side-by-side, run live Custom Battle tests, test multiple factions and vehicle classes, then decide whether to enable Three.js by default.

## Validation in this branch

- Pixelcore self-test passed with 0 failures. It reported two environment warnings: FFmpeg is optional and missing; WebGL2 uses software rendering (correct but slower).
- All new `src/engine3d/*.js` modules pass `node --check`; `git diff --check` passes.
- In a WebGL-enabled Chromium session, the renderer loaded and drew the battlefield and retained legacy unit sprites.
- Browser interaction test: four rifle volleys produced 16 broken cover pieces; a high-explosive strike released 10 more pieces (26 of 45 total); the Rapier body count tracked broken cover. The rebuild button restored 0/45 broken pieces and 0 dynamic physics bodies.
- Day/night and internal resolution controls were exercised.
- This is a manual prototype test, not a complete in-game integration test or performance benchmark. The browser was using software WebGL, so its frame-time numbers are not representative of a user's GPU.

## Dependencies

The preview imports pinned ES modules via an import map:
- Three.js `0.188.0`
- `@dimforge/rapier2d-compat` `0.21.0`

No new generated image assets or AI image/video models are used in this branch.
