# IRON LINE — Reusable game resources and asset pipeline

## Existing runtime
- The project already bundles **Proton** at `src/vendor/proton.min.js` and loads it from `index.html`.
- Continue using the existing Proton integration for smoke, sparks, dust, debris and other combat particles. Avoid introducing a second particle engine unless profiling identifies a concrete limitation.
- Keep the current Canvas renderer and use sprite sheets / transparent PNGs for unit silhouettes and environmental props.

## Candidate asset libraries

### CC0 2D assets
- `Tiddybub/2d-assets`: https://github.com/Tiddybub/2d-assets
- The repository describes its collected asset packs as CC0 and includes modern-urban, effects, vehicles and tileset categories.
- Search its `vehicles/`, `modern-urban/`, `effects/` and `characters/` directories for side-view tanks, small soldiers, damaged buildings, rubble, smoke and UI elements.
- Import only selected files; do not vendor the entire library.

### Kenney CC0 catalogue
- `eturner58/game-assets`: https://github.com/eturner58/game-assets
- Browse: https://eturner58.github.io/game-assets/
- Its catalogue describes the Kenney collection as CC0 and includes 2D sprites, UI, icons, audio and 3D kits. Check `LICENSES.md` and the specific pack metadata before copying files.
- Prefer small UI icons and environmental props over cartoon-style soldiers that clash with IRON LINE's gritty presentation.

### Existing particle engine
- Proton: https://github.com/drawcall/Proton
- MIT licensed. Already bundled in this repository at `src/vendor/proton.min.js`.
- Use its existing integration before considering other particle libraries.

## Import rules
1. Choose individual assets that match the game's side-view camera and small sprite scale.
2. Keep original source files and their license / attribution notes in `assets/sources/` or a pack-specific README.
3. Convert / crop assets into transparent PNG sprite sheets only where needed; preserve the originals.
4. Do not hotlink external GitHub raw assets at runtime. Commit selected assets locally so GitHub Pages remains reliable.
5. Check every asset's actual source license. A repository containing multiple packs may have per-pack terms even if its catalogue has a broad summary.
6. Keep file size small and avoid importing large 3D packs into this 2D Canvas project.

## Preview workflow
- Run the project from a local HTTP server (not by opening `index.html` as a file).
- In Codespaces, forward port 8000 and open the forwarded URL.
- After changing assets, hard-refresh the browser to bypass cached files.
