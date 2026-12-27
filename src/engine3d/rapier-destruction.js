/**
 * Rapier2D destructible cover bridge for IRON LINE's side-view battlefield.
 * The scene is still drawn in Three.js; Rapier owns rigid-body motion and contact.
 */
export class RapierDestruction {
  constructor(THREE, RAPIER, scene, options = {}) {
    this.THREE = THREE;
    this.RAPIER = RAPIER;
    this.scene = scene;
    this.onImpact = options.onImpact || (() => {});
    this.world = new RAPIER.World({ x: 0, y: options.gravity ?? -12.5 });
    this.world.timestep = 1 / 60;
    this.events = new RAPIER.EventQueue(true);
    this.parts = [];
    this.colliderParts = new Map();
    this.collisions = 0;
    this.ground = this.#createGround();
    this.cover = [];
    this.#buildCover(options.coverX ?? 1.65, options.coverColumns ?? 15, options.coverRows ?? 3);
  }

  #createGround() {
    const body = this.world.createRigidBody(this.RAPIER.RigidBodyDesc.fixed().setTranslation(0, -0.14));
    const collider = this.world.createCollider(
      this.RAPIER.ColliderDesc.cuboid(34, 0.14).setFriction(0.92).setRestitution(0.02),
      body
    );
    return { body, collider };
  }

  #buildCover(centerX, columns, rows) {
    const { THREE, RAPIER, scene } = this;
    const sharedGeometry = new THREE.SphereGeometry(0.32, 7, 5);
    const sharedMaterial = new THREE.MeshStandardMaterial({
      color: "#b09a6b",
      roughness: 1,
      flatShading: true
    });

    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const x = centerX + (column - (columns - 1) / 2) * 0.60 + (row % 2) * 0.28;
        const y = 0.23 + row * 0.34;
        const mesh = new THREE.Mesh(sharedGeometry, sharedMaterial);
        mesh.position.set(x, y, 0.32 + row * 0.015);
        mesh.scale.set(1.08, 0.62, 0.70);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        scene.add(mesh);

        const body = this.world.createRigidBody(
          RAPIER.RigidBodyDesc.fixed().setTranslation(x, y).setCanSleep(true)
        );
        const collider = this.world.createCollider(
          RAPIER.ColliderDesc.cuboid(0.31, 0.18)
            .setDensity(1.8)
            .setFriction(0.88)
            .setRestitution(0.04)
            .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
          body
        );

        const part = {
          mesh, body, collider, x, y, z: mesh.position.z,
          health: 46, maxHealth: 46, broken: false,
          originalScale: mesh.scale.clone()
        };
        this.parts.push(part);
        this.cover.push(part);
        this.colliderParts.set(collider.handle, part);
      }
    }
  }

  damageAt(x, y, radius, energy, impulseScale = 0.055) {
    let fractured = 0;
    let damaged = 0;
    for (const part of this.parts) {
      if (!part.mesh.visible) continue;
      const dx = part.x - x;
      const dy = part.y - y;
      const distance = Math.hypot(dx, dy);
      if (distance > radius) continue;

      const falloff = Math.max(0, 1 - distance / radius);
      const force = energy * falloff;
      if (force < 1.0) continue;
      part.health = Math.max(0, part.health - force);
      damaged++;

      if (!part.broken && part.health <= 0) {
        part.broken = true;
        fractured++;
        part.body.setBodyType(this.RAPIER.RigidBodyType.Dynamic, true);
        part.body.wakeUp();

        const length = Math.max(0.001, distance);
        const directionX = dx / length;
        const directionY = dy / length;
        const impulse = force * impulseScale;
        part.body.applyImpulse({
          x: directionX * impulse,
          y: Math.max(0.18, directionY * impulse + impulse * 0.55)
        }, true);
        part.body.applyTorqueImpulse((directionX < 0 ? -1 : 1) * impulse * 0.07, true);
      }
    }

    return { damaged, fractured };
  }

  step(dt = 1 / 60) {
    this.world.timestep = dt;
    this.world.step(this.events);

    this.events.drainCollisionEvents((handleA, handleB, started) => {
      if (!started) return;
      const a = this.colliderParts.get(handleA);
      const b = this.colliderParts.get(handleB);
      if (!a?.broken && !b?.broken) return;
      this.collisions++;
      const part = a?.broken ? a : b;
      if (part) this.onImpact(part.body.translation().x, part.body.translation().y, "rubble");
    });

    for (const part of this.parts) {
      if (!part.broken || !part.mesh.visible) continue;
      const position = part.body.translation();
      part.mesh.position.set(position.x, position.y, part.z);
      part.mesh.rotation.z = part.body.rotation();

      if (position.y < -7 || Math.abs(position.x) > 42) {
        part.mesh.visible = false;
        this.world.removeRigidBody(part.body);
      }
    }
  }

  reset() {
    for (const part of this.parts) {
      if (!part.mesh.visible) {
        // Recreate a removed body before returning the cover to its original state.
        part.body = this.world.createRigidBody(
          this.RAPIER.RigidBodyDesc.fixed().setTranslation(part.x, part.y)
        );
        part.collider = this.world.createCollider(
          this.RAPIER.ColliderDesc.cuboid(0.31, 0.18)
            .setDensity(1.8).setFriction(0.88).setRestitution(0.04)
            .setActiveEvents(this.RAPIER.ActiveEvents.COLLISION_EVENTS),
          part.body
        );
        this.colliderParts.set(part.collider.handle, part);
      } else {
        part.body.setBodyType(this.RAPIER.RigidBodyType.Fixed, true);
        part.body.setTranslation({ x: part.x, y: part.y }, true);
        part.body.setRotation(0, true);
        part.body.setLinvel({ x: 0, y: 0 }, true);
        part.body.setAngvel(0, true);
      }
      part.mesh.visible = true;
      part.mesh.position.set(part.x, part.y, part.z);
      part.mesh.rotation.z = 0;
      part.mesh.scale.copy(part.originalScale);
      part.health = part.maxHealth;
      part.broken = false;
    }
    this.collisions = 0;
  }

  stats() {
    let broken = 0;
    let dynamic = 0;
    let hidden = 0;
    for (const part of this.parts) {
      if (part.broken) broken++;
      if (part.broken && part.mesh.visible) dynamic++;
      if (!part.mesh.visible) hidden++;
    }
    return { pieces: this.parts.length, broken, moving: dynamic, removed: hidden, contacts: this.collisions };
  }

  dispose() {
    this.events.free();
    this.world.free();
    const geometries = new Set(this.parts.map(part => part.mesh.geometry));
    const materials = new Set(this.parts.map(part => part.mesh.material));
    for (const part of this.parts) this.scene.remove(part.mesh);
    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
  }
}
