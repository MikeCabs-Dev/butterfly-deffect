// A recipe for indoor rooms: describe a room (size, colours, doors, lamps, furniture) and buildRoom() makes it,
// with walls, collisions, camera limits and lighting. Each room is built far from the street, out of sight,
// and the player is moved there through a door. The rooms themselves are described in interior.ts.
import { Scene, Vector3, Color3, Mesh, MeshBuilder, StandardMaterial, PointLight } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Rect } from "./areas";
import { mergeByMaterial } from "./world";

export type Side = "north" | "south" | "east" | "west";

export type RoomDoor = {
  side: Side;            // which wall it's on
  along?: number;        // position along that wall, from its middle (default 0)
  material?: StandardMaterial; // the door's colour (default: green-painted wood, like the street doors)
  arriveDistance?: number;     // how far into the room you appear when you come through it (default 3 m)
};

// Tools a room's furnish() uses. Positions are inside the room: x across, z deep, (0, 0) = the middle.
export type RoomKit = {
  // A box: centre (x, y, z), size (w, h, d). solid = you bump into its footprint.
  box: (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial,
        options?: { rotY?: number; solid?: boolean }) => Mesh;
  // An invisible rectangle you can't walk through (e.g. around a desk made of several boxes).
  block: (minX: number, maxX: number, minZ: number, maxZ: number) => void;
  // Add any other mesh (position it with at()), so it's merged with the rest of the room.
  add: (mesh: Mesh) => void;
  at: (x: number, z: number) => Vector3;
  materials: Materials;
  halfWidth: number;
  halfDepth: number;
  height: number;
};

export type RoomRecipe = {
  name: string;                    // short name, e.g. "gazette office" (used for saving)
  location: string;                // the label at the top right, e.g. "THE EAST LONDON GAZETTE · 1888"
  origin: { x: number; z: number };// where the room's middle is in the world (far from the street, apart from other rooms)
  width: number;                   // x size in metres
  depth: number;                   // z size in metres
  height: number;
  floor: StandardMaterial;
  walls: StandardMaterial;
  ceiling: StandardMaterial;
  skirting?: Side[];               // walls that get a dark skirting board
  doors: RoomDoor[];
  // Hanging lamps with a warm light; panel = a flat light panel in the ceiling with a cool white light instead (2048).
  lamps?: { x: number; z: number; intensity?: number; panel?: boolean }[];
  cold?: boolean;                  // cool white ambient light instead of warm (see scene.ts)
  ambient?: number;                // general light level inside (default 0.4)
  furnish?: (kit: RoomKit) => void;
};

// The visible side of each wall faces into the room (see panel() below).
const WALL_FACING: Record<Side, number> = { north: 0, south: Math.PI, east: Math.PI / 2, west: -Math.PI / 2 };
// Direction pointing into the room from each wall.
const INWARD: Record<Side, { x: number; z: number }> = {
  north: { x: 0, z: -1 }, south: { x: 0, z: 1 }, east: { x: -1, z: 0 }, west: { x: 1, z: 0 }
};

export function buildRoom(scene: Scene, materials: Materials, recipe: RoomRecipe) {
  const halfW = recipe.width / 2, halfD = recipe.depth / 2, height = recipe.height;
  const { x: ox, z: oz } = recipe.origin;
  const at = (x: number, z: number) => new Vector3(x + ox, 0, z + oz);
  const meshes: Mesh[] = [];
  const blocks: Rect[] = [];

  const box: RoomKit["box"] = (name, x, y, z, w, h, d, material, options = {}) => {
    const mesh = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    mesh.position.set(x + ox, y, z + oz);
    mesh.rotation.y = options.rotY ?? 0;
    mesh.material = material;
    meshes.push(mesh);
    if (options.solid) block(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
    return mesh;
  };
  const block: RoomKit["block"] = (minX, maxX, minZ, maxZ) =>
    blocks.push({ minX: minX + ox, maxX: maxX + ox, minZ: minZ + oz, maxZ: maxZ + oz });

  // Walls, floor and ceiling are one-sided (visible only from inside). If the camera is squeezed behind a wall
  // in a tight spot, it simply sees through it into the room instead of seeing a blank wall.
  // facing = which way the visible side points (an angle around the vertical axis).
  function panel(name: string, x: number, y: number, z: number, w: number, h: number, facing: number, material: StandardMaterial) {
    const mesh = MeshBuilder.CreatePlane(name, { width: w, height: h }, scene);
    mesh.position.set(x + ox, y, z + oz);
    mesh.rotation.y = facing;
    mesh.material = material;
    meshes.push(mesh);
    return mesh;
  }
  // A point on a wall: "along" from the wall's middle, "inset" metres into the room.
  function onWall(side: Side, along: number, inset: number) {
    const n = INWARD[side];
    const x = side === "east" ? halfW : side === "west" ? -halfW : along;
    const z = side === "north" ? halfD : side === "south" ? -halfD : along;
    return { x: x + n.x * inset, z: z + n.z * inset };
  }

  // ---- Shell ----
  const floor = MeshBuilder.CreateGround(`${recipe.name} floor`, { width: recipe.width, height: recipe.depth }, scene);
  floor.position.set(ox, 0, oz); floor.material = recipe.floor; meshes.push(floor);
  const ceiling = panel(`${recipe.name} ceiling`, 0, height, 0, recipe.width, recipe.depth, 0, recipe.ceiling);
  ceiling.rotation.x = -Math.PI / 2; // visible side facing down
  for (const side of ["north", "south", "east", "west"] as Side[]) {
    const length = side === "north" || side === "south" ? recipe.width : recipe.depth;
    const p = onWall(side, 0, 0);
    panel(`${side} wall`, p.x, height / 2, p.z, length, height, WALL_FACING[side], recipe.walls);
    if (recipe.skirting?.includes(side)) {
      const s = onWall(side, 0, 0.02);
      box("skirting", s.x, 0.08, s.z, length, 0.16, 0.04, materials.dark, { rotY: WALL_FACING[side] });
    }
  }

  // ---- Doors: a door panel just in front of the wall, with a dark frame (1.1 m wide, 2.2 m high) ----
  const doors = recipe.doors.map(door => {
    const along = door.along ?? 0;
    const facing = WALL_FACING[door.side];
    const p = onWall(door.side, along, 0.01);
    panel("door", p.x, 1.1, p.z, 1.1, 2.2, facing, door.material ?? materials.door);
    // The frame: boxes are long along the wall and thin into the room, then turned to match the wall.
    const frame = (alongOffset: number, y: number, w: number, h: number) => {
      const f = onWall(door.side, along + alongOffset, 0.02);
      box("door frame", f.x, y, f.z, w, h, 0.08, materials.dark, { rotY: facing });
    };
    frame(0, 2.25, 1.3, 0.12);
    frame(-0.6, 1.1, 0.1, 2.2);
    frame(0.6, 1.1, 0.1, 2.2);
    const n = INWARD[door.side];
    const use = onWall(door.side, along, 0.5);                           // stand here to use the door
    const arrive = onWall(door.side, along, door.arriveDistance ?? 3);  // where you appear coming in
    return {
      use: at(use.x, use.z),
      arrive: at(arrive.x, arrive.z),
      facing: Math.atan2(n.x, n.z) // looking into the room
    };
  });

  // ---- Hanging lamps with a warm light ----
  const lights = (recipe.lamps ?? []).map(l => {
    if (l.panel) box("light panel", l.x, height - 0.02, l.z, 1.6, 0.03, 0.5, materials.glow);
    else {
      const cord = MeshBuilder.CreateCylinder("lamp cord", { height: 0.7, diameter: 0.03 }, scene);
      cord.position.set(l.x + ox, height - 0.35, l.z + oz); cord.material = materials.dark; meshes.push(cord);
      box("hanging lamp", l.x, height - 0.85, l.z, 0.36, 0.34, 0.36, materials.lamp);
    }
    const light = new PointLight(`${recipe.name} lamp`, new Vector3(l.x + ox, height - 1.0, l.z + oz), scene);
    light.diffuse = l.panel ? new Color3(0.8, 0.9, 1) : new Color3(1, 0.7, 0.42); // cool panel light, or warm gas or oil light
    light.range = l.panel ? 9 : 7;            // falls off before the far walls, leaving darker corners
    light.specular = new Color3(0.2, 0.15, 0.1);
    light.intensity = l.intensity ?? 1.1;
    light.setEnabled(false); // only on while you're inside (see Area.lights)
    return light;
  });

  // ---- Furniture ----
  recipe.furnish?.({
    box, block, at, materials,
    add: (mesh) => { meshes.push(mesh); },
    halfWidth: halfW, halfDepth: halfD, height
  });

  // Fewer, bigger meshes draw faster (especially on phones).
  const merged = mergeByMaterial(meshes, recipe.name);

  const area: Area = {
    name: recipe.name,
    location: recipe.location,
    walls: { minX: -halfW + ox, maxX: halfW + ox, minZ: -halfD + oz, maxZ: halfD + oz },
    obstacles: [],
    blocks,
    floorHeight: () => 0,
    camera: { minX: -halfW + 0.25 + ox, maxX: halfW - 0.25 + ox, minZ: -halfD + 0.25 + oz, maxZ: halfD - 0.25 + oz, maxY: height - 0.3 },
    ambient: recipe.ambient ?? 0.4,
    sun: false,
    cold: recipe.cold,
    lights,
    nodes: merged
  };

  return { area, doors, at };
}
export type Room = ReturnType<typeof buildRoom>;
