// Paris, May 1889 (Prototype 1.2): the Champ de Mars during the Exposition Universelle, the second mission.
// Like the wharf, it's built far from everything else, out of sight.
//   - the avenue: a gravel promenade between two rows of chestnut trees in blossom, lawns, benches, gas lamps and
//     the new electric arc lamps, a green poster column, and a banner across the far end;
//   - on both sides, exhibition pavilions: pale stone, tall glass bays, domes and flags;
//   - on the left, a café with a striped awning and a terrace of marble tables;
//   - on the right, the Société de l'Héritage's small green pavilion: closed, guarded, lit all night;
//   - at the end of the avenue, the iron tower (built in code, seen from the avenue, not climbable), and behind
//     you the great glass hall of machines;
//   - a warm pink-gold spring evening: a painted sky, a few lit clouds and a light haze (scene.ts, warm);
//   - (1.3) night, from chapter two: a dark blue sky with stars and a moon, brighter lamps, the tower lit up
//     (setNight); a gate onto the Avenue de Suffren, and the workmen's gate under the tower.
// Scenery that never moves is merged into one mesh per material, so the whole avenue costs few draw calls.
// The inside of the Société's pavilion is a room (buildRoom), at the bottom of this file.
import {
  Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, PointLight, Light, TransformNode, DynamicTexture, Texture,
  VertexBuffer, Quaternion
} from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { makeHaloMaterial, mergeByMaterial } from "./world";
import { buildRoom } from "./rooms";

// Where the avenue is, and its size. The tower is at the -z end.
const O = { x: -300, z: 0 };
const HALF_W = 9.2;   // you can walk from lawn to lawn (and among the café tables)
const NORTH = 20;     // the top of the avenue, where you arrive
const SOUTH = -22;    // as far as you can walk towards the tower (the avenue goes on)
const FRONT = 10;     // the pavilion fronts on both sides
const TREE_X = 5.3;   // the two rows of chestnut trees, at the edges of the promenade (wide apart, so the tower shows between them)
const TOWER_Z = -75;  // the tower, at the end of the avenue

export function buildParis(scene: Scene, materials: Materials) {
  const at = (x: number, z: number) => new Vector3(O.x + x, 0, O.z + z);
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  const staticMeshes: Mesh[] = [];
  const inside = (z: number) => z > SOUTH - 1 && z < NORTH + 1; // only things you can reach need collisions
  const keep = (m: Mesh, material: StandardMaterial) => { m.material = material; staticMeshes.push(m); return m; };
  const box = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial, ry = 0, rz = 0, rx = 0) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(O.x + x, y, O.z + z); m.rotation.set(rx, ry, rz);
    return keep(m, material);
  };
  const cylinder = (name: string, x: number, y: number, z: number, d: number, h: number, material: StandardMaterial, seg = 12, dTop = d) => {
    const m = MeshBuilder.CreateCylinder(name, { diameterBottom: d, diameterTop: dTop, height: h, tessellation: seg }, scene);
    m.position.set(O.x + x, y, O.z + z);
    return keep(m, material);
  };
  const ball = (name: string, x: number, y: number, z: number, d: number, material: StandardMaterial, sx = 1, sy = 1, sz = 1, seg = 8) => {
    const m = MeshBuilder.CreateSphere(name, { diameter: d, segments: seg }, scene);
    m.position.set(O.x + x, y, O.z + z); m.scaling.set(sx, sy, sz);
    return keep(m, material);
  };
  // A straight beam or pole from a to b (local x, y, z).
  const line = (name: string, a: Vector3, b: Vector3, d: number, material: StandardMaterial, seg = 6) => {
    const dir = b.subtract(a);
    const m = MeshBuilder.CreateCylinder(name, { height: dir.length(), diameter: d, tessellation: seg }, scene);
    m.position = a.add(b).scale(0.5).add(new Vector3(O.x, 0, O.z));
    m.rotationQuaternion = new Quaternion();
    Quaternion.FromUnitVectorsToRef(Vector3.Up(), dir.normalize(), m.rotationQuaternion);
    return keep(m, material);
  };
  const solid = (x: number, z: number, w: number, d: number) =>
    blocks.push({ minX: O.x + x - w / 2, maxX: O.x + x + w / 2, minZ: O.z + z - d / 2, maxZ: O.z + z + d / 2 });

  // ---- Materials of its own (lit by the sky, the evening sun and the avenue's three lamps) ----
  const plain = (name: string, colour: Color3, emissive?: Color3) => {
    const m = new StandardMaterial(name, scene);
    m.diffuseColor = colour; m.specularColor = new Color3(0.05, 0.05, 0.05);
    if (emissive) m.emissiveColor = emissive;
    m.maxSimultaneousLights = 6;
    return m;
  };
  // A fine speckled pattern (gravel, grass), laid out by real size: tile = metres per copy.
  const speckled = (name: string, base: string, dots: string[], count: number, tile: number) => {
    const t = new DynamicTexture(name, 256, scene, true);
    const c = t.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = base; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < count; i++) {
      c.fillStyle = dots[i % dots.length];
      const s = 1 + Math.random() * 2.5;
      c.fillRect(Math.random() * 256, Math.random() * 256, s, s);
    }
    t.update();
    t.wrapU = t.wrapV = Texture.WRAP_ADDRESSMODE;
    t.anisotropicFilteringLevel = 4;
    const m = plain(name, new Color3(1, 1, 1));
    m.diffuseTexture = t; m.metadata = { tile };
    return m;
  };
  const gravel = speckled("gravel", "#b3a184", ["#8c7b64", "#d3c4a8", "#9f8a6e", "#6d6050"], 2600, 2.5);
  const lawn = speckled("lawn", "#4b6a32", ["#3a5226", "#5d7c3c", "#6e8e46", "#2d431e"], 3000, 2);
  const paleStone = plain("pale stone", new Color3(0.86, 0.8, 0.68));
  const cream = plain("cream render", new Color3(0.9, 0.82, 0.66));
  const ochre = plain("ochre render", new Color3(0.8, 0.62, 0.42));
  const glass = plain("pavilion glass", new Color3(0.32, 0.4, 0.46), new Color3(0.26, 0.21, 0.16)); // warm light inside
  glass.specularColor = new Color3(0.5, 0.45, 0.4);
  const copper = plain("copper dome", new Color3(0.32, 0.52, 0.46));
  const ironGreen = plain("green ironwork", new Color3(0.13, 0.22, 0.17));
  const trunk = plain("chestnut bark", new Color3(0.24, 0.18, 0.13));
  const leaves = plain("chestnut leaves", new Color3(0.24, 0.36, 0.17));
  const blossom = plain("chestnut blossom", new Color3(0.95, 0.88, 0.86), new Color3(0.22, 0.17, 0.17));
  const flagColours = [
    plain("flag red", new Color3(0.75, 0.13, 0.12)), plain("flag white", new Color3(0.93, 0.9, 0.86)),
    plain("flag blue", new Color3(0.13, 0.2, 0.55)), plain("flag gold", new Color3(0.86, 0.66, 0.2)),
    plain("flag green", new Color3(0.15, 0.45, 0.26))
  ];
  const [flagRed, flagWhite, flagBlue] = flagColours;
  const marble = plain("marble", new Color3(0.88, 0.87, 0.83));
  marble.specularColor = new Color3(0.3, 0.3, 0.3);
  const litWindow = plain("café window", new Color3(0.45, 0.3, 0.15), new Color3(0.66, 0.44, 0.2));
  const societyGreen = plain("société green", new Color3(0.12, 0.2, 0.16));
  const electricWindow = plain("electric window", new Color3(0.7, 0.76, 0.82), new Color3(0.72, 0.8, 0.88)); // lit all night
  const arcGlobe = plain("arc lamp globe", new Color3(1, 1, 1), new Color3(0.95, 0.97, 1));
  const towerIron = plain("tower iron", new Color3(0.44, 0.25, 0.18));

  // ---- The ground: gravel everywhere, the lawns along both sides ----
  const ground = MeshBuilder.CreateGround("champ de mars", { width: 240, height: 240 }, scene);
  ground.position.set(O.x, 0, O.z - 60); keep(ground, gravel);
  // Lawns on both sides, from the far end up past where you arrive. The café terrace (left) and the path to the
  // Société's door (right) cut through them.
  const lawnStrip = (side: -1 | 1, z0: number, z1: number) => {
    const x = side * (TREE_X + 0.6 + (HALF_W + 0.8 - TREE_X - 0.6) / 2), w = HALF_W + 0.8 - TREE_X - 0.6;
    box("lawn", x, 0.02, (z0 + z1) / 2, w, 0.04, z1 - z0, lawn);
    box("lawn kerb", side * (TREE_X + 0.6), 0.05, (z0 + z1) / 2, 0.12, 0.1, z1 - z0, paleStone);
  };
  lawnStrip(-1, 12.5, 30); lawnStrip(-1, -70, -3.5);
  lawnStrip(1, -7, 30); lawnStrip(1, -70, -11);

  // ---- Chestnut trees in blossom, in two rows down the avenue ----
  const tree = (x: number, z: number, k: number) => {
    cylinder("chestnut trunk", x, 2.0, z, 0.36, 4.0, trunk, 7, 0.24);
    const j = (n: number) => Math.sin(k * 12.9898 + n * 78.233) * 0.5; // a little difference between trees
    // The crown leans out over the lawn a little, away from the promenade.
    const out = Math.sign(x) * 0.4;
    ball("chestnut leaves", x + out, 5.0, z, 3.5, leaves, 1, 0.78, 1, 7);
    ball("chestnut leaves", x + out + 0.9 + j(1), 5.5, z - 0.6, 2.6, leaves, 1, 0.85, 1, 6);
    ball("chestnut leaves", x + out - 0.8, 5.7 + j(2), z + 0.7, 2.5, leaves, 1, 0.85, 1, 6);
    ball("chestnut leaves", x + out + j(3), 6.4, z + j(4), 2.2, leaves, 1, 0.9, 1, 6);
    // The "candles" of blossom: small upright cones of white, sitting on the outside of the leaves.
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4 + k, up = (i % 4) * 0.3, r = 1.65 - up * 0.5;
      ball("blossom", x + out + Math.sin(a) * r, 5.0 + up, z + Math.cos(a) * r, 0.2, blossom, 1, 1.8, 1, 4);
    }
    if (inside(z)) obstacles.push({ x: O.x + x, z: O.z + z, r: 0.3 });
  };
  let k = 0;
  for (let z = 18; z >= -62; z -= 8) for (const side of [-1, 1]) tree(side * TREE_X, z, k++);

  // ---- Lamps: gas lanterns between the trees, and tall electric arc lamps down the middle ----
  const lights: Light[] = [];
  const gasLights: PointLight[] = [], arcLights: PointLight[] = []; // brighter at night (setNight)
  const halos: Mesh[] = [];
  const haloMaterial = makeHaloMaterial(scene);
  // The arc lamps' glow: the same soft disc, but a cold blue-white.
  const arcHalo = makeHaloMaterial(scene, ["240,246,255", "205,222,255", "185,205,255"]);
  const glowAt = (x: number, y: number, z: number, size: number, material: StandardMaterial) => {
    const halo = MeshBuilder.CreatePlane("lamp glow", { size }, scene);
    halo.position.set(O.x + x, y, O.z + z); halo.billboardMode = Mesh.BILLBOARDMODE_ALL;
    halo.material = material; halo.isPickable = false; halos.push(halo);
  };
  const gasLamp = (x: number, z: number, light: boolean) => {
    cylinder("lamp post", x, 1.6, z, 0.13, 3.2, materials.dark, 8, 0.08);
    cylinder("lamp post foot", x, 0.25, z, 0.3, 0.5, materials.dark, 8, 0.16);
    box("lantern", x, 3.4, z, 0.36, 0.5, 0.36, materials.lamp);
    cylinder("lantern cap", x, 3.72, z, 0.46, 0.14, materials.dark, 8, 0.1);
    glowAt(x, 3.4, z, 1.8, haloMaterial);
    if (inside(z)) obstacles.push({ x: O.x + x, z: O.z + z, r: 0.15 });
    if (light) {
      const l = new PointLight("paris gas lamp", new Vector3(O.x + x, 3.1, O.z + z), scene);
      l.diffuse = new Color3(1, 0.72, 0.42); l.specular = new Color3(0.3, 0.22, 0.12);
      l.intensity = 1.1; l.range = 10;
      lights.push(l); gasLights.push(l);
    }
  };
  for (const z of [14, -2, -18, -34, -50]) for (const side of [-1, 1]) gasLamp(side * TREE_X, z, (side === -1 && z === 14) || (side === 1 && z === -2));
  // (They stand to one side of the promenade, alternately, so the view of the tower stays open.)
  const arcLamp = (x: number, z: number, light: boolean) => {
    cylinder("arc lamp base", x, 0.5, z, 0.5, 1.0, ironGreen, 10, 0.3);
    cylinder("arc lamp pole", x, 3.3, z, 0.16, 4.8, ironGreen, 8, 0.1);
    box("arc lamp bracket", x, 5.75, z, 0.08, 0.08, 1.4, ironGreen);
    for (const s of [-1, 1]) {
      ball("arc lamp globe", x, 5.45, z + s * 0.65, 0.5, arcGlobe, 1, 1.15, 1, 10);
      glowAt(x, 5.45, z + s * 0.65, 2.2, arcHalo);
    }
    if (inside(z)) obstacles.push({ x: O.x + x, z: O.z + z, r: 0.3 });
    if (light) {
      const l = new PointLight("arc lamp", new Vector3(O.x + x, 5.2, O.z + z), scene);
      l.diffuse = new Color3(0.88, 0.93, 1); l.specular = new Color3(0.3, 0.32, 0.35);
      l.intensity = 1.0; l.range = 15;
      lights.push(l); arcLights.push(l);
    }
  };
  arcLamp(-3.2, 4, false); arcLamp(3.2, -14, true); arcLamp(-3.2, -30, false); arcLamp(3.2, -46, false);
  for (const l of lights) l.setEnabled(false); // only on while you're here

  // ---- Benches under the trees, facing the promenade ----
  const bench = (side: -1 | 1, z: number) => {
    const x = side * (TREE_X - 0.95);
    box("bench seat", x, 0.45, z, 0.45, 0.06, 1.7, materials.wood);
    box("bench back", x + side * 0.24, 0.78, z, 0.05, 0.45, 1.7, materials.wood, 0, side * 0.15);
    for (const dz of [-0.7, 0.7]) box("bench leg", x, 0.22, z + dz, 0.45, 0.44, 0.07, ironGreen);
    solid(x + side * 0.05, z, 0.6, 1.8);
  };
  bench(-1, 6); bench(1, 6); bench(-1, -10); bench(1, -10);

  // ---- A green poster column near where you arrive ----
  const mc = { x: -3.3, z: 15.6 };
  cylinder("poster column", mc.x, 1.5, mc.z, 1.1, 3.0, ironGreen, 16);
  cylinder("poster column foot", mc.x, 0.12, mc.z, 1.3, 0.24, ironGreen, 16);
  ball("poster column dome", mc.x, 3.05, mc.z, 1.3, ironGreen, 1, 0.55, 1, 12);
  cylinder("poster column finial", mc.x, 3.55, mc.z, 0.08, 0.5, materials.gold, 6);
  const posters = [flagColours[3], flagWhite, flagColours[4], flagRed, flagColours[3], flagBlue];
  posters.forEach((m, i) => {
    const a = (i / posters.length) * Math.PI * 2;
    box("poster", mc.x + Math.sin(a) * 0.56, 1.7 + (i % 2) * 0.2, mc.z + Math.cos(a) * 0.56, 0.5, 0.75, 0.02, m, a);
  });
  obstacles.push({ x: O.x + mc.x, z: O.z + mc.z, r: 0.7 });

  // ---- Pavilions along both sides: pale stone, tall glass bays, a cornice, flags, and sometimes a dome ----
  const pavilion = (side: -1 | 1, z0: number, z1: number, h: number, wall: StandardMaterial, dome: boolean, front = FRONT) => {
    const len = z1 - z0, zc = (z0 + z1) / 2, cx = side * (front + 5);
    box("pavilion", cx, h / 2, zc, 10, h, len, wall);
    box("pavilion plinth", side * (front - 0.05), 0.5, zc, 0.3, 1.0, len, paleStone);
    box("pavilion cornice", side * (front - 0.18), h - 0.3, zc, 0.5, 0.6, len + 0.2, paleStone);
    box("pavilion gilding", side * (front - 0.1), h - 0.75, zc, 0.12, 0.12, len, materials.gold);
    // Glass bays with round tops between stone pilasters.
    const bays = Math.max(1, Math.floor(len / 3.4));
    const step = len / bays;
    for (let i = 0; i < bays; i++) {
      const z = z0 + step * (i + 0.5), top = h * 0.68;
      box("pavilion bay", side * (front - 0.04), (1.1 + top) / 2, z, 0.06, top - 1.1, 2.2, glass);
      const arch = MeshBuilder.CreateCylinder("pavilion bay arch", { diameter: 2.2, height: 0.06, tessellation: 16 }, scene);
      arch.rotation.z = Math.PI / 2; arch.position.set(O.x + side * (front - 0.04), top, O.z + z); keep(arch, glass);
      box("pavilion pilaster", side * (front - 0.14), h * 0.42, z0 + step * i, 0.28, h * 0.82, 0.5, paleStone);
    }
    box("pavilion pilaster", side * (front - 0.14), h * 0.42, z1, 0.28, h * 0.82, 0.5, paleStone);
    // Flags along the cornice.
    for (let z = z0 + 2, i = 0; z < z1 - 1; z += 5.5, i++) {
      line("flagpole", new Vector3(side * (front + 0.2), h, z), new Vector3(side * (front + 0.2), h + 3.2, z), 0.07, materials.dark);
      box("flag", side * (front + 0.2), h + 2.75, z - 0.68, 0.03, 0.8, 1.3, flagColours[(i + (side > 0 ? 2 : 0)) % flagColours.length]);
    }
    if (dome) {
      cylinder("dome drum", cx, h + 0.8, zc, 5.4, 1.6, wall, 20);
      ball("dome", cx, h + 1.6, zc, 5.6, copper, 1, 0.8, 1, 16);
      cylinder("dome lantern", cx, h + 4.1, zc, 0.9, 1.2, paleStone, 10);
      line("dome flagpole", new Vector3(cx, h + 4.6, zc), new Vector3(cx, h + 8, zc), 0.08, materials.dark);
      // The tricolour on top.
      flagColours.slice(0, 3).reverse().forEach((m, i) => box("tricolour", cx, h + 7.55, zc - 0.35 - i * 0.45, 0.03, 0.8, 0.45, m));
    }
  };
  pavilion(-1, 12, 34, 9, cream, true);
  pavilion(-1, -3, 11.5, 8, ochre, false, 14.2); // behind the café
  pavilion(-1, -42, -5, 10, cream, true);
  pavilion(-1, -76, -45, 9, ochre, false);
  pavilion(1, -2, 34, 10, cream, true);
  pavilion(1, -42, -16, 9, ochre, true);
  pavilion(1, -76, -45, 10, cream, false);

  // ---- Behind you: the great glass hall of machines, closing the avenue ----
  box("hall of machines", 0, 9, 41, 44, 18, 10, cream);
  box("hall cornice", 0, 17.6, 35.9, 44.4, 0.8, 0.4, paleStone);
  const hallArch = MeshBuilder.CreateCylinder("hall arch", { diameter: 22, height: 0.1, tessellation: 32 }, scene);
  hallArch.rotation.x = Math.PI / 2; hallArch.position.set(O.x, 5, O.z + 35.9); keep(hallArch, glass);
  for (const x of [-11.4, 11.4]) box("hall pier", x, 8, 35.8, 1.4, 16, 0.6, paleStone);
  for (let x = -18; x <= 18; x += 6) line("hall flagpole", new Vector3(x, 18, 36.5), new Vector3(x, 21.5, 36.5), 0.08, materials.dark);
  for (let x = -18, i = 0; x <= 18; x += 6, i++) box("hall flag", x + 0.6, 21, 36.5, 1.2, 0.8, 0.03, flagColours[i % flagColours.length]);

  // ---- The café, on the left: a striped awning over a terrace of marble tables ----
  const cafe = { z0: -2.5, z1: 10.5, front: -(FRONT - 0.2) };
  const cafeZ = (cafe.z0 + cafe.z1) / 2, cafeLen = cafe.z1 - cafe.z0;
  box("café", cafe.front - 2.1, 2.1, cafeZ, 4.2, 4.2, cafeLen, cream);
  box("café roof", cafe.front - 2.1, 4.35, cafeZ, 4.5, 0.3, cafeLen + 0.3, materials.roof);
  box("café door frame", cafe.front - 0.02, 1.15, 3.5, 0.08, 2.3, 1.3, materials.dark);
  box("café door", cafe.front + 0.01, 1.1, 3.5, 0.04, 2.1, 1.0, materials.door);
  for (const z of [-0.5, 1.6, 5.4, 7.5, 9.4]) {
    box("café window frame", cafe.front - 0.02, 1.4, z, 0.08, 1.7, 1.5, materials.dark);
    box("café window", cafe.front + 0.01, 1.4, z, 0.04, 1.5, 1.3, litWindow);
  }
  // The awning: red and white stripes sloping out over the terrace, with a scalloped edge.
  for (let i = 0, z = cafe.z0 + 0.3; z < cafe.z1 - 0.2; z += 0.6, i++) {
    const stripe = i % 2 === 0 ? flagRed : flagWhite;
    box("awning", cafe.front + 1.05, 2.75, z, 2.2, 0.04, 0.6, stripe, 0, -0.32);
    box("awning edge", cafe.front + 2.12, 2.28, z, 0.03, 0.28, 0.6, stripe);
  }
  for (const z of [cafe.z0 + 0.3, cafe.z1 - 0.3]) line("awning pole", new Vector3(cafe.front + 2.1, 0, z), new Vector3(cafe.front + 2.1, 2.4, z), 0.06, materials.dark);
  // Round marble tables, each with two bentwood chairs.
  const tables: [number, number][] = [[-8.0, 0.4], [-6.5, 2.9], [-8.0, 4.7], [-6.6, 6.6], [-8.0, 8.6]];
  tables.forEach(([x, z], i) => {
    cylinder("table top", x, 0.74, z, 0.7, 0.04, marble, 14);
    cylinder("table stem", x, 0.37, z, 0.07, 0.72, materials.dark, 6);
    cylinder("table foot", x, 0.03, z, 0.42, 0.06, materials.dark, 10);
    for (const s of [-1, 1]) {
      const a = i + s * 1.4, cx = x + Math.sin(a) * 0.62, cz = z + Math.cos(a) * 0.62;
      cylinder("chair seat", cx, 0.45, cz, 0.4, 0.04, materials.wood, 10);
      cylinder("chair legs", cx, 0.22, cz, 0.34, 0.44, materials.dark, 6, 0.3);
      box("chair back", cx + Math.sin(a) * 0.19, 0.72, cz + Math.cos(a) * 0.19, 0.38, 0.5, 0.04, materials.wood, a);
    }
    obstacles.push({ x: O.x + x, z: O.z + z, r: 0.6 });
  });

  // ---- The Société de l'Héritage: a small green pavilion with gold trim, its door shut ----
  const soc = { z0: -14, z1: -4, h: 5.5, door: -9 };
  const socZ = (soc.z0 + soc.z1) / 2, socLen = soc.z1 - soc.z0;
  box("société pavilion", FRONT + 3, soc.h / 2, socZ, 6, soc.h, socLen, societyGreen);
  box("société plinth", FRONT - 0.05, 0.45, socZ, 0.3, 0.9, socLen, paleStone);
  box("société cornice", FRONT - 0.15, soc.h - 0.25, socZ, 0.45, 0.5, socLen + 0.2, paleStone);
  box("société gilding", FRONT - 0.08, soc.h - 0.62, socZ, 0.1, 0.1, socLen, materials.gold);
  box("société pediment", FRONT - 0.1, soc.h, soc.door, 0.25, 2.8, 2.8, societyGreen, 0, 0, Math.PI / 4); // half shows above the cornice
  ball("société dome", FRONT + 3, soc.h, socZ, 5.2, copper, 1, 0.65, 1.3, 14);
  // The door, with gold frame, steps and the sign above.
  box("société door frame", FRONT - 0.04, 1.4, soc.door, 0.1, 2.8, 1.7, materials.gold);
  box("société door", FRONT - 0.08, 1.35, soc.door, 0.06, 2.6, 1.4, materials.dark);
  box("société step", FRONT - 0.5, 0.08, soc.door, 1.0, 0.16, 2.4, paleStone);
  // Two tall windows each side, glowing with cold electric light. Lit all night, the lamplighter says.
  for (const z of [soc.door - 3.2, soc.door + 3.2]) {
    box("société window frame", FRONT - 0.04, 2.5, z, 0.08, 2.9, 1.3, materials.gold);
    box("société window", FRONT - 0.07, 2.5, z, 0.04, 2.6, 1.05, electricWindow);
  }
  // THE LEGACY's mark in gold, in the pediment: a circle crossed by a small line.
  const mark = MeshBuilder.CreateTorus("société mark", { diameter: 0.9, thickness: 0.08, tessellation: 24 }, scene);
  mark.rotation.z = Math.PI / 2; mark.position.set(O.x + FRONT - 0.25, soc.h + 0.75, O.z + soc.door); keep(mark, materials.gold);
  box("société mark line", FRONT - 0.25, soc.h + 0.75, soc.door, 0.06, 0.08, 0.6, materials.gold, 0, 0, 0.6);
  // A gravel path from the promenade to the door, through the lawn.
  box("société path", (TREE_X + FRONT) / 2, 0.01, soc.door, FRONT - TREE_X, 0.02, 4, gravel);

  // ---- (1.3) A gate on the left, between the pavilions, onto the Avenue de Suffren, where Céleste lodges ----
  const gate = { z: -3.75, x: -FRONT };
  for (const dz of [-1.15, 1.15]) {
    box("gate pier", gate.x - 0.2, 1.3, gate.z + dz, 0.45, 2.6, 0.45, paleStone);
    ball("gate pier ball", gate.x - 0.2, 2.75, gate.z + dz, 0.38, paleStone);
  }
  for (let i = 0; i < 9; i++) line("gate bar", new Vector3(gate.x - 0.25, 0, gate.z - 0.85 + i * 0.21), new Vector3(gate.x - 0.25, 2.05 + (i % 2) * 0.12, gate.z - 0.85 + i * 0.21), 0.035, ironGreen, 4);
  box("gate rail", gate.x - 0.25, 1.85, gate.z, 0.05, 0.06, 1.85, ironGreen);
  box("gate path", -(TREE_X + FRONT) / 2, 0.01, gate.z, FRONT - TREE_X, 0.02, 2.4, gravel);
  // Beyond the gate, the street: tall houses with a few lit windows, so the gap isn't empty.
  box("suffren house", gate.x - 7, 7, gate.z, 4, 14, 8, ochre);
  for (const [y, dz] of [[2.2, -1.2], [5.2, 1.3], [8.2, -1.2]]) box("suffren window", gate.x - 4.98, y, gate.z + dz, 0.04, 1.2, 0.7, litWindow);
  solid(gate.x - 1.4, gate.z, 2.0, 2.4);

  // ---- (1.3) The works at the end of the walk: a low wooden hoarding with a gate, where the riveters go in ----
  const plank = plain("hoarding", new Color3(0.42, 0.33, 0.24));
  box("hoarding", -4.2, 0.8, -23, 5.2, 1.6, 0.12, plank);
  box("hoarding", 4.2, 0.8, -23, 5.2, 1.6, 0.12, plank);
  box("works gate", 0, 0.85, -23.05, 3.2, 1.7, 0.1, plank);
  box("works gate brace", 0, 0.85, -22.98, 3.4, 0.12, 0.04, materials.dark, 0, 0.45);
  for (const x of [-6.8, -1.6, 1.6, 6.8]) box("hoarding post", x, 0.95, -23, 0.16, 1.9, 0.16, materials.dark);
  for (const [x, m] of [[-4.6, flagColours[3]], [-3.2, flagWhite], [4.4, flagRed]] as [number, StandardMaterial][]) box("hoarding poster", x, 0.95, -22.93, 0.7, 0.95, 0.02, m);

  // ---- A banner across the top of the avenue, behind where you arrive ----
  for (const s of [-1, 1]) cylinder("banner pole", s * 5.0, 3.5, NORTH + 2.5, 0.16, 7.0, ironGreen, 8, 0.1);

  // ---- The tower: built in code, iron lace from four curved legs up to a lantern and a beacon ----
  // Half the width at each height: wide at the feet, curving in fast, then a slim shaft.
  const hw = (y: number) => 1.0 + 15.5 * Math.exp(-y / 19);
  const legW = (y: number) => (y < 40 ? hw(y) * 0.32 : 0); // the four legs join into one shaft above the second floor
  const tp = (x: number, y: number, z: number) => new Vector3(x, y, TOWER_Z + z);
  const LEVELS = [0, 6, 12, 18, 25, 32, 40, 50, 60, 70, 78];
  const CORNERS: [number, number][] = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
  const corner = (c: number, y: number) => tp(CORNERS[c][0] * hw(y), y, CORNERS[c][1] * hw(y));
  for (let i = 0; i < LEVELS.length - 1; i++) {
    const y0 = LEVELS[i], y1 = LEVELS[i + 1];
    const h0 = hw(y0), h1 = hw(y1), w0 = legW(y0), w1 = legW(y1);
    const thick = Math.max(0.35, 1.2 - y0 * 0.013);
    for (let c = 0; c < 4; c++) {
      const [sx, sz] = CORNERS[c];
      const o0 = tp(sx * h0, y0, sz * h0), o1 = tp(sx * h1, y1, sz * h1);
      line("tower leg", o0, o1, thick, towerIron, 4);
      if (w0 > 0) {
        // The leg's other edges, and a cross on each of its two outer faces.
        const a0 = tp(sx * (h0 - w0), y0, sz * h0), a1 = tp(sx * (h1 - w1), y1, sz * h1);
        const b0 = tp(sx * h0, y0, sz * (h0 - w0)), b1 = tp(sx * h1, y1, sz * (h1 - w1));
        const c0 = tp(sx * (h0 - w0), y0, sz * (h0 - w0)), c1 = tp(sx * (h1 - w1), y1, sz * (h1 - w1));
        line("tower leg", a0, a1, thick * 0.8, towerIron, 4);
        line("tower leg", b0, b1, thick * 0.8, towerIron, 4);
        line("tower leg", c0, c1, thick * 0.7, towerIron, 4);
        line("tower brace", o0, a1, 0.2, towerIron, 4); line("tower brace", a0, o1, 0.2, towerIron, 4);
        line("tower brace", o0, b1, 0.2, towerIron, 4); line("tower brace", b0, o1, 0.2, towerIron, 4);
      }
    }
    if (y0 >= 40) for (let c = 0; c < 4; c++) { // the slim shaft: a cross on each face
      line("tower brace", corner(c, y0), corner((c + 1) % 4, y1), 0.16, towerIron, 4);
      line("tower brace", corner((c + 1) % 4, y0), corner(c, y1), 0.16, towerIron, 4);
    }
    if (y1 >= 18) for (let c = 0; c < 4; c++) line("tower ring", corner(c, y1), corner((c + 1) % 4, y1), 0.22, towerIron, 4);
  }
  // The great arches between the legs, under the first floor.
  for (let face = 0; face < 4; face++) {
    const a = hw(6) - legW(6), path: Vector3[] = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14, u = -a + 2 * a * t, y = 6 + 10.5 * Math.sin(Math.PI * t), f = hw(y);
      const local = face === 0 ? tp(u, y, f) : face === 1 ? tp(u, y, -f) : face === 2 ? tp(f, y, u) : tp(-f, y, u);
      path.push(local.add(new Vector3(O.x, 0, O.z)));
    }
    keep(MeshBuilder.CreateTube("tower arch", { path, radius: 0.4, tessellation: 6 }, scene), towerIron);
  }
  // Stone feet under the legs, the three floors, rows of lamps along the floors, and the lantern at the top.
  for (const [sx, sz] of CORNERS) {
    const f = hw(0) - legW(0) / 2;
    box("tower foot", sx * f, 0.6, TOWER_Z + sz * f, legW(0) + 1.4, 1.2, legW(0) + 1.4, paleStone);
  }
  const floorAt = (y: number, out: number, thick: number, lamps: number) => {
    const s = 2 * hw(y) + out;
    box("tower floor", 0, y + thick / 2, TOWER_Z, s, thick, s, towerIron);
    box("tower gallery", 0, y + thick + 0.5, TOWER_Z, s + 0.3, 0.2, s + 0.3, towerIron);
    for (let i = 0; i < lamps; i++) {
      const u = -s / 2 + (s * (i + 0.5)) / lamps;
      for (const [x, z] of [[u, s / 2 + 0.2], [u, -s / 2 - 0.2], [s / 2 + 0.2, u], [-s / 2 - 0.2, u]]) {
        box("tower lamp", x, y + thick + 0.2, TOWER_Z + z, 0.35, 0.35, 0.35, materials.lamp);
      }
    }
  };
  floorAt(18, 2.2, 1.6, 9);
  floorAt(40, 1.4, 1.2, 5);
  floorAt(78, 1.2, 1.0, 2);
  cylinder("tower lantern", 0, 80.2, TOWER_Z, 1.6, 2.2, materials.lamp, 10);
  ball("tower cupola", 0, 81.4, TOWER_Z, 1.9, towerIron, 1, 0.7, 1, 10);
  line("tower spire", new Vector3(0, 81.8, TOWER_Z), new Vector3(0, 86, TOWER_Z), 0.18, towerIron, 6);
  ball("tower beacon", 0, 82.6, TOWER_Z, 0.8, arcGlobe, 1, 1, 1, 8);
  // The beacon's glow shows through the haze (its glow ignores the fog).
  const beaconHalo = makeHaloMaterial(scene, ["255,246,232", "255,226,190", "255,210,170"]);
  beaconHalo.fogEnabled = false;
  glowAt(0, 82.6, TOWER_Z, 9, beaconHalo);

  // ---- The evening sky: a dome painted from gold at the horizon through pink and lilac to blue overhead,
  // brightest behind you where the sun is going down. And a few long clouds lit pink from below. ----
  const SKY_R = 120;
  const sky = MeshBuilder.CreateSphere("paris sky", { diameter: SKY_R * 2, segments: 24, sideOrientation: Mesh.BACKSIDE }, scene);
  // (1.3) At night: deep blue overhead, a faint warm glow low down from the lights of Paris.
  const paintSky = (night: boolean) => {
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    const stops: [number, Color3][] = night ? [
      [0, new Color3(0.2, 0.16, 0.2)], [0.06, new Color3(0.13, 0.13, 0.22)], [0.25, new Color3(0.06, 0.08, 0.18)],
      [1, new Color3(0.02, 0.03, 0.08)]
    ] : [
      [0, new Color3(0.8, 0.61, 0.55)], [0.08, new Color3(0.93, 0.68, 0.58)], [0.22, new Color3(0.88, 0.6, 0.62)],
      [0.45, new Color3(0.6, 0.52, 0.66)], [1, new Color3(0.22, 0.26, 0.44)]
    ];
    const sunset = night ? new Color3(0.13, 0.13, 0.22) : new Color3(1, 0.8, 0.52);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const t = Math.max(0, pos[i + 1] / SKY_R);
      let c = stops[stops.length - 1][1];
      for (let s = 1; s < stops.length; s++) {
        if (t <= stops[s][0]) { c = Color3.Lerp(stops[s - 1][1], stops[s][1], (t - stops[s - 1][0]) / (stops[s][0] - stops[s - 1][0])); break; }
      }
      const flat = Math.hypot(pos[i], pos[i + 2]) || 1;
      const towardsSun = Math.max(0, (-0.42 * pos[i] + 0.9 * pos[i + 2]) / flat); // the sun is low, behind you
      c = Color3.Lerp(c, sunset, Math.pow(towardsSun, 3) * Math.pow(1 - Math.min(1, t * 2.2), 2) * 0.8);
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
  };
  paintSky(false);
  const skyMaterial = new StandardMaterial("paris sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); // the painted colours, as they are
  skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  sky.material = skyMaterial;
  sky.position.set(O.x, 0, O.z - 1);
  sky.isPickable = false; sky.freezeWorldMatrix();
  const cloudMaterial = plain("evening cloud", new Color3(0, 0, 0), new Color3(0.98, 0.76, 0.7));
  cloudMaterial.disableLighting = true; cloudMaterial.fogEnabled = false;
  for (const [a, y, len] of [[-0.5, 34, 34], [0.25, 44, 26], [0.9, 30, 30], [-1.3, 40, 24], [2.6, 36, 30], [-2.4, 28, 22]]) {
    const r = 100, cl = ball("cloud", Math.sin(a) * r, y, -1 - Math.cos(a) * r, 1, cloudMaterial, len, 2.2, 7, 10);
    cl.rotation.y = a + Math.PI / 2;
  }

  // ---- Painted signs: the café, the Société, the two palaces and the exhibition banner ----
  const SIGN_ROWS = [
    { text: "CAFÉ DE LA TOUR", paint: "#6e1a17", letters: "#f2d58a" },
    { text: "SOCIÉTÉ DE L'HÉRITAGE", paint: "#13251c", letters: "#d9b45a" },
    { text: "PALAIS DES BEAUX-ARTS", paint: "#efe5cf", letters: "#6a4a22" },
    { text: "PALAIS DES ARTS LIBÉRAUX", paint: "#efe5cf", letters: "#6a4a22" },
    { text: "EXPOSITION UNIVERSELLE · 1889", paint: "#1c2a4a", letters: "#f0e2b8" },
    { text: "GALERIE DES MACHINES", paint: "#efe5cf", letters: "#6a4a22" },
    { text: "AVENUE DE SUFFREN", paint: "#1c2a4a", letters: "#eee6d2" },
    { text: "CHANTIER · ENTRÉE INTERDITE", paint: "#e8dcc0", letters: "#7a1d16" }
  ];
  const signTexture = new DynamicTexture("paris signs", { width: 1024, height: 1024 }, scene, true); // 8 rows of 128
  {
    const c = signTexture.getContext() as unknown as CanvasRenderingContext2D;
    SIGN_ROWS.forEach((row, i) => {
      const top = i * 128;
      c.fillStyle = row.paint; c.fillRect(0, top, 1024, 128);
      c.strokeStyle = row.letters; c.lineWidth = 4; c.strokeRect(10, top + 10, 1004, 108);
      c.fillStyle = row.letters; c.textAlign = "center"; c.textBaseline = "middle";
      let size = 72;
      do { c.font = `bold ${size}px Georgia, "Times New Roman", serif`; size -= 4; } while (c.measureText(row.text).width > 940);
      c.fillText(row.text, 512, top + 68);
    });
    signTexture.update();
  }
  const signMaterial = new StandardMaterial("paris signs", scene);
  signMaterial.diffuseTexture = signTexture; signMaterial.emissiveColor = new Color3(0.3, 0.28, 0.26);
  signMaterial.specularColor = new Color3(0, 0, 0); signMaterial.maxSimultaneousLights = 6;
  // rotY: a plane faces -z; π/2 turns it to face -x (signs on the right), -π/2 to face +x (left), π to face +z.
  const sign = (row: number, x: number, y: number, z: number, width: number, height: number, rotY: number) => {
    const panel = MeshBuilder.CreatePlane("paris sign", { width, height }, scene);
    const uvs = panel.getVerticesData(VertexBuffer.UVKind)!;
    for (let k2 = 1; k2 < uvs.length; k2 += 2) uvs[k2] = uvs[k2] > 0.5 ? 1 - row / 8 : 1 - (row + 1) / 8;
    panel.setVerticesData(VertexBuffer.UVKind, uvs);
    panel.rotation.y = rotY;
    panel.position.set(O.x + x, y, O.z + z);
    keep(panel, signMaterial);
  };
  sign(0, cafe.front + 0.05, 3.55, cafeZ, 4.2, 0.5, -Math.PI / 2);
  sign(1, FRONT - 0.13, 3.3, soc.door, 2.8, 0.35, Math.PI / 2);
  sign(2, FRONT - 0.45, 8.0, 16, 6.5, 0.75, Math.PI / 2);
  sign(3, -(FRONT - 0.45), 7.2, 23, 6.5, 0.75, -Math.PI / 2);
  sign(4, 0, 6.2, NORTH + 2.5, 9.6, 1.0, 0); // faces down the avenue: you see it when you turn round
  sign(4, 0, 6.2, NORTH + 2.52, 9.6, 1.0, Math.PI); // and from behind
  sign(5, 0, 16.4, 35.7, 10, 1.1, Math.PI);
  sign(6, gate.x - 0.05, 3.05, gate.z, 2.4, 0.3, -Math.PI / 2); // over the gate, facing the avenue
  sign(7, 0, 1.4, -22.9, 2.9, 0.36, Math.PI);                   // on the works gate, facing you

  // ---- (1.3) Night: stars and a moon, and the tower's floors lit up. Only shown after dark (setNight). ----
  const nightOnly: Mesh[] = [];
  const starMaterial = plain("star", new Color3(0, 0, 0), new Color3(0.9, 0.92, 1));
  starMaterial.disableLighting = true; starMaterial.fogEnabled = false;
  const starMeshes: Mesh[] = [];
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 260; i++) {
    const a = rnd() * Math.PI * 2, up = 0.18 + 0.8 * Math.sqrt(rnd()); // spread over the sky, none near the horizon
    const r = 110, flat = Math.cos(Math.asin(up)) * r;
    const s = 0.3 + rnd() * 0.35;
    const star = MeshBuilder.CreateBox("star", { size: s }, scene);
    star.position.set(O.x + Math.sin(a) * flat, up * r, O.z - 1 + Math.cos(a) * flat);
    star.material = starMaterial; starMeshes.push(star);
  }
  const stars = Mesh.MergeMeshes(starMeshes, true, true)!;
  stars.isPickable = false; stars.freezeWorldMatrix(); nightOnly.push(stars);
  const moonMaterial = makeHaloMaterial(scene, ["250,248,240", "225,230,245", "160,175,220"]);
  moonMaterial.fogEnabled = false;
  const moon = MeshBuilder.CreatePlane("moon", { size: 9 }, scene);
  moon.position.set(O.x - 48, 58, O.z - 78); // up and to the left of the tower moon.billboardMode = Mesh.BILLBOARDMODE_ALL; moon.material = moonMaterial; moon.isPickable = false;
  nightOnly.push(moon);
  const towerGlow = makeHaloMaterial(scene, ["255,226,170", "255,196,120", "255,170,90"]);
  towerGlow.fogEnabled = false;
  for (const [y, size] of [[19.5, 14], [41, 9], [79, 6]]) for (const [sx, sz] of CORNERS) {
    const s = hw(y) + 0.8;
    const g = MeshBuilder.CreatePlane("tower glow", { size }, scene);
    g.position.set(O.x + sx * s, y, O.z + TOWER_Z + sz * s); g.billboardMode = Mesh.BILLBOARDMODE_ALL;
    g.material = towerGlow; g.isPickable = false; nightOnly.push(g);
  }
  for (const m of nightOnly) m.isVisible = false;

  const merged = mergeByMaterial(staticMeshes, "paris");
  const nodes: TransformNode[] = [...merged, ...halos, sky, ...nightOnly];
  for (const node of nodes) node.setEnabled(false);

  const area: Area = {
    name: "champ de mars",
    location: "THE CHAMP DE MARS · PARIS · 1889",
    walls: { minX: O.x - HALF_W, maxX: O.x + HALF_W, minZ: O.z + SOUTH, maxZ: O.z + NORTH },
    obstacles,
    blocks,
    floorHeight: () => 0,
    // The camera stays between the pavilion fronts, and inside the painted sky.
    camera: { minX: O.x - FRONT + 0.4, maxX: O.x + FRONT - 0.4, minZ: O.z + SOUTH - 5, maxZ: O.z + NORTH + 3, maxY: Infinity },
    ambient: 0.6,
    sun: true,
    warm: true,
    lights,
    nodes
  };

  // (1.3) Evening or night on the Champ de Mars (night falls once you've searched the Société's pavilion).
  const dayGlass = glass.emissiveColor.clone(), dayCloud = cloudMaterial.emissiveColor.clone();
  let isNight = false;
  const setNight = (on: boolean) => {
    if (on === isNight) return;
    isNight = on;
    paintSky(on);
    cloudMaterial.emissiveColor = on ? new Color3(0.12, 0.13, 0.21) : dayCloud;
    glass.emissiveColor = on ? new Color3(0.5, 0.36, 0.2) : dayGlass; // the pavilions lit from inside
    for (const l of gasLights) l.intensity = on ? 1.6 : 1.1;
    for (const l of arcLights) l.intensity = on ? 1.7 : 1.0;
    for (const m of nightOnly) m.isVisible = on;
    area.night = on;
    area.ambient = on ? 0.28 : 0.6;
  };

  return {
    area,
    setNight,
    pavilion: buildSocietyPavilion(scene, materials),
    // (1.3) Chapter two: the gate to Céleste's lodgings, the works gate under the tower, and night places for people.
    lodgingsGate: at(gate.x + 1.3, gate.z),   // stand here to go through
    outsideLodgings: at(gate.x + 2.4, gate.z), // where you come back
    outsideLodgingsFacing: Math.PI / 2,       // facing the avenue
    worksGate: at(0, -21.3),
    belowTower: at(0, -19.6),                 // where you come back down
    belowTowerFacing: 0,                      // facing up the avenue
    julesNightSpot: at(1.6, -21.0),
    rouxSpot: at(-8.1, -5.7),
    greySpot: at(-6.6, -1.7),                 // between you and the gate to Suffren (if he's on your trail)
    greyFarSpot: at(-1.6, -27),               // beyond the hoarding, watching (if he isn't)
    inspectorSpot: at(7.0, soc.door - 1.4),
    arrival: at(0, NORTH - 3),        // where the ring puts you (and where you signal to go home), facing the tower
    arrivalFacing: Math.PI,
    societyDoor: at(FRONT - 0.7, soc.door),   // stand here to go in
    outsideDoor: at(FRONT - 1.9, soc.door),   // where you come out
    outsideFacing: -Math.PI / 2,              // facing the avenue
    guardSpot: at(FRONT - 1.4, soc.door + 1.9),
    julesSpot: at(-3.0, -8.3),                // under the chestnuts across the promenade, watching the door
    lamplighterSpot: at(4.4, 13.2),
    flowerSpot: at(-2.4, 9.4),
    cafeOwnerSpot: at(-8.7, 3.5),             // by the café door
    journalistSpot: at(-5.2, 7.1),            // by a terrace table
    strollerSpots: [at(1.5, -19.6), at(2.3, -19.7)] // a couple at the end of the walk, looking at the tower
  };
}

// Inside the Société's pavilion: one bare exhibition hall, 9 m × 7 m. Whatever was exhibited here is gone:
// a ring of cut bolts in the middle of the parquet, the floor scorched inside it, a drafting table with a torn
// sheet, two empty plinths, and THE LEGACY's mark on the wall.
function buildSocietyPavilion(scene: Scene, materials: Materials) {
  const panelling = new StandardMaterial("société panelling", scene);
  panelling.diffuseColor = new Color3(0.16, 0.24, 0.2); panelling.specularColor = new Color3(0.05, 0.05, 0.05);
  panelling.maxSimultaneousLights = 6;
  const blueprint = new StandardMaterial("blueprint", scene);
  blueprint.diffuseColor = new Color3(0.2, 0.34, 0.6); blueprint.specularColor = new Color3(0, 0, 0);
  const room = buildRoom(scene, materials, {
    name: "société pavilion",
    location: "SOCIÉTÉ DE L'HÉRITAGE · PARIS · 1889",
    origin: { x: 210, z: 100 },
    width: 9, depth: 7, height: 4.2,
    floor: materials.floorboards, walls: panelling, ceiling: materials.ceiling,
    skirting: ["north", "south", "east"],
    doors: [{ side: "west", arriveDistance: 1.6 }],  // from the avenue
    lamps: [{ x: 0.5, z: 0, intensity: 1.2 }],
    ambient: 0.45,
    furnish: ({ box, block, add, at, materials: m, halfWidth: W, halfDepth: D }) => {
      // The ring: twelve bolts sawn off flush, round a scorched circle three metres across.
      const ring = { x: 0.5, z: 0 };
      const scorch = MeshBuilder.CreateCylinder("scorch", { diameter: 2.9, height: 0.006, tessellation: 32 }, scene);
      scorch.position = at(ring.x, ring.z).add(new Vector3(0, 0.004, 0)); scorch.material = m.soot; add(scorch);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const bolt = MeshBuilder.CreateCylinder("cut bolt", { diameter: 0.09, height: 0.03, tessellation: 8 }, scene);
        bolt.position = at(ring.x + Math.sin(a) * 1.55, ring.z + Math.cos(a) * 1.55).add(new Vector3(0, 0.015, 0));
        bolt.material = m.gold; add(bolt); // bright where the saw went through
      }
      // Cut cables, still running across the floor to the east wall.
      for (const dz of [-0.4, 0.15]) box("cut cable", ring.x + 2.4, 0.03, ring.z + dz, 2.2, 0.05, 0.05, m.dark, { rotY: dz * 0.3 });
      // The drafting table by the east wall, with what's left of a blueprint.
      box("drafting table top", W - 1.2, 1.0, -D + 1.6, 1.3, 0.05, 0.9, m.wood, { rotY: 0 });
      box("drafting table legs", W - 1.2, 0.48, -D + 1.6, 1.1, 0.96, 0.7, m.dark);
      box("torn blueprint", W - 1.3, 1.035, -D + 1.55, 0.55, 0.01, 0.4, blueprint, { rotY: 0.2 });
      block(W - 1.9, W - 0.5, -D + 1.1, -D + 2.1);
      // Two empty plinths with their brass labels unscrewed, and the mark on the north wall.
      for (const x of [-2.6, 2.8]) {
        box("plinth", x, 0.5, D - 1.0, 0.9, 1.0, 0.9, m.paper, { solid: true });
        box("plinth label holes", x, 0.7, D - 1.46, 0.3, 0.1, 0.01, m.dark);
      }
      const markRing = MeshBuilder.CreateTorus("mark", { diameter: 1.0, thickness: 0.08, tessellation: 24 }, scene);
      markRing.rotation.x = Math.PI / 2; markRing.position = at(0, D - 0.06).add(new Vector3(0, 2.6, 0)); markRing.material = m.gold; add(markRing);
      box("mark line", 0, 2.6, D - 0.06, 0.65, 0.07, 0.05, m.gold, { rotY: 0 }).rotation.z = 0.6;
    }
  });
  const door = room.doors[0];
  return {
    area: room.area,
    entrance: door.arrive,
    entranceFacing: door.facing,
    exitDoor: door.use,
    ringSpot: room.at(-1.4, 0),        // stand at the edge of the ring to look at it
    blueprintSpot: room.at(3.3, -0.8)  // in front of the drafting table
  };
}
