#!/usr/bin/env python3
"""Bake CC0 PBR source maps into compact, directionally-lit 2D material tiles.

Original maps are downloaded from their CC0 source pages when absent. This script
is deterministic and keeps a restrained lighting response so the tiles remain
readable under the game's own lighting and terrain gradients.
"""
from pathlib import Path
import json
import io
import urllib.request
import zipfile
import numpy as np
from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parents[1]
SRC_A = ROOT / "assets/terrain/pbr/ambientcg"
SRC_P = ROOT / "assets/terrain/pbr/polyhaven"
OUT = ROOT / "assets/terrain/materials"
OUT.mkdir(parents=True, exist_ok=True)
SIZE = 256
LIGHT = np.array([-0.36, -0.48, 0.80], dtype=np.float32)
LIGHT /= np.linalg.norm(LIGHT)

def download_file(url, destination):
    destination = Path(destination)
    if destination.exists():
        return
    destination.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={"User-Agent": "IronLine/0.28 terrain material baker"})
    data = urllib.request.urlopen(request, timeout=90).read()
    destination.write_bytes(data)
    print(f"Downloaded {destination.relative_to(ROOT)} ({len(data)} bytes)")

def ensure_ambientcg(asset, filename, expected):
    missing = [name for name in expected if not (SRC_A / name).exists()]
    if not missing:
        return
    url = f"https://ambientcg.com/get?file={filename}"
    request = urllib.request.Request(url, headers={"User-Agent": "IronLine/0.28 terrain material baker"})
    archive = zipfile.ZipFile(io.BytesIO(urllib.request.urlopen(request, timeout=90).read()))
    for name in missing:
        (SRC_A / name).write_bytes(archive.read(name))
        print(f"Extracted {name}")

ensure_ambientcg("Ground051", "Ground051_1K-JPG.zip", [
    "Ground051_1K-JPG_Color.jpg", "Ground051_1K-JPG_NormalGL.jpg",
    "Ground051_1K-JPG_Roughness.jpg", "Ground051_1K-JPG_AmbientOcclusion.jpg"])
ensure_ambientcg("Gravel023", "Gravel023_1K-JPG.zip", [
    "Gravel023_1K-JPG_Color.jpg", "Gravel023_1K-JPG_NormalGL.jpg",
    "Gravel023_1K-JPG_Roughness.jpg"])
for asset, maps in {
    "forrest_ground_01": ["diff", "nor_gl", "rough", "ao"],
    "sand_01": ["diff", "nor_gl", "rough", "ao"],
}.items():
    for channel in maps:
        file = f"{asset}_{channel}_1k.jpg"
        url = f"https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{asset}/{file}"
        download_file(url, SRC_P / file)

def read_rgb(path):
    return np.asarray(Image.open(path).convert("RGB").resize((SIZE, SIZE), Image.Resampling.LANCZOS), dtype=np.float32) / 255.0

def read_luma(path, default=0.7):
    if path and Path(path).exists():
        return np.asarray(Image.open(path).convert("L").resize((SIZE, SIZE), Image.Resampling.LANCZOS), dtype=np.float32) / 255.0
    return np.full((SIZE, SIZE), default, dtype=np.float32)

def bake(name, color_path, normal_path, rough_path, ao_path, tint=(1.0, 1.0, 1.0), contrast=1.0):
    color = read_rgb(color_path)
    normal = read_rgb(normal_path) * 2.0 - 1.0
    normal[..., 1] *= -1.0  # OpenGL Y convention for the baked 2D light direction.
    length = np.maximum(np.linalg.norm(normal, axis=2, keepdims=True), 1e-5)
    normal /= length
    rough = read_luma(rough_path, 0.72)
    ao = read_luma(ao_path, 0.82)
    diffuse = np.maximum(0.0, np.sum(normal * LIGHT[None, None, :], axis=2))
    # Broad, matte directional response; avoid a shiny 3D-light baked appearance.
    light = 0.76 + 0.22 * diffuse
    occlusion = 0.76 + 0.24 * ao
    microcontrast = 0.97 + 0.06 * (0.65 - rough)
    combined = color * light[..., None] * occlusion[..., None] * microcontrast[..., None]
    combined *= np.asarray(tint, dtype=np.float32)[None, None, :]
    combined = np.clip((combined - 0.5) * contrast + 0.5, 0, 1)
    # Very fine, neutral grain makes large repeats less visibly synthetic.
    y, x = np.mgrid[0:SIZE, 0:SIZE]
    grain = (((x * 17 + y * 31 + (x * y) % 23) % 29).astype(np.float32) / 28.0 - 0.5) * 0.012
    combined = np.clip(combined + grain[..., None], 0, 1)
    out = Image.fromarray(np.uint8(combined * 255), "RGB")
    out = ImageEnhance.Color(out).enhance(0.88)
    out.save(OUT / f"{name}.jpg", quality=80, optimize=True, progressive=True, subsampling=0)
    return {"file": f"{name}.jpg", "size": list(out.size), "sourceMaps": [str(Path(p).relative_to(ROOT)) for p in [color_path, normal_path, rough_path, ao_path] if p and Path(p).exists()]}

materials = {}
materials["mud"] = bake(
    "mud-wet", SRC_A / "Ground051_1K-JPG_Color.jpg", SRC_A / "Ground051_1K-JPG_NormalGL.jpg",
    SRC_A / "Ground051_1K-JPG_Roughness.jpg", SRC_A / "Ground051_1K-JPG_AmbientOcclusion.jpg",
    tint=(0.92, 0.90, 0.83), contrast=1.03)
materials["gravel"] = bake(
    "gravel-road", SRC_A / "Gravel023_1K-JPG_Color.jpg", SRC_A / "Gravel023_1K-JPG_NormalGL.jpg",
    SRC_A / "Gravel023_1K-JPG_Roughness.jpg", None,
    tint=(0.91, 0.91, 0.88), contrast=1.02)
materials["forest"] = bake(
    "forest-floor", SRC_P / "forrest_ground_01_diff_1k.jpg", SRC_P / "forrest_ground_01_nor_gl_1k.jpg",
    SRC_P / "forrest_ground_01_rough_1k.jpg", SRC_P / "forrest_ground_01_ao_1k.jpg",
    tint=(0.90, 0.92, 0.82), contrast=1.04)
materials["desert"] = bake(
    "desert-sand", SRC_P / "sand_01_diff_1k.jpg", SRC_P / "sand_01_nor_gl_1k.jpg",
    SRC_P / "sand_01_rough_1k.jpg", SRC_P / "sand_01_ao_1k.jpg",
    tint=(0.98, 0.93, 0.82), contrast=1.03)
(OUT / "materials.json").write_text(json.dumps({"schema": 1, "size": SIZE, "materials": materials}, indent=2) + "\n")
print(f"Baked {len(materials)} materials at {SIZE}x{SIZE} into {OUT}")
for k, v in materials.items():
    print(f"  {k}: {v['file']}")
