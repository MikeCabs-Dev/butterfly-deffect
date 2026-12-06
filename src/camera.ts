// Third-person camera: orbits around the player. Drag with the mouse (PC) or a finger (phone) to turn it,
// and use the mouse wheel to zoom.
import { Scene, Vector3, FreeCamera, Mesh, TransformNode } from "@babylonjs/core";
import { clamp } from "./utils";
import {
  FRONT_X, STREET_END,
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

  // Drag to rotate the camera. Touches on the joystick or buttons never reach the canvas,
  // so on a phone any free finger on the screen turns the camera.
  let dragPointer: number | null = null;
  let dragX = 0, dragY = 0;
  canvas.addEventListener("pointerdown", (e) => {
    if (dragPointer !== null) return;
    dragPointer = e.pointerId; dragX = e.clientX; dragY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerId !== dragPointer) return;
    const sensitivity = e.pointerType === "touch" ? 0.008 : 0.005;
    yaw += (e.clientX - dragX) * sensitivity;
    pitch = clamp(pitch + (e.clientY - dragY) * sensitivity, 0.05, 1.2);
    dragX = e.clientX; dragY = e.clientY;
  });
  const endDrag = (e: PointerEvent) => { if (e.pointerId === dragPointer) dragPointer = null; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("wheel", (e) => {
    distance = clamp(distance + e.deltaY * 0.005, CAMERA_ZOOM_MIN, CAMERA_ZOOM_MAX);
    e.preventDefault();
  }, { passive: false });
  // If the window loses focus, stop dragging.
  window.addEventListener("blur", () => { dragPointer = null; });

  function update(dt: number) {
    // The look-at point glides after the player; rotation follows your drag instantly.
    const wanted = player.position.add(new Vector3(0, CAMERA_HEIGHT, 0));
    target.copyFrom(Vector3.Lerp(target, wanted, Math.min(1, dt * 10)));
    const f = forward();
    const horizontal = distance * Math.cos(pitch);
    let offsetX = -f.x * horizontal;
    let offsetY = distance * Math.sin(pitch);
    let offsetZ = -f.z * horizontal;
    // Never let the camera end up behind a building front or past a barricade:
    // if there isn't room behind the player, it slides in closer (over the shoulder).
    let scale = 1;
    const wallX = FRONT_X - 0.3;
    const endZ = STREET_END - 0.3;
    if (Math.abs(target.x + offsetX) > wallX) scale = Math.min(scale, (Math.sign(offsetX) * wallX - target.x) / offsetX);
    if (Math.abs(target.z + offsetZ) > endZ) scale = Math.min(scale, (Math.sign(offsetZ) * endZ - target.z) / offsetZ);
    scale = Math.max(CAMERA_MIN_DISTANCE / distance, scale);
    offsetX *= scale; offsetY *= scale; offsetZ *= scale;
    // When the camera is very close, make the character see-through so they don't block the view.
    const visibility = clamp((distance * scale - CAMERA_MIN_DISTANCE) / 1.8, 0.25, 1);
    for (const part of playerParts) part.visibility = visibility;
    camera.position.set(target.x + offsetX, target.y + offsetY, target.z + offsetZ);
    camera.setTarget(target);
  }

  return { forward, right, update };
}
