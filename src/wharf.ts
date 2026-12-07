// Cutter's Wharf: a foggy quay on the Thames at night, at the bottom of the river stairs (chapter two).
// Like the rooms, it's built far from the street, out of sight.
//   - at the back: the front of The Lantern & Oar (the watermen's pub), the stairs up to the street, and a
//     warehouse with a loading hoist;
//   - on the quay: a crane at the edge, crates, barrels, coils of rope, iron bollards and two gas lamps;
//   - on the water: two moored barges (the second has a little cabin, where Ada hides), tied to the bollards;
//   - the river: black water with slow ripples, and broken streaks of light under the lamps and windows.
// Scenery that never moves is merged into one mesh per material, so the whole wharf costs few draw calls.
import {
  Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, PointLight, Light, TransformNode, DynamicTexture, Texture,
  VertexBuffer, VertexData, Quaternion, Engine
} from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { makeHaloMaterial, mergeByMaterial } from "./world";

// Where the wharf is (its middle, on the quay), and its size. The river is on the -z side.
const O = { x: 0, z: -120 };
const HALF_W = 12;      // the quay runs 24 m along the river
const EDGE_Z = -4;      // the quay's edge (the drop to the water)
const BACK_Z = 8;       // the building fronts at the back, with the stairs up to the street between them
const WATER_Y = -1.3;   // the water is this far below the quay
const STAIRS_HALF = 1.4;

export function buildWharf(scene: Scene, materials: Materials) {
  const at = (x: number, z: number) => new Vector3(O.x + x, 0, O.z + z);
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  const staticMeshes: Mesh[] = [];
  const keep = (m: Mesh, material: StandardMaterial) => { m.material = material; staticMeshes.push(m); return m; };
  const box = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial, ry = 0) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(O.x + x, y, O.z + z); m.rotation.y = ry;
    return keep(m, material);
  };
  const cylinder = (name: string, x: number, y: number, z: number, d: number, h: number, material: StandardMaterial, seg = 12) => {
    const m = MeshBuilder.CreateCylinder(name, { diameter: d, height: h, tessellation: seg }, scene);
    m.position.set(O.x + x, y, O.z + z);
    return keep(m, material);
  };
  // A straight rope or bar from a to b (local x, y, z).
  const line = (name: string, a: Vector3, b: Vector3, d: number, material: StandardMaterial) => {
    const dir = b.subtract(a);
    const m = MeshBuilder.CreateCylinder(name, { height: dir.length(), diameter: d, tessellation: 6 }, scene);
    m.position = a.add(b).scale(0.5).add(new Vector3(O.x, 0, O.z));
    m.rotationQuaternion = new Quaternion();
    Quaternion.FromUnitVectorsToRef(Vector3.Up(), dir.normalize(), m.rotationQuaternion);
    return keep(m, material);
  };
  const solid = (x: number, z: number, w: number, d: number) =>
    blocks.push({ minX: O.x + x - w / 2, maxX: O.x + x + w / 2, minZ: O.z + z - d / 2, maxZ: O.z + z + d / 2 });

  // A few materials of its own.
  const plain = (name: string, colour: Color3, emissive?: Color3) => {
    const m = new StandardMaterial(name, scene);
    m.diffuseColor = colour; m.specularColor = new Color3(0.05, 0.05, 0.05);
    if (emissive) m.emissiveColor = emissive;
    return m;
  };
  const rope = plain("rope", new Color3(0.42, 0.35, 0.24));
  const tarp = plain("tarpaulin", new Color3(0.34, 0.35, 0.27));
  const hullPaint = plain("barge hull", new Color3(0.24, 0.17, 0.12));     // tarred timber, lighter than the water
  const strake = plain("barge band", new Color3(0.46, 0.17, 0.12));        // a painted red band along the side
  const litWindow = plain("lit window", new Color3(0.4, 0.26, 0.12), new Color3(0.62, 0.4, 0.17)); // warm light inside the pub

  // ---- The quay: wet cobbles, a stone kerb along the edge, the river wall dropping to the water ----
  const ground = MeshBuilder.CreateGround("quay", { width: 2 * HALF_W, height: BACK_Z - EDGE_Z }, scene);
  ground.position.set(O.x, 0, O.z + (BACK_Z + EDGE_Z) / 2); keep(ground, materials.road);
  box("quay kerb", 0, 0.06, EDGE_Z + 0.25, 2 * HALF_W, 0.12, 0.5, materials.pavement);
  box("river wall", 0, (WATER_Y - 1) / 2, EDGE_Z - 0.2, 2 * HALF_W, 1 - WATER_Y, 0.4, materials.brick2);
  box("river wall slime", 0, WATER_Y + 0.2, EDGE_Z - 0.41, 2 * HALF_W, 0.45, 0.02, materials.soot); // the tide line
  // Iron bollards along the edge, for mooring.
  const bollards = [-9, -3, 3, 9];
  for (const x of bollards) {
    const b = MeshBuilder.CreateCylinder("bollard", { height: 0.55, diameterTop: 0.26, diameterBottom: 0.32, tessellation: 10 }, scene);
    b.position.set(O.x + x, 0.27, O.z + EDGE_Z + 0.5); keep(b, materials.dark);
    cylinder("bollard cap", x, 0.57, EDGE_Z + 0.5, 0.34, 0.06, materials.dark, 10);
    obstacles.push({ x: O.x + x, z: O.z + EDGE_Z + 0.5, r: 0.25 });
  }

  // ---- At the back: The Lantern & Oar, the stairs, and the warehouse ----
  // The pub: three storeys of brick, warm lit windows on the ground floor, a door, a sign and a lantern.
  const PUB = { a: -HALF_W - 0.5, b: -STAIRS_HALF, h: 7.5 };
  const pubX = (PUB.a + PUB.b) / 2, pubW = PUB.b - PUB.a;
  box("pub", pubX, PUB.h / 2, BACK_Z + 2, pubW, PUB.h, 4, materials.brick);
  box("pub roof", pubX, PUB.h + 0.18, BACK_Z + 2, pubW + 0.1, 0.35, 4.3, materials.roof);
  box("pub fascia", pubX, 3.05, BACK_Z - 0.06, pubW - 0.4, 0.5, 0.14, materials.dark);
  const pubDoorX = -6.5;
  box("pub door frame", pubDoorX, 1.1, BACK_Z - 0.05, 1.2, 2.2, 0.1, materials.dark);
  box("pub door", pubDoorX, 1.0, BACK_Z - 0.09, 0.9, 1.95, 0.06, materials.door);
  for (const x of [-10.2, -3.4]) {
    box("pub window frame", x, 1.45, BACK_Z - 0.05, 2.4, 1.5, 0.1, materials.dark);
    box("pub window", x, 1.45, BACK_Z - 0.09, 2.15, 1.25, 0.04, litWindow);
    for (const dx of [-0.36, 0.36]) box("window bar", x + dx, 1.45, BACK_Z - 0.12, 0.05, 1.25, 0.03, materials.dark);
  }
  for (const x of [-10.2, -6.5, -3.4]) for (const y of [4.3, 6.2]) {
    box("upper window frame", x, y, BACK_Z - 0.04, 0.95, 1.2, 0.08, materials.dark);
    box("upper window", x, y, BACK_Z - 0.07, 0.75, 1.0, 0.03, materials.window);
  }
  // The warehouse: taller, darker brick, big loading doors below and above, a hoist beam with a rope and hook.
  const WH = { a: STAIRS_HALF, b: HALF_W + 0.5, h: 10 };
  const whX = (WH.a + WH.b) / 2, whW = WH.b - WH.a;
  box("warehouse", whX, WH.h / 2, BACK_Z + 2.5, whW, WH.h, 5, materials.brick2);
  box("warehouse roof", whX, WH.h + 0.18, BACK_Z + 2.5, whW + 0.1, 0.35, 5.3, materials.roof);
  const bayX = 6.8;
  for (const y of [1.7, 5.2, 8.2]) {
    box("loading door frame", bayX, y, BACK_Z - 0.05, 3.2, y < 2 ? 3.4 : 2.2, 0.1, materials.dark);
    box("loading door", bayX, y, BACK_Z - 0.09, 2.9, y < 2 ? 3.2 : 2.0, 0.05, materials.wood);
    box("door strap", bayX, y + 0.4, BACK_Z - 0.13, 2.9, 0.1, 0.03, materials.dark);
  }
  box("hoist beam", bayX, 9.55, BACK_Z - 0.7, 0.22, 0.25, 1.6, materials.dark);
  line("hoist rope", new Vector3(bayX, 9.45, BACK_Z - 1.35), new Vector3(bayX, 3.6, BACK_Z - 1.35), 0.04, rope);
  box("hoist hook", bayX, 3.5, BACK_Z - 1.35, 0.06, 0.25, 0.14, materials.dark);
  for (const x of [3.2, 10.6]) for (const y of [5.2, 8.2]) {
    box("warehouse window frame", x, y, BACK_Z - 0.04, 0.9, 1.3, 0.08, materials.dark);
    box("warehouse window", x, y, BACK_Z - 0.07, 0.7, 1.1, 0.03, materials.window);
  }
  // The stairs up to the street, climbing into a dark arch between the two buildings.
  box("arch top", 0, 5.35, BACK_Z + 0.3, 2 * STAIRS_HALF + 0.1, 4.3, 0.6, materials.brick2);
  box("arch shadow", 0, 1.6, BACK_Z + 0.55, 2 * STAIRS_HALF, 3.2, 0.1, materials.soot);
  for (let i = 0; i < 6; i++) box("stair", 0, 0.1 + i * 0.2, BACK_Z - 0.3 + i * 0.32, 2.2, 0.2 + i * 0.4, 0.32, materials.pavement);
  for (const s of [-1, 1]) line("stair rail", new Vector3(s * 1.15, 1.0, BACK_Z - 0.6), new Vector3(s * 1.15, 3.0, BACK_Z + 1.3), 0.05, materials.dark);
  solid(0, BACK_Z + 0.1, 2.4, 1.8);

  // ---- On the quay ----
  // A wooden jib crane at the edge, its arm swung out over the water, a rope and hook hanging down.
  const crane = { x: 9.6, z: EDGE_Z + 1.3 };
  box("crane base", crane.x, 0.2, crane.z, 1.1, 0.4, 1.1, materials.dark);
  box("crane post", crane.x, 2.4, crane.z, 0.32, 4.4, 0.32, materials.wood);
  line("crane jib", new Vector3(crane.x, 1.4, crane.z + 0.1), new Vector3(crane.x - 0.4, 4.9, crane.z - 4.2), 0.2, materials.wood);
  line("crane stay", new Vector3(crane.x, 4.55, crane.z), new Vector3(crane.x - 0.4, 4.9, crane.z - 4.2), 0.06, materials.dark);
  box("crane counterweight", crane.x, 3.9, crane.z + 0.55, 0.6, 0.6, 0.5, materials.dark);
  line("crane rope", new Vector3(crane.x - 0.4, 4.85, crane.z - 4.2), new Vector3(crane.x - 0.4, 0.6, crane.z - 4.2), 0.035, rope);
  box("crane hook", crane.x - 0.4, 0.5, crane.z - 4.2, 0.07, 0.22, 0.16, materials.dark);
  cylinder("crane winch", crane.x + 0.3, 1.1, crane.z, 0.35, 0.5, materials.dark, 10).rotation.z = Math.PI / 2;
  solid(crane.x, crane.z, 1.3, 1.3);
  // Crates stacked by the warehouse, and a few on their own.
  const crate = (x: number, z: number, size: number, y = 0, turn = 0) => {
    box("crate", x, y + size / 2, z, size, size, size, materials.wood, turn);
    box("crate band", x, y + size / 2, z, size + 0.02, 0.08, size + 0.02, materials.dark, turn);
  };
  crate(3.4, 5.6, 1.0); crate(4.5, 5.7, 1.0, 0, 0.1); crate(3.9, 5.6, 0.9, 1.0, -0.15); crate(4.6, 4.4, 0.8, 0, 0.4);
  solid(4.0, 5.4, 2.4, 1.8);
  crate(-1.9, -1.4, 0.9, 0, 0.3); crate(-1.2, -1.9, 0.7, 0, -0.2);
  solid(-1.6, -1.6, 1.6, 1.4);
  // Barrels outside the pub.
  for (const [x, z] of [[-11.0, 5.8], [-10.3, 6.4], [-11.1, 6.6], [-2.6, 6.6]]) {
    cylinder("barrel", x, 0.45, z, 0.62, 0.9, materials.wood, 12);
    for (const y of [0.18, 0.72]) cylinder("barrel hoop", x, y, z, 0.64, 0.05, materials.dark, 12);
    obstacles.push({ x: O.x + x, z: O.z + z, r: 0.38 });
  }
  cylinder("barrel lid", -10.3, 0.92, 6.4, 0.6, 0.02, materials.dark, 12); // one standing on its end, used as a table
  // Coils of rope on the quay.
  for (const [x, z] of [[-4.6, EDGE_Z + 1.1], [5.2, EDGE_Z + 1.0]]) {
    for (let k = 0; k < 3; k++) {
      const coil = MeshBuilder.CreateTorus("rope coil", { diameter: 0.7 - k * 0.08, thickness: 0.07, tessellation: 16 }, scene);
      coil.position.set(O.x + x, 0.04 + k * 0.06, O.z + z); keep(coil, rope);
    }
  }

  // ---- On the water: two barges moored along the quay, tied to the bollards ----
  // A hull: a box pinched to points at both ends and narrower at the bottom.
  const hull = (x: number, z: number, length: number, width: number) => {
    const m = MeshBuilder.CreateBox("barge hull", { width: length, height: 1.3, depth: width }, scene);
    const pos = m.getVerticesData(VertexBuffer.PositionKind)!;
    for (let i = 0; i < pos.length; i += 3) {
      const end = Math.abs(pos[i]) > length / 2 - 0.01, bottom = pos[i + 1] < 0;
      if (end) { pos[i + 2] *= 0.25; pos[i] *= bottom ? 0.9 : 1; }
      if (bottom) pos[i + 2] *= 0.7;
    }
    const nrm = new Float32Array(pos.length);
    VertexData.ComputeNormals(pos, m.getIndices()!, nrm);
    m.setVerticesData(VertexBuffer.PositionKind, pos);
    m.setVerticesData(VertexBuffer.NormalKind, nrm);
    m.position.set(O.x + x, WATER_Y + 0.35, O.z + z);
    keep(m, hullPaint);
    // Deck boards (just above the hull's top, so they don't flicker), a rail along each side and a red band.
    box("barge deck", x, WATER_Y + 1.03, z, length * 0.86, 0.04, width * 0.86, materials.floorboards);
    for (const s of [-1, 1]) {
      box("barge gunwale", x, WATER_Y + 1.08, z + s * (width / 2 - 0.08), length * 0.78, 0.12, 0.14, materials.wood);
      box("barge band", x, WATER_Y + 0.8, z + s * (width / 2 + 0.005), length * 0.7, 0.16, 0.02, strake);
    }
  };
  const BARGE_W = 3.0, bargeZ = EDGE_Z - 0.45 - BARGE_W / 2 - 0.05;
  // The first barge: a cargo under a tarpaulin, lashed down.
  hull(-6, bargeZ, 9.5, BARGE_W);
  const cargo = MeshBuilder.CreateSphere("cargo", { diameter: 1, segments: 10 }, scene);
  cargo.scaling.set(5.6, 1.4, 2.2); cargo.position.set(O.x - 6.3, WATER_Y + 1.0, O.z + bargeZ); keep(cargo, tarp);
  for (const dx of [-1.8, 0, 1.8]) box("lashing", -6.3 + dx, WATER_Y + 1.25, bargeZ, 0.05, 0.05, 2.3, rope);
  // The second barge: a small cabin at the stern with a door, a roof, a stovepipe and a lantern.
  hull(5.2, bargeZ, 9.0, BARGE_W);
  const cabin = { x: 7.6, z: bargeZ };
  box("cabin", cabin.x, WATER_Y + 1.75, cabin.z, 2.6, 1.5, 2.3, materials.wood);
  box("cabin roof", cabin.x, WATER_Y + 2.56, cabin.z, 2.85, 0.14, 2.55, materials.roof);
  box("cabin door", cabin.x - 0.4, WATER_Y + 1.62, cabin.z + 1.16, 0.62, 1.15, 0.05, materials.door);
  box("cabin window", cabin.x + 0.6, WATER_Y + 1.9, cabin.z + 1.16, 0.45, 0.35, 0.04, materials.window);
  cylinder("stovepipe", cabin.x + 0.8, WATER_Y + 2.95, cabin.z - 0.5, 0.14, 0.8, materials.dark, 8);
  box("hatch", 3.4, WATER_Y + 1.05, bargeZ, 1.6, 0.12, 1.4, materials.dark);
  // Mooring ropes, sagging a little, from each bollard to the nearer end of its barge.
  const deckY = WATER_Y + 1.05;
  for (const [bx, tx] of [[-9, -9.6], [-3, -2.4], [3, 2.0], [9, 8.4]]) {
    const top = new Vector3(bx, 0.45, EDGE_Z + 0.5), end = new Vector3(tx, deckY + 0.1, bargeZ + 0.9);
    const mid = top.add(end).scale(0.5).add(new Vector3(0, -0.35, 0));
    line("mooring rope", top, mid, 0.045, rope); line("mooring rope", mid, end, 0.045, rope);
  }

  // ---- The river: black water with slow ripples ----
  const rippleTexture = new DynamicTexture("ripples", 256, scene, true);
  {
    const c = rippleTexture.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#0a1013"; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 90; i++) {
      const y = Math.random() * 256, x = Math.random() * 256, w = 20 + Math.random() * 70;
      c.strokeStyle = `rgba(${90 + Math.random() * 40},${100 + Math.random() * 40},${110 + Math.random() * 30},${0.08 + Math.random() * 0.12})`;
      c.lineWidth = 1 + Math.random() * 1.5;
      c.beginPath(); c.moveTo(x, y);
      c.bezierCurveTo(x + w * 0.3, y - 2, x + w * 0.7, y + 2, x + w, y); c.stroke();
      c.beginPath(); c.moveTo(x - 256, y); c.bezierCurveTo(x - 256 + w * 0.3, y - 2, x - 256 + w * 0.7, y + 2, x - 256 + w, y); c.stroke(); // wrap
    }
    rippleTexture.update();
  }
  rippleTexture.wrapU = rippleTexture.wrapV = Texture.WRAP_ADDRESSMODE;
  rippleTexture.uScale = 14; rippleTexture.vScale = 9;
  const waterMaterial = new StandardMaterial("river water", scene);
  waterMaterial.diffuseTexture = rippleTexture;
  waterMaterial.diffuseColor = new Color3(0.55, 0.6, 0.62);
  waterMaterial.specularColor = new Color3(0.4, 0.33, 0.24);
  waterMaterial.specularPower = 28;
  const water = MeshBuilder.CreateGround("river", { width: 90, height: 50 }, scene);
  water.position.set(O.x, WATER_Y, O.z + EDGE_Z - 25); water.material = waterMaterial;
  water.isPickable = false; water.freezeWorldMatrix();

  // Broken streaks of light on the water under each lamp and lit window, shimmering as the ripples move.
  const streakTexture = new DynamicTexture("light on water", { width: 64, height: 256 }, scene, true);
  {
    const c = streakTexture.getContext() as unknown as CanvasRenderingContext2D;
    c.clearRect(0, 0, 64, 256);
    for (let y = 0; y < 256; y += 3) {
      const fade = Math.pow(1 - y / 256, 1.6), w = (10 + Math.random() * 40) * (0.4 + 0.6 * fade);
      c.fillStyle = `rgba(255,190,110,${(0.15 + Math.random() * 0.6) * fade})`;
      c.fillRect(32 - w / 2 + (Math.random() - 0.5) * 10, y, w, 1 + Math.random() * 2);
    }
    streakTexture.update();
  }
  streakTexture.hasAlpha = true;
  streakTexture.wrapU = Texture.WRAP_ADDRESSMODE; // the picture's sides are clear, so it can wobble sideways
  const streakMaterial = new StandardMaterial("light on water", scene);
  streakMaterial.emissiveTexture = streakTexture; streakMaterial.opacityTexture = streakTexture;
  streakMaterial.disableLighting = true; streakMaterial.alphaMode = Engine.ALPHA_ADD; streakMaterial.disableDepthWrite = true;
  streakMaterial.backFaceCulling = false;
  const streaks: Mesh[] = [];
  const streak = (x: number, length: number, width: number) => {
    const s = MeshBuilder.CreateGround("light on water", { width, height: length }, scene);
    // The top of the picture (the bright end) lands on the ground's +z edge, nearest the quay and the light.
    s.position.set(O.x + x, WATER_Y + 0.02, O.z + EDGE_Z - 0.5 - length / 2);
    s.material = streakMaterial; s.isPickable = false;
    streaks.push(s);
  };
  streak(-6, 7, 0.9); streak(6, 7, 0.9);   // the two quay lamps
  streak(-10.2, 5, 1.6); streak(-3.4, 5, 1.6); // the pub's windows, fainter and wider
  const streakMesh = Mesh.MergeMeshes(streaks, true)!;
  streakMesh.name = "light on water"; streakMesh.isPickable = false;

  // ---- Lamps: two gas lamps on the quay (real light), a lantern by the pub door and one on the barge cabin ----
  const lights: Light[] = [];
  const halos: Mesh[] = [];
  const haloMaterial = makeHaloMaterial(scene);
  const glow = (x: number, y: number, z: number, size: number) => {
    const halo = MeshBuilder.CreatePlane("lamp glow", { size }, scene);
    halo.position.set(O.x + x, y, O.z + z); halo.billboardMode = Mesh.BILLBOARDMODE_ALL;
    halo.material = haloMaterial; halo.isPickable = false; halos.push(halo);
  };
  for (const x of [-6, 6]) {
    const z = EDGE_Z + 1.4;
    obstacles.push({ x: O.x + x, z: O.z + z, r: 0.12 });
    cylinder("lamp post", x, 1.7, z, 0.12, 3.4, materials.dark, 8);
    box("lantern", x, 3.2, z, 0.4, 0.55, 0.4, materials.lamp);
    cylinder("lantern cap", x, 3.53, z, 0.48, 0.12, materials.dark, 8);
    glow(x, 3.2, z, 1.9);
    const light = new PointLight("wharf lamp", new Vector3(O.x + x, 2.9, O.z + z), scene);
    light.diffuse = new Color3(1, 0.7, 0.4); light.specular = new Color3(0.4, 0.3, 0.18);
    light.intensity = 1.3; light.range = 11;
    light.setEnabled(false); // only on while you're here
    lights.push(light);
  }
  box("door lantern bracket", pubDoorX + 0.95, 2.55, BACK_Z - 0.25, 0.06, 0.06, 0.5, materials.dark);
  box("door lantern", pubDoorX + 0.95, 2.35, BACK_Z - 0.45, 0.24, 0.32, 0.24, materials.lamp);
  glow(pubDoorX + 0.95, 2.35, BACK_Z - 0.45, 1.2);
  box("cabin lantern", cabin.x - 1.2, WATER_Y + 2.2, cabin.z + 1.2, 0.18, 0.24, 0.18, materials.lamp);
  glow(cabin.x - 1.2, WATER_Y + 2.2, cabin.z + 1.2, 0.9);

  // ---- Painted signs: the pub's name over its windows, and the wharfinger's name on the warehouse ----
  const signTexture = new DynamicTexture("wharf signs", { width: 1024, height: 256 }, scene, true);
  {
    const c = signTexture.getContext() as unknown as CanvasRenderingContext2D;
    const row = (i: number, text: string, paint: string, letters: string) => {
      c.fillStyle = paint; c.fillRect(0, i * 128, 1024, 128);
      c.strokeStyle = letters; c.lineWidth = 4; c.strokeRect(10, i * 128 + 10, 1004, 108);
      c.fillStyle = letters; c.textAlign = "center"; c.textBaseline = "middle";
      let size = 72;
      do { c.font = `bold ${size}px Georgia, "Times New Roman", serif`; size -= 4; } while (c.measureText(text).width > 940);
      c.fillText(text, 512, i * 128 + 68);
    };
    row(0, "THE LANTERN & OAR", "#3b1d12", "#e8c26a");
    row(1, "J. CUTTER & SONS · WHARFINGERS", "#1c2124", "#d9d0b8");
    signTexture.update();
  }
  const signMaterial = new StandardMaterial("wharf signs", scene);
  signMaterial.diffuseTexture = signTexture; signMaterial.emissiveColor = new Color3(0.25, 0.25, 0.25);
  signMaterial.specularColor = new Color3(0, 0, 0);
  const sign = (i: number, x: number, y: number, width: number, height: number) => {
    const panel = MeshBuilder.CreatePlane("wharf sign", { width, height }, scene);
    const uvs = panel.getVerticesData(VertexBuffer.UVKind)!;
    for (let k = 1; k < uvs.length; k += 2) uvs[k] = uvs[k] > 0.5 ? 1 - i / 2 : 1 - (i + 1) / 2;
    panel.setVerticesData(VertexBuffer.UVKind, uvs);
    // A plane faces -z (towards the river) already, so it needs no turning.
    panel.position.set(O.x + x, y, O.z + BACK_Z - 0.14);
    keep(panel, signMaterial);
  };
  sign(0, pubX, 3.05, pubW - 0.8, 0.44);
  sign(1, whX, 3.85, 6.5, 0.6);

  const merged = mergeByMaterial(staticMeshes, "wharf");
  const nodes: TransformNode[] = [...merged, water, streakMesh, ...halos];
  for (const node of nodes) node.setEnabled(false);

  const area: Area = {
    name: "wharf",
    location: "CUTTER'S WHARF · THE THAMES · 1888",
    walls: { minX: O.x - HALF_W + 0.3, maxX: O.x + HALF_W - 0.3, minZ: O.z + EDGE_Z + 0.35, maxZ: O.z + BACK_Z - 0.1 },
    obstacles,
    blocks,
    floorHeight: () => 0,
    // The camera may swing out over the water, but not through the buildings at the back.
    camera: { minX: O.x - HALF_W - 4, maxX: O.x + HALF_W + 4, minZ: O.z + EDGE_Z - 12, maxZ: O.z + BACK_Z - 0.2, maxY: Infinity },
    ambient: 0.48,
    sun: true,
    lights,
    nodes
  };

  // Every frame while you're here: the ripples drift and the light on the water shimmers.
  function update(time: number) {
    rippleTexture.uOffset = time * 0.004;
    rippleTexture.vOffset = time * 0.011;
    // The streaks wobble sideways and flicker, as if broken up by the moving water.
    streakTexture.uOffset = Math.sin(time * 1.3) * 0.03 + Math.sin(time * 3.7) * 0.015;
    streakTexture.vOffset = Math.sin(time * 0.9) * 0.012;
    streakMaterial.alpha = 0.78 + 0.22 * Math.sin(time * 5.1) * Math.sin(time * 2.3);
  }

  return {
    area,
    update,
    entrance: at(0, BACK_Z - 1.6),  // at the foot of the stairs, coming down from the street
    entranceFacing: Math.PI,          // facing the river
    stairs: at(0, BACK_Z - 1.0),      // the way back up
    pubDoor: at(pubDoorX, BACK_Z),    // The Lantern & Oar's door (used in task 3)
    mudlarkSpot: at(-9.6, 4.6),       // Pip, by the barrels at the west end
    haleWatchSpot: at(-1.9, 5.6),     // Hale on the honest path: in the shadow by the stairs, watching the quay
    haleHidingSpot: at(4.2, 7.1),     // Hale on the lie path: hiding between the crates and the warehouse wall
    watcherSpot: at(-5.5, -0.2),      // THE LEGACY's man starts near the west lamp…
    watcherBeat: {                    // …and walks along the quay (behind the crates), stopping to look at a barge at each end
      west: at(-5.5, -0.2), east: at(3.2, -0.2),
      westLook: at(-6, bargeZ), eastLook: at(7.6, bargeZ) // the first barge; the Mary Ellen's cabin
    },
    adaSpot: new Vector3(O.x + 6.0, WATER_Y + 1.05, O.z + bargeZ + 1.0), // on the Mary Ellen's deck, by the cabin
    adaKnock: at(7.0, EDGE_Z + 0.6),  // on the quay edge, in front of the cabin door
    cabinDoor: new Vector3(O.x + cabin.x - 0.4, WATER_Y + 1, O.z + cabin.z + 1.2) // Ada's hiding place (task 6)
  };
}
