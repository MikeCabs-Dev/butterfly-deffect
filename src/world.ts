// The Whitechapel street: buildings, pavements, cobbles, barricades, lamps and the brass plaque.
import { Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, DynamicTexture, VertexBuffer, Color3, PointLight, Engine, TransformNode, Light } from "@babylonjs/core";
import type { Materials } from "./scene";
import { worldUVs } from "./textures";
import type { Area, Obstacle, Rect } from "./areas";
import { ROAD_HALF, FRONT_X, STREET_END, PAVEMENT_HEIGHT, GROUND_LENGTH, STREET_LAMP_LIGHTS } from "./config";

// A soft round glow drawn around each gas lamp: a flat picture that always faces the camera and
// adds light to what's behind it. Much cheaper than real glow effects.
// colours = the glow's colour at the centre, a quarter of the way out, and at the edge ("r,g,b"): warm gas light
// by default (Paris 1.2 also has cold electric arc lamps).
export function makeHaloMaterial(scene: Scene, colours: [string, string, string] = ["255,214,150", "255,190,110", "255,170,90"]) {
  const size = 128;
  const texture = new DynamicTexture("lamp halo", size, scene, false);
  const ctx = texture.getContext() as unknown as CanvasRenderingContext2D;
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, `rgba(${colours[0]},1)`);
  gradient.addColorStop(0.25, `rgba(${colours[1]},0.45)`);
  gradient.addColorStop(1, `rgba(${colours[2]},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  texture.update();
  texture.hasAlpha = true;
  const material = new StandardMaterial("lamp halo", scene);
  material.emissiveTexture = texture;
  material.opacityTexture = texture;
  material.disableLighting = true;
  material.alphaMode = Engine.ALPHA_ADD;
  material.disableDepthWrite = true;
  material.backFaceCulling = false;
  return material;
}

export function buildStreet(scene: Scene, materials: Materials) {
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  // Everything in the street that never moves. At the end these are merged into one mesh per material,
  // so the graphics card draws the whole street in about 10 steps instead of ~180 (much faster on phones).
  const staticMeshes: Mesh[] = [];
  const addStatic = (mesh: Mesh, material: StandardMaterial) => { mesh.material = material; staticMeshes.push(mesh); return mesh; };

  const ground = MeshBuilder.CreateGround("street", { width: 30, height: GROUND_LENGTH }, scene);
  addStatic(ground, materials.road);

  function box(name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial) {
    const mesh = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    mesh.position.set(x, y, z);
    return addStatic(mesh, material);
  }

  // side: -1 = left side of the street, 1 = right side. The facade always faces the road.
  function makeBuilding(side: -1 | 1, zCenter: number, frontWidth: number, depth: number, height: number, material: StandardMaterial, label: string) {
    const centreX = side * (FRONT_X + depth / 2);
    box(label, centreX, height / 2, zCenter, depth, height, frontWidth, material);
    box(`${label} roof`, centreX, height + 0.18, zCenter, depth + 0.35, 0.35, frontWidth + 0.05, materials.roof);
    // Adds something to the facade. along = position along the street, out = how far it sticks out.
    const onFacade = (name: string, along: number, y: number, out: number, widthAlong: number, h: number, thickness: number, m: StandardMaterial) =>
      box(name, side * (FRONT_X - out), y, zCenter + along, thickness, h, widthAlong, m);
    const floors = Math.max(2, Math.floor(height / 2.15));
    for (let floor = 0; floor < floors; floor++) {
      for (const along of [-0.3 * frontWidth, 0.3 * frontWidth]) {
        const wy = 1.15 + floor * 2.05;
        if (wy < height - 0.35) {
          onFacade(`${label} window`, along, wy, 0.045, 0.72, 0.95, 0.09, materials.dark);
          onFacade(`${label} glass`, along, wy, 0.1, 0.52, 0.68, 0.035, materials.window);
          onFacade(`${label} sill`, along, wy - 0.52, 0.12, 0.9, 0.12, 0.2, materials.plaster);
        }
      }
    }
    onFacade(`${label} door frame`, 0, 1.05, 0.06, 1.15, 2.1, 0.12, materials.dark);
    onFacade(`${label} door`, 0, 1.05, 0.13, 0.88, 1.85, 0.08, materials.door);
    onFacade(`${label} sign`, 0, 2.75, 0.12, Math.min(frontWidth * 0.5, 3.2), 0.42, 0.12, materials.dark);
  }
  // Left side (x < 0)
  makeBuilding(-1, -13, 13, 6, 9.5, materials.brick, "The Red Lion public house");
  makeBuilding(-1, 0, 13, 6, 8.5, materials.brick2, "Lodging house");
  makeBuilding(-1, 13, 13, 6, 10, materials.plaster, "Chandler's shop");
  // Right side (x > 0)
  makeBuilding(1, -13, 13, 6, 11, materials.plaster, "Tailor and Draper");
  makeBuilding(1, 0, 13, 6, 9, materials.brick2, "Pawnbroker");
  makeBuilding(1, 13, 13, 6, 10, materials.brick, "Newspaper office");

  // Pavements and curb edges.
  const pavementCentre = (ROAD_HALF + FRONT_X) / 2;
  box("left pavement", -pavementCentre, PAVEMENT_HEIGHT / 2, 0, FRONT_X - ROAD_HALF, PAVEMENT_HEIGHT, GROUND_LENGTH, materials.pavement);
  box("right pavement", pavementCentre, PAVEMENT_HEIGHT / 2, 0, FRONT_X - ROAD_HALF, PAVEMENT_HEIGHT, GROUND_LENGTH, materials.pavement);
  box("left curb", -ROAD_HALF, 0.09, 0, 0.18, 0.18, GROUND_LENGTH, materials.plaster);
  box("right curb", ROAD_HALF, 0.09, 0, 0.18, 0.18, GROUND_LENGTH, materials.plaster);

  // Barricades (road works) close both ends of the street. The bottom one (towards the river) has a gate
  // between two of its posts, under a sign for the river stairs. The gate opens once you're looking for Ada.
  function makeBarricade(z: number, gap?: [number, number]) {
    const spans: [number, number][] = gap ? [[-FRONT_X, gap[0]], [gap[1], FRONT_X]] : [[-FRONT_X, FRONT_X]];
    for (const [a, b] of spans) {
      box("barricade top plank", (a + b) / 2, 0.95, z, b - a, 0.22, 0.1, materials.dark);
      box("barricade low plank", (a + b) / 2, 0.5, z, b - a, 0.22, 0.1, materials.plaster);
    }
    for (const x of [-7, -3.5, 0, 3.5, 7]) box("barricade post", x, 0.6, z, 0.14, 1.2, 0.14, materials.dark);
  }
  // The top one has a gate too (chapter three), into the passage through to Commercial Street.
  const GATE: [number, number] = [-3.5, 0];
  const PASSAGE: [number, number] = [0, 3.5];
  makeBarricade(-STREET_END, GATE);
  makeBarricade(STREET_END, PASSAGE);
  // A gate between two posts: two taller posts and a board carrying the sign (the sign itself is painted with
  // the shop signs), and two planks on a hinge at the left post. The planks aren't merged with the rest,
  // because they swing open. open: swung back away from the street.
  function makeGate(name: string, gap: [number, number], z: number) {
    for (const x of gap) box("gate post", x, 1.05, z, 0.16, 2.1, 0.16, materials.dark);
    box("gate board", (gap[0] + gap[1]) / 2, 1.85, z, gap[1] - gap[0] + 0.2, 0.46, 0.08, materials.dark);
    const toStreet = z < 0 ? 1 : -1; // the side facing the street
    const hinge = new TransformNode(name, scene);
    hinge.position.set(gap[0], 0, z);
    for (const [y, m] of [[0.95, materials.dark], [0.5, materials.plaster]] as const) {
      const plank = MeshBuilder.CreateBox("gate plank", { width: gap[1] - gap[0] - 0.16, height: 0.22, depth: 0.08 }, scene);
      plank.position.set((gap[1] - gap[0]) / 2, y, 0.02 * toStreet); plank.material = m; plank.parent = hinge;
    }
    const brace = MeshBuilder.CreateBox("gate brace", { width: 0.1, height: 0.6, depth: 0.06 }, scene);
    brace.position.set((gap[1] - gap[0]) / 2, 0.72, 0.07 * toStreet); brace.rotation.z = 1.1; brace.material = materials.dark; brace.parent = hinge;
    return { node: hinge, setOpen: (open: boolean) => { hinge.rotation.y = open ? 1.75 * toStreet : 0; } };
  }
  const river = makeGate("river gate", GATE, -STREET_END);
  const passage = makeGate("passage gate", PASSAGE, STREET_END);
  const gate = river.node;
  const setRiverGate = river.setOpen;
  const setPassageGate = passage.setOpen;

  // Street lamps (on the pavements, arm pointing over the road). Each glows, and casts a warm pool of light.
  const lampLights: Light[] = [];
  const halos: TransformNode[] = [];
  const haloMaterial = makeHaloMaterial(scene);
  function makeLamp(x: number, z: number) {
    obstacles.push({ x, z, r: 0.12 });
    const pole = MeshBuilder.CreateCylinder("lamp post", { height: 3.6, diameter: 0.12 }, scene);
    pole.position.set(x, 1.8, z); addStatic(pole, materials.dark);
    box("lamp arm", x + (x < 0 ? 0.3 : -0.3), 3.45, z, 0.7, 0.09, 0.09, materials.dark);
    const lantern = box("lantern", x + (x < 0 ? 0.55 : -0.55), 3.08, z, 0.42, 0.58, 0.42, materials.lamp);
    const cap = MeshBuilder.CreateCylinder("lantern cap", { height: 0.12, diameter: 0.5 }, scene);
    cap.position.set(lantern.position.x, 3.42, z); addStatic(cap, materials.dark);
    const halo = MeshBuilder.CreatePlane("lamp glow", { size: 1.9 }, scene);
    halo.position.set(lantern.position.x, 3.08, z);
    halo.billboardMode = Mesh.BILLBOARDMODE_ALL;
    halo.material = haloMaterial;
    halo.isPickable = false;
    halos.push(halo);
    if (STREET_LAMP_LIGHTS) {
      const light = new PointLight("gas lamp", new Vector3(lantern.position.x, 2.8, z), scene);
      light.diffuse = new Color3(1, 0.7, 0.4);
      light.specular = new Color3(0.25, 0.18, 0.1);
      light.intensity = 1.3;
      light.range = 10;
      lampLights.push(light);
    }
  }
  makeLamp(-5.6, -14); makeLamp(5.6, -2); makeLamp(-5.6, 10);

  // The costermonger's barrow of apples, on the left pavement.
  box("barrow", -6.0, 0.62, -5.4, 0.8, 0.3, 1.3, materials.wood);
  box("barrow apples", -6.0, 0.82, -5.4, 0.66, 0.12, 1.1, materials.apple);
  box("barrow handles", -6.0, 0.62, -4.5, 0.6, 0.06, 0.6, materials.dark);
  for (const dx of [-0.45, 0.45]) {
    const wheel = MeshBuilder.CreateCylinder("barrow wheel", { height: 0.06, diameter: 0.6, tessellation: 12 }, scene);
    wheel.rotation.z = Math.PI / 2; wheel.position.set(-6.0 + dx, 0.45, -5.6); addStatic(wheel, materials.dark);
  }
  blocks.push({ minX: -6.45, maxX: -5.55, minZ: -6.1, maxZ: -4.2 });

  // Painted signs over the doors, so you can tell the buildings apart.
  addSigns(scene, staticMeshes);

  // The clue: a brass plaque on the newspaper office front, next to the door.
  const plaquePosition = new Vector3(FRONT_X - 0.04, 1.4, 13 + 1.05);
  box("door plaque", plaquePosition.x, plaquePosition.y, plaquePosition.z, 0.08, 0.45, 0.7, materials.gold);
  box("plaque detail", plaquePosition.x - 0.05, plaquePosition.y, plaquePosition.z, 0.03, 0.06, 0.45, materials.dark);

  const merged = mergeByMaterial(staticMeshes, "street");

  const area: Area = {
    name: "street",
    location: "WHITECHAPEL · LONDON · 1888",
    walls: { minX: -FRONT_X, maxX: FRONT_X, minZ: -(STREET_END - 0.1), maxZ: STREET_END - 0.1 },
    obstacles,
    blocks,
    floorHeight: (x) => (Math.abs(x) > ROAD_HALF ? PAVEMENT_HEIGHT : 0), // step up onto the pavement
    camera: { minX: -(FRONT_X - 0.3), maxX: FRONT_X - 0.3, minZ: -(STREET_END - 0.3), maxZ: STREET_END - 0.3, maxY: Infinity },
    ambient: 0.52, // dusk: dim enough for the gas lamps to show
    sun: true,
    lights: lampLights,
    nodes: [...merged, ...halos, gate, passage.node]
  };
  // Doors you can go through (the middle of each building's front).
  const gazetteDoor = new Vector3(FRONT_X, 0, 13);     // newspaper office, right side
  const lodgingDoor = new Vector3(-FRONT_X, 0, 0);     // lodging house, left side
  const redLionDoor = new Vector3(-FRONT_X, 0, -13);   // the Red Lion, left side
  const riverGate = new Vector3((GATE[0] + GATE[1]) / 2, 0, -STREET_END); // the gate to the river stairs
  const passageGate = new Vector3((PASSAGE[0] + PASSAGE[1]) / 2, 0, STREET_END); // the passage to Commercial Street (chapter three)
  return { area, plaquePosition, gazetteDoor, lodgingDoor, redLionDoor, riverGate, setRiverGate, passageGate, setPassageGate };
}

// The painted shop signs. All six are drawn on one picture (one row each), so together they cost
// a single draw call. Each sign is a flat panel just in front of the dark sign board over the door.
const SIGNS: { side: -1 | 1; z: number; text: string; paint: string; letters: string }[] = [
  { side: -1, z: -13, text: "THE RED LION",            paint: "#5c1a14", letters: "#e3b65c" },
  { side: -1, z: 0,   text: "LODGINGS · MRS. D. PELL", paint: "#23382c", letters: "#efe3c4" },
  { side: -1, z: 13,  text: "J. MOSS · CHANDLER",      paint: "#2b2622", letters: "#d8c9a6" },
  { side: 1,  z: -13, text: "TAILOR & DRAPER",         paint: "#2a2d3a", letters: "#d8c9a6" },
  { side: 1,  z: 0,   text: "PAWNBROKER",              paint: "#3a2a12", letters: "#e3b65c" },
  { side: 1,  z: 13,  text: "THE EAST LONDON GAZETTE", paint: "#121417", letters: "#e3b65c" }
];
function addSigns(scene: Scene, staticMeshes: Mesh[]) {
  const ROW = 128;
  const texture = new DynamicTexture("shop signs", { width: 1024, height: ROW * 8 }, scene, true); // 8 rows: a power-of-two size
  const ctx = texture.getContext() as unknown as CanvasRenderingContext2D; // a normal browser canvas
  SIGNS.forEach((sign, i) => {
    const top = i * ROW;
    ctx.fillStyle = sign.paint; ctx.fillRect(0, top, 1024, ROW);
    ctx.strokeStyle = sign.letters; ctx.lineWidth = 4; ctx.strokeRect(10, top + 10, 1004, ROW - 20); // a painted border
    ctx.fillStyle = sign.letters;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    let size = 70;
    do { ctx.font = `bold ${size}px Georgia, "Times New Roman", serif`; size -= 4; } while (ctx.measureText(sign.text).width > 940);
    ctx.fillText(sign.text, 512, top + ROW / 2 + 4);
  });
  texture.update();
  const material = new StandardMaterial("shop signs", scene);
  material.diffuseTexture = texture;
  material.emissiveColor = new Color3(0.25, 0.25, 0.25); // readable in the evening light
  material.specularColor = new Color3(0, 0, 0);

  SIGNS.forEach((sign, i) => {
    const panel = MeshBuilder.CreatePlane("shop sign", { width: 3.1, height: 0.38 }, scene);
    // Show only this sign's row of the picture. (Row 0 is at the top of the picture, where v = 1.)
    const uvs = panel.getVerticesData(VertexBuffer.UVKind)!;
    const vTop = 1 - i / 8, vBottom = 1 - (i + 1) / 8;
    for (let k = 1; k < uvs.length; k += 2) uvs[k] = uvs[k] > 0.5 ? vTop : vBottom;
    panel.setVerticesData(VertexBuffer.UVKind, uvs);
    // A plane faces -z; turn it to face the road (+x on the left side, -x on the right).
    panel.rotation.y = sign.side === -1 ? -Math.PI / 2 : Math.PI / 2;
    panel.position.set(sign.side * (FRONT_X - 0.19), 2.75, sign.z);
    panel.material = material;
    staticMeshes.push(panel);
  });

  // One more row: the sign over the gate in the bottom barricade, facing up the street.
  const row = SIGNS.length, top = row * ROW;
  ctx.fillStyle = "#1d2a33"; ctx.fillRect(0, top, 1024, ROW);
  ctx.strokeStyle = "#e9e1c8"; ctx.lineWidth = 4; ctx.strokeRect(10, top + 10, 1004, ROW - 20);
  ctx.fillStyle = "#e9e1c8"; ctx.font = `bold 50px Georgia, "Times New Roman", serif`;
  ctx.fillText("RIVER STAIRS · CUTTER'S WHARF", 512, top + ROW / 2 + 4);
  texture.update();
  const river = MeshBuilder.CreatePlane("river sign", { width: 3.4, height: 0.38 }, scene);
  const uvs = river.getVerticesData(VertexBuffer.UVKind)!;
  for (let k = 1; k < uvs.length; k += 2) uvs[k] = uvs[k] > 0.5 ? 1 - row / 8 : 1 - (row + 1) / 8;
  river.setVerticesData(VertexBuffer.UVKind, uvs);
  river.rotation.y = Math.PI; // face up the street (+z)
  river.position.set(-1.75, 1.85, -STREET_END + 0.05);
  river.material = material;
  staticMeshes.push(river);

  // And the last row: the sign over the passage gate in the top barricade, facing down the street.
  const row2 = SIGNS.length + 1, top2 = row2 * ROW;
  ctx.fillStyle = "#2b2622"; ctx.fillRect(0, top2, 1024, ROW);
  ctx.strokeStyle = "#d8c9a6"; ctx.lineWidth = 4; ctx.strokeRect(10, top2 + 10, 1004, ROW - 20);
  ctx.fillStyle = "#d8c9a6"; ctx.font = `bold 50px Georgia, "Times New Roman", serif`;
  ctx.fillText("PASSAGE · TO COMMERCIAL STREET", 512, top2 + ROW / 2 + 4);
  texture.update();
  const passage = MeshBuilder.CreatePlane("passage sign", { width: 3.4, height: 0.38 }, scene);
  const uvs2 = passage.getVerticesData(VertexBuffer.UVKind)!;
  for (let k = 1; k < uvs2.length; k += 2) uvs2[k] = uvs2[k] > 0.5 ? 1 - row2 / 8 : 1 - (row2 + 1) / 8;
  passage.setVerticesData(VertexBuffer.UVKind, uvs2);
  passage.position.set(1.75, 1.85, STREET_END - 0.05); // a plane faces -z already: down the street
  passage.material = material;
  staticMeshes.push(passage);
}

// Joins meshes that share a material into a single mesh. They look exactly the same, but draw much faster.
// Returns the merged meshes.
export function mergeByMaterial(meshes: Mesh[], prefix: string): Mesh[] {
  const result: Mesh[] = [];
  const groups = new Map<StandardMaterial, Mesh[]>();
  for (const mesh of meshes) {
    const material = mesh.material as StandardMaterial;
    if (!groups.has(material)) groups.set(material, []);
    groups.get(material)!.push(mesh);
  }
  for (const [material, group] of groups) {
    const merged = Mesh.MergeMeshes(group, true, true);
    if (!merged) continue;
    merged.name = `${prefix}: ${material.name}`;
    if (material.metadata?.tile) worldUVs(merged, material.metadata.tile); // lay brick, cobbles… out by real size
    merged.isPickable = false;
    merged.freezeWorldMatrix(); // it never moves, so skip recalculating its position each frame
    result.push(merged);
  }
  return result;
}
