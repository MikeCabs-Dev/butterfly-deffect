// Other people (NPCs).
import { Scene, MeshBuilder, TransformNode, StandardMaterial } from "@babylonjs/core";
import type { Materials } from "./scene";

export type PersonLook = {
  name: string;               // used for the mesh names, e.g. "resident"
  coat: StandardMaterial;     // body colour
  hat: boolean;               // a hat outdoors; bare-headed indoors
  sleeves?: StandardMaterial; // shirt sleeves (arms) in a different colour, e.g. a clerk in a waistcoat
};

// A person standing still. facing = the angle they look at until you come near.
export function createPerson(scene: Scene, materials: Materials, look: PersonLook, x: number, z: number, facing: number) {
  const npc = new TransformNode(look.name, scene);
  const body = MeshBuilder.CreateCapsule(`${look.name} body`, { height: 1.5, radius: 0.37 }, scene);
  body.parent = npc; body.position.y = 0.9; body.material = look.coat;
  if (look.sleeves) {
    // Two arms hanging down the sides.
    for (const side of [-1, 1]) {
      const arm = MeshBuilder.CreateCapsule(`${look.name} arm`, { height: 0.75, radius: 0.09 }, scene);
      arm.parent = body; arm.position.set(side * 0.4, 0.05, 0); arm.material = look.sleeves;
    }
  }
  // The head (with hat and nose) turns on its own, so the person can look around.
  const headGroup = new TransformNode(`${look.name} head group`, scene);
  headGroup.parent = npc;
  const head = MeshBuilder.CreateSphere(`${look.name} head`, { diameter: 0.5, segments: 12 }, scene);
  head.parent = headGroup; head.position.y = 1.8; head.material = materials.skin;
  if (look.hat) {
    const hat = MeshBuilder.CreateCylinder(`${look.name} hat`, { height: 0.18, diameter: 0.65, tessellation: 12 }, scene);
    hat.parent = headGroup; hat.position.y = 2.08; hat.material = materials.dark;
  } else {
    const hair = MeshBuilder.CreateSphere(`${look.name} hair`, { diameter: 0.52, segments: 10, slice: 0.5 }, scene);
    hair.parent = headGroup; hair.position.set(0, 1.84, -0.02); hair.material = materials.dark;
  }
  const nose = MeshBuilder.CreateSphere(`${look.name} nose`, { diameter: 0.1, segments: 6 }, scene);
  nose.parent = headGroup; nose.position.set(0, 1.78, 0.25); nose.material = materials.skin;
  npc.position.set(x, 0, z);
  npc.rotation.y = facing;
  return { root: npc, body, headGroup };
}
export type Person = ReturnType<typeof createPerson>;

// The local resident in the street.
export const createResident = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "resident", coat: materials.npc, hat: true }, x, z, facing);

// Thomas Pike, the Gazette's clerk: waistcoat, shirt sleeves, no hat.
export const createClerk = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "clerk", coat: materials.waistcoat, sleeves: materials.shirt, hat: false }, x, z, facing);

// Idle life for a person standing still: breathing, and glancing around.
// attentive = the player is close, so they look straight at them instead.
// seed = shifts the timing, so two people don't move in step.
export function animateIdlePerson(person: { body: TransformNode; headGroup: TransformNode }, dt: number, time: number, attentive: boolean, seed = 0) {
  const t = time + seed;
  person.body.scaling.y = 1 + Math.sin(t * 1.9) * 0.016;
  // Two slow waves mixed together, so the glances don't look mechanical.
  const glance = attentive ? 0 : Math.sin(t * 0.45) * Math.sin(t * 0.17 + 1) * 0.9;
  person.headGroup.rotation.y += (glance - person.headGroup.rotation.y) * Math.min(1, dt * 3);
}
