# IRON LINE — Modding & Runtime Data

## Runtime layout
- `index.html`: application shell and ordered script loading.
- `src/i18n.js`: English / Hong Kong Traditional Chinese localisation.
- `src/data-loader.js`: asynchronous JSON loading with safe fallbacks, including the v0.9 campaign catalogue (`window.IRON_LINE_DATA.campaigns`).
- `src/unit-development.js`: unit progression catalogue, separate from battle simulation.
- `src/render-primitives.js`: dependency-free canvas and weapon drawing helpers shared by the renderer (`mk`, `rnd`, `poly`, `limb`, `disc`, `gun`, `spriteCache`, `proneSprite`, `soldierSprite`, `vehicleSprite`, `crater`, `trench`, `stain`). Loaded before `src/camp-renderer.js` and `src/game.js`.
- `src/camp-renderer.js`: campaign background scene renderer (`paintCampScene`). Receives game state, viewport values and drawing helpers explicitly; returns the background canvas/context and grain tile. Each renderer keeps a one-scene cache keyed by viewport geometry and relevant map state (covers, scars and blood), rebuilding only when those inputs change.
- `src/battlefield-renderer.js`: non-campaign battlefield background renderer (`paintBattlefieldScene`), including terrain, sky, ridge, vegetation, craters, trenches and grain tile. Receives dependencies explicitly and returns render surfaces.
- `src/game.js`: battle simulation, live battlefield rendering, campaign state and interface.
- `assets/css/game.css`: interface and responsive layout.
- `data/upgrades.json`: balance data exposed as `window.IRON_LINE_DATA.upgrades`.
- `data/unit.schema.json`: unit schema exposed at runtime.
- `data/mods/manifest.json`: optional mod manifest; entries are disabled unless explicitly enabled.

## Runtime data
The loader fetches JSON asynchronously. Missing or invalid files do not block the game; failures are recorded in `window.IRON_LINE_DATA.errors`. Listen for `ironline:dataready` to consume loaded data.

## Unit development
Edit `src/unit-development.js` to add or tune progression. Preserve the tuple format:
`[id, name, description, requiredLevel, requisitionCost]`.

## Terrain
Cover definitions are in the `COVER` table in `src/game.js`. Add a drawing branch in `prop()` and place cover in `buildMap()` or `campMap()`.

## Mod manifest
The manifest is inert by default. The loader records enabled entries but does not execute remote code. Never load executable JavaScript from untrusted third-party URLs.

## Compatibility
- Develop on a branch, never directly on `main`.
- Keep English canonical and add Hong Kong Traditional Chinese alongside it.
- Preserve localStorage save keys and existing unit IDs.
- Run syntax checks and test mobile touch controls, battle flow, orders, casualties and campaign persistence.


### Dynamic effects renderer

- `src/dynamic-effects-renderer.js` draws drones, projectiles, falling bombs, smoke puffs, dirt particles and muzzle/explosion flashes.
- The game passes the canvas context and drawing helpers explicitly; the module does not update simulation state.
- Simulation and particle lifetime updates remain in `src/game.js` so gameplay timing and balance are unchanged.


### Dynamic effects viewport culling

- The dynamic effects renderer skips off-screen drones, projectile trails, falling bombs, smoke puffs, dirt particles and flashes before issuing Canvas draw calls.
- Projectile segments use viewport intersection checks so a trail crossing the screen is retained even when both endpoints lie outside the viewport.
- Culling is visual-only: simulation state, timers, particle cleanup and combat resolution are unchanged.

### Battlefield render queue reuse (v0.8.8)

- The live battlefield renderer reuses one depth-sorting queue instead of allocating a fresh array on every paint.
- The depth comparator is defined once and reused for each sort.
- Render order remains ascending world Y; draw callbacks and simulation state are unchanged.
- This reduces recurring short-lived allocations only. It is not a measured FPS claim, and should be checked on desktop and mobile browsers.
