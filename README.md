# Iron Line 0.28.0

A browser-based combined-arms lane tactics game. This branch upgrades battlefield presentation, simulation timing and audio feedback on top of the existing 0.27.0 game. Military unit sprites and models are deliberately unchanged.

## Run locally

Open `index.html` in a modern browser. For a reliable local preview, serve the folder over HTTP:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## 0.28.0 battlefield update

- Deterministic biome surfaces for rural, coastal, industrial, urban, desert and airfield maps.
- Baked PBR-derived wet mud, road gravel, forest-floor and dry desert-sand ground materials from CC0 sources, with reproducible source downloads and a baking script under `assets/terrain/` and `tools/`.
- Improved roads, wheel ruts, puddles, field furrows, trees, industrial / airfield silhouettes and rural infrastructure.
- Separate static battlefield and mutable impact-detail caches.
- PixiJS 8 WebGL filter for thermal colour and explosion shockwaves when WebGL is available; existing Canvas2D fallback remains in place.
- 60Hz fixed-step simulation, bounded catch-up, short hit-stop and trauma-based screen shake.
- Context-sensitive audio ducking and subtle pitch variation.
- HUD FPS readout and optional Thermal / Debug Grid tools.

## Tests

```sh
for f in src/*.js; do node --check "$f"; done
node tests/smoke.mjs
node tests/display-regressions.mjs
node tests/tutorial-regressions.mjs
node tests/terrain-regressions.mjs
```

An interaction playtest plan is in `tests/terrain-playtest-plan.json`. It can be run with the GameDev Skill Pack's `web-game-playtest` runner.

## Known verification gap

The current isolated Sandbox Chromium instance does not expose WebGL2 or WebGL contexts. It therefore exercises the Canvas2D fallback, not the PixiJS GPU filter. A GPU-backed browser run is required to certify shader compilation, thermal/shockwave rendering, WebGL context recovery and actual GPU frame-time performance. No hardware-GPU performance target is claimed from the software-rendered sandbox.

## Asset provenance

See `assets/terrain/SOURCES.md` for PBR source URLs and licenses, and `assets/terrain/REFERENCE-NOTES.md` for the real-world visual reference notes.

To rebuild the baked tiles, install `tools/requirements-terrain.txt` and run `python3 tools/bake-terrain-materials.py`.