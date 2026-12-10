// Rome, 14 March 44 BC (Prototype 1.17): the seventh mission, THE IDES. A made-up street on the edge of the Forum,
// built far from everything else, out of sight, on a warm spring morning.
//   - tall plastered houses (insulae) down both sides, each with a shop (taberna) at street level: counters, awnings;
//   - a public fountain in the middle of the street;
//   - at the south end, a temple of white marble on its podium, with columns and a pediment;
//   - at the north end, a brick arch.
import { Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, TransformNode, VertexBuffer, PointLight } from "@babylonjs/core";
import { buildRoom } from "./rooms";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { mergeByMaterial } from "./world";

const A = { x: 4200, z: 4200 };
const HW = 5, HD = 18; // the street: 10 m wide, 36 m long

export function buildRome(scene: Scene, materials: Materials) {
  const at = (x: number, z: number) => new Vector3(A.x + x, 0, A.z + z);
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  const meshes: Mesh[] = [];
  let seed = 4444;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const plain = (name: string, colour: Color3, emissive?: Color3) => {
    const m = new StandardMaterial(name, scene);
    m.diffuseColor = colour; m.specularColor = new Color3(0.04, 0.04, 0.04);
    if (emissive) m.emissiveColor = emissive;
    m.maxSimultaneousLights = 4;
    return m;
  };
  const box = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial, ry = 0) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(A.x + x, y, A.z + z); m.rotation.y = ry; m.material = material; meshes.push(m); return m;
  };
  const column = (name: string, x: number, y: number, z: number, h: number, d: number, material: StandardMaterial) => {
    const m = MeshBuilder.CreateCylinder(name, { height: h, diameterTop: d * 0.88, diameterBottom: d, tessellation: 12 }, scene);
    m.position.set(A.x + x, y, A.z + z); m.material = material; meshes.push(m); return m;
  };
  const solid = (x0: number, x1: number, z0: number, z1: number) => blocks.push({ minX: A.x + x0, maxX: A.x + x1, minZ: A.z + z0, maxZ: A.z + z1 });

  // ---- Materials ----
  const basalt = plain("basalt paving", new Color3(0.32, 0.31, 0.3));
  const kerb = plain("travertine kerb", new Color3(0.72, 0.68, 0.58));
  const plasters = [plain("ochre plaster", new Color3(0.8, 0.6, 0.36)), plain("terracotta plaster", new Color3(0.72, 0.4, 0.28)),
    plain("cream plaster", new Color3(0.86, 0.78, 0.62)), plain("rose plaster", new Color3(0.8, 0.52, 0.45))];
  const brick = plain("roman brick", new Color3(0.62, 0.34, 0.22));
  const dark = plain("shop shadow", new Color3(0.12, 0.09, 0.07));
  const wood = plain("roman wood", new Color3(0.4, 0.26, 0.15));
  const tile = plain("roof tiles", new Color3(0.62, 0.3, 0.2));
  const marble = plain("marble", new Color3(0.93, 0.91, 0.86), new Color3(0.12, 0.12, 0.1));
  const water = plain("fountain water", new Color3(0.3, 0.5, 0.6), new Color3(0.12, 0.22, 0.28));
  const awnings = [plain("awning red", new Color3(0.66, 0.2, 0.15)), plain("awning stripe", new Color3(0.86, 0.8, 0.62)), plain("awning blue", new Color3(0.25, 0.35, 0.55))];
  const amphora = plain("amphora", new Color3(0.68, 0.4, 0.26));
  const bread = plain("bread", new Color3(0.7, 0.48, 0.24));
  const fruit = plain("fruit", new Color3(0.8, 0.5, 0.15));
  const flame = plain("oil lamps", new Color3(0.5, 0.36, 0.2)); // (1.18) lit at dusk (setPhase)

  // ---- The ground: basalt paving between raised travertine kerbs ----
  box("street", 0, -0.05, 0, 2 * HW + 14, 0.1, 2 * HD + 20, basalt);
  for (const s of [-1, 1]) box("kerb", s * (HW - 0.6), 0.06, 0, 1.2, 0.12, 2 * HD, kerb);

  // ---- The houses down both sides, each with a shop at street level ----
  // Shops: [side, z, what's on the counter]
  const shops: { s: number; z: number; goods: StandardMaterial | null }[] = [];
  for (const s of [-1, 1]) {
    for (let z = -HD + 3; z < HD; z += 6) {
      const h = 9 + rnd() * 4, wall = plasters[Math.floor(rnd() * plasters.length)];
      box("insula", s * (HW + 3), h / 2, z, 6, h, 6, wall);
      box("eaves", s * (HW + 0.2), h + 0.1, z, 0.8, 0.2, 6.1, tile);
      // the shop: a dark opening with a counter in front, and an awning above
      box("shop", s * (HW - 0.02), 1.3, z, 0.06, 2.6, 3.2, dark);
      box("shop lintel", s * (HW - 0.04), 2.75, z, 0.1, 0.25, 3.6, wood);
      box("awning", s * (HW - 0.7), 2.9, z, 1.4, 0.06, 3.6, awnings[Math.floor(rnd() * awnings.length)]).rotation.z = s * 0.25;
      // windows in rows above
      for (let y = 4.2; y < h - 1; y += 2.4) for (const dz of [-1.6, 0, 1.6]) box("window", s * (HW - 0.03), y, z + dz, 0.06, 0.9, 0.6, dark);
      if (rnd() > 0.5) box("balcony", s * (HW - 0.4), 4.1, z + 1.4, 0.8, 0.1, 2.2, wood);
      box("shop lamp", s * (HW - 0.15), 2.45, z - 1.9, 0.18, 0.22, 0.18, flame);
      shops.push({ s, z, goods: null });
    }
  }
  // Counters in front of the shops (with something on most of them).
  const counterGoods = [bread, amphora, fruit, amphora, bread, fruit];
  shops.forEach((shop, i) => {
    const x = shop.s * (HW - 0.9);
    box("counter", x, 0.5, shop.z, 0.7, 1.0, 2.2, brick); solid(Math.min(x - 0.4, x + 0.4), Math.max(x - 0.4, x + 0.4), shop.z - 1.15, shop.z + 1.15);
    const g = counterGoods[i % counterGoods.length];
    for (const dz of [-0.6, 0, 0.6]) {
      if (g === amphora) column("amphora", x, 1.3, shop.z + dz, 0.6, 0.3, amphora);
      else box("goods", x, 1.08, shop.z + dz, 0.4, 0.16, 0.4, g);
    }
  });

  // ---- The fountain, in the middle of the street ----
  box("fountain basin", 0, 0.35, -1.5, 2.0, 0.7, 1.6, marble); solid(-1.1, 1.1, -2.4, -0.6);
  box("fountain water", 0, 0.66, -1.5, 1.8, 0.04, 1.4, water);
  box("fountain pillar", 0, 1.2, -2.2, 0.5, 2.4, 0.3, marble);
  box("fountain spout", 0, 1.45, -2.0, 0.14, 0.14, 0.3, brick);

  // ---- The temple at the south end ----
  const TZ = -HD - 2.5;
  box("temple podium", 0, 0.9, TZ - 4, 13, 1.8, 10, marble); solid(-6.6, 6.6, -HD - 9.5, -HD - 1);
  for (let k = 0; k < 3; k++) box("temple step", 0, 0.3 + k * 0.6, -HD - 0.6 - k * 0.6, 9, 0.6, 0.6, marble);
  for (let i = 0; i < 6; i++) column("temple column", -5 + i * 2, 1.8 + 3.6, TZ, 7.2, 0.85, marble);
  box("temple architrave", 0, 1.8 + 7.5, TZ, 12.4, 0.7, 1.2, marble);
  box("temple cella", 0, 1.8 + 4, TZ - 4.5, 11, 8, 7, plain("temple wall", new Color3(0.84, 0.8, 0.72)));
  // The pediment and roof: a triangular prism (a three-sided cylinder) laid along the street, point up.
  const ped = MeshBuilder.CreateCylinder("temple pediment", { height: 10, diameter: 3.4, tessellation: 3 }, scene);
  ped.rotation.z = Math.PI / 2; ped.rotation.y = Math.PI / 2; ped.scaling.z = 4.28;
  ped.position.set(A.x, 1.8 + 7.85 + 0.85, A.z + TZ - 4.4); ped.material = marble; meshes.push(ped);
  // ---- The brick arch at the north end, and the houses beyond it ----
  for (const s of [-1, 1]) box("arch pier", s * 3.8, 3.5, HD + 0.6, 2.4, 7, 1.2, brick);
  box("arch top", 0, 7.6, HD + 0.6, 10, 1.4, 1.2, brick);
  box("beyond the arch", 0, 6, HD + 8, 16, 12, 2, plasters[2]);

  // (1.18) The back stairs up to the room over the wine shop (east side), beside its counter.
  box("back stairs", HW - 0.5, 1.2, -6.2, 0.9, 2.4, 1.4, wood); solid(HW - 1.0, HW, -6.9, -5.5);
  box("stair door", HW - 0.04, 3.3, -6.2, 0.08, 1.8, 0.9, dark);

  // ---- The sky: a soft spring blue, warm at the horizon; (1.18) or dusk, orange under violet ----
  const SKY_R = 600;
  const skyMaterial = new StandardMaterial("rome sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  const makeSky = (name: string, low: Color3, top: Color3) => {
    const sky = MeshBuilder.CreateSphere(name, { diameter: SKY_R * 2, segments: 16, sideOrientation: Mesh.BACKSIDE }, scene);
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const c = Color3.Lerp(low, top, Math.min(1, Math.max(0, pos[i + 1] / SKY_R) / 0.4));
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
    sky.material = skyMaterial; sky.position.set(A.x, -10, A.z); sky.isPickable = false; sky.freezeWorldMatrix();
    sky.setEnabled(false);
    return sky;
  };
  const daySky = makeSky("rome sky", new Color3(0.95, 0.86, 0.72), new Color3(0.36, 0.56, 0.86));
  const duskSky = makeSky("rome dusk sky", new Color3(0.98, 0.56, 0.3), new Color3(0.2, 0.16, 0.36));
  const lamp = new PointLight("rome dusk lamp", new Vector3(A.x + 2, 3, A.z - 6), scene);
  lamp.diffuse = new Color3(1, 0.7, 0.4); lamp.range = 16; lamp.intensity = 0; lamp.setEnabled(false);

  const merged = mergeByMaterial(meshes, "rome");
  const nodes: TransformNode[] = [...merged];
  for (const node of nodes) node.setEnabled(false);

  const area: Area = {
    name: "rome street",
    location: "ROME · THE VICUS BY THE FORUM · 14 MARCH 44 BC",
    walls: { minX: A.x - HW + 0.4, maxX: A.x + HW - 0.4, minZ: A.z - HD - 0.2, maxZ: A.z + HD - 0.4 },
    obstacles,
    blocks,
    floorHeight: () => 0,
    camera: { minX: A.x - HW + 0.2, maxX: A.x + HW - 0.2, minZ: A.z - HD - 1, maxZ: A.z + HD, maxY: Infinity },
    ambient: 0.55,
    sun: true,
    warm: true,
    fog: 0.005,
    viewDistance: 400,
    lights: [lamp],
    nodes
  };
  // (1.18) Morning, or dusk on the day before the Ides (changed only behind a fade). here = you're in the street.
  function setPhase(dusk: boolean, here: boolean) {
    daySky.setEnabled(here && !dusk);
    duskSky.setEnabled(here && dusk);
    area.ambient = dusk ? 0.4 : 0.55;
    area.location = "ROME · THE VICUS BY THE FORUM · 14 MARCH 44 BC" + (dusk ? " · DUSK" : "");
    flame.emissiveColor = dusk ? new Color3(1, 0.7, 0.3) : new Color3(0, 0, 0);
    lamp.intensity = dusk ? 0.9 : 0;
  }
  const shopFront = (s: number, z: number, dz = 0) => at(s * (HW - 1.7), z + dz); // in the street, in front of a counter
  return {
    area,
    setPhase,
    stairs: at(HW - 1.6, -6.2), fromStairs: at(HW - 1.8, -5.0), fromStairsFacing: -Math.PI / 2, // (1.18) the back stairs
    waitSpot: at(-1.6, -1.5),                                  // (1.18) the west edge of the fountain
    arrival: at(0, HD - 3), arrivalFacing: Math.PI,          // under the arch end, looking down the street to the temple
    bakerSpot: at(-(HW - 0.4), -HD + 3 + 6 * 4),              // Felix, behind his counter (west side)
    wineSpot: at(HW - 0.4, -HD + 3 + 6 * 1),                  // Drusilla, behind her wine counter (east side)
    lycusSpot: at(HW - 0.4, -HD + 3 + 6 * 3),                 // Lycus, behind his counter of stones (east side)
    boySpot: at(1.6, -0.6),                                    // a boy, at the fountain
    ciceroSpot: at(-2.4, -HD + 1.2),                           // (the cameo) by the temple steps
    shopFront
  };
}

// (1.18) The room over the wine shop: a small rented room with a low bed, a chest, a table with an oil lamp, and the
// shutters open on the dusk. On the table, things from 1933: a glowing glass tablet, and the stone from Lycus in a
// little brass cage. The door (to the back stairs) is in the west wall.
export function buildRomeRoom(scene: Scene, materials: Materials) {
  const glow = (name: string, c: Color3) => { const m = new StandardMaterial(name, scene); m.diffuseColor = c; m.emissiveColor = c; return m; };
  const tablet = glow("glass tablet", new Color3(0.45, 0.75, 1));
  const stone = glow("caged stone", new Color3(0.6, 0.85, 1));
  const duskWindow = glow("dusk window", new Color3(0.95, 0.55, 0.3));
  const cloak = new StandardMaterial("grey cloak", scene); cloak.diffuseColor = new Color3(0.42, 0.42, 0.44);
  const room = buildRoom(scene, materials, {
    name: "rome room",
    location: "ROME · THE ROOM OVER THE WINE SHOP · DUSK",
    origin: { x: 520, z: 100 },
    width: 5.5, depth: 4.6, height: 2.8,
    floor: materials.floorboards, walls: materials.plaster, ceiling: materials.wood,
    doors: [{ side: "west", along: 0, material: materials.door, arriveDistance: 1.3 }],
    lamps: [{ x: 0.4, z: -0.4, intensity: 0.75 }],
    ambient: 0.42,
    furnish: ({ box, materials: m, halfWidth: W, halfDepth: D }) => {
      box("window", W - 0.03, 1.6, 0.6, 0.04, 1.0, 1.0, duskWindow);
      for (const dz of [-0.75, 0.75]) box("shutter", W - 0.1, 1.6, 0.6 + dz, 0.06, 1.0, 0.5, m.wood);
      box("bed", -0.6, 0.25, D - 0.6, 2.0, 0.3, 0.9, m.quilt, { solid: true });
      box("chest", 1.4, 0.3, D - 0.45, 0.9, 0.6, 0.5, m.wood, { solid: true });
      box("table", 0.4, 0.7, -0.6, 1.4, 0.07, 0.8, m.wood, { solid: true });
      box("oil lamp", 0.85, 0.8, -0.75, 0.16, 0.12, 0.1, m.lamp);
      box("tablet", 0.1, 0.745, -0.55, 0.32, 0.015, 0.22, tablet);
      box("cage", 0.6, 0.86, -0.4, 0.18, 0.24, 0.18, m.gold);
      box("stone", 0.6, 0.86, -0.4, 0.07, 0.11, 0.07, stone);
      box("cloak", -W + 1.3, 1.3, -D + 0.05, 0.6, 1.3, 0.08, cloak);
    }
  });
  const [door] = room.doors;
  return {
    area: room.area,
    entrance: door.arrive, entranceFacing: door.facing, exit: door.use,
    greteSpot: room.at(2.0, 0.6),       // the woman in grey, by the window
    tableSpot: room.at(0.3, 0.3)        // at the table, by the tablet and the caged stone
  };
}