// Other people (NPCs).
import { Scene, MeshBuilder, TransformNode, StandardMaterial } from "@babylonjs/core";
import type { Materials } from "./scene";

export type PersonLook = {
  name: string;               // used for the mesh names, e.g. "resident"
  coat: StandardMaterial;     // body colour
  hat: boolean | "cap" | "helmet"; // true = a hat, "cap" = a flat cap, "helmet" = a constable's helmet, false = bare-headed
  hatColour?: StandardMaterial;    // default: dark
  sleeves?: StandardMaterial; // shirt sleeves (arms) in a different colour, e.g. a clerk in a waistcoat
  size?: number;              // 1 = normal height; 1.06 = a bit taller, 0.94 = a bit shorter
  build?: number;             // 1 = normal; 1.15 = stout, 0.85 = slight
  beard?: StandardMaterial;   // a beard in this colour
  tray?: StandardMaterial;    // carries a tray in front (e.g. matches for sale)
};

// A person standing still. facing = the angle they look at until you come near.
export function createPerson(scene: Scene, materials: Materials, look: PersonLook, x: number, z: number, facing: number) {
  const npc = new TransformNode(look.name, scene);
  const body = MeshBuilder.CreateCapsule(`${look.name} body`, { height: 1.5, radius: 0.37 }, scene);
  body.parent = npc; body.position.y = 0.9; body.material = look.coat;
  body.scaling.x = body.scaling.z = look.build ?? 1;
  if (look.tray) {
    const tray = MeshBuilder.CreateBox(`${look.name} tray`, { width: 0.5, height: 0.06, depth: 0.3 }, scene);
    tray.parent = npc; tray.position.set(0, 1.0, 0.45); tray.material = look.tray;
  }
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
  const hatColour = look.hatColour ?? materials.dark;
  if (look.hat === "helmet") {
    // A tall rounded helmet, narrower at the top.
    const helmet = MeshBuilder.CreateCylinder(`${look.name} helmet`, { height: 0.42, diameterTop: 0.3, diameterBottom: 0.54, tessellation: 12 }, scene);
    helmet.parent = headGroup; helmet.position.y = 2.12; helmet.material = hatColour;
  } else if (look.hat === "cap") {
    // A flat cap, pulled a little forward.
    const cap = MeshBuilder.CreateCylinder(`${look.name} cap`, { height: 0.1, diameter: 0.56, tessellation: 12 }, scene);
    cap.parent = headGroup; cap.position.set(0, 2.02, 0.05); cap.rotation.x = 0.12; cap.material = hatColour;
  } else if (look.hat) {
    const hat = MeshBuilder.CreateCylinder(`${look.name} hat`, { height: 0.18, diameter: 0.65, tessellation: 12 }, scene);
    hat.parent = headGroup; hat.position.y = 2.08; hat.material = hatColour;
  } else {
    const hair = MeshBuilder.CreateSphere(`${look.name} hair`, { diameter: 0.52, segments: 10, slice: 0.5 }, scene);
    hair.parent = headGroup; hair.position.set(0, 1.84, -0.02); hair.material = materials.dark;
  }
  const nose = MeshBuilder.CreateSphere(`${look.name} nose`, { diameter: 0.1, segments: 6 }, scene);
  nose.parent = headGroup; nose.position.set(0, 1.78, 0.25); nose.material = materials.skin;
  if (look.beard) {
    const beard = MeshBuilder.CreateSphere(`${look.name} beard`, { diameter: 0.34, segments: 8 }, scene);
    beard.parent = headGroup; beard.position.set(0, 1.62, 0.13); beard.scaling.y = 0.8; beard.material = look.beard;
  }
  npc.position.set(x, 0, z);
  npc.rotation.y = facing;
  npc.scaling.setAll(look.size ?? 1);
  return { root: npc, body, headGroup };
}
export type Person = ReturnType<typeof createPerson>;

// The local resident in the street.
export const createResident = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "resident", coat: materials.npc, hat: true }, x, z, facing);

// Thomas Pike, the Gazette's clerk: waistcoat, shirt sleeves, no hat.
export const createClerk = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "clerk", coat: materials.waistcoat, sleeves: materials.shirt, hat: false }, x, z, facing);

// Mrs. Dorcas Pell, the landlady: a plum dress, a little shorter.
export const createLandlady = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "landlady", coat: materials.dress, sleeves: materials.dress, hat: false, size: 0.94 }, x, z, facing);

// Edmund Hale: a worn overcoat, tall.
export const createHale = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "hale", coat: materials.overcoat, sleeves: materials.overcoat, hat: false, size: 1.06 }, x, z, facing);

// Sam Oakley, the Red Lion's barman: a long apron over shirt sleeves, big.
export const createBarman = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "barman", coat: materials.apron, sleeves: materials.shirt, hat: false, size: 1.08 }, x, z, facing);

// A docker drinking at a table: a brown jacket, his cap still on.
export const createDocker = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "docker", coat: materials.jacket, sleeves: materials.jacket, hat: true, size: 1.02 }, x, z, facing);

// A woman at the bar in a green shawl, small.
export const createGossip = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "gossip", coat: materials.shawl, hat: false, size: 0.9 }, x, z, facing);

// ---- Street people ----
// A costermonger (fruit seller): a mustard jacket, flat cap, stout.
export const createCostermonger = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "costermonger", coat: materials.costerJacket, sleeves: materials.costerJacket, hat: "cap", size: 0.97, build: 1.15 }, x, z, facing);

// A constable on his rounds: dark blue uniform and helmet, tall.
export const createConstable = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "constable", coat: materials.uniform, sleeves: materials.uniform, hat: "helmet", hatColour: materials.uniform, size: 1.1 }, x, z, facing);

// Nell, a match girl: a brown shawl, small and slight, with a tray of matches.
export const createMatchGirl = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "nell", coat: materials.brownShawl, hat: false, size: 0.8, build: 0.85, tray: materials.wood }, x, z, facing);

// An old sailor: a navy pea coat, cap and a grey beard.
export const createSailor = (scene: Scene, materials: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, materials, { name: "sailor", coat: materials.peaCoat, sleeves: materials.peaCoat, hat: "cap", hatColour: materials.peaCoat, size: 0.95, build: 1.05, beard: materials.greyHair }, x, z, facing);

// Someone walking slowly back and forth between two points (e.g. a constable on his rounds).
// They stop and turn to you when you're close, and walk on when you leave.
// obstacle = their collision circle, kept in step with them.
export function createPatrol(person: Person, from: { x: number; z: number }, to: { x: number; z: number }, obstacle: { x: number; z: number }) {
  const SPEED = 1.0; // metres per second: an unhurried walk
  let target = to;
  let walked = 0;
  return function update(dt: number, playerNear: boolean) {
    const pos = person.root.position;
    if (!playerNear) {
      const dx = target.x - pos.x, dz = target.z - pos.z, d = Math.hypot(dx, dz);
      if (d < 0.05) target = target === to ? from : to; // turn round at each end
      else {
        const step = Math.min(d, SPEED * dt);
        pos.x += (dx / d) * step; pos.z += (dz / d) * step;
        walked += step;
        person.root.rotation.y = Math.atan2(dx, dz);
      }
    }
    // A slight bob while walking.
    person.body.position.y = 0.9 + (playerNear ? 0 : Math.abs(Math.sin(walked * 3.2)) * 0.035);
    obstacle.x = pos.x; obstacle.z = pos.z;
  };
}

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
