import * as THREE from "three";

export function seeded(seed) {
  let state = (seed >>> 0) || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/**
 * Small albedo-only cluster textures. Lighting and cast shadows remain scene
 * properties; these textures contain no painted illumination or gradients.
 */
export function clusterTexture(palette, seed = 1, options = {}) {
  const width = options.width || 128;
  const height = options.height || 64;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d", { alpha: false });
  const random = seeded(seed);
  ctx.fillStyle = palette[0];
  ctx.fillRect(0, 0, width, height);

  // Calm base first; each mark is a connected material cluster, never pixel noise.
  const patches = options.patches ?? 48;
  for (let i = 0; i < patches; i++) {
    const color = palette[1 + Math.floor(random() * (palette.length - 1))];
    const x = Math.floor(random() * width);
    const y = Math.floor(random() * height);
    const w = 2 + Math.floor(random() * 8);
    const h = 2 + Math.floor(random() * 4);
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    if (random() > 0.38) ctx.fillRect(x + 1, y - 1, Math.max(2, w - 2), 1);
    if (random() > 0.58) ctx.fillRect(x - 1, y + h - 1, Math.max(2, w - 1), 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = 1;
  return texture;
}

export function createMaterialSet() {
  const dirt = clusterTexture(["#5c4c37", "#756044", "#8b704e", "#443b2e"], 91, { patches: 62 });
  const earth = clusterTexture(["#766047", "#9b7d56", "#b0966a", "#5a4935"], 172, { patches: 44 });
  const concrete = clusterTexture(["#62665d", "#7b7d70", "#4b514b", "#92917e"], 81, { patches: 38 });
  const sandbag = clusterTexture(["#827657", "#a2946c", "#70664c", "#b2a17a"], 71, { patches: 34 });
  const wood = clusterTexture(["#5c432a", "#795735", "#916b43", "#463522"], 117, { patches: 32 });
  const foliage = clusterTexture(["#465543", "#5d6849", "#727650", "#333f35"], 191, { patches: 40 });

  const make = (map, extra = {}) => new THREE.MeshStandardMaterial({
    map, roughness: 1, metalness: 0, flatShading: true, ...extra
  });

  return {
    dirt: make(dirt),
    earth: make(earth),
    concrete: make(concrete),
    sandbag: make(sandbag),
    wood: make(wood),
    foliage: make(foliage),
    dark: new THREE.MeshStandardMaterial({ color: "#28271f", roughness: 1, flatShading: true }),
    metal: new THREE.MeshStandardMaterial({ color: "#52574e", roughness: 0.92, metalness: 0.12, flatShading: true }),
    emissive: new THREE.MeshStandardMaterial({ color: "#f2ad53", emissive: "#f2a23a", emissiveIntensity: 1.8, roughness: 1 })
  };
}

export function disposeMaterialSet(materials) {
  for (const value of Object.values(materials)) {
    value.map?.dispose();
    value.dispose?.();
  }
}
