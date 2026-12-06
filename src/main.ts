// THE BUTTERFLY (D)EFFECT — entry point. Builds the scene, connects the parts and runs the game loop.
//
// Where things live:
//   config.ts        numbers to tweak (street size, speeds, camera)
//   scene.ts         engine, materials, lights, fog
//   world.ts         the street: buildings, pavements, lamps, barricades, plaque
//   player.ts        the player character, movement and collisions
//   people.ts        other people (NPCs)
//   camera.ts        third-person camera
//   controls.ts      keyboard, joystick and phone buttons
//   interactions.ts  markers, dialogue and journal logic
//   story.ts         what people say and the clues
//   ui.ts            on-screen panels
//   stats.ts         optional FPS counter (F key or ?fps)
import "./style.css";
import { createScene } from "./scene";
import { buildStreet } from "./world";
import { createPlayer, movePlayer } from "./player";
import { createResident } from "./people";
import { createThirdPersonCamera } from "./camera";
import { createControls } from "./controls";
import { createInteractions } from "./interactions";
import { createWhitechapelInteractables } from "./story";
import { createStatsDisplay } from "./stats";
import { hideLoading } from "./ui";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const { engine, scene, materials } = createScene(canvas);
const { obstacles, plaquePosition } = buildStreet(scene, materials);
const player = createPlayer(scene, materials);

// The resident looks across the street until you come near.
const resident = createResident(scene, materials, -3.2, 5, Math.PI / 2);
obstacles.push({ x: resident.position.x, z: resident.position.z, r: 0.4 });

const camera = createThirdPersonCamera(scene, canvas, player.root, player.parts);
const interactions = createInteractions(scene, player.root, createWhitechapelInteractables(resident, plaquePosition));
const controls = createControls(() => interactions.interact());
const stats = createStatsDisplay(engine, scene);

let last = performance.now();
engine.runRenderLoop(() => {
  const now = performance.now();
  const dt = Math.min(0.04, (now - last) / 1000);
  last = now;
  if (!interactions.isBusy()) movePlayer(player.root, controls.read(), camera, obstacles, dt);
  camera.update(dt);
  interactions.update(dt, now / 1000);
  scene.render();
  stats.update(dt);
});
window.addEventListener("resize", () => engine.resize());
hideLoading();
