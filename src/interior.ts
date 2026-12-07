// The indoor rooms, described as recipes for buildRoom() (see rooms.ts).
// Positions inside a room are relative to its middle: x across (west → east), z deep (south → north).
// Each room has its own spot far from the street (origin), 30 m apart, so they never overlap.
import { MeshBuilder, Scene, Vector3 } from "@babylonjs/core";
import type { Materials } from "./scene";
import { buildRoom } from "./rooms";

// The East London Gazette newspaper office: one room, 10 m × 7 m, with its street door on the west wall.
export function buildGazetteOffice(scene: Scene, materials: Materials) {
  const room = buildRoom(scene, materials, {
    name: "gazette office",
    location: "THE EAST LONDON GAZETTE · 1888",
    origin: { x: 0, z: 100 },
    width: 10, depth: 7, height: 3.2,
    floor: materials.floorboards, walls: materials.wallpaper, ceiling: materials.ceiling,
    skirting: ["north"],
    doors: [{ side: "west" }],                       // the street door
    lamps: [{ x: 1.2, z: -1.2 }],                    // over the editor's desk
    furnish: ({ box, block, materials: m, halfWidth: W, halfDepth: D }) => {
      // Editor's desk, chair and papers.
      box("desk top", 1.2, 0.76, -1.2, 1.8, 0.08, 0.9, m.wood);
      box("desk left drawers", 0.55, 0.36, -1.2, 0.45, 0.72, 0.8, m.wood);
      box("desk right drawers", 1.85, 0.36, -1.2, 0.45, 0.72, 0.8, m.wood);
      block(0.3, 2.1, -1.65, -0.75);
      box("chair seat", 1.2, 0.46, -2.1, 0.5, 0.06, 0.5, m.dark);
      box("chair back", 1.2, 0.8, -2.33, 0.5, 0.62, 0.05, m.dark);
      box("chair legs", 1.2, 0.22, -2.1, 0.42, 0.44, 0.42, m.dark);
      block(0.95, 1.45, -2.4, -1.85);
      box("papers", 0.75, 0.81, -1.25, 0.42, 0.02, 0.3, m.paper, { rotY: 0.2 });
      box("papers", 0.8, 0.83, -1.3, 0.4, 0.02, 0.3, m.paper, { rotY: -0.15 });
      box("editor's note", 1.45, 0.81, -0.95, 0.24, 0.015, 0.17, m.paper, { rotY: 0.35 });
      box("inkwell", 1.85, 0.84, -1.35, 0.09, 0.08, 0.09, m.dark);

      // Bookshelves on the east wall.
      box("bookshelf", W - 0.25, 1.2, 0, 0.45, 2.4, 3, m.dark);
      const bookColours = [m.brick, m.paper, m.npc, m.coat, m.plaster];
      for (let shelf = 0; shelf < 4; shelf++) {
        for (let i = 0; i < 6; i++) {
          const h = 0.32 + ((shelf + i) % 3) * 0.05;
          box("books", W - 0.5, 0.3 + shelf * 0.55 + h / 2, -1.2 + i * 0.48, 0.06, h, 0.4, bookColours[(shelf * 2 + i) % bookColours.length]);
        }
      }
      block(W - 0.5, W, -1.5, 1.5);

      // Filing cabinet, counter with stacks of newspapers, a framed front page.
      box("filing cabinet", -W + 0.45, 0.65, D - 0.4, 0.7, 1.3, 0.6, m.dark);
      block(-W, -W + 0.8, D - 0.7, D);
      box("counter", -0.5, 0.45, D - 0.4, 2.4, 0.9, 0.7, m.wood);
      for (let i = 0; i < 4; i++) box("newspaper stack", -1.4 + i * 0.6, 0.9 + 0.06 + (i % 2) * 0.04, D - 0.4, 0.45, 0.12 + (i % 2) * 0.08, 0.32, m.paper, { rotY: i * 0.1 });
      block(-1.7, 0.7, D - 0.75, D);
      box("frame", -1.5, 1.75, -D + 0.03, 1.1, 0.8, 0.05, m.dark);
      box("framed front page", -1.5, 1.75, -D + 0.06, 0.95, 0.65, 0.02, m.paper);
    }
  });

  const streetDoor = room.doors[0];
  return {
    area: room.area,
    entrance: streetDoor.arrive,          // where you appear when you come in
    entranceFacing: streetDoor.facing,    // looking into the room
    exitDoor: streetDoor.use,             // stand here to leave
    notePosition: room.at(1.45, -0.45),   // stand in front of the desk to read the note
    at: room.at                           // inside position → world position (used to place the clerk)
  };
}

// Mrs. Pell's lodging house: a long hallway with the stairs (where she keeps watch), and Hale's room upstairs.
// "Upstairs" is simply a second room you reach through the door at the top of the hallway.
export function buildLodgingHouse(scene: Scene, materials: Materials) {
  // ---- The hallway: 7 m × 3.4 m. Street door on the west wall, the stairs door on the east wall. ----
  const hall = buildRoom(scene, materials, {
    name: "lodging house",
    location: "MRS. PELL'S LODGING HOUSE · 1888",
    origin: { x: 30, z: 100 },
    width: 7, depth: 3.4, height: 3,
    floor: materials.floorboards, walls: materials.rosePaper, ceiling: materials.ceiling,
    skirting: ["north", "south"],
    doors: [
      { side: "west", arriveDistance: 3.2 },                                     // street door
      { side: "east", along: -0.7, material: materials.wood, arriveDistance: 2.5 } // up the stairs
    ],
    lamps: [{ x: -0.4, z: 0, intensity: 0.9 }],
    ambient: 0.36,
    furnish: ({ box, block, materials: m, halfWidth: W, halfDepth: D }) => {
      // Hall table with a candle, against the south wall.
      box("hall table", -1.4, 0.4, -D + 0.25, 1.0, 0.8, 0.4, m.wood, { solid: true });
      box("candle", -1.2, 0.9, -D + 0.25, 0.06, 0.2, 0.06, m.paper);
      box("candle flame", -1.2, 1.03, -D + 0.25, 0.04, 0.06, 0.04, m.lamp);
      // Hat stand with a coat, in the north-west corner.
      box("hat stand", -W + 0.5, 0.9, D - 0.4, 0.08, 1.8, 0.08, m.dark, { solid: true });
      box("hanging coat", -W + 0.5, 1.25, D - 0.52, 0.4, 0.9, 0.14, m.coat);
      // The staircase climbing along the north wall at the east end, with a banister.
      for (let i = 0; i < 5; i++) {
        const h = (i + 1) * 0.3;
        box("stair", 1.5 + i * 0.36, h / 2, D - 0.5, 0.36, h, 1.0, m.wood);
      }
      box("banister", 2.2, 1.55, D - 1.02, 1.9, 0.07, 0.07, m.dark);
      for (const x of [1.4, 3.0]) box("banister post", x, 0.95 + (x - 1.4) * 0.38, D - 1.02, 0.08, 1.9 + (x - 1.4) * 0.76, 0.08, m.dark);
      block(1.3, W, D - 1.06, D);
      // A framed picture.
      box("picture frame", -0.6, 1.8, D - 0.03, 0.7, 0.55, 0.04, m.dark);
      box("picture", -0.6, 1.8, D - 0.06, 0.56, 0.42, 0.02, m.plaster);
    }
  });

  // ---- Hale's room upstairs: 5.6 m × 5 m, lit by one weak lamp. The door is on the west wall. ----
  const room = buildRoom(scene, materials, {
    name: "hale's room",
    location: "MRS. PELL'S LODGING HOUSE · TOP FLOOR",
    origin: { x: 60, z: 100 },
    width: 5.6, depth: 5, height: 2.8,
    floor: materials.floorboards, walls: materials.plaster, ceiling: materials.ceiling,
    skirting: ["north", "east"],
    doors: [{ side: "west", along: 1.2, material: materials.wood, arriveDistance: 2.9 }], // far enough in for the camera to fit behind you (clear of the bed)
    lamps: [{ x: 0.4, z: -0.6, intensity: 0.8 }],
    ambient: 0.32,
    furnish: ({ box, block, materials: m, halfWidth: W, halfDepth: D }) => {
      // Bed along the north wall.
      box("bed frame", 1.5, 0.22, D - 0.55, 2.0, 0.44, 1.0, m.dark, { solid: true });
      box("bed quilt", 1.55, 0.5, D - 0.55, 1.8, 0.14, 0.95, m.quilt);
      box("pillow", 0.7, 0.62, D - 0.55, 0.35, 0.12, 0.7, m.shirt);
      box("headboard", 0.48, 0.6, D - 0.55, 0.06, 1.0, 1.0, m.dark);
      // Table covered in papers, with a chair.
      box("table top", 0.2, 0.74, -1.1, 1.2, 0.06, 0.7, m.wood);
      box("table legs", 0.2, 0.36, -1.1, 1.05, 0.72, 0.55, m.dark);
      block(-0.4, 0.8, -1.45, -0.75);
      box("papers", 0.0, 0.78, -1.05, 0.3, 0.02, 0.22, m.paper, { rotY: 0.3 });
      box("papers", 0.35, 0.79, -1.2, 0.28, 0.02, 0.2, m.paper, { rotY: -0.4 });
      box("map", 0.15, 0.775, -0.9, 0.5, 0.01, 0.32, m.plaster, { rotY: 0.1 });
      box("chair", 0.2, 0.45, -1.75, 0.45, 0.9, 0.45, m.dark, { solid: true });
      // Fireplace on the east wall, its grate gone cold.
      box("fireplace", W - 0.2, 0.6, -1.0, 0.4, 1.2, 1.4, m.plaster);
      box("mantel", W - 0.22, 1.24, -1.0, 0.5, 0.08, 1.6, m.dark);
      box("hearth", W - 0.41, 0.35, -1.0, 0.04, 0.55, 0.75, m.soot);
      box("grate", W - 0.5, 0.12, -1.0, 0.2, 0.12, 0.6, m.dark);
      block(W - 0.5, W, -1.8, -0.2);
      // Wardrobe in the south-west corner.
      box("wardrobe", -W + 0.35, 0.95, -D + 0.6, 0.6, 1.9, 1.0, m.dark, { solid: true });
    }
  });

  return {
    hall: {
      area: hall.area,
      entrance: hall.doors[0].arrive, entranceFacing: hall.doors[0].facing, // coming in from the street
      exitDoor: hall.doors[0].use,                                          // stand here to go out to the street
      stairsDoor: hall.doors[1].use,                                        // stand here to go upstairs
      fromUpstairs: hall.doors[1].arrive, fromUpstairsFacing: hall.doors[1].facing, // coming back down
      landladySpot: hall.at(0.85, 0.8)   // by the foot of the stairs, leaving the way to the stairs door clear
    },
    room: {
      area: room.area,
      entrance: room.doors[0].arrive, entranceFacing: room.doors[0].facing,
      exitDoor: room.doors[0].use,
      haleSpot: room.at(1.2, -0.2),
      letterSpot: room.at(1.75, -1.0)  // stand here to look at the grate
    }
  };
}

// The Red Lion public house: one room, 9 m × 6 m. Street door on the west wall, the bar along the east side.
export function buildRedLion(scene: Scene, materials: Materials) {
  const pub = buildRoom(scene, materials, {
    name: "red lion",
    location: "THE RED LION PUBLIC HOUSE · 1888",
    origin: { x: 90, z: 100 },
    width: 9, depth: 6, height: 3.2,
    floor: materials.floorboards, walls: materials.pubWalls, ceiling: materials.ceiling,
    skirting: ["north", "south"],
    doors: [{ side: "west" }],                                   // the street door
    // One lamp over the north table, one behind the bar (never between you and the barman).
    lamps: [{ x: -1.2, z: 1.5, intensity: 0.8 }, { x: 3.8, z: 1.1, intensity: 0.9 }],
    ambient: 0.36,
    furnish: ({ box, block, materials: m, halfWidth: W, halfDepth: D }) => {
      // The bar counter, with short returns to the east wall, so the space behind it is the barman's.
      box("bar counter", 2.9, 0.53, 0, 0.6, 1.05, 4.4, m.wood);
      box("bar top", 2.85, 1.08, 0, 0.75, 0.05, 4.5, m.dark);
      for (const z of [-2.2, 2.2]) box("bar return", 3.85, 0.53, z, 1.3, 1.05, 0.1, m.wood);
      block(2.55, W, -D, D);
      // Shelves of bottles on the wall behind the bar, and a mirror.
      for (let shelf = 0; shelf < 2; shelf++) {
        box("bottle shelf", W - 0.15, 1.35 + shelf * 0.5, 0, 0.3, 0.04, 3.6, m.dark);
        for (let i = 0; i < 9; i++) {
          const h = 0.22 + (i % 3) * 0.04;
          box("bottle", W - 0.15, 1.37 + shelf * 0.5 + h / 2, -1.6 + i * 0.4, 0.08, h, 0.08, i % 4 === 0 ? m.paper : m.bottle);
        }
      }
      box("mirror frame", W - 0.03, 2.55, 0, 0.04, 0.6, 2.2, m.gold);
      box("mirror", W - 0.05, 2.55, 0, 0.02, 0.5, 2.05, m.window);
      // Beer pumps and a few glasses on the counter.
      for (const z of [-0.6, -0.2, 0.2]) box("beer pump", 2.75, 1.27, z, 0.06, 0.34, 0.06, m.gold);
      for (const z of [-1.4, 1.1, 1.5]) box("glass", 2.7, 1.16, z, 0.08, 0.12, 0.08, m.lamp);
      // Two tables with stools.
      for (const [x, z] of [[-1.2, 1.7], [0.6, -1.7]]) {
        box("table top", x, 0.74, z, 0.85, 0.06, 0.85, m.wood);
        box("table leg", x, 0.36, z, 0.12, 0.72, 0.12, m.dark);
        block(x - 0.45, x + 0.45, z - 0.45, z + 0.45);
        for (const dx of [-0.7, 0.7]) box("stool", x + dx, 0.24, z, 0.36, 0.48, 0.36, m.dark, { solid: true });
        box("tankard", x + 0.15, 0.83, z - 0.1, 0.1, 0.12, 0.1, m.plaster);
      }
      // A settle (high-backed bench) against the north wall, and barrels in the south-west corner.
      box("settle seat", -3.0, 0.24, D - 0.3, 2.0, 0.48, 0.5, m.dark, { solid: true });
      box("settle back", -3.0, 0.85, D - 0.08, 2.0, 1.2, 0.08, m.dark);
      box("barrel", -W + 0.45, 0.45, -D + 0.45, 0.7, 0.9, 0.7, m.wood, { solid: true });
      box("barrel", -W + 1.25, 0.45, -D + 0.4, 0.7, 0.9, 0.7, m.wood, { solid: true });
      // A painted red lion on the south wall, and a dartboard on the north wall.
      box("sign board", 0.6, 2.0, -D + 0.03, 1.4, 0.7, 0.04, m.dark);
      box("sign lion", 0.6, 2.0, -D + 0.06, 1.1, 0.45, 0.02, m.brick);
      box("dartboard", -1.2, 1.7, D - 0.03, 0.45, 0.45, 0.04, m.soot);
    }
  });
  const streetDoor = pub.doors[0];
  return {
    area: pub.area,
    entrance: streetDoor.arrive, entranceFacing: streetDoor.facing,
    exitDoor: streetDoor.use,
    barmanSpot: pub.at(3.7, 0.1),       // behind the bar, facing the room
    drinkerSpot: pub.at(-0.35, 2.0),    // standing by the north table
    gossipSpot: pub.at(1.95, -2.4)      // at the south end of the bar (far enough from Sam that talking to him is easy)
  };
}

// The Lantern & Oar, the watermen's pub on Cutter's Wharf (chapter two): one low room, 8 m × 6 m, with dark beams,
// a fire on the west wall, a short bar in the north-east corner, nets, oars and a lifebuoy on the walls.
// The door to the wharf is on the south wall.
export function buildLanternAndOar(scene: Scene, materials: Materials) {
  const pub = buildRoom(scene, materials, {
    name: "lantern and oar",
    location: "THE LANTERN & OAR · CUTTER'S WHARF · 1888",
    origin: { x: 120, z: 100 },
    width: 8, depth: 6, height: 2.75,
    floor: materials.floorboards, walls: materials.plaster, ceiling: materials.ceiling,
    skirting: ["north", "south", "east"],
    doors: [{ side: "south", along: 1.2, arriveDistance: 2.6 }],   // out to the wharf
    // One lamp over the tables, one at the bar.
    lamps: [{ x: -0.6, z: -1.2, intensity: 0.75 }, { x: 2.4, z: 0.9, intensity: 0.8 }],
    ambient: 0.32,
    furnish: ({ box, block, add, at, materials: m, halfWidth: W, halfDepth: D, height: H }) => {
      // Low, dark beams across the ceiling.
      for (const z of [-2.1, -0.7, 0.7, 2.1]) box("beam", 0, H - 0.1, z, 2 * W, 0.2, 0.24, m.dark);
      // The fireplace: a brick chimney breast, a sooty hearth, glowing coals and logs, a mantel shelf.
      box("chimney breast", -W + 0.3, H / 2, 0.8, 0.6, H, 2.0, m.brick);
      box("hearth", -W + 0.62, 0.5, 0.8, 0.06, 1.0, 1.1, m.soot);
      box("hearth stone", -W + 0.85, 0.03, 0.8, 0.5, 0.06, 1.5, m.pavement);
      for (const dz of [-0.2, 0.15]) box("log", -W + 0.75, 0.16, 0.8 + dz, 0.16, 0.14, 0.6, m.dark, { rotY: dz * 2 });
      box("coals", -W + 0.75, 0.1, 0.8, 0.3, 0.08, 0.6, m.lamp);
      box("flame", -W + 0.72, 0.32, 0.75, 0.06, 0.28, 0.32, m.lamp);
      box("flame", -W + 0.72, 0.26, 0.98, 0.06, 0.18, 0.2, m.lamp);
      box("mantel", -W + 0.68, 1.25, 0.8, 0.22, 0.08, 1.9, m.dark);
      box("mantel clock", -W + 0.66, 1.42, 0.8, 0.12, 0.26, 0.2, m.wood);
      block(-W, -W + 1.1, -0.25, 1.85);
      // The bar: a short counter in the north-east corner, with the landlady's space behind it.
      box("bar counter", 2.75, 0.5, 1.4, 2.5, 1.0, 0.55, m.wood);
      box("bar top", 2.75, 1.03, 1.38, 2.6, 0.05, 0.7, m.dark);
      block(1.45, W, 1.1, D);
      for (let shelf = 0; shelf < 2; shelf++) {
        box("bottle shelf", 2.75, 1.35 + shelf * 0.5, D - 0.15, 2.3, 0.04, 0.3, m.dark);
        for (let i = 0; i < 7; i++) {
          const h = 0.2 + (i % 3) * 0.05;
          box("bottle", 1.85 + i * 0.3, 1.37 + shelf * 0.5 + h / 2, D - 0.15, 0.08, h, 0.08, i % 3 === 0 ? m.paper : m.bottle);
        }
      }
      box("cask", 3.6, 1.28, 1.45, 0.5, 0.45, 0.45, m.wood);
      box("cask tap", 3.6, 1.2, 1.2, 0.05, 0.12, 0.08, m.gold);
      for (const x of [2.1, 2.5, 3.0]) box("tankard", x, 1.12, 1.35, 0.1, 0.13, 0.1, m.plaster);
      // Two tables with stools, and a settle against the south wall.
      for (const [x, z] of [[-0.6, -1.3], [-2.3, -0.1]]) {
        box("table top", x, 0.72, z, 0.8, 0.06, 0.8, m.wood);
        box("table leg", x, 0.35, z, 0.12, 0.7, 0.12, m.dark);
        block(x - 0.42, x + 0.42, z - 0.42, z + 0.42);
        for (const dx of [-0.65, 0.65]) box("stool", x + dx, 0.23, z, 0.34, 0.46, 0.34, m.dark, { solid: true });
        box("tankard", x + 0.12, 0.81, z - 0.1, 0.1, 0.12, 0.1, m.plaster);
      }
      box("settle seat", -2.4, 0.24, -D + 0.3, 2.0, 0.48, 0.5, m.dark, { solid: true });
      box("settle back", -2.4, 0.85, -D + 0.08, 2.0, 1.2, 0.08, m.dark);
      // Barrels by the door.
      for (const z of [-D + 0.45, -D + 1.25]) {
        const barrel = MeshBuilder.CreateCylinder("barrel", { height: 0.9, diameterTop: 0.6, diameterBottom: 0.6, tessellation: 12 }, scene);
        barrel.position = at(W - 0.45, z).add(new Vector3(0, 0.45, 0)); barrel.material = m.wood; add(barrel);
        for (const y of [0.15, 0.75]) {
          const hoop = MeshBuilder.CreateCylinder("barrel hoop", { height: 0.05, diameter: 0.63, tessellation: 12 }, scene);
          hoop.position = at(W - 0.45, z).add(new Vector3(0, y, 0)); hoop.material = m.dark; add(hoop);
        }
        block(W - 0.8, W - 0.1, z - 0.35, z + 0.35);
      }
      // A fishing net hung on the north wall: crossing cords, with cork floats along the top.
      for (let i = -4; i <= 4; i++) {
        for (const tilt of [0.55, -0.55]) {
          const cord = MeshBuilder.CreateBox("net cord", { width: 0.02, height: 1.5, depth: 0.015 }, scene);
          cord.position = at(-1.6 + i * 0.28, 0).add(new Vector3(0, 1.75, D - 0.03));
          cord.rotation.z = tilt; cord.material = m.dark; add(cord);
        }
      }
      for (let i = 0; i < 6; i++) box("cork float", -2.6 + i * 0.4, 2.42, D - 0.05, 0.12, 0.08, 0.06, m.paper);
      // Two oars crossed on the east wall, and a lifebuoy on the south wall.
      for (const tilt of [0.5, -0.5]) {
        const oar = MeshBuilder.CreateBox("oar", { width: 0.04, height: 2.3, depth: 0.06 }, scene);
        oar.position = at(W - 0.04, -1.4).add(new Vector3(0, 1.5, 0)); oar.rotation.x = tilt; oar.material = m.wood; add(oar);
        const blade = MeshBuilder.CreateBox("oar blade", { width: 0.03, height: 0.55, depth: 0.15 }, scene);
        blade.position = at(W - 0.04, -1.4 + Math.sin(tilt) * 0.95).add(new Vector3(0, 1.5 + Math.cos(tilt) * 0.95, 0));
        blade.rotation.x = tilt; blade.material = m.paper; add(blade);
      }
      const buoy = MeshBuilder.CreateTorus("lifebuoy", { diameter: 0.6, thickness: 0.12, tessellation: 20 }, scene);
      buoy.position = at(-0.4, -D + 0.08).add(new Vector3(0, 1.6, 0)); buoy.rotation.x = Math.PI / 2; buoy.material = m.brick; add(buoy);
      // A ship's lantern on the bar and a model boat on the mantel: the watermen's pub.
      box("ship lantern", 1.75, 1.2, 1.4, 0.18, 0.26, 0.18, m.lamp);
      box("model hull", -W + 0.66, 1.36, 0.25, 0.12, 0.1, 0.5, m.dark);
      box("model mast", -W + 0.66, 1.55, 0.25, 0.02, 0.32, 0.02, m.wood);
    }
  });
  const wharfDoor = pub.doors[0];
  return {
    area: pub.area,
    entrance: wharfDoor.arrive, entranceFacing: wharfDoor.facing,
    exitDoor: wharfDoor.use,
    landladySpot: pub.at(2.8, 2.35),     // behind the bar
    lightermanSpot: pub.at(-2.9, 2.4),   // in the corner by the fire
    watermanSpot: pub.at(-1.15, -2.05)   // by the table near the door
  };
}
