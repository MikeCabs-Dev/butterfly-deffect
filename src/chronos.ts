// Chronos HQ, London, 2048: the player's hub (Prototype 1.0). One big, clean, cold room, made with the room recipe
// (rooms.ts) like the 1888 interiors, but with white panels, steel and cool light. Positions are relative to the
// room's middle: x across (west → east), z deep (south → north).
//   West end:   the jump chamber, with the ring on a low platform and the control desk.
//   North wall: the atrium window over 2048 London at night (the skyline is drawn on the glass, in code).
//   South wall: the timeline wall, a big screen: the line from 1888 to 2048 and the five measures (timeline.ts).
//   East end:   Dr. Shaw's desk (north) and Professor Hayes's archive of old books (south).
import { Color3, Mesh, MeshBuilder, Scene, StandardMaterial, Vector3 } from "@babylonjs/core";
import type { Materials } from "./scene";
import { buildRoom } from "./rooms";

export function buildChronosHQ(scene: Scene, materials: Materials) {
  const hq = buildRoom(scene, materials, {
    name: "chronos hq",
    location: "CHRONOS · LONDON · 2048",
    origin: { x: 240, z: 100 },
    width: 16, depth: 10, height: 4,
    floor: materials.hqFloor, walls: materials.hqPanel, ceiling: materials.hqCeiling,
    doors: [{ side: "east", along: 0.2, material: materials.steel }], // to the rest of HQ (staff only)
    lamps: [{ x: -5, z: 0, intensity: 0.85, panel: true }, { x: 1, z: 0.5, intensity: 0.8, panel: true }, { x: 5.4, z: 0, intensity: 0.8, panel: true }],
    ambient: 0.5,
    cold: true,
    furnish: ({ box, block, add, at, materials: m, halfWidth: W, halfDepth: D, height: H }) => {
      // A strip of light along the foot of every wall, and steel trim along the top.
      for (const [x, z, w, d] of [[0, D - 0.03, 2 * W, 0.04], [0, -D + 0.03, 2 * W, 0.04], [-W + 0.03, 0, 0.04, 2 * D]] as const) {
        box("floor light strip", x, 0.05, z, w, 0.04, d, m.glow);
        box("ceiling trim", x, H - 0.06, z, w, 0.12, d, m.steel);
      }

      // ---- The jump chamber (west end) ----
      const rx = -5; // the ring's middle
      const platform = MeshBuilder.CreateCylinder("jump platform", { height: 0.08, diameter: 4.2, tessellation: 40 }, scene);
      platform.position = at(rx, 0).add(new Vector3(0, 0.04, 0)); platform.material = m.steel; add(platform);
      const pad = MeshBuilder.CreateCylinder("jump pad", { height: 0.02, diameter: 2.4, tessellation: 40 }, scene);
      pad.position = at(rx, 0).add(new Vector3(0, 0.09, 0)); pad.material = m.glow; add(pad);
      // The ring stands upright across the platform: you walk through it from east to west.
      const ring = MeshBuilder.CreateTorus("jump ring", { diameter: 3.3, thickness: 0.16, tessellation: 48 }, scene);
      ring.position = at(rx, 0).add(new Vector3(0, 1.85, 0)); ring.rotation.z = Math.PI / 2; ring.material = m.glow; add(ring);
      const housing = MeshBuilder.CreateTorus("ring housing", { diameter: 3.65, thickness: 0.22, tessellation: 48 }, scene);
      housing.position = ring.position.clone(); housing.rotation.z = Math.PI / 2; housing.material = m.steel; add(housing);
      for (const side of [-1, 1]) {
        box("ring foot", rx, 0.3, side * 1.72, 0.4, 0.6, 0.3, m.steel);
        block(rx - 0.25, rx + 0.25, side * 1.72 - 0.2, side * 1.72 + 0.2);
      }
      // Cables from the ring to the wall.
      for (const z of [-0.6, 0.6]) box("ring cable", -W + 0.9, 0.04, z, 1.8, 0.06, 0.1, m.hat);
      // The control desk, angled towards the ring, with its glowing screens.
      box("control desk", -2.4, 0.5, -3.3, 2.2, 1.0, 0.8, m.steel, { rotY: -0.35 });
      box("control desk top", -2.4, 1.02, -3.3, 2.3, 0.05, 0.9, m.hqPanel, { rotY: -0.35 });
      for (const dx of [-0.55, 0.55]) box("desk screen", -2.4 + dx, 1.35, -3.55 + dx * 0.36, 0.9, 0.55, 0.04, m.screen, { rotY: -0.35 });
      box("desk readout", -2.4, 1.05, -3.15, 1.4, 0.02, 0.2, m.glow, { rotY: -0.35 });
      block(-3.6, -1.2, -3.9, -2.75);

      // ---- The atrium window (north wall): 2048 London at night ----
      const wx = 1, ww = 7, wBottom = 0.7, wTop = 3.5;
      box("window glass", wx, (wBottom + wTop) / 2, D - 0.02, ww, wTop - wBottom, 0.02, m.nightGlass);
      // The skyline: dark towers of different heights, lit windows, and one very tall tower with a light on top.
      const towers = [[-3.1, 0.9], [-2.6, 1.5], [-2.0, 0.7], [-1.5, 1.9], [-0.9, 1.1], [-0.3, 2.45], [0.3, 1.3], [0.8, 0.8], [1.3, 1.7], [1.9, 1.0], [2.5, 1.4], [3.1, 0.75]];
      towers.forEach(([tx, th], i) => {
        const tw = 0.3 + (i % 3) * 0.08;
        box("skyline tower", wx + tx, wBottom + th / 2, D - 0.035, tw, th, 0.01, m.hat);
        for (let k = 0; k < Math.floor(th / 0.28); k++) {
          if ((i + k) % 3 === 0) continue; // some floors dark
          box("skyline lights", wx + tx + ((k % 2) - 0.5) * tw * 0.4, wBottom + 0.18 + k * 0.28, D - 0.045, 0.05, 0.04, 0.01, (i + k) % 4 === 0 ? m.lamp : m.glow);
        }
      });
      box("tower beacon", wx - 0.3, wBottom + 2.5, D - 0.045, 0.06, 0.06, 0.01, m.glow);
      // Steel mullions across the glass, and a sill.
      for (let i = 0; i <= 4; i++) box("window mullion", wx - ww / 2 + i * (ww / 4), (wBottom + wTop) / 2, D - 0.06, 0.08, wTop - wBottom, 0.06, m.steel);
      box("window sill", wx, wBottom - 0.04, D - 0.15, ww + 0.2, 0.08, 0.3, m.steel);
      // A long steel bench facing the window.
      box("bench", wx, 0.42, D - 1.7, 3.2, 0.08, 0.6, m.steel);
      for (const dx of [-1.3, 1.3]) box("bench leg", wx + dx, 0.2, D - 1.7, 0.1, 0.4, 0.5, m.steel);
      block(wx - 1.65, wx + 1.65, D - 2.0, D - 1.4);

      // ---- The timeline wall (south wall): a big screen, blank for now, with a faint line across it ----
      const sx = 1;
      box("timeline screen", sx, 1.9, -D + 0.04, 6.4, 2.2, 0.04, m.screen);
      for (const [y, h, w] of [[3.03, 0.05, 6.6], [0.77, 0.05, 6.6]] as const) box("timeline frame", sx, y, -D + 0.06, w, h, 0.04, m.steel);
      for (const dx of [-3.27, 3.27]) box("timeline frame", sx + dx, 1.9, -D + 0.06, 0.05, 2.3, 0.04, m.steel);
      box("timeline line", sx, 2.3, -D + 0.07, 5.6, 0.02, 0.01, m.glow);
      // The points on the line (seen from the room, facing the wall, west is on the right): 1888 at the left, 2048 (now) at the right, and small
      // ticks between them, one for every twenty years.
      box("timeline point 1888", sx + 2.6, 2.3, -D + 0.075, 0.14, 0.14, 0.01, m.glow);
      box("timeline point 2048", sx - 2.6, 2.3, -D + 0.075, 0.1, 0.22, 0.01, m.glow);
      for (let i = 1; i < 8; i++) box("timeline tick", sx - 2.6 + i * 0.65, 2.3, -D + 0.075, 0.02, 0.08, 0.01, m.glow);
      // Under the line, a faint base for the five measures (the bars themselves change, see setMeasures).
      box("measures base", sx, 1.0, -D + 0.07, 4.4, 0.015, 0.01, m.glow);
      box("measures midline", sx, 1.4, -D + 0.07, 4.4, 0.012, 0.01, m.glow);

      // ---- Dr. Shaw's desk (north-east): white and steel, with a screen and a chair ----
      box("shaw desk", 5.4, 0.74, 2.6, 2.0, 0.06, 0.9, m.hqPanel);
      for (const dx of [-0.9, 0.9]) box("shaw desk leg", 5.4 + dx, 0.36, 2.6, 0.06, 0.72, 0.8, m.steel);
      block(4.35, 6.45, 2.1, 3.1);
      box("shaw screen", 5.4, 1.1, 2.95, 0.9, 0.55, 0.04, m.screen);
      box("shaw screen stand", 5.4, 0.85, 2.98, 0.08, 0.2, 0.08, m.steel);
      box("shaw chair", 6.5, 0.5, 3.6, 0.55, 1.0, 0.5, m.hat, { solid: true });
      box("glass tablet", 4.9, 0.78, 2.45, 0.28, 0.01, 0.2, m.glow, { rotY: 0.3 });
      // A low steel partition between her desk and the archive.
      box("partition", 5.0, 0.55, 0.2, 2.8, 1.1, 0.08, m.steel, { solid: true });

      // ---- Professor Hayes's archive (south-east): old books from every century, a reading table and a green lamp ----
      const bookColours = [m.brick, m.paper, m.npc, m.coat, m.quilt, m.wood];
      // Shelves along the east wall (south part) and the south wall (east part).
      box("archive shelves", W - 0.25, 1.4, -2.9, 0.45, 2.8, 3.6, m.dark);
      box("archive shelves", 5.4, 1.4, -D + 0.25, 3.2, 2.8, 0.45, m.dark);
      for (let shelf = 0; shelf < 5; shelf++) {
        for (let i = 0; i < 8; i++) {
          const h = 0.3 + ((shelf + i) % 3) * 0.05;
          const colour = bookColours[(shelf * 3 + i) % bookColours.length];
          box("books", W - 0.5, 0.25 + shelf * 0.55 + h / 2, -4.4 + i * 0.42, 0.06, h, 0.36, colour);
          if (i < 7) box("books", 4.1 + i * 0.4, 0.25 + shelf * 0.55 + h / 2, -D + 0.5, 0.34, h, 0.06, colour);
        }
      }
      block(W - 0.5, W, -4.7, -1.1);
      block(3.8, 7.0, -D, -D + 0.5);
      // The reading table, with an open book, a magnifying glass and a green-shaded lamp (Hayes's own).
      box("reading table", 4.9, 0.74, -2.6, 1.6, 0.06, 0.9, m.wood);
      for (const dx of [-0.7, 0.7]) box("reading table leg", 4.9 + dx, 0.36, -2.6, 0.08, 0.72, 0.8, m.dark);
      block(4.05, 5.75, -3.1, -2.1);
      box("open book", 4.7, 0.79, -2.6, 0.5, 0.03, 0.34, m.paper, { rotY: 0.15 });
      box("magnifier", 5.1, 0.785, -2.4, 0.14, 0.02, 0.14, m.gold);
      box("lamp stem", 5.4, 0.95, -2.85, 0.04, 0.36, 0.04, m.gold);
      box("lamp shade", 5.4, 1.15, -2.85, 0.32, 0.1, 0.2, m.shawl);
      box("lamp glow", 5.4, 1.09, -2.85, 0.26, 0.02, 0.16, m.lamp);
      box("reading chair", 4.9, 0.45, -1.85, 0.5, 0.9, 0.5, m.npc, { solid: true });
      const globe = MeshBuilder.CreateSphere("globe", { diameter: 0.45, segments: 12 }, scene);
      globe.position = at(3.7, -3.9).add(new Vector3(0, 0.95, 0)); globe.material = m.paper; add(globe);
      box("globe stand", 3.7, 0.36, -3.9, 0.08, 0.72, 0.08, m.wood, { solid: true });

      // The Chronos mark over the staff door: a ring with an arrow-like notch (theirs, not THE LEGACY's).
      const logo = MeshBuilder.CreateTorus("chronos logo", { diameter: 0.7, thickness: 0.05, tessellation: 32 }, scene);
      logo.position = at(W - 0.04, 0.2).add(new Vector3(0, 3.05, 0)); logo.rotation.z = Math.PI / 2; logo.material = m.glow; add(logo);
      box("chronos logo hand", W - 0.04, 3.13, 0.2, 0.03, 0.22, 0.04, m.glow);
    }
  });
  const staffDoor = hq.doors[0];
  // The five measures on the timeline wall: glowing bars that grow and shrink with your decisions (values 0–100,
  // 50 = where history stood, which is the faint midline). Separate from the merged room, so they can change.
  const measureBars = [0, 1, 2, 3, 4].map(i => {
    const bar = MeshBuilder.CreateBox("timeline measure", { width: 0.42, height: 1, depth: 0.01 }, scene);
    bar.position = hq.at(1 + 1.8 - i * 0.9, -5 + 0.08); // first measure on the left as you face the wall
    bar.material = materials.glow;
    hq.area.nodes.push(bar);
    return bar;
  });
  // (1.1) Each bar grows up (blue-white) or down (amber) from the midline, where history stood; 8 cm per point,
  // so even a small nudge shows. No change: a thin dash on the midline.
  function setMeasures(values: number[]) {
    values.forEach((value, i) => {
      const change = value - 50;
      const h = change === 0 ? 0.02 : Math.min(0.38, Math.abs(change) * 0.08);
      measureBars[i].scaling.y = h;
      measureBars[i].position.y = 1.4 + (change < 0 ? -h / 2 : h / 2) * (change === 0 ? 0 : 1);
      measureBars[i].material = change < 0 ? materials.lamp : materials.glow;
    });
  }
  setMeasures([50, 50, 50, 50, 50]);

  // ---- The jump (1.1): a spinning inner ring and a column of light, separate from the merged room ----
  const ringCentre = hq.at(-5, 0).add(new Vector3(0, 1.85, 0));
  // Eight short glowing bars on a circle inside the ring, merged into one mesh. The ring stands across the room
  // (in the y–z plane), so it spins about the x axis. Still at rest; it spins up during a jump.
  const segments: Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const seg = MeshBuilder.CreateBox("ring segment", { width: 0.05, height: 0.42, depth: 0.07 }, scene);
    seg.position.set(0, Math.cos(a) * 1.42, Math.sin(a) * 1.42);
    seg.rotation.x = -a;
    segments.push(seg);
  }
  const spinner = Mesh.MergeMeshes(segments, true)!;
  spinner.name = "ring spinner";
  spinner.position = ringCentre.clone();
  spinner.material = materials.glow;
  hq.area.nodes.push(spinner);
  // The column of light: a soft see-through cylinder over the pad, only shown during a jump.
  const beamMaterial = new StandardMaterial("jump beam", scene);
  beamMaterial.diffuseColor = new Color3(0, 0, 0);
  beamMaterial.emissiveColor = new Color3(0.7, 0.88, 1);
  beamMaterial.disableLighting = true;
  beamMaterial.alpha = 0;
  beamMaterial.backFaceCulling = false;
  const beam = MeshBuilder.CreateCylinder("jump beam", { height: 3.8, diameterTop: 1.3, diameterBottom: 2.2, tessellation: 32, cap: Mesh.NO_CAP }, scene);
  beam.position = hq.at(-5, 0).add(new Vector3(0, 1.9, 0));
  beam.material = beamMaterial;
  beam.isPickable = false;
  beam.setEnabled(false);
  // k = 0 (at rest) … 1 (the moment of the jump): the spinner turns faster and (withBeam) the column brightens.
  // Arriving home there's no column: the camera would be inside it.
  let spin = 0;
  function setJumpPower(k: number, dt: number, withBeam: boolean) {
    spin += dt * (0.3 + 14 * k * k);
    spinner.rotation.x = spin;
    const alpha = withBeam ? 0.55 * k : 0;
    beamMaterial.alpha = alpha;
    beam.setEnabled(alpha > 0.005);
  }
  return {
    area: hq.area,
    setMeasures,                               // the timeline wall's five bars (values 0–100)
    setJumpPower,                              // the jump: spinner speed and the column of light (0–1)
    staffDoor: staffDoor.use,                  // the door to the rest of HQ (staff only); (1.8) the lift upstairs
    fromLift: staffDoor.arrive, fromLiftFacing: staffDoor.facing, // (1.8) coming back down in the lift
    ringSpot: hq.at(-5, 0),                    // in the middle of the ring: where you jump from and arrive
    fromRing: hq.at(-3.0, 0), fromRingFacing: Math.PI / 2, // stepping off the ring, facing into the room
    deskSpot: hq.at(-2.1, -2.4),               // in front of the control desk
    windowSpot: hq.at(1, 2.6),                 // at the bench, looking out
    timelineSpot: hq.at(1, -3.4),              // in front of the timeline wall
    shawSpot: hq.at(5.4, 3.55),                // Dr. Shaw, behind her desk (1.0 task 2)
    hayesSpot: hq.at(4.2, -1.6),               // Professor Hayes, by his reading table (1.0 task 2)
    techSpot: hq.at(-2.75, -4.25),             // the technician, on the far side of the control desk, facing its screens
    at: hq.at
  };
}
