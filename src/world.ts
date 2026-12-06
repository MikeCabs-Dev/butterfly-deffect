// The Whitechapel street: buildings, pavements, cobbles, barricades, lamps and the brass plaque.
import { Scene, Vector3, Mesh, MeshBuilder, StandardMaterial } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle } from "./areas";
import { ROAD_HALF, FRONT_X, STREET_END, PAVEMENT_HEIGHT, GROUND_LENGTH } from "./config";

export function buildStreet(scene: Scene, materials: Materials) {
  const obstacles: Obstacle[] = [];
  // Everything in the street that never moves. At the end these are merged into one mesh per material,
  // so the graphics card draws the whole street in about 10 steps instead of ~180 (much faster on phones).
  const staticMeshes: Mesh[] = [];
  const addStatic = (mesh: Mesh, material: StandardMaterial) => { mesh.material = material; staticMeshes.push(mesh); return mesh; };

  const ground = MeshBuilder.CreateGround("street", { width: 30, height: GROUND_LENGTH }, scene);
  addStatic(ground, materials.road);

  function box(name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial) {
    const mesh = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    mesh.position.set(x, y, z);
    return addStatic(mesh, material);
  }

  // side: -1 = left side of the street, 1 = right side. The facade always faces the road.
  function makeBuilding(side: -1 | 1, zCenter: number, frontWidth: number, depth: number, height: number, material: StandardMaterial, label: string) {
    const centreX = side * (FRONT_X + depth / 2);
    box(label, centreX, height / 2, zCenter, depth, height, frontWidth, material);
    box(`${label} roof`, centreX, height + 0.18, zCenter, depth + 0.35, 0.35, frontWidth + 0.05, materials.roof);
    // Adds something to the facade. along = position along the street, out = how far it sticks out.
    const onFacade = (name: string, along: number, y: number, out: number, widthAlong: number, h: number, thickness: number, m: StandardMaterial) =>
      box(name, side * (FRONT_X - out), y, zCenter + along, thickness, h, widthAlong, m);
    const floors = Math.max(2, Math.floor(height / 2.15));
    for (let floor = 0; floor < floors; floor++) {
      for (const along of [-0.3 * frontWidth, 0.3 * frontWidth]) {
        const wy = 1.15 + floor * 2.05;
        if (wy < height - 0.35) {
          onFacade(`${label} window`, along, wy, 0.045, 0.72, 0.95, 0.09, materials.dark);
          onFacade(`${label} glass`, along, wy, 0.1, 0.52, 0.68, 0.035, materials.window);
          onFacade(`${label} sill`, along, wy - 0.52, 0.12, 0.9, 0.12, 0.2, materials.plaster);
        }
      }
    }
    onFacade(`${label} door frame`, 0, 1.05, 0.06, 1.15, 2.1, 0.12, materials.dark);
    onFacade(`${label} door`, 0, 1.05, 0.13, 0.88, 1.85, 0.08, materials.brick2);
    onFacade(`${label} sign`, 0, 2.75, 0.12, Math.min(frontWidth * 0.5, 3.2), 0.42, 0.12, materials.dark);
  }
  // Left side (x < 0)
  makeBuilding(-1, -13, 13, 6, 9.5, materials.brick, "The Red Lion public house");
  makeBuilding(-1, 0, 13, 6, 8.5, materials.brick2, "Lodging house");
  makeBuilding(-1, 13, 13, 6, 10, materials.plaster, "Chandler's shop");
  // Right side (x > 0)
  makeBuilding(1, -13, 13, 6, 11, materials.plaster, "Tailor and Draper");
  makeBuilding(1, 0, 13, 6, 9, materials.brick2, "Pawnbroker");
  makeBuilding(1, 13, 13, 6, 10, materials.brick, "Newspaper office");

  // Pavements and curb edges.
  const pavementCentre = (ROAD_HALF + FRONT_X) / 2;
  box("left pavement", -pavementCentre, PAVEMENT_HEIGHT / 2, 0, FRONT_X - ROAD_HALF, PAVEMENT_HEIGHT, GROUND_LENGTH, materials.pavement);
  box("right pavement", pavementCentre, PAVEMENT_HEIGHT / 2, 0, FRONT_X - ROAD_HALF, PAVEMENT_HEIGHT, GROUND_LENGTH, materials.pavement);
  box("left curb", -ROAD_HALF, 0.09, 0, 0.18, 0.18, GROUND_LENGTH, materials.plaster);
  box("right curb", ROAD_HALF, 0.09, 0, 0.18, 0.18, GROUND_LENGTH, materials.plaster);

  // Cobblestone accents (road only).
  for (let z = -STREET_END; z <= STREET_END; z += 2.4) {
    for (const x of [-4, -2, 0, 2, 4]) {
      const stone = box("cobble", x, 0.025, z, 0.72, 0.035, 0.16, materials.pavement);
      stone.rotation.y = Math.random() * 0.08;
    }
  }

  // Barricades (road works) close both ends of the street.
  function makeBarricade(z: number) {
    box("barricade top plank", 0, 0.95, z, 2 * FRONT_X, 0.22, 0.1, materials.dark);
    box("barricade low plank", 0, 0.5, z, 2 * FRONT_X, 0.22, 0.1, materials.plaster);
    for (const x of [-7, -3.5, 0, 3.5, 7]) box("barricade post", x, 0.6, z, 0.14, 1.2, 0.14, materials.dark);
  }
  makeBarricade(-STREET_END);
  makeBarricade(STREET_END);

  // Street lamps (on the pavements, arm pointing over the road).
  function makeLamp(x: number, z: number) {
    obstacles.push({ x, z, r: 0.12 });
    const pole = MeshBuilder.CreateCylinder("lamp post", { height: 3.6, diameter: 0.12 }, scene);
    pole.position.set(x, 1.8, z); addStatic(pole, materials.dark);
    box("lamp arm", x + (x < 0 ? 0.3 : -0.3), 3.45, z, 0.7, 0.09, 0.09, materials.dark);
    const lantern = box("lantern", x + (x < 0 ? 0.55 : -0.55), 3.08, z, 0.42, 0.58, 0.42, materials.lamp);
    const cap = MeshBuilder.CreateCylinder("lantern cap", { height: 0.12, diameter: 0.5 }, scene);
    cap.position.set(lantern.position.x, 3.42, z); addStatic(cap, materials.dark);
  }
  makeLamp(-5.6, -14); makeLamp(5.6, -2); makeLamp(-5.6, 10);

  // The clue: a brass plaque on the newspaper office front, next to the door.
  const plaquePosition = new Vector3(FRONT_X - 0.04, 1.4, 13 + 1.05);
  box("door plaque", plaquePosition.x, plaquePosition.y, plaquePosition.z, 0.08, 0.45, 0.7, materials.gold);
  box("plaque detail", plaquePosition.x - 0.05, plaquePosition.y, plaquePosition.z, 0.03, 0.06, 0.45, materials.dark);

  mergeByMaterial(staticMeshes, "street");

  const area: Area = {
    name: "street",
    location: "WHITECHAPEL · LONDON · 1888",
    walls: { minX: -FRONT_X, maxX: FRONT_X, minZ: -(STREET_END - 0.1), maxZ: STREET_END - 0.1 },
    obstacles,
    blocks: [],
    floorHeight: (x) => (Math.abs(x) > ROAD_HALF ? PAVEMENT_HEIGHT : 0), // step up onto the pavement
    camera: { minX: -(FRONT_X - 0.3), maxX: FRONT_X - 0.3, minZ: -(STREET_END - 0.3), maxZ: STREET_END - 0.3, maxY: Infinity },
    ambient: 0.78,
    sun: true,
    lights: []
  };
  // The newspaper office door (middle of its front, on the right side of the street).
  const gazetteDoor = new Vector3(FRONT_X, 0, 13);
  return { area, plaquePosition, gazetteDoor };
}

// Joins meshes that share a material into a single mesh. They look exactly the same, but draw much faster.
export function mergeByMaterial(meshes: Mesh[], prefix: string) {
  const groups = new Map<StandardMaterial, Mesh[]>();
  for (const mesh of meshes) {
    const material = mesh.material as StandardMaterial;
    if (!groups.has(material)) groups.set(material, []);
    groups.get(material)!.push(mesh);
  }
  for (const [material, group] of groups) {
    const merged = Mesh.MergeMeshes(group, true, true);
    if (!merged) continue;
    merged.name = `${prefix}: ${material.name}`;
    merged.isPickable = false;
    merged.freezeWorldMatrix(); // it never moves, so skip recalculating its position each frame
  }
}
