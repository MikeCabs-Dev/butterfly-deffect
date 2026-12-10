// Paris, May 1889, chapter two (Prototype 1.3): two new places.
//   - Céleste's room: a garret off the Avenue de Suffren, a room (buildRoom) like the others;
//   - the tower's first floor at night: an iron deck 57 m up, the riveters' huts, a forge, and the lights of
//     Paris far below (built in code and kept light: the city is lights and dark shapes, not buildings).
// Like every other place, both are built far from everything else, out of sight.
import { Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, PointLight, Light, TransformNode, VertexBuffer, Quaternion } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { buildRoom } from "./rooms";
import { makeHaloMaterial, mergeByMaterial } from "./world";

const plain = (scene: Scene, name: string, colour: Color3, emissive?: Color3) => {
  const m = new StandardMaterial(name, scene);
  m.diffuseColor = colour; m.specularColor = new Color3(0.05, 0.05, 0.05);
  if (emissive) m.emissiveColor = emissive;
  m.maxSimultaneousLights = 6;
  return m;
};

// ---- Céleste's room: a garret under the roof, 6.2 m × 5.4 m. An iron bed, a desk under the window (the tower
// lit up outside), notebooks of rings and figures, violets going dry in a glass, and the letter on the desk. ----
export function buildCelesteRoom(scene: Scene, materials: Materials) {
  const wallpaper = plain(scene, "garret wallpaper", new Color3(0.5, 0.52, 0.56));
  const notebook = plain(scene, "notebook", new Color3(0.24, 0.16, 0.12));
  const violet = plain(scene, "dry violets", new Color3(0.3, 0.2, 0.38));
  const towerLights = plain(scene, "tower lights far off", new Color3(0, 0, 0), new Color3(1, 0.78, 0.45));
  const room = buildRoom(scene, materials, {
    name: "celeste room",
    location: "CÉLESTE'S ROOM · AVENUE DE SUFFREN · 1889",
    origin: { x: 270, z: 100 },
    width: 6.2, depth: 5.4, height: 2.8,
    floor: materials.floorboards, walls: wallpaper, ceiling: materials.ceiling,
    skirting: ["north", "east", "west"],
    doors: [{ side: "south", along: 1.2, arriveDistance: 1.8 }],  // from the stairs
    lamps: [{ x: -0.6, z: 0.6, intensity: 1.0 }],
    ambient: 0.42,
    furnish: ({ box, block, add, at, materials: m, halfWidth: W, halfDepth: D }) => {
      // The sloping roof over the bed side (a dark beam and a slope of ceiling).
      box("roof slope", -W + 0.7, 2.25, 0, 1.6, 0.06, 2 * D, m.ceiling, { rotY: 0 }).rotation.z = -0.55;
      box("roof beam", -W + 1.4, 2.55, 0, 0.14, 0.16, 2 * D, m.dark);
      // An iron bed against the west wall, a grey blanket.
      box("bed", -W + 0.55, 0.42, -0.3, 0.95, 0.2, 1.95, m.quilt, { solid: true });
      box("bed frame", -W + 0.55, 0.25, -0.3, 1.0, 0.1, 2.0, m.dark);
      box("bed head", -W + 0.55, 0.65, -1.3, 1.0, 0.9, 0.05, m.dark);
      box("pillow", -W + 0.55, 0.57, -1.0, 0.7, 0.1, 0.35, m.paper);
      // The window in the north wall: night outside, and the tower, a column of little lights far away.
      box("window frame", 0.6, 1.6, D - 0.03, 1.2, 1.3, 0.06, m.dark);
      box("window night", 0.6, 1.6, D - 0.05, 1.0, 1.1, 0.04, m.nightGlass);
      for (let i = 0; i < 9; i++) {
        const t = i / 8, w = 0.34 * (1 - t) ** 1.6 + 0.02;
        for (const s of [-1, 1]) box("tower light", 0.6 + s * w / 2, 1.1 + t * 0.95, D - 0.075, 0.018, 0.018, 0.01, towerLights);
      }
      // The desk under the window: notebooks, the letter, violets in a glass, an oil lamp.
      box("desk top", 0.6, 0.78, D - 0.45, 1.5, 0.05, 0.7, m.wood);
      box("desk legs", 0.6, 0.38, D - 0.45, 1.4, 0.76, 0.6, m.dark);
      block(-0.2, 1.4, D - 0.85, D);
      box("chair", 0.5, 0.45, D - 1.15, 0.45, 0.05, 0.45, m.wood, { solid: true });
      box("chair back", 0.5, 0.72, D - 1.36, 0.45, 0.5, 0.04, m.wood);
      for (const [x, z, r] of [[0.15, D - 0.3, 0.3], [0.3, D - 0.35, -0.1], [1.15, D - 0.55, 0.5]]) box("notebook", x, 0.82, z, 0.3, 0.03, 0.22, notebook, { rotY: r });
      box("the letter", 0.7, 0.81, D - 0.6, 0.24, 0.005, 0.3, m.paper, { rotY: 0.15 });
      const glassJar = MeshBuilder.CreateCylinder("violets glass", { diameter: 0.08, height: 0.12, tessellation: 8 }, scene);
      glassJar.position = at(1.2, D - 0.25).add(new Vector3(0, 0.87, 0)); glassJar.material = m.bottle; add(glassJar);
      const flowers = MeshBuilder.CreateSphere("violets", { diameter: 0.14, segments: 4 }, scene);
      flowers.position = at(1.2, D - 0.25).add(new Vector3(0, 0.96, 0)); flowers.material = violet; add(flowers);
      // Drawings pinned to the east wall: rings, rings, rings.
      for (const [z, y] of [[-0.6, 1.6], [0.1, 1.75], [0.8, 1.5], [-0.2, 1.1]]) {
        box("drawing", W - 0.02, y, z, 0.01, 0.42, 0.55, m.paper);
        const ring = MeshBuilder.CreateTorus("drawn ring", { diameter: 0.28, thickness: 0.012, tessellation: 18 }, scene);
        ring.rotation.z = Math.PI / 2; ring.position = at(W - 0.035, z).add(new Vector3(0, y, 0)); ring.material = m.dark; add(ring);
      }
      // A washstand by the door, with her exhibitor's card propped against the jug.
      box("washstand", W - 0.45, 0.4, -D + 1.1, 0.6, 0.8, 0.5, m.wood, { solid: true });
      box("jug", W - 0.45, 0.93, -D + 1.15, 0.16, 0.26, 0.16, m.paper);
      box("exhibitor's card", W - 0.6, 0.87, -D + 1.0, 0.12, 0.08, 0.01, m.gold, { rotY: 0.3 });
    }
  });
  const door = room.doors[0];
  return {
    area: room.area,
    entrance: door.arrive,
    entranceFacing: door.facing,
    exitDoor: door.use,
    letterSpot: room.at(1.1, 1.4),     // in front of the desk, beside the chair
    notebookSpot: room.at(2.3, 0.4),   // by the drawings on the east wall
    ticketSpot: room.at(2.3, -0.95)    // by the washstand
  };
}

// ---- Paris seen from the tower (1.3, shared with the top in 1.4): the Champ de Mars down to the Galerie, the
// river and a bridge, and the roofs of the city. Everything down there is drawn bigger than life (lamps × lampScale),
// so it still shows from hundreds of metres away. box(name, x, y, z, w, h, d, material) places relative to the deck.
type BoxFn = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial) => Mesh;
type BelowLook = { cityLight: StandardMaterial; arcLight: StandardMaterial; hallGlow: StandardMaterial; darkCity: StandardMaterial; river: StandardMaterial; ground: StandardMaterial };
function addParisBelow(box: BoxFn, below: number, m: BelowLook, rnd: () => number, lampScale: number) {
  const L = lampScale;
  box("ground below", 0, below - 0.5, -120, 900, 1, 900, m.ground);
  // The avenue: two lines of lamps, the pavilions lit along both sides, the great hall at the end.
  for (let z = -18; z > -330; z -= 9) for (const x of [-7, 7]) box("avenue lamp", x, below + 3, z, 1.5 * L, 1.5 * L, 1.5 * L, m.cityLight);
  for (let z = -30; z > -330; z -= 32) box("arc lamp below", ((z / 32) | 0) % 2 ? -3 : 3, below + 5.5, z, 2.4 * L, 2.4 * L, 2.4 * L, m.arcLight);
  for (const s of [-1, 1]) for (let z = -30; z > -320; z -= 28) {
    box("pavilion below", s * 26, below + 6, z, 16, 12, 24, m.darkCity);
    box("pavilion windows", s * 17.9, below + 5, z, 0.3, 3, 18, m.cityLight);
  }
  box("galerie below", 0, below + 15, -360, 120, 30, 40, m.hallGlow);
  // The Seine, off to the west, and a bridge of lamps across it.
  box("seine", -110, below + 0.1, -60, 70, 0.2, 700, m.river);
  for (let x = -146; x <= -74; x += 6) box("bridge lamp", x, below + 6, -10, 1.4 * L, 1.4 * L, 1.4 * L, m.cityLight);
  box("bridge", -110, below + 5, -10, 74, 0.8, 10, m.darkCity);
  // The city: blocks of roofs with scattered lit windows, everywhere that isn't the Champ de Mars or the river.
  for (let i = 0; i < 160; i++) {
    const x = (rnd() - 0.5) * 700, z = 60 - rnd() * 560;
    if (Math.abs(x) < 40 && z < 10) continue;   // the Champ de Mars
    if (x < -70 && x > -150) continue;          // the river
    if (Math.hypot(x, z) < 30) continue;        // under the tower
    const h = 8 + rnd() * 14, bw = 14 + rnd() * 18, bd = 14 + rnd() * 18;
    box("roofs", x, below + h / 2, z, bw, h, bd, m.darkCity);
    // A few lit windows on the walls that face the tower.
    const fx = x > 0 ? -1 : 1, fz = z > 0 ? -1 : 1;
    for (let k = 0; k < 4; k++) {
      const y = below + 2 + rnd() * (h - 3);
      if (k % 2) box("window", x + (rnd() - 0.5) * (bw - 3), y, z + fz * (bd / 2 + 0.1), 1.8, 1.5, 0.2, m.cityLight);
      else box("window", x + fx * (bw / 2 + 0.1), y, z + (rnd() - 0.5) * (bd - 3), 0.2, 1.5, 1.8, m.cityLight);
    }
  }
}

// ---- The tower's first floor, at night ----
const T = { x: -600, z: 0 };
const DROP = 57; // how far below the deck the ground is

export function buildTowerDeck(scene: Scene, materials: Materials) {
  const at = (x: number, z: number) => new Vector3(T.x + x, 0, T.z + z);
  const meshes: Mesh[] = [];
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  const keep = (m: Mesh, material: StandardMaterial) => { m.material = material; meshes.push(m); return m; };
  const box = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial, ry = 0) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(T.x + x, y, T.z + z); m.rotation.y = ry;
    return keep(m, material);
  };
  const line = (name: string, a: Vector3, b: Vector3, d: number, material: StandardMaterial, seg = 4) => {
    const dir = b.subtract(a);
    const m = MeshBuilder.CreateCylinder(name, { height: dir.length(), diameter: d, tessellation: seg }, scene);
    m.position = a.add(b).scale(0.5).add(new Vector3(T.x, 0, T.z));
    m.rotationQuaternion = new Quaternion();
    Quaternion.FromUnitVectorsToRef(Vector3.Up(), dir.normalize(), m.rotationQuaternion);
    return keep(m, material);
  };
  const solid = (x: number, z: number, w: number, d: number) =>
    blocks.push({ minX: T.x + x - w / 2, maxX: T.x + x + w / 2, minZ: T.z + z - d / 2, maxZ: T.z + z + d / 2 });

  const iron = plain(scene, "tower iron night", new Color3(0.36, 0.22, 0.17));
  const deck = plain(scene, "tower deck planks", new Color3(0.3, 0.24, 0.18));
  const hutWood = plain(scene, "hut boards", new Color3(0.36, 0.28, 0.2));
  const coals = plain(scene, "forge coals", new Color3(0.3, 0.08, 0.02), new Color3(1, 0.42, 0.12));
  const cityLight = plain(scene, "lights of paris", new Color3(0, 0, 0), new Color3(1, 0.78, 0.46));
  cityLight.disableLighting = true;
  const arcLight = plain(scene, "arc lights below", new Color3(0, 0, 0), new Color3(0.85, 0.9, 1));
  arcLight.disableLighting = true;
  const hallGlow = plain(scene, "galerie glowing", new Color3(0, 0, 0), new Color3(0.55, 0.42, 0.28));
  hallGlow.disableLighting = true;
  const darkCity = plain(scene, "roofs at night", new Color3(0.05, 0.05, 0.07));
  const river = plain(scene, "the seine at night", new Color3(0.02, 0.03, 0.06));
  river.specularColor = new Color3(0.35, 0.38, 0.5); river.specularPower = 40;
  const ground = plain(scene, "ground far below", new Color3(0.04, 0.045, 0.05));

  // ---- The deck: planks on iron, 18 m along the tower's south side, with a railing over the drop ----
  box("deck", 0, -0.12, 0, 19, 0.24, 9.4, deck);
  box("deck edge", 0, -0.35, -4.75, 19.4, 0.5, 0.3, iron);
  for (let x = -9; x <= 9; x += 1.5) box("rail post", x, 0.55, -4.45, 0.08, 1.1, 0.08, iron);
  box("rail", 0, 1.1, -4.45, 18.2, 0.08, 0.1, iron);
  box("rail", 0, 0.6, -4.45, 18.2, 0.05, 0.06, iron);
  for (const s of [-1, 1]) {
    box("end rail", s * 9.1, 1.1, -0.2, 0.1, 0.08, 8.6, iron);
    box("end rail", s * 9.1, 0.6, -0.2, 0.06, 0.05, 8.6, iron);
    for (let z = -4.4; z <= 4; z += 1.45) box("rail post", s * 9.1, 0.55, z, 0.08, 1.1, 0.08, iron);
  }
  // ---- The tower around you: the great legs passing up through the deck at both ends, cross-braced, and the
  // girders of the next storey overhead ----
  for (const s of [-1, 1]) {
    for (const z of [-4.6, 4.6]) {
      line("leg", new Vector3(s * 12.5, -DROP, z * 3), new Vector3(s * 10, 0, z), 1.0, iron);
      line("leg", new Vector3(s * 10, 0, z), new Vector3(s * 8, 14, z * 0.8), 0.8, iron);
    }
    for (const [y0, y1] of [[-14, 0], [0, 7], [7, 14]]) {
      line("leg brace", new Vector3(s * 10, y0, -4.6), new Vector3(s * 10, y1, 4.6), 0.18, iron);
      line("leg brace", new Vector3(s * 10, y0, 4.6), new Vector3(s * 10, y1, -4.6), 0.18, iron);
    }
  }
  for (const z of [-4.6, 4.6]) {
    box("overhead girder", 0, 7.2, z, 20, 0.5, 0.3, iron);
    for (let x = -9; x < 9; x += 2.25) {
      line("girder lattice", new Vector3(x, 6.95, z), new Vector3(x + 2.25, 7.45, z), 0.07, iron);
      line("girder lattice", new Vector3(x, 7.45, z), new Vector3(x + 2.25, 6.95, z), 0.07, iron);
    }
  }
  for (let x = -8; x <= 8; x += 4) box("overhead beam", x, 7.2, 0, 0.25, 0.35, 9.2, iron);
  // Under the deck: the floor's lattice edge, seen when you look over the railing.
  box("deck girder", 0, -1.6, -4.7, 19.4, 2.2, 0.2, iron);

  // ---- The riveters' huts along the inner side, a forge, girders waiting, the stairs down ----
  const hut = (x: number) => {
    box("hut", x, 1.2, 3.55, 2.4, 2.4, 1.6, hutWood);
    box("hut roof", x, 2.5, 3.45, 2.6, 0.08, 1.95, materials.roof);
    box("hut door", x + 0.5, 1.0, 2.74, 0.75, 1.9, 0.04, materials.dark);
    solid(x, 3.55, 2.5, 1.7);
  };
  hut(-5.6); hut(-2.6); hut(0.4);
  // A lantern hanging by the third hut, where Céleste is.
  box("hut lantern", 1.4, 2.0, 2.6, 0.22, 0.3, 0.22, materials.lamp);
  // The rivet forge: a brazier of glowing coals by the west end, buckets, tongs.
  const brazier = MeshBuilder.CreateCylinder("brazier", { diameterTop: 0.8, diameterBottom: 0.5, height: 0.6, tessellation: 10 }, scene);
  brazier.position.set(T.x - 7.4, 0.55, T.z + 1.4); keep(brazier, materials.dark);
  const coal = MeshBuilder.CreateCylinder("coals", { diameter: 0.7, height: 0.06, tessellation: 10 }, scene);
  coal.position.set(T.x - 7.4, 0.86, T.z + 1.4); keep(coal, coals);
  for (const [dx, dz] of [[-0.6, 0.6], [-0.75, -0.2]]) box("rivet bucket", -7.4 + dx, 0.18, 1.4 + dz, 0.3, 0.36, 0.3, iron);
  obstacles.push({ x: T.x - 7.4, z: T.z + 1.4, r: 0.6 });
  // Girders waiting to go up.
  for (let i = 0; i < 4; i++) box("spare girder", 4.2, 0.12 + i * 0.24, 3.4 - (i % 2) * 0.1, 3.6, 0.22, 0.3, iron);
  solid(4.2, 3.4, 3.8, 0.8);
  // The stairs down, at the east end: a railed opening with the first steps showing.
  box("stairwell", 7.4, -0.05, 2.7, 1.6, 0.1, 2.2, materials.soot);
  for (let i = 0; i < 4; i++) box("step", 7.4, -0.25 - i * 0.22, 3.4 - i * 0.3, 1.4, 0.06, 0.3, iron);
  for (const x of [6.55, 8.25]) box("stair rail", x, 0.55, 2.7, 0.06, 0.06, 2.2, iron);
  box("stair rail", 7.4, 0.55, 1.6, 1.7, 0.06, 0.06, iron);
  solid(7.4, 2.8, 1.8, 2.4);
  // (1.4) The stairs up, past the forge at the west end: a steep flight climbing into the leg, with a rail.
  for (let i = 0; i < 9; i++) box("step up", -6.9 - i * 0.2, 0.12 + i * 0.3, -3.0, 0.3, 0.06, 1.0, iron);
  box("stair stringer", -7.7, 1.4, -3.52, 2.0, 0.12, 0.06, iron).rotation.z = 0.98;
  box("stair stringer", -7.7, 1.4, -2.48, 2.0, 0.12, 0.06, iron).rotation.z = 0.98;
  box("stair rail up", -7.6, 1.95, -2.4, 2.3, 0.05, 0.05, iron).rotation.z = 0.98;
  solid(-7.8, -3.0, 2.0, 1.3);

  // ---- Paris below: the Champ de Mars down to the Galerie, the river, the bridge, and the roofs of the city ----
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  addParisBelow(box, -DROP, { cityLight, arcLight, hallGlow, darkCity, river, ground }, rnd, 1);

  // ---- The night sky: deep blue, a warm glow low down from the city, stars and a moon ----
  const SKY_R = 420;
  const sky = MeshBuilder.CreateSphere("tower sky", { diameter: SKY_R * 2, segments: 20, sideOrientation: Mesh.BACKSIDE }, scene);
  {
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const t = Math.max(0, pos[i + 1] / SKY_R);
      const c = t < 0.08 ? Color3.Lerp(new Color3(0.2, 0.15, 0.18), new Color3(0.1, 0.11, 0.2), t / 0.08)
        : Color3.Lerp(new Color3(0.1, 0.11, 0.2), new Color3(0.02, 0.03, 0.08), Math.min(1, (t - 0.08) / 0.5));
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
  }
  const skyMaterial = new StandardMaterial("tower sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  sky.material = skyMaterial; sky.position.set(T.x, -30, T.z); sky.isPickable = false; sky.freezeWorldMatrix();
  const starMaterial = plain(scene, "star", new Color3(0, 0, 0), new Color3(0.9, 0.92, 1));
  starMaterial.disableLighting = true; starMaterial.fogEnabled = false;
  for (let i = 0; i < 300; i++) {
    const a = rnd() * Math.PI * 2, up = 0.15 + 0.82 * Math.sqrt(rnd());
    const r = 380, flat = Math.cos(Math.asin(up)) * r, s = 1.0 + rnd() * 1.3;
    box("star", Math.sin(a) * flat, -30 + up * r, Math.cos(a) * flat, s, s, s, starMaterial);
  }
  const moonMaterial = makeHaloMaterial(scene, ["250,248,240", "225,230,245", "160,175,220"]);
  moonMaterial.fogEnabled = false;
  const moon = MeshBuilder.CreatePlane("moon", { size: 30 }, scene);
  moon.position.set(T.x - 170, 190, T.z - 260); moon.billboardMode = Mesh.BILLBOARDMODE_ALL; moon.material = moonMaterial; moon.isPickable = false;

  // ---- Lights: the forge's red glow, the lantern by the huts ----
  const lights: Light[] = [];
  const forge = new PointLight("forge glow", new Vector3(T.x - 7.4, 1.4, T.z + 1.4), scene);
  forge.diffuse = new Color3(1, 0.45, 0.18); forge.specular = new Color3(0.2, 0.1, 0.05); forge.intensity = 1.3; forge.range = 8;
  const lantern = new PointLight("hut lantern", new Vector3(T.x + 1.4, 2.0, T.z + 2.3), scene);
  lantern.diffuse = new Color3(1, 0.72, 0.42); lantern.specular = new Color3(0.2, 0.15, 0.1); lantern.intensity = 1.1; lantern.range = 9;
  lights.push(forge, lantern);
  for (const l of lights) l.setEnabled(false);
  const glow = makeHaloMaterial(scene);
  const halos: Mesh[] = [];
  for (const [x, y, z, size] of [[1.4, 2.0, 2.6, 1.6], [-7.4, 1.1, 1.4, 2.2]]) {
    const h = MeshBuilder.CreatePlane("glow", { size }, scene);
    h.position.set(T.x + x, y, T.z + z); h.billboardMode = Mesh.BILLBOARDMODE_ALL; h.material = glow; h.isPickable = false;
    halos.push(h);
  }

  const merged = mergeByMaterial(meshes, "tower");
  const nodes: TransformNode[] = [...merged, sky, moon, ...halos];
  for (const node of nodes) node.setEnabled(false);

  const area: Area = {
    name: "tower first floor",
    location: "THE TOWER · FIRST FLOOR · PARIS · 1889",
    walls: { minX: T.x - 8.7, maxX: T.x + 8.7, minZ: T.z - 4.1, maxZ: T.z + 4.2 },
    obstacles,
    blocks,
    floorHeight: () => 0,
    camera: { minX: T.x - 9.5, maxX: T.x + 9.5, minZ: T.z - 7, maxZ: T.z + 4.3, maxY: 6.6 },
    ambient: 0.45,
    sun: true,
    warm: true,
    night: true,
    fog: 0.0028, // thin, so the lights of Paris show far below
    viewDistance: 900,
    lights,
    nodes
  };
  return {
    area,
    arrival: at(5.6, 0.4),        // at the top of the stairs
    arrivalFacing: -Math.PI / 2,  // looking along the deck
    stairsDown: at(6.9, 1.2),
    julesSpot: at(5.2, -1.6),
    foremanSpot: at(-6.3, 0.2),
    celesteSpot: at(0.9, 2.05),   // in front of the third hut
    viewSpot: at(-2.0, -3.6),     // at the railing, looking down the Champ de Mars
    stairsUp: at(-6.35, -3.0),    // (1.4) the foot of the stairs up to the top
    fromTop: at(-5.0, -2.6),      // where you come back down from the top
    fromTopFacing: Math.PI / 2    // looking along the deck, east
  };
}

// ---- The top of the tower, at dawn (Prototype 1.4) ----
// A small iron platform 276 m up, 10 m square, with a railing; in the middle the lantern room, glass all round,
// the beacon turning on its roof, and the spire with the flag above. Below, the tower's shaft falls away past the
// second and first floors to Paris (the same city as from the first floor), in the first grey-pink light.
const P = { x: -1600, z: 0 };
const HEIGHT = 276;

export function buildTowerTop(scene: Scene, materials: Materials) {
  const at = (x: number, z: number) => new Vector3(P.x + x, 0, P.z + z);
  const meshes: Mesh[] = [];
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  const keep = (m: Mesh, material: StandardMaterial) => { m.material = material; meshes.push(m); return m; };
  const box = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(P.x + x, y, P.z + z);
    return keep(m, material);
  };
  const line = (name: string, a: Vector3, b: Vector3, d: number, material: StandardMaterial, seg = 4) => {
    const dir = b.subtract(a);
    const m = MeshBuilder.CreateCylinder(name, { height: dir.length(), diameter: d, tessellation: seg }, scene);
    m.position = a.add(b).scale(0.5).add(new Vector3(P.x, 0, P.z));
    m.rotationQuaternion = new Quaternion();
    Quaternion.FromUnitVectorsToRef(Vector3.Up(), dir.normalize(), m.rotationQuaternion);
    return keep(m, material);
  };
  const solid = (x: number, z: number, w: number, d: number) =>
    blocks.push({ minX: P.x + x - w / 2, maxX: P.x + x + w / 2, minZ: P.z + z - d / 2, maxZ: P.z + z + d / 2 });

  const iron = plain(scene, "tower iron dawn", new Color3(0.45, 0.3, 0.24));
  const deck = plain(scene, "top deck plates", new Color3(0.36, 0.3, 0.27));
  const glass = plain(scene, "lantern glass", new Color3(0.4, 0.46, 0.5), new Color3(0.32, 0.3, 0.26));
  glass.specularColor = new Color3(0.6, 0.55, 0.5); glass.specularPower = 50;
  const brass = materials.gold;
  const lampGlow = plain(scene, "beacon lamp", new Color3(0, 0, 0), new Color3(1, 0.86, 0.6));
  lampGlow.disableLighting = true;
  const flagBlue = plain(scene, "flag blue", new Color3(0.1, 0.18, 0.5));
  const flagWhite = plain(scene, "flag white", new Color3(0.9, 0.88, 0.84));
  const flagRed = plain(scene, "flag red", new Color3(0.7, 0.1, 0.1));
  // Paris at dawn: the roofs grey-violet in the first light, a few windows still lit, the lamps going pale.
  const below = {
    cityLight: plain(scene, "paris windows dawn", new Color3(0, 0, 0), new Color3(1, 0.74, 0.42)),
    arcLight: plain(scene, "arc lamps dawn", new Color3(0, 0, 0), new Color3(0.7, 0.75, 0.85)),
    hallGlow: plain(scene, "galerie dawn", new Color3(0.42, 0.36, 0.34), new Color3(0.2, 0.15, 0.12)),
    darkCity: plain(scene, "roofs at dawn", new Color3(0.2, 0.18, 0.24)),
    river: plain(scene, "the seine at dawn", new Color3(0.62, 0.6, 0.68)),
    ground: plain(scene, "the champ de mars far below", new Color3(0.16, 0.2, 0.14))
  };
  below.cityLight.disableLighting = true; below.arcLight.disableLighting = true;
  below.river.specularColor = new Color3(0.8, 0.6, 0.55); below.river.specularPower = 30;

  // ---- The platform: iron plates, a railing all round over the drop ----
  box("top deck", 0, -0.12, 0, 10.4, 0.24, 10.4, deck);
  for (const s of [-1, 1]) {
    box("deck edge", 0, -0.4, s * 5.2, 10.8, 0.5, 0.3, iron);
    box("deck edge", s * 5.2, -0.4, 0, 0.3, 0.5, 10.8, iron);
    box("rail", 0, 1.1, s * 4.95, 10, 0.08, 0.1, iron);
    box("rail", 0, 0.6, s * 4.95, 10, 0.05, 0.06, iron);
    box("rail", s * 4.95, 1.1, 0, 0.1, 0.08, 10, iron);
    box("rail", s * 4.95, 0.6, 0, 0.06, 0.05, 10, iron);
    for (let k = -4.95; k <= 4.96; k += 1.65) {
      box("rail post", k, 0.55, s * 4.95, 0.08, 1.1, 0.08, iron);
      box("rail post", s * 4.95, 0.55, k, 0.08, 1.1, 0.08, iron);
    }
  }
  // ---- The lantern room: an octagon of glass in iron frames, a brass door on the south side, a roof, and on it
  // the beacon: a great lamp that turns, throwing two beams out over Paris ----
  const room = MeshBuilder.CreateCylinder("lantern room", { diameter: 2.8, height: 2.4, tessellation: 8 }, scene);
  room.position.set(P.x, 1.2, P.z); room.rotation.y = Math.PI / 8; keep(room, glass);
  for (let i = 0; i < 8; i++) {
    const a = Math.PI / 8 + (i * Math.PI) / 4 + Math.PI / 8;
    box("lantern frame", Math.sin(a) * 1.36, 1.2, Math.cos(a) * 1.36, 0.09, 2.4, 0.09, iron);
  }
  box("lantern door", 0, 1.0, -1.32, 0.8, 2.0, 0.06, brass);
  box("lantern sill", 0, 0.08, 0, 3.0, 0.16, 3.0, iron);
  const roof = MeshBuilder.CreateCylinder("lantern roof", { diameterTop: 1.2, diameterBottom: 3.2, height: 0.7, tessellation: 8 }, scene);
  roof.position.set(P.x, 2.75, P.z); roof.rotation.y = Math.PI / 8; keep(roof, iron);
  // Spare lamp cases stacked inside the door (one of them heavier than the rest).
  for (let i = 0; i < 3; i++) box("lamp case", -0.5 + i * 0.32, 0.35 + (i % 2) * 0.05, -0.95, 0.28, 0.5, 0.28, brass);
  solid(0, 0, 3.1, 3.1);
  // The beacon's cage on the roof, its lamp, and the spire with the flag.
  box("beacon base", 0, 3.2, 0, 1.0, 0.2, 1.0, iron);
  const lamp = MeshBuilder.CreateSphere("beacon lamp", { diameter: 0.6, segments: 6 }, scene);
  lamp.position.set(P.x, 3.6, P.z); keep(lamp, lampGlow);
  for (const [x, z] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) box("beacon cage", x, 3.75, z, 0.05, 1.0, 0.05, iron);
  box("beacon cap", 0, 4.28, 0, 1.05, 0.1, 1.05, iron);
  line("spire", new Vector3(0, 4.3, 0), new Vector3(0, 13, 0), 0.16, iron, 6);
  box("flag blue", -0.03, 12.3, 0.32, 0.03, 0.75, 0.4, flagBlue);
  box("flag white", -0.03, 12.3, 0.72, 0.03, 0.75, 0.4, flagWhite);
  box("flag red", -0.03, 12.3, 1.12, 0.03, 0.75, 0.4, flagRed);
  // ---- The stair hatch in the north-east corner, the way you came up ----
  box("hatch", 3.4, -0.06, 3.7, 1.5, 0.1, 1.3, materials.soot);
  for (let i = 0; i < 3; i++) box("step", 3.4, -0.3 - i * 0.22, 4.1 - i * 0.3, 1.2, 0.06, 0.3, iron);
  box("hatch rail", 2.6, 0.55, 3.7, 0.06, 0.06, 1.3, iron);
  box("hatch rail", 3.4, 0.55, 3.0, 1.5, 0.06, 0.06, iron);
  solid(3.4, 3.75, 1.7, 1.5);

  // ---- The tower below you: the shaft falling away, the second floor at 115 m and the first at 57 m ----
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    line("tower leg", new Vector3(sx * 4.8, -0.5, sz * 4.8), new Vector3(sx * 22, -160, sz * 22), 1.2, iron);
    line("tower leg", new Vector3(sx * 22, -160, sz * 22), new Vector3(sx * 62, -HEIGHT, sz * 62), 2.2, iron);
  }
  for (let y = -6; y > -150; y -= 12) {
    const w = 9.6 + (-y / 160) * 34;
    for (const s of [-1, 1]) { box("shaft girder", 0, y, s * w / 2, w, 0.4, 0.4, iron); box("shaft girder", s * w / 2, y, 0, 0.4, 0.4, w, iron); }
  }
  for (const [y, w] of [[-161, 50], [-219, 74]] as const) {
    for (const s of [-1, 1]) { box("floor below", 0, y, s * w / 2, w, 2.5, 4, iron); box("floor below", s * w / 2, y, 0, 4, 2.5, w, iron); }
  }

  // ---- Paris at dawn, far below ----
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // Spread out wider than life (x 2.6), so that from up here it shows over the railing and doesn't all hide under
  // the platform; the haze does the rest.
  const SPREAD = 2.6;
  const far: BoxFn = (name, x, y, z, w, h, d, material) => box(name, x * SPREAD, y, z * SPREAD, w * SPREAD, h * 1.6, d * SPREAD, material);
  addParisBelow(far, -HEIGHT, below, rnd, 1.2);

  // ---- The dawn sky: pink-gold low in the east (where the sun is coming up), lilac, then a deep blue overhead ----
  const SKY_R = 1800;
  const sunDir = new Vector3(-0.4, 0.06, 0.92).normalize();
  const sky = MeshBuilder.CreateSphere("dawn sky", { diameter: SKY_R * 2, segments: 20, sideOrientation: Mesh.BACKSIDE }, scene);
  {
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    const low = new Color3(0.86, 0.6, 0.56), mid = new Color3(0.5, 0.5, 0.66), top = new Color3(0.2, 0.26, 0.45);
    const glowCol = new Color3(1, 0.72, 0.45);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const v = new Vector3(pos[i], pos[i + 1], pos[i + 2]).normalize();
      const t = Math.max(0, v.y);
      let c = t < 0.15 ? Color3.Lerp(low, mid, t / 0.15) : Color3.Lerp(mid, top, Math.min(1, (t - 0.15) / 0.6));
      const toSun = Math.max(0, Vector3.Dot(v, sunDir)); // brighter towards the sunrise
      c = Color3.Lerp(c, glowCol, toSun ** 4 * (1 - Math.min(1, t * 2)));
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
  }
  const skyMaterial = new StandardMaterial("dawn sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  sky.material = skyMaterial; sky.position.set(P.x, -30, P.z); sky.isPickable = false; sky.freezeWorldMatrix();
  // The sun, just clearing the haze on the horizon.
  const sunMaterial = makeHaloMaterial(scene, ["255,246,220", "255,200,140", "255,140,100"]);
  sunMaterial.fogEnabled = false;
  const sunDisc = MeshBuilder.CreatePlane("rising sun", { size: 180 }, scene);
  sunDisc.position = new Vector3(P.x, 0, P.z).add(sunDir.scale(1500)); sunDisc.billboardMode = Mesh.BILLBOARDMODE_ALL;
  sunDisc.material = sunMaterial; sunDisc.isPickable = false;

  // ---- The beacon's two beams, turning slowly (pale now, in the dawn) ----
  const beamMaterial = plain(scene, "beacon beam", new Color3(0, 0, 0), new Color3(1, 0.88, 0.65));
  beamMaterial.disableLighting = true; beamMaterial.alpha = 0.16; beamMaterial.backFaceCulling = false; beamMaterial.fogEnabled = false;
  const beacon = new TransformNode("beacon", scene);
  beacon.position.set(P.x, 3.6, P.z);
  for (const s of [-1, 1]) {
    const beam = MeshBuilder.CreateCylinder("beam", { diameterTop: 1.2, diameterBottom: 9, height: 84, tessellation: 8 }, scene);
    beam.rotation.z = s * Math.PI / 2; beam.position.x = s * 48; // from just beyond the railing, out over Paris beam.parent = beacon; beam.material = beamMaterial; beam.isPickable = false;
  }
  scene.onBeforeRenderObservable.add(() => {
    if (beacon.isEnabled()) beacon.rotation.y += Math.min(0.1, scene.getEngine().getDeltaTime() / 1000) * 0.5;
  });

  // ---- Lights: the beacon's warm glow on the platform ----
  const lights: Light[] = [];
  const glowLight = new PointLight("beacon glow", new Vector3(P.x, 3.6, P.z), scene);
  glowLight.diffuse = new Color3(1, 0.8, 0.55); glowLight.specular = new Color3(0.2, 0.15, 0.1); glowLight.intensity = 0.7; glowLight.range = 9;
  lights.push(glowLight);
  for (const l of lights) l.setEnabled(false);
  const halo = MeshBuilder.CreatePlane("beacon halo", { size: 1.4 }, scene);
  halo.position.set(P.x, 3.6, P.z); halo.billboardMode = Mesh.BILLBOARDMODE_ALL; halo.material = makeHaloMaterial(scene); halo.isPickable = false;

  const merged = mergeByMaterial(meshes, "tower top");
  const nodes: TransformNode[] = [...merged, sky, sunDisc, beacon, halo];
  for (const node of nodes) node.setEnabled(false);

  const area: Area = {
    name: "tower top",
    location: "THE TOP OF THE TOWER · 276 M · PARIS · 1889",
    walls: { minX: P.x - 4.6, maxX: P.x + 4.6, minZ: P.z - 4.6, maxZ: P.z + 4.6 },
    obstacles,
    blocks,
    floorHeight: () => 0,
    camera: { minX: P.x - 5.4, maxX: P.x + 5.4, minZ: P.z - 5.4, maxZ: P.z + 5.4, maxY: 7 },
    ambient: 0.62,
    sun: true,
    warm: true,       // dawn: the warm Paris light, pink-gold, low
    fog: 0.0007,      // a thin haze, so the city shows far off
    viewDistance: 3800,
    lights,
    nodes
  };
  return {
    area,
    arrival: at(3.4, 1.7),          // just out of the stair hatch
    arrivalFacing: Math.PI,         // looking south, down the Champ de Mars
    stairsDown: at(3.4, 2.95),
    lanternDoor: at(0, -2.0),       // in front of the lantern room's door
    viewSpot: at(-1.6, -4.2),       // at the south railing
    keeperSpot: at(-3.1, -1.2),
    celesteSpot: at(1.9, -2.9),
    greyWaitingSpot: at(-3.2, 2.6), // (the bribe) he's up here first, by the north-west rail
    greyArrivingSpot: at(3.3, 0.2), // (otherwise) he comes up behind you
    lucienSpot: at(1.6, 3.6)
  };
}
