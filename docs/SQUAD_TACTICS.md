# IRON LINE — Squad Tactics v1.1

## National squad baselines

These are gameplay roster baselines, not a claim that every unit in a national army has one fixed establishment.

| Faction | Game roster | Fire-team layout | Notes |
|---|---:|---|---|
| Ukraine | 10 | Alpha 5 / Bravo 5 | Reinforced section selected for IRON LINE. Not a universal Ukrainian establishment. |
| Russia | 7 | Alpha 4 / Bravo 3 | Models a dismounted infantry element; actual squad totals vary with vehicle crews and unit type. |
| Taiwan (ROC) | 9 | Alpha 4 / squad HQ 1 / Bravo 4 | Based on a documented nine-person diagram; actual units and periods vary. |
| China (PLA) | 9 | Alpha 5 / Bravo 4 | Configurable gameplay baseline; not a universal PLA establishment. |

The machine-readable version and source notes are in `data/squad-doctrine.json`.

## Fire-team AI

- Rifle squads are divided into Alpha and Bravo.
- Selecting **AUTO BOUND** moves one team while the other remains in place and maintains fire; teams alternate after reaching their next movement point.
- **HOLD POSITION** stops the squad and lets exposed members seek nearby cover when pinned or under nearby contact.
- **TACTICAL WITHDRAW** moves Alpha and Bravo rearward in sequence instead of moving the entire squad as one block.
- The squad's world anchor follows the average position of its living members so campaign objectives and battlefield intel continue to track the squad.

## Casualty rescue

The existing casualty system already assigns nearby rescuers, drags wounded personnel to a safer location, treats them and then returns or evacuates them. This update adds:
- rescue-state tracking in the squad panel;
- the rescuer's movement target so it does not snap back into formation;
- a temporary smoke screen when nearby enemy contact is detected;
- the rest of the squad remains in position and continues to provide cover.

## Soldier traits

Each soldier has persistent reaction, discipline, morale and experience values. They influence reaction/cooldown, accuracy and suppression recovery. Campaign traits are stored on the soldier's personnel record; custom-battle traits are generated for that battle.

## Validation status

Static JavaScript syntax and data checks are required before review. Actual browser playtesting is still required for:
- team alternation and cover selection on each map;
- 10-person squad spacing and mobile HUD readability;
- casualty rescue under fire and smoke placement;
- tactical withdrawal with casualties and missing teams;
- campaign persistence of traits and AAR personnel counts;
- frame-rate impact with multiple 9–10-person squads.

## References and limits

- RUSI's 2025 analysis describes an optimised Ukrainian section of seven soldiers, showing why the 10-person IRON LINE roster should be understood as a reinforced gameplay section rather than a universal current establishment.
- U.S. Army University Press describes Russian motor-rifle squad size as variable, commonly seven to nine personnel depending on configuration.
- A Taiwan Ministry of National Defense document illustrates a nine-person infantry squad arrangement of two four-person teams and a squad leader.

All squad sizes are configurable in `src/squad-ai.js` and documented in `data/squad-doctrine.json`.
