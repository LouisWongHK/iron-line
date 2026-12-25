# IRON LINE v0.15.0 — Conquest Mode

## Scope
Conquest is a separate strategic mode built around a fictional 12-sector theatre. It does not alter the existing Ukraine, Taiwan, Israel–Palestine or Iran–USA campaigns.

## Strategic layer
- Ironhold HQ is the player's starting sector; Redoubt HQ is the enemy objective.
- The player may attack only sectors connected to territory already held.
- Sectors include high ground, signals, crossing, quarry, supply depot, urban district, factory, airfield, causeway and port.
- Captured sectors generate supply each turn. Depots, factories and ports provide higher income.
- Sector victories award supply and Demo Coins for the shared Armory.
- Enemy counterattacks occur every third turn. They may retake exposed player territory or occupy neutral territory along the front.
- The campaign is won by capturing Redoubt HQ and lost if enemy forces break through and capture Ironhold HQ.

## Tactical battles
- Sector battles use the existing IRON LINE combat engine, faction rosters, AI and map presets.
- The sector panel previews garrison type, terrain and sector reward before deployment.
- A strategic reserve pool limits the number of squads that can be deployed in each sector battle.
- Each assault commits one reserve squad. A victory returns it; a defeat loses it. Severe casualties cost an additional reserve squad.
- Rebuild one reserve squad at HQ for 150 supply.

## Persistence
Strategic progress is saved separately in local storage under `ironline-conquest-v1`; it does not overwrite campaign saves or Custom Battle settings.

## Validation
- JavaScript syntax parsing for `src/game.js` and `src/conquest-mode.js`.
- Static checks for 12 sector definitions, valid edge indices, map preset references, required HTML IDs, script order and version/cache identifiers.
- A mocked-DOM integration smoke test confirmed the initial three connected targets, sector battle launch configuration, supply deduction, victory capture, turn income, reserve return and Demo Coin award.

A real browser playtest, AI balance pass and mobile-device test are still required.
