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
  // (1.12) The next night: the club shut for a private party (its green light out, a card on the door), and the
  // snow coming down harder.
  const closedTex = new DynamicTexture("closed card", { width: 256, height: 128 }, scene, true);
  { const c = closedTex.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#efe6cf"; c.fillRect(0, 0, 256, 128); c.fillStyle = "#2a1a12"; c.textAlign = "center";
    c.font = "bold 34px Georgia, serif"; c.fillText("CLOSED", 128, 52); c.font = "24px Georgia, serif"; c.fillText("private party", 128, 92); closedTex.update(); }
  const closedMaterial = plain("closed card", new Color3(1, 1, 1), new Color3(0.35, 0.33, 0.3)); closedMaterial.diffuseTexture = closedTex;
  const closedCard = MeshBuilder.CreatePlane("closed card", { width: 0.6, height: 0.3 }, scene);
  closedCard.position.set(O.x + CX, 1.3, O.z + NORTH - 0.07); closedCard.rotation.y = Math.PI; closedCard.material = closedMaterial;
  closedCard.isPickable = false; closedCard.isVisible = false;
  // (1.13) New Year's Eve: paper streamers strung between the lamps and lying in the snow, a 1926 banner over the
  // club, and a party behind every window. Kept apart from the rest and only shown that night.
  const nyeMeshes: Mesh[] = [];
  const streamerColours = [new Color3(0.9, 0.2, 0.25), new Color3(0.95, 0.8, 0.2), new Color3(0.2, 0.55, 0.9), new Color3(0.3, 0.8, 0.4)]
    .map((c, i) => plain(`streamer ${i}`, c.scale(0.6), c.scale(0.18)));
  const nyeBox = (x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial, ry = 0, rz = 0) => {
    const m = MeshBuilder.CreateBox("streamer", { width: w, height: h, depth: d }, scene);
    m.position.set(O.x + x, y, O.z + z); m.rotation.y = ry; m.rotation.z = rz; m.material = material; nyeMeshes.push(m); return m;
  };
  // Strung across the street in sagging zig-zags, from the north houses to the south ones.
  for (const [k, x] of [-10, -5, 0.5, 6, 11].entries()) {
    for (let s = 0; s < 6; s++) {
      const z0 = NORTH - 0.4 - s * ((NORTH - SOUTH - 0.8) / 6), z1 = z0 - (NORTH - SOUTH - 0.8) / 6;
      const sag = (t: number) => 6.2 - Math.sin(t * Math.PI) * 1.1;
      const t0 = s / 6, t1 = (s + 1) / 6;
      const y0 = sag(t0), y1 = sag(t1), len = Math.hypot(z1 - z0, y1 - y0);
      const piece = nyeBox(x + (s % 2 ? 0.25 : -0.25), (y0 + y1) / 2, (z0 + z1) / 2, 0.06, 0.04, len, streamerColours[(k + s) % 4]);
      piece.rotation.x = Math.atan2(y1 - y0, z0 - z1);
    }
  }
  // Bits of streamer lying in the snow.
  for (let i = 0; i < 40; i++) nyeBox(WEST + rnd() * (EAST - WEST), 0.07, SOUTH + 1 + rnd() * (NORTH - SOUTH - 2), 0.22 + rnd() * 0.3, 0.015, 0.04, streamerColours[i % 4], rnd() * 3);
  const bannerTex = new DynamicTexture("1926 banner", { width: 512, height: 128 }, scene, true);
  { const c = bannerTex.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#1a1208"; c.fillRect(0, 0, 512, 128); c.fillStyle = "#f4d27a"; c.textAlign = "center";
    c.font = "bold 58px Georgia, serif"; c.fillText("★ 1926 ★", 256, 84); bannerTex.update(); }
  const bannerMaterial = plain("1926 banner", new Color3(1, 1, 1), new Color3(0.7, 0.6, 0.4)); bannerMaterial.diffuseTexture = bannerTex;
  const banner = MeshBuilder.CreatePlane("1926 banner", { width: 2.4, height: 0.6 }, scene);
  banner.position.set(O.x + CX, 4.2, O.z + NORTH - 0.06); banner.rotation.y = Math.PI; banner.material = bannerMaterial;
  const nyeNodes: Mesh[] = [...mergeByMaterial(nyeMeshes, "new year streamers"), banner];
  for (const m of nyeNodes) { m.isPickable = false; m.isVisible = false; }

  const greenOn = green.emissiveColor.clone();
  const darkWindowOff = darkWindow.emissiveColor.clone();
  let snowSpeed = 0.9;
  // (1.12) "late" = the next night; (1.13) "newyear" = New Year's Eve.
  const setPhase = (phase: "first" | "late" | "newyear") => {
    const late = phase === "late", nye = phase === "newyear";
    closedCard.isVisible = late;
    green.emissiveColor = late ? new Color3(0.02, 0.05, 0.03) : greenOn;
    clubLight.intensity = late ? 0 : 0.6;
    snowSpeed = late ? 1.7 : nye ? 0.6 : 0.9;
    area.ambient = late ? 0.36 : nye ? 0.46 : 0.42;
    darkWindow.emissiveColor = nye ? new Color3(0.8, 0.6, 0.36) : darkWindowOff; // a party behind every window
    for (const m of nyeNodes) m.isVisible = nye;
    area.location = late ? "NEW YORK · THE NEXT NIGHT · DECEMBER 1925" : nye ? "NEW YORK · NEW YEAR'S EVE · 1925" : "NEW YORK · DECEMBER 1925";
  };
  let drift = 0;
  const updateSnow = (dt: number) => {
    drift += dt;
    for (const m of layers) {
      m.position.y -= dt * snowSpeed;
      if (m.position.y < -SNOW_H) m.position.y += 2 * SNOW_H;
      m.position.x = O.x + Math.sin(drift * 0.4) * 0.6;
    }
    steam.forEach((s, i) => { s.position.y = 0.8 + i * 0.9 + Math.sin(drift * 0.8 + i) * 0.15; });
  };

  const merged = mergeByMaterial(meshes, "new york");
  const nodes: TransformNode[] = [...merged, sky, ...glows, ...steam, ...layers, closedCard, ...nyeNodes];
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
    setPhase,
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

// (1.13) The cellar under the Golden Hour's stage, New Year's Eve: brick arches, barrels, a coal chute, and in the
// middle Mr. Crane's ring, cracked, as tall as a door, wired across the floor to a switchboard on the east wall.
// The stairs come down from the kitchen at the south-west.
export function buildCellar(scene: Scene, materials: Materials) {
  const metal = new StandardMaterial("ring metal", scene);
  metal.diffuseColor = new Color3(0.12, 0.12, 0.14); metal.specularColor = new Color3(0.45, 0.45, 0.5); metal.specularPower = 40;
  const copper = new StandardMaterial("copper wire", scene);
  copper.diffuseColor = new Color3(0.55, 0.3, 0.16); copper.specularColor = new Color3(0.5, 0.35, 0.2);
  const cable = new StandardMaterial("black cable", scene);
  cable.diffuseColor = new Color3(0.05, 0.05, 0.05);
  const crackGlow = new StandardMaterial("ring crack", scene);
  crackGlow.diffuseColor = new Color3(0, 0, 0); crackGlow.emissiveColor = new Color3(0.6, 0.85, 1); crackGlow.disableLighting = true;
  const barrelWood = new StandardMaterial("barrel", scene);
  barrelWood.diffuseColor = new Color3(0.36, 0.22, 0.12);
  const coal = new StandardMaterial("coal", scene);
  coal.diffuseColor = new Color3(0.04, 0.04, 0.045); coal.specularColor = new Color3(0.3, 0.3, 0.3);
  const RING_X = 0.5, RING_Z = 2.3, RING_Y = 1.45, RING_D = 2.4;
  const room = buildRoom(scene, materials, {
    name: "golden hour cellar",
    location: "NEW YORK · UNDER THE GOLDEN HOUR · NEW YEAR'S EVE 1925",
    origin: { x: 430, z: 100 },
    width: 11, depth: 8, height: 3.0,
    floor: materials.road, walls: materials.brick2, ceiling: materials.dark,
    doors: [{ side: "south", along: -3.6, material: materials.dark, arriveDistance: 1.8 }],
    lamps: [{ x: -2.8, z: -1.2, intensity: 0.55 }, { x: 3.4, z: -1.0, intensity: 0.45 }],
    ambient: 0.36,
    furnish: ({ box, block, add, at, materials: m, halfWidth: W, halfDepth: D, height: H }) => {
      // Brick arches: piers on both long walls, with a brick rib across the ceiling between them.
      for (const z of [-1.6, 1.4]) {
        for (const s of [-1, 1]) box("brick pier", s * (W - 0.25), H / 2, z, 0.5, H, 0.6, m.brick, { solid: true });
        box("brick rib", 0, H - 0.2, z, 2 * W, 0.4, 0.6, m.brick);
        for (const s of [-1, 1]) { const haunch = box("arch haunch", s * (W - 0.9), H - 0.55, z, 1.2, 0.5, 0.6, m.brick); haunch.rotation.z = s * 0.5; }
      }
      // Barrels along the west wall, lying on their sides two high, and one standing.
      for (let i = 0; i < 3; i++) for (let j = 0; j < (i === 1 ? 2 : 1); j++) {
        const b = MeshBuilder.CreateCylinder("barrel", { height: 1.0, diameterTop: 0.62, diameterBottom: 0.62, tessellation: 12 }, scene);
        b.position = at(-W + 0.45, -0.2 + i * 0.68).add(new Vector3(0, 0.32 + j * 0.6, 0)); b.rotation.z = Math.PI / 2; b.material = barrelWood; add(b);
      }
      block(-W, -W + 1.0, -0.6, 1.5);
      const standing = MeshBuilder.CreateCylinder("barrel", { height: 0.95, diameter: 0.66, tessellation: 12 }, scene);
      standing.position = at(-W + 0.6, -2.6).add(new Vector3(0, 0.48, 0)); standing.material = barrelWood; add(standing);
      block(-W, -W + 1.0, -3.0, -2.2);
      // The coal chute in the north-west corner, sloping down from a hatch high in the wall, and its heap.
      const chute = box("coal chute", -W + 1.4, 1.9, D - 0.7, 0.8, 0.08, 1.8, m.steel); chute.rotation.x = -0.75;
      box("coal hatch", -W + 1.4, 2.6, D - 0.03, 0.9, 0.6, 0.05, m.dark);
      const heap = MeshBuilder.CreateSphere("coal heap", { diameter: 1.6, segments: 6 }, scene);
      heap.scaling.y = 0.4; heap.position = at(-W + 1.4, D - 1.6).add(new Vector3(0, 0.15, 0)); heap.material = coal; add(heap);
      block(-W + 0.6, -W + 2.2, D - 2.3, D);
      // Crane's notebook, open on an upturned crate by the barrels, with a lamp.
      box("crate", -3.0, 0.35, 1.3, 0.8, 0.7, 0.6, m.wood, { solid: true });
      box("notebook", -3.0, 0.72, 1.25, 0.36, 0.03, 0.26, m.paper);
      box("pencil", -2.85, 0.75, 1.2, 0.02, 0.02, 0.18, m.dark);
      // The ring: a dark-metal ring as tall as a door, standing on a plinth, braced with iron struts.
      const ring = MeshBuilder.CreateTorus("crane's ring", { diameter: RING_D, thickness: 0.26, tessellation: 32 }, scene);
      ring.position = at(RING_X, RING_Z).add(new Vector3(0, RING_Y, 0)); ring.rotation.x = Math.PI / 2; ring.material = metal; add(ring);
      box("ring plinth", RING_X, 0.1, RING_Z, 1.8, 0.2, 0.7, m.dark);
      for (const s of [-1, 1]) { const strut = box("ring strut", RING_X + s * 0.85, 0.5, RING_Z, 0.08, 1.0, 0.08, m.steel); strut.rotation.z = s * 0.5; }
      for (let k = 0; k < 8; k++) { // copper coils round the ring
        const a = k * Math.PI / 4;
        box("ring coil", RING_X + Math.cos(a) * RING_D / 2, RING_Y + Math.sin(a) * RING_D / 2, RING_Z, 0.32, 0.32, 0.36, copper, { rotY: 0 }).rotation.z = a;
      }
      // The crack, across the top right of the ring, glowing faintly.
      const crack = box("ring crack", RING_X + 0.72, RING_Y + 0.88, RING_Z - 0.14, 0.05, 0.34, 0.03, crackGlow); crack.rotation.z = -0.7;
      block(RING_X - 1.3, RING_X + 1.3, RING_Z - 0.45, RING_Z + 0.45);
      // The cables: from the ring across the floor to a junction box, then to the switchboard on the east wall.
      for (const dz of [-0.12, 0, 0.12]) box("cable", (RING_X + 1.2 + W) / 2, 0.04, 1.5 + dz, W - RING_X - 1.2, 0.06, 0.06, cable);
      box("junction box", 3.0, 0.2, 1.5, 0.5, 0.4, 0.5, m.steel, { solid: true });
      for (const dx of [-0.1, 0.1]) box("cable up the wall", W - 0.08, 1.0, 1.5 + dx, 0.05, 2.0, 0.05, cable);
      box("cable to the ceiling", W - 0.08, 2.4, 0.4, 0.05, 1.2, 0.05, cable); // from the city's mains above
      // The switchboard: a slate panel with dials and the big knife switch.
      box("switchboard", W - 0.08, 1.4, 0.6, 0.08, 1.3, 1.3, m.soot);
      for (const dz of [-0.35, 0.35]) box("dial", W - 0.14, 1.75, 0.6 + dz, 0.04, 0.22, 0.22, m.paper);
      box("knife switch", W - 0.2, 1.25, 0.6, 0.12, 0.5, 0.08, copper);
      box("switch handle", W - 0.35, 1.5, 0.6, 0.3, 0.08, 0.08, m.dark);
      block(W - 0.4, W, -0.2, 1.4);
      // The chair he put out for his guest, by the switchboard.
      box("chair seat", 4.7, 0.45, -1.4, 0.42, 0.06, 0.42, m.wood);
      box("chair back", 4.92, 0.75, -1.4, 0.05, 0.6, 0.42, m.wood);
      for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) box("chair leg", 4.7 + dx, 0.22, -1.4 + dz, 0.04, 0.44, 0.04, m.dark);
      block(4.45, 4.95, -1.65, -1.15);
    }
  });
  // The light inside the ring: a disc of cold blue that flickers while the ring hums (kept apart, not merged).
  const glowMaterial = new StandardMaterial("ring glow", scene);
  glowMaterial.diffuseColor = new Color3(0, 0, 0); glowMaterial.emissiveColor = new Color3(0.45, 0.7, 1); glowMaterial.disableLighting = true;
  glowMaterial.alpha = 0.3; glowMaterial.backFaceCulling = false;
  const glow = MeshBuilder.CreateDisc("ring glow", { radius: RING_D / 2 - 0.12, tessellation: 32 }, scene);
  glow.position = room.at(RING_X, RING_Z).add(new Vector3(0, RING_Y, 0)); glow.material = glowMaterial; glow.isPickable = false;
  glow.setEnabled(false);
  room.area.nodes.push(glow);
  const ringLight = new PointLight("ring light", room.at(RING_X, RING_Z - 0.8).add(new Vector3(0, RING_Y, 0)), scene);
  ringLight.diffuse = new Color3(0.5, 0.75, 1); ringLight.intensity = 0.7; ringLight.range = 7; ringLight.setEnabled(false);
  room.area.lights.push(ringLight);
  let humming = true, time = 0;
  const setRing = (on: boolean) => { humming = on; glow.isVisible = on; ringLight.diffuse = on ? new Color3(0.5, 0.75, 1) : new Color3(0, 0, 0); };
  const update = (dt: number) => {
    if (!humming) return;
    time += dt;
    const flicker = 0.5 + 0.5 * Math.sin(time * 7) * Math.sin(time * 2.3 + 1) + (Math.sin(time * 31) > 0.97 ? 0.6 : 0);
    glowMaterial.alpha = 0.18 + 0.22 * flicker;
    ringLight.intensity = 0.4 + 0.6 * flicker;
  };
  const [stairs] = room.doors;
  return {
    area: room.area, update, setRing,
    entrance: stairs.arrive, entranceFacing: stairs.facing, stairs: stairs.use,
    craneSpot: room.at(4.4, 0.2),        // at the switchboard
    haleSpot: room.at(-1.8, -2.1),       // at the bottom of the stairs
    wiringSpot: room.at(3.0, 0.8),       // by the junction box
    notebookSpot: room.at(-3.0, 0.6),    // at the crate
    crackSpot: room.at(RING_X + 0.5, 1.2) // in front of the ring
  };
}

// (1.12) Mr. Crane's rooftop, above the Golden Hour, the next night: snow on the tar, a parapet all round, water tanks
// on legs, chimneys, a pigeon loft, and a little glass greenhouse where he grows oranges in winter. The fire escape
// comes up at the west end; below and all around, the city, its windows lit. Built far from everything else.
export function buildRooftop(scene: Scene, materials: Materials) {
  const R = { x: 3200, z: 3200 };
  const HW = 8, HD = 6;
  const at = (x: number, z: number) => new Vector3(R.x + x, 0, R.z + z);
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  const meshes: Mesh[] = [];
  let seed = 83;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const plain = (name: string, colour: Color3, emissive?: Color3) => {
    const m = new StandardMaterial(name, scene);
    m.diffuseColor = colour; m.specularColor = new Color3(0.05, 0.05, 0.05);
    if (emissive) m.emissiveColor = emissive;
    m.maxSimultaneousLights = 4;
    return m;
  };
  const box = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial, ry = 0) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(R.x + x, y, R.z + z); m.rotation.y = ry; m.material = material; meshes.push(m); return m;
  };
  const cyl = (name: string, x: number, y: number, z: number, h: number, d: number, material: StandardMaterial, tess = 14) => {
    const m = MeshBuilder.CreateCylinder(name, { height: h, diameter: d, tessellation: tess }, scene);
    m.position.set(R.x + x, y, R.z + z); m.material = material; meshes.push(m); return m;
  };
  const solid = (x0: number, x1: number, z0: number, z1: number) => blocks.push({ minX: R.x + x0, maxX: R.x + x1, minZ: R.z + z0, maxZ: R.z + z1 });

  const snow = plain("roof snow", new Color3(0.72, 0.74, 0.8));
  const tar = plain("parapet", new Color3(0.36, 0.22, 0.18));
  const coping = plain("coping stone", new Color3(0.6, 0.6, 0.6));
  const iron = plain("iron", new Color3(0.06, 0.06, 0.07));
  const tankWood = plain("water tank", new Color3(0.36, 0.26, 0.18));
  const soot = plain("chimney", new Color3(0.3, 0.18, 0.15));
  const loftWood = plain("pigeon loft", new Color3(0.42, 0.36, 0.28));
  const glassFrame = plain("greenhouse frame", new Color3(0.82, 0.82, 0.78));
  const glass = plain("greenhouse glass", new Color3(0.5, 0.62, 0.58), new Color3(0.32, 0.28, 0.16)); glass.alpha = 0.35;
  const leaves = plain("orange leaves", new Color3(0.1, 0.26, 0.12));
  const orange = plain("oranges", new Color3(0.9, 0.48, 0.1), new Color3(0.4, 0.18, 0.02));
  const brick = plain("city brick", new Color3(0.2, 0.15, 0.14));
  const lit = plain("city windows", new Color3(0.1, 0.08, 0.05), new Color3(0.95, 0.75, 0.42));
  const pigeon = plain("pigeons", new Color3(0.5, 0.52, 0.56));

  // The roof, the parapet with its coping, and the top of the fire escape at the west end.
  box("roof", 0, -0.1, 0, 2 * HW + 1, 0.2, 2 * HD + 1, snow);
  for (const z of [-HD - 0.3, HD + 0.3]) { box("parapet", 0, 0.45, z, 2 * HW + 1.2, 0.9, 0.4, tar); box("coping", 0, 0.93, z, 2 * HW + 1.4, 0.08, 0.5, coping); }
  for (const x of [-HW - 0.3, HW + 0.3]) { box("parapet", x, 0.45, 0, 0.4, 0.9, 2 * HD + 1.2, tar); box("coping", x, 0.93, 0, 0.5, 0.08, 2 * HD + 1.4, coping); }
  box("fire escape rail", -HW - 0.3, 1.5, -3.6, 0.06, 1.2, 1.2, iron);
  for (const s of [-1, 1]) box("ladder side", -HW - 0.55, 1.0, -3.6 + s * 0.3, 0.05, 2.2, 0.05, iron);
  for (let k = 0; k < 5; k++) box("ladder rung", -HW - 0.55, 0.2 + k * 0.4, -3.6, 0.05, 0.04, 0.6, iron);
  // Two water tanks on iron legs (north-west and north-east), with conical lids.
  for (const [x, z] of [[-4.5, 4.0], [5.6, 3.8]] as [number, number][]) {
    for (const [dx, dz] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) box("tank leg", x + dx, 1.0, z + dz, 0.12, 2.0, 0.12, iron);
    cyl("water tank", x, 3.2, z, 2.4, 2.6, tankWood);
    const lid = MeshBuilder.CreateCylinder("tank lid", { height: 0.8, diameterTop: 0.1, diameterBottom: 2.8, tessellation: 14 }, scene);
    lid.position.set(R.x + x, 4.8, R.z + z); lid.material = iron; meshes.push(lid);
    for (const y of [2.4, 3.2, 4.0]) cyl("tank hoop", x, y, z, 0.06, 2.64, iron);
    solid(x - 1.1, x + 1.1, z - 1.1, z + 1.1);
  }
  // Chimneys.
  for (const [x, z] of [[-1.5, -4.6], [1.6, 4.8], [7.0, -1.0]] as [number, number][]) { box("chimney", x, 1.0, z, 0.8, 2.0, 0.8, soot); box("chimney pot", x, 2.15, z, 0.3, 0.3, 0.3, soot); solid(x - 0.45, x + 0.45, z - 0.45, z + 0.45); }
  // The pigeon loft: a little wooden shed with a wire front, and pigeons on its roof.
  const PX = -5.2, PZ = -3.4;
  box("pigeon loft", PX, 0.9, PZ, 2.2, 1.8, 1.2, loftWood);
  const loftRoof = box("loft roof", PX, 1.95, PZ, 2.5, 0.1, 1.5, tar); loftRoof.rotation.x = 0.15;
  box("loft wire", PX, 0.9, PZ + 0.62, 1.8, 1.2, 0.02, iron);
  for (let i = 0; i < 4; i++) { const b = box("pigeon", PX - 0.8 + i * 0.5, 2.12, PZ + (rnd() - 0.5) * 0.4, 0.14, 0.12, 0.24, pigeon); b.rotation.y = rnd() * 3; }
  solid(PX - 1.2, PX + 1.2, PZ - 0.7, PZ + 0.7);
  // The greenhouse: a glass box on a white frame, warm inside, three little orange trees in tubs.
  const GX = 4.2, GZ = -2.6, GW = 3.0, GD = 2.2, GH = 2.3;
  box("greenhouse glass", GX, GH / 2, GZ, GW, GH, GD, glass);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box("greenhouse post", GX + sx * GW / 2, GH / 2, GZ + sz * GD / 2, 0.06, GH, 0.06, glassFrame);
  box("greenhouse ridge", GX, GH, GZ, GW + 0.1, 0.06, GD + 0.1, glassFrame);
  for (let i = 0; i < 3; i++) {
    const x = GX - 0.9 + i * 0.9;
    cyl("tub", x, 0.25, GZ, 0.5, 0.45, tankWood, 10);
    const crown = MeshBuilder.CreateSphere("orange tree", { diameter: 0.9, segments: 6 }, scene);
    crown.position.set(R.x + x, 1.05, R.z + GZ); crown.material = leaves; meshes.push(crown);
    for (let k = 0; k < 5; k++) { const o = MeshBuilder.CreateSphere("orange", { diameter: 0.11, segments: 4 }, scene); const a = rnd() * 6.28; o.position.set(R.x + x + Math.cos(a) * 0.42, 1.0 + rnd() * 0.3, R.z + GZ + Math.sin(a) * 0.42); o.material = orange; meshes.push(o); }
  }
  solid(GX - GW / 2 - 0.1, GX + GW / 2 + 0.1, GZ - GD / 2 - 0.1, GZ + GD / 2 + 0.1);
  // Two chairs and a little table outside the greenhouse door.
  box("roof table", GX - 0.6, 0.7, GZ + 1.9, 0.7, 0.05, 0.7, iron);
  box("roof table leg", GX - 0.6, 0.35, GZ + 1.9, 0.06, 0.7, 0.06, iron);
  solid(GX - 1.0, GX - 0.2, GZ + 1.5, GZ + 2.3);

  // The city all round: blocks of buildings below the roof, a few taller ones, windows lit at random.
  for (let i = 0; i < 70; i++) {
    const a = rnd() * Math.PI * 2, r = 22 + rnd() * 160;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const tall = rnd() < 0.18, h = tall ? 30 + rnd() * 70 : 6 + rnd() * 18, w = 8 + rnd() * 14;
    box("city block", x, -20 + h / 2, z, w, h, w * (0.6 + rnd() * 0.6), brick, a);
    for (let k = 0; k < (tall ? 10 : 4); k++) box("city window", x + (rnd() - 0.5) * w * 0.8, -20 + rnd() * h, z + (rnd() - 0.5) * w * 0.6, 0.9, 1.3, w + 0.1, lit, a);
  }
  // And one tower far off to the south, lit to the top.
  box("far tower", 10, 30, -260, 30, 100, 30, brick);
  for (let k = 0; k < 18; k++) box("far tower window", 10 + (rnd() - 0.5) * 24, -15 + k * 7, -260 + 15.1, 1.2, 1.6, 0.1, lit);

  // Light: a warm glow from the greenhouse, and a lamp over the fire escape.
  const lights: PointLight[] = [];
  const warm = new PointLight("greenhouse glow", new Vector3(R.x + GX, 1.8, R.z + GZ), scene);
  warm.diffuse = new Color3(1, 0.72, 0.4); warm.intensity = 0.9; warm.range = 9; lights.push(warm);
  const lamp = new PointLight("roof lamp", new Vector3(R.x - HW + 0.6, 2.6, R.z - 3.6), scene);
  lamp.diffuse = new Color3(1, 0.82, 0.58); lamp.intensity = 0.6; lamp.range = 8; lights.push(lamp);
  box("roof lamp", -HW + 0.2, 2.5, -3.6, 0.25, 0.3, 0.25, plain("roof lamp glass", new Color3(0.2, 0.18, 0.12), new Color3(1, 0.85, 0.6)));
  box("roof lamp arm", -HW - 0.1, 2.7, -3.6, 0.6, 0.05, 0.05, iron);

  // The sky: like the street's, the city's orange glow low down.
  const SKY_R = 700;
  const sky = MeshBuilder.CreateSphere("rooftop sky", { diameter: SKY_R * 2, segments: 16, sideOrientation: Mesh.BACKSIDE }, scene);
  {
    const low = new Color3(0.46, 0.32, 0.26), top = new Color3(0.04, 0.05, 0.1);
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const c = Color3.Lerp(low, top, Math.min(1, Math.max(0, (pos[i + 1] + 60) / SKY_R) / 0.35));
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
  }
  const skyMaterial = new StandardMaterial("rooftop sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  sky.material = skyMaterial; sky.position.set(R.x, -10, R.z); sky.isPickable = false; sky.freezeWorldMatrix();

  // Snow, falling hard (one merged layer, sliding down and wrapping round).
  const flakeMaterial = plain("snowflakes", new Color3(0, 0, 0), new Color3(0.95, 0.96, 1)); flakeMaterial.disableLighting = true;
  const SNOW_H = 12;
  const layers = [0, 1].map(layer => {
    const flakes: Mesh[] = [];
    for (let i = 0; i < 220; i++) { const fl = MeshBuilder.CreateBox("flake", { size: 0.045 }, scene); fl.position.set(-HW - 3 + rnd() * (2 * HW + 6), rnd() * SNOW_H, -HD - 3 + rnd() * (2 * HD + 6)); flakes.push(fl); }
    const m = Mesh.MergeMeshes(flakes, true)!; m.name = "falling snow"; m.material = flakeMaterial; m.isPickable = false;
    m.position.set(R.x, layer * SNOW_H, R.z); return m;
  });
  let drift = 0;
  const updateSnow = (dt: number) => {
    drift += dt;
    for (const m of layers) { m.position.y -= dt * 1.6; if (m.position.y < -SNOW_H) m.position.y += 2 * SNOW_H; m.position.x = R.x + Math.sin(drift * 0.5) * 0.8; }
  };

  const merged = mergeByMaterial(meshes, "rooftop");
  const nodes: TransformNode[] = [...merged, sky, ...layers];
  for (const node of nodes) node.setEnabled(false);
  for (const l of lights) l.setEnabled(false);

  const area: Area = {
    name: "crane rooftop",
    location: "NEW YORK · ABOVE THE GOLDEN HOUR · DECEMBER 1925",
    walls: { minX: R.x - HW, maxX: R.x + HW, minZ: R.z - HD, maxZ: R.z + HD },
    obstacles,
    blocks,
    floorHeight: () => 0,
    camera: { minX: R.x - HW - 0.3, maxX: R.x + HW + 0.3, minZ: R.z - HD - 0.3, maxZ: R.z + HD + 0.3, maxY: Infinity },
    ambient: 0.4,
    sun: true,
    night: true,
    fog: 0.012,
    viewDistance: 500,
    lights,
    nodes
  };
  return {
    area,
    updateSnow,
    arrival: at(-HW + 1.0, -3.6), arrivalFacing: Math.PI / 2,  // at the top of the fire escape, looking east along the roof
    ladderSpot: at(-HW + 0.4, -3.6),                            // back down the fire escape
    haleSpot: at(PX + 0.4, PZ + 1.6),                           // Miss Hale, by the pigeon loft
    craneSpot: at(GX + 0.6, GZ + 1.7),                          // Mr. Crane, outside his greenhouse
    greenhouseSpot: at(GX - 1.5, GZ + 1.3)                      // looking in at the oranges
  };
}