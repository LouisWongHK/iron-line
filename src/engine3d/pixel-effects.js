import * as THREE from "three";
import { seeded } from "./pixel-materials.js";

/**
 * Whole-pixel particle pools. The emitter is deterministic and shares one wind
 * field; smoke grows as lobes, while sparks and debris travel as discrete marks.
 */
export class PixelEffects {
  constructor(scene, options = {}) {
    this.scene = scene;
    this.maxParticles = options.maxParticles || 360;
    this.random = seeded(options.seed || 4701);
    this.particles = [];
    this.lights = [];
    this.clock = 0;
    this.wind = 0;
    this.dummy = new THREE.Object3D();
    this.color = new THREE.Color();

    this.smokeMesh = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(0.18, 0),
      new THREE.MeshStandardMaterial({
        color: "#ffffff",
        roughness: 1,
        flatShading: true,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
      }),
      this.maxParticles
    );
    this.smokeMesh.name = "pixelcore-smoke-lobes";
    this.smokeMesh.frustumCulled = false;
    this.smokeMesh.renderOrder = 12;
    scene.add(this.smokeMesh);

    this.dustMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.13, 0.13, 0.13),
      new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, flatShading: true }),
      this.maxParticles
    );
    this.dustMesh.name = "pixelcore-dust-and-debris";
    this.dustMesh.frustumCulled = false;
    scene.add(this.dustMesh);

    this.sparkMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.075, 0.075, 0.075),
      new THREE.MeshBasicMaterial({ color: "#fff1b4" }),
      this.maxParticles
    );
    this.sparkMesh.name = "pixelcore-embers";
    this.sparkMesh.frustumCulled = false;
    this.sparkMesh.renderOrder = 14;
    scene.add(this.sparkMesh);
  }

  #rand(min, max) {
    return min + this.random() * (max - min);
  }

  #push(type, x, y, z, vx, vy, life, size, color) {
    if (this.particles.length >= this.maxParticles * 3) this.particles.shift();
    this.particles.push({
      type, x, y, z, vx, vy, age: 0, life, size, color,
      rotation: this.#rand(-0.8, 0.8),
      spin: this.#rand(-2.0, 2.0)
    });
  }

  burst(x, y, kind = "impact", scale = 1) {
    const factor = Math.max(0.25, Math.min(3.5, scale));
    const explosive = kind === "explosion" || kind === "heavy";
    const count = explosive ? 34 : kind === "muzzle" ? 8 : 13;

    for (let i = 0; i < count; i++) {
      const angle = this.#rand(-Math.PI * 0.92, Math.PI * 0.92);
      const speed = this.#rand(explosive ? 1.4 : 0.7, explosive ? 5.4 : 2.4) * factor;
      const hot = i < Math.floor(count * (explosive ? 0.42 : 0.26));
      this.#push(
        hot ? "spark" : "dust",
        x + this.#rand(-0.22, 0.22),
        y + this.#rand(0.0, 0.42),
        0.95 + this.#rand(0, 0.35),
        Math.cos(angle) * speed,
        Math.abs(Math.sin(angle)) * speed + this.#rand(0.2, 1.6),
        hot ? this.#rand(0.22, 0.52) : this.#rand(0.42, 1.15),
        this.#rand(0.07, 0.19) * factor,
        hot ? (i % 2 ? "#ffbc69" : "#f6e2a7") : (i % 3 ? "#82715a" : "#b29b70")
      );
    }

    const puffs = explosive ? 15 : 5;
    for (let i = 0; i < puffs; i++) {
      this.#push(
        "smoke",
        x + this.#rand(-0.62, 0.62) * factor,
        y + this.#rand(0.05, 0.72) * factor,
        0.42 + i * 0.004,
        this.#rand(-0.42, 0.42),
        this.#rand(0.28, 0.90) * factor,
        this.#rand(0.95, 2.0) * factor,
        this.#rand(0.19, 0.37) * factor,
        i % 3 ? "#756d5f" : "#8a8070"
      );
    }

    if (explosive || kind === "muzzle") {
      const light = new THREE.PointLight(explosive ? "#ffb35f" : "#ffe3a1",
        explosive ? 7.5 * factor : 2.8, explosive ? 8.5 * factor : 3.0, 2);
      light.position.set(x, y + 0.55, 2.2);
      this.scene.add(light);
      this.lights.push({ light, life: explosive ? 0.46 : 0.12, maxLife: explosive ? 0.46 : 0.12 });
    }
  }

  step(dt = 1 / 60) {
    this.clock += dt;
    this.wind = Math.sin(this.clock * 0.43) * 0.13 + Math.sin(this.clock * 0.17) * 0.06;

    const active = [];
    for (const p of this.particles) {
      p.age += dt;
      if (p.age >= p.life) continue;
      if (p.type === "smoke") {
        p.vx += this.wind * dt * 0.26;
        p.vx *= 0.994;
        p.vy *= 0.997;
        p.size += dt * 0.16;
      } else {
        p.vx += this.wind * dt * 0.5;
        p.vy -= (p.type === "spark" ? 7.0 : 3.8) * dt;
        p.vx *= p.type === "spark" ? 0.986 : 0.975;
        p.vy *= 0.992;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.spin * dt;
      if (p.y < 0.06) {
        p.y = 0.06;
        p.vy *= -0.16;
        p.vx *= 0.62;
      }
      active.push(p);
    }
    this.particles = active;

    const counters = { smoke: 0, dust: 0, spark: 0 };
    const meshes = { smoke: this.smokeMesh, dust: this.dustMesh, spark: this.sparkMesh };
    for (const mesh of Object.values(meshes)) mesh.count = 0;

    for (const p of this.particles) {
      const mesh = meshes[p.type];
      const index = counters[p.type]++;
      if (index >= this.maxParticles) continue;

      this.dummy.position.set(p.x, p.y, p.z);
      this.dummy.rotation.set(0, 0, p.rotation);
      const fade = Math.max(0.001, 1 - p.age / p.life);
      const scale = p.type === "smoke" ? p.size * (0.55 + fade * 0.45) : p.size * fade;
      this.dummy.scale.set(scale * (p.type === "smoke" ? 1.4 : 1), scale, scale);
      this.dummy.updateMatrix();
      mesh.setMatrixAt(index, this.dummy.matrix);
      this.color.set(p.color);
      if (p.type === "smoke") this.color.multiplyScalar(0.76 + fade * 0.24);
      mesh.setColorAt(index, this.color);
      mesh.count = index + 1;
    }

    for (const mesh of Object.values(meshes)) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }

    const remainingLights = [];
    for (const item of this.lights) {
      item.life -= dt;
      if (item.life <= 0) {
        this.scene.remove(item.light);
        item.light.dispose?.();
      } else {
        item.light.intensity = item.life / item.maxLife * (item.maxLife > 0.2 ? 7.5 : 2.8);
        remainingLights.push(item);
      }
    }
    this.lights = remainingLights;
  }

  stats() {
    return {
      particles: this.particles.length,
      smoke: this.particles.filter(p => p.type === "smoke").length,
      embers: this.particles.filter(p => p.type === "spark").length,
      liveLights: this.lights.length
    };
  }

  dispose() {
    for (const item of this.lights) this.scene.remove(item.light);
    this.scene.remove(this.smokeMesh, this.dustMesh, this.sparkMesh);
    this.smokeMesh.geometry.dispose();
    this.smokeMesh.material.dispose();
    this.dustMesh.geometry.dispose();
    this.dustMesh.material.dispose();
    this.sparkMesh.geometry.dispose();
    this.sparkMesh.material.dispose();
  }
}
