# IRON LINE — Development Architecture

This release begins the transition from the original single-file prototype to a maintainable web project.

## Current layout
- `index.html`: application shell and screen markup.
- `assets/css/game.css`: presentation styles.
- `src/game.js`: game runtime. It is now a separate source file, but still contains several systems; the next engineering stage is to split it into core, units, combat, campaign, rendering and UI modules.
- `data/upgrades.json`: reference definitions for upgrade content.
- `data/unit.schema.json`: initial schema for future unit definitions.
- `archive/index-before-amendments.html`: previous playable single-file build.

## Modding direction
The intended modding interface is data-first. New units, weapons, upgrades and missions should eventually be authored as validated JSON under `data/`, with the runtime loading those definitions. The current JSON files establish the initial content contract; they are not yet dynamically loaded by the game.

## Local development
Serve the repository root over HTTP (for example with VS Code Live Server). Do not open `index.html` as a file URL.

## Languages

The interface language layer lives in `src/i18n.js`. English is the canonical source language; Traditional Chinese (Hong Kong wording) is applied as a presentation layer. The floating `繁` / `EN` control switches languages and stores the choice in `localStorage` (`ironLineLang`). Add UI translations to the `D` dictionary. Keep game data identifiers, save keys, unit IDs, and simulation logic language-neutral. Canvas-rendered labels and text embedded in sprite art need a separate canvas localization pass; the current layer targets DOM-based interface text.
