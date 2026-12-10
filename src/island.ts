// The Isola dei Vetri, February 1912, the grey hour before dawn (Prototype 1.10): the end of the fourth mission,
// UPSTAIRS. A small made-up island of glassworks out in the lagoon, built far from everything else, out of sight.
//   - you come ashore at a stone landing on the south side, from the gondola;
//   - the glassworks: a long open shed of brick and timber on the north side, with the furnace glowing inside it,
//     benches, glass rods and pots, and stacks of firewood;
//   - a leaning bell tower to the east, a low wall and a few bare trees to the west;
//   - all around, the lagoon, flat and pale, under a grey sky going pink in the east.
import { Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, TransformNode, VertexBuffer, PointLight } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { mergeByMaterial, makeHaloMaterial } from "./world";

const O = { x: 2400, z: 2400 };
const WEST = -9, EAST = 10, SOUTH = -6, NORTH = 7;  // where you can walk
const WATER = -0.9;

export function buildIsland(scene: Scene, materials: Materials) {
  const at = (x: number, z: number) => new Vector3(O.x + x, 0, O.z + z);
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  const meshes: Mesh[] = [];
  const keep = (m: Mesh, material: StandardMaterial) => { m.material = material; meshes.push(m); return m; };
  const box = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial, ry = 0) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(O.x + x, y, O.z + z); m.rotation.y = ry;
    return keep(m, material);
  };
  const cyl = (name: string, x: number, y: number, z: number, h: number, dTop: number, dBottom: number, material: StandardMaterial, tess = 12) => {
    const m = MeshBuilder.CreateCylinder(name, { height: h, diameterTop: dTop, diameterBottom: dBottom, tessellation: tess }, scene);
    m.position.set(O.x + x, y, O.z + z);
    return keep(m, material);
  };
  const solid = (x: number, z: number, w: number, d: number) =>
    blocks.push({ minX: O.x + x - w / 2, maxX: O.x + x + w / 2, minZ: O.z + z - d / 2, maxZ: O.z + z + d / 2 });
  const plain = (name: string, colour: Color3, emissive?: Color3) => {
    const m = new StandardMaterial(name, scene);
    m.diffuseColor = colour; m.specularColor = new Color3(0.04, 0.04, 0.04);
    if (emissive) m.emissiveColor = emissive;
    m.maxSimultaneousLights = 4;
    return m;
  };
  let seed = 41;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // ---- Materials ----
  const ground = plain("beaten earth", new Color3(0.42, 0.38, 0.32));
  const stone = plain("landing stone", new Color3(0.7, 0.68, 0.62));
  const brick = plain("glassworks brick", new Color3(0.56, 0.3, 0.22));
  const brickDark = plain("sooty brick", new Color3(0.2, 0.13, 0.11));
  const timber = plain("old timber", new Color3(0.3, 0.22, 0.15));
  const tiles = plain("roof tiles", new Color3(0.42, 0.24, 0.18));
  const firewood = plain("firewood", new Color3(0.46, 0.33, 0.2));
  const glow = plain("furnace mouth", new Color3(0.2, 0.05, 0), new Color3(1, 0.5, 0.14));
  const glass = plain("glass rods", new Color3(0.3, 0.5, 0.55), new Color3(0.08, 0.2, 0.22)); glass.alpha = 0.8;
  const tower = plain("bell tower", new Color3(0.72, 0.6, 0.5));
  const tree = plain("bare trees", new Color3(0.2, 0.18, 0.16));
  const lagoon = plain("the lagoon before dawn", new Color3(0.5, 0.52, 0.56));
  lagoon.specularColor = new Color3(0.9, 0.7, 0.7); lagoon.specularPower = 14;
  const iron = plain("iron", new Color3(0.08, 0.08, 0.09));
  const gondolaBlack = plain("gondola", new Color3(0.03, 0.03, 0.04));
  const silver = plain("silver", new Color3(0.75, 0.76, 0.8)); silver.specularColor = new Color3(0.9, 0.9, 0.9);
  const gold = plain("gold mask", new Color3(0.86, 0.66, 0.28), new Color3(0.15, 0.1, 0.02));
  const paper = plain("drawing", new Color3(0.86, 0.82, 0.7));

  // ---- The island ----
  box("island", 0.5, -0.5, 0.5, EAST - WEST + 4, 1, NORTH - SOUTH + 4, ground);
  box("island bank", 0.5, -0.6, 0.5, EAST - WEST + 5, 0.8, NORTH - SOUTH + 5, stone);
  // The landing: stone steps down to the water on the south side, a mooring pole, and the gondola.
  box("landing", -2, 0.03, SOUTH - 0.6, 4, 0.1, 2.4, stone);
  box("landing step", -2, -0.35, SOUTH - 2.1, 4, 0.12, 0.8, stone);
  cyl("mooring pole", 0.4, 0.4, SOUTH - 2.4, 3, 0.22, 0.24, timber, 8);
  obstacles.push({ x: O.x + 0.4, z: O.z + SOUTH - 2.4, r: 0.3 });
  box("gondola hull", -2.4, WATER + 0.15, SOUTH - 3.6, 7.5, 0.5, 1.2, gondolaBlack);
  const bow = box("gondola bow", 1.9, WATER + 0.45, SOUTH - 3.6, 1.8, 0.25, 0.7, gondolaBlack); bow.rotation.z = 0.35;
  const stern = box("gondola stern", -6.7, WATER + 0.45, SOUTH - 3.6, 1.8, 0.25, 0.7, gondolaBlack); stern.rotation.z = -0.35;

  // ---- The glassworks: a long open shed along the north side ----
  const GZ = NORTH + 1.2;
  box("glassworks back wall", 0, 2.2, GZ + 2.2, 16, 4.4, 0.4, brick);
  for (const x of [-8, 8]) box("glassworks end wall", x, 2.2, GZ, 0.4, 4.4, 4.8, brick);
  const roof = box("glassworks roof", 0, 4.9, GZ - 0.2, 16.8, 0.2, 6.0, tiles); roof.rotation.x = -0.12;
  for (const x of [-5.5, -2, 2, 5.5]) { box("shed post", x, 2.2, NORTH - 0.6, 0.28, 4.4, 0.28, timber); obstacles.push({ x: O.x + x, z: O.z + NORTH - 0.6, r: 0.25 }); }
  box("shed beam", 0, 4.45, NORTH - 0.6, 16, 0.3, 0.3, timber);
  // The furnace: a brick dome on a square base, its mouth glowing, a chimney through the roof.
  const FX = 1.5, FZ = NORTH + 0.8;
  box("furnace base", FX, 0.6, FZ, 3.2, 1.2, 2.6, brickDark);
  const dome = MeshBuilder.CreateSphere("furnace dome", { diameter: 3.0, segments: 10, slice: 0.5 }, scene);
  dome.position.set(O.x + FX, 1.2, O.z + FZ); keep(dome, brick);
  box("furnace mouth", FX, 1.45, FZ - 1.32, 0.9, 0.6, 0.06, glow);
  box("furnace mouth lower", FX - 1.0, 0.7, FZ - 1.32, 0.5, 0.4, 0.06, glow);
  cyl("chimney", FX, 4.8, FZ + 0.6, 4, 0.7, 0.9, brickDark, 10);
  solid(FX, FZ, 3.4, 2.8);
  // Benches with glass rods and pots; the glassmaker's chair.
  box("bench", -4.2, 0.8, NORTH + 0.2, 2.6, 0.08, 0.8, timber); box("bench legs", -4.2, 0.4, NORTH + 0.2, 2.4, 0.78, 0.6, timber);
  for (let i = 0; i < 7; i++) cyl("glass rod", -5.2 + i * 0.32, 0.86, NORTH + 0.05, 0.04, 0.04, 0.04, glass, 6).rotation.x = Math.PI / 2;
  solid(-4.2, NORTH + 0.2, 2.7, 0.9);
  box("bench", 5.4, 0.8, NORTH + 0.3, 2.2, 0.08, 0.8, timber); box("bench legs", 5.4, 0.4, NORTH + 0.3, 2.0, 0.78, 0.6, timber);
  solid(5.4, NORTH + 0.3, 2.3, 0.9);
  for (const [x, c] of [[4.7, 0.5], [5.2, 0.4], [6.0, 0.45]] as [number, number][]) cyl("glass pot", x, 0.98, NORTH + 0.3, 0.3, c * 0.7, c, glass, 10);
  // On the bench: the drawing (pinned under a stone), the empty silver shell, and the gold mask.
  box("the drawing", -3.6, 0.85, NORTH + 0.2, 0.6, 0.01, 0.42, paper, 0.2);
  box("stone weight", -3.5, 0.9, NORTH + 0.22, 0.12, 0.08, 0.1, stone);
  box("silver shell", 5.0, 0.92, NORTH + 0.15, 0.5, 0.16, 0.36, silver, -0.3);
  box("silver shell lid", 5.5, 0.86, NORTH + 0.4, 0.5, 0.04, 0.36, silver, 0.4);
  box("the gold mask", 6.1, 0.86, NORTH + 0.05, 0.24, 0.05, 0.13, gold, 0.5);
  // Firewood stacked against the end walls, and outside.
  for (const [x, z, w] of [[-7.2, NORTH - 0.2, 1.2], [-6.0, NORTH + 1.5, 1.6], [8.6, 2.5, 1.4]] as [number, number, number][]) {
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) cyl("log", x - w / 2 + 0.2 + k * (w / 4), 0.14 + r * 0.26, z, 1.0, 0.24, 0.26, firewood, 7).rotation.x = Math.PI / 2;
    solid(x, z, w + 0.2, 1.1);
  }

  // ---- The bell tower (east) and the low wall and bare trees (west) ----
  box("bell tower", 13, 8, 2, 3, 16, 3, tower, 0.03);
  box("bell tower top", 13.2, 16.6, 2, 3.4, 1.2, 3.4, tower, 0.03);
  cyl("bell tower roof", 13.3, 18.6, 2, 2.8, 0.1, 3.2, tiles, 4);
  box("garden wall", WEST - 0.8, 0.6, 0.5, 0.5, 1.2, NORTH - SOUTH + 2, stone);
  for (let i = 0; i < 5; i++) {
    const x = WEST + 0.5 + rnd() * 2, z = SOUTH + 1 + i * 2.6;
    cyl("tree trunk", x, 1.4, z, 2.8, 0.12, 0.2, tree, 6);
    const crown = MeshBuilder.CreateSphere("bare crown", { diameter: 2.2, segments: 4 }, scene);
    crown.position.set(O.x + x, 3.2, O.z + z); keep(crown, tree);
    obstacles.push({ x: O.x + x, z: O.z + z, r: 0.25 });
  }

  // ---- The lagoon, and far-off islands ----
  const water = MeshBuilder.CreateGround("the lagoon", { width: 1400, height: 1400 }, scene);
  water.position.set(O.x, WATER, O.z); keep(water, lagoon);
  const farIsle = plain("far islands", new Color3(0.4, 0.4, 0.44));
  for (let i = 0; i < 9; i++) {
    const a = rnd() * Math.PI * 2, r = 220 + rnd() * 200;
    box("far island", Math.cos(a) * r, WATER + 1.5, Math.sin(a) * r, 30 + rnd() * 60, 4 + rnd() * 6, 12 + rnd() * 20, farIsle, a);
  }

  // ---- The furnace's light, and a lamp at the landing ----
  const lights: PointLight[] = [];
  const fire = new PointLight("furnace", new Vector3(O.x + FX, 1.6, O.z + FZ - 2.2), scene);
  fire.diffuse = new Color3(1, 0.55, 0.22); fire.specular = new Color3(0.3, 0.15, 0.05); fire.intensity = 1.5; fire.range = 12;
  lights.push(fire);
  const lamp = new PointLight("landing lamp", new Vector3(O.x - 2, 3, O.z + SOUTH + 0.2), scene);
  lamp.diffuse = new Color3(1, 0.75, 0.5); lamp.intensity = 0.6; lamp.range = 8;
  lights.push(lamp);
  cyl("lamp post", -0.6, 1.5, SOUTH + 0.2, 3, 0.1, 0.16, iron, 8);
  box("lamp", -0.6, 3.15, SOUTH + 0.2, 0.3, 0.42, 0.3, plain("lamp glass", new Color3(0.2, 0.18, 0.12), new Color3(1, 0.8, 0.5)));
  obstacles.push({ x: O.x - 0.6, z: O.z + SOUTH + 0.2, r: 0.25 });
  const halo = makeHaloMaterial(scene);
  const furnaceGlow = MeshBuilder.CreatePlane("furnace glow", { size: 2.4 }, scene);
  furnaceGlow.position.set(O.x + FX, 1.45, O.z + FZ - 1.5); furnaceGlow.billboardMode = Mesh.BILLBOARDMODE_ALL; furnaceGlow.material = halo; furnaceGlow.isPickable = false;

  // ---- The sky before dawn: grey, with pink low in the east ----
  const SKY_R = 900;
  const sky = MeshBuilder.CreateSphere("dawn sky", { diameter: SKY_R * 2, segments: 18, sideOrientation: Mesh.BACKSIDE }, scene);
  {
    const low = new Color3(0.72, 0.68, 0.72), top = new Color3(0.26, 0.3, 0.4), pink = new Color3(0.96, 0.66, 0.62);
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const t = Math.max(0, pos[i + 1] / SKY_R);
      let c = Color3.Lerp(low, top, Math.min(1, t / 0.6));
      const flat = Math.hypot(pos[i], pos[i + 2]) || 1;
      const toward = Math.max(0, pos[i] / flat); // the east
      c = Color3.Lerp(c, pink, Math.pow(toward, 3) * Math.pow(1 - Math.min(1, t * 3), 2) * 0.85);
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
  }
  const skyMaterial = new StandardMaterial("dawn sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  sky.material = skyMaterial; sky.position.set(O.x, -10, O.z); sky.isPickable = false; sky.freezeWorldMatrix();

  const merged = mergeByMaterial(meshes, "island");
  const nodes: TransformNode[] = [...merged, sky, furnaceGlow];
  for (const node of nodes) node.setEnabled(false);
  for (const l of lights) l.setEnabled(false);

  const area: Area = {
    name: "glass island",
    location: "ISOLA DEI VETRI · THE LAGOON · BEFORE DAWN",
    walls: { minX: O.x + WEST, maxX: O.x + EAST, minZ: O.z + SOUTH, maxZ: O.z + NORTH + 0.6 },
    obstacles,
    blocks,
    floorHeight: () => 0,
    camera: { minX: O.x + WEST - 0.5, maxX: O.x + EAST + 1, minZ: O.z + SOUTH - 6, maxZ: O.z + NORTH + 1.8, maxY: Infinity },
    ambient: 0.5,
    sun: true,
    fog: 0.012,
    viewDistance: 900,
    lights,
    nodes
  };

  return {
    area,
    arrival: at(-2, SOUTH + 0.6), arrivalFacing: 0.15,  // off the gondola at the landing, facing the glassworks
    boatSpot: at(-2, SOUTH + 0.1),                       // the gondola back to Venice
    orsoSpot: at(-1.4, NORTH - 1.2),                     // Maestro Orso, by the furnace
    valeSpot: at(FX + 2.2, NORTH - 1.6),                 // Ms. Vale, at the furnace's mouth
    drawingSpot: at(-3.6, NORTH - 0.7),                  // the drawing on the west bench
    shellSpot: at(5.0, NORTH - 0.8),                     // the empty silver shell on the east bench
    maskSpot: at(6.3, NORTH - 0.8)                       // the gold mask, beside it
  };
}
