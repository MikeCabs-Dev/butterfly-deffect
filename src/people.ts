// Other people in the street (NPCs).
import { Scene, MeshBuilder, TransformNode } from "@babylonjs/core";
import type { Materials } from "./scene";

// A local resident. facing = the angle they look at until you come near.
export function createResident(scene: Scene, materials: Materials, x: number, z: number, facing: number) {
  const npc = new TransformNode("resident", scene);
  const body = MeshBuilder.CreateCapsule("resident body", { height: 1.5, radius: 0.37 }, scene);
  body.parent = npc; body.position.y = 0.9; body.material = materials.npc;
  // The head, hat and nose turn together, so the resident can look around.
  const headGroup = new TransformNode("resident head group", scene);
  headGroup.parent = npc;
  const head = MeshBuilder.CreateSphere("resident head", { diameter: 0.5, segments: 12 }, scene);
  head.parent = headGroup; head.position.y = 1.8; head.material = materials.skin;
  const hat = MeshBuilder.CreateCylinder("resident hat", { height: 0.18, diameter: 0.65, tessellation: 12 }, scene);
  hat.parent = headGroup; hat.position.y = 2.08; hat.material = materials.dark;
  const nose = MeshBuilder.CreateSphere("resident nose", { diameter: 0.1, segments: 6 }, scene);
  nose.parent = headGroup; nose.position.set(0, 1.78, 0.25); nose.material = materials.skin;
  npc.position.set(x, 0, z);
  npc.rotation.y = facing;
  return { root: npc, body, headGroup };
}

// Idle life for a person standing in the street: breathing, and glancing up and down the street.
// attentive = the player is close, so they look straight at them instead.
export function animateIdlePerson(person: { body: TransformNode; headGroup: TransformNode }, dt: number, time: number, attentive: boolean, seed = 0) {
  const t = time + seed;
  person.body.scaling.y = 1 + Math.sin(t * 1.9) * 0.016;
  // Two slow waves mixed together, so the glances don't look mechanical.
  const glance = attentive ? 0 : Math.sin(t * 0.45) * Math.sin(t * 0.17 + 1) * 0.9;
  person.headGroup.rotation.y += (glance - person.headGroup.rotation.y) * Math.min(1, dt * 3);
}
