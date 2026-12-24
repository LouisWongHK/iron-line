# IRON LINE — Development changelog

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
