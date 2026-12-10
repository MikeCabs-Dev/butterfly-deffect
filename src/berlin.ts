// Berlin, 30 January 1933 (Prototype 1.19): the eighth and last mission, THE LEGACY. A quiet street in Charlottenburg
// on a freezing winter evening, built far from everything else, out of sight:
//   - tall grey and cream apartment houses down both sides, lit windows, old snow on the kerbs;
//   - a café with a big lit window (west side), a newspaper kiosk and an advertising column (east side);
//   - a taxi parked by the kerb, gas lamps;
//   - at the south end, behind an iron gate, the house of the Gesellschaft des Erbes: dark stone, a brass plate,
//     one lit window high up.
// Far off to the east the sky glows orange: torches, somewhere in the middle of the city. Nobody here looks at it.
import { Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, TransformNode, VertexBuffer, PointLight } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { mergeByMaterial, makeHaloMaterial } from "./world";
import { buildRoom } from "./rooms";

const B = { x: 5000, z: 5000 };
const HW = 6, HD = 20; // between the house fronts: 12 m wide (a 7 m road and two pavements), 40 m long
const KERB = 3.5;      // the road is |x| < KERB

export function buildBerlin(scene: Scene, materials: Materials) {
  const at = (x: number, z: number) => new Vector3(B.x + x, 0, B.z + z);
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  const meshes: Mesh[] = [];
  let seed = 1933;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const plain = (name: string, colour: Color3, emissive?: Color3) => {
    const m = new StandardMaterial(name, scene);
    m.diffuseColor = colour; m.specularColor = new Color3(0.05, 0.05, 0.05);
    if (emissive) m.emissiveColor = emissive;
    m.maxSimultaneousLights = 4;
    return m;
  };
  const box = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(B.x + x, y, B.z + z); m.material = material; meshes.push(m); return m;
  };
  const cyl = (name: string, x: number, y: number, z: number, h: number, top: number, bottom: number, material: StandardMaterial, t = 12) => {
    const m = MeshBuilder.CreateCylinder(name, { height: h, diameterTop: top, diameterBottom: bottom, tessellation: t }, scene);
    m.position.set(B.x + x, y, B.z + z); m.material = material; meshes.push(m); return m;
  };
  const solid = (x0: number, x1: number, z0: number, z1: number) => blocks.push({ minX: B.x + x0, maxX: B.x + x1, minZ: B.z + z0, maxZ: B.z + z1 });

  // ---- Materials ----
  const cobbles = plain("berlin cobbles", new Color3(0.22, 0.22, 0.24));
  const flags = plain("berlin pavement", new Color3(0.36, 0.36, 0.37));
  const snow = plain("old snow", new Color3(0.78, 0.8, 0.86), new Color3(0.12, 0.13, 0.16));
  const fronts = [plain("grey stucco", new Color3(0.5, 0.5, 0.5)), plain("cream stucco", new Color3(0.68, 0.64, 0.54)),
    plain("ochre stucco", new Color3(0.6, 0.5, 0.36)), plain("sooty stucco", new Color3(0.38, 0.37, 0.36))];
  const cornice = plain("cornice", new Color3(0.58, 0.56, 0.52));
  const darkGlass = plain("dark window", new Color3(0.08, 0.09, 0.11));
  const litGlass = plain("lit window", new Color3(0.9, 0.72, 0.42), new Color3(0.85, 0.62, 0.3));
  const iron = plain("black iron", new Color3(0.08, 0.08, 0.09));
  const lampGlass = plain("gas lamp", new Color3(1, 0.86, 0.6), new Color3(1, 0.82, 0.5));
  const wood = plain("café wood", new Color3(0.3, 0.18, 0.1));
  const awning = plain("café awning", new Color3(0.42, 0.12, 0.1));
  const kiosk = plain("kiosk green", new Color3(0.16, 0.3, 0.22));
  const paper = plain("newspapers", new Color3(0.86, 0.84, 0.78), new Color3(0.15, 0.15, 0.13));
  const posters = [plain("poster cream", new Color3(0.86, 0.8, 0.6), new Color3(0.12, 0.1, 0.06)), plain("poster blue", new Color3(0.3, 0.42, 0.62), new Color3(0.04, 0.06, 0.1)),
    plain("poster red", new Color3(0.66, 0.26, 0.2), new Color3(0.1, 0.03, 0.02))];
  const taxiBody = plain("taxi body", new Color3(0.12, 0.12, 0.12));
  const taxiChequer = plain("taxi chequer", new Color3(0.86, 0.76, 0.3));
  const stone = plain("dark stone", new Color3(0.36, 0.35, 0.38), new Color3(0.05, 0.05, 0.06));
  const brass = plain("brass plate", new Color3(0.78, 0.62, 0.3), new Color3(0.2, 0.15, 0.05));

  // ---- The ground: cobbles in the road, paving stones on the pavements, old snow along the kerbs ----
  box("road", 0, -0.05, 0, 2 * KERB, 0.1, 2 * HD + 30, cobbles);
  for (const s of [-1, 1]) {
    box("pavement", s * (KERB + (HW - KERB) / 2 + 1), 0.06, 0, HW - KERB + 2, 0.12, 2 * HD + 30, flags);
    box("snow bank", s * (KERB + 0.3), 0.16, 0, 0.6, 0.2, 2 * HD - 2, snow);
  }

  // ---- The houses: five storeys, a cornice on top, windows, some of them lit ----
  for (const s of [-1, 1]) {
    for (let z = -HD + 5; z < HD + 6; z += 8) {
      const h = 15 + rnd() * 3, wall = fronts[Math.floor(rnd() * fronts.length)];
      box("house", s * (HW + 4), h / 2, z, 8, h, 8, wall);
      box("cornice", s * (HW + 0.25), h - 0.3, z, 0.5, 0.4, 8, cornice);
      box("ground floor band", s * (HW + 0.06), 3.4, z, 0.12, 0.25, 8, cornice);
      for (let y = 4.6; y < h - 1.5; y += 2.9) for (const dz of [-2.6, -0.9, 0.9, 2.6]) {
        box("window", s * (HW - 0.02), y, z + dz, 0.06, 1.6, 0.9, rnd() < 0.35 ? litGlass : darkGlass);
      }
      // the house door
      box("house door", s * (HW - 0.03), 1.4, z + 2.8, 0.08, 2.8, 1.3, wood);
    }
  }

  // ---- The café (west side, north half): a long lit window, a dark red awning, two little tables outside ----
  const CZ = 9;
  box("café window", -(HW - 0.03), 1.7, CZ, 0.06, 2.2, 5.0, litGlass);
  box("café sign", -(HW - 0.06), 3.1, CZ, 0.08, 0.4, 3.0, plain("café sign", new Color3(0.9, 0.82, 0.6), new Color3(0.6, 0.5, 0.3)));
  const aw = box("café awning", -(HW - 0.8), 2.85, CZ, 1.6, 0.06, 5.4, awning); aw.rotation.z = -0.22;
  for (const dz of [-1.4, 1.4]) {
    cyl("café table", -(HW - 1.0), 0.38, CZ + dz, 0.76, 0.6, 0.12, iron, 10);
    cyl("café table top", -(HW - 1.0), 0.77, CZ + dz, 0.03, 0.62, 0.62, cornice, 14);
    obstacles.push({ x: B.x - (HW - 1.0), z: B.z + CZ + dz, r: 0.45 });
  }

  // ---- The newspaper kiosk and the advertising column (east side) ----
  const KZ = 4;
  box("kiosk", HW - 1.1, 1.2, KZ, 1.8, 2.4, 2.2, kiosk); solid(HW - 2.0, HW - 0.2, KZ - 1.1, KZ + 1.1);
  box("kiosk roof", HW - 1.1, 2.5, KZ, 2.2, 0.15, 2.6, iron);
  box("kiosk papers", HW - 2.03, 1.1, KZ, 0.06, 0.7, 1.8, paper);
  const LZ = -4;
  cyl("advertising column", HW - 1.6, 1.6, LZ, 3.2, 1.1, 1.1, cornice, 16); obstacles.push({ x: B.x + HW - 1.6, z: B.z + LZ, r: 0.65 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const p = box("poster", HW - 1.6 + Math.sin(a) * 0.56, 1.7, LZ + Math.cos(a) * 0.56, 0.5, 1.4, 0.02, posters[i % posters.length]);
    p.rotation.y = a;
  }
  cyl("column cap", HW - 1.6, 3.35, LZ, 0.3, 0.6, 1.25, iron, 16);

  // ---- The taxi, parked by the east kerb: a black box of a car with a yellow chequered band ----
  const TX = KERB - 1.0, TZ = -10;
  box("taxi body", TX, 0.75, TZ, 1.6, 0.7, 3.8, taxiBody);
  box("taxi cab", TX, 1.45, TZ + 0.3, 1.5, 0.75, 2.0, taxiBody);
  box("taxi band", TX, 1.05, TZ, 1.62, 0.12, 3.82, taxiChequer);
  box("taxi windows", TX, 1.5, TZ + 0.3, 1.52, 0.42, 1.8, darkGlass);
  for (const [dx, dz] of [[-0.8, -1.3], [0.8, -1.3], [-0.8, 1.3], [0.8, 1.3]]) {
    const w = cyl("taxi wheel", TX + dx, 0.38, TZ + dz, 0.25, 0.76, 0.76, iron, 14); w.rotation.z = Math.PI / 2;
  }
  solid(TX - 0.9, TX + 0.9, TZ - 2.0, TZ + 2.0);

  // ---- The Gesellschaft's house at the south end, behind its railings ----
  const GZ = -HD - 1;
  box("gesellschaft house", 0, 9, GZ - 6, 2 * HW + 4, 18, 10, stone);
  box("gesellschaft cornice", 0, 17.7, GZ - 0.9, 2 * HW + 4.4, 0.6, 0.6, cornice);
  for (let y = 4.8; y < 16; y += 3.2) for (const x of [-5, -2.5, 2.5, 5]) box("window", x, y, GZ - 0.98, 1.0, 1.8, 0.06, y > 14 && x === 2.5 ? litGlass : darkGlass);
  box("gesellschaft door", 0, 1.7, GZ - 0.97, 1.8, 3.4, 0.08, wood);
  box("door arch", 0, 3.6, GZ - 0.95, 2.4, 0.5, 0.12, cornice);
  box("brass plate", 1.4, 1.6, GZ - 0.9, 0.45, 0.32, 0.03, brass);
  for (const s of [-1, 1]) {
    box("steps", 0, 0.15 + (s + 1) * 0.15, GZ - 0.3 - (s + 1) * 0.15, 3, 0.3, 0.6, stone);
    box("railing", s * 4.3, 0.75, GZ + 1.6, 4.4, 1.5, 0.06, iron);
    box("gate post", s * 2.0, 0.95, GZ + 1.6, 0.3, 1.9, 0.3, stone);
  }
  solid(-6.5, 6.5, GZ + 1.5, GZ + 1.7);
  solid(-1.9, 1.9, GZ + 1.5, GZ + 1.7); // the gate itself is shut (chapter one)
  // ---- The north end: the street goes on round a corner; houses across it ----
  box("north houses", 0, 8, HD + 10, 2 * HW + 20, 16, 4, fronts[0]);

  // ---- Gas lamps ----
  const lights: PointLight[] = [];
  const halo = makeHaloMaterial(scene);
  const glows: Mesh[] = [];
  for (const [x, z] of [[-(KERB + 0.4), 13], [KERB + 0.4, 1], [-(KERB + 0.4), -8], [KERB + 0.4, -17]] as [number, number][]) {
    cyl("lamp post", x, 1.9, z, 3.8, 0.1, 0.18, iron, 8);
    box("lamp", x, 4.0, z, 0.34, 0.48, 0.34, lampGlass);
    obstacles.push({ x: B.x + x, z: B.z + z, r: 0.25 });
    const g = MeshBuilder.CreatePlane("lamp glow", { size: 2.2 }, scene);
    g.position.set(B.x + x, 4.0, B.z + z); g.billboardMode = Mesh.BILLBOARDMODE_ALL; g.material = halo; g.isPickable = false; glows.push(g);
    if (lights.length < 3) {
      const l = new PointLight("berlin lamp", new Vector3(B.x + x, 3.7, B.z + z), scene);
      l.diffuse = new Color3(1, 0.82, 0.58); l.specular = new Color3(0.2, 0.16, 0.1); l.intensity = 1.0; l.range = 13;
      lights.push(l);
    }
  }
  const cafeLight = new PointLight("café light", new Vector3(B.x - HW + 1.2, 1.8, B.z + CZ), scene);
  cafeLight.diffuse = new Color3(1, 0.75, 0.45); cafeLight.intensity = 0.7; cafeLight.range = 7; lights.push(cafeLight);
  for (const l of lights) l.setEnabled(false);

  // ---- The sky: a freezing night, deep blue; orange low in the east, where the torches are ----
  const SKY_R = 600;
  const sky = MeshBuilder.CreateSphere("berlin sky", { diameter: SKY_R * 2, segments: 16, sideOrientation: Mesh.BACKSIDE }, scene);
  {
    const low = new Color3(0.14, 0.15, 0.22), top = new Color3(0.02, 0.03, 0.07), glow = new Color3(0.55, 0.28, 0.12);
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const up = Math.max(0, pos[i + 1] / SKY_R), east = Math.max(0, pos[i] / SKY_R);
      let c = Color3.Lerp(low, top, Math.min(1, up / 0.5));
      c = Color3.Lerp(c, glow, Math.max(0, east - 0.5) * 2 * Math.max(0, 1 - up / 0.25));
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
  }
  const skyMaterial = new StandardMaterial("berlin sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  sky.material = skyMaterial; sky.position.set(B.x, -10, B.z); sky.isPickable = false; sky.freezeWorldMatrix();

  const merged = mergeByMaterial(meshes, "berlin");
  const nodes: TransformNode[] = [...merged, ...glows, sky];
  for (const node of nodes) node.setEnabled(false);

  const area: Area = {
    name: "berlin street",
    location: "BERLIN · CHARLOTTENBURG · 30 JANUARY 1933 · EVENING",
    walls: { minX: B.x - HW + 0.4, maxX: B.x + HW - 0.4, minZ: B.z + GZ + 1.9, maxZ: B.z + HD + 2 },
    obstacles,
    blocks,
    floorHeight: () => 0,
    camera: { minX: B.x - HW + 0.2, maxX: B.x + HW - 0.2, minZ: B.z + GZ + 1.0, maxZ: B.z + HD + 6, maxY: Infinity },
    ambient: 0.5,
    sun: true,
    night: true,
    fog: 0.008,
    viewDistance: 400,
    lights,
    nodes
  };
  return {
    area,
    arrival: at(0, HD - 1), arrivalFacing: Math.PI,            // at the north end, looking down the street to the house
    kioskSpot: at(HW - 2.4, KZ),                               // Otto, at the front of his kiosk (facing the road)
    waitressSpot: at(-(HW - 1.9), CZ + 2.9),                   // Liesl, outside the café door
    driverSpot: at(KERB - 2.1, TZ + 1.0),                       // Herr Krüger, beside his taxi (road side)
    adlerSpot: at(-2.9, GZ + 2.6),                             // Paul Adler, smoking by the gate
    meitnerSpot: at(HW - 2.1, LZ + 1.3),                       // (the cameo) by the advertising column
    gateSpot: at(0, GZ + 2.4)                                  // in front of the shut gate
  };
}

// (1.20) Inside the Gesellschaft's house at nine o'clock.
//   The hall: a long panelled room, a long table with glasses on it, bookcases, a big framed photograph of the Paris
//   exhibition of 1889 over the fireplace. The street door is in the south wall; the cellar stairs in the east wall.
//   The cellar: a vaulted brick room under the archive, shelves of crates, and in the middle, standing on its edge,
//   a ring of dark metal three metres across, humming, with a stone glowing at the top. The stairs are in the west wall.
export function buildGesellschaft(scene: Scene, materials: Materials) {
  const glow = (name: string, c: Color3, e = c) => { const m = new StandardMaterial(name, scene); m.diffuseColor = c; m.emissiveColor = e; return m; };
  const plain = (name: string, c: Color3) => { const m = new StandardMaterial(name, scene); m.diffuseColor = c; m.specularColor = new Color3(0.05, 0.05, 0.05); return m; };
  const panelling = plain("oak panelling", new Color3(0.3, 0.2, 0.12));
  const green = plain("green baize", new Color3(0.14, 0.26, 0.18));
  const photo = glow("old photograph", new Color3(0.62, 0.56, 0.44), new Color3(0.22, 0.2, 0.15));
  const fire = glow("hall fire", new Color3(0.9, 0.42, 0.12));
  const glass = glow("wine glasses", new Color3(0.7, 0.75, 0.8), new Color3(0.25, 0.25, 0.28));
  const brick = plain("cellar brick", new Color3(0.42, 0.24, 0.17));
  const ringMetal = plain("ring metal", new Color3(0.12, 0.12, 0.14));
  ringMetal.specularColor = new Color3(0.4, 0.45, 0.55);
  const stoneGlow = glow("ring stone", new Color3(0.6, 0.85, 1));
  const doorGlow = glow("ring door", new Color3(0.35, 0.6, 1), new Color3(0.3, 0.55, 0.95));
  doorGlow.alpha = 0.55;

  const hall = buildRoom(scene, materials, {
    name: "gesellschaft hall",
    location: "BERLIN · THE GESELLSCHAFT DES ERBES · 9 P.M.",
    origin: { x: 550, z: 100 },
    width: 9, depth: 7, height: 3.6,
    floor: materials.floorboards, walls: panelling, ceiling: materials.plaster,
    doors: [{ side: "south", along: -2.5, material: materials.door, arriveDistance: 1.4 }, { side: "east", along: 2.0, material: materials.door, arriveDistance: 1.3 }],
    lamps: [{ x: -2, z: 0, intensity: 0.9 }, { x: 2, z: 0, intensity: 0.9 }],
    ambient: 0.5,
    furnish: ({ box, materials: m, halfWidth: W, halfDepth: D }) => {
      // the long table, with glasses on it
      box("long table", 0, 0.76, -0.4, 5.0, 0.08, 1.3, green, { solid: true });
      for (const x of [-2.3, 2.3]) for (const z of [-0.9, 0.1]) box("table leg", x, 0.38, z, 0.1, 0.76, 0.1, m.wood);
      for (let i = 0; i < 8; i++) box("glass", -2.0 + i * 0.57, 0.88, -0.4 + (i % 2 ? 0.4 : -0.4), 0.07, 0.16, 0.07, glass);
      // the fireplace on the north wall, and over it the photograph of 1889
      box("fireplace", 0, 0.6, D - 0.3, 2.0, 1.2, 0.6, m.pavement, { solid: true });
      box("fire", 0, 0.45, D - 0.45, 1.0, 0.4, 0.2, fire);
      box("mantel", 0, 1.25, D - 0.32, 2.4, 0.1, 0.7, m.wood);
      box("photograph frame", 0, 2.3, D - 0.04, 2.0, 1.2, 0.05, m.dark);
      box("photograph", 0, 2.3, D - 0.07, 1.8, 1.0, 0.02, photo);
      // bookcases on the west wall
      for (const z of [-1.8, 0, 1.8]) box("bookcase", -W + 0.25, 1.3, z, 0.5, 2.6, 1.6, m.dark, { solid: true });
    }
  });
  const cellar = buildRoom(scene, materials, {
    name: "gesellschaft cellar",
    location: "BERLIN · UNDER THE GESELLSCHAFT · 9 P.M.",
    origin: { x: 590, z: 100 },
    width: 8, depth: 8, height: 4.2,
    floor: materials.pavement, walls: brick, ceiling: brick,
    doors: [{ side: "west", along: 0, material: materials.door, arriveDistance: 1.3 }],
    lamps: [{ x: -2, z: -2, intensity: 0.55 }],
    ambient: 0.4,
    furnish: ({ box, materials: m, halfWidth: W, halfDepth: D }) => {
      for (const z of [-2.6, 2.6]) box("crates", -W + 0.6, 0.5, z, 1.0, 1.0, 1.6, m.wood, { solid: true });
      box("shelf", 0, 1.0, -D + 0.3, 4.0, 2.0, 0.5, m.dark, { solid: true });
      box("ring base", 1.2, 0.15, 0.6, 0.8, 0.3, 3.4, m.dark, { solid: true });
    }
  });
  // The parts of the ring that change: the stone at the top, and the door of light inside it.
  const ringAt = cellar.at(1.2, 0.6);
  const ringMesh = MeshBuilder.CreateTorus("great ring", { diameter: 3.0, thickness: 0.26, tessellation: 40 }, scene);
  ringMesh.rotation.z = Math.PI / 2; ringMesh.position = ringAt.add(new Vector3(0, 1.85, 0)); ringMesh.material = ringMetal;
  const stone = MeshBuilder.CreateBox("ring stone", { width: 0.18, height: 0.24, depth: 0.18 }, scene);
  stone.position = ringAt.add(new Vector3(0, 3.42, 0)); stone.material = stoneGlow;
  const door = MeshBuilder.CreateDisc("ring door", { radius: 1.36, tessellation: 40 }, scene);
  door.rotation.y = Math.PI / 2; door.position = ringAt.add(new Vector3(0, 1.85, 0)); door.material = doorGlow; door.isPickable = false;
  const hum = new PointLight("ring hum", ringAt.add(new Vector3(-0.8, 1.9, 0)), scene);
  hum.diffuse = new Color3(0.45, 0.65, 1); hum.intensity = 0.9; hum.range = 9; hum.setEnabled(false);
  cellar.area.lights.push(hum);
  cellar.area.nodes.push(stone, door, ringMesh);
  stone.setEnabled(false); door.setEnabled(false); ringMesh.setEnabled(false);
  // state: "humming" (the stone lit, no door yet), "open" (the door of light), "dead" (all dark), "gone" (taken away)
  function setRing(state: "humming" | "open" | "dead" | "gone", here: boolean) {
    stone.setEnabled(here && (state === "humming" || state === "open"));
    door.setEnabled(here && state === "open");
    hum.intensity = state === "open" ? 1.4 : state === "humming" ? 0.9 : 0;
    ringMesh.setEnabled(here && state !== "gone");
  }
  const [street, stairs] = hall.doors;
  const [up] = cellar.doors;
  return {
    hall: hall.area, cellar: cellar.area, setRing,
    hallEntrance: street.arrive, hallEntranceFacing: street.facing, hallExit: street.use,
    stairsDown: stairs.use, fromCellar: stairs.arrive, fromCellarFacing: stairs.facing,
    cellarEntrance: up.arrive, cellarEntranceFacing: up.facing, cellarExit: up.use,
    photoSpot: hall.at(0, 2.4),               // in front of the fireplace and the photograph
    membersSpot: hall.at(1.6, -1.6),          // by the long table (south side), where the members stand
    heddaSpot: hall.at(3.4, 1.8),             // Dr. Wolff, by the east wall, apart from the others
    lenzSpot: cellar.at(-0.6, 1.8),           // Professor Lenz, beside the ring
    ringSpot: cellar.at(-0.4, -0.4)           // in front of the ring
  };
}