# IRON LINE v0.23.0 — Cute Tactical Pixel Art Standard

## Visual target
Cute Tactical Pixel Art (Chibi Military Sprite Art): classic 16/32-bit tactical game pixel clusters, chibi proportions, anime-inspired expressive faces, dark charcoal/brown outlines, compact silhouettes, muted military palettes and recognisable service equipment. The look is cute but not mascot-like; weapon and uniform silhouettes must remain readable at normal battlefield zoom.

## Character construction
- 64×64 transparent frame; 8 columns × 8 animation rows per infantry sheet.
- Head occupies approximately 35–45% of character height. Compact torso, short sturdy limbs, visible boots, simplified hands.
- Faces use large but restrained eyes, tiny nose/mouth and subtle expression changes. Vary skin tones and facial features respectfully.
- Use clustered pixels, 2–3 shades per material, hard edges and no anti-aliased vector contours.
- Camouflage is suggested with a few large readable pixel clusters, never noisy single-pixel texture.

## Faction art direction
| Faction ID | Uniform / equipment direction | Recognition details |
|---|---|---|
| us | OCP/Multicam-inspired tan and olive kit | modern helmet, M4-family profile, tan carrier |
| cn | Type 07-inspired green/grey camouflage | PLA helmet and QBZ-family profile |
| ru | Flora/digital-flora olive and brown | Russian helmet/armour and AK-family profile |
| ua | MM-14-inspired pixel camouflage | Ukrainian helmet/kit, restrained blue-yellow patch |
| tw | woodland green | ROC-style helmet/kit and T91 profile |
| il | olive uniform and modern carrier | IDF-style equipment, Tavor/M4 profile |
| ir | olive, sand and woodland | Iranian kit variants, G3/AK profile |
| ps | mixed civilian/field clothing and locally varied kit | keffiyeh or scarf details where appropriate; irregular equipment mix |

These are art-direction cues, not claims that every real unit uses one universal uniform or loadout. Individual unit variants should be checked against reliable references before final asset approval.

## Infantry role differentiation
Rifle, assault, recon, special operations, machine-gunner, engineer, anti-tank, sniper, drone, medic, volunteer and vehicle crew must have different equipment silhouettes. Do not rely on tiny insignia alone. The weapon profile, carried equipment and stance should communicate the role.

## Animation sheet contract
Each infantry PNG is 512×512 (8×8 frames of 64×64), transparent background, fixed pivot and consistent foot baseline. Rows in order:
1. Idle — 6 frames (remaining cells repeat/hold).
2. Walk — 8 frames.
3. Run — 8 frames.
4. Crouch — 6 frames.
5. Fire — 6 frames, recoil and muzzle flash.
6. Reload — 8 frames.
7. Hit — 6 frames.
8. Down — 6 frames.

Vehicle sheets use 6×5 frames of 128×96 (768×480): idle, movement, firing, damaged and wreck. Separate turret layers are preferred where turret rotation matters. Aircraft sheets use 6×5 frames of 180×100 (1080×500): idle/hover, movement, attack, damaged and wreck. Rotor/propeller motion should be animated independently where practical.

## Asset pipeline and integration
- Store sheets under `assets/sprites/v023/`; keep transparent PNG source assets.
- Use a consistent palette, frame dimensions, pivot, lighting direction and outline weight across all factions.
- Generate one master infantry sheet first; approve its proportions and frame timing before deriving faction variants.
- Build faction and role variants from the approved master, then vehicle families, aircraft, terrain props and VFX.
- Keep sprite loading asynchronous. A missing or failed image must fall back to the existing renderer, never blank the battlefield.
- Test every new sheet at actual gameplay zoom, with both facing directions, hit/flash overlays and multiple units on screen.
- Do not mark an asset family complete until its PNG files are committed and verified in an in-game match.

## Current delivery boundary
This update installs the asset loader, sheet contract and renderer hooks. No generated faction PNGs are included yet because image generation is unavailable in this session. Existing procedural art remains as a compatibility fallback until the real sheets are generated and checked in.
