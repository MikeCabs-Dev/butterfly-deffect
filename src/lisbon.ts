// Lisbon, October 1908 (Prototype 1.5): the third mission, THE OTHER TRAVELLER. A steep street of the old town,
// running down to a little viewpoint over the roofs and the river. Built far from everything else, out of sight.
//   - the street climbs from the viewpoint (south, low) to where you arrive (north, high): cobbles of pale and dark
//     stone, a narrow pavement each side, and tram rails down the middle with a little yellow tram standing on them;
//   - tall narrow houses both sides, some faced with blue-and-white tiles, some washed ochre, pink or white, with
//     iron balconies, shutters and washing lines strung across the street;
//   - on the left a café with a striped awning; on the right the photographer's studio; at the bottom on the left,
//     the Pensão Estrela;
//   - at the bottom, a terrace with a railing, benches and a lamp, and below it the red roofs going down to the
//     river, wide and silver, with the far bank low on the horizon;
//   - late afternoon in October: warm gold light, a clear sky (scene.ts, warm).
// The street slopes, so heightAt() says how high the ground is anywhere (people, markers and the player follow it).
import {
  Scene, Vector3, Mesh, MeshBuilder, StandardMaterial, Color3, TransformNode, DynamicTexture, Texture, VertexBuffer, PointLight
} from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area, Obstacle, Rect } from "./areas";
import { mergeByMaterial, makeHaloMaterial } from "./world";
import { buildRoom } from "./rooms";

// (1.6) The time of day in Lisbon: the October afternoon, the night, or the early morning.
export type LisbonTime = "day" | "night" | "morning";

const O = { x: 900, z: 900 };
const FRONT = 4.2;      // the house fronts, both sides
const HALF_W = 3.7;     // you can walk from pavement to pavement
const NORTH = 20;       // the top of the street, where you arrive
const TERRACE = -17;    // where the street meets the flat terrace at the bottom
const SOUTH = -21.2;    // the terrace railing
const SLOPE = 0.08;     // how steep the street is (8 cm per metre)
const BASE = 0.4;       // the terrace's height
// The ground's height at a point along the street (local z).
const groundAt = (z: number) => z <= TERRACE ? BASE : BASE + SLOPE * (z - TERRACE);

export function buildLisbon(scene: Scene, materials: Materials) {
  const at = (x: number, z: number) => new Vector3(O.x + x, 0, O.z + z);
  const obstacles: Obstacle[] = [];
  const blocks: Rect[] = [];
  const meshes: Mesh[] = [];
  const keep = (m: Mesh, material: StandardMaterial) => { m.material = material; meshes.push(m); return m; };
  const box = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial, rx = 0, ry = 0) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(O.x + x, y, O.z + z); m.rotation.set(rx, ry, 0);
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
  const painted = (name: string, size: number, draw: (c: CanvasRenderingContext2D) => void, uScale: number, vScale: number) => {
    const t = new DynamicTexture(name, size, scene, true);
    draw(t.getContext() as unknown as CanvasRenderingContext2D);
    t.update();
    t.wrapU = t.wrapV = Texture.WRAP_ADDRESSMODE; t.uScale = uScale; t.vScale = vScale; t.anisotropicFilteringLevel = 8;
    const m = plain(name, new Color3(1, 1, 1));
    m.diffuseTexture = t;
    return m;
  };

  // ---- Materials ----
  // The road: small granite setts laid in overlapping fans (arcs), the way the old streets were paved. Each fan is
  // rings of stones round a centre; the rows of fans overlap like fish scales. Every stone is its own shade, with
  // a lighter top edge and a dark joint, so the street reads as stone even from a distance. Tiles seamlessly.
  let cs = 3;
  const crnd = () => ((cs = (cs * 16807) % 2147483647) / 2147483647);
  const SIZE = 512, FAN_W = 128, ROW_H = 64, R_MAX = 92, RING = 10.5;
  const setts = (uScale: number, vScale: number) => painted("setts", SIZE, (c) => {
    c.fillStyle = "#5b5650"; c.fillRect(0, 0, SIZE, SIZE);
    c.setTransform(0, 1, 1, 0, 0, 0); // drawn turned a quarter (a box's top face runs its texture along the street)
    for (let row = 1; row * ROW_H <= SIZE + R_MAX; row++) {
      const cy = row * ROW_H, shift = row % 2 ? FAN_W / 2 : 0;
      for (let cx = shift - FAN_W; cx <= SIZE + FAN_W; cx += FAN_W) {
        c.fillStyle = "#57524c"; // the joints, under this fan's stones
        c.beginPath(); c.arc(cx, cy, R_MAX + 1, Math.PI, 2 * Math.PI); c.closePath(); c.fill();
        for (let r = 4; r + RING <= R_MAX + 0.5; r += RING) {
          const mid = r + RING / 2, n = Math.max(2, Math.round((Math.PI * mid) / 12));
          for (let k = 0; k < n; k++) {
            const a0 = Math.PI + (Math.PI * k) / n + 0.06 / (mid / 20), a1 = Math.PI + (Math.PI * (k + 1)) / n - 0.06 / (mid / 20);
            const v = 128 + crnd() * 52, warm = crnd() * 10;
            c.fillStyle = `rgb(${v + warm | 0},${v + warm * 0.4 - 3 | 0},${v - 10 | 0})`;
            c.beginPath(); c.arc(cx, cy, r + RING - 1.3, a0, a1); c.arc(cx, cy, r + 0.9, a1, a0, true); c.closePath(); c.fill();
            // A worn, lighter crown along the stone's outer edge.
            c.strokeStyle = `rgba(255,248,232,${0.16 + crnd() * 0.14})`; c.lineWidth = 2;
            c.beginPath(); c.arc(cx, cy, r + RING - 2.6, a0 + 0.02, a1 - 0.02); c.stroke();
          }
        }
      }
    }
  }, uScale, vScale);
  // The pavements: the small white limestone cubes of Lisbon's calçada (one 256 px tile = 1.2 m: cubes of about 5 cm).
  const calcada = painted("calçada", 256, (c) => {
    c.fillStyle = "#a8a092"; c.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 11) for (let x = 0; x < 256; x += 11) {
      const v = 214 + crnd() * 26;
      c.fillStyle = `rgb(${v | 0},${v - 5 | 0},${v - 14 | 0})`;
      const jx = crnd() * 1.6, jy = crnd() * 1.6;
      c.beginPath(); c.roundRect(x + 0.8 + jx, y + 0.8 + jy, 9.2 - jx, 9.2 - jy, 2.4); c.fill();
    }
  }, 40, 0.75); // (a box's top face: u runs along the street, v across it)
  // (one 512 px tile of setts = about 6 m of street)
  const cobbles = setts(8, 1.4), terraceCobbles = setts(1, 2);
  const pavement = calcada;
  // Blue-and-white tiles, and green-and-white ones.
  const tiles = (name: string, ink: string, ground: string) => painted(name, 128, (c) => {
    c.fillStyle = ground; c.fillRect(0, 0, 128, 128);
    c.strokeStyle = ink; c.fillStyle = ink; c.lineWidth = 3;
    for (const [x, y] of [[0, 0], [64, 0], [0, 64], [64, 64]]) {
      c.strokeRect(x + 2, y + 2, 60, 60);
      c.beginPath(); c.arc(x + 32, y + 32, 14, 0, Math.PI * 2); c.stroke();
      c.fillRect(x + 29, y + 29, 6, 6);
      for (const [dx, dy] of [[6, 6], [58, 6], [6, 58], [58, 58]]) { c.beginPath(); c.arc(x + dx, y + dy, 5, 0, Math.PI * 2); c.fill(); }
    }
  }, 5, 9);
  const blueTiles = tiles("blue tiles", "#2a4f96", "#eef0ec");
  const greenTiles = tiles("green tiles", "#2f6b4c", "#eceee6");
  const ochre = plain("ochre wash", new Color3(0.86, 0.66, 0.36));
  const pink = plain("pink wash", new Color3(0.88, 0.62, 0.58));
  const white = plain("white wash", new Color3(0.92, 0.9, 0.84));
  const yellow = plain("yellow wash", new Color3(0.93, 0.8, 0.42));
  const fronts = [blueTiles, ochre, pink, greenTiles, white, yellow, blueTiles, pink];
  const stoneTrim = plain("stone trim", new Color3(0.86, 0.83, 0.76));
  const windowDark = plain("window", new Color3(0.12, 0.13, 0.15), new Color3(0.05, 0.05, 0.06));
  const windowLit = plain("window lit at night", new Color3(0.12, 0.13, 0.15), new Color3(0.05, 0.05, 0.06)); // (1.6) one in three
  const shutterGreen = plain("green shutter", new Color3(0.16, 0.36, 0.28));
  const ironBlack = plain("balcony iron", new Color3(0.08, 0.08, 0.09));
  const doorWood = plain("door wood", new Color3(0.32, 0.2, 0.13));
  const roofTile = plain("roof tiles", new Color3(0.72, 0.34, 0.22));
  const roofTileDark = plain("roof tiles far", new Color3(0.6, 0.3, 0.22));
  const tramYellow = plain("tram yellow", new Color3(0.95, 0.74, 0.16));
  const tramCream = plain("tram cream", new Color3(0.92, 0.88, 0.76));
  const tramGlass = plain("tram glass", new Color3(0.3, 0.36, 0.4), new Color3(0.12, 0.1, 0.08));
  const rail = plain("rail", new Color3(0.42, 0.42, 0.44));
  rail.specularColor = new Color3(0.6, 0.6, 0.6);
  const awningRed = plain("awning red", new Color3(0.72, 0.16, 0.14));
  const awningWhite = plain("awning white", new Color3(0.94, 0.92, 0.86));
  const tableTop = plain("café table", new Color3(0.86, 0.85, 0.8));
  const shopWindow = plain("studio window", new Color3(0.5, 0.45, 0.36), new Color3(0.42, 0.34, 0.22));
  const linen = [plain("washing white", new Color3(0.95, 0.94, 0.9)), plain("washing blue", new Color3(0.4, 0.55, 0.8)),
    plain("washing red", new Color3(0.78, 0.3, 0.26)), plain("washing yellow", new Color3(0.92, 0.82, 0.5))];
  const river = plain("the tagus", new Color3(0.55, 0.64, 0.74));
  river.specularColor = new Color3(0.9, 0.8, 0.6); river.specularPower = 24;
  const farBank = plain("far bank", new Color3(0.46, 0.44, 0.48));
  const lampGlass = materials.lamp;

  // ---- The ground: the sloping street, its pavements, and the flat terrace at the bottom ----
  const tilt = -Math.atan(SLOPE);
  const len = (NORTH + 12 - TERRACE) / Math.cos(-tilt);
  const midZ = (NORTH + 12 + TERRACE) / 2;
  box("street", 0, groundAt(midZ) - 0.15, midZ, 2 * FRONT, 0.3, len, cobbles, tilt);
  for (const s of [-1, 1]) box("pavement", s * (FRONT - 0.45), groundAt(midZ) - 0.06, midZ, 0.9, 0.3, len, pavement, tilt);
  box("terrace", 0, BASE - 0.15, (TERRACE + SOUTH - 1.2) / 2, 12, 0.3, TERRACE - SOUTH + 1.2, terraceCobbles);
  // The tram rails down the middle.
  for (const x of [-0.72, 0.72]) box("rail", x, groundAt(midZ) + 0.01, midZ, 0.07, 0.04, len, rail, tilt);

  // ---- The houses: tall and narrow, both sides, stepping down the hill ----
  const house = (s: -1 | 1, z0: number, z1: number, storeys: number, front: StandardMaterial, k: number) => {
    const base = groundAt(z0) - 0.4, h = storeys * 3.1 + 1.2, d = 7;
    const x = s * (FRONT + d / 2), zc = (z0 + z1) / 2, w = z1 - z0 - 0.06;
    box("house", x, base + h / 2, zc, d, h, w, front);
    box("cornice", s * (FRONT + 0.1), base + h, zc, 0.35, 0.3, w + 0.1, stoneTrim);
    // A tiled roof, sloping back from the street.
    box("roof", s * (FRONT + d / 2 - 0.3), base + h + 0.9, zc, d + 0.8, 0.25, w + 0.3, roofTile, 0, 0).rotation.z = s * 0.28;
    // Windows: two a storey, with stone frames, green shutters and, above the ground floor, iron balconies.
    const fx = s * (FRONT - 0.02);
    for (let f = 0; f < storeys; f++) {
      const y = base + 1.6 + f * 3.1 + (f > 0 ? 0.4 : 0);
      for (const dz of [-w / 4, w / 4]) {
        const z = zc + dz;
        if (f === 0 && dz < 0) { // the street door
          box("door", fx, groundAt(z) + 1.15, z, 0.06, 2.3, 1.1, doorWood);
          box("door frame", fx, groundAt(z) + 2.4, z, 0.1, 0.2, 1.4, stoneTrim);
          continue;
        }
        box("window", fx, y, z, 0.05, 1.7, 0.9, (k + f * 2 + (dz > 0 ? 1 : 0)) % 3 === 0 ? windowLit : windowDark);
        box("window frame", fx, y + 0.95, z, 0.1, 0.16, 1.15, stoneTrim);
        box("window sill", fx, y - 0.9, z, 0.18, 0.1, 1.15, stoneTrim);
        if ((k + f) % 3 !== 0) for (const side of [-1, 1]) box("shutter", fx - s * 0.02, y, z + side * 0.72, 0.05, 1.7, 0.45, shutterGreen, 0, side * s * 0.5);
        if (f > 0) {
          box("balcony", fx - s * 0.35, y - 0.9, z, 0.7, 0.08, 1.3, ironBlack);
          box("balcony rail", fx - s * 0.68, y - 0.42, z, 0.04, 0.05, 1.3, ironBlack);
          for (let b = -0.6; b <= 0.61; b += 0.2) box("baluster", fx - s * 0.68, y - 0.65, z + b, 0.03, 0.5, 0.03, ironBlack);
        }
      }
    }
    solid(x, zc, d, w + 0.06);
  };
  // Left side (s = -1) and right side (s = 1), from the bottom of the street up.
  const rows: [number, number, number][] = [[-17, -9, 4], [-9, -2.5, 4], [-2.5, 3.5, 3], [3.5, 9.5, 4], [9.5, 15.5, 3], [15.5, 22, 4], [22, 30, 3]];
  rows.forEach(([z0, z1, n], i) => {
    house(-1, z0, z1, n, fronts[i % fronts.length], i);
    house(1, z0 + (i % 2 ? 0.8 : -0.6), z1 + (i % 2 ? 0.8 : -0.6), n + (i % 2), fronts[(i + 3) % fronts.length], i + 7);
  });
  // The end of the street above you, where you arrive: a last house across the top.
  box("top house", 0, groundAt(NORTH) + 6, NORTH + 9, 2 * FRONT + 2, 14, 4, white);
  for (const x of [-2, 0, 2]) box("window", x, groundAt(NORTH) + 4.5, NORTH + 6.98, 0.9, 1.7, 0.05, x === 0 ? windowLit : windowDark);

  // ---- The café (left, uphill of the middle): a striped awning, two tables and chairs ----
  const cafeZ = 6.5;
  for (let i = 0; i < 6; i++) {
    box("awning", -(FRONT - 0.85), groundAt(cafeZ) + 2.75, cafeZ - 2.5 + i * 0.8 + 0.4, 1.7, 0.05, 0.8, i % 2 ? awningWhite : awningRed, 0, 0)
      .rotation.z = 0.32;
  }
  for (const dz of [-1.3, 1.1]) {
    const z = cafeZ + dz, y = groundAt(z);
    box("café table", -(FRONT - 1.0), y + 0.74, z, 0.6, 0.04, 0.6, tableTop);
    box("table leg", -(FRONT - 1.0), y + 0.37, z, 0.06, 0.74, 0.06, ironBlack);
    box("café chair", -(FRONT - 1.0), y + 0.45, z + 0.55, 0.4, 0.05, 0.4, ironBlack);
    obstacles.push({ x: O.x - (FRONT - 1.0), z: O.z + z, r: 0.5 });
  }
  // ---- The photographer's studio (right): a big glass shop window full of portraits ----
  const studioZ = 12;
  box("studio window", FRONT - 0.03, groundAt(studioZ) + 1.5, studioZ + 0.6, 0.06, 1.9, 2.2, shopWindow);
  for (const [dz, dy] of [[-0.2, 0.3], [0.5, -0.1], [1.2, 0.35], [0.4, 0.6]]) {
    box("portrait", FRONT - 0.07, groundAt(studioZ) + 1.5 + dy, studioZ + 0.6 + dz - 0.3, 0.02, 0.36, 0.28, materials.paper);
  }
  // ---- The terrace at the bottom: a railing, two benches, a lamp post ----
  box("terrace rail", 0, BASE + 1.0, SOUTH - 0.4, 12, 0.07, 0.08, ironBlack);
  box("terrace rail", 0, BASE + 0.55, SOUTH - 0.4, 12, 0.05, 0.06, ironBlack);
  for (let x = -5.8; x <= 5.81; x += 1.0) box("rail post", x, BASE + 0.5, SOUTH - 0.4, 0.05, 1.0, 0.05, ironBlack);
  box("terrace wall", 0, BASE - 1.2, SOUTH - 0.5, 12.2, 2.6, 0.4, stoneTrim);
  for (const x of [-3.0, 2.6]) {
    box("bench", x, BASE + 0.42, SOUTH + 1.6, 1.6, 0.06, 0.45, doorWood);
    box("bench legs", x, BASE + 0.2, SOUTH + 1.6, 1.4, 0.4, 0.35, ironBlack);
    solid(x, SOUTH + 1.6, 1.7, 0.5);
  }
  box("lamp post", -5.2, BASE + 1.7, SOUTH + 0.3, 0.12, 3.4, 0.12, ironBlack);
  box("lamp", -5.2, BASE + 3.55, SOUTH + 0.3, 0.34, 0.42, 0.34, lampGlass);
  obstacles.push({ x: O.x - 5.2, z: O.z + SOUTH + 0.3, r: 0.25 });

  // ---- The little yellow tram, standing on its rails ----
  const tramZ = -6.5, tramY = groundAt(tramZ);
  const tramParts = new TransformNode("tram", scene);
  tramParts.position.set(O.x, tramY, O.z + tramZ); tramParts.rotation.x = tilt;
  const tramBox = (name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(x, y, z); m.parent = tramParts; m.material = material;
    return m;
  };
  const tramMeshes = [
    tramBox("tram body", 0, 1.05, 0, 2.1, 1.1, 6.6, tramYellow),
    tramBox("tram band", 0, 0.42, 0, 2.12, 0.22, 6.62, tramCream),
    tramBox("tram windows", 0, 2.05, 0, 2.14, 0.9, 5.4, tramGlass),
    tramBox("tram upper", 0, 2.05, 0, 2.0, 0.95, 6.4, tramYellow),
    tramBox("tram roof", 0, 2.65, 0, 2.2, 0.16, 6.8, tramCream),
    tramBox("tram wheels", 0, 0.28, 0, 1.6, 0.5, 4.6, ironBlack),
    tramBox("tram pole", 0, 3.8, 1.2, 0.06, 0.06, 4.2, ironBlack)
  ];
  tramMeshes[tramMeshes.length - 1].rotation.x = 0.55;
  // (1.6) The open platform at the back (uphill end), with its brass rail: where you ride.
  tramBox("tram platform", 0, 0.36, 3.75, 1.9, 0.08, 0.9, doorWood);
  tramBox("platform rail", 0, 1.1, 4.17, 1.9, 0.05, 0.05, ironBlack);
  for (const x of [-0.93, 0.93]) tramBox("platform post", x, 0.73, 4.17, 0.05, 0.75, 0.05, ironBlack);
  // The tram can move along its rails (the morning ride): its block moves with it.
  const tramBlock: Rect = { minX: O.x - 1.2, maxX: O.x + 1.2, minZ: 0, maxZ: 0 };
  blocks.push(tramBlock);
  const setTramZ = (z: number) => {
    tramParts.position.set(O.x, groundAt(z), O.z + z);
    tramBlock.minZ = O.z + z - 3.5; tramBlock.maxZ = O.z + z + 4.2;
  };
  setTramZ(tramZ);
  // A point on the tram (x across, y up, z along it from its middle), in the world, wherever the tram is.
  const tramPoint = (x: number, y: number, z: number) =>
    Vector3.TransformCoordinates(new Vector3(x, y, z), tramParts.computeWorldMatrix(true));

  // ---- (1.6) The tram stop (a post with its plate, on the right), the pensão's yard gate (left, below the café),
  // and Dona Amélia's postcard rack by the café wall ----
  const stopZ = 8.6;
  box("tram stop post", FRONT - 0.65, groundAt(stopZ) + 1.3, stopZ, 0.08, 2.6, 0.08, ironBlack);
  const gateZ = -9.65;
  box("yard gate", -(FRONT - 0.03), groundAt(gateZ) + 1.15, gateZ, 0.08, 2.3, 1.1, shutterGreen);
  box("yard gate arch", -(FRONT - 0.05), groundAt(gateZ) + 2.4, gateZ, 0.12, 0.22, 1.4, stoneTrim);
  const rackZ = 3.4;
  box("postcard rack", -(FRONT - 0.25), groundAt(rackZ) + 0.75, rackZ, 0.4, 1.5, 0.5, doorWood);
  for (let i = 0; i < 6; i++) box("postcard", -(FRONT - 0.47), groundAt(rackZ) + 0.55 + (i % 3) * 0.32, rackZ - 0.11 + (i > 2 ? 0.22 : 0), 0.02, 0.2, 0.15, materials.paper);
  obstacles.push({ x: O.x - (FRONT - 0.25), z: O.z + rackZ, r: 0.35 });

  // ---- (1.6) Lanterns on the house walls: dark by day, lit at night (with a glow and a little light each) ----
  const lights: PointLight[] = [];
  const nightOnly: Mesh[] = [];
  const halo = makeHaloMaterial(scene);
  for (const [s, z] of [[-1, 17], [1, 9.5], [-1, 1], [1, -6], [-1, -11.5]] as [number, number][]) {
    const x = s * (FRONT - 0.35), y = groundAt(z) + 3.4;
    box("lantern bracket", s * (FRONT - 0.17), y + 0.25, z, 0.35, 0.04, 0.04, ironBlack);
    box("lantern", x, y, z, 0.26, 0.38, 0.26, lampGlass);
    const glow = MeshBuilder.CreatePlane("lantern glow", { size: 1.6 }, scene);
    glow.position.set(O.x + x, y, O.z + z); glow.billboardMode = Mesh.BILLBOARDMODE_ALL;
    glow.material = halo; glow.isPickable = false; nightOnly.push(glow);
    if (z === 17 || z === -6 || z === -11.5 || z === 1) {
      const l = new PointLight("lisbon lantern", new Vector3(O.x + x * 0.8, y - 0.2, O.z + z), scene);
      l.diffuse = new Color3(1, 0.72, 0.42); l.specular = new Color3(0.25, 0.18, 0.1);
      l.intensity = 0; l.range = 9;
      lights.push(l);
    }
  }
  const terraceGlow = MeshBuilder.CreatePlane("lantern glow", { size: 1.8 }, scene);
  terraceGlow.position.set(O.x - 5.2, BASE + 3.55, O.z + SOUTH + 0.3); terraceGlow.billboardMode = Mesh.BILLBOARDMODE_ALL;
  terraceGlow.material = halo; terraceGlow.isPickable = false; nightOnly.push(terraceGlow);
  // The overhead wire the tram runs on.
  box("tram wire", 0, groundAt(midZ) + 5.6, midZ, 0.03, 0.03, len, ironBlack, tilt);
  // ---- Washing lines across the street, between balconies ----
  let wash = 0;
  for (const z of [-4, 1.5, 15]) {
    const y = groundAt(z) + 6.1;
    box("washing line", 0, y, z, 2 * FRONT, 0.02, 0.02, ironBlack);
    for (let x = -3.2; x <= 3.2; x += 0.85) {
      if ((wash++ * 7) % 5 === 0) continue;
      box("washing", x, y - 0.35, z, 0.55, 0.65, 0.02, linen[wash % linen.length]);
    }
  }

  // ---- Below the terrace: the roofs going down to the river, and the far bank ----
  let seed = 5;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 140; i++) {
    const x = (rnd() - 0.5) * 160, z = SOUTH - 6 - rnd() * 120;
    const top = -0.6 - (SOUTH - z) * 0.12 - rnd() * 1.5; // the hill falls away towards the river, below the railing
    const w = 5 + rnd() * 7, d = 5 + rnd() * 7, h = 7;
    const wall = [ochre, pink, white, yellow][i % 4];
    box("house below", x, top - h / 2, z, w, h, d, wall);
    box("roof below", x, top + 0.4, z, w + 0.5, 0.8, d + 0.5, i % 3 ? roofTile : roofTileDark);
  }
  box("river", 0, -18, SOUTH - 430, 1600, 0.5, 600, river);
  box("far bank", 0, -14, SOUTH - 740, 1600, 6, 40, farBank);
  for (let i = 0; i < 9; i++) box("far hill", -600 + i * 150, -16 + rnd() * 4, SOUTH - 770, 160, 14 + rnd() * 12, 30, farBank);
  // (1.6) At night: a scatter of lit windows in the roofs below, a few lights on the far bank, and stars.
  const nightLight = plain("lights below", new Color3(0, 0, 0), new Color3(1, 0.76, 0.42));
  nightLight.disableLighting = true; nightLight.fogEnabled = false;
  const nightBits: Mesh[] = [], nightStars: Mesh[] = [];
  const nightBox = (x: number, y: number, z: number, s: number) => {
    const m = MeshBuilder.CreateBox("light below", { size: s }, scene);
    m.position.set(O.x + x, y, O.z + z); m.material = nightLight; nightBits.push(m);
  };
  for (let i = 0; i < 90; i++) {
    const z = SOUTH - 8 - rnd() * 118, top = -0.6 - (SOUTH - z) * 0.12;
    nightBox((rnd() - 0.5) * 150, top - 1.5 - rnd() * 3, z, 0.5 + rnd() * 0.4);
  }
  for (let i = 0; i < 40; i++) nightBox(-700 + rnd() * 1400, -10 + rnd() * 3, SOUTH - 722, 2.5);
  const starMaterial = plain("star", new Color3(0, 0, 0), new Color3(0.9, 0.92, 1));
  starMaterial.disableLighting = true; starMaterial.fogEnabled = false;
  for (let i = 0; i < 240; i++) {
    const a = rnd() * Math.PI * 2, up = 0.16 + 0.8 * Math.sqrt(rnd()), r = 1000, flat = Math.cos(Math.asin(up)) * r;
    const st = MeshBuilder.CreateBox("star", { size: 2.4 + rnd() * 2.6 }, scene);
    st.position.set(O.x + Math.sin(a) * flat, -20 + up * r, O.z - 60 + Math.cos(a) * flat);
    st.material = starMaterial; nightStars.push(st);
  }
  for (const group of [nightBits, nightStars]) {
    const merged = Mesh.MergeMeshes(group, true, true)!; // (each group has one material)
    merged.isPickable = false; merged.freezeWorldMatrix(); nightOnly.push(merged);
  }

  // ---- The sky: gold low in the west where the sun is going down, pale blue overhead ----
  const SKY_R = 1100;
  const sky = MeshBuilder.CreateSphere("lisbon sky", { diameter: SKY_R * 2, segments: 20, sideOrientation: Mesh.BACKSIDE }, scene);
  // (1.6) Three skies: the October afternoon (gold in the west), the night (deep blue, a faint glow of the town
  // low over the river) and the early morning (pale, with pink and gold in the east).
  const SKIES: Record<LisbonTime, { low: Color3; mid: Color3; top: Color3; glow: Color3; dir: [number, number]; strength: number }> = {
    day: { low: new Color3(0.98, 0.84, 0.62), mid: new Color3(0.62, 0.74, 0.88), top: new Color3(0.34, 0.52, 0.8), glow: new Color3(1, 0.78, 0.5), dir: [-0.8, -0.3], strength: 0.8 },
    night: { low: new Color3(0.13, 0.14, 0.24), mid: new Color3(0.06, 0.08, 0.19), top: new Color3(0.02, 0.03, 0.08), glow: new Color3(0.3, 0.24, 0.26), dir: [0, -1], strength: 0.7 },
    morning: { low: new Color3(1, 0.84, 0.74), mid: new Color3(0.74, 0.82, 0.9), top: new Color3(0.46, 0.62, 0.86), glow: new Color3(1, 0.74, 0.58), dir: [0.85, -0.2], strength: 0.9 }
  };
  const paintSky = (time: LisbonTime) => {
    const { low, mid, top, glow, dir, strength } = SKIES[time];
    const pos = sky.getVerticesData(VertexBuffer.PositionKind)!;
    const colours = new Float32Array((pos.length / 3) * 4);
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 4) {
      const t = Math.max(0, pos[i + 1] / SKY_R);
      let c = t < 0.12 ? Color3.Lerp(low, mid, t / 0.12) : Color3.Lerp(mid, top, Math.min(1, (t - 0.12) / 0.6));
      const flat = Math.hypot(pos[i], pos[i + 2]) || 1;
      const toward = Math.max(0, (dir[0] * pos[i] + dir[1] * pos[i + 2]) / flat);
      c = Color3.Lerp(c, glow, Math.pow(toward, 3) * Math.pow(1 - Math.min(1, t * 2.2), 2) * strength);
      colours[j] = c.r; colours[j + 1] = c.g; colours[j + 2] = c.b; colours[j + 3] = 1;
    }
    sky.setVerticesData(VertexBuffer.ColorKind, colours);
  };
  paintSky("day");
  const skyMaterial = new StandardMaterial("lisbon sky", scene);
  skyMaterial.diffuseColor = new Color3(0, 0, 0); skyMaterial.specularColor = new Color3(0, 0, 0);
  skyMaterial.emissiveColor = new Color3(1, 1, 1); skyMaterial.disableLighting = true; skyMaterial.fogEnabled = false;
  sky.material = skyMaterial; sky.position.set(O.x, -20, O.z - 60); sky.isPickable = false; sky.freezeWorldMatrix();

  // ---- Painted signs: the café, the studio, the pensão and the street's name ----
  const SIGN_ROWS = [
    { text: "CAFÉ DO MIRANTE", paint: "#5b1a14", letters: "#f2d58a" },
    { text: "FOTOGRAFIA · J. SEQUEIRA", paint: "#1d2b3f", letters: "#eadfc4" },
    { text: "PENSÃO ESTRELA", paint: "#eee8d8", letters: "#26467e" },
    { text: "RUA DO MIRANTE", paint: "#f1efe8", letters: "#22427a" }
  ];
  const signTexture = new DynamicTexture("lisbon signs", { width: 1024, height: 512 }, scene, true);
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
  const signMaterial = new StandardMaterial("lisbon signs", scene);
  signMaterial.diffuseTexture = signTexture; signMaterial.emissiveColor = new Color3(0.3, 0.28, 0.26);
  signMaterial.specularColor = new Color3(0, 0, 0);
  // rotY: a plane faces -z; π/2 turns it to face -x (signs on the right), -π/2 to face +x (left), π to face +z.
  const sign = (row: number, x: number, y: number, z: number, width: number, height: number, rotY: number) => {
    const panel = MeshBuilder.CreatePlane("lisbon sign", { width, height }, scene);
    const uvs = panel.getVerticesData(VertexBuffer.UVKind)!;
    for (let k = 1; k < uvs.length; k += 2) uvs[k] = uvs[k] > 0.5 ? 1 - row / 4 : 1 - (row + 1) / 4;
    panel.setVerticesData(VertexBuffer.UVKind, uvs);
    panel.rotation.y = rotY;
    panel.position.set(O.x + x, y, O.z + z);
    keep(panel, signMaterial);
  };
  sign(0, -(FRONT - 0.06), groundAt(cafeZ) + 3.25, cafeZ, 3.2, 0.42, -Math.PI / 2);
  sign(1, FRONT - 0.06, groundAt(studioZ) + 2.85, studioZ + 0.6, 3.0, 0.38, Math.PI / 2);
  const pensaoZ = -12.5;
  sign(2, -(FRONT - 0.06), groundAt(pensaoZ) + 2.9, pensaoZ - 2, 2.6, 0.38, -Math.PI / 2);
  sign(3, FRONT - 0.06, groundAt(NORTH - 2) + 3.4, NORTH - 2, 1.6, 0.3, Math.PI / 2);

  const merged = mergeByMaterial(meshes, "lisbon");
  const nodes: TransformNode[] = [...merged, sky, tramParts, ...nightOnly];
  for (const node of nodes) node.setEnabled(false);
  for (const m of nightOnly) m.isVisible = false;

  const area: Area = {
    name: "lisbon street",
    location: "RUA DO MIRANTE · LISBON · 1908",
    walls: { minX: O.x - HALF_W, maxX: O.x + HALF_W, minZ: O.z + SOUTH, maxZ: O.z + NORTH },
    obstacles,
    blocks,
    floorHeight: (_x, z) => groundAt(z - O.z),
    camera: { minX: O.x - FRONT + 0.3, maxX: O.x + FRONT - 0.3, minZ: O.z + SOUTH - 3, maxZ: O.z + NORTH + 4, maxY: Infinity },
    ambient: 0.62,
    sun: true,
    warm: true,
    fog: 0.0009,
    viewDistance: 1300,
    lights,
    nodes
  };

  // (1.6) Afternoon, night or early morning (chosen by the story, see lisbon-story.ts). At night the lanterns, the
  // windows and the town below are lit and the stars come out; the morning is pale and a little hazy.
  const dayRiver = river.diffuseColor.clone(), dayStudio = shopWindow.emissiveColor.clone();
  let time: LisbonTime = "day";
  const setTime = (t: LisbonTime) => {
    if (t === time) return;
    time = t;
    const night = t === "night";
    paintSky(t);
    for (const m of nightOnly) m.isVisible = night;
    windowLit.emissiveColor = night ? new Color3(0.95, 0.66, 0.32) : new Color3(0.05, 0.05, 0.06);
    for (const l of lights) l.intensity = night ? 1.3 : 0;
    river.diffuseColor = night ? new Color3(0.1, 0.12, 0.2) : t === "morning" ? new Color3(0.68, 0.72, 0.8) : dayRiver;
    shopWindow.emissiveColor = night ? new Color3(0.06, 0.05, 0.04) : dayStudio; // the studio is closed at night
    area.night = night;
    area.ambient = night ? 0.3 : t === "morning" ? 0.54 : 0.62;
    area.fog = t === "morning" ? 0.0019 : 0.0009;
  };
  return {
    area,
    setTime,
    // The tram: move it along its rails (local z), and find a point on it (for riding on its back platform).
    setTramZ,
    tramPoint,
    tramStopZ: 11,                         // where the tram waits in the morning, by the stop
    tramParkedZ: tramZ,                    // where it stands the rest of the time
    tramStopSpot: at(2.75, stopZ - 0.3),   // Mrs. Wynn waits here in the morning
    morningConductorSpot: at(-1.7, 7.0),   // by the front of the tram, at the stop
    watchmanSpot: at(2.5, -9.2),           // the night watchman, with his lantern and his keys
    yardGate: at(-3.2, gateZ),             // the pensão's yard gate (the back way)
    outsideYard: at(-1.6, gateZ),          // where you come out of the back way, facing across the street
    outsideYardFacing: Math.PI / 2,
    outsidePensao: at(-1.6, pensaoZ - 2.5),// where you come out of the front door
    outsidePensaoFacing: Math.PI / 2,
    postcards: at(-3.3, rackZ),
    heightAt: (z: number) => groundAt(z - O.z),   // the ground's height at a world z (for markers)
    arrival: at(0, NORTH - 2.5),          // where the ring puts you (and where you signal to go home)
    arrivalFacing: Math.PI,               // looking down the street to the river
    newsboySpot: at(-2.8, 15.2),
    photographerSpot: at(3.1, studioZ - 1.4),
    cafeOwnerSpot: at(-3.0, cafeZ + 2.6),
    washerwomanSpot: at(2.9, -3.2),
    conductorSpot: at(-2.0, tramZ + 4.0),
    pensaoDoor: at(-3.2, pensaoZ - 2),
    travellerSpot: at(3.4, SOUTH + 0.5),  // the woman in grey, at the railing, watching the river
    viewSpot: at(-1.0, SOUTH + 0.6)
  };
}

// ---- (1.6) Inside the Pensão Estrela: the hall at the bottom of the stairs, and Mrs. Wynn's room at the top ----
// Two small rooms (buildRoom), far from everything else. The hall: blue-and-white tiles to shoulder height, Dona
// Fernanda's desk with the board of keys and a brass bell, and the stairs going up. The room: an iron bed, a trunk,
// a wardrobe, a desk heaped with newspapers, a washstand, a little telescope at the window, and the window itself,
// looking over the roofs to the river (lit for the night or the morning by setTime).
export function buildPensao(scene: Scene, materials: Materials) {
  const plainM = (name: string, colour: Color3, emissive?: Color3) => {
    const m = new StandardMaterial(name, scene);
    m.diffuseColor = colour; m.specularColor = new Color3(0.05, 0.05, 0.05);
    if (emissive) m.emissiveColor = emissive;
    m.maxSimultaneousLights = 4;
    return m;
  };
  const tileTexture = new DynamicTexture("hall tiles", 128, scene, true);
  {
    const c = tileTexture.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#eef0ec"; c.fillRect(0, 0, 128, 128);
    c.strokeStyle = "#2a4f96"; c.fillStyle = "#2a4f96"; c.lineWidth = 3;
    for (const [x, y] of [[0, 0], [64, 0], [0, 64], [64, 64]]) {
      c.strokeRect(x + 2, y + 2, 60, 60);
      c.beginPath(); c.moveTo(x + 32, y + 8); c.lineTo(x + 56, y + 32); c.lineTo(x + 32, y + 56); c.lineTo(x + 8, y + 32); c.closePath(); c.stroke();
      c.beginPath(); c.arc(x + 32, y + 32, 6, 0, Math.PI * 2); c.fill();
    }
    tileTexture.update();
    tileTexture.wrapU = tileTexture.wrapV = Texture.WRAP_ADDRESSMODE; tileTexture.uScale = 6; tileTexture.vScale = 2;
  }
  const hallTiles = plainM("hall tiles", new Color3(1, 1, 1));
  hallTiles.diffuseTexture = tileTexture;
  const limewash = plainM("limewash", new Color3(0.86, 0.83, 0.75));
  const brass = plainM("brass", new Color3(0.7, 0.52, 0.22));
  brass.specularColor = new Color3(0.6, 0.5, 0.3);
  const ironBed = plainM("iron bed", new Color3(0.1, 0.1, 0.11));
  const greyQuilt = plainM("grey quilt", new Color3(0.5, 0.52, 0.56));
  const trunkLeather = plainM("trunk", new Color3(0.36, 0.22, 0.13));
  const newsprint = plainM("newspapers", new Color3(0.84, 0.81, 0.72));
  // The view from her window: the river under the night sky, or in the pale morning.
  const view = plainM("river view", new Color3(0, 0, 0), new Color3(0.3, 0.34, 0.5));
  const viewLights = plainM("lights across the river", new Color3(0, 0, 0), new Color3(1, 0.78, 0.45));

  // -- The hall --
  const hall = buildRoom(scene, materials, {
    name: "pensao hall",
    location: "PENSÃO ESTRELA · LISBON · 1908",
    origin: { x: 1200, z: 1200 },
    width: 4.6, depth: 6.0, height: 3.2,
    floor: materials.floorboards, walls: limewash, ceiling: materials.ceiling,
    doors: [{ side: "south", along: 1.0, arriveDistance: 1.6 }],   // from the street
    lamps: [{ x: 0.4, z: 0.2, intensity: 0.9 }],
    ambient: 0.42,
    furnish: ({ box, block, materials: m, halfWidth: W, halfDepth: D }) => {
      // Tiles to shoulder height all round.
      box("tiles", 0, 0.75, D - 0.02, 2 * W, 1.5, 0.03, hallTiles);
      box("tiles", -W + 0.02, 0.75, 0, 0.03, 1.5, 2 * D, hallTiles);
      box("tiles", W - 0.02, 0.75, 0, 0.03, 1.5, 2 * D, hallTiles);
      // The stairs going up along the west wall, to a landing under the ceiling.
      for (let i = 0; i < 9; i++) box("stair", -W + 0.6, 0.11 + i * 0.22, -0.6 + i * 0.32, 1.1, 0.22, 0.32, m.wood);
      box("stair side", -W + 1.17, 1.1, 0.7, 0.05, 2.2, 3.0, m.dark);
      box("banister", -W + 1.2, 1.4, 0.75, 0.06, 0.06, 3.2, m.wood, { rotY: 0 }).rotation.x = -0.6;
      box("landing", -W + 0.8, 2.1, D - 0.6, 1.5, 0.12, 1.2, m.wood);
      block(-W, -W + 1.2, 0.2, D);
      // Dona Fernanda's desk, the board of keys, the bell, the register.
      box("desk", W - 0.55, 0.5, 0.4, 0.9, 1.0, 1.8, m.wood, { solid: true });
      box("register", W - 0.55, 1.02, 0.3, 0.4, 0.05, 0.3, m.paper);
      box("bell", W - 0.5, 1.06, 0.9, 0.12, 0.08, 0.12, brass);
      box("key board", W - 0.03, 1.8, 0.5, 0.04, 0.6, 0.9, m.wood);
      for (let i = 0; i < 8; i++) box("key", W - 0.06, 1.65 + (i % 2) * 0.25, 0.2 + ((i / 2) | 0) * 0.2, 0.02, 0.08, 0.03, brass);
      box("chair", W - 1.25, 0.45, 0.4, 0.45, 0.05, 0.45, m.wood, { solid: true });
    }
  });

  // -- Her room at the top --
  const room = buildRoom(scene, materials, {
    name: "wynn room",
    location: "THE ROOM AT THE TOP · PENSÃO ESTRELA · 1908",
    origin: { x: 1240, z: 1200 },
    width: 5.4, depth: 4.6, height: 2.9,
    floor: materials.floorboards, walls: limewash, ceiling: materials.ceiling,
    skirting: ["north", "west"],
    doors: [
      { side: "south", along: -1.5, arriveDistance: 2.0 },  // from the stairs
      { side: "east", along: -1.1, arriveDistance: 2.3 }    // from the back stairs and the yard
    ],
    lamps: [{ x: 0.6, z: 0.3, intensity: 1.0 }],
    ambient: 0.52,
    furnish: ({ box, block, add, at, materials: m, halfWidth: W, halfDepth: D }) => {
      // The window in the north wall, looking down over the roofs to the river.
      box("window frame", 0.3, 1.55, D - 0.03, 1.3, 1.5, 0.06, m.dark);
      box("window view", 0.3, 1.55, D - 0.05, 1.1, 1.3, 0.04, view);
      box("window bar", 0.3, 1.55, D - 0.08, 0.04, 1.3, 0.02, m.dark);
      for (let i = 0; i < 7; i++) box("far light", -0.15 + i * 0.15, 1.2 + (i % 3) * 0.02, D - 0.075, 0.02, 0.02, 0.01, viewLights);
      // An iron bed against the west wall, a grey quilt.
      box("bed", -W + 0.55, 0.45, 0.1, 0.95, 0.2, 1.95, greyQuilt, { solid: true });
      box("bed frame", -W + 0.55, 0.28, 0.1, 1.0, 0.1, 2.0, ironBed);
      box("bed head", -W + 0.55, 0.75, D - 1.3, 1.0, 1.0, 0.05, ironBed);
      box("pillow", -W + 0.55, 0.6, D - 1.6, 0.7, 0.1, 0.35, m.paper);
      // Her trunk at the foot of the bed, the lid up.
      box("trunk", -W + 0.55, 0.28, -1.25, 0.9, 0.55, 0.55, trunkLeather, { solid: true });
      box("trunk lid", -W + 0.55, 0.72, -1.55, 0.9, 0.5, 0.05, trunkLeather, { rotY: 0 }).rotation.x = -0.35;
      box("trunk bands", -W + 0.55, 0.29, -1.25, 0.92, 0.06, 0.57, brass);
      // The desk under the window, heaped with newspapers; a chair.
      box("desk top", 1.5, 0.78, D - 0.4, 1.4, 0.05, 0.65, m.wood);
      box("desk legs", 1.5, 0.38, D - 0.4, 1.3, 0.76, 0.55, m.dark);
      block(0.8, 2.2, D - 0.75, D);
      for (const [x, z, r] of [[1.2, D - 0.35, 0.1], [1.55, D - 0.45, -0.2], [1.85, D - 0.3, 0.35], [1.4, D - 0.5, 0.6]]) box("newspaper", x, 0.82 + Math.abs(r) * 0.02, z, 0.42, 0.01, 0.3, newsprint, { rotY: r });
      box("chair", 1.4, 0.45, D - 1.05, 0.45, 0.05, 0.45, m.wood, { solid: true });
      box("chair back", 1.4, 0.72, D - 1.26, 0.45, 0.5, 0.04, m.wood);
      // The wardrobe on the east wall, beside the back door.
      box("wardrobe", W - 0.35, 1.0, 0.9, 0.6, 2.0, 1.1, m.wood, { solid: true });
      box("wardrobe doors", W - 0.66, 1.05, 0.9, 0.02, 1.7, 1.0, m.dark);
      // A washstand by the stairs door, a jug and basin.
      box("washstand", -0.1, 0.4, -D + 0.4, 0.6, 0.8, 0.45, m.wood, { solid: true });
      box("jug", -0.1, 0.93, -D + 0.42, 0.16, 0.26, 0.16, m.paper);
      // A little brass telescope on its stand at the window.
      box("telescope stand", -0.75, 0.6, D - 0.55, 0.05, 1.2, 0.05, m.dark);
      const tube = MeshBuilder.CreateCylinder("telescope", { diameter: 0.08, height: 0.6, tessellation: 10 }, scene);
      tube.rotation.x = Math.PI / 2 - 0.15; tube.position = at(-0.75, D - 0.45).add(new Vector3(0, 1.25, 0)); tube.material = brass; add(tube);
      block(-0.9, -0.6, D - 0.7, D - 0.4);
    }
  });
  const [stairsDoor, backDoor] = room.doors;
  const hallDoor = hall.doors[0];
  return {
    hall: {
      area: hall.area,
      entrance: hallDoor.arrive, entranceFacing: hallDoor.facing, exitDoor: hallDoor.use,
      stairs: hall.at(-1.15, -1.1),                 // the foot of the stairs
      fromUpstairs: hall.at(-0.9, -1.6), fromUpstairsFacing: Math.PI / 2,
      fernandaSpot: hall.at(1.5, 1.75)              // beside her desk
    },
    room: {
      area: room.area,
      fromStairs: stairsDoor.arrive, fromStairsFacing: stairsDoor.facing, stairsDoor: stairsDoor.use,
      fromBack: backDoor.arrive, fromBackFacing: backDoor.facing, backDoor: backDoor.use,
      wynnSpot: room.at(0.35, -0.55),               // in the middle of the room, between the doors and the window
      trunkSpot: room.at(-1.3, -1.3),
      wardrobeSpot: room.at(1.6, 0.9),
      telescopeSpot: room.at(-0.6, 1.4),
      deskSpot: room.at(1.0, 1.0)
    },
    // The window's view by the time of day.
    setTime: (t: LisbonTime) => {
      view.emissiveColor = t === "night" ? new Color3(0.08, 0.1, 0.2) : t === "morning" ? new Color3(0.86, 0.82, 0.78) : new Color3(0.9, 0.78, 0.6);
      viewLights.emissiveColor = t === "night" ? new Color3(1, 0.78, 0.45) : view.emissiveColor;
    }
  };
}