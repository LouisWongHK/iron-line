# IRON LINE v0.10.8 — Regional campaign and faction design

This document records the requested content and balance direction for the regional campaign expansion. It is a design specification, not a claim that the missions below are already playable.

## Campaign structure

Three new five-stage campaigns are planned alongside the existing Ukraine campaigns. Every stage needs its own visual map preset, briefing, objective set, enemy composition, atmosphere, and after-action conditions. Do not reuse a single generic layout for all five missions.

### Taiwan — Island Shield (2030 hypothetical)

The entire campaign is fictional and does not predict a real conflict.

1. **Taoyuan International Airport — First Warning**: airfield service roads, terminal frontage, runway perimeter, cargo aprons and evacuation activity. Teach reconnaissance, reserve deployment and protection of non-combatant routes.
2. **Taipei City — Urban Resilience**: dense commercial blocks, elevated roads, metro entrances and damaged streets. Emphasise short sightlines, civilian infrastructure and controlled movement.
3. **淡水 — River and Coast**: estuary, beach frontage, riverside warehouses and coastal roads. Introduce open approaches, shoreline cover and mortar support.
4. **Hong Kong — Harbour Crossroads**: a clearly labelled fictional scenario with harbourfront, container terminals, dense residential blocks and steep terrain. It is an alternate-history setting, not a claim about an actual battle.
5. **Tiananmen Square (天安門廣場) — The Final Crisis**: a fully fictional alternate-history scenario in central Beijing. Use a restrained, sombre tone and make the mission about de-escalation, protection of civilians and preserving personnel rather than celebratory destruction.

### Israel–Palestine — Gaza War (historical setting, 2023 onward)

This campaign is grounded in the real Gaza war that began after the Hamas-led attacks on Israel in October 2023. The game must distinguish that documented historical context from invented player characters, dialogue, unit placements and composite missions. Avoid presenting invented events as eyewitness history, and avoid treating civilian suffering as spectacle.

1. **October 2023 — The Shock and Aftermath**: establish the historical context and the immediate humanitarian emergency. Use a composite defensive scenario and clearly label invented details.
2. **Urban Displacement**: damaged neighbourhoods, shelters, hospitals and disrupted civilian services. Objectives should include protecting evacuation access and maintaining a humanitarian route.
3. **The Ruined District**: a fictional composite urban mission focused on limited visibility, damaged infrastructure and difficult command decisions.
4. **Ceasefire Window**: a scenario built around a temporary pause, aid access, casualty evacuation and fragile local security.
5. **After the Offensive**: a post-battle scenario about stabilisation, unexploded-danger abstraction, restoring access and preserving the remaining force. Do not imply that the real conflict has a settled ending.

The campaign should allow the player to select either faction in custom battles, but campaign perspective and mission objectives must be labelled clearly. Do not conflate Hamas with all Palestinians or Israeli civilians with the Israeli government or military.

### Iran–USA — Shadow of Escalation (2026 what-if)

Entirely fictional alternate-history campaign. It must not be presented as a report of actual 2026 events.

1. **The Gulf Alert**: rising tension, maritime infrastructure and competing reconnaissance.
2. **The Air-Defence Crisis**: a fictional base-protection scenario with limited visibility and high command uncertainty.
3. **The Strait**: coastal terrain, shipping infrastructure and contested logistics.
4. **The Regional Spillover**: a composite desert and urban-edge map where supply and coalition coordination are central.
5. **The Last Channel**: a final scenario focused on preserving forces, securing humanitarian access and choosing de-escalation over unnecessary losses.

## Faction identity and balance targets

Values below are relative design targets, not claims about real-world force inventories.

| Faction | Core identity | Relative economy / support |
|---|---|---|
| Ukraine | Flexible infantry, FPV and heavy-UAV teams, Western equipment mix | Drone teams cheaper; strong reconnaissance value |
| Russia | Dense indirect-fire options, armour and conventional infantry | Broad heavy-fire options; less efficient specialist mobility |
| Taiwan | Territorial defence, mobile reserves, coastal and urban resilience | One faster-reloading artillery/mortar support cycle; reliable mortar access |
| China | Larger infantry formations, amphibious options and mechanised support | Cheapest basic infantry; larger force volume |
| Israel | Professional, well-equipped infantry, reconnaissance and protected mobility | Higher unit cost; strong specialist and air-support options |
| Palestine | Light infantry and locally organised defensive formations | Much cheaper infantry, but smaller squads and limited heavy support |
| Iran | Mixed conventional formations and asymmetric support abstractions | Mid-cost infantry; distinctive drone and missile-support options |
| USA | Mechanised infantry, advanced reconnaissance, armour and joint support | Higher baseline supply and broad air-support selection |

Faction differences must be implemented through actual unit costs, squad composition, support availability, cooldowns and starting supply—not merely flag colours or labels. Any drone, missile or air-support capability should remain a simplified game mechanic rather than a real-world operational guide.

## Economy and progression

- Operation mode: modestly higher starting supply and/or income than custom battle.
- Custom battle: modestly lower baseline supply so the matchup still requires force composition choices.
- Higher AI difficulty: increase AI supply and decision quality; do not rely only on inflated health.
- Units gain experience and can purchase unit-specific upgrades. Upgrades should persist in campaign saves, while custom-battle upgrades remain temporary.
- Keep faction modifiers visible in the force-selection UI so players can understand why one nation fields cheaper infantry or has stronger support.
- Rebuild Force Options as a functional force-composition editor with faction-available units, supply budget, support slots and a clear reset/default action.

## Custom battle map picker

The environment selector can be hidden or deprioritised. The selected map should define the visual environment automatically. Use smaller map thumbnails and responsive grid columns so more battle maps are visible without excessive scrolling.

## Audio asset integration

Pixabay source pages selected for the next audio asset import:

- Ambient gunfire — HeyHar (Freesound): https://pixabay.com/sound-effects/film-special-effects-ambientgunfire-24696/
- Artillery Gunfire — qubodup (Freesound): https://pixabay.com/sound-effects/film-special-effects-artillery-gunfire-14607/
- Male Groan of Pain — DRAGON-STUDIO: https://pixabay.com/sound-effects/people-male-groan-of-pain-357971/

The audio engine now has local sample hooks for artillery and wounded-soldier vocal effects. The MP3 files still need to be downloaded from Pixabay and placed in `assets/audio/` using the filenames in `assets/audio/README.md`. Until then, procedural audio remains the fallback.
