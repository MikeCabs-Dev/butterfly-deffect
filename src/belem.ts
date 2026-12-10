// Belém, the 31st of October 1908, at dusk (Prototype 1.7): the end of the third mission, THE OTHER TRAVELLER.
// An old stone quay down the river from Lisbon, built far from everything else, out of sight.
//   - the quay runs east-west along the river (south); you arrive by tram at the back of it, by the road;
//   - at the west end, a little stone fort standing in the water, with its keeper and his tide board;
//   - along the quay the steamer Minerva is tied up, with her funnel, masts and gangway; crates, barrels, rope;
//   - at the east end, the end of the quay with one iron lamp: where Clara's way home opens, a ring of light on the water;
//   - behind the road, a long pale front of an old convent among trees; across the river, the low far bank;
//   - dusk: an orange sky low in the west going deep blue overhead, the lamps just lit, a low haze on the water.
import { Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, TransformNode, DynamicTexture, Texture, VertexBuffer, PointLight } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { mergeByMaterial, makeHaloMaterial } from "./world";

const O = { x: 1600, z: 1600 };
const WEST = -13, EAST = 16;    // where you can walk, along the quay
const EDGE = -4;                // the quay's edge, over the water
const BACK = 7;                 // the road behind the quay
const WATER = -1.7;             // the river's surface, below the quay

export function buildBelem(scene: Scene, materials: Materials) {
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
    m.diffuseColor = colour; m.specularColor = new Color3(0.05, 0.05, 0.05);
    if (emissive) m.emissiveColor = emissive;
    m.maxSimultaneousLights = 4;
    return m;
  };
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // ---- Materials ----
  // The quay: big worn flagstones of pale limestone, each its own shade, with dark joints.
  const flagTexture = new DynamicTexture("belém flagstones", 512, scene, true);
  {
    const c = flagTexture.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#6c655c"; c.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 8; row++) {
      let x = row % 2 ? -40 : 0;
      while (x < 512) {
        const w = 70 + rnd() * 60, v = 150 + rnd() * 45, warm = rnd() * 12;
        c.fillStyle = `rgb(${v + warm | 0},${v + warm * 0.5 - 4 | 0},${v - 14 | 0})`;
        c.fillRect(x + 2, row * 64 + 2, w - 4, 60);
        c.fillStyle = `rgba(255,250,236,${0.08 + rnd() * 0.08})`; c.fillRect(x + 4, row * 64 + 4, w - 8, 6);
        x += w;
      }
    }
    flagTexture.update();
  }
  flagTexture.wrapU = flagTexture.wrapV = Texture.WRAP_ADDRESSMODE; flagTexture.uScale = 1.8; flagTexture.vScale = 6.5; // (a box's top face: u runs along z, v along x)
  flagTexture.anisotropicFilteringLevel = 8;
  const flags = plain("belém quay", new Color3(1, 1, 1)); flags.diffuseTexture = flagTexture;
  const stone = plain("quay stone", new Color3(0.74, 0.69, 0.6));
  const stoneDark = plain("wet stone", new Color3(0.36, 0.34, 0.31));
  const fortStone = plain("fort stone", new Color3(0.84, 0.78, 0.66));
  const convent = plain("convent front", new Color3(0.86, 0.8, 0.68));
  const shadow = plain("arch shadow", new Color3(0.2, 0.18, 0.17));
  const tree = plain("trees", new Color3(0.18, 0.26, 0.18));
  const iron = plain("iron", new Color3(0.08, 0.08, 0.09));
  const wood = plain("crate wood", new Color3(0.5, 0.36, 0.22));
  const woodDark = plain("barrel wood", new Color3(0.32, 0.22, 0.14));
  const rope = plain("rope", new Color3(0.62, 0.52, 0.36));
  const hullBlack = plain("hull", new Color3(0.07, 0.07, 0.08));
  const hullRed = plain("hull red", new Color3(0.5, 0.12, 0.1));
  const deckWhite = plain("ship white", new Color3(0.9, 0.88, 0.82));
  const funnelRed = plain("funnel", new Color3(0.72, 0.2, 0.12));
  const brass = plain("brass", new Color3(0.78, 0.6, 0.28)); brass.specularColor = new Color3(0.6, 0.5, 0.3);
  const portLit = plain("ship windows", new Color3(0.1, 0.1, 0.1), new Color3(0.95, 0.7, 0.36));
  const lampGlass = plain("lamp glass", new Color3(0.2, 0.18, 0.12), new Color3(1, 0.8, 0.48));
  const tramYellow = plain("belém tram", new Color3(0.95, 0.74, 0.16));
  const river = plain("the tagus at dusk", new Color3(0.42, 0.4, 0.5));
  river.specularColor = new Color3(1, 0.62, 0.36); river.specularPower = 18;
  const farBank = plain("far bank", new Color3(0.26, 0.24, 0.32));
  const boardPaint = new DynamicTexture("tide board", { width: 512, height: 384 }, scene, true);
  {
    const c = boardPaint.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#1c2a3c"; c.fillRect(0, 0, 512, 384);
    c.strokeStyle = "#e9dfc6"; c.lineWidth = 6; c.strokeRect(12, 12, 488, 360);
    c.fillStyle = "#e9dfc6"; c.textAlign = "center";
    c.font = "bold 44px Georgia, serif"; c.fillText("MARÉS · TIDES", 256, 78);
    c.font = "30px Georgia, serif"; c.fillText("31 OUTUBRO 1908", 256, 128);
    c.font = "bold 40px Georgia, serif"; c.fillText("PREIA-MAR  5h 52 · 18h 17", 256, 214);
    c.font = "26px Georgia, serif"; c.fillText("BAIXA-MAR  0h 06 · 12h 31", 256, 270);
    c.font = "italic 22px Georgia, serif"; c.fillText("Horas do Cais do Sodré", 256, 330);
    boardPaint.update();
  }
  const board = plain("tide board", new Color3(1, 1, 1), new Color3(0.35, 0.3, 0.28)); board.diffuseTexture = boardPaint;

  // ---- The quay ----
  const quayW = EAST - WEST + 10, quayMid = (EAST + WEST) / 2;
  box("quay", quayMid, -1, (EDGE + BACK) / 2, quayW, 2, BACK - EDGE, flags);
  box("quay face", quayMid, -1.05, EDGE + 0.15, quayW, 2.1, 0.3, stoneDark);
  box("quay coping", quayMid, 0.06, EDGE + 0.25, quayW, 0.12, 0.5, stone);
  // Bollards and mooring rings along the edge.
  for (const x of [-9, -3, 3, 9, 14]) {
    cyl("bollard", x, 0.35, EDGE + 0.55, 0.7, 0.32, 0.42, iron);
    obstacles.push({ x: O.x + x, z: O.z + EDGE + 0.55, r: 0.35 });
  }
  // The road behind: a kerb, the setts of the road, the tram's terminus with its little yellow tram waiting.
  box("kerb", quayMid, 0.08, BACK + 0.1, quayW, 0.16, 0.2, stone);
  box("road", quayMid, -0.02, BACK + 4, quayW + 40, 0.04, 8, stoneDark);
  box("road rail", quayMid, 0.02, BACK + 3.4, quayW + 40, 0.03, 0.08, iron);
  box("road rail", quayMid, 0.02, BACK + 4.4, quayW + 40, 0.03, 0.08, iron);
  box("tram body", 9, 1.55, BACK + 3.9, 7, 2.2, 2.2, tramYellow);
  box("tram roof", 9, 2.75, BACK + 3.9, 7.4, 0.2, 2.4, deckWhite);
  box("tram windows", 9, 1.9, BACK + 2.78, 6, 0.7, 0.04, portLit);
  for (const x of [6.4, 11.6]) cyl("tram wheel", x, 0.35, BACK + 3.9, 2.0, 0.7, 0.7, iron, 12).rotation.x = Math.PI / 2;
  // ---- Behind the road: the long pale front of an old convent among trees ----
  box("convent", 0, 6, BACK + 30, 120, 12, 8, convent);
  for (let x = -54; x <= 54; x += 6) box("convent arch", x, 3.2, BACK + 25.95, 3, 5, 0.1, shadow);
  box("convent tower", -20, 12, BACK + 30, 9, 24, 9, convent);
  box("convent tower top", -20, 25, BACK + 30, 6, 2, 6, convent);
  for (let i = 0; i < 26; i++) {
    const x = -70 + rnd() * 140, z = BACK + 13 + rnd() * 8, s = 3 + rnd() * 3;
    const t = MeshBuilder.CreateSphere("tree", { diameter: s, segments: 6 }, scene);
    t.position.set(O.x + x, s * 0.7, O.z + z); t.scaling.y = 1.3; keep(t, tree);
  }

  // ---- The little fort in the water at the west end ----
  const FX = WEST - 7, FZ = -1;
  box("fort base", FX, -0.6, FZ, 9, 3.2, 9, fortStone);
  box("fort tower", FX, 4.4, FZ, 6.5, 9, 6.5, fortStone);
  box("fort parapet", FX, 9.15, FZ, 7.2, 0.5, 7.2, fortStone);
  for (const [dx, dz] of [[-3.2, -3.2], [3.2, -3.2], [-3.2, 3.2], [3.2, 3.2], [0, -3.2], [0, 3.2], [-3.2, 0], [3.2, 0]]) {
    box("merlon", FX + dx, 9.75, FZ + dz, 0.8, 0.7, 0.8, fortStone);
  }
  for (const [dx, dz] of [[-3.6, -3.6], [3.6, -3.6], [-3.6, 3.6], [3.6, 3.6]]) cyl("watch turret", FX + dx, 9.6, FZ + dz, 1.6, 1.1, 1.2, fortStone, 10);
  box("fort door", FX + 3.27, 1.6, FZ + 0.5, 0.08, 2.4, 1.4, woodDark);
  box("fort window", FX + 3.27, 6, FZ, 0.08, 1.2, 0.7, shadow);
  box("causeway", WEST - 1.5, -0.5, FZ + 0.5, 3.5, 1.2, 3.2, stone);
  solid(WEST - 2.8, FZ, 2.2, 9);
  // The tide board, on a post by the causeway.
  box("tide board post", WEST + 1.6, 1.0, 3.6, 0.14, 2.0, 0.14, woodDark);
  const boardPlane = MeshBuilder.CreatePlane("tide board", { width: 1.2, height: 0.9 }, scene);
  boardPlane.position.set(O.x + WEST + 1.6, 1.75, O.z + 3.52); boardPlane.rotation.y = Math.PI;
  keep(boardPlane, board);
  obstacles.push({ x: O.x + WEST + 1.6, z: O.z + 3.6, r: 0.25 });

  // ---- The steamer Minerva, tied up along the quay ----
  const SZ = EDGE - 4.2, SX = 2, SL = 30;
  box("minerva hull", SX, -0.2, SZ, SL, 3.4, 6, hullBlack);
  box("minerva boot top", SX, -1.75, SZ, SL + 0.05, 0.4, 6.05, hullRed);
  box("minerva bow", SX + SL / 2 + 1.5, -0.2, SZ, 3, 3.4, 4, hullBlack, 0);
  box("minerva deck", SX, 1.55, SZ, SL + 2, 0.12, 5.6, woodDark);
  box("minerva rail", SX, 2.1, SZ + 2.9, SL, 0.08, 0.08, deckWhite);
  box("minerva bridge", SX + 4, 2.9, SZ, 8, 2.6, 4.2, deckWhite);
  box("minerva wheelhouse", SX + 6, 4.6, SZ, 3, 1.2, 3.4, deckWhite);
  for (let x = SX; x <= SX + 8; x += 1.4) box("porthole", x, 2.9, SZ + 2.12, 0.5, 0.4, 0.04, portLit);
  cyl("minerva funnel", SX - 1, 5, SZ, 5, 1.9, 2.0, funnelRed, 16);
  cyl("funnel top", SX - 1, 7.7, SZ, 0.6, 2.0, 2.0, hullBlack, 16);
  cyl("foremast", SX + 12, 7, SZ, 11, 0.22, 0.32, woodDark, 8);
  cyl("mainmast", SX - 9, 7, SZ, 11, 0.22, 0.32, woodDark, 8);
  box("stay", SX + 1.5, 9.4, SZ, 21, 0.04, 0.04, iron);
  // The gangway down to the quay, and the ship's bell on its frame by the gangway.
  const gang = box("gangway", SX - 4, 0.75, EDGE - 0.6, 1.1, 0.08, 2.6, wood);
  gang.rotation.x = -0.55;
  box("bell frame", SX - 6, 2.2, SZ + 2.4, 0.08, 1.2, 0.08, iron);
  cyl("ship's bell", SX - 6, 2.55, SZ + 2.4, 0.45, 0.22, 0.42, brass, 12);
  // The name on her bow and stern.
  const nameTexture = new DynamicTexture("minerva name", { width: 512, height: 96 }, scene, true);
  { const c = nameTexture.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#121214"; c.fillRect(0, 0, 512, 96); c.fillStyle = "#e8dcc0"; c.textAlign = "center";
    c.font = "bold 60px Georgia, serif"; c.fillText("MINERVA · LISBOA", 256, 70); nameTexture.update(); }
  const nameMaterial = plain("minerva name", new Color3(1, 1, 1), new Color3(0.25, 0.22, 0.2)); nameMaterial.diffuseTexture = nameTexture;
  const namePlate = MeshBuilder.CreatePlane("minerva name", { width: 4, height: 0.75 }, scene);
  namePlate.position.set(O.x + SX + SL / 2 - 3, 0.9, O.z + SZ + 3.03); namePlate.rotation.y = Math.PI;
  keep(namePlate, nameMaterial);

  // ---- Things on the quay: crates, barrels, rope, a bench ----
  for (const [x, z, s] of [[-6.5, 4.6, 1.1], [-5.4, 4.8, 0.9], [-6.1, 4.7, 0.8], [5.5, 5.3, 1.0], [6.5, 5.0, 0.8]] as [number, number, number][]) {
    const y = x === -6.1 ? 1.1 + s / 2 : s / 2;
    box("crate", x, y, z, s, s, s, wood, rnd() * 0.4);
    if (x !== -6.1) solid(x, z, s + 0.1, s + 0.1);
  }
  for (const [x, z] of [[-1.5, 5.6], [-0.8, 5.8], [-1.2, 5.0]] as [number, number][]) {
    cyl("barrel", x, 0.45, z, 0.9, 0.62, 0.62, woodDark, 12);
    obstacles.push({ x: O.x + x, z: O.z + z, r: 0.38 });
  }
  const coil = MeshBuilder.CreateTorus("coil of rope", { diameter: 0.8, thickness: 0.22, tessellation: 16 }, scene);
  coil.position.set(O.x - 3.6, 0.11, O.z + EDGE + 1.2); keep(coil, rope);
  box("bench", 1, 0.45, BACK - 0.6, 2.2, 0.1, 0.5, woodDark);
  box("bench back", 1, 0.8, BACK - 0.38, 2.2, 0.5, 0.06, woodDark);
  solid(1, BACK - 0.55, 2.3, 0.7);

  // ---- The end of the quay: a lone lamp, steps down to the water, and where the way home opens ----
  box("quay end", EAST + 1.2, -1, -0.8, 2.4, 2, 7.6, flags);
  box("steps", EAST - 0.5, -0.9, EDGE - 0.6, 3, 0.2, 1.2, stone);
  // The lamps along the quay: dark posts with lit lanterns (the lamplighter has been), a glow round each.
  const lights: PointLight[] = [];
  const halo = makeHaloMaterial(scene);
  const glows: Mesh[] = [];
  for (const [x, z] of [[-8, 5.8], [-0.5, EDGE + 1.0], [7, 5.8], [EAST - 0.6, -1.5]] as [number, number][]) {
    cyl("lamp post", x, 1.7, z, 3.4, 0.1, 0.18, iron, 8);
    box("lamp", x, 3.55, z, 0.34, 0.5, 0.34, lampGlass);
    box("lamp cap", x, 3.88, z, 0.46, 0.08, 0.46, iron);
    obstacles.push({ x: O.x + x, z: O.z + z, r: 0.25 });
    const g = MeshBuilder.CreatePlane("lamp glow", { size: 1.9 }, scene);
    g.position.set(O.x + x, 3.55, O.z + z); g.billboardMode = Mesh.BILLBOARDMODE_ALL; g.material = halo; g.isPickable = false;
    glows.push(g);
    if (x !== -0.5) {
      const l = new PointLight("belém lamp", new Vector3(O.x + x, 3.3, O.z + z), scene);
      l.diffuse = new Color3(1, 0.74, 0.44); l.specular = new Color3(0.2, 0.15, 0.08); l.intensity = 1.1; l.range = 10;
      lights.push(l);
    }
  }

  // ---- The river, the far bank, a few lights across the water ----
  const water = MeshBuilder.CreateGround("the tagus", { width: 1800, height: 900 }, scene);
  water.position.set(O.x, WATER, O.z - 440); keep(water, river);
  box("far bank", 0, WATER + 2, -760, 1800, 8, 40, farBank);
  for (let i = 0; i < 10; i++) box("far hill", -800 + i * 170, WATER + 4 + rnd() * 6, -790, 180, 18 + rnd() * 14, 30, farBank);
  const farLights = plain("lights across the river", new Color3(0, 0, 0), new Color3(1, 0.78, 0.46));
  farLights.disableLighting = true; farLights.fogEnabled = false;
  const bits: Mesh[] = [];
  for (let i = 0; i < 30; i++) {
    const m = MeshBuilder.CreateBox("light across", { size: 2.4 }, scene);
    m.position.set(O.x - 700 + rnd() * 1400, WATER + 6 + rnd() * 3, O.z - 738); m.material = farLights; bits.push(m);
  }
  const farBits = Mesh.MergeMeshes(bits, true, true)!; farBits.isPickable = false; farBits.freezeWorldMatrix();

  // ---- The way home: a ring of white light lying on the water off the end of the quay, and a column rising ----
  const WAY = { x: EAST + 3.6, z: -1.6 };
  const wayMaterial = plain("the way home", new Color3(0, 0, 0), new Color3(0.82, 0.92, 1));
  wayMaterial.disableLighting = true; wayMaterial.fogEnabled = false;
  const wayRing = MeshBuilder.CreateTorus("the way home", { diameter: 3.2, thickness: 0.14, tessellation: 40 }, scene);
  wayRing.position.set(O.x + WAY.x, WATER + 0.05, O.z + WAY.z); wayRing.material = wayMaterial; wayRing.isPickable = false;
  const wayColumn = MeshBuilder.CreateCylinder("the way home light", { height: 14, diameter: 3.0, tessellation: 24, cap: 0 }, scene);
  const columnMaterial = makeHaloMaterial(scene, ["235,244,255", "205,225,255", "175,205,255"]);
  columnMaterial.backFaceCulling = false;
  wayColumn.position.set(O.x + WAY.x, WATER + 7, O.z + WAY.z); wayColumn.material = columnMaterial; wayColumn.isPickable = false;
  const wayLight = new PointLight("the way home", new Vector3(O.x + WAY.x, WATER + 2, O.z + WAY.z), scene);
  wayLight.diffuse = new Color3(0.8, 0.9, 1); wayLight.intensity = 0; wayLight.range = 18;
  lights.push(wayLight);
  // k: 0 = closed (hidden), 1 = fully open.
  const setWay = (k: number) => {
    const on = k > 0.001;
    wayRing.isVisible = on; wayColumn.isVisible = on;
    wayRing.scaling.set(0.2 + 0.8 * k, 1, 0.2 + 0.8 * k);
    wayColumn.scaling.set(0.15 + 0.85 * k, k, 0.15 + 0.85 * k);
    wayColumn.position.y = WATER + 7 * k;
    wayLight.intensity = 2.2 * k;
  };
  setWay(0);

  // ---- The sky at dusk: orange and rose low in the west, deep blue overhead ----
  const SKY_R = 1100;
  const sky = MeshBuilder.CreateSphere("belém sky", { diameter: SKY_R * 2, segments: 20, sideOrientation: Mesh.BACKSIDE }, scene);
  {
    const low = new Color3(0.96, 0.6, 0.4), mid = new Color3(0.46, 0.42, 0.62), top = new Color3(0.1, 0.13, 0.3), glow = new Color3(1, 0.5, 0.22);
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const t = Math.max(0, pos[i + 1] / SKY_R);
      let c = t < 0.14 ? Color3.Lerp(low, mid, t / 0.14) : Color3.Lerp(mid, top, Math.min(1, (t - 0.14) / 0.55));
      const flat = Math.hypot(pos[i], pos[i + 2]) || 1;
      const toward = Math.max(0, (-0.95 * pos[i] - 0.3 * pos[i + 2]) / flat); // the west, a little down the river
      c = Color3.Lerp(c, glow, Math.pow(toward, 3) * Math.pow(1 - Math.min(1, t * 2.4), 2) * 0.95);
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
  }
  const skyMaterial = new StandardMaterial("belém sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  sky.material = skyMaterial; sky.position.set(O.x, -20, O.z - 60); sky.isPickable = false; sky.freezeWorldMatrix();
  // A few early stars, high in the east.
  const starMaterial = plain("belém star", new Color3(0, 0, 0), new Color3(0.9, 0.92, 1));
  starMaterial.disableLighting = true; starMaterial.fogEnabled = false;
  const stars: Mesh[] = [];
  for (let i = 0; i < 50; i++) {
    const a = -0.6 + rnd() * 1.6, up = 0.45 + 0.5 * rnd(), r = 1000, flat = Math.cos(Math.asin(up)) * r;
    const s = MeshBuilder.CreateBox("star", { size: 2.2 + rnd() * 2 }, scene);
    s.position.set(O.x + Math.cos(a) * flat, -20 + up * r, O.z - 60 + Math.sin(a) * flat); s.material = starMaterial; stars.push(s);
  }
  const starMesh = Mesh.MergeMeshes(stars, true, true)!; starMesh.isPickable = false; starMesh.freezeWorldMatrix();

  const merged = mergeByMaterial(meshes, "belem");
  const nodes: TransformNode[] = [...merged, sky, farBits, starMesh, ...glows, wayRing, wayColumn];
  for (const node of nodes) node.setEnabled(false);

  const area: Area = {
    name: "belem quay",
    location: "BELÉM · LISBON · 31 OCTOBER 1908",
    walls: { minX: O.x + WEST, maxX: O.x + EAST, minZ: O.z + EDGE + 0.35, maxZ: O.z + BACK - 0.3 },
    obstacles,
    blocks,
    floorHeight: () => 0,
    camera: { minX: O.x + WEST - 2, maxX: O.x + EAST + 3, minZ: O.z + EDGE - 6, maxZ: O.z + BACK + 2, maxY: Infinity },
    ambient: 0.5,
    sun: true,
    warm: true,
    fog: 0.0024,
    viewDistance: 1300,
    lights,
    nodes
  };
  for (const l of lights) l.setEnabled(false);

  return {
    area,
    setWay,
    arrival: at(9, BACK - 1.2),           // off the tram, at the back of the quay
    arrivalFacing: Math.PI,               // facing the river
    tramStop: at(10.5, BACK - 0.6),       // the tram back up to the Rua do Mirante
    keeperSpot: at(WEST + 2.6, 1.6),      // Senhor Bento, by his causeway
    tideBoard: at(WEST + 1.6, 2.9),       // stand here to read the tide board
    claraSpot: at(EAST - 2.2, -1.9),      // Clara, near the end of the quay, looking at the water
    agentSpot: at(4.2, 3.4),              // the man in the charcoal coat, come along the road
    shawSpot: at(2.6, 2.6),               // Dr. Shaw, in 1908 clothes (if you reported Clara)
    bellSpot: at(SX - 4, EDGE + 0.9),     // the Minerva's gangway, and her bell
    wayEnd: at(EAST - 0.8, -2.4),         // the end of the quay
    way: at(WAY.x, WAY.z)                 // where the way home opens, on the water
  };
}
