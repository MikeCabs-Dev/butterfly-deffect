// The player character: how it looks, how it moves and how it bumps into things.
import { Scene, Vector3, TransformNode, Color3 } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Area } from "./areas";
import type { MoveInput } from "./controls";
import { clamp, turnTowards } from "./utils";
import { buildFigure, makeContactShadow, blinkAt, type Rig } from "./figure";
import { PLAYER_START_X, PLAYER_START_Z, PLAYER_START_FACING, PLAYER_RADIUS, WALK_SPEED, RUN_SPEED } from "./config";

export type Outfit = "1888" | "chronos" | "1889" | "1908" | "1912" | "1925" | "1905" | "44bc" | "1933";

// The traveller is built like everyone else (figure.ts).
// root = where the player is (moves and turns). visual = the visible body inside it, which bobs and leans.
export function createPlayer(scene: Scene, materials: Materials) {
  const root = new TransformNode("player", scene);
  const visual = new TransformNode("player visual", scene);
  visual.parent = root;
  // Two outfits, the same person. In 1888: a long dark coat, a top hat and a gold scarf (the scarf shows which way
  // they face). At Chronos HQ in 2048: the grey Chronos uniform, no hat.
  const face = { hair: new Color3(0.12, 0.09, 0.07), eyes: new Color3(0.25, 0.35, 0.45) };
  const period = buildFigure(scene, {
    name: "traveller", coat: materials.coat.diffuseColor, coatLength: "long", hat: "top",
    hatColour: materials.hat.diffuseColor, scarf: materials.gold.diffuseColor, ...face
  });
  const uniform = buildFigure(scene, {
    name: "traveller", coat: new Color3(0.33, 0.35, 0.38), coatLength: "short", trousers: new Color3(0.17, 0.18, 0.2),
    shirt: new Color3(0.86, 0.88, 0.91), buttons: new Color3(0.55, 0.8, 1), ...face
  });
  // Paris, spring 1889 (1.2): a lighter fawn coat, short, a pale waistcoat and a straw boater with the same gold scarf.
  const paris = buildFigure(scene, {
    name: "traveller", coat: new Color3(0.56, 0.48, 0.36), coatLength: "short", trousers: new Color3(0.3, 0.28, 0.25),
    shirt: new Color3(0.9, 0.88, 0.82), hat: "boater", hatColour: new Color3(0.82, 0.7, 0.45),
    scarf: materials.gold.diffuseColor, ...face
  });
  // Lisbon, autumn 1908 (1.5): a light grey suit, a dark waistcoat, a grey bowler, and the same gold scarf.
  const lisbon = buildFigure(scene, {
    name: "traveller", coat: new Color3(0.6, 0.6, 0.58), coatLength: "short", trousers: new Color3(0.48, 0.48, 0.46),
    shirt: new Color3(0.92, 0.9, 0.86), hat: "bowler", hatColour: new Color3(0.36, 0.36, 0.36),
    scarf: materials.gold.diffuseColor, ...face
  });
  // Venice, carnival 1912 (1.8): a long black cloak, a black top hat, a gold half-mask, and the gold scarf.
  const venice = buildFigure(scene, {
    name: "traveller", coat: new Color3(0.06, 0.06, 0.07), coatLength: "long", trousers: new Color3(0.1, 0.1, 0.11),
    shirt: new Color3(0.92, 0.9, 0.86), hat: "top", hatColour: new Color3(0.05, 0.05, 0.06),
    scarf: materials.gold.diffuseColor, mask: new Color3(0.86, 0.7, 0.32), ...face
  });
  venice.mesh.parent = visual;
  // New York, winter 1925 (1.11): a long charcoal overcoat, a grey fedora, and the gold scarf.
  const newYork = buildFigure(scene, {
    name: "traveller", coat: new Color3(0.2, 0.2, 0.22), coatLength: "long", trousers: new Color3(0.14, 0.14, 0.16),
    shirt: new Color3(0.92, 0.9, 0.86), hat: "fedora", hatColour: new Color3(0.32, 0.32, 0.34),
    scarf: materials.gold.diffuseColor, ...face
  });
  newYork.mesh.parent = visual;
  // (1.14) The Alps, summer 1905: a tweed walking jacket, breeches-brown trousers, a tweed cap, and the gold scarf.
  const alps = buildFigure(scene, {
    name: "traveller", coat: new Color3(0.42, 0.36, 0.26), coatLength: "short", trousers: new Color3(0.3, 0.24, 0.17),
    shirt: new Color3(0.93, 0.92, 0.88), hat: "cap", hatColour: new Color3(0.4, 0.35, 0.27),
    scarf: materials.gold.diffuseColor, ...face
  });
  alps.mesh.parent = visual;
  alps.mesh.setEnabled(false);
  // (1.17) Rome, March 44 BC: a knee-length off-white wool tunic with a red cloak over the shoulders, bare legs.
  const rome = buildFigure(scene, {
    name: "traveller", coat: new Color3(0.86, 0.82, 0.7), coatLength: "long", trousers: new Color3(0.82, 0.62, 0.5),
    shirt: new Color3(0.86, 0.82, 0.7), shawl: new Color3(0.6, 0.16, 0.12), hat: false, ...face
  });
  rome.mesh.parent = visual;
  rome.mesh.setEnabled(false);
  // (1.19) Berlin, January 1933: a long navy overcoat, a grey trilby, and the gold scarf against the cold.
  const berlin = buildFigure(scene, {
    name: "traveller", coat: new Color3(0.13, 0.15, 0.24), coatLength: "long", trousers: new Color3(0.16, 0.16, 0.18),
    shirt: new Color3(0.92, 0.9, 0.86), hat: "fedora", hatColour: new Color3(0.42, 0.42, 0.44),
    scarf: materials.gold.diffuseColor, ...face
  });
  berlin.mesh.parent = visual;
  berlin.mesh.setEnabled(false);
  newYork.mesh.setEnabled(false);
  venice.mesh.setEnabled(false);
  period.mesh.parent = visual;
  uniform.mesh.parent = visual;
  paris.mesh.parent = visual;
  lisbon.mesh.parent = visual;
  lisbon.mesh.setEnabled(false);
  uniform.mesh.setEnabled(false);
  paris.mesh.setEnabled(false);
  visual.scaling.setAll(1.05);
  makeContactShadow(scene, 1.0).parent = root; // stays on the ground while the body bobs
  root.position.set(PLAYER_START_X, 0, PLAYER_START_Z);
  root.rotation.y = PLAYER_START_FACING;
  // All the bodies move together, so changing clothes is just showing another one.
  const rig: Rig = { pose(p) { period.rig.pose(p); uniform.rig.pose(p); paris.rig.pose(p); lisbon.rig.pose(p); venice.rig.pose(p); newYork.rig.pose(p); alps.rig.pose(p); rome.rig.pose(p); berlin.rig.pose(p); } };
  let outfit: Outfit = "1888";
  function setOutfit(which: Outfit) {
    outfit = which;
    period.mesh.setEnabled(which === "1888");
    uniform.mesh.setEnabled(which === "chronos");
    paris.mesh.setEnabled(which === "1889");
    lisbon.mesh.setEnabled(which === "1908");
    venice.mesh.setEnabled(which === "1912");
    newYork.mesh.setEnabled(which === "1925");
    alps.mesh.setEnabled(which === "1905");
    rome.mesh.setEnabled(which === "44bc");
    berlin.mesh.setEnabled(which === "1933");
  }
  return { root, visual, rig, parts: [period.mesh, uniform.mesh, paris.mesh, lisbon.mesh, venice.mesh, newYork.mesh, alps.mesh, rome.mesh, berlin.mesh], setOutfit, outfit: () => outfit };
}

// The traveller's movement, made in code: legs stride and knees bend, arms swing, the hips rise with each step,
// a forward lean when running, and slow breathing when standing still. speed = how fast the player actually moved (m/s).
export function createPlayerAnimator(rig: Rig) {
  let phase = 0;     // where we are in the stride
  let amount = 0;    // 0 = standing, 1 = walking, more when running (eases in and out)
  let lean = 0;
  return function update(speed: number, dt: number, time: number) {
    const ease = Math.min(1, dt * 8);
    const run = clamp((speed - WALK_SPEED) / (RUN_SPEED - WALK_SPEED), 0, 1);
    amount += ((speed > 0.2 ? 1 + 0.45 * run : 0) - amount) * ease;
    lean += (run * 0.14 - lean) * ease;
    const stride = 1.5 + speed * 0.15; // metres per pair of steps: longer strides when running
    phase += (speed * dt / stride) * Math.PI * 2;
    rig.pose({
      walk: phase, walkAmount: amount,
      bob: Math.abs(Math.sin(phase)) * (0.03 + 0.04 * run) * Math.min(1, amount),
      sway: 0, lean: 0.02 * Math.min(1, amount) + lean, breathe: time, headYaw: 0, blink: blinkAt(time, 5)
    });
  };
}

// Ground directions relative to the camera, so "up" always means "forward on screen".
type CameraDirections = { forward(): Vector3; right(): Vector3 };

// Moves the player and returns how fast they actually moved (m/s), after bumping into things.
export function movePlayer(player: TransformNode, input: MoveInput, camera: CameraDirections, area: Area, dt: number) {
  let { x, y } = input;
  const magnitude = Math.hypot(x, y);
  if (magnitude <= 0.08 || dt <= 0) return 0;
  const startX = player.position.x, startZ = player.position.z;
  x /= Math.max(1, magnitude); y /= Math.max(1, magnitude);
  // A small joystick push walks slowly.
  const speed = input.run ? RUN_SPEED : WALK_SPEED * Math.max(0.35, Math.min(1, magnitude));
  const direction = camera.right().scale(x).add(camera.forward().scale(y));
  player.position.addInPlace(direction.scale(speed * dt));
  // Turn the character smoothly to face where they are walking.
  player.rotation.y = turnTowards(player.rotation.y, Math.atan2(direction.x, direction.z), Math.min(1, dt * 12));
  keepPlayerInArea(player, area);
  return Math.hypot(player.position.x - startX, player.position.z - startZ) / dt;
}

// Simple collisions: the area's walls form a rectangle the player stays inside, furniture blocks and
// round obstacles (lamp posts, people) push the player away, and the floor height is applied (e.g. pavements).
export function keepPlayerInArea(player: TransformNode, area: Area) {
  const p = player.position;
  p.x = clamp(p.x, area.walls.minX + PLAYER_RADIUS, area.walls.maxX - PLAYER_RADIUS);
  p.z = clamp(p.z, area.walls.minZ + PLAYER_RADIUS, area.walls.maxZ - PLAYER_RADIUS);
  for (const o of area.obstacles) {
    const dx = p.x - o.x, dz = p.z - o.z;
    const distance = Math.hypot(dx, dz);
    const minDistance = o.r + PLAYER_RADIUS;
    if (distance < minDistance && distance > 0.0001) {
      p.x = o.x + (dx / distance) * minDistance;
      p.z = o.z + (dz / distance) * minDistance;
    }
  }
  for (const b of area.blocks) {
    // Closest point of the block to the player; if it's nearer than the player's radius, push the player out.
    const cx = clamp(p.x, b.minX, b.maxX), cz = clamp(p.z, b.minZ, b.maxZ);
    const dx = p.x - cx, dz = p.z - cz;
    const distance = Math.hypot(dx, dz);
    if (distance >= PLAYER_RADIUS) continue;
    if (distance > 0.0001) {
      p.x = cx + (dx / distance) * PLAYER_RADIUS;
      p.z = cz + (dz / distance) * PLAYER_RADIUS;
    } else {
      // The centre is inside the block: leave by the nearest side.
      const exits = [b.minX - PLAYER_RADIUS - p.x, b.maxX + PLAYER_RADIUS - p.x, b.minZ - PLAYER_RADIUS - p.z, b.maxZ + PLAYER_RADIUS - p.z];
      const best = exits.reduce((a, c) => (Math.abs(c) < Math.abs(a) ? c : a));
      if (best === exits[0] || best === exits[1]) p.x += best; else p.z += best;
    }
  }
  p.y = area.floorHeight(p.x, p.z);
}
