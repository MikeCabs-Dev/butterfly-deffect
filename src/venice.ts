// Venice, carnival, February 1912, at dusk (Prototype 1.8): the fourth mission, chapter one. A made-up little square
// (a campo) on a canal, built far from everything else, out of sight.
//   - the square: grey paving crossed by white stone lines, a stone well-head in the middle;
//   - tall old houses on three sides, ochre, rose and terracotta, with green shutters and some windows lit;
//   - on the north side, a café with an awning and tables out; on the west side, a mask seller's stall;
//   - the south side is the canal: a stone edge, striped mooring poles, a gondola tied up, and a humpbacked stone
//     bridge over to the houses on the far side;
//   - strings of paper lanterns across the square, and a violet dusk sky, rose low in the west.
// (1.9) At midnight (setNight): the lanterns burn low, mist on the canal, the sky dark, the café shuttered; the way in
// is the side door just east of the café.
import { Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, TransformNode, DynamicTexture, Texture, VertexBuffer, PointLight } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { mergeByMaterial, makeHaloMaterial } from "./world";
import { buildRoom } from "./rooms";

const O = { x: 2000, z: 2000 };
const WEST = -11, EAST = 11;   // the house fronts either side
const NORTH = 9;               // the house fronts at the back (the café)
const EDGE = -6;               // the canal's edge
const FAR = -14;               // the house fronts across the canal
const WATER = -1.1;            // the canal, below the square

export function buildVenice(scene: Scene, materials: Materials) {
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
  let seed = 23;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // ---- Materials ----
  // The square: grey trachyte blocks crossed every few metres by lines of white Istrian stone.
  const paveTexture = new DynamicTexture("campo paving", 512, scene, true);
  {
    const c = paveTexture.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#3e3d3c"; c.fillRect(0, 0, 512, 512);
    for (let row = 0; row < 16; row++) {
      let x = row % 2 ? -20 : 0;
      while (x < 512) {
        const w = 36 + rnd() * 26, v = 92 + rnd() * 28;
        c.fillStyle = `rgb(${v | 0},${v - 3 | 0},${v - 6 | 0})`;
        c.fillRect(x + 1.5, row * 32 + 1.5, w - 3, 29);
        x += w;
      }
    }
    c.fillStyle = "#d9d3c4"; c.fillRect(0, 0, 512, 14); c.fillRect(0, 0, 14, 512);
    paveTexture.update();
  }
  paveTexture.wrapU = paveTexture.wrapV = Texture.WRAP_ADDRESSMODE; paveTexture.uScale = 8; paveTexture.vScale = 9;
  paveTexture.anisotropicFilteringLevel = 8;
  const paving = plain("campo", new Color3(1, 1, 1)); paving.diffuseTexture = paveTexture;
  const istrian = plain("istrian stone", new Color3(0.86, 0.83, 0.76));
  const stoneDark = plain("canal stone", new Color3(0.26, 0.27, 0.26));
  const walls = [plain("ochre plaster", new Color3(0.8, 0.58, 0.32)), plain("rose plaster", new Color3(0.78, 0.5, 0.45)),
    plain("terracotta plaster", new Color3(0.66, 0.33, 0.22)), plain("pale plaster", new Color3(0.84, 0.76, 0.62))];
  const shutter = plain("green shutters", new Color3(0.18, 0.32, 0.24));
  const darkWindow = plain("dark window", new Color3(0.06, 0.06, 0.08));
  const litWindow = plain("lit window", new Color3(0.1, 0.08, 0.05), new Color3(0.98, 0.72, 0.38));
  const doorWood = plain("door wood", new Color3(0.22, 0.14, 0.1));
  const roofTile = plain("roof tiles", new Color3(0.45, 0.22, 0.16));
  const iron = plain("iron", new Color3(0.07, 0.07, 0.08));
  const wood = plain("wood", new Color3(0.42, 0.28, 0.16));
  const awning = plain("café awning", new Color3(0.5, 0.1, 0.12));
  const cloth = plain("tablecloth", new Color3(0.9, 0.88, 0.82));
  const gondolaBlack = plain("gondola", new Color3(0.03, 0.03, 0.04)); gondolaBlack.specularColor = new Color3(0.5, 0.5, 0.5);
  const seatRed = plain("gondola seat", new Color3(0.5, 0.08, 0.1));
  const poleWhite = plain("pole white", new Color3(0.9, 0.9, 0.88));
  const poleBlue = plain("pole blue", new Color3(0.14, 0.2, 0.5));
  const brass = plain("brass", new Color3(0.78, 0.6, 0.28)); brass.specularColor = new Color3(0.6, 0.5, 0.3);
  const canal = plain("the canal at dusk", new Color3(0.14, 0.24, 0.26));
  canal.specularColor = new Color3(0.9, 0.55, 0.5); canal.specularPower = 22;
  const lanternColours = [plain("red lantern", new Color3(0.3, 0.05, 0.04), new Color3(0.95, 0.3, 0.2)),
    plain("gold lantern", new Color3(0.3, 0.2, 0.05), new Color3(1, 0.76, 0.35)),
    plain("green lantern", new Color3(0.05, 0.2, 0.1), new Color3(0.4, 0.85, 0.45))];
  const maskColours = [plain("white mask", new Color3(0.94, 0.92, 0.88)), plain("gold mask", new Color3(0.86, 0.66, 0.28)),
    plain("red mask", new Color3(0.66, 0.12, 0.12)), plain("blue mask", new Color3(0.18, 0.28, 0.6))];
  const sign = new DynamicTexture("caffè sign", { width: 512, height: 96 }, scene, true);
  { const c = sign.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#1d2a22"; c.fillRect(0, 0, 512, 96); c.fillStyle = "#e9d6a8"; c.textAlign = "center";
    c.font = "bold 54px Georgia, serif"; c.fillText("CAFFÈ DEL PONTE", 256, 68); sign.update(); }
  const signMaterial = plain("caffè sign", new Color3(1, 1, 1), new Color3(0.4, 0.36, 0.3)); signMaterial.diffuseTexture = sign;

  // ---- The square ----
  box("campo", 0, -0.5, (EDGE + NORTH) / 2, EAST - WEST + 2, 1, NORTH - EDGE + 2, paving);
  box("canal edge", 0, 0.04, EDGE + 0.2, EAST - WEST + 2, 0.12, 0.4, istrian);
  box("canal wall", 0, (WATER - 0.2) / 2, EDGE - 0.02, 60, -WATER + 0.3, 0.3, stoneDark);
  // The well-head in the middle: a carved stone drum on two steps, with an iron lid.
  cyl("well step", 0, 0.08, 0.5, 0.16, 2.4, 2.4, istrian, 20);
  cyl("well step", 0, 0.24, 0.5, 0.16, 1.9, 1.9, istrian, 20);
  cyl("well head", 0, 0.75, 0.5, 0.9, 1.3, 1.4, istrian, 16);
  cyl("well lid", 0, 1.22, 0.5, 0.06, 1.15, 1.15, iron, 16);
  obstacles.push({ x: O.x, z: O.z + 0.5, r: 1.2 });

  // ---- The houses: three sides of the square, and across the canal ----
  // A run of house fronts: face = the plane they stand on (x or z), dir = +1/-1 into the square.
  const facade = (alongX: boolean, c: number, dir: number, from: number, to: number) => {
    let a = from, i = 0;
    while (a < to - 0.5) {
      const w = Math.min(to - a, 5 + rnd() * 3), h = 9 + rnd() * 4, mid = a + w / 2, wall = walls[(i + (alongX ? 0 : 2)) % walls.length];
      const back = c - dir * 4;
      if (alongX) box("house", mid, h / 2, back, w, h, 8, wall); else box("house", back, h / 2, mid, 8, h, w, wall);
      if (alongX) box("eaves", mid, h + 0.1, c - dir * 0.2, w + 0.1, 0.2, 0.5, roofTile); else box("eaves", c - dir * 0.2, h + 0.1, mid, 0.5, 0.2, w + 0.1, roofTile);
      // Windows on each floor above the ground floor, with shutters; a door and a window below.
      for (let floor = 0; floor < 3; floor++) {
        const y = 3.4 + floor * 2.3;
        if (y > h - 1.2) break;
        for (let k = 0.9; k < w - 0.6; k += 1.7) {
          const p = a + k + 0.35, lit = rnd() < 0.35, open = rnd() < 0.7;
          const mat = lit ? litWindow : darkWindow;
          if (alongX) box("window", p, y, c + dir * 0.03, 0.75, 1.35, 0.06, mat); else box("window", c + dir * 0.03, y, p, 0.06, 1.35, 0.75, mat);
          if (open) for (const s of [-0.58, 0.58]) {
            if (alongX) box("shutter", p + s, y, c + dir * 0.06, 0.4, 1.4, 0.04, shutter); else box("shutter", c + dir * 0.06, y, p + s, 0.04, 1.4, 0.4, shutter);
          }
          if (alongX) box("sill", p, y - 0.72, c + dir * 0.08, 0.9, 0.08, 0.14, istrian); else box("sill", c + dir * 0.08, y - 0.72, p, 0.14, 0.08, 0.9, istrian);
        }
      }
      const dp = a + w * 0.3;
      if (alongX) { box("door", dp, 1.2, c + dir * 0.03, 1.2, 2.4, 0.06, doorWood); box("door arch", dp, 2.5, c + dir * 0.05, 1.5, 0.22, 0.1, istrian); }
      else { box("door", c + dir * 0.03, 1.2, dp, 0.06, 2.4, 1.2, doorWood); box("door arch", c + dir * 0.05, 2.5, dp, 0.1, 0.22, 1.5, istrian); }
      a += w; i++;
    }
  };
  facade(true, NORTH, -1, WEST - 2, EAST + 2);
  facade(false, WEST, 1, EDGE - 1, NORTH);
  facade(false, EAST, -1, EDGE - 1, NORTH);
  facade(true, FAR, 1, -28, 28);
  box("far quay", 0, -0.4, FAR + 1, 60, 1.4, 2, stoneDark);
  // The canal runs off east and west between the houses: more fronts, further off.
  facade(false, -28, 1, FAR - 2, EDGE);
  facade(false, 28, -1, FAR - 2, EDGE);

  // ---- The café, on the north side ----
  const CX = 5.5;
  box("café front", CX, 1.4, NORTH - 0.02, 5.6, 2.8, 0.06, litWindow);
  for (const x of [CX - 2.8, CX - 1, CX + 1, CX + 2.8]) box("café pillar", x, 1.4, NORTH - 0.08, 0.25, 2.8, 0.14, wood);
  const aw = box("café awning", CX, 3.05, NORTH - 1.0, 6.2, 0.08, 2.0, awning); aw.rotation.x = -0.28;
  const signPlane = MeshBuilder.CreatePlane("caffè sign", { width: 3.4, height: 0.64 }, scene);
  signPlane.position.set(O.x + CX, 3.65, O.z + NORTH - 0.06); signPlane.rotation.y = Math.PI; keep(signPlane, signMaterial);
  for (const [x, z] of [[3.6, 6.4], [6.0, 6.9], [8.2, 6.2]] as [number, number][]) {
    cyl("café table", x, 0.74, z, 0.04, 0.8, 0.8, cloth, 16);
    cyl("table leg", x, 0.37, z, 0.72, 0.06, 0.12, iron, 8);
    for (const s of [-1, 1]) { box("café chair seat", x + s * 0.62, 0.46, z, 0.4, 0.06, 0.4, wood); box("café chair back", x + s * 0.8, 0.75, z, 0.05, 0.55, 0.4, wood); for (const dz of [-0.16, 0.16]) box("café chair leg", x + s * 0.62, 0.22, z + dz, 0.04, 0.44, 0.04, iron); }
    obstacles.push({ x: O.x + x, z: O.z + z, r: 0.75 });
  }

  // ---- The mask seller's stall, against the west houses ----
  const MX = WEST + 0.6, MZ = 1.8;
  box("stall counter", MX + 0.2, 0.5, MZ, 0.8, 1.0, 2.6, wood);
  box("stall back", MX - 0.3, 1.6, MZ, 0.1, 2.4, 2.6, wood);
  box("stall roof", MX + 0.1, 2.85, MZ, 1.3, 0.08, 2.9, awning);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) {
    const mat = maskColours[(r * 5 + k * 3) % maskColours.length];
    box("hanging mask", MX - 0.22, 1.2 + r * 0.42, MZ - 1.0 + k * 0.5, 0.05, 0.2, 0.3, mat);
  }
  for (let k = 0; k < 4; k++) box("mask on the counter", MX + 0.3, 1.04, MZ - 0.9 + k * 0.6, 0.18, 0.05, 0.28, maskColours[k]);
  solid(MX + 0.1, MZ, 1.2, 2.8);

  // ---- The canal: mooring poles, the gondola, and the bridge ----
  for (const x of [-7.5, -5.6, -2.4]) {
    for (let k = 0; k < 6; k++) cyl("mooring pole", x, WATER + 0.3 + k * 0.5, EDGE - 0.6, 0.5, 0.2, 0.2, k % 2 ? poleBlue : poleWhite, 10);
    cyl("pole cap", x, WATER + 3.35, EDGE - 0.6, 0.2, 0.05, 0.24, brass, 10);
  }
  const GX = -4.2, GZ = EDGE - 1.6;
  box("gondola hull", GX, WATER + 0.15, GZ, 7.5, 0.5, 1.2, gondolaBlack);
  const bow = box("gondola bow", GX + 4.3, WATER + 0.45, GZ, 1.8, 0.25, 0.7, gondolaBlack); bow.rotation.z = 0.35;
  const stern = box("gondola stern", GX - 4.3, WATER + 0.45, GZ, 1.8, 0.25, 0.7, gondolaBlack); stern.rotation.z = -0.35;
  box("gondola iron", GX + 5.1, WATER + 1.05, GZ, 0.08, 0.7, 0.4, brass);
  box("gondola seat", GX + 0.3, WATER + 0.5, GZ, 1.6, 0.3, 0.9, seatRed);
  box("gondola oar", GX - 3.2, WATER + 1.4, GZ + 0.2, 0.08, 2.6, 0.08, wood).rotation.x = 0.4;
  // The bridge: a hump of white stone over the canal, with low parapets.
  const BX = 7.2, steps = 10, span = FAR + 1 - EDGE;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, z = EDGE + t * span, y = 1.0 * Math.sin(Math.PI * t);
    box("bridge deck", BX, y - 0.15, z, 2.6, 0.32, Math.abs(span) / steps + 0.08, istrian);
    for (const s of [-1, 1]) box("bridge parapet", BX + s * 1.25, y + 0.4, z, 0.16, 0.8, Math.abs(span) / steps + 0.08, istrian);
  }
  box("bridge arch", BX, WATER + 0.45, (EDGE + FAR + 1) / 2, 2.4, 0.9, 3.4, stoneDark);
  for (const s of [-1, 1]) box("bridge foot", BX + s * 1.25, 0.4, EDGE + 0.3, 0.2, 0.8, 0.5, istrian);
  obstacles.push({ x: O.x + BX - 1.25, z: O.z + EDGE + 0.3, r: 0.3 }, { x: O.x + BX + 1.25, z: O.z + EDGE + 0.3, r: 0.3 });
  const water = MeshBuilder.CreateGround("the canal", { width: 120, height: 60 }, scene);
  water.position.set(O.x, WATER, O.z + (EDGE + FAR) / 2); keep(water, canal);

  // ---- Lanterns: strings of paper lanterns across the square, and three lamps that light it ----
  const halo = makeHaloMaterial(scene);
  const glows: Mesh[] = [];
  for (const z of [-2.2, 4.2]) {
    box("lantern string", 0, 4.6, z, EAST - WEST, 0.02, 0.02, iron);
    let n = 0;
    for (let x = WEST + 0.8; x < EAST - 0.5; x += 1.3, n++) {
      const sag = 0.5 * (1 - Math.pow((x / EAST), 2));
      const l = MeshBuilder.CreateSphere("paper lantern", { diameter: 0.34, segments: 6 }, scene);
      l.position.set(O.x + x, 4.45 - sag, O.z + z); l.scaling.y = 1.25; keep(l, lanternColours[n % 3]);
      if (n % 3 === 1) {
        const g = MeshBuilder.CreatePlane("lantern glow", { size: 1.2 }, scene);
        g.position.set(O.x + x, 4.45 - sag, O.z + z); g.billboardMode = Mesh.BILLBOARDMODE_ALL; g.material = halo; g.isPickable = false;
        glows.push(g);
      }
    }
  }
  const lights: PointLight[] = [];
  for (const [x, y, z, k] of [[CX, 2.6, NORTH - 1.4, 1.1], [-3, 4, 2, 0.9], [BX - 1.6, 3.2, EDGE + 1, 0.8]] as [number, number, number, number][]) {
    const l = new PointLight("venice lamp", new Vector3(O.x + x, y, O.z + z), scene);
    l.diffuse = new Color3(1, 0.72, 0.45); l.specular = new Color3(0.2, 0.15, 0.08); l.intensity = k; l.range = 11;
    lights.push(l);
  }
  // A wall lamp on its bracket by the bridge.
  box("wall lamp bracket", BX - 1.6, 3.5, EDGE + 0.6, 0.06, 0.06, 0.6, iron);
  box("wall lamp", BX - 1.6, 3.3, EDGE + 0.9, 0.3, 0.42, 0.3, lanternColours[1]);

  // ---- The sky at dusk: rose low in the west, violet, then deep blue overhead ----
  const SKY_R = 600;
  const sky = MeshBuilder.CreateSphere("venice sky", { diameter: SKY_R * 2, segments: 18, sideOrientation: Mesh.BACKSIDE }, scene);
  {
    const low = new Color3(0.86, 0.5, 0.52), mid = new Color3(0.38, 0.3, 0.52), top = new Color3(0.08, 0.09, 0.24), glow = new Color3(1, 0.56, 0.36);
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const t = Math.max(0, pos[i + 1] / SKY_R);
      let c = t < 0.16 ? Color3.Lerp(low, mid, t / 0.16) : Color3.Lerp(mid, top, Math.min(1, (t - 0.16) / 0.5));
      const flat = Math.hypot(pos[i], pos[i + 2]) || 1;
      const toward = Math.max(0, (-0.9 * pos[i] - 0.4 * pos[i + 2]) / flat);
      c = Color3.Lerp(c, glow, Math.pow(toward, 3) * Math.pow(1 - Math.min(1, t * 2.6), 2) * 0.8);
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
  }
  const skyMaterial = new StandardMaterial("venice sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  sky.material = skyMaterial; sky.position.set(O.x, -10, O.z); sky.isPickable = false; sky.freezeWorldMatrix();
  // A bell tower over the roofs to the north-east, and a dome to the west.
  box("campanile", 16, 20, 24, 4, 40, 4, walls[3]);
  box("campanile belfry", 16, 41, 24, 4.4, 3, 4.4, istrian);
  cyl("campanile spire", 16, 45, 24, 5, 0.2, 4.2, roofTile, 4);
  const dome = MeshBuilder.CreateSphere("dome", { diameter: 14, segments: 10, slice: 0.5 }, scene);
  dome.position.set(O.x - 26, 16, O.z + 22); keep(dome, plain("lead dome", new Color3(0.36, 0.38, 0.4)));
  cyl("drum", -26, 12, 22, 8, 14, 14, walls[3], 16);

  // (1.9) The café's side door, just east of its front, with a small lamp over it.
  box("side door", 9.7, 1.1, NORTH - 0.04, 1.0, 2.2, 0.06, doorWood);
  box("side door lamp", 9.7, 2.6, NORTH - 0.2, 0.22, 0.3, 0.22, lanternColours[1]);
  // (1.9) Things that change at midnight, kept apart from the merged square: the café's shutters, and the mist.
  const nightOnly: Mesh[] = [];
  const shutters = MeshBuilder.CreateBox("café shutters", { width: 5.6, height: 2.7, depth: 0.08 }, scene);
  shutters.position.set(O.x + CX, 1.38, O.z + NORTH - 0.12); shutters.material = shutter; nightOnly.push(shutters);
  const mistMaterial = makeHaloMaterial(scene, ["200,210,225", "170,180,200", "140,150,170"]);
  for (let i = 0; i < 6; i++) {
    const m = MeshBuilder.CreatePlane("canal mist", { width: 14, height: 3 }, scene);
    m.position.set(O.x - 16 + i * 6.5, WATER + 0.9, O.z + EDGE - 2.5 - (i % 3) * 1.5); m.material = mistMaterial; m.isPickable = false;
    nightOnly.push(m);
  }
  const lightBase = new Map<PointLight, number>();
  const merged = mergeByMaterial(meshes, "venice");
  const nodes: TransformNode[] = [...merged, sky, ...glows, ...nightOnly];
  for (const node of nodes) node.setEnabled(false);

  const area: Area = {
    name: "venice campo",
    location: "VENICE · CARNIVAL · FEBRUARY 1912",
    walls: { minX: O.x + WEST + 0.6, maxX: O.x + EAST - 0.6, minZ: O.z + EDGE + 0.45, maxZ: O.z + NORTH - 0.6 },
    obstacles,
    blocks,
    floorHeight: () => 0,
    camera: { minX: O.x + WEST + 0.3, maxX: O.x + EAST - 0.3, minZ: O.z + EDGE - 7, maxZ: O.z + NORTH - 0.3, maxY: Infinity },
    ambient: 0.46,
    sun: true,
    warm: true,
    fog: 0.006,
    viewDistance: 700,
    lights,
    nodes
  };
  for (const l of lights) { l.setEnabled(false); lightBase.set(l, l.intensity); }
  // (1.9) Midnight, or dusk. Called while the square is being set up (behind a fade), before its light and fog are read.
  const lanternGlow = lanternColours.map(m => m.emissiveColor.clone());
  const setNight = (night: boolean) => {
    for (const m of nightOnly) m.isVisible = night;
    for (const g of glows) g.isVisible = !night;
    lanternColours.forEach((m, i) => m.emissiveColor.copyFrom(lanternGlow[i].scale(night ? 0.45 : 1)));
    for (const [l, k] of lightBase) l.intensity = k * (night ? 0.6 : 1);
    skyMaterial.emissiveColor.set(night ? 0.32 : 1, night ? 0.32 : 1, night ? 0.4 : 1);
    area.ambient = night ? 0.3 : 0.46;
    area.fog = night ? 0.03 : 0.006;
    area.night = night;
    area.location = night ? "VENICE · MIDNIGHT · FEBRUARY 1912" : "VENICE · CARNIVAL · FEBRUARY 1912";
  };
  setNight(false);

  return {
    area,
    setNight,
    sideDoor: at(9.7, NORTH - 0.9),        // (1.9) the café's side door, into the back room
    fromSideDoor: at(9.4, NORTH - 2.0), fromSideDoorFacing: Math.PI + 0.3,
    luciaSpot: at(BX - 1.8, EDGE + 1.6),   // (1.9) Lucia, the glassmaker's daughter, by the bridge at midnight
    arrival: at(-7.4, 6.6),                 // where you arrive: in the north-west corner of the square
    arrivalFacing: 2.45,                    // looking across the square to the bridge
    sellerSpot: at(MX + 1.1, MZ + 0.2),      // the mask seller, in front of her stall
    gondolierSpot: at(-4.6, EDGE + 0.9),     // the gondolier, by his gondola
    musicianSpot: at(2.4, 6.0),              // the fiddler, by the café
    revellerSpots: [at(-1.6, 3.1), at(-0.8, 3.6)],
    bautaDancerSpot: at(1.4, 3.3),           // a white mask dancing by the well
    bautaCafeSpot: at(7.2, 7.6),             // a white mask at the café, by the far table
    bautaBridgeSpot: at(BX, EDGE + 1.2),     // a white mask at the foot of the bridge, looking at the water
    bridgeLook: at(BX, EDGE - 3)             // the bridge (for looking at)
  };
}

// (1.9) The back room of the Caffè del Ponte, at midnight: low and warm, a stove, wine barrels, a table with one candle,
// and at the far end a door straight onto the canal. You come in from the alley by the side door.
export function buildBackRoom(scene: Scene, materials: Materials) {
  const plaster = new StandardMaterial("back room plaster", scene);
  plaster.diffuseColor = new Color3(0.56, 0.42, 0.3); plaster.specularColor = new Color3(0.02, 0.02, 0.02);
  const beams = new StandardMaterial("back room beams", scene);
  beams.diffuseColor = new Color3(0.2, 0.13, 0.08); beams.specularColor = new Color3(0.02, 0.02, 0.02);
  const candle = new StandardMaterial("candle", scene);
  candle.diffuseColor = new Color3(0.9, 0.86, 0.74); candle.emissiveColor = new Color3(0.5, 0.42, 0.3);
  const flame = new StandardMaterial("candle flame", scene);
  flame.diffuseColor = new Color3(0, 0, 0); flame.emissiveColor = new Color3(1, 0.78, 0.36); flame.disableLighting = true;
  const water = new StandardMaterial("canal through the door", scene);
  water.diffuseColor = new Color3(0.05, 0.09, 0.11); water.emissiveColor = new Color3(0.04, 0.08, 0.12);
  const room = buildRoom(scene, materials, {
    name: "cafe back room",
    location: "VENICE · THE BACK ROOM OF THE CAFFÈ DEL PONTE",
    origin: { x: 370, z: 100 },
    width: 7.6, depth: 7, height: 2.9,
    floor: materials.floorboards, walls: plaster, ceiling: materials.ceiling,
    skirting: ["north", "south", "east", "west"],
    doors: [{ side: "south", along: 2.2, material: materials.door, arriveDistance: 2.6 }], // from the alley
    lamps: [{ x: 0.2, z: 0.4, intensity: 0.85 }],
    ambient: 0.42,
    furnish: ({ box, block, add, at, materials: m, halfWidth: W, halfDepth: D, height: H }) => {
      for (let x = -W + 0.8; x < W; x += 1.4) box("ceiling beam", x, H - 0.12, 0, 0.18, 0.22, 2 * D, beams);
      // The table in the middle, two chairs, and one candle in a bottle.
      box("table", -0.4, 0.74, 0.3, 1.6, 0.07, 0.9, m.wood, { solid: true });
      for (const [x, z] of [[-1.05, 0.0], [0.25, 0.6], [-1.05, 0.6], [0.25, 0.0]] as const) box("table leg", x, 0.37, z, 0.07, 0.72, 0.07, m.wood);
      for (const z of [-0.45, 1.05]) { box("chair seat", -0.4, 0.45, z, 0.42, 0.06, 0.42, m.wood); box("chair back", -0.4, 0.75, z + (z < 0 ? -0.2 : 0.2), 0.42, 0.55, 0.05, m.wood); }
      box("bottle", -0.2, 0.88, 0.3, 0.09, 0.22, 0.09, m.bottle);
      box("candle", -0.2, 1.04, 0.3, 0.035, 0.12, 0.035, candle);
      const f = MeshBuilder.CreateSphere("flame", { diameter: 0.05, segments: 6 }, scene);
      f.position = at(-0.2, 0.3).add(new Vector3(0, 1.13, 0)); f.scaling.y = 1.8; f.material = flame; add(f);
      // The stove in the west corner, glowing.
      box("stove", -W + 0.55, 0.5, -D + 0.6, 0.8, 1.0, 0.8, m.soot, { solid: true });
      box("stove door", -W + 0.96, 0.4, -D + 0.6, 0.02, 0.3, 0.36, m.lamp);
      box("stove pipe", -W + 0.55, 1.9, -D + 0.6, 0.18, 1.8, 0.18, m.soot);
      // Wine barrels along the east wall, on their sides.
      for (const z of [-1.6, -0.6, 0.4]) {
        const b = MeshBuilder.CreateCylinder("wine barrel", { height: 0.9, diameter: 0.7, tessellation: 12 }, scene);
        b.position = at(W - 0.45, z).add(new Vector3(0, 0.38, 0)); b.rotation.x = Math.PI / 2; b.material = m.wood; add(b);
      }
      block(W - 0.85, W, -2.0, 0.8);
      // Shelves of bottles on the west wall.
      for (const y of [1.2, 1.6]) box("shelf", -W + 0.15, y, 0.8, 0.25, 0.04, 2.2, m.wood);
      for (let i = 0; i < 8; i++) box("shelf bottle", -W + 0.15, 1.35 + (i % 2) * 0.4, -0.1 + i * 0.25, 0.08, 0.26, 0.08, m.bottle);
      // The water door at the north end: open, the canal black outside, two steps down.
      box("water door frame", 1.6, 1.1, D - 0.03, 1.4, 2.3, 0.04, beams);
      box("water outside", 1.6, 1.0, D - 0.05, 1.1, 2.0, 0.02, water);
      box("water step", 1.6, 0.06, D - 0.4, 1.2, 0.12, 0.5, m.pavement, { solid: true });
      // Crates and a coil of rope by the water door.
      box("crate", 3.0, 0.3, D - 0.6, 0.6, 0.6, 0.6, m.wood, { solid: true });
    }
  });
  const door = room.doors[0];
  return {
    area: room.area,
    entrance: door.arrive, entranceFacing: door.facing,
    exitDoor: door.use,
    tomasSpot: room.at(0.75, 0.9),      // Tomas, at the table, facing the door
    tableSpot: room.at(-0.4, -0.75)     // standing at the table
  };
}