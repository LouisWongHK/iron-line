import * as THREE from "three";
import { createMaterialSet, seeded } from "./pixel-materials.js";

function shapeMesh(THREE, points, material, z) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), material);
  mesh.position.z = z;
  mesh.receiveShadow = true;
  return mesh;
}

function addBox(THREE, parent, material, x, y, z, w, h, d, cast = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addTree(THREE, parent, materials, x, y, scale = 1, seed = 1) {
  const random = seeded(seed);
  const group = new THREE.Group();
  group.position.set(x, y, -3.1);
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09 * scale, 0.18 * scale, 1.55 * scale, 5),
    materials.wood
  );
  trunk.position.y = 0.76 * scale;
  trunk.castShadow = true;
  group.add(trunk);

  const crownMat = materials.foliage;
  for (let i = 0; i < 6; i++) {
    const leaf = new THREE.Mesh(
      new THREE.DodecahedronGeometry((0.48 + random() * 0.32) * scale, 0),
      crownMat
    );
    leaf.position.set((random() - 0.5) * 0.75 * scale, (1.3 + random() * 0.9) * scale, (random() - 0.5) * 0.18);
    leaf.scale.y = 0.82 + random() * 0.24;
    leaf.castShadow = true;
    group.add(leaf);
  }
  parent.add(group);
  return group;
}

function addCrater(THREE, parent, x, y, radius, z = 0.16) {
  const rim = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 12),
    new THREE.MeshStandardMaterial({ color: "#716149", roughness: 1, flatShading: true })
  );
  rim.position.set(x, y, z);
  rim.scale.y = 0.34;
  parent.add(rim);

  const inside = new THREE.Mesh(
    new THREE.CircleGeometry(radius * 0.76, 12),
    new THREE.MeshStandardMaterial({ color: "#302a20", roughness: 1, flatShading: true })
  );
  inside.position.set(x + 0.06, y + 0.025, z + 0.015);
  inside.scale.y = 0.31;
  parent.add(inside);

  const litEdge = new THREE.Mesh(
    new THREE.RingGeometry(radius * 0.73, radius * 0.81, 12),
    new THREE.MeshBasicMaterial({ color: "#ad9368", side: THREE.DoubleSide, transparent: true, opacity: 0.28 })
  );
  litEdge.position.set(x - 0.02, y + 0.01, z + 0.025);
  litEdge.scale.y = 0.32;
  parent.add(litEdge);
}

function addBarbedWire(THREE, parent, x0, x1, y, z = 0.5) {
  const points = [];
  const turns = 28;
  for (let i = 0; i <= turns; i++) {
    const t = i / turns;
    const x = x0 + (x1 - x0) * t;
    const phase = t * Math.PI * 12;
    points.push(new THREE.Vector3(x, y + Math.sin(phase) * 0.25, z + Math.cos(phase) * 0.12));
  }
  const curve = new THREE.CatmullRomCurve3(points, false, "centripetal");
  const wire = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 112, 0.025, 3, false),
    new THREE.MeshStandardMaterial({ color: "#44463c", roughness: 0.83, metalness: 0.18 })
  );
  wire.castShadow = true;
  parent.add(wire);

  for (let i = 2; i < turns; i += 2) {
    const t = i / turns;
    const x = x0 + (x1 - x0) * t;
    const thorn = new THREE.Mesh(
      new THREE.ConeGeometry(0.045, 0.20, 4),
      new THREE.MeshStandardMaterial({ color: "#363a34", metalness: 0.22, roughness: 0.78 })
    );
    thorn.position.set(x, y + Math.sin(t * Math.PI * 12) * 0.25, z + 0.15);
    thorn.rotation.z = Math.PI * 0.5;
    parent.add(thorn);
  }
}

function makeLegacySprite(THREE, canvas, width, height, x, y, z, parent) {
  if (!canvas) return null;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  texture.anisotropy = 1;

  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.06,
    depthWrite: false,
    toneMapped: false
  }));
  sprite.center.set(0.5, 0);
  sprite.scale.set(width, height, 1);
  sprite.position.set(x, y, z);
  sprite.renderOrder = 20;
  parent.add(sprite);
  return sprite;
}

export function addInfantrySprite(THREE, primitives, scene, config = {}) {
  const faction = config.faction || "ua";
  const role = config.role || "rifle";
  const weapon = config.weapon || "ak";
  const pose = config.pose || "s";
  const canvas = primitives?.soldierSprite?.(faction, weapon, pose, false, 1, config.kit || 0, role);
  return makeLegacySprite(
    THREE, canvas, config.width || 2.6, config.height || 2.3,
    config.x || 0, config.y || 0, config.z ?? 0.8, scene
  );
}

export function addVehicleSprite(THREE, primitives, scene, config = {}) {
  const type = config.type || "btr4";
  const canvas = primitives?.vehicleSprite?.(
    primitives.VEH, type, config.frame || 0, false, config.pixelsPerUnit || 4,
    false, config.damage || 0, config.kit || 0
  );
  return makeLegacySprite(
    THREE, canvas, config.width || 4.8, config.height || 1.55,
    config.x || 0, config.y || 0, config.z ?? 0.7, scene
  );
}

export function createBattlefield(THREE, scene) {
  const materials = createMaterialSet();
  const props = new THREE.Group();
  props.name = "pixelcore-map-props";
  scene.add(props);

  scene.background = new THREE.Color("#899488");
  scene.fog = new THREE.Fog("#899488", 28, 66);

  // Three quiet depth planes establish distance before detail is introduced.
  props.add(shapeMesh(THREE, [
    [-34, -1.3], [-34, 8.2], [-24, 8.2], [-18, 6.9], [-12, 7.4],
    [-5, 6.2], [2, 7.0], [10, 6.1], [18, 7.3], [27, 6.4],
    [34, 7.2], [34, -1.3]
  ], new THREE.MeshStandardMaterial({ color: "#55665d", roughness: 1, flatShading: true }), -9));

  props.add(shapeMesh(THREE, [
    [-34, -1.5], [-34, 3.5], [-27, 3.9], [-21, 3.1], [-15, 4.0],
    [-8, 3.0], [-1, 3.7], [7, 3.0], [14, 3.8], [22, 3.0],
    [28, 3.6], [34, 3.2], [34, -1.5]
  ], new THREE.MeshStandardMaterial({ color: "#687467", roughness: 1, flatShading: true }), -6.5));

  // The play plane has its own material and receives scene light and shadows.
  const groundShape = [
    [-34, -8], [-34, 0.32], [-28, 0.26], [-20, 0.30], [-12, 0.22],
    [-4, 0.31], [4, 0.22], [13, 0.28], [21, 0.22], [29, 0.29], [34, 0.25], [34, -8]
  ];
  const ground = shapeMesh(THREE, groundShape, materials.dirt, -1.8);
  ground.receiveShadow = true;
  props.add(ground);

  // Foreground earth banks give the trench and sandbags readable depth.
  props.add(shapeMesh(THREE, [
    [-34, -0.6], [-34, 0.2], [-28, 0.7], [-22, 0.3], [-18, 0.6],
    [-14, 0.26], [-8, 0.64], [-3, 0.25], [3, 0.56], [8, 0.22],
    [14, 0.52], [20, 0.26], [26, 0.6], [34, 0.18], [34, -0.6]
  ], materials.earth, -0.7));

  // Low-relief berms and a shallow trench; the dark floor is a material plane.
  const trenchFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(8.2, 0.9),
    new THREE.MeshStandardMaterial({ color: "#332a1d", roughness: 1, flatShading: true })
  );
  trenchFloor.position.set(-1.2, 0.16, 0.02);
  trenchFloor.receiveShadow = true;
  props.add(trenchFloor);

  for (let i = 0; i < 11; i++) {
    const plank = addBox(THREE, props, materials.wood, -4.9 + i * 0.72, 0.42, 0.18, 0.65, 0.11, 0.18);
    plank.rotation.z = (i % 2 ? 1 : -1) * 0.025;
  }

  // Concrete observation bunker: volumes and recesses are real surfaces.
  const bunker = new THREE.Group();
  bunker.position.set(-13.2, 0.2, 0.24);
  props.add(bunker);
  addBox(THREE, bunker, materials.concrete, 0, 0.95, 0, 4.2, 1.9, 0.8);
  addBox(THREE, bunker, materials.concrete, -1.7, 1.85, 0, 0.8, 0.28, 0.8);
  addBox(THREE, bunker, materials.concrete, 1.7, 1.85, 0, 0.8, 0.28, 0.8);
  addBox(THREE, bunker, materials.dark, 0, 1.08, 0.42, 1.22, 0.48, 0.035, false);
  addBox(THREE, bunker, materials.metal, -1.95, 1.25, 0.44, 0.12, 1.0, 0.05);
  addBox(THREE, bunker, materials.metal, 1.95, 1.25, 0.44, 0.12, 1.0, 0.05);

  // Scattered rock clusters and craters are seeded and held, not per-frame noise.
  const random = seeded(24027);
  for (let i = 0; i < 18; i++) {
    const x = -22 + random() * 44;
    const y = -0.04 + random() * 0.10;
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.10 + random() * 0.18, 0),
      i % 2 ? materials.earth : materials.concrete
    );
    rock.position.set(x, y, -0.12 + random() * 0.12);
    rock.scale.set(1.3 + random() * 0.9, 0.6 + random() * 0.4, 0.7);
    rock.rotation.z = random() * 1.2;
    rock.castShadow = true;
    props.add(rock);
  }
  addCrater(THREE, props, -9.0, 0.25, 1.10);
  addCrater(THREE, props, 8.2, 0.23, 0.75);
  addCrater(THREE, props, 17.5, 0.22, 1.32);

  // Background vegetation and power poles live on their own depth planes.
  addTree(THREE, props, materials, -22.0, 0.4, 1.15, 12);
  addTree(THREE, props, materials, 20.0, 0.35, 0.9, 88);
  addTree(THREE, props, materials, 24.0, 0.35, 1.3, 39);

  const poleMaterial = materials.wood;
  for (const x of [-18, 15]) {
    addBox(THREE, props, poleMaterial, x, 2.4, -2.4, 0.12, 4.8, 0.12);
    addBox(THREE, props, materials.dark, x, 4.65, -2.35, 1.0, 0.10, 0.12);
  }

  addBarbedWire(THREE, props, -8.2, -4.9, 0.56, 0.46);
  addBarbedWire(THREE, props, 8.5, 12.3, 0.53, 0.46);

  // Small crates and an ammunition box share a material language with the map.
  for (const [x, y, scale] of [[-6.0, 0.2, 1], [11.0, 0.2, 0.82], [13.0, 0.2, 0.66]]) {
    const crate = new THREE.Group();
    crate.position.set(x, y, 0.4);
    props.add(crate);
    addBox(THREE, crate, materials.wood, 0, 0.42 * scale, 0, 0.82 * scale, 0.84 * scale, 0.64 * scale);
    addBox(THREE, crate, materials.dark, 0, 0.42 * scale, 0.34 * scale, 0.54 * scale, 0.07 * scale, 0.025, false);
  }

  return { props, materials };
}

export function createLegacyCombatSprites(THREE, scene, primitives) {
  const sprites = [];

  // Existing sprite art is intentionally retained: it is not redrawn or resized
  // to a 64x64 template. Three.js only presents the existing art as a scene plane.
  const addPerson = (faction, role, weapon, x, scale = 1) => {
    const canvas = primitives.soldierSprite(faction, weapon, "s", false, 1, 0, role);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.magFilter = THREE.NearestFilter;
    texture.minFilter = THREE.NearestFilter;
    texture.generateMipmaps = false;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture, transparent: true, alphaTest: 0.06, depthWrite: false, toneMapped: false
    }));
    sprite.center.set(0.5, 0);
    sprite.scale.set(2.55 * scale, 2.1 * scale, 1);
    sprite.position.set(x, 0.18, 0.72 + sprites.length * 0.01);
    sprite.renderOrder = 20;
    scene.add(sprite);
    sprites.push(sprite);
  };

  addPerson("ua", "rifle", "ak", -4.6, 1.05);
  addPerson("ua", "mg", "pkm", -2.1, 0.98);
  addPerson("ua", "rpg", "rpg", 0.3, 0.98);
  addPerson("ru", "assault", "ak", 5.0, 1.0);
  addPerson("ru", "sniper", "svd", 7.2, 0.95);

  const vehicleCanvas = primitives.vehicleSprite(primitives.VEH, "btr4", 0, false, 4, false, 0, 0);
  const vehicleTexture = new THREE.CanvasTexture(vehicleCanvas);
  vehicleTexture.colorSpace = THREE.SRGBColorSpace;
  vehicleTexture.magFilter = THREE.NearestFilter;
  vehicleTexture.minFilter = THREE.NearestFilter;
  vehicleTexture.generateMipmaps = false;
  const vehicle = new THREE.Sprite(new THREE.SpriteMaterial({
    map: vehicleTexture, transparent: true, alphaTest: 0.04, depthWrite: false, toneMapped: false
  }));
  vehicle.center.set(0.5, 0);
  vehicle.scale.set(5.1, 1.7, 1);
  vehicle.position.set(11.1, 0.16, 0.62);
  vehicle.renderOrder = 18;
  scene.add(vehicle);
  sprites.push(vehicle);

  const heliCanvas = primitives.helicopterSprite(0, false, 3);
  const heliTexture = new THREE.CanvasTexture(heliCanvas);
  heliTexture.colorSpace = THREE.SRGBColorSpace;
  heliTexture.magFilter = THREE.NearestFilter;
  heliTexture.minFilter = THREE.NearestFilter;
  heliTexture.generateMipmaps = false;
  const helicopter = new THREE.Sprite(new THREE.SpriteMaterial({
    map: heliTexture, transparent: true, alphaTest: 0.04, depthWrite: false, toneMapped: false
  }));
  helicopter.center.set(0.5, 0.5);
  helicopter.scale.set(6.7, 3.2, 1);
  helicopter.position.set(4.1, 8.7, 1.2);
  helicopter.renderOrder = 24;
  scene.add(helicopter);
  sprites.push(helicopter);

  return { sprites, helicopter };
}
