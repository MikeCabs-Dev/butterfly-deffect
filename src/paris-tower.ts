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

  // ---- Paris below: the Champ de Mars down to the Galerie, the river, the bridge, and the roofs of the city ----
  const below = -DROP;
  box("ground below", 0, below - 0.5, -120, 900, 1, 900, ground);
  // The avenue you walked: two lines of lamps, the pavilions lit along both sides, the great hall at the end.
  // (Everything down there is drawn bigger than life, so it still shows from 150–350 m away.)
  for (let z = -18; z > -330; z -= 9) for (const x of [-7, 7]) box("avenue lamp", x, below + 3, z, 1.5, 1.5, 1.5, cityLight);
  for (let z = -30; z > -330; z -= 32) box("arc lamp below", ((z / 32) | 0) % 2 ? -3 : 3, below + 5.5, z, 2.4, 2.4, 2.4, arcLight);
  for (const s of [-1, 1]) for (let z = -30; z > -320; z -= 28) {
    box("pavilion below", s * 26, below + 6, z, 16, 12, 24, darkCity);
    box("pavilion windows", s * 17.9, below + 5, z, 0.3, 3, 18, cityLight);
  }
  box("galerie below", 0, below + 15, -360, 120, 30, 40, hallGlow);
  // The Seine, off to the west, and a bridge of lamps across it.
  box("seine", -110, below + 0.1, -60, 70, 0.2, 700, river);
  for (let x = -146; x <= -74; x += 6) box("bridge lamp", x, below + 6, -10, 1.4, 1.4, 1.4, cityLight);
  box("bridge", -110, below + 5, -10, 74, 0.8, 10, darkCity);
  // The city: dark blocks of roofs with scattered lit windows, everywhere that isn't the Champ de Mars or the river.
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 160; i++) {
    const x = (rnd() - 0.5) * 700, z = 60 - rnd() * 560;
    if (Math.abs(x) < 40 && z < 10) continue;   // the Champ de Mars
    if (x < -70 && x > -150) continue;          // the river
    if (Math.hypot(x, z) < 30) continue;        // under the tower
    const h = 8 + rnd() * 14, bw = 14 + rnd() * 18, bd = 14 + rnd() * 18;
    box("roofs", x, below + h / 2, z, bw, h, bd, darkCity);
    // A few lit windows on the walls that face the tower.
    const fx = x > 0 ? -1 : 1, fz = z > 0 ? -1 : 1;
    for (let k = 0; k < 4; k++) {
      const y = below + 2 + rnd() * (h - 3);
      if (k % 2) box("window", x + (rnd() - 0.5) * (bw - 3), y, z + fz * (bd / 2 + 0.1), 1.8, 1.5, 0.2, cityLight);
      else box("window", x + fx * (bw / 2 + 0.1), y, z + (rnd() - 0.5) * (bd - 3), 0.2, 1.5, 1.8, cityLight);
    }
  }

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
    viewSpot: at(-2.0, -3.6)      // at the railing, looking down the Champ de Mars
  };
}
