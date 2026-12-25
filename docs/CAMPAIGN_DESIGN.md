# IRON LINE v0.10.1 — Ukraine 2022 / Taiwan 2030 Campaign Design

## Scope
Ukraine is grounded in the historical 2022–2025 Russo-Ukrainian War; Taiwan is a separate hypothetical 2030 campaign. Campaign progress, rosters and Barracks upgrades are saved independently.

The machine-readable catalogue is in `data/campaigns.json`. It contains five Ukraine campaign arcs, a separate eight-chapter Field School tutorial and a three-stage hypothetical Taiwan campaign. Catalogue entries are not automatically playable: each stage is labelled in the campaign UI according to its runtime status.

## Historical framing
The Ukraine arcs cover major phases and battles from 2022–2025:
1. Kyiv / Hostomel and the north-western approaches (2022)
2. Sievierodonetsk–Lysychansk / Donbas (2022)
3. Kharkiv and Kherson counteroffensives (2022)
4. Bakhmut and the southern counteroffensive (2023)
5. Avdiivka, Kursk and the eastern front toward Pokrovsk (2024–2025)

Stages are fictional tactical composites inspired by real events. Do not invent quotes, personal service records or dialogue and attribute them to historical individuals. The Taiwan campaign is hypothetical fiction, not a prediction or a claim about actual future events.

## Separate campaign timelines and progression
- Ukraine campaign arcs are set in the historical 2022–2025 Russo-Ukrainian War.
- Taiwan has a separate hypothetical 2030 campaign; it is not a prediction.
- Each campaign has an independent persistent save, roster, requisition, history and stage unlocks.
- Legacy `save.camp` data migrates into the Ukraine campaign save.
- Taiwan has three playable scenario templates. All named characters, dialogue and mission outcomes are fictional.

## Runtime status on this branch
### Playable Kyiv / Hostomel arc
- **Stage 1 — Hostomel: Contested Airfield:** playable. Four enemy waves, helicopter landings, reconnaissance and specialist anti-air abstraction.
- **Stage 2 — The Irpin Line:** playable. Three crossing-approach objectives, defensive enemy positions, counterattacks and an eight-minute reinforcement deadline. The tactical layout and player characters are fictionalised; this is not a reconstruction of a specific engagement.
- **Stage 3 — Hostomel: Hangar Clearance:** playable. Fictionalised night action with limited visibility and flare use.
- **Stage 4 — The Capital Holds:** catalogue / briefing entry only; not yet playable.

### Other campaign arcs
The Donbas, 2022 counteroffensives, 2023 attrition / southern front, 2024–2025 eastern front and three Taiwan stages remain catalogue / briefing content until their individual missions are integrated into runtime gameplay.

### Tutorial and presentation
- Eight-chapter Field School is available as a guided reference flow.
- A separate first-run live tutorial is event-driven and teaches nine battlefield actions: deploy, start, select, advance, hold, dig in, recon, fire support and retreat.
- Mission briefings use sequential speaker cards with fictional commanders and staff.
- Current visual portraits are generic silhouettes; bespoke character portrait art is not yet implemented.

## Implementation order
1. Extend playable Kyiv arc beyond the current Hostomel / Irpin scenarios.
2. Add a playable Capital Holds stage with withdrawal-route and personnel-preservation objectives.
3. Implement the Donbas campaign arc, then the 2022 counteroffensives.
4. Implement the 2023 and 2024–2025 arcs as playable missions.
5. Build the three hypothetical Taiwan stages.
6. Continue mobile QA at 390px and 430px, browser runtime checks, and bilingual localization checks.

## Acceptance gates
- Existing campaign saves retain roster, KIA/WIA records, upgrades and progress.
- A player can complete the tutorial without external instructions.
- Every playable stage has a briefing, objective set, dialogue sequence and after-action report.
- Portraits and dialogue remain readable and scrollable on mobile.
- No standalone Stinger action remains in the campaign HUD.
- RPG and ATGM teams are separate deployable roles.
- Quick Battle AI levels change observable behaviour.
- Supply cannot accumulate without meaningful deployment / support trade-offs.
- English and Hong Kong Traditional Chinese reports do not mix languages.
- Historical inspiration is distinguished from fictional mission events and dialogue.

## Historical research references
- Canadian Army Journal, *What Does the War in Ukraine Tell Us About Urban Warfare?* (2024): https://www.canada.ca/content/dam/army-armee/documents/caj-jac/en/caj-21-1/CAJ_21.1_ACCESSIBLE_What_Does_the_War_in_Ukraine_Tell_Us_About_Urban_Warfare_EN.pdf
- CSIS, *Land Domain Lessons from Russia-Ukraine* (2024): https://www.csis.org/analysis/conflict-focus-russia-ukraine
- Institute for the Study of War, *Russia has Failed to Break Ukraine* (24 February 2025): https://understandingwar.org/sites/default/files/Russia%20has%20Failed%20to%20Break%20Ukraine%20PDF.pdf
- Associated Press, *A timeline of territorial shifts in Russia's war on Ukraine*: https://apnews.com/article/9eb40089dfb402d273b47b7930199d89
\n\n## National force identity\n- Ukraine: FPV crew, Baba Yaga heavy UAV team, Bradley / Leopard armour, plus a clearly fictional Hong Kong Volunteer Recon Team.\n- Russia: TOS-1A heavy thermobaric rocket launcher and Russian RPG / ATGM teams.\n- Taiwan: M1A2T Abrams, CM-34 and ROC infantry.\n- China: amphibious ZBD-05, PHL-16 fire support and RPG / ATGM teams.\n- RPG teams can switch between anti-armour and thermobaric ammunition. Infantry have close-range fragmentation and smoke grenade commands.\n\n## Two independent upgrade economies\n- Campaign: persistent Barracks progression, unit XP and requisition stored separately per campaign.\n- Custom Battle: temporary field requisitions earned and spent during a single battle; never written into campaign saves.\n

## Custom Battle global upgrades
- Custom Battle uses temporary field requisitions; these reset when the battle ends.
- Global Unit Upgrades apply to every friendly unit, including units deployed after purchase.
- Combined-Arms Combat Drills improve accuracy and suppression recovery; grenade and smoke training apply to infantry and specialist teams.
- Campaign Barracks training remains a separate persistent progression system.

## Mission openings and tutorial UX
- Ukraine's three playable opening missions use short schematic animated maps, radio dialogue and synthetic ambience, all skippable.
- Live tutorial guidance is positioned relative to the command bar, highlights the next action and temporarily suspends enemy simulation until the player completes the step or skips the tutorial.
- The Hostomel night mission uses a lighter night overlay and larger friendly light pools while preserving enemy concealment.
