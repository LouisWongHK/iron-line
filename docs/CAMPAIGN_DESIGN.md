# IRON LINE v0.9.0 — Campaign Expansion Design

## Scope
This release is planned around five Ukraine campaign arcs, a separate guided tutorial, a three-stage hypothetical Taiwan campaign, expanded briefing presentation, revised specialist teams, custom mixed-faction battles, and a more meaningful supply / casualty economy.

The machine-readable content foundation is in `data/campaigns.json`. It is intentionally marked `content-foundation`: it is not yet wired into the runtime and does not claim the new campaigns are playable.

## Historical framing
The campaign arcs cover the major phases and battles of 2022–2025:
1. Kyiv / Hostomel (2022)
2. Sievierodonetsk–Lysychansk / Donbas (2022)
3. Kharkiv and Kherson counteroffensives (2022)
4. Bakhmut and the southern counteroffensive (2023)
5. Avdiivka, Kursk, Chasiv Yar and Pokrovsk (2024–2025)

The stages are fictional tactical composites inspired by real events. The game should not invent quotes, personal service records or dialogue and attribute them to historical individuals.

## Runtime implementation order
1. **Campaign data and save migration** — campaign IDs, stage IDs, per-campaign unlock state and backwards-compatible migration from the existing three-mission save.
2. **Guided tutorial** — an actual playable onboarding flow with checkpoints and contextual prompts, not a static manual page.
3. **Briefing theatre** — sequential speaker cards with portraits, name, rank/role, faction and bilingual dialogue; keep historical context distinct from fictional scene dialogue.
4. **Force redesign** — remove the dedicated Stinger HUD action; create RPG and ATGM specialist teams with distinct anti-armour roles and carefully limited, explicitly abstracted anti-air capability.
5. **Economy and after-action rewards** — lower first-mission passive income, make deployment choices meaningful, and reward casualty discipline / optional objectives with tangible progression.
6. **Quick Battle AI and custom battle** — four AI levels that alter decisions and a sandbox roster allowing mixed factions such as Taiwan + Ukraine.
7. **Mobile QA and localization** — test at 390px and 430px, confirm every control is reachable, and verify EN / Traditional Chinese strings including unit names.

## Acceptance gates
- Existing campaign saves retain roster, KIA/WIA records, upgrades and progress.
- A player can complete the tutorial without external instructions.
- Each campaign stage has a briefing, objective set, dialogue sequence and after-action report.
- Portraits and dialogue remain readable and scrollable on mobile.
- No standalone Stinger action remains in the campaign HUD.
- RPG and ATGM teams are separate deployable roles.
- Quick Battle AI levels change observable behaviour.
- Mixed-faction battles are sandbox-only and do not contaminate canonical campaign progression.
- Supply cannot accumulate without meaningful deployment / support trade-offs.
- English and Hong Kong Traditional Chinese reports do not mix languages.

## Historical research references
- Canadian Army Journal, *What Does the War in Ukraine Tell Us About Urban Warfare?* (2024): https://www.canada.ca/content/dam/army-armee/documents/caj-jac/en/caj-21-1/CAJ_21.1_ACCESSIBLE_What_Does_the_War_in_Ukraine_Tell_Us_About_Urban_Warfare_EN.pdf
- CSIS, *Land Domain Lessons from Russia-Ukraine* (2024): https://www.csis.org/analysis/conflict-focus-russia-ukraine
- Institute for the Study of War, *Russia has Failed to Break Ukraine* (24 February 2025): https://understandingwar.org/sites/default/files/Russia%20has%20Failed%20to%20Break%20Ukraine%20PDF.pdf
- Associated Press, *A timeline of territorial shifts in Russia's war on Ukraine*: https://apnews.com/article/9eb40089dfb402d273b47b7930199d89

## Status
This commit adds the design/data foundation only. Runtime campaign selection, dialogue UI, tutorial flow, unit changes, AI difficulty and economy tuning remain implementation work on this development branch.
