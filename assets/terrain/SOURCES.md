# Terrain material sources

The original 1K source maps are fetched on demand by the bake script into the local, git-ignored `assets/terrain/pbr/` cache. Both source libraries publish these materials under CC0 1.0 Universal.

| In-game material | Source asset | Source page | Maps retained |
|---|---|---|---|
| Wet soil / mud | ambientCG Ground051 | https://ambientcg.com/view?id=Ground051 | Colour, NormalGL, Roughness, Ambient Occlusion |
| Road gravel | ambientCG Gravel023 | https://ambientcg.com/view?id=Gravel023 | Colour, NormalGL, Roughness |
| Forest floor | Poly Haven Forrest Ground 01 | https://polyhaven.com/a/forrest_ground_01 | Diffuse, NormalGL, Roughness, AO |
| Desert sand | Poly Haven Sand 01 | https://polyhaven.com/a/sand_01 | Diffuse, NormalGL, Roughness, AO |

License references: https://docs.ambientcg.com/license/ and https://polyhaven.com/license.

## Rebuild the compact game tiles

The bake script downloads any missing source maps, then converts them to four 256 × 256 albedo tiles in `materials/` with the deterministic Pillow / NumPy pipeline:

```sh
python3 tools/bake-terrain-materials.py
```

The runtime uses only the compact baked albedo textures. Normal, roughness and AO maps are used during baking and are not included in the Git history; the bake script can re-fetch them for future 3D material workflows. No source material was modified in place.