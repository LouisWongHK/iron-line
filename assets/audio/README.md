# IRON LINE battlefield audio assets

## Default battlefield ambience

The audio engine is configured to use these two downloaded local clips as its default layered battlefield bed when the files are present:

1. **Ambient gunfire** — HeyHar (Freesound), 2:20  
   https://pixabay.com/sound-effects/film-special-effects-ambientgunfire-24696/
   Save as `ambientgunfire-24696.mp3`.

2. **Weapon ambience — WWII battlefield 01** — imagne_impossible, 1:30  
   https://pixabay.com/sound-effects/film-special-effects-weapon-ambience-world-war-ii-battlefield-01-153373/
   Save as `weapon-ambience-153373.mp3`.

Both individual Pixabay pages currently state that the clips are free under the Pixabay Content License. Re-check each page and the license when downloading, and retain this source record. These MP3 binaries are not yet in this repository because the current GitHub file integration cannot download binary media directly from Pixabay. Until the two files are placed in this folder, the audio engine falls back to its procedural distant-fire ambience.

## Add the two default ambience files

Download each clip using its Pixabay page's **Free download** control, then place the MP3s in this folder with the exact filenames above. Commit them with the game branch. The audio engine will automatically load them after the player enables audio.

## Weapon audio

Rifle, machine-gun and cannon shots have separate procedural sound profiles, transient attack, low-frequency body and short battlefield echo. They remain available even when the optional ambience recordings are absent.

## Particle engine

The game vendors Proton v7.1.5 for particle simulation:
- Project: https://github.com/drawcall/Proton
- License: MIT, included at `src/vendor/PROTON-LICENSE.txt`
- Integration: Proton handles particle motion/lifetime; IRON LINE's custom renderer draws world-space effects through the battlefield camera.

## Asset rules

- Do not redistribute Pixabay recordings as a standalone sound pack.
- Keep the original source URL, creator, download date and license note.
- Prefer varied short one-shots for rifle, MG and cannon layers if additional recorded samples are added later.
- Keep Music, SFX and Ambience on separate volume buses.
