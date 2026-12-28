## 0.30.0 — Fortification Scale, Trench Geometry & Destruction

- Rebuilt trench artwork as front-parallel traversed earthworks with a recessed channel, spoil banks, timber revetments and irregular edges; campaign and skirmish maps share the same lane-centred geometry.
- Reworked sandbag lines, masonry walls, pillboxes, in-lane buildings, ruins, timber barricades, concrete obstacles and barbed wire around a consistent world-scale reference.
- Corrected trench squad positions so infantry spread along the front instead of stacking vertically through the trench.
- Made PixiJS prop textures use per-object bounds and DPR-aware invalidation so larger bunkers, buildings and ruins are no longer clipped by the old fixed 12S × 14S cache.
- Added staged structural damage and durability to bunkers and buildings. Explosions can destroy them and leave persistent rubble; barbed wire now has durability and a wider infantry movement penalty that disappears when cleared.
- Removed duplicate miniature active-cover stamps from the terrain cache; intact cover is drawn in the foreground and persistent debris remains in the ground layer.
- Existing infantry sprites remain unchanged.

## 0.29.0 — Destructible Concrete Barriers

- Concrete anti-vehicle blocks now have a dedicated, higher durability pool and resist small grenade blasts while accumulating damage from heavier explosive impacts.
- Added visible intact / cracked / heavily damaged states, with PixiJS cache keys tied to the damage stage so the rendered barrier updates when its integrity changes.
- Destroyed concrete barriers leave persistent concrete rubble, clear any squad cover assignment tied to the removed object, and trigger the existing collapse / debris feedback.
- Increased the protection provided by concrete-barrier cover and renamed the UI label from “Concrete blocks” to “Concrete barriers”.
- Added automated regressions for cumulative damage, resistance, damage stages, rubble persistence and squad cover cleanup.

## 0.28.0 — Battlefield Realism & Rendering Pass

- Added deterministic six-biome surface profiles with CC0 PBR-derived mud, gravel, forest-floor and desert-sand materials, baked to compact 512px tiles; original source maps and the repeatable bake script are included.
- Added terrain-specific farm tracks / service roads, wheel ruts, sparse wet patches, field furrows, building silhouettes, tree varieties, utility poles and fence lines. Desert maps use a separate dry-sand tile and low shrub silhouettes.
- Split battlefield rendering into a static cached terrain canvas and a separate change-driven cover / scar / blood detail canvas, so impacts no longer regenerate distant scenery.
- Reused the surface material pipeline in Campaign maps; reduced noisy procedural grain and over-dense crater marks.
- Added a shared PixiJS 8 GLSL post-filter for thermal palette and screen-space blast shockwaves. It is attached only while an effect is active; unsupported devices use the existing Canvas2D route.
- Added a fixed 60Hz simulation accumulator with a five-step catch-up cap, short impact hit-stop and trauma-scaled camera shake.
- Added explosion / artillery audio ducking and subtle per-shot pitch variation while retaining the existing Music, SFX and Ambience buses.
- Added FPS, Thermal and Debug Grid tools; simplified touch entry to prevent duplicate mobile screen transitions.
- Military unit artwork and sprite models remain unchanged.

### Verification notes
- Syntax and repository regression tests are described in the PR.
- Chromium desktop and mobile interaction checks cover menu entry, deployment, battle start, thermal / grid toggles, pause / resume and zoom.
- The Sandbox Chromium build exposes no WebGL2/WebGL context, so Pixi GPU filtering and GLSL compilation cannot be certified here. Canvas2D fallback is exercised instead; a GPU-backed preview is required for final shader sign-off.

## 0.27.0

- Resolved committed stash conflict markers in index.html, game-render.js and CHANGELOG.md.
- PixiJS 8.6.6 now draws ground, scenery, units and vehicles. Effects and HUD remain on canvas.
- Finer unit pixels with outlines and lighting.
- Not yet checked in a real browser.

## v0.25.0 — Tutorial Display and Local Audio Fixes

- Fixed the battlefield canvas covering the HUD when the tutorial selected a squad.
- Skipped sampled audio requests on local-file launches and retained generated audio.
- Added an early-start message and reset tutorial progress when deployment is reset.
- Improved tutorial panel placement and added regression checks.
- Kept the cover and reconnaissance lessons available when their resources were used earlier.

## v0.24.0 — Display and Loadout Fixes

- Bundled the campaign catalogue for local-file use and added a fallback for failed data requests.
- Fixed the custom battle launch layout and removed the overlapping battlefield arrow.
- Added visible Go, Hold and Retreat controls to the squad panel.
- Removed unit upgrade purchases, infantry protection kits, per-unit caps and the ten-card loadout limit.
- Added regression checks for local catalogue loading and expanded loadouts.

## v0.23.0 — Campaign Atlas and Interface Review

- Removed formation specialization, national doctrine and infantry weapon-package selection from the runtime.
- Added the campaign atlas, independent campaign progress and a keyboard-accessible command list.
- Unified generic mission objectives with briefing and results, and fixed catalogue loading, radio data and save feedback.
- Refined terrain rendering, reduced animated grain and updated the automated smoke tests.

## v0.23.0 — Cute Tactical Pixel Art Asset Pipeline
- Added an asynchronous PNG sprite-sheet loader for faction/role infantry, vehicles and aircraft, with nearest-neighbour rendering and legacy-renderer fallback.
- Added the 8-faction chibi military art standard, animation row contracts, role silhouette guidance and vehicle/aircraft sheet specifications.
- Added renderer hooks so completed art sheets take priority automatically without removing the existing procedural fallback.
- Generated faction artwork is not included in this milestone; the image-generation quota was unavailable during this update. The art pipeline is ready for the approved master sprite and subsequent faction variants.

## v0.19.4 — National Arsenal Authenticity & Overall Review
- Replaced generic weapon placeholders in the live faction rosters with identifiable service weapons and systems: AK-74M, AK-12, T91, QBZ-191, Tavor X95, AKM, G3A3, M4A1, Mk 18 CQBR, UAR-15, RPK-74, PKM/PKP, Negev, M249, M240B, QJB-201, QJY-201, QBU-191/QBU-202, SVD, SR-25, M110, Stugna-P, Kornet, Javelin, SPIKE, Kestrel, MATADOR, GP-25, M203/M320 and nation-appropriate grenade launchers.
- Added weapon-specific combat profiles for the newly named weapons while retaining established balance families and squad-role behaviour.
- Replaced generic armour labels with named national platforms, including faction-specific scout-vehicle designations; deployment cards now display the actual vehicle model rather than only a generic class.
- Corrected platform/class naming for the PLA ZTZ-99A and Iranian BMP-2 / T-72S entries. Vehicle rendering continues to use the existing supported sprite identifiers.
- Overall review aligned stale build metadata and asset cache-busting identifiers. It also removed a duplicate movement wrapper that applied infantry cost scaling twice; infantry speed now uses the cost factor once in the core movement integrator.
- Faction rosters remain representative game abstractions, not claims of universal issue or exact real-world unit establishments.

## v0.19.3 — Vehicle & Cost-Based Infantry Mobility
- Increased the movement speed of every vehicle class so vehicles consistently outpace infantry, including tracked artillery and damaged vehicles.
- Differentiated vehicle mobility: scouts and IFVs/APCs are fastest, tanks retain strong cross-country speed, and heavy support vehicles remain the slowest vehicles without falling below infantry pace.
- Infantry movement now scales with actual faction-adjusted deployment supply cost: cheaper formations move more slowly, while premium and specialist formations move faster.
- Applied the same cost-based movement modifier to squad advance/retreat and individual soldier formation movement; suppression, limp penalties, wire and weather effects remain active.

## v0.19.2 — Mechanised Squad Replenishment
- APCs can replenish up to four lost infantry squad members; IFVs can replenish up to three.
- Replenishment takes seven seconds per replacement and costs 24 supply per soldier.
- Replacements are drawn from the squad's faction-specific roster and retain its unit role and weapon family.
- Replenishment requires a living squad, a nearby same-lane APC/IFV with more than 25% vehicle health, and a safe local area.
- Enemy presence pauses the process; insufficient supply prevents completion. Vehicle seat capacity is shared among nearby squads.
- The selected squad panel reports replenishment progress and pause conditions.

## v0.19.1 — Engineer Vehicle Repair
- Completed the existing engineer repair order with an actual in-battle vehicle repair process.
- Engineers must reach the damaged friendly vehicle, remain in the same lane and work outside immediate enemy pressure.
- Repairs restore 3.2 vehicle HP per second (modified by national engineer-work doctrine) and consume 0.38 supply per HP restored.
- Repairs pause when supplies run out or enemy units threaten the repair site; destroyed vehicles cannot be recovered.
- The selected engineer panel now reports repair progress and supply shortages.

## v0.19.0 — Scout Vehicle Role
- Added a faction-adapted reconnaissance vehicle using each faction's existing APC visual and weapon profile.
- Scout vehicles move faster, have lighter protection and extend friendly spotting range to 108 world units.
- Scout vehicles count as reconnaissance spotters for incoming-artillery warnings and improved fire-support accuracy.
- Added scout vehicles to the armory with a 480 Demo Coin unlock cost.

## v0.16.2 — Conquest Reliability & AI Team Economy
- Guardian AI now spends from a separate reserve that replenishes independently; it cannot drain the player's supply pool.
- Squad health bars use each member's actual maximum HP, and Guardian squads use a distinct blue health bar.
- Added an explicit Conquest end-turn action and a minimum HQ logistics resupply each turn to prevent supply deadlocks.
- Fixed the Conquest Again flow so the results screen and main menu do not remain visible with the campaign map.
- Conquest exits now require confirmation and explain that committed supply and the assault squad are lost.
- Removed the duplicate generic battle coin award from Conquest victories; sector coin rewards remain.
- Corrected the Conquest battle HUD label and expanded the strategic map to the full desktop width.
- Reduced Armory title, flag-row and navigation height on mobile landscape displays.

## v0.16.0 — Tactical Warfare & Intelligent AI

## v0.16.1 — 2v2 AI & fieldwork fixes
- AI commander squads are now explicitly owned by Guardian, Aggressor or Flanker and cannot be selected or ordered by the player.
- Separated the new commander logic from the legacy enemy bot so AI orders are not continuously overwritten.
- Improved support positioning, lane selection, specialist selection, cover use and contact responses.
- Trenches are permanent defensive terrain and ignore ordinary fieldwork blast damage; other constructed cover remains destructible.

- Restores the merged v0.15.0 Conquest interface and module while retaining the later Armory additions from main.
- Replaces Local Versus with 2 vs 2: one player and an AI teammate against two independent AI commanders.
- Adds commander personalities, lane assessment, threat-responsive reinforcement and autonomous squad orders; AI teammate squads cannot be directly selected or commanded by the player.
- Adds destructible walls, ruins, sandbags, logs and anti-vehicle obstacles. Trenches withstand ordinary blast damage and may show surface wear without being removed. Persistent rubble/crater damage, artillery impact feedback and vehicle damage smoke.
- Adds finite specialist ammunition and mission-cycle wounded recovery.
- Adds mission-specific campaign terrain profiles and tactical suppression reactions.

## v0.13.0 — Individual infantry combat doctrine and national equipment
- Rebuilt standard, assault and special-forces infantry loadouts across all eight factions, with nation-specific rifles and different LMG, grenade-launcher, RPG / anti-armour and medic roles.
- Added distinct individual weapon profiles for UAR-15, HK416, M27 and national service rifles. Every soldier's damage continues to derive from that soldier's own weapon profile rather than a squad-wide attack statistic.
- Differentiated infantry tiers through individual health, protection, movement speed and nerve: standard infantry are more fragile; assault infantry have modest protection; recon are faster but lightly protected; special forces have the strongest protection, discipline and health.
- Added combat medics to premium national formations. Casualty rescue prefers an available medic in the same lane and medical treatment is faster; the one-rescuer and same-lane rescue rules remain intact.
- Added distinct class visuals for assault, recon and special forces, plus a medic armband. Squad Status now shows each member's weapon, weapon damage and protection percentage.
- Added `docs/V0.13.0_INDIVIDUAL_INFANTRY_DOCTRINE.md`.

Validation: JavaScript syntax parsing passed for game, rendering, squad tactics, squad AI and the new doctrine module. All 25 distinct weapon keys used by the new loadouts resolve to existing or newly-added weapon profiles; all eight faction loadout definitions were checked. Browser playtesting, mid-battle stability, AI behaviour and balance remain outstanding.

## v0.15.0 — Deck-builder Armory

- New Armory: nation tabs, unit category tabs, 10-slot deck bar, unit cards, large preview, stat panel, pin-to-compare and campaign upgrades.

## v0.12.1 — National Infantry, Reconnaissance & Special Forces
- Added three new infantry tiers for all eight nations: assault infantry, reconnaissance infantry and special forces, alongside the existing standard infantry.
- Added 24 nation-specific formations with distinct national names, squad sizes and weapon combinations.
- Added role-specific deployment costs and cooldowns. Recon formations have extended spotting range and reduced detection; special forces have strong spotting and concealment at a premium cost.
- Expanded default custom-battle loadouts to include the new infantry tiers. Existing saves automatically receive access to the new unit categories.
- Added a dedicated AT4 weapon profile for the American/Ukrainian light anti-armour loadouts.
- New formations integrate with the existing campaign, deployment, supply, fog-of-war and squad AI systems.

Validation: JavaScript syntax checked. Existing weapon profiles and the new AT4 profile should be checked against runtime weapon registry; browser deployment, AI selection, visual labels and combat balance require playtesting.
## v0.12.0 — Fog of war, reconnaissance and rear-area national facilities
- Replaced engineer-built national facilities with a player/AI rear-area construction action. Select the national facility card, click a valid position in your own rear area, and pay the displayed supply cost. Facility limits and escalating costs remain faction-specific.
- AI opponents now build their national facility from their rear reserve without requiring an engineer squad.
- Added fog of war to campaign and AI skirmish/defence battles. Enemy units and unit markers remain hidden until detected by friendly units or an Israeli sensor post. Terrain remains visible under a subdued fog overlay; friendly units create vision areas.
- Added faction reconnaissance multipliers and specialist spotting ranges. Drone teams, sniper/recon teams and selected national doctrines have wider spotting capability; covered and specialist recon units are harder to detect.
- Local two-player mode keeps shared-screen visibility to avoid exposing one player's hidden contacts to the other on the same display.
- Removed player-selectable RPG ammunition. Standard RPG teams use fixed anti-armour ammunition. Russian and Chinese specialist RPG teams use fixed thermobaric anti-infantry ammunition with substantially reduced armour damage.
- Integrated the changes into the existing eight faction rosters, national doctrine data, squad doctrine metadata and deployment cards.

Validation: JavaScript syntax and doctrine JSON parsing checked. Browser interaction, FOW balance, AI construction behaviour and visual presentation still require in-game testing.

## v0.11.8 — Asymmetric national doctrines and specialist force packages
- Reworked national combat doctrine so accuracy, fire cadence, reload speed, effective range and suppression recovery differ by faction. These are explicit gameplay balance values, not claims of universal national capability or individual soldier superiority.
- Added faction-specific procurement and deployment supply multipliers so specialist strength has an economic trade-off. Ukraine receives cheaper drone teams and rifle infantry; Russia has lower-cost rifle infantry but more expensive assault engineers; Taiwan pays more for precision reconnaissance; China pays more for its stronger anti-armour teams; United States armour is comparatively economical while its dual-M240 team is expensive.
- Rebuilt Russia's combat engineer roster as a six-person armoured assault section with increased health and damage resistance.
- Rebuilt the United States heavy machine-gun section as six personnel with two M240 machine guns.
- Rebuilt China's anti-tank rocket and ATGM teams as five-person teams with two PF-89 and two HJ-12 launchers respectively.
- Rebuilt Taiwan's elite reconnaissance unit as a four-person team with two long-range precision rifles and two spotters.
- Rebuilt Ukraine and Iran's drone teams as five-person sections with two drone operators / systems.
- Kept Stugna-P, Kornet, Javelin, HJ-12, SPIKE and Dehlavieh in dedicated anti-armour specialist roles rather than assigning those guided missiles to basic rifle squads.
- Increased cumulative individual veterancy gains per star: accuracy +6.5%, fire cadence +5%, damage +5.5%, and suppression recovery +6%.
- Added Ukraine's prepared-cover and counterattack bonuses, Russia's close-range assault bonuses, China's improved launcher range and effect, Taiwan's faster engineering and stronger dug-in protection, and the United States' more durable armoured vehicles.
- Raised national field-facility limits to a faction-defined one to three structures per side. Later facilities cost progressively more; opposing AI construction is spaced out over time.
- Updated national doctrine and squad doctrine data for Armory display and modding metadata. Updated all asset/build cache identifiers to v0.11.8.

Validation: JavaScript syntax and both doctrine JSON files are checked; specialist roster and weapon-role references are statically checked. Live browser playtesting, AI balance testing and deployment are still outstanding.

## v0.11.7 — National doctrines, field infrastructure and veterancy
- Added distinct national squad compositions and modest accuracy, fire-rate and suppression-recovery modifiers for all eight playable factions.
- Added faction-specific weapon profiles and roster entries, including Stugna-P, Kornet, Javelin, HJ-12, SPIKE, Dehlavieh, AK-12, T91, QBZ-191, Tavor, M4A1, M240, PKP, T75, QJY-201, Negev and M249 variants.
- Made sniper / reconnaissance, ATGM and drone teams free specialist unlocks for every faction; players can add them to each nation's loadout without spending Demo Coins.
- Added three-rank individual soldier veterancy. Damage and kills earn experience; one, two and three stars appear above veteran soldiers and provide cumulative accuracy, fire-rate, damage and suppression-recovery bonuses.
- Campaign veterans retain their earned rank when redeployed.
- Added engineer-built national field structures: Ukraine drone workshop, Russia missile command post, Taiwan coastal bunker, China forward command post, Israel sensor post, Palestinian tunnel network, Iran rocket support cell and US forward supply depot.
- Added structure effects: periodic abstract strikes, automatic light-infantry reinforcements, additional supply income, local reconnaissance and reinforced cover. The opposing AI can also establish its national facility in non-PvP matches.
- Added faction-specific second-slot support patterns rather than using one generic strike for every nation.
- Added distinct concrete building and reinforced bunker cover to urban map layouts; open maps retain more dispersed field fortifications.
- Added `data/national-doctrine.json` and expanded squad doctrine metadata for all eight factions; the data loader validates and exposes the catalogue for modding tools.
- Fixed the v0.11.6 fire-support card syntax issue before this release.

Validation: JavaScript syntax checks passed for game, rendering, data-loader and squad-AI scripts; national doctrine JSON and squad doctrine JSON parse successfully. Static checks confirm specialist unlocks are free, veterancy is credited from damage / kills, structures and faction support patterns are wired. Live browser balance and visual playtesting remain outstanding.

## v0.11.6 — National economy and selection feedback
- Restored the selected-squad horizontal ground oval and individual soldier / vehicle contact rings; these are visual selection cues and do not change weapon ranges.
- Split faction Demo Coin unit-unlock pricing from in-battle supply consumption so the two systems can be balanced independently.
- Added national procurement modifiers for unlock prices and supply costs across Ukraine, Russia, Taiwan, China, Israel, Palestinian Forces, Iran and the United States.
- Palestinian Forces receive the lowest unit unlock and deployment supply costs, reflecting a lighter force structure and limited heavy equipment; vehicle access remains unavailable.
- Applied faction supply modifiers consistently to deployment cards, unit deployment, fire-support cards and actual fire-support spending in campaign and custom battles.
- Updated asset cache and visible build identifiers to v0.11.6.

## v0.11.5 — Combat clarity, smoke discipline and battlefield audio
- Removed automatic infantry smoke deployment when suppressed, retreating or rescuing; smoke grenades remain available as a deliberate player command.
- Kept automatic fragmentation-grenade behaviour unchanged.
- Removed the selected-squad horizontal range/ground ellipses while retaining compact selection brackets and the facing cue.
- Reduced continuous recorded battlefield gunfire ambience and fallback distant-fire level so it sits behind close combat audio.
- Linked mortar and artillery support audio to the first actual impact of each support strike instead of playing it when the order is issued.
- Updated the build and asset cache version to v0.11.5.

## v0.11.4 — Faction identity and release preparation
- Fixed missing soldier and unit-card sprite palettes for Israel, Palestinian Forces, Iran and the United States.
- Simplified the Custom Battle “Build the Matchup” nation choices to show only each nation's flag emoji and full name; unit roster details and abbreviations are no longer shown there.
- Retained the separate campaign faction roster information used by the Israel–Palestine and Iran–USA campaign selector.
- Updated the visible build version and asset cache keys to v0.11.4.

## v0.10.8 — Audio hooks and campaign expansion foundation
- Added a flag-led theatre selector for Taiwan, Israel–Palestine, Iran–USA and Ukraine; unsupported theatres are clearly marked as in development rather than launching placeholder battles.
- Expanded Taiwan — Island Shield to five stages with separate map presets for Taoyuan Airport, Taipei City, 淡水, Hong Kong and Tiananmen Square; campaign map selection now reads each stage's mapId instead of relying only on the old campaign-level hardcoded map list.
- Added local Pixabay sample hooks for artillery support and wounded-soldier groans; procedural audio remains the fallback until the MP3 files are added.
- Kept ambientgunfire as the primary recorded battlefield ambience source.
- Reduced battle-map thumbnail height and tightened the responsive map picker grid.
- Updated the visible build label to v0.10.8.
- Added the regional campaign, faction identity, progression and supply design specification. The new campaigns are not yet playable; runtime campaign and faction support remains follow-up work.

# IRON LINE — Development changelog

## v0.10.2 — Campaign and gameplay stability repair
- Fixed campaign catalogue validation so the current 0.10.1 campaign data is accepted instead of remaining on the loading message.
- Made each campaign use its own save, roster, requisition, history and stage-unlock progression. The 2023 campaigns can be started without completing the 2022 Kyiv campaign.
- Enabled the Donbas, 2022 counteroffensive, 2023 southern-front and 2024–2025 eastern-front catalogue stages with campaign-specific map sets, briefings and stage labels.
- Added a safe deployment fallback for maps without a central trench.
- Fixed the Squad Status language helper and added a collapsible compact panel.
- Changed casualty rescue so one eligible soldier attempts the rescue while the rest of the squad continues its orders; outnumbered rescues are generally deferred, with rare brave-personnel exceptions.
- Restored effectively unlimited reserve ammunition while retaining finite magazines and reload times for infantry on both sides.
- Changed Endless Defence so breaking the enemy's morale starts the next wave instead of ending survival mode.
- Removed the unfinished voice-acting placeholder and adjusted portrait / landscape mobile HUD spacing.
- Bumped asset query versions to prevent browsers from reusing stale scripts and styles.

## Known limitations
- Campaign stages currently reuse the existing three objective archetypes (assault waves, control-point capture and enemy clearance); bespoke mission scripting and further human playtesting remain ongoing.
- Browser, iPhone and landscape-device gameplay testing is still required before production merge.

## v0.5-dev — Tactical visual pass
- Added a pulsing selection halo around the selected element.
- Added corner brackets around the selected squad/vehicle group.
- Added a facing-direction chevron to make command orientation easier to read.
- Refined minimap, battlefield toast, unit card and selected-unit panel styling.
- Kept existing soldier and vehicle sprite pipelines intact.

## v0.4-dev — Bilingual interface
- Added English / Hong Kong Traditional Chinese language toggle.
- Added local language preference persistence.
- Added DOM mutation translation and Canvas text translation hooks.
- Added initial Cantonese phrase dictionary.

## Known limitations
- Some dynamic game strings still need phrase-map coverage and review by a native Hong Kong Cantonese editor.
- The language observer uses phrase substitution; a future pass should migrate game strings to stable translation keys.
- Graphics remain procedural Canvas sprites, not hand-authored sprite sheets.
- Browser and iPhone gameplay testing is still required.


## v0.10.9 — Regional campaigns and factions
- Add playable five-stage Israel–Palestine campaign with historical-context notes and fictionalised Gaza composite scenarios.
- Add playable five-stage Iran–USA alternate-history campaign for a fictional 2026 setting.
- Add selectable Israeli / Palestinian and Iranian / United States campaign perspectives.
- Add distinct faction squad compositions, support options, vehicle availability and supply-cost modifiers.
- Add ten campaign-specific map presets and route each stage through its data-defined `mapId`.
- Extend campaign data validation and independent campaign saves; update visible build identifier to v0.10.9.
- Reuse the existing bundled Proton particle engine rather than adding a second particle dependency.

Validation: JavaScript syntax and campaign JSON parse passed; both campaigns contain five stages; all ten stage map IDs resolve to map presets. Browser playtest and deployment are still pending.
