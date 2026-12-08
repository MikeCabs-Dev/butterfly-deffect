// Third-person camera: orbits around the player. Drag with the mouse (PC) or a finger (phone) to turn it,
// and use the mouse wheel to zoom.
import { Scene, Vector3, FreeCamera, Mesh, TransformNode } from "@babylonjs/core";
import { clamp } from "./utils";
import type { Rect } from "./areas";
import {
  CAMERA_START_YAW, CAMERA_START_PITCH, CAMERA_START_DISTANCE, CAMERA_ZOOM_MIN, CAMERA_ZOOM_MAX,
  CAMERA_HEIGHT, CAMERA_MIN_DISTANCE, CAMERA_FOV
} from "./config";

export function createThirdPersonCamera(scene: Scene, canvas: HTMLCanvasElement, player: TransformNode, playerParts: Mesh[]) {
  let yaw = CAMERA_START_YAW;
  let pitch = CAMERA_START_PITCH;
  let distance = CAMERA_START_DISTANCE;
  const target = player.position.add(new Vector3(0, CAMERA_HEIGHT, 0));
  const camera = new FreeCamera("third person camera", Vector3.Zero(), scene);
  camera.fov = CAMERA_FOV;
  camera.minZ = 0.1;
  camera.maxZ = 150;
  scene.activeCamera = camera;

  // Ground directions relative to the camera ("forward on screen" and "right on screen").
  const forward = () => new Vector3(Math.sin(yaw), 0, Math.cos(yaw));
  const right = () => new Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

  // One finger (or the mouse) dragging on the screen turns the camera. Two fingers pinch to zoom.
  // Touches on the joystick or buttons never reach the canvas, so they don't count here.
  const pointers = new Map<number, { x: number; y: number }>(); // every finger/mouse currently down on the canvas
  let dragPointer: number | null = null;   // the one that turns the camera
  let dragX = 0, dragY = 0;
  let pinchStartGap = 0, pinchStartDistance = 0;
  const fingerGap = () => {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };
  const startDrag = (id: number) => {
    const p = pointers.get(id)!;
    dragPointer = id; dragX = p.x; dragY = p.y;
  };

  canvas.addEventListener("pointerdown", (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { canvas.setPointerCapture(e.pointerId); } catch { /* not every pointer can be captured */ }
    if (pointers.size === 1) startDrag(e.pointerId);
    else if (pointers.size === 2) {
      // Second finger down: stop turning, start pinching.
      dragPointer = null;
      pinchStartGap = Math.max(1, fingerGap());
      pinchStartDistance = distance;
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    p.x = e.clientX; p.y = e.clientY;
    if (pointers.size >= 2) {
      // Fingers apart = zoom in (camera closer), fingers together = zoom out.
      distance = clamp(pinchStartDistance * pinchStartGap / Math.max(1, fingerGap()), CAMERA_ZOOM_MIN, CAMERA_ZOOM_MAX);
    } else if (e.pointerId === dragPointer) {
      const sensitivity = e.pointerType === "touch" ? 0.008 : 0.005;
      yaw += (e.clientX - dragX) * sensitivity;
      pitch = clamp(pitch + (e.clientY - dragY) * sensitivity, 0.05, 1.2);
      dragX = e.clientX; dragY = e.clientY;
    }
  });
  const endPointer = (e: PointerEvent) => {
    pointers.delete(e.pointerId);
    if (e.pointerId === dragPointer) dragPointer = null;
    // After a pinch, the finger left on the screen carries on turning the camera from where it is (no jump).
    if (pointers.size === 1 && dragPointer === null) startDrag([...pointers.keys()][0]);
  };
  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);
  canvas.addEventListener("wheel", (e) => {
    distance = clamp(distance + e.deltaY * 0.005, CAMERA_ZOOM_MIN, CAMERA_ZOOM_MAX);
    e.preventDefault();
  }, { passive: false });
  // If the window loses focus, forget all fingers.
  window.addEventListener("blur", () => { pointers.clear(); dragPointer = null; });

  // How much of the offset fits before hitting a limit (1 = all of it).
  const fit = (from: number, offset: number, min: number, max: number) => {
    if (offset > 0 && from + offset > max) return (max - from) / offset;
    if (offset < 0 && from + offset < min) return (min - from) / offset;
    return 1;
  };

  // bounds = the box the camera must stay inside (the current area's walls and ceiling).
  function update(dt: number, bounds: Rect & { maxY: number }) {
    // The look-at point glides after the player; rotation follows your drag instantly.
    const wanted = player.position.add(new Vector3(0, CAMERA_HEIGHT, 0));
    target.copyFrom(Vector3.Lerp(target, wanted, Math.min(1, dt * 10)));
    const f = forward();
    const horizontal = distance * Math.cos(pitch);
    let offsetX = -f.x * horizontal;
    let offsetY = distance * Math.sin(pitch);
    let offsetZ = -f.z * horizontal;
    // Never let the camera end up behind a wall, past a barricade or above a ceiling:
    // if there isn't room behind the player, it slides in closer (over the shoulder).
    let scale = Math.min(
      fit(target.x, offsetX, bounds.minX, bounds.maxX),
      fit(target.z, offsetZ, bounds.minZ, bounds.maxZ),
      fit(target.y, offsetY, -Infinity, bounds.maxY)
    );
    scale = Math.max(CAMERA_MIN_DISTANCE / distance, scale);
    offsetX *= scale; offsetY *= scale; offsetZ *= scale;
    // When the camera is very close, make the character see-through so they don't block the view.
    const visibility = clamp((distance * scale - 0.9) / 0.9, 0.25, 1); // solid from 1.8 m, faint at 1.2 m
    for (const part of playerParts) part.visibility = visibility;
    camera.position.set(target.x + offsetX, target.y + offsetY, target.z + offsetZ);
    camera.setTarget(target);
  }

  // Jump straight to the player (after going through a door), looking in the given direction.
  // newPitch (optional): also tilt the camera, e.g. low and looking up the avenue at the tower when you arrive in Paris.
  function snapTo(newYaw: number, newPitch?: number) {
    yaw = newYaw;
    if (newPitch !== undefined) pitch = clamp(newPitch, 0.05, 1.2);
    target.copyFrom(player.position.add(new Vector3(0, CAMERA_HEIGHT, 0)));
    pointers.clear(); dragPointer = null;
  }

  // How far away things are still drawn (m). 150 everywhere, except on the tower (1.3), where Paris is far below.
  const setViewDistance = (metres: number) => { camera.maxZ = metres; };

  return { forward, right, update, snapTo, setViewDistance };
}
