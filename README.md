# Iron Line 0.25.0

An independent update of Iron Line 0.24.0. The original project and earlier version remain unchanged.

## Start the game

Open `index.html` in your browser. The campaign catalogue is bundled for local use.

If your browser restricts local files, open a terminal in this folder and run

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000 and press Ctrl+C in the terminal when finished.

## Changes in 0.25.0

- Fixed the tutorial highlight covering the entire battle interface after Start.
- Kept local-file audio from requesting blocked media samples. Generated audio remains available.
- Added guidance when starting the tutorial before deploying a squad. Resetting deployment also resets the tutorial step.
- Adjusted tutorial panel placement and control highlighting.
- Prevented tutorial stalls when cover is already nearby or reconnaissance was used early.

## Changes in 0.24.0

- Fixed campaign catalogue loading when the game is opened directly from disk or a data request fails.
- Reflowed the custom battle launch panel and improved responsive spacing.
- Removed the yellow battlefield arrow that covered squad labels. Go, Hold and Retreat are now available in the squad panel.
- Removed unit upgrade purchases, infantry protection kits and per-unit caps.
- Removed the ten-card loadout limit. Supply costs and normal in-battle cooldowns still apply.
- Existing force-wide field upgrades remain available. Old unit upgrade records are ignored.

## Verification

Run the automated checks from this folder

```sh
node tests/smoke.mjs
node tests/display-regressions.mjs
node tests/tutorial-regressions.mjs
```

The catalogue bundle is generated from the JSON files in `data`. After editing those files, regenerate it with

```sh
node tools/bundle-catalogue.mjs
```

The tutorial was played through all nine steps in the browser preview over a local web server. Local-file audio and catalogue loading are covered by automated tests. Direct opening in a browser was unavailable for visual verification.

## Saves and limitations

Saves use browser local storage. Different browsers, addresses and ports may have separate saves. Keep the previous version if you need to access its saves. Some interface text remains in English. The automated checks cover mission startup and outcomes, but every mission has not been played through manually.
