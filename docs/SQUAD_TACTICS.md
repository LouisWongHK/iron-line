# Squad behaviour

Squad personnel are taken from each faction's roster in `src/game-data.js`. The runtime applies no national size overrides, formation specialization or selectable national doctrine.

## Behaviour

Rifle squads can alternate movement between two automatically assigned teams. Holding position clears the movement task. Cover seeking and casualty assistance are managed by the existing squad systems. Squad anchors follow living personnel.

## Persistence

Campaign personnel retain their individual experience and traits. Custom battles generate traits for that battle. Campaign progress is stored locally in the browser.

## Validation

The smoke test checks script loading, campaign data and objective rules, and exercises campaign start and settlement in an isolated runtime. Full interactive playtesting of squad behaviour across every map and device remains necessary.
