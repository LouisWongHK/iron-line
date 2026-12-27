# IRON LINE — Pixelcore Tactical Sprite Standard (v0.24.0)

## Direction

**Cute Tactical Pixel Art / Chibi Military Sprite Art**: compact side-view military figures with an oversized, expressive head, clear helmet silhouette, readable weapon profile, short sturdy limbs, muted camouflage and strong charcoal outlines. The result should feel charming without turning into toy soldiers or losing military identification.

## Pixelcore workflow translated to the existing game

The project uses the Pixelcore skill as the art-construction reference: a body plan first, parts layered by depth, separate material value ramps, lighting kept distinct from base material, whole-pixel motion and frame checks at native size. The game remains on its current Canvas 2D renderer; the sprite runtime procedurally composes frames from integer pixel clusters instead of introducing a second WebGL game renderer or shipping AI-generated images.

## Infantry template

- Native frame: 64 × 64 px, transparent.
- Silhouette: head 35–42% of character height; torso compact; boots and carried weapon readable.
- Construction order: ground contact shadow → backpack → legs/boots → torso/vest → rear arm → weapon → near arm/hand → head/face → helmet and faction fittings → small insignia.
- Pixel technique: integer-aligned rectangles and stepped lines; no antialiasing; 3–4 value steps per material; highlights only on exposed edges.
- Facial detail: one clear eye, small mouth and a restrained face plane; expressions remain subtle.
- Role silhouettes: rifle/carbine; long optic rifle; bulky machine gun and ammunition; anti-tank tube; engineer tools; medic pouch; standard drone controller; Baba Yaga heavy-UAV controller with enlarged battery / radio pack; tanker headset.

## Faction palettes

| Faction | Primary visual language |
|---|---|
| US | OCP / tan-olive, tan plate carrier, modern high-cut helmet |
| China | muted digital green-grey, compact green equipment |
| Russia | olive and earth tones, darker vest and helmet cover |
| Ukraine | woodland/digital green, restrained blue-yellow details |
| Taiwan | woodland greens and brown, steel-green helmet |
| Israel | lighter olive and sage, compact modern tactical kit |
| Iran | sand, brown and olive, mixed field equipment |
| Palestinian Forces | olive and earth tones, scarf / irregular clothing cues |

The palette is a game-art shorthand, not a claim that every real unit uses one standard uniform. Unit variants can be expanded later from researched loadouts.

## Animation contract

Infantry states: idle, walk, run, crouch, fire, reload, hit and down. The runtime creates eight whole-pixel frame phases per state on demand. Walk/run shift the legs and body bob; fire adds recoil and muzzle flash; reload lifts the weapon and moves the support hand; crouch lowers the body. Downed personnel use a separate prone frame.

Vehicle states: idle, move, fire, damaged and wreck. Track or wheel movement is stepped, the turret and main armament are distinct layers, and damage adds smoke/impact marks. Helicopter states include rotor motion, movement, damage and wreck.

## Palette and silhouette QA

1. Inspect every sprite at native 64 px, then at 4× nearest-neighbour zoom.
2. Check that faction can be recognised from palette and helmet/kit cues without relying on tiny insignia.
3. Check that roles can be distinguished from weapon and equipment silhouette.
4. Check walk/run cycles for foot sliding and one-pixel jitter.
5. Check left/right facing via a horizontal flip, with no smoothing.
6. In a live match, verify that sprite feet meet the game lane baseline and that vehicles keep their established battlefield footprint.

## Current scope

v0.24 implements code-generated infantry, prone infantry, tracked/wheeled ground vehicles and helicopter frames. Existing battlefield props, terrain and large environmental effects continue to use their current renderer; they are not claimed as a completed Pixelcore conversion in this release.
