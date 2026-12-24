# IRON LINE v0.9.0 — Campaign Expansion Design

## Scope
This release expands the campaign framework around five Ukraine campaign arcs, a guided tutorial, a three-stage hypothetical Taiwan campaign, sequential command briefings, specialist teams, Quick Battle AI difficulty and a more consequential supply / casualty economy.

The machine-readable catalogue is in `data/campaigns.json`. It contains five Ukraine campaign arcs, a separate eight-chapter Field School tutorial and a three-stage hypothetical Taiwan campaign. Catalogue entries are not automatically playable: each stage is labelled in the campaign UI according to its runtime status.

## Historical framing
The Ukraine arcs cover major phases and battles from 2022–2025:
1. Kyiv / Hostomel and the north-western approaches (2022)
2. Sievierodonetsk–Lysychansk / Donbas (2022)
3. Kharkiv and Kherson counteroffensives (2022)
4. Bakhmut and the southern counteroffensive (2023)
5. Avdiivka, Kursk and the eastern front toward Pokrovsk (2024–2025)

Stages are fictional tactical composites inspired by real events. Do not invent quotes, personal service records or dialogue and attribute them to historical individuals. The Taiwan campaign is hypothetical fiction, not a prediction or a claim about actual future events.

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
