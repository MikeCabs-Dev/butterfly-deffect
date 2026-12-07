// THE LEGACY's man on Cutter's Wharf (chapter two). He walks slowly along the quay, stopping at each end to look
// at the barges. Walking east, or standing at the east end, he can see the Mary Ellen; walking west, or at the west
// end, his back is to her. Hale (if he's on your side) can keep him talking, and Pip can make a racket for a while.
import { Vector3 } from "@babylonjs/core";
import type { Person } from "./people";

type Point = { x: number; z: number };
// Why he can't see the barge right now ("seen" = he can).
export type WatcherSight = "seen" | "back" | "hale" | "pip";

const SPEED = 0.9;        // metres per second: a slow, idle walk
const STRIDE = 1.2;       // metres per pair of steps
const PAUSE = 4;          // seconds he stands at each end
const SIGHT_ANGLE = 1.15; // he notices things within about 65° either side of where he faces
const SIGHT_RANGE = 16;   // metres

// Turns a person to face a point, smoothly.
function face(person: Person, x: number, z: number, dt: number) {
  const target = Math.atan2(x - person.root.position.x, z - person.root.position.z);
  let d = target - person.root.rotation.y;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  person.root.rotation.y += d * Math.min(1, dt * 4);
}

// One step of walking towards a point (with the stride animation). True once there.
export function walkTowards(person: Person, target: Point, dt: number, speed: number) {
  const pos = person.root.position;
  const dx = target.x - pos.x, dz = target.z - pos.z, d = Math.hypot(dx, dz);
  if (d < 0.05) return true;
  const step = Math.min(d, speed * dt);
  pos.x += (dx / d) * step; pos.z += (dz / d) * step;
  person.walk += (step / STRIDE) * Math.PI * 2;
  person.root.rotation.y = Math.atan2(dx, dz);
  return false;
}

// west / east = the two ends of his beat; westLook / eastLook = the points he looks at when he stops there.
export function createWatcherRounds(person: Person, obstacle: Point, ends: { west: Point; east: Point; westLook: Point; eastLook: Point }) {
  let heading: "east" | "west" = "east";
  let pausedFor = 0;
  let pipUntil = 0;              // time until which Pip's racket holds his attention
  let pip: Point | null = null;
  let hale: Person | null = null; // set while Hale is keeping him talking

  function update(dt: number, time: number, playerNear: boolean) {
    let moving = false;
    if (hale) {
      // With Hale: he goes to the west end and turns to talk to him (his back to the barges).
      if (!walkTowards(person, ends.west, dt, SPEED)) moving = true;
      else face(person, hale.root.position.x, hale.root.position.z, dt);
    } else if (pip && time < pipUntil) {
      face(person, pip.x, pip.z, dt); // stops and stares at the racket
    } else if (playerNear) {
      // stands still; turning to face you is done by the interactions (turnToFace)
    } else if (pausedFor > 0) {
      pausedFor -= dt;
      const look = heading === "east" ? ends.westLook : ends.eastLook; // the end he's just reached
      face(person, look.x, look.z, dt);
    } else {
      const target = heading === "east" ? ends.east : ends.west;
      if (walkTowards(person, target, dt, SPEED)) { heading = heading === "east" ? "west" : "east"; pausedFor = PAUSE; }
      else moving = true;
    }
    person.walkAmount += ((moving ? 1 : 0) - person.walkAmount) * Math.min(1, dt * 6);
    obstacle.x = person.root.position.x; obstacle.z = person.root.position.z;
  }

  // Can he see this point right now? (And if not, why not.)
  function sight(point: Point, time: number): WatcherSight {
    const pos = person.root.position;
    if (hale && Math.hypot(hale.root.position.x - pos.x, hale.root.position.z - pos.z) < 2) return "hale";
    if (pip && time < pipUntil) return "pip";
    const dx = point.x - pos.x, dz = point.z - pos.z;
    if (Math.hypot(dx, dz) > SIGHT_RANGE) return "back";
    let d = Math.atan2(dx, dz) - person.root.rotation.y;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    return Math.abs(d) < SIGHT_ANGLE ? "seen" : "back";
  }

  return {
    update,
    sight,
    distractWithPip: (at: Point, time: number, seconds: number) => { pip = at; pipUntil = time + seconds; },
    distractWithHale: (who: Person | null) => { hale = who; }, // null = Hale has gone
    position: (): Vector3 => person.root.position
  };
}
