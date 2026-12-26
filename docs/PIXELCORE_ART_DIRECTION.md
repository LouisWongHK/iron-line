# IRON LINE — Pixelcore Art Direction

The Pixelcore skill repository is https://github.com/xikhar/pixelcore (MIT). Its self-test passed in the Vercel development sandbox (Node 24, Chrome/WebGL2). It is intended for authored pixel-art scenes using a lit WebGL2 engine, not automatic sprite-sheet generation.

## Asset roadmap
- Infantry: rifle, assault, machine-gun, anti-tank, engineer, sniper/recon, medic, MANPADS and drone teams.
- Vehicles: APC, IFV, MBT, tank destroyer, SP artillery, MLRS, logistics truck and scout car.
- Aircraft: attack/transport helicopters, fixed-wing support and drones.
- Terrain: Eastern European mud/forest/ruins, urban rubble, coastal/island concrete and arid ground.
- States: standing, crouched, prone, moving, firing, wounded and destroyed.

Faction identity should come from silhouette, uniform blocks, weapon profiles and vehicle paint—not tiny insignia. Every asset must be checked at actual gameplay zoom before replacing the existing renderer. Keep the current renderer as fallback until all poses, factions and damage states are covered.

## Workflow
Use Pixelcore's `.agents/skills/pixelcore/SKILL.md`, `scripts/new-project.mjs`, `scripts/round.mjs`, `scripts/shot.mjs` and `scripts/selftest.mjs`. Render isolated units and terrain materials at a fixed pixel scale and palette, inspect the final/depth/light passes, then integrate and test in a real match. The current v0.22.0 UI branch prepares the art pipeline; it does not claim that bespoke faction sprite replacement is complete.
