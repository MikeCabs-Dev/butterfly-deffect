// The inside of the East London Gazette newspaper office: one small room.
// It's built far away from the street (100 m down the z axis), out of sight, and the player is moved
// there when they go through the door. Inside positions below are relative to the room's centre.
import { Scene, Vector3, Color3, Mesh, MeshBuilder, StandardMaterial, PointLight } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Rect } from "./areas";
import { mergeByMaterial } from "./world";

const OFFSET_Z = 100;            // where the room is, out of sight of the street
const HALF_W = 5, HALF_D = 3.5;  // the room is 10 m wide (x) and 7 m deep (z)
const HEIGHT = 3.2;

export function buildGazetteOffice(scene: Scene, materials: Materials) {
  const at = (x: number, z: number) => new Vector3(x, 0, z + OFFSET_Z);
  const meshes: Mesh[] = [];
  const blocks: Rect[] = [];
  function box(name: string, x: number, y: number, z: number, w: number, h: number, d: number, m: StandardMaterial, rotY = 0) {
    const mesh = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    mesh.position.set(x, y, z + OFFSET_Z);
    mesh.rotation.y = rotY;
    mesh.material = m;
    meshes.push(mesh);
    return mesh;
  }
  // Furniture you bump into (x/z rectangle, inside coordinates).
  const block = (minX: number, maxX: number, minZ: number, maxZ: number) =>
    blocks.push({ minX, maxX, minZ: minZ + OFFSET_Z, maxZ: maxZ + OFFSET_Z });

  // ---- Room shell ----
  // The walls, floor and ceiling are one-sided (visible only from inside). If the camera is squeezed behind a
  // wall in a tight spot, it simply sees through it into the room instead of seeing a blank wall.
  // facing = which way the visible side points (an angle around the vertical axis).
  function panel(name: string, x: number, y: number, z: number, w: number, h: number, facing: number, m: StandardMaterial) {
    const mesh = MeshBuilder.CreatePlane(name, { width: w, height: h }, scene);
    mesh.position.set(x, y, z + OFFSET_Z);
    mesh.rotation.y = facing;
    mesh.material = m;
    meshes.push(mesh);
    return mesh;
  }
  const floor = MeshBuilder.CreateGround("office floor", { width: 2 * HALF_W, height: 2 * HALF_D }, scene);
  floor.position.set(0, 0, OFFSET_Z); floor.material = materials.floorboards; meshes.push(floor);
  const ceiling = panel("office ceiling", 0, HEIGHT, 0, 2 * HALF_W, 2 * HALF_D, 0, materials.ceiling);
  ceiling.rotation.x = -Math.PI / 2; // visible side facing down
  panel("north wall", 0, HEIGHT / 2, HALF_D, 2 * HALF_W, HEIGHT, 0, materials.wallpaper);
  panel("south wall", 0, HEIGHT / 2, -HALF_D, 2 * HALF_W, HEIGHT, Math.PI, materials.wallpaper);
  panel("east wall", HALF_W, HEIGHT / 2, 0, 2 * HALF_D, HEIGHT, Math.PI / 2, materials.wallpaper);
  // West wall, with the street door in the middle (1.1 m wide, 2.2 m high).
  const sideLength = HALF_D - 0.55;
  panel("west wall left", -HALF_W, HEIGHT / 2, -(0.55 + sideLength / 2), sideLength, HEIGHT, -Math.PI / 2, materials.wallpaper);
  panel("west wall right", -HALF_W, HEIGHT / 2, 0.55 + sideLength / 2, sideLength, HEIGHT, -Math.PI / 2, materials.wallpaper);
  panel("west wall above door", -HALF_W, 2.2 + (HEIGHT - 2.2) / 2, 0, 1.1, HEIGHT - 2.2, -Math.PI / 2, materials.wallpaper);
  panel("street door", -HALF_W + 0.01, 1.1, 0, 1.1, 2.2, -Math.PI / 2, materials.brick2);
  box("door frame top", -HALF_W + 0.02, 2.25, 0, 0.08, 0.12, 1.3, materials.dark);
  box("door frame left", -HALF_W + 0.02, 1.1, -0.6, 0.08, 2.2, 0.1, materials.dark);
  box("door frame right", -HALF_W + 0.02, 1.1, 0.6, 0.08, 2.2, 0.1, materials.dark);
  box("skirting", 0, 0.08, HALF_D - 0.02, 2 * HALF_W, 0.16, 0.04, materials.dark);

  // ---- Editor's desk, chair and papers ----
  box("desk top", 1.2, 0.76, -1.2, 1.8, 0.08, 0.9, materials.wood);
  box("desk left drawers", 0.55, 0.36, -1.2, 0.45, 0.72, 0.8, materials.wood);
  box("desk right drawers", 1.85, 0.36, -1.2, 0.45, 0.72, 0.8, materials.wood);
  block(0.3, 2.1, -1.65, -0.75);
  box("chair seat", 1.2, 0.46, -2.1, 0.5, 0.06, 0.5, materials.dark);
  box("chair back", 1.2, 0.8, -2.33, 0.5, 0.62, 0.05, materials.dark);
  box("chair legs", 1.2, 0.22, -2.1, 0.42, 0.44, 0.42, materials.dark);
  block(0.95, 1.45, -2.4, -1.85);
  box("papers", 0.75, 0.81, -1.25, 0.42, 0.02, 0.3, materials.paper, 0.2);
  box("papers", 0.8, 0.83, -1.3, 0.4, 0.02, 0.3, materials.paper, -0.15);
  box("editor's note", 1.45, 0.81, -0.95, 0.24, 0.015, 0.17, materials.paper, 0.35);
  box("inkwell", 1.85, 0.84, -1.35, 0.09, 0.08, 0.09, materials.dark);

  // ---- Bookshelves on the east wall ----
  box("bookshelf", HALF_W - 0.25, 1.2, 0, 0.45, 2.4, 3, materials.dark);
  const bookColours = [materials.brick, materials.paper, materials.npc, materials.coat, materials.plaster];
  for (let shelf = 0; shelf < 4; shelf++) {
    for (let i = 0; i < 6; i++) {
      const height = 0.32 + ((shelf + i) % 3) * 0.05;
      box("books", HALF_W - 0.5, 0.3 + shelf * 0.55 + height / 2, -1.2 + i * 0.48, 0.06, height, 0.4, bookColours[(shelf * 2 + i) % bookColours.length]);
    }
  }
  block(HALF_W - 0.5, HALF_W, -1.5, 1.5);

  // ---- Filing cabinet, counter with stacks of newspapers, a framed front page ----
  box("filing cabinet", -HALF_W + 0.45, 0.65, HALF_D - 0.4, 0.7, 1.3, 0.6, materials.dark);
  block(-HALF_W, -HALF_W + 0.8, HALF_D - 0.7, HALF_D);
  box("counter", -0.5, 0.45, HALF_D - 0.4, 2.4, 0.9, 0.7, materials.wood);
  for (let i = 0; i < 4; i++) box("newspaper stack", -1.4 + i * 0.6, 0.9 + 0.06 + (i % 2) * 0.04, HALF_D - 0.4, 0.45, 0.12 + (i % 2) * 0.08, 0.32, materials.paper, i * 0.1);
  block(-1.7, 0.7, HALF_D - 0.75, HALF_D);
  box("frame", -1.5, 1.75, -HALF_D + 0.03, 1.1, 0.8, 0.05, materials.dark);
  box("framed front page", -1.5, 1.75, -HALF_D + 0.06, 0.95, 0.65, 0.02, materials.paper);

  // ---- Hanging lamp over the desk, with a warm light ----
  const cord = MeshBuilder.CreateCylinder("lamp cord", { height: 0.7, diameter: 0.03 }, scene);
  cord.position.set(1.2, HEIGHT - 0.35, -1.2 + OFFSET_Z); cord.material = materials.dark; meshes.push(cord);
  box("hanging lamp", 1.2, HEIGHT - 0.85, -1.2, 0.36, 0.34, 0.36, materials.lamp);
  const lamp = new PointLight("office lamp", new Vector3(1.2, HEIGHT - 1.0, -1.2 + OFFSET_Z), scene);
  lamp.diffuse = new Color3(1, 0.78, 0.5);
  lamp.specular = new Color3(0.2, 0.15, 0.1);
  lamp.intensity = 1.1;
  lamp.range = 10;
  lamp.setEnabled(false); // only on while you're inside (see Area.lights)

  mergeByMaterial(meshes, "gazette office");

  const area: Area = {
    name: "gazette office",
    location: "THE EAST LONDON GAZETTE · 1888",
    walls: { minX: -HALF_W, maxX: HALF_W, minZ: -HALF_D + OFFSET_Z, maxZ: HALF_D + OFFSET_Z },
    obstacles: [],
    blocks,
    floorHeight: () => 0,
    camera: { minX: -HALF_W + 0.25, maxX: HALF_W - 0.25, minZ: -HALF_D + 0.25 + OFFSET_Z, maxZ: HALF_D - 0.25 + OFFSET_Z, maxY: HEIGHT - 0.3 },
    ambient: 0.4,
    sun: false,
    lights: [lamp]
  };

  return {
    area,
    entrance: at(-HALF_W + 3, 0),    // where you appear when you come in (room for the camera behind you)
    exitDoor: at(-HALF_W + 0.5, 0),  // stand here to leave
    notePosition: at(1.45, -0.45),   // stand in front of the desk to read the note
    // Turns a position inside the room into a world position (used to place the clerk).
    at
  };
}
