# IRON LINE battlefield audio assets

## Default battlefield ambience

The audio engine is configured to use these two downloaded local clips as its default layered battlefield bed when the files are present:

1. **Ambient gunfire** — HeyHar (Freesound), 2:20  
   https://pixabay.com/sound-effects/film-special-effects-ambientgunfire-24696/
   Save as `freesound_community-ambientgunfire-24696.mp3`.

2. **Weapon ambience — WWII battlefield 01** — imagne_impossible, 1:30  
   https://pixabay.com/sound-effects/film-special-effects-weapon-ambience-world-war-ii-battlefield-01-153373/
   Save as `weapon-ambience-153373.mp3`.

Both individual Pixabay pages currently state that the clips are free under the Pixabay Content License. Re-check each page and the license when downloading, and retain this source record. The ambient gunfire recording is included in this branch under the exact filename above and is loaded automatically by the audio engine. The secondary weapon-ambience file is not loaded in this build; the included ambient-gunfire bed and procedural ambience provide the background layer.

## Add the two default ambience files

Download each clip using its Pixabay page's **Free download** control, then place the MP3s in this folder with the exact filenames above. Commit them with the game branch. The audio engine will automatically load them after the player enables audio.

## Weapon audio

Rifle, machine-gun and cannon shots have separate procedural sound profiles, transient attack, low-frequency body and short battlefield echo. They remain available even when the optional ambience recordings are absent.

## Optional recorded weapon samples

The audio engine loads these local one-shot samples when present. They are layered with the procedural profiles, with distance attenuation and stereo positioning:

| Role | Pixabay sound | Local filename |
|---|---|---|
| Rifle | AK-47 firing sample | `microsammy-ak-47-firing-8760.mp3` |
| Machine gun | [Automatic Gunfire — Universfield](https://pixabay.com/sound-effects/film-special-effects-automatic-gunfire-191976/) | `automatic-gunfire-191976.mp3` |
| Tank cannon | [Tanks Shooting — qubodup](https://pixabay.com/sound-effects/film-special-effects-tanks-shooting-33651/) | `tank-shooting-33651.mp3` |

Each Pixabay page currently labels its clip free under the Pixabay Content License. Re-check each individual page before use. The AK-47 rifle sample and artillery sample are included in this branch. Machine-gun and tank-cannon recordings are not loaded in this build; their procedural sound profiles remain active.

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


## Artillery and casualty vocal effects

The game is configured to load these additional local one-shot recordings:

| Role | Pixabay sound | Local filename |
|---|---|---|
| Artillery support call | [Artillery Gunfire — qubodup](https://pixabay.com/sound-effects/film-special-effects-artillery-gunfire-14607/) | `freesound_community-artillery-gunfire-14607.mp3` |
| Wounded soldier groan | [Male Groan of Pain — DRAGON-STUDIO](https://pixabay.com/sound-effects/people-male-groan-of-pain-357971/) | `male-groan-of-pain-357971.mp3` |

Both pages currently identify their audio as free under the Pixabay Content License. Re-check the individual license page before downloading. The artillery recording is called when the artillery support action is fired; the wounded-soldier recording is triggered when a soldier first becomes a casualty. The artillery recording is included in this branch. The wounded-soldier recording remains optional; if absent, the existing procedural effect remains as fallback.

Download the MP3s through each Pixabay page's **Free download** control and place them in this folder with the exact filenames above. The current GitHub file integration cannot upload binary audio from Pixabay directly, so these files still need to be added through the repository workspace before the recorded clips can be heard in a deployed build.
