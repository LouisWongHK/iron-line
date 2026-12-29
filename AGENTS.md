# AGENTS.md — IRON LINE Realism & Verification Gate

## 0. Mandatory Skill Routing (`awesome-gamedev-agent-skills`)
You **should** use `gamedev-skills/awesome-gamedev-agent-skills` for every non-trivial rendering, physics, audio, UI, or QA change in this repository if possible. If you can't 
- Before writing or editing gameplay/rendering code, load the `awesome-gamedev-agent-skills` router first and follow the exact skills it dispatches.
- Required domain skills when touching the corresponding systems:
  - **Terrain / 2.5D-3D rendering & lighting**: `three.js scene setup`, `three.js materials and lighting`, `three.js glTF loading` (or equivalent Canvas/WebGL optimization skills in the pack).
  - **Explosions, shockwaves, smoke & post-FX**: `shader-programming`.
  - **Ballistics, timestep stability & hit detection**: `physics-tuning`.
  - **Recoil, trauma-based camera shake & hit-stop**: `game-feel`.
  - **Acoustic delay, bus mixing & ducking**: `audio-design`.
  - **Tactical HUD, symbology & responsive scaling**: `game-ui-ux`.
  - **Automated visual & interactive QA**: `Browser game playtesting` and the pack's build-playtest-fix loop.
- If `awesome-gamedev-agent-skills` is not installed locally, **STOP** and report the missing dependency before implementing major visual/physics changes; do not silently fall back to ad-hoc guessing.

## 1. Zero-Trust Rules (Anti-Hallucination & Anti-Shortcut)
- **No unverified claims**: Never report a fix as "verified", "smooth", "flicker-free", or "accurate" unless backed by captured screenshots, frame-delta logs, and input traces from an actual browser run.
- **No `dt` tunneling**: All physics/ballistics MUST use a fixed timestep accumulator with clamped frame delta and interpolation.
- **No full-frame static redraws**: Static DEM contours, hillshading, road/scale anchors, and persistent craters MUST be baked into offscreen/cached layers with dirty-region updates rather than re-rasterizing every frame.
- **No HDR whiteout**: Additive flashes/explosions MUST enforce particle caps, phase timing (flash -> shockwave -> fireball/ejecta/smoke), and contrast preservation.
- **No mud-soup realism**: Tactical readability (NATO/OPFOR symbology, silhouette contrast, LOS/impact telegraphing) takes priority alongside realistic scale anchors.

## 2. Mandatory Build -> Playtest -> Audit -> Fix Loop
1. **Build**: Compile/bundle cleanly with zero new TypeScript/JS/shader/console warnings.
2. **Playtest (Real User Simulation)**: Launch the app in a headless/real browser, resize to desktop & laptop viewports (including `devicePixelRatio >= 2`), pan/zoom, switch munitions, fire salvos, and trigger edge cases (tab switch / `dt` spike, rapid clicks, boundary impacts).
3. **Frame & Visual Audit**: Capture before/after screenshots and zoomed crops of terrain contours, craters, Z-sorting overlaps, HUD margins, and explosion phases.
4. **Independent Adversarial Review**: Run two isolated reviewer passes (Rendering/Physics Lead + Tactical Art/UX Director) using the Review Prompt Template below.
5. **Fix & Re-Verify**: Address every `P0`/`P1` defect, then repeat steps 1-4.

## 3. Definition of Done (Hard Gate)
- Zero uncaught `pageerror`, `console.error`, or shader compilation errors.
- Zero Z-sorting clipping glitches on units/structures/projectiles during test sweeps.
- Frame-time logs show no runaway `dt` spikes or severe DPR shimmering during camera motion.
- Final response cites exact files modified, skills invoked from `awesome-gamedev-agent-skills`, observed defects, and remaining `P2` trade-offs.
