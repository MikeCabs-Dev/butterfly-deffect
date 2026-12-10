// The Alps, August 1905 (Prototype 1.14): the sixth mission, THE CRYSTAL. A made-up high village, Alpweg, on a sunny
// summer meadow, built far from everything else, out of sight.
//   - the little wooden funicular station at the north-west, with its platform and red car;
//   - the track climbing away north-east, on a few trestles, to the observatory on the Sonnhorn's shoulder;
//   - a cheese hut with a bench at the east; cows with bells; a fence; pine trees; snowy peaks all round;
//   - the climbers' path starting by a signpost at the north-east corner.
// Inside (buildObservatory): the dome, the telescope, Dr. Brandt's crystal benches and her blackboard.
import { Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, TransformNode, DynamicTexture, VertexBuffer, PointLight } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { mergeByMaterial } from "./world";
import { buildRoom } from "./rooms";

export type AlpsPhase = "day" | "night" | "dawn";
const A = { x: 3600, z: 3600 };
const HW = 16, HD = 12;                       // the meadow you can walk on
const OBS = { x: 50, y: 70, z: 150 };         // the observatory, high on the mountain's shoulder
const SLOPE = { h: 76, sink: 6, rTop: 10, rBase: 150 }; // the Sonnhorn's green flank, a wide cone, rising from the meadow's edge

export function buildAlps(scene: Scene, materials: Materials) {
  const at = (x: number, z: number) => new Vector3(A.x + x, 0, A.z + z);
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  const meshes: Mesh[] = [];
  let seed = 97;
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
  const cone = (name: string, x: number, y: number, z: number, h: number, dTop: number, dBottom: number, material: StandardMaterial, tess = 8) => {
    const m = MeshBuilder.CreateCylinder(name, { height: h, diameterTop: dTop, diameterBottom: dBottom, tessellation: tess }, scene);
    m.position.set(A.x + x, y, A.z + z); m.material = material; meshes.push(m); return m;
  };
  const solid = (x0: number, x1: number, z0: number, z1: number) => blocks.push({ minX: A.x + x0, maxX: A.x + x1, minZ: A.z + z0, maxZ: A.z + z1 });

  // ---- Materials ----
  const grass = plain("alpine meadow", new Color3(0.36, 0.52, 0.22));
  const grassFar = plain("far grass", new Color3(0.3, 0.44, 0.2));
  const path = plain("dirt path", new Color3(0.5, 0.42, 0.3));
  const wood = plain("larch wood", new Color3(0.42, 0.27, 0.15));
  const darkWood = plain("old larch", new Color3(0.26, 0.17, 0.1));
  const shingle = plain("shingle roof", new Color3(0.3, 0.26, 0.24));
  const red = plain("funicular red", new Color3(0.66, 0.12, 0.1));
  const iron = plain("iron", new Color3(0.12, 0.12, 0.13));
  const glass = plain("car windows", new Color3(0.4, 0.5, 0.55), new Color3(0.05, 0.07, 0.08));
  const rock = plain("mountain rock", new Color3(0.52, 0.52, 0.55));
  const slopeGreen = plain("mountain pasture", new Color3(0.34, 0.46, 0.24));
  const snow = plain("snow cap", new Color3(0.95, 0.96, 0.98), new Color3(0.18, 0.2, 0.24));
  const pine = plain("pine", new Color3(0.1, 0.26, 0.14));
  const trunk = plain("pine trunk", new Color3(0.28, 0.18, 0.12));
  const white = plain("observatory white", new Color3(0.9, 0.9, 0.88), new Color3(0.15, 0.15, 0.14));
  const cheese = plain("cheese", new Color3(0.86, 0.68, 0.3));
  const cowBrown = plain("cow brown", new Color3(0.42, 0.26, 0.15));
  const cowWhite = plain("cow white", new Color3(0.88, 0.86, 0.8));
  const brass = plain("cowbell", new Color3(0.7, 0.55, 0.22));
  const flowers = [plain("flowers yellow", new Color3(0.95, 0.82, 0.2)), plain("flowers blue", new Color3(0.35, 0.45, 0.9)), plain("flowers white", new Color3(0.95, 0.95, 0.95))];
  const signTex = new DynamicTexture("alpweg sign", { width: 512, height: 128 }, scene, true);
  { const c = signTex.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#f1ead8"; c.fillRect(0, 0, 512, 128); c.fillStyle = "#2a1c12"; c.textAlign = "center";
    c.font = "bold 56px Georgia, serif"; c.fillText("ALPWEG · 1480 m", 256, 84); signTex.update(); }
  const signMaterial = plain("alpweg sign", new Color3(1, 1, 1), new Color3(0.3, 0.3, 0.28)); signMaterial.diffuseTexture = signTex;
  const postTex = new DynamicTexture("path sign", { width: 256, height: 96 }, scene, true);
  { const c = postTex.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#e8c84a"; c.fillRect(0, 0, 256, 96); c.fillStyle = "#1a1a1a"; c.textAlign = "center";
    c.font = "bold 28px Georgia, serif"; c.fillText("SONNHORN", 128, 40); c.font = "24px Georgia, serif"; c.fillText("Observatorium 2 h", 128, 76); postTex.update(); }
  const postMaterial = plain("path sign", new Color3(1, 1, 1), new Color3(0.3, 0.3, 0.28)); postMaterial.diffuseTexture = postTex;

  // ---- The ground: the meadow, the fields beyond it, the paths ----
  box("meadow", 0, -0.1, 0, 2 * HW + 2, 0.2, 2 * HD + 2, grass);
  box("fields", 0, -0.25, 0, 600, 0.2, 600, grassFar);
  box("path to the hut", 2, 0.005, -2, 20, 0.02, 1.4, path, 0.35);
  box("path to the station", -6, 0.005, 3, 1.4, 0.02, 9, path, -0.4);
  box("climbers' path", 12.5, 0.005, 7, 1.2, 0.02, 9, path, 0.5);
  for (let i = 0; i < 220; i++) { // flowers: little dots of colour in the grass
    box("flower", -HW + rnd() * 2 * HW, 0.05, -HD + rnd() * 2 * HD, 0.06, 0.1, 0.06, flowers[i % 3], rnd() * 3);
  }

  // ---- The funicular station: a wooden shed, the platform, the red car on its track ----
  box("station", -12.5, 1.8, 7.5, 5, 3.6, 4, wood); solid(-15, -10, 5.5, 9.5);
  for (const s of [-1, 1]) { const r = box("station roof", -12.5, 4.1, 7.5 + s * 1.15, 5.8, 0.12, 2.7, shingle); r.rotation.x = s * 0.5; }
  box("station door", -12.5, 1.1, 5.48, 1.1, 2.2, 0.05, darkWood);
  for (const dx of [-1.7, 1.7]) box("station window", -12.5 + dx, 2.0, 5.48, 0.9, 0.9, 0.05, glass);
  const sign = MeshBuilder.CreatePlane("alpweg sign", { width: 3.2, height: 0.8 }, scene);
  sign.position.set(A.x - 12.5, 3.2, A.z + 5.42); sign.rotation.y = Math.PI; sign.material = signMaterial; meshes.push(sign);
  box("platform", -6.5, 0.25, 8.2, 6, 0.5, 2.6, darkWood); solid(-9.5, -3.5, 6.9, 9.5);
  box("platform bench", -8, 0.75, 9.1, 1.6, 0.08, 0.45, wood);
  // The track: from the platform, up the mountain to the observatory, on trestles.
  // It runs straight up the mountain's flank, just above the grass.
  // Flat along the ground to the foot of the flank, then up it, straight towards the observatory.
  const S = new Vector3(-4.5, 0.4, 8.6);
  const toS = new Vector3(S.x - OBS.x, 0, S.z - OBS.z).normalize();
  const surface = (r: number) => SLOPE.h * (SLOPE.rBase - r) / (SLOPE.rBase - SLOPE.rTop) - SLOPE.sink; // the flank's height r m out
  const footR = SLOPE.rBase - SLOPE.sink * (SLOPE.rBase - SLOPE.rTop) / SLOPE.h, topR = SLOPE.rTop + 0.5;
  const F = new Vector3(OBS.x + toS.x * footR, 0.4, OBS.z + toS.z * footR);
  const E = new Vector3(OBS.x + toS.x * topR, surface(topR) + 0.4, OBS.z + toS.z * topR);
  const rails = (from: Vector3, to: Vector3) => {
    const d = to.subtract(from), len = d.length(), flat = Math.hypot(d.x, d.z);
    const m = box("funicular track", (from.x + to.x) / 2, (from.y + to.y) / 2, (from.z + to.z) / 2, 1.3, 0.25, len, darkWood);
    m.rotation.y = Math.atan2(d.x, d.z); m.rotation.x = -Math.atan2(d.y, flat);
    return m;
  };
  rails(S, F);
  const track = rails(F, E);
  // The car, waiting at the bottom: a stepped red box on the slope.
  const car = box("funicular car", -4.2, 1.6, 9.6, 2.2, 2.2, 3.2, red); car.rotation.y = track.rotation.y; car.rotation.x = -0.25;
  const carWin = box("funicular windows", -4.2, 2.0, 9.6, 2.24, 0.7, 2.6, glass); carWin.rotation.y = track.rotation.y; carWin.rotation.x = -0.25;
  solid(-5.6, -2.8, 7.8, 11.4);
  // ---- The cheese hut at the east, with a bench of cheeses outside ----
  const HX = 11.5, HZ = -6.5;
  box("cheese hut", HX, 1.5, HZ, 5, 3, 4, darkWood); solid(HX - 2.6, HX + 2.6, HZ - 2.1, HZ + 2.1);
  for (const s of [-1, 1]) { const r = box("hut roof", HX + s * 1.3, 3.4, HZ, 2.9, 0.15, 4.6, shingle); r.rotation.z = -s * 0.45; }
  box("hut door", HX - 2.52, 1.0, HZ, 0.05, 2.0, 1.0, wood);
  box("hut window", HX, 1.6, HZ + 2.02, 0.8, 0.6, 0.05, glass); // (1.15) lit at night
  box("cheese bench", HX - 3.3, 0.5, HZ + 1.0, 0.6, 0.08, 2.0, wood); solid(HX - 3.7, HX - 2.9, HZ, HZ + 2.0);
  for (let i = 0; i < 4; i++) cone("cheese wheel", HX - 3.3, 0.62, HZ + 0.25 + i * 0.5, 0.16, 0.42, 0.42, cheese, 14);
  // A fence along the south edge, and a signpost for the climbers' path at the north-east.
  for (let x = -HW; x <= HW; x += 2.4) box("fence post", x, 0.55, -HD + 0.3, 0.12, 1.1, 0.12, wood);
  for (const y of [0.45, 0.85]) box("fence rail", 0, y, -HD + 0.3, 2 * HW, 0.08, 0.06, wood);
  box("signpost", 13.8, 1.2, 10.4, 0.12, 2.4, 0.12, wood); obstacles.push({ x: A.x + 13.8, z: A.z + 10.4, r: 0.25 });
  const post = MeshBuilder.CreatePlane("path sign", { width: 1.2, height: 0.45 }, scene);
  post.position.set(A.x + 13.8, 2.1, A.z + 10.33); post.rotation.y = Math.PI; post.material = postMaterial; meshes.push(post);

  // ---- Cows, with bells ----
  for (const [x, z, ry] of [[2.5, -8, 0.3], [6, -9.3, 2.0], [-10, -8.5, 1.2], [14, 2.5, -0.6]] as [number, number, number][]) {
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const part = (w: number, h: number, dd: number, px: number, py: number, pz: number, mat: StandardMaterial) =>
      box("cow", x + px * cs + pz * sn, py, z - px * sn + pz * cs, w, h, dd, mat, ry);
    part(0.75, 0.7, 1.6, 0, 1.05, 0, cowBrown);
    part(0.77, 0.4, 0.6, 0, 1.12, -0.3, cowWhite);
    part(0.42, 0.42, 0.55, 0, 1.3, 1.0, cowBrown);
    part(0.3, 0.2, 0.22, 0, 1.18, 1.3, cowWhite);
    part(0.16, 0.18, 0.12, 0, 0.82, 0.78, brass);
    for (const [lx, lz] of [[-0.25, -0.6], [0.25, -0.6], [-0.25, 0.6], [0.25, 0.6]]) part(0.14, 0.7, 0.14, lx, 0.35, lz, cowBrown);
    obstacles.push({ x: A.x + x, z: A.z + z, r: 1.0 });
  }

  // ---- Pine trees round the edges, and a few on the meadow ----
  const tree = (x: number, z: number, s: number) => {
    cone("pine trunk", x, 0.6 * s, z, 1.2 * s, 0.25 * s, 0.32 * s, trunk, 6);
    cone("pine", x, 2.4 * s, z, 3.2 * s, 0, 2.2 * s, pine, 7);
    cone("pine", x, 3.7 * s, z, 2.4 * s, 0, 1.6 * s, pine, 7);
  };
  for (let i = 0; i < 46; i++) {
    const a = rnd() * Math.PI * 2, r = 20 + rnd() * 45;
    tree(Math.cos(a) * r * 1.2, Math.sin(a) * r, 1 + rnd() * 0.8);
  }
  for (const [x, z] of [[-14, -4], [-9, -10], [5, 10], [15, -10.5]] as [number, number][]) { tree(x, z, 1.1); obstacles.push({ x: A.x + x, z: A.z + z, r: 0.5 }); }

  // ---- The mountains: the Sonnhorn behind the observatory, and snowy peaks all round ----
  cone("sonnhorn flank", OBS.x, SLOPE.h / 2 - SLOPE.sink, OBS.z, SLOPE.h, 2 * SLOPE.rTop, 2 * SLOPE.rBase, slopeGreen, 16);
  cone("sonnhorn summit", OBS.x + 20, OBS.y + 50, OBS.z + 70, 130, 0, 110, rock, 7);
  cone("sonnhorn snow", OBS.x + 20, OBS.y + 100, OBS.z + 70, 30, 0, 25, snow, 7);
  for (let i = 0; i < 11; i++) {
    const a = -1.0 + i * 0.55 + rnd() * 0.2, r = 230 + rnd() * 120, h = 90 + rnd() * 110;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    cone("peak", x, h / 2 - 5, z, h, 0, h * 1.3, rock, 6);
    cone("peak snow", x, h - 5 - h * 0.14, z, h * 0.28, 0, h * 1.3 * 0.28, snow, 6);
  }
  // ---- The observatory on its shoulder: a white drum and dome, small with distance ----
  cone("observatory drum", OBS.x, OBS.y + 1.5, OBS.z, 7, 9, 9, white, 16);
  const dome = MeshBuilder.CreateSphere("observatory dome", { diameter: 9, segments: 10, slice: 0.5 }, scene);
  dome.position.set(A.x + OBS.x, OBS.y + 5, A.z + OBS.z); dome.material = white; meshes.push(dome);
  box("dome slit", OBS.x, OBS.y + 8, OBS.z - 3.2, 0.9, 3, 0.3, iron, 0).rotation.x = -0.6;
  box("top station", E.x - 1, OBS.y + 1, E.z + 1, 4, 3, 3, wood);

  // ---- The sky: deep blue overhead, pale at the horizon ----
  const SKY_R = 900;
  const makeSky = (name: string, low: Color3, top: Color3) => {
    const sky = MeshBuilder.CreateSphere(name, { diameter: SKY_R * 2, segments: 16, sideOrientation: Mesh.BACKSIDE }, scene);
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const c = Color3.Lerp(low, top, Math.min(1, Math.max(0, pos[i + 1] / SKY_R) / 0.45));
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
    sky.material = skyMaterial; sky.position.set(A.x, -20, A.z); sky.isPickable = false; sky.freezeWorldMatrix();
    sky.setEnabled(false);
    return sky;
  };
  const skyMaterial = new StandardMaterial("alps sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  const daySky = makeSky("alps sky", new Color3(0.78, 0.86, 0.95), new Color3(0.22, 0.42, 0.78));
  // (1.15) The night of the shooting stars: a deep blue sky, stars, and a few meteors caught mid-streak.
  const nightSky = makeSky("alps night sky", new Color3(0.1, 0.12, 0.24), new Color3(0.01, 0.015, 0.05));
  const dawnSky = makeSky("alps dawn sky", new Color3(0.98, 0.7, 0.5), new Color3(0.32, 0.42, 0.7)); // (1.16) sunrise
  {
    const starMaterial = new StandardMaterial("stars", scene);
    starMaterial.emissiveColor = new Color3(1, 1, 0.95); starMaterial.diffuseColor = new Color3(0, 0, 0);
    starMaterial.disableLighting = true; starMaterial.fogEnabled = false;
    const stars: Mesh[] = [];
    for (let i = 0; i < 260; i++) {
      const a = rnd() * Math.PI * 2, up = 0.12 + Math.pow(rnd(), 0.7) * 1.3, r = SKY_R * 0.92, s = 2.6 + rnd() * 3.4;
      const st = MeshBuilder.CreateBox("star", { size: s }, scene);
      st.position.set(Math.cos(a) * Math.cos(up) * r, Math.sin(up) * r, Math.sin(a) * Math.cos(up) * r);
      stars.push(st);
    }
    for (const [a, up, rot] of [[0.6, 0.6, 0.5], [1.4, 0.75, -0.4], [2.6, 0.5, 0.7], [0.2, 0.9, -0.8]]) {
      const r = SKY_R * 0.9, m = MeshBuilder.CreateBox("meteor", { width: 1.2, height: 0.8, depth: 70 }, scene);
      m.position.set(Math.cos(a) * Math.cos(up) * r, Math.sin(up) * r, Math.sin(a) * Math.cos(up) * r);
      m.lookAt(Vector3.Zero()); m.rotation.z = rot; m.rotate(new Vector3(1, 0, 0), 1.2);
      stars.push(m);
    }
    const all = Mesh.MergeMeshes(stars, true)!;
    all.name = "stars"; all.material = starMaterial; all.parent = nightSky; all.isPickable = false;
  }
  // A lantern on the station platform, lit at night.
  const lantern = new PointLight("platform lantern", new Vector3(A.x - 7, 2.6, A.z + 7.2), scene);
  lantern.diffuse = new Color3(1, 0.72, 0.4); lantern.range = 14; lantern.intensity = 0; lantern.setEnabled(false);
  box("platform lantern", -7, 2.4, 7.2, 0.2, 0.3, 0.2, glass);
  box("lantern post", -7, 1.2, 7.2, 0.08, 2.2, 0.08, iron);

  const merged = mergeByMaterial(meshes, "alps");
  const nodes: TransformNode[] = [...merged];
  for (const node of nodes) node.setEnabled(false);

  const area: Area = {
    name: "alpweg meadow",
    location: "THE ALPS · ALPWEG · AUGUST 1905",
    walls: { minX: A.x - HW, maxX: A.x + HW, minZ: A.z - HD + 0.6, maxZ: A.z + HD },
    obstacles,
    blocks,
    floorHeight: () => 0,
    camera: { minX: A.x - HW - 1, maxX: A.x + HW + 1, minZ: A.z - HD, maxZ: A.z + HD + 1, maxY: Infinity },
    ambient: 0.55,
    sun: true,
    clear: true,
    viewDistance: 1000,
    lights: [lantern],
    nodes
  };
  // (1.15) Day, or the night of the shooting stars; (1.16) or the next dawn (changed only behind a fade).
  // here = you're in the meadow.
  function setPhase(phase: AlpsPhase, here: boolean) {
    const on = phase === "night", dawn = phase === "dawn";
    daySky.setEnabled(here && phase === "day");
    nightSky.setEnabled(here && on);
    dawnSky.setEnabled(here && dawn);
    area.night = on; area.clear = phase === "day"; area.warm = dawn; area.fog = on ? 0.0025 : dawn ? 0.003 : undefined;
    area.ambient = on ? 0.42 : dawn ? 0.5 : 0.55;
    area.location = "THE ALPS · ALPWEG · AUGUST 1905" + (on ? " · NIGHT" : dawn ? " · DAWN" : "");
    glass.emissiveColor = on ? new Color3(0.95, 0.72, 0.38) : new Color3(0.05, 0.07, 0.08);
    white.emissiveColor = on ? new Color3(0.35, 0.55, 0.85) : new Color3(0.15, 0.15, 0.14); // the dome glows blue at night
    lantern.intensity = on ? 0.9 : 0;
  }
  return {
    area,
    setPhase,
    hutDoor: at(HX - 3.2, HZ - 0.8), fromHut: at(HX - 3.4, HZ - 1.4), fromHutFacing: -Math.PI / 2 - 0.6, // (1.15) the cheese hut's door
    einsteinSpot: at(-10.6, 3.4),                        // (1.15) a young man watching the shooting stars
    arrival: at(-2, -3), arrivalFacing: 0.45,            // on the path, looking up at the mountain and the observatory
    stationMasterSpot: at(-7.6, 6.3),                    // Herr Imboden, on the platform's edge
    cheesemakerSpot: at(HX - 3.3, HZ + 2.6),              // Frau Zurbriggen, by her bench of cheeses
    guideSpot: at(12.6, 9.4),                            // Anni, by the signpost
    carSpot: at(-4.4, 6.6),                              // at the funicular car's door
    fromObservatory: at(-4.4, 5.2), fromObservatoryFacing: Math.PI
  };
}

// Inside the observatory: a round white dome on a square room, the telescope on its pier in the middle, Dr. Brandt's
// crystal benches down both sides, and a blackboard on the north wall. The door is in the south wall.
export function buildObservatory(scene: Scene, materials: Materials) {
  const plaster = new StandardMaterial("dome plaster", scene);
  plaster.diffuseColor = new Color3(0.82, 0.8, 0.74); // seen only from inside (a camera outside it sees through)
  const brass = new StandardMaterial("telescope brass", scene);
  brass.diffuseColor = new Color3(0.66, 0.5, 0.24); brass.specularColor = new Color3(0.7, 0.6, 0.4); brass.specularPower = 30;
  const crystal = new StandardMaterial("crystals", scene);
  crystal.diffuseColor = new Color3(0.6, 0.75, 0.85); crystal.emissiveColor = new Color3(0.4, 0.6, 0.75); crystal.alpha = 0.85;
  const jar = new StandardMaterial("glass jars", scene);
  jar.diffuseColor = new Color3(0.7, 0.8, 0.8); jar.alpha = 0.35;
  const boardTex = new DynamicTexture("blackboard", { width: 1024, height: 512 }, scene, true);
  { const c = boardTex.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#1c2420"; c.fillRect(0, 0, 1024, 512);
    c.strokeStyle = "#e8e6dc"; c.fillStyle = "#e8e6dc"; c.lineWidth = 4; c.font = "30px Georgia, serif";
    const lines = ["λ = 2d sin θ", "light in → light kept → light out?", "Aug. 3: crystal 14 still glowing, 9 days", "Aug. 11: no. 14 answered no. 9", "a door?"];
    lines.forEach((l, i) => c.fillText(l, 40, 70 + i * 58));
    // THE LEGACY's mark, as she draws it: a circle, crossed by a small line.
    c.lineWidth = 7; c.beginPath(); c.arc(790, 250, 120, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(735, 320); c.lineTo(845, 180); c.stroke();
    c.font = "italic 28px Georgia, serif"; c.fillText("?", 935, 120);
    boardTex.update(); }
  const boardMaterial = new StandardMaterial("blackboard", scene);
  boardMaterial.diffuseTexture = boardTex; boardMaterial.emissiveColor = new Color3(0.25, 0.25, 0.25); boardMaterial.specularColor = new Color3(0, 0, 0);
  const room = buildRoom(scene, materials, {
    name: "sonnhorn observatory",
    location: "THE ALPS · THE SONNHORN OBSERVATORY · AUGUST 1905",
    origin: { x: 460, z: 100 },
    width: 12, depth: 12, height: 9,
    floor: materials.floorboards, walls: materials.plaster, ceiling: materials.plaster,
    skirting: ["north", "south", "east", "west"],
    doors: [{ side: "south", along: 0, material: materials.door, arriveDistance: 2.2 }],
    lamps: [{ x: -3, z: 0, intensity: 1.1 }, { x: 3, z: 0, intensity: 1.1 }, { x: 0, z: 3.5, intensity: 0.9 }],
    ambient: 0.75,
    furnish: ({ box, block, add, at, materials: m, halfWidth: W, halfDepth: D }) => {
      // The dome, from inside.
      const dome = MeshBuilder.CreateSphere("dome", { diameter: 11.8, segments: 14, slice: 0.5, sideOrientation: Mesh.BACKSIDE }, scene);
      dome.position = at(0, 0).add(new Vector3(0, 3, 0)); dome.material = plaster; add(dome);
      // The slit in the dome, open to the sky.
      const slit = box("dome slit", 0, 7.2, 1.6, 0.9, 0.05, 4.2, m.window); slit.rotation.x = -0.55;
      // The telescope on its stone pier, pointing up through the slit.
      const pier = MeshBuilder.CreateCylinder("pier", { height: 1.6, diameter: 1.0, tessellation: 12 }, scene);
      pier.position = at(0, 0.5).add(new Vector3(0, 0.8, 0)); pier.material = m.pavement; add(pier);
      block(-0.6, 0.6, -0.1, 1.1);
      const tube = MeshBuilder.CreateCylinder("telescope", { height: 3.6, diameterTop: 0.42, diameterBottom: 0.56, tessellation: 14 }, scene);
      tube.position = at(0, 1.0).add(new Vector3(0, 2.6, 0)); tube.rotation.x = 0.75; tube.material = brass; add(tube);
      box("telescope mount", 0, 1.75, 0.5, 0.5, 0.4, 0.5, m.dark);
      // Crystal benches down both sides: rows of crystals growing in dishes, glass jars, a lamp.
      for (const s of [-1, 1]) {
        box("crystal bench", s * (W - 0.7), 0.85, -0.5, 1.0, 0.08, 6.5, m.wood);
        for (const dz of [-3.4, 2.4]) box("bench leg", s * (W - 0.7), 0.42, -0.5 + dz * 0.95, 0.9, 0.84, 0.08, m.dark);
        block(s > 0 ? W - 1.25 : -W, s > 0 ? W : -W + 1.25, -3.9, 2.9);
        for (let k = 0; k < 9; k++) {
          const z = -3.4 + k * 0.72;
          const c = box("crystal", s * (W - 0.7) + (k % 2 ? 0.15 : -0.15), 1.05, z, 0.12, 0.32, 0.12, crystal);
          c.rotation.z = (k % 3 - 1) * 0.3; c.rotation.y = k;
          if (k % 3 === 0) box("glass jar", s * (W - 0.7), 1.05, z + 0.35, 0.22, 0.34, 0.22, jar);
        }
      }
      // The blackboard on the north wall, and her desk below it with papers.
      const board = MeshBuilder.CreatePlane("blackboard", { width: 4.2, height: 2.1 }, scene);
      board.position = at(0, D - 0.09).add(new Vector3(0, 2.1, 0)); board.material = boardMaterial; add(board); // just in front of its frame
      box("board frame", 0, 2.1, D - 0.03, 4.4, 2.3, 0.04, m.wood);
      box("desk", -2.6, 0.75, D - 1.0, 1.8, 0.08, 0.9, m.wood, { solid: true });
      box("papers", -2.6, 0.8, D - 1.0, 0.6, 0.02, 0.45, m.paper);
      box("desk chair", -2.6, 0.45, D - 1.8, 0.45, 0.9, 0.45, m.dark, { solid: true });
    }
  });
  const [door] = room.doors;
  // (1.15) At night the lamps are low and the crystals glow brighter; (1.16) at dawn they blaze.
  const crystalGlow = crystal.emissiveColor.clone();
  function setPhase(phase: AlpsPhase) {
    room.area.location = "THE ALPS · THE SONNHORN OBSERVATORY · " + (phase === "night" ? "NIGHT" : phase === "dawn" ? "DAWN" : "AUGUST 1905");
    room.area.ambient = phase === "night" ? 0.5 : 0.75;
    crystal.emissiveColor = phase === "night" ? new Color3(0.55, 0.8, 1) : phase === "dawn" ? new Color3(0.75, 0.92, 1) : crystalGlow;
  }
  return {
    area: room.area,
    setPhase,
    vossSpot: room.at(-3.6, 1.9),          // (1.15) Herr Voss, at the west crystal bench
    entrance: door.arrive, entranceFacing: door.facing, exit: door.use,
    brandtSpot: room.at(4.3, 1.4),        // Dr. Brandt, at the east crystal bench
    crystalsSpot: room.at(-4.2, -1.0),    // looking at the crystals on the west bench
    boardSpot: room.at(0.6, 4.2)          // in front of the blackboard
  };
}

// (1.15) Inside Frau Zurbriggen's cheese hut: one low room of dark larch. A copper cauldron over the hearth, shelves of
// cheese wheels, a table, and in the corner the bed she lets out, with the stranger's things: his case, his coat on a
// hook. The door is in the west wall.
export function buildHut(scene: Scene, materials: Materials) {
  const copper = new StandardMaterial("copper cauldron", scene);
  copper.diffuseColor = new Color3(0.72, 0.4, 0.22); copper.specularColor = new Color3(0.6, 0.4, 0.3);
  const cheese = new StandardMaterial("hut cheese", scene);
  cheese.diffuseColor = new Color3(0.86, 0.68, 0.3);
  const leather = new StandardMaterial("case leather", scene);
  leather.diffuseColor = new Color3(0.22, 0.12, 0.08); leather.specularColor = new Color3(0.2, 0.15, 0.1);
  const greyCoat = new StandardMaterial("voss coat", scene);
  greyCoat.diffuseColor = new Color3(0.4, 0.4, 0.42);
  const fire = new StandardMaterial("hearth fire", scene);
  fire.diffuseColor = new Color3(0.9, 0.4, 0.1); fire.emissiveColor = new Color3(0.9, 0.42, 0.12);
  const room = buildRoom(scene, materials, {
    name: "cheese hut",
    location: "ALPWEG · FRAU ZURBRIGGEN'S HUT · NIGHT",
    origin: { x: 490, z: 100 },
    width: 7, depth: 5.5, height: 2.8,
    floor: materials.floorboards, walls: materials.wood, ceiling: materials.wood,
    doors: [{ side: "west", along: 0, material: materials.door, arriveDistance: 1.4 }],
    lamps: [{ x: -1, z: 0, intensity: 0.7 }, { x: 2.2, z: -1.2, intensity: 0.5 }],
    ambient: 0.42,
    furnish: ({ box, at, add, materials: m, halfWidth: W, halfDepth: D }) => {
      // The hearth and the big copper cauldron (north-west).
      box("hearth", -1.8, 0.25, D - 0.6, 1.6, 0.5, 1.0, m.pavement, { solid: true });
      box("hearth fire", -1.8, 0.55, D - 0.6, 0.7, 0.12, 0.5, fire);
      const pot = MeshBuilder.CreateCylinder("cauldron", { height: 0.7, diameterTop: 1.0, diameterBottom: 0.7, tessellation: 16 }, scene);
      pot.position = at(-1.8, D - 0.6).add(new Vector3(0, 0.95, 0)); pot.material = copper; add(pot);
      // Shelves of cheese wheels along the north wall (east part).
      box("cheese shelves", 1.6, 1.1, D - 0.3, 3.2, 2.2, 0.5, m.dark, { solid: true });
      for (let s = 0; s < 3; s++) for (let i = 0; i < 5; i++) {
        const w = MeshBuilder.CreateCylinder("cheese wheel", { height: 0.14, diameter: 0.5, tessellation: 14 }, scene);
        w.position = at(0.3 + i * 0.62, D - 0.3).add(new Vector3(0, 0.45 + s * 0.65, 0)); w.material = cheese; add(w);
      }
      // A table and bench in the middle, with a candle; the stranger's letter is on it.
      box("table", 0.2, 0.74, -0.3, 1.6, 0.07, 0.9, m.wood, { solid: true });
      box("bench", 0.2, 0.42, -1.1, 1.5, 0.07, 0.35, m.wood);
      box("candle", 0.6, 0.86, -0.2, 0.06, 0.18, 0.06, m.lamp);
      box("letter", -0.2, 0.785, -0.35, 0.3, 0.01, 0.22, m.paper);
      // The bed in the south-east corner, with the stranger's case beside it and his coat on a hook.
      box("bed", W - 1.0, 0.35, -D + 0.9, 1.8, 0.4, 1.0, m.quilt, { solid: true });
      box("case", W - 2.3, 0.25, -D + 0.6, 0.8, 0.5, 0.35, leather, { solid: true });
      box("case lock", W - 2.3, 0.4, -D + 0.42, 0.12, 0.08, 0.02, m.gold);
      box("coat", W - 0.06, 1.3, -0.6, 0.1, 1.2, 0.6, greyCoat);
      box("coat hook", W - 0.04, 1.95, -0.6, 0.06, 0.06, 0.12, m.dark);
    }
  });
  const [door] = room.doors;
  return {
    area: room.area,
    entrance: door.arrive, entranceFacing: door.facing, exit: door.use,
    caseSpot: room.at(3.5 - 2.3, -2.75 + 1.3),   // by the stranger's case
    letterSpot: room.at(-0.2, 0.55),             // at the table, by the letter
    coatSpot: room.at(3.5 - 0.8, -0.6)           // by the coat on its hook
  };
}