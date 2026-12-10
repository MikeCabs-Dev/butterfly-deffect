// New York, December 1925, a snowy night (Prototype 1.11): the fifth mission, THE SEVENTH RIPPLE. A made-up side
// street and the club on it, built far from everything else, out of sight.
//   - the street runs east-west; brownstones with stoops and fire escapes on the north side, shops on the south;
//   - on the north side, the Golden Hour club: a basement door under a small green light, with its doorman;
//   - just east of it, a narrow alley runs north to the club's kitchen door;
//   - on the south pavement a newsstand; lamp posts; a parked car; steam rising from a grating; snow falling.
// Inside (buildClub): a small stage with a band, round tables, a long bar, and a booth at the back.
import { Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, TransformNode, DynamicTexture, VertexBuffer, PointLight } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { mergeByMaterial, makeHaloMaterial } from "./world";
import { buildRoom } from "./rooms";

const O = { x: 2800, z: 2800 };
const WEST = -13, EAST = 13;
const NORTH = 6.2, SOUTH = -6.4;        // the house fronts
const KERB_N = 3, KERB_S = -3;          // the pavements' edges
const ALLEY = { x0: 9.2, x1: 11, end: 12 }; // the alley to the kitchen door

export function buildNewYork(scene: Scene, materials: Materials) {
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
  const cyl = (name: string, x: number, y: number, z: number, h: number, dTop: number, dBottom: number, material: StandardMaterial, tess = 10) => {
    const m = MeshBuilder.CreateCylinder(name, { height: h, diameterTop: dTop, diameterBottom: dBottom, tessellation: tess }, scene);
    m.position.set(O.x + x, y, O.z + z);
    return keep(m, material);
  };
  const solid = (x0: number, x1: number, z0: number, z1: number) =>
    blocks.push({ minX: O.x + x0, maxX: O.x + x1, minZ: O.z + z0, maxZ: O.z + z1 });
  const plain = (name: string, colour: Color3, emissive?: Color3) => {
    const m = new StandardMaterial(name, scene);
    m.diffuseColor = colour; m.specularColor = new Color3(0.05, 0.05, 0.05);
    if (emissive) m.emissiveColor = emissive;
    m.maxSimultaneousLights = 4;
    return m;
  };
  let seed = 61;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // ---- Materials ----
  const snowPave = plain("snowy pavement", new Color3(0.74, 0.76, 0.82));
  const road = plain("wet road", new Color3(0.16, 0.17, 0.2)); road.specularColor = new Color3(0.5, 0.45, 0.4); road.specularPower = 20;
  const snowEdge = plain("piled snow", new Color3(0.86, 0.88, 0.94));
  const kerb = plain("kerb stone", new Color3(0.46, 0.46, 0.48));
  const brownstone = plain("brownstone", new Color3(0.4, 0.27, 0.22));
  const brick = plain("red brick", new Color3(0.46, 0.22, 0.17));
  const brickDark = plain("dark brick", new Color3(0.24, 0.16, 0.14));
  const cornice = plain("cornice", new Color3(0.32, 0.26, 0.22));
  const iron = plain("iron", new Color3(0.06, 0.06, 0.07));
  const litWindow = plain("lit window", new Color3(0.1, 0.08, 0.05), new Color3(0.96, 0.74, 0.42));
  const darkWindow = plain("dark window", new Color3(0.05, 0.06, 0.08));
  const shopWindow = plain("shop window", new Color3(0.1, 0.1, 0.08), new Color3(0.7, 0.62, 0.42));
  const doorWood = plain("door", new Color3(0.18, 0.1, 0.07));
  const green = plain("green light", new Color3(0.05, 0.2, 0.08), new Color3(0.3, 1, 0.45));
  const carBlack = plain("car", new Color3(0.05, 0.05, 0.06)); carBlack.specularColor = new Color3(0.6, 0.6, 0.6);
  const chrome = plain("chrome", new Color3(0.7, 0.72, 0.75)); chrome.specularColor = new Color3(0.9, 0.9, 0.9);
  const lampGlass = plain("street lamp", new Color3(0.2, 0.18, 0.12), new Color3(1, 0.85, 0.6));
  const paper = plain("newspapers", new Color3(0.82, 0.8, 0.74));
  const awningGreen = plain("awning", new Color3(0.14, 0.26, 0.18));
  const sign = new DynamicTexture("golden hour sign", { width: 512, height: 128 }, scene, true);
  { const c = sign.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#101010"; c.fillRect(0, 0, 512, 128); c.fillStyle = "#e8c26a"; c.textAlign = "center";
    c.font = "bold 64px Georgia, serif"; c.fillText("THE GOLDEN HOUR", 256, 86); sign.update(); }
  const signMaterial = plain("golden hour sign", new Color3(1, 1, 1), new Color3(0.6, 0.5, 0.3)); signMaterial.diffuseTexture = sign;
  const stand = new DynamicTexture("newsstand", { width: 256, height: 64 }, scene, true);
  { const c = stand.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#2a1c12"; c.fillRect(0, 0, 256, 64); c.fillStyle = "#f2e6c8"; c.textAlign = "center";
    c.font = "bold 34px Georgia, serif"; c.fillText("NEWS", 128, 46); stand.update(); }
  const standMaterial = plain("newsstand sign", new Color3(1, 1, 1), new Color3(0.4, 0.35, 0.3)); standMaterial.diffuseTexture = stand;

  // ---- The ground: pavements with snow, the road, kerbs, snow piled at the edges ----
  box("north pavement", 0, -0.05, (KERB_N + NORTH) / 2, EAST - WEST + 10, 0.2, NORTH - KERB_N + 0.4, snowPave);
  box("south pavement", 0, -0.05, (KERB_S + SOUTH) / 2, EAST - WEST + 10, 0.2, KERB_S - SOUTH + 0.4, snowPave);
  box("road", 0, -0.12, 0, EAST - WEST + 10, 0.2, KERB_N - KERB_S, road);
  for (const z of [KERB_N, KERB_S]) {
    box("kerb", 0, -0.02, z, EAST - WEST + 10, 0.16, 0.18, kerb);
    box("snow by the kerb", 0, 0.02, z + (z > 0 ? -0.3 : 0.3), EAST - WEST + 10, 0.12, 0.35, snowEdge);
  }
  box("alley ground", (ALLEY.x0 + ALLEY.x1) / 2, -0.05, (NORTH + ALLEY.end) / 2, ALLEY.x1 - ALLEY.x0 + 0.2, 0.2, ALLEY.end - NORTH, road);

  // ---- The north side: brownstones (with stoops and fire escapes), the club, the alley ----
  const house = (x0: number, x1: number, z: number, dir: number, h: number, wall: StandardMaterial, stoop: boolean, fireEscape: boolean) => {
    const w = x1 - x0, mid = (x0 + x1) / 2;
    box("building", mid, h / 2, z + dir * -5, w, h, 10, wall);
    box("cornice", mid, h + 0.2, z - dir * 0.2, w + 0.2, 0.4, 0.6, cornice);
    for (let floor = 0; floor < Math.floor((h - 2.5) / 3); floor++) {
      const y = 3.6 + floor * 3;
      for (let k = 0.9; k < w - 0.6; k += 1.6) box("window", x0 + k + 0.3, y, z + dir * 0.03, 0.85, 1.5, 0.06, rnd() < 0.4 ? litWindow : darkWindow);
      if (fireEscape) {
        box("fire escape landing", mid, y - 0.9, z + dir * 0.7, w * 0.6, 0.06, 1.2, iron);
        box("fire escape rail", mid, y - 0.45, z + dir * 1.28, w * 0.6, 0.04, 0.04, iron);
        const ladder = box("fire escape ladder", mid + w * 0.2, y - 2.4, z + dir * 0.9, 0.5, 3, 0.05, iron); ladder.rotation.x = dir * 0.35;
      }
    }
    if (stoop) {
      const sx = mid - w * 0.2;
      for (let s = 0; s < 5; s++) box("stoop step", sx, 0.12 + s * 0.24, z + dir * (2.0 - s * 0.32), 1.8, 0.24, 0.34, brownstone);
      box("stoop landing", sx, 1.1, z + dir * 0.4, 1.8, 0.2, 0.9, brownstone);
      box("door", sx, 2.3, z + dir * 0.03, 1.1, 2.2, 0.06, doorWood);
      for (const s of [-1, 1]) box("stoop rail", sx + s * 0.95, 1.0, z + dir * 1.2, 0.06, 1.0, 1.8, iron);
      if (dir < 0) solid(sx - 1, sx + 1, z - 2.3, z);
    }
  };
  // North side, west to east: two brownstones, the club, the alley gap, one more building.
  house(WEST - 4, -6, NORTH, -1, 13, brownstone, true, true);
  house(-6, 0.5, NORTH, -1, 12, brownstone, true, false);
  house(0.5, ALLEY.x0, NORTH, -1, 15, brick, false, true);   // the club's building
  house(ALLEY.x1, EAST + 4, NORTH, -1, 14, brickDark, false, true);
  // The alley's walls run north to the kitchen door.
  box("alley wall", ALLEY.x0 - 0.15, 4, (NORTH + ALLEY.end) / 2 + 0.2, 0.3, 8, ALLEY.end - NORTH + 0.4, brick);
  box("alley wall", ALLEY.x1 + 0.15, 4, (NORTH + ALLEY.end) / 2 + 0.2, 0.3, 8, ALLEY.end - NORTH + 0.4, brickDark);
  box("alley end", (ALLEY.x0 + ALLEY.x1) / 2, 4, ALLEY.end + 0.15, ALLEY.x1 - ALLEY.x0 + 0.6, 8, 0.3, brick);
  box("kitchen door", (ALLEY.x0 + ALLEY.x1) / 2, 1.1, ALLEY.end - 0.03, 1.0, 2.2, 0.06, doorWood);
  box("kitchen lamp", (ALLEY.x0 + ALLEY.x1) / 2, 2.6, ALLEY.end - 0.2, 0.2, 0.26, 0.2, lampGlass);
  for (const [x, z] of [[ALLEY.x0 + 0.4, 9.0], [ALLEY.x0 + 0.4, 9.7]] as [number, number][]) {
    cyl("ash can", x, 0.4, z, 0.8, 0.5, 0.46, iron, 10); obstacles.push({ x: O.x + x, z: O.z + z, r: 0.3 });
  }
  // The club's door: down three steps below the street, a small green light over it, the sign above.
  const CX = 3;
  box("club stair well", CX, -0.4, NORTH - 0.7, 1.6, 0.8, 1.4, brickDark);
  box("club door", CX, 1.0, NORTH - 0.02, 1.1, 2.0, 0.06, doorWood);
  box("club door grille", CX, 1.5, NORTH - 0.05, 0.3, 0.2, 0.04, iron);
  box("green light", CX, 2.35, NORTH - 0.15, 0.2, 0.2, 0.2, green);
  const signPlane = MeshBuilder.CreatePlane("golden hour sign", { width: 2.6, height: 0.65 }, scene);
  signPlane.position.set(O.x + CX + 2.6, 3.2, O.z + NORTH - 0.05); signPlane.rotation.y = Math.PI; keep(signPlane, signMaterial);
  for (const s of [-1, 1]) box("stair rail", CX + s * 0.85, 0.45, NORTH - 0.7, 0.05, 0.9, 1.4, iron);
  solid(CX - 0.9, CX + 0.9, NORTH - 1.4, NORTH); // the stair well (you go in by the door)
  // The rest of the north side is blocked off (except the alley).
  solid(WEST - 2, ALLEY.x0 - 0.05, NORTH, ALLEY.end + 2);
  solid(ALLEY.x1 + 0.05, EAST + 2, NORTH, ALLEY.end + 2);

  // ---- The south side: shops with lit windows and an awning, the newsstand ----
  const shopFronts = [[-17, -8], [-8, -1], [-1, 7], [7, 17]];
  shopFronts.forEach(([x0, x1], i) => {
    house(x0, x1, SOUTH, 1, 9 + (i % 2) * 3, i % 2 ? brick : brownstone, false, i === 2);
    box("shop window", (x0 + x1) / 2, 1.4, SOUTH + 0.04, (x1 - x0) * 0.6, 1.8, 0.06, shopWindow);
    if (i === 1) { const a = box("awning", (x0 + x1) / 2, 2.8, SOUTH + 0.8, (x1 - x0) * 0.7, 0.06, 1.6, awningGreen); a.rotation.x = 0.25; }
  });
  // The newsstand: a little wooden kiosk with papers on its counter.
  const NX = -4, NZ = SOUTH + 1.4;
  box("newsstand", NX, 1.0, NZ, 1.8, 2.0, 1.0, doorWood);
  box("newsstand roof", NX, 2.08, NZ + 0.1, 2.1, 0.12, 1.4, awningGreen);
  box("newspapers", NX, 1.02, NZ + 0.56, 1.6, 0.06, 0.25, paper);
  const standPlane = MeshBuilder.CreatePlane("newsstand sign", { width: 1.2, height: 0.3 }, scene);
  standPlane.position.set(O.x + NX, 1.75, O.z + NZ + 0.52); standPlane.rotation.y = Math.PI; keep(standPlane, standMaterial);
  solid(NX - 1, NX + 1, NZ - 0.6, NZ + 0.6);

  // ---- Street things: lamp posts, the parked car, the steaming grating ----
  const lights: PointLight[] = [];
  const halo = makeHaloMaterial(scene);
  const glows: Mesh[] = [];
  for (const [x, z] of [[-9, KERB_N - 0.4], [1, KERB_N - 0.4], [10, KERB_S + 0.4], [-3, KERB_S + 0.4]] as [number, number][]) {
    cyl("lamp post", x, 2, z, 4, 0.12, 0.2, iron, 8);
    box("lamp", x, 4.15, z, 0.36, 0.5, 0.36, lampGlass);
    obstacles.push({ x: O.x + x, z: O.z + z, r: 0.25 });
    const g = MeshBuilder.CreatePlane("lamp glow", { size: 2.2 }, scene);
    g.position.set(O.x + x, 4.15, O.z + z); g.billboardMode = Mesh.BILLBOARDMODE_ALL; g.material = halo; g.isPickable = false; glows.push(g);
    if (lights.length < 3) {
      const l = new PointLight("street lamp", new Vector3(O.x + x, 3.8, O.z + z), scene);
      l.diffuse = new Color3(1, 0.82, 0.58); l.specular = new Color3(0.2, 0.16, 0.1); l.intensity = 1.0; l.range = 12;
      lights.push(l);
    }
  }
  const clubLight = new PointLight("club green light", new Vector3(O.x + CX, 2.2, O.z + NORTH - 0.8), scene);
  clubLight.diffuse = new Color3(0.4, 1, 0.5); clubLight.intensity = 0.6; clubLight.range = 5;
  lights.push(clubLight);
  // A long black car parked by the south kerb.
  const CARX = 5.5, CARZ = KERB_S + 1.1;
  box("car body", CARX, 0.75, CARZ, 4.4, 0.7, 1.7, carBlack);
  box("car cabin", CARX - 0.4, 1.4, CARZ, 2.2, 0.7, 1.5, carBlack);
  box("car windows", CARX - 0.4, 1.45, CARZ, 2.1, 0.45, 1.52, darkWindow);
  box("car bonnet", CARX + 1.6, 0.95, CARZ, 1.2, 0.3, 1.3, carBlack);
  box("car grille", CARX + 2.22, 0.85, CARZ, 0.06, 0.5, 0.8, chrome);
  box("car roof snow", CARX - 0.4, 1.78, CARZ, 2.1, 0.06, 1.4, snowEdge);
  for (const dx of [-1.4, 1.5]) for (const dz of [-0.85, 0.85]) cyl("car wheel", CARX + dx, 0.38, CARZ + dz, 0.25, 0.76, 0.76, iron, 14).rotation.x = Math.PI / 2;
  solid(CARX - 2.3, CARX + 2.3, CARZ - 0.95, CARZ + 0.95);
  // The grating in the road, with steam rising from it.
  box("grating", -1, -0.01, 0.4, 1.2, 0.02, 0.8, iron);
  const steamMaterial = makeHaloMaterial(scene, ["235,238,245", "215,220,230", "190,195,210"]);
  const steam: Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const s = MeshBuilder.CreatePlane("steam", { size: 1.6 + i * 0.6 }, scene);
    s.position.set(O.x - 1 + i * 0.15, 0.8 + i * 0.9, O.z + 0.4); s.billboardMode = Mesh.BILLBOARDMODE_ALL; s.material = steamMaterial; s.isPickable = false;
    steam.push(s);
  }

  // ---- The night sky: dark, with the city's orange glow low down ----
  const SKY_R = 700;
  const sky = MeshBuilder.CreateSphere("new york sky", { diameter: SKY_R * 2, segments: 16, sideOrientation: Mesh.BACKSIDE }, scene);
  {
    const low = new Color3(0.42, 0.3, 0.26), top = new Color3(0.04, 0.05, 0.1);
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const c = Color3.Lerp(low, top, Math.min(1, Math.max(0, pos[i + 1] / SKY_R) / 0.35));
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
  }
  const skyMaterial = new StandardMaterial("new york sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  sky.material = skyMaterial; sky.position.set(O.x, -10, O.z); sky.isPickable = false; sky.freezeWorldMatrix();

  // ---- Falling snow: two layers of flakes, each one merged mesh, sliding down and wrapping round ----
  const flakeMaterial = plain("snowflakes", new Color3(0, 0, 0), new Color3(0.95, 0.96, 1));
  flakeMaterial.disableLighting = true;
  const SNOW_H = 14;
  const layers = [0, 1].map(layer => {
    const flakes: Mesh[] = [];
    for (let i = 0; i < 260; i++) {
      const f = MeshBuilder.CreateBox("flake", { size: 0.045 }, scene);
      f.position.set(WEST - 2 + rnd() * (EAST - WEST + 4), rnd() * SNOW_H, -7 + rnd() * 20);
      flakes.push(f);
    }
    const m = Mesh.MergeMeshes(flakes, true)!;
    m.name = "falling snow"; m.material = flakeMaterial; m.isPickable = false;
    m.position.set(O.x, layer * SNOW_H, O.z);
    return m;
  });
  let drift = 0;
  const updateSnow = (dt: number) => {
    drift += dt;
    for (const m of layers) {
      m.position.y -= dt * 0.9;
      if (m.position.y < -SNOW_H) m.position.y += 2 * SNOW_H;
      m.position.x = O.x + Math.sin(drift * 0.4) * 0.6;
    }
    steam.forEach((s, i) => { s.position.y = 0.8 + i * 0.9 + Math.sin(drift * 0.8 + i) * 0.15; });
  };

  const merged = mergeByMaterial(meshes, "new york");
  const nodes: TransformNode[] = [...merged, sky, ...glows, ...steam, ...layers];
  for (const node of nodes) node.setEnabled(false);
  for (const l of lights) l.setEnabled(false);

  const area: Area = {
    name: "new york street",
    location: "NEW YORK · DECEMBER 1925",
    walls: { minX: O.x + WEST, maxX: O.x + EAST, minZ: O.z + SOUTH + 0.5, maxZ: O.z + ALLEY.end - 0.4 },
    obstacles,
    blocks,
    floorHeight: () => 0,
    camera: { minX: O.x + WEST - 1, maxX: O.x + EAST + 1, minZ: O.z + SOUTH + 0.3, maxZ: O.z + ALLEY.end - 0.2, maxY: Infinity },
    ambient: 0.42,
    sun: true,
    night: true,
    fog: 0.02,
    viewDistance: 400,
    lights,
    nodes
  };

  return {
    area,
    updateSnow,
    arrival: at(-10, 0.2), arrivalFacing: Math.PI / 2,          // in the middle of the road at the west end, looking east
    newsboySpot: at(NX + 1.4, NZ + 0.9),                         // the newsboy, by his stand
    doormanSpot: at(CX + 1.3, NORTH - 1.4),                      // the doorman, beside the club's stair
    clubDoor: at(CX - 1.5, NORTH - 1.0),                         // stand here to go in at the front
    outsideClub: at(CX - 1.6, NORTH - 2.4), outsideClubFacing: Math.PI,
    cookSpot: at((ALLEY.x0 + ALLEY.x1) / 2 - 0.3, ALLEY.end - 2.0), // the cook, smoking by the kitchen door
    kitchenDoor: at((ALLEY.x0 + ALLEY.x1) / 2, ALLEY.end - 0.9),
    outsideKitchen: at((ALLEY.x0 + ALLEY.x1) / 2, ALLEY.end - 2.6), outsideKitchenFacing: Math.PI
  };
}

// Inside the Golden Hour: a long low room, warm and smoky. The front stairs come down at the south-west; the kitchen
// door is in the east wall. A small stage at the north end with a band and a singer; round tables with little lamps;
// a long bar down the west wall; and in the north-east corner, a high-backed booth in red leather.
export function buildClub(scene: Scene, materials: Materials) {
  const red = new StandardMaterial("booth leather", scene);
  red.diffuseColor = new Color3(0.46, 0.08, 0.1); red.specularColor = new Color3(0.25, 0.15, 0.15);
  const gold = new StandardMaterial("club gold", scene);
  gold.diffuseColor = new Color3(0.78, 0.6, 0.26); gold.specularColor = new Color3(0.6, 0.5, 0.3); gold.emissiveColor = new Color3(0.12, 0.08, 0.02);
  const cloth = new StandardMaterial("club tablecloth", scene);
  cloth.diffuseColor = new Color3(0.88, 0.84, 0.76);
  const lampShade = new StandardMaterial("table lamp", scene);
  lampShade.diffuseColor = new Color3(0.3, 0.2, 0.1); lampShade.emissiveColor = new Color3(0.9, 0.6, 0.3);
  const curtain = new StandardMaterial("stage curtain", scene);
  curtain.diffuseColor = new Color3(0.38, 0.06, 0.08); curtain.specularColor = new Color3(0.05, 0.03, 0.03);
  const room = buildRoom(scene, materials, {
    name: "golden hour club",
    location: "NEW YORK · THE GOLDEN HOUR · DECEMBER 1925",
    origin: { x: 400, z: 100 },
    width: 13, depth: 9.5, height: 3.6,
    floor: materials.floorboards, walls: materials.pubWalls, ceiling: materials.ceiling,
    skirting: ["north", "south", "east", "west"],
    doors: [{ side: "south", along: -3.5, material: materials.door, arriveDistance: 2.4 }, { side: "east", along: -2.6, material: materials.door, arriveDistance: 2.4 }],
    lamps: [{ x: -3, z: -1, intensity: 0.75 }, { x: 2.5, z: -0.5, intensity: 0.75 }, { x: 0, z: 3.2, intensity: 0.9 }],
    ambient: 0.4,
    furnish: ({ box, block, add, at, materials: m, halfWidth: W, halfDepth: D }) => {
      // The stage at the north end, with its curtain and footlights.
      box("stage", -0.5, 0.2, D - 1.3, 6, 0.4, 2.6, m.wood, { solid: true });
      box("stage edge", -0.5, 0.42, D - 2.6, 6, 0.04, 0.06, gold);
      box("curtain", -0.5, 1.9, D - 0.1, 6.4, 3.2, 0.1, curtain);
      for (let x = -3; x <= 2; x += 1) box("footlight", x, 0.45, D - 2.55, 0.18, 0.06, 0.06, lampShade);
      box("piano", -2.6, 0.95, D - 0.9, 1.4, 1.1, 0.6, m.dark);
      box("drum", 1.6, 0.75, D - 0.8, 0.5, 0.5, 0.5, cloth);
      box("microphone stand", -0.5, 1.15, D - 2.3, 0.03, 1.5, 0.03, m.steel);
      // The bar down the west wall, with bottles behind it and stools in front.
      box("bar", -W + 1.4, 0.55, -0.5, 0.7, 1.1, 5.4, m.wood, { solid: true });
      box("bar top", -W + 1.4, 1.12, -0.5, 0.85, 0.05, 5.6, gold);
      for (let z = -2.8; z <= 1.8; z += 0.35) box("bottle", -W + 0.2, 1.6 + (Math.round(z * 3) % 2) * 0.4, z, 0.08, 0.3, 0.08, m.bottle);
      for (const y of [1.4, 1.8]) box("bar shelf", -W + 0.2, y, -0.5, 0.25, 0.04, 5.4, m.wood);
      for (let z = -2.5; z <= 1.5; z += 1) { box("bar stool", -W + 2.1, 0.38, z, 0.36, 0.76, 0.36, red); }
      // Round tables with cloths and little lamps.
      for (const [x, z] of [[-1.5, -1.6], [1.2, -2.6], [3.6, -1.2], [0.8, 0.6], [-1.8, 1.0], [3.4, 1.4]] as [number, number][]) {
        const t = MeshBuilder.CreateCylinder("club table", { height: 0.05, diameter: 0.9, tessellation: 16 }, scene);
        t.position = at(x, z).add(new Vector3(0, 0.76, 0)); t.material = cloth; add(t);
        box("table leg", x, 0.38, z, 0.06, 0.74, 0.06, m.dark);
        box("table lamp", x, 0.9, z, 0.14, 0.22, 0.14, lampShade);
        for (const s of [-1, 1]) { box("chair seat", x + s * 0.62, 0.45, z, 0.38, 0.06, 0.38, m.dark); box("chair back", x + s * 0.8, 0.72, z, 0.05, 0.5, 0.38, m.dark); }
        block(x - 0.5, x + 0.5, z - 0.5, z + 0.5);
      }
      // The booth in the north-east corner: a high red bench in an L, a table in it.
      box("booth bench", W - 0.5, 0.45, D - 2.0, 0.8, 0.9, 3.4, red);
      box("booth back", W - 0.12, 1.1, D - 2.0, 0.2, 1.6, 3.4, red);
      box("booth bench", W - 1.9, 0.45, D - 0.5, 2.0, 0.9, 0.8, red);
      box("booth back", W - 1.9, 1.1, D - 0.12, 2.0, 1.6, 0.2, red);
      box("booth table", W - 1.6, 0.76, D - 1.7, 1.1, 0.06, 1.4, m.wood);
      box("booth lamp", W - 1.6, 0.92, D - 1.3, 0.14, 0.22, 0.14, lampShade);
      block(W - 2.2, W, D - 2.5, D);
      block(W - 0.9, W, D - 3.7, D);
    }
  });
  const [front, kitchen] = room.doors;
  return {
    area: room.area,
    frontEntrance: front.arrive, frontFacing: front.facing, frontExit: front.use,
    kitchenEntrance: kitchen.arrive, kitchenFacing: kitchen.facing, kitchenExit: kitchen.use,
    barmanSpot: room.at(-6.5 + 0.55, -0.2),       // behind the bar
    singerSpot: room.at(-0.5, 4.75 - 2.0),        // at the microphone, on the stage
    bandSpots: [room.at(-2.6, 4.75 - 1.6), room.at(1.0, 4.75 - 1.4), room.at(2.2, 4.75 - 1.6)],
    boothSpot: room.at(6.5 - 2.6, 4.75 - 2.8),    // the man with the tie pin, standing at his booth
    stageY: 0.4
  };
}
