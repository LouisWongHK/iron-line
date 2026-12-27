# Iron Line

A browser-based tactical strategy game. Version 0.24.0.

## Run locally

Serve this directory over HTTP, then open the local address shown by the server.

```sh
python3 -m http.server 8000
```

The game loads its campaign catalogue through HTTP. Opening the HTML file directly may prevent catalogue loading.

## Checks

```sh
node tests/smoke.mjs
```

## Version 0.24

Formation specialisation, national doctrine and infantry weapon package selection have been removed. Existing saves remain readable. Removed selections are ignored. Unit unlocks, loadouts and infantry protection controls remain available.

Campaign stages now select explicit objective rules. Briefings and awards use the same rules, and later stages receive an encounter. Alternate factions in the two selectable-faction campaigns have separate progress. Existing shared progress remains with the default faction.

Campaign progress and preferences are stored in the browser's local storage. The project is a static site and can be hosted on GitHub Pages.
