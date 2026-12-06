// Other people in the street (NPCs).
import { Scene, MeshBuilder, TransformNode } from "@babylonjs/core";
import type { Materials } from "./scene";

// A local resident. facing = the angle they look at until you come near.
export function createResident(scene: Scene, materials: Materials, x: number, z: number, facing: number) {
  const npc = new TransformNode("resident", scene);
  const body = MeshBuilder.CreateCapsule("resident body", { height: 1.5, radius: 0.37 }, scene);
  body.parent = npc; body.position.y = 0.9; body.material = materials.npc;
  const head = MeshBuilder.CreateSphere("resident head", { diameter: 0.5, segments: 12 }, scene);
  head.parent = npc; head.position.y = 1.8; head.material = materials.skin;
  const hat = MeshBuilder.CreateCylinder("resident hat", { height: 0.18, diameter: 0.65, tessellation: 12 }, scene);
  hat.parent = npc; hat.position.y = 2.08; hat.material = materials.dark;
  const nose = MeshBuilder.CreateSphere("resident nose", { diameter: 0.1, segments: 6 }, scene);
  nose.parent = npc; nose.position.set(0, 1.78, 0.25); nose.material = materials.skin;
  npc.position.set(x, 0, z);
  npc.rotation.y = facing;
  return npc;
}
