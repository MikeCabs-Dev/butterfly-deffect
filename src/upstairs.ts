// Upstairs at Chronos, London, 2048 (Prototype 1.8): the Board floor, above the hall. The fourth mission begins here.
//   - you come up in the lift, through a steel door in the west wall;
//   - along the north side, four glass offices: Ms. Vale (Operations), Mr. Penrose (Finance), Dr. Kade (Research),
//     and a fourth with its nameplate taken down;
//   - in the middle, the long boardroom table; on the east wall, the Board's seal in its glass case, with its log;
//   - the whole south wall is glass: London at night, from much higher up than the hall.
// All of it made up.
import { Scene, Vector3, MeshBuilder, StandardMaterial, Color3, DynamicTexture } from "@babylonjs/core";
import type { Materials } from "./scene";
import { buildRoom } from "./rooms";

export function buildUpstairs(scene: Scene, materials: Materials) {
  // Glass for the offices: pale, faintly blue, see-through.
  const glass = new StandardMaterial("board glass", scene);
  glass.diffuseColor = new Color3(0.6, 0.75, 0.85); glass.alpha = 0.16; glass.backFaceCulling = false;
  glass.specularColor = new Color3(0.6, 0.7, 0.8);
  const carpet = new StandardMaterial("board carpet", scene);
  carpet.diffuseColor = new Color3(0.24, 0.25, 0.3); carpet.specularColor = new Color3(0.02, 0.02, 0.02);
  const walnut = new StandardMaterial("board table", scene);
  walnut.diffuseColor = new Color3(0.24, 0.15, 0.1); walnut.specularColor = new Color3(0.35, 0.3, 0.25);
  const leather = new StandardMaterial("board chairs", scene);
  leather.diffuseColor = new Color3(0.16, 0.15, 0.15); leather.specularColor = new Color3(0.2, 0.2, 0.2);
  const red = new StandardMaterial("carnival red", scene);
  red.diffuseColor = new Color3(0.62, 0.1, 0.12); red.emissiveColor = new Color3(0.12, 0.02, 0.02);
  // The nameplates by the office doors (the fourth has none: just two screw holes).
  const plate = (text: string) => {
    const t = new DynamicTexture(`nameplate ${text}`, { width: 256, height: 64 }, scene, true);
    const c = t.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#1a1f26"; c.fillRect(0, 0, 256, 64);
    c.fillStyle = "#cfe6ff"; c.textAlign = "center";
    c.font = "bold 26px Arial, sans-serif"; c.fillText(text.split("·")[0].trim(), 128, 30);
    c.font = "18px Arial, sans-serif"; c.fillText(text.split("·")[1]?.trim() ?? "", 128, 54);
    t.update();
    const m = new StandardMaterial(`nameplate ${text}`, scene);
    m.diffuseTexture = t; m.emissiveColor = new Color3(0.5, 0.55, 0.6); m.specularColor = new Color3(0, 0, 0);
    return m;
  };
  const plates = [plate("I. VALE · OPERATIONS"), plate("A. PENROSE · FINANCE"), plate("L. KADE · RESEARCH")];

  const OFFICES = [-5, -1, 3, 7];      // the middle of each office along x
  const FRONT = 2.4;                   // the glass fronts of the offices (they run back to the north wall)
  const room = buildRoom(scene, materials, {
    name: "board floor",
    location: "CHRONOS · THE BOARD FLOOR · 2048",
    origin: { x: 330, z: 100 },
    width: 18, depth: 11, height: 3.6,
    floor: carpet, walls: materials.hqPanel, ceiling: materials.hqCeiling,
    doors: [{ side: "west", along: -1.2, material: materials.steel, arriveDistance: 2.4 }], // the lift
    lamps: [{ x: -5, z: -1, intensity: 0.95, panel: true }, { x: 1, z: -1.5, intensity: 1.0, panel: true }, { x: 6, z: -1, intensity: 0.95, panel: true },
      { x: -1, z: 4, intensity: 0.7, panel: true }, { x: 7, z: 4, intensity: 0.6, panel: true }],
    ambient: 0.56,
    cold: true,
    furnish: ({ box, block, add, at, materials: m, halfWidth: W, halfDepth: D, height: H }) => {
      // A strip of light along the foot of the walls, steel trim at the top.
      for (const [x, z, w, d] of [[0, -D + 0.03, 2 * W, 0.04], [-W + 0.03, 0, 0.04, 2 * D], [W - 0.03, 0, 0.04, 2 * D]] as const) {
        box("floor light strip", x, 0.05, z, w, 0.04, d, m.glow);
        box("ceiling trim", x, H - 0.06, z, w, 0.12, d, m.steel);
      }

      // ---- The glass offices along the north side ----
      const front = FRONT, depth = D - front;
      box("office row floor light", 0, 0.05, front, 2 * W, 0.03, 0.06, m.glow);
      // The front glass, with a doorway in the middle of each office.
      for (const ox of OFFICES) {
        for (const side of [-1, 1]) {
          const x0 = ox + side * 0.6, x1 = ox + side * 2;
          box("office glass", (x0 + x1) / 2, H / 2, front, Math.abs(x1 - x0), H, 0.04, glass);
          block(Math.min(x0, x1), Math.max(x0, x1), front - 0.1, front + 0.1);
        }
        box("office door frame", ox, H - 0.6, front, 1.2, 0.08, 0.08, m.steel);
        // A desk, a chair, a screen, a shelf.
        box("office desk", ox, 0.74, D - 1.1, 2.2, 0.06, 0.9, walnut, { solid: true });
        box("office desk leg", ox, 0.37, D - 1.1, 2.0, 0.7, 0.7, m.steel);
        box("office screen", ox + 0.3, 1.05, D - 1.35, 0.7, 0.42, 0.03, m.screen);
        box("office chair seat", ox, 0.48, D - 0.45, 0.52, 0.1, 0.48, leather); box("office chair back", ox, 0.85, D - 0.22, 0.52, 0.62, 0.07, leather);
        box("office shelf", ox - 1.5, 1.4, D - 0.2, 0.9, 2.2, 0.35, m.steel, { solid: true });
      }
      // The walls between the offices (glass too, with a steel post at each corner).
      for (const x of [-7, -3, 1, 5, 9]) {
        if (x < W) box("office side glass", x, H / 2, front + depth / 2, 0.04, H, depth, glass);
        block(x - 0.1, x + 0.1, front, D);
        box("office post", Math.min(x, W - 0.05), H / 2, front, 0.08, H, 0.08, m.steel);
      }
      block(-W, -7, front, D); // the end beside the first office is wall
      // The nameplates by the doors (the fourth one taken down: two screw holes).
      OFFICES.slice(0, 3).forEach((ox, i) => {
        const p = MeshBuilder.CreatePlane("nameplate", { width: 0.56, height: 0.14 }, scene);
        p.position = at(ox - 0.95, front - 0.03).add(new Vector3(0, 1.55, 0)); p.rotation.y = Math.PI; p.material = plates[i]; add(p);
      });
      for (const dx of [-0.2, 0.2]) box("screw hole", OFFICES[3] - 0.95 + dx, 1.55, front - 0.03, 0.02, 0.02, 0.01, m.hat);
      // In the fourth office, on the empty desk: a carnival mask, red and gold, on its own.
      box("carnival mask", OFFICES[3] - 0.4, 0.8, D - 1.0, 0.22, 0.05, 0.12, red);
      box("carnival ribbon", OFFICES[3] - 0.15, 0.78, D - 1.0, 0.3, 0.01, 0.02, m.gold);
      // Kade's office has a whiteboard of sums; Penrose's a cabinet; Vale's is bare.
      box("whiteboard", OFFICES[2], 1.7, D - 0.04, 1.6, 0.9, 0.02, m.paper);
      box("cabinet", OFFICES[1] + 1.3, 0.6, D - 0.35, 0.8, 1.2, 0.5, walnut, { solid: true });

      // ---- The boardroom table in the middle ----
      box("board table", 0.5, 0.76, -1.6, 7, 0.08, 1.6, walnut);
      box("board table base", 0.5, 0.36, -1.6, 6, 0.72, 0.6, m.steel);
      block(-3.1, 4.1, -2.5, -0.7);
      for (let x = -2.2; x <= 3.2; x += 1.35) for (const z of [-2.75, -0.45]) {
        box("board chair seat", x, 0.48, z, 0.52, 0.1, 0.48, leather);
        box("board chair back", x, 0.85, z + (z < -1.6 ? -0.22 : 0.22), 0.52, 0.62, 0.07, leather);
        box("board chair stem", x, 0.22, z, 0.08, 0.44, 0.08, m.steel);
      }
      for (let x = -2.2; x <= 3.2; x += 1.35) box("table screen", x, 0.82, -1.6, 0.36, 0.02, 0.24, m.screen);
      box("chair at the head", 4.6, 0.48, -1.6, 0.56, 0.1, 0.52, leather); box("chair at the head back", 4.88, 0.95, -1.6, 0.07, 0.85, 0.56, leather);

      // ---- The Board's seal (east wall) in its glass case, and its log beside it ----
      box("seal plinth", W - 0.6, 0.5, -2.6, 0.7, 1.0, 0.7, m.steel, { solid: true });
      box("seal case", W - 0.6, 1.3, -2.6, 0.6, 0.6, 0.6, glass);
      const seal = MeshBuilder.CreateCylinder("the board's seal", { height: 0.08, diameter: 0.34, tessellation: 28 }, scene);
      seal.position = at(W - 0.6, -2.6).add(new Vector3(0, 1.2, 0)); seal.material = m.gold; add(seal);
      const sealRing = MeshBuilder.CreateTorus("seal ring", { diameter: 0.3, thickness: 0.02, tessellation: 24 }, scene);
      sealRing.position = at(W - 0.6, -2.6).add(new Vector3(0, 1.25, 0)); sealRing.material = m.glow; add(sealRing);
      box("seal log screen", W - 0.04, 1.4, -1.2, 0.03, 0.7, 1.0, m.screen);
      box("seal log glow", W - 0.05, 1.4, -1.2, 0.02, 0.5, 0.8, m.glow);

      // ---- The records terminal, by the window at the west end ----
      box("records desk", -W + 1.2, 0.5, -D + 1.4, 1.6, 1.0, 0.7, m.steel, { solid: true });
      box("records screen", -W + 1.2, 1.3, -D + 1.6, 1.1, 0.6, 0.03, m.screen);
      box("records glow", -W + 1.2, 1.3, -D + 1.58, 0.9, 0.42, 0.01, m.glow);

      // ---- The south wall is all glass: London at night, from high up ----
      const wB = 0.5, wT = 3.3;
      box("board window", 0, (wB + wT) / 2, -D + 0.02, 2 * W - 1, wT - wB, 0.02, m.nightGlass);
      const towers = [-7.6, -6.4, -5.1, -4.0, -2.6, -1.3, 0, 1.2, 2.5, 3.7, 4.9, 6.2, 7.5];
      towers.forEach((tx, i) => {
        const th = 0.5 + ((i * 7) % 5) * 0.28, tw = 0.45 + (i % 3) * 0.12;
        box("skyline tower", tx, wB + th / 2, -D + 0.035, tw, th, 0.01, m.hat);
        for (let k = 0; k < Math.floor(th / 0.22); k++) if ((i + k) % 3 !== 0) {
          box("skyline lights", tx + ((k % 2) - 0.5) * tw * 0.4, wB + 0.14 + k * 0.22, -D + 0.045, 0.05, 0.035, 0.01, (i + k) % 4 === 0 ? m.lamp : m.glow);
        }
      });
      for (let i = 0; i <= 8; i++) box("window mullion", -W + 0.5 + i * ((2 * W - 1) / 8), (wB + wT) / 2, -D + 0.06, 0.07, wT - wB, 0.05, m.steel);
      box("window sill", 0, wB - 0.04, -D + 0.15, 2 * W - 0.8, 0.08, 0.3, m.steel);
      // A low sofa by the window, and a plant.
      box("sofa", 2, 0.3, -D + 0.9, 2.4, 0.6, 0.8, leather, { solid: true });
      box("plant pot", -4.5, 0.35, -D + 0.8, 0.5, 0.7, 0.5, m.steel, { solid: true });
      const leaves = MeshBuilder.CreateSphere("plant", { diameter: 1.1, segments: 6 }, scene);
      leaves.position = at(-4.5, -D + 0.8).add(new Vector3(0, 1.15, 0)); leaves.material = m.shawl; add(leaves);
    }
  });
  const lift = room.doors[0];
  return {
    area: room.area,
    arrival: lift.arrive, arrivalFacing: lift.facing,  // out of the lift, facing into the floor
    liftDoor: lift.use,                                // the lift back down to the hall
    valeSpot: room.at(OFFICES[0] + 0.3, 3.6),           // Ms. Vale, in her office
    penroseSpot: room.at(-1.6, -4.2),                   // Mr. Penrose, at the window
    kadeSpot: room.at(5.2, -0.9),                       // Dr. Kade, at the head of the table
    sealLog: room.at(8.1, -1.2),                        // the seal's log, on the east wall
    recordsSpot: room.at(-7.8, -3.4),                   // the records terminal, by the window
    maskSpot: room.at(OFFICES[3] - 0.4, 3.4),           // the fourth office: the mask on the empty desk
    tableSpot: room.at(0.5, -0.05)                      // beside the boardroom table (the choice)
  };
}
