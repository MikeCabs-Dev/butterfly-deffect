// The player character: how it looks, how it moves and how it bumps into things.
import { Scene, Vector3, MeshBuilder, TransformNode } from "@babylonjs/core";
import type { Materials } from "./scene";
import type { Obstacle } from "./world";
import type { MoveInput } from "./controls";
import { clamp, turnTowards } from "./utils";
import {
  ROAD_HALF, FRONT_X, STREET_END, PAVEMENT_HEIGHT,
  PLAYER_START_X, PLAYER_START_Z, PLAYER_START_FACING, PLAYER_RADIUS, WALK_SPEED, RUN_SPEED
} from "./config";

// Stylized capsule body with separate head and hat.
// root = where the player is (moves and turns). visual = the visible body inside it, which bobs and leans.
export function createPlayer(scene: Scene, materials: Materials) {
  const root = new TransformNode("player", scene);
  const visual = new TransformNode("player visual", scene);
  visual.parent = root;
  const body = MeshBuilder.CreateCapsule("traveller body", { height: 1.55, radius: 0.38 }, scene);
  body.parent = visual; body.position.y = 0.92; body.material = materials.coat;
  const head = MeshBuilder.CreateSphere("traveller head", { diameter: 0.52, segments: 12 }, scene);
  head.parent = visual; head.position.y = 1.83; head.material = materials.skin;
  const hat = MeshBuilder.CreateCylinder("traveller hat", { height: 0.2, diameter: 0.68, tessellation: 12 }, scene);
  hat.parent = visual; hat.position.y = 2.12; hat.material = materials.hat;
  const brim = MeshBuilder.CreateCylinder("hat brim", { height: 0.07, diameter: 0.88, tessellation: 12 }, scene);
  brim.parent = visual; brim.position.y = 2.02; brim.material = materials.hat;
  // Front details so you can see which way the character faces (front = local +z).
  const scarf = MeshBuilder.CreateBox("traveller scarf", { width: 0.44, height: 0.16, depth: 0.14 }, scene);
  scarf.parent = visual; scarf.position.set(0, 1.5, 0.31); scarf.material = materials.gold;
  const nose = MeshBuilder.CreateSphere("traveller nose", { diameter: 0.1, segments: 6 }, scene);
  nose.parent = visual; nose.position.set(0, 1.82, 0.26); nose.material = materials.skin;
  root.position.set(PLAYER_START_X, 0, PLAYER_START_Z);
  root.rotation.y = PLAYER_START_FACING;
  return { root, visual, body, parts: [body, head, hat, brim, scarf, nose] };
}

// Simple life for the character, made in code (no skeleton): a bob and sway with each step, a forward lean
// when going fast, and slow breathing when standing still. speed = how fast the player actually moved (m/s).
const STRIDE = 1.4; // metres per pair of steps
export function createPlayerAnimator(visual: TransformNode, body: TransformNode) {
  let phase = 0;     // where we are in the step cycle
  let amount = 0;    // 0 = standing, 1 = full walking motion (eases in and out)
  let lean = 0;
  return function update(speed: number, dt: number, time: number) {
    const ease = Math.min(1, dt * 8);
    amount += ((speed > 0.2 ? 1 : 0) - amount) * ease;
    lean += (clamp(speed / RUN_SPEED, 0, 1) * 0.16 - lean) * ease;
    phase += (speed * dt / STRIDE) * Math.PI * 2;
    const bobHeight = clamp(speed * 0.014, 0.025, 0.09);
    visual.position.y = Math.abs(Math.sin(phase)) * bobHeight * amount;  // up on each step
    visual.rotation.z = Math.sin(phase) * 0.045 * amount;                // rock side to side
    visual.rotation.x = lean;                                            // lean forward when fast
    // Breathing: the chest rises and falls a little, mostly when standing.
    body.scaling.y = 1 + Math.sin(time * 2.1) * 0.014 * (1 - amount);
  };
}

// Ground directions relative to the camera, so "up" always means "forward on screen".
type CameraDirections = { forward(): Vector3; right(): Vector3 };

// Moves the player and returns how fast they actually moved (m/s), after bumping into things.
export function movePlayer(player: TransformNode, input: MoveInput, camera: CameraDirections, obstacles: Obstacle[], dt: number) {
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
  keepPlayerInStreet(player, obstacles);
  return Math.hypot(player.position.x - startX, player.position.z - startZ) / dt;
}

// Simple collisions: the building fronts and the barricades form a rectangle the player stays inside,
// and round obstacles (lamp posts, the resident) push the player away.
function keepPlayerInStreet(player: TransformNode, obstacles: Obstacle[]) {
  const p = player.position;
  const limitX = FRONT_X - PLAYER_RADIUS;
  const limitZ = STREET_END - 0.1 - PLAYER_RADIUS;
  p.x = clamp(p.x, -limitX, limitX);
  p.z = clamp(p.z, -limitZ, limitZ);
  for (const o of obstacles) {
    const dx = p.x - o.x, dz = p.z - o.z;
    const distance = Math.hypot(dx, dz);
    const minDistance = o.r + PLAYER_RADIUS;
    if (distance < minDistance && distance > 0.0001) {
      p.x = o.x + (dx / distance) * minDistance;
      p.z = o.z + (dz / distance) * minDistance;
    }
  }
  // Step up onto the pavement.
  p.y = Math.abs(p.x) > ROAD_HALF ? PAVEMENT_HEIGHT : 0;
}
