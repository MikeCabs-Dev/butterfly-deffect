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
//   story.ts         the mission, objectives, what people say and the clues
//   journal.ts       clues found, current objective, journal screen
//   ui.ts            on-screen panels
//   stats.ts         optional FPS counter (F key or ?fps)
//   fullscreen.ts    FULL SCREEN button
import "./style.css";
import { createScene } from "./scene";
import { buildStreet } from "./world";
import { createPlayer, createPlayerAnimator, movePlayer } from "./player";
import { createResident, animateIdlePerson } from "./people";
import { createThirdPersonCamera } from "./camera";
import { createControls } from "./controls";
import { createInteractions } from "./interactions";
import { createWhitechapelInteractables, MISSION_TITLE, OBJECTIVES } from "./story";
import { createJournal } from "./journal";
import { createStatsDisplay } from "./stats";
import { setupFullscreenButton } from "./fullscreen";
import { hideLoading, onObjectiveClick } from "./ui";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const { engine, scene, materials } = createScene(canvas);
const { obstacles, plaquePosition } = buildStreet(scene, materials);
const player = createPlayer(scene, materials);
const animatePlayer = createPlayerAnimator(player.visual, player.body);

// The resident looks across the street until you come near.
const resident = createResident(scene, materials, -3.2, 5, Math.PI / 2);
obstacles.push({ x: resident.root.position.x, z: resident.root.position.z, r: 0.4 });

const camera = createThirdPersonCamera(scene, canvas, player.root, player.parts);
const journal = createJournal(MISSION_TITLE, OBJECTIVES);
const interactions = createInteractions(scene, player.root, createWhitechapelInteractables(resident.root, plaquePosition),
  (item) => journal.recordFinished(item.id, item.clue));

// The journal can't open in the middle of a conversation, and nothing else reacts while it's open.
const toggleJournal = () => { if (!interactions.isBusy()) journal.toggle(); };
onObjectiveClick(toggleJournal);
const controls = createControls({
  interact: () => { if (!journal.isOpen()) interactions.interact(); },
  journal: toggleJournal,
  back: () => { if (journal.isOpen()) journal.close(); }
});
const stats = createStatsDisplay(engine, scene);
setupFullscreenButton();

let last = performance.now();
engine.runRenderLoop(() => {
  const now = performance.now();
  const dt = Math.min(0.04, (now - last) / 1000);
  last = now;
  const time = now / 1000;
  let speed = 0;
  if (!interactions.isBusy() && !journal.isOpen()) speed = movePlayer(player.root, controls.read(), camera, obstacles, dt);
  animatePlayer(speed, dt, time);
  const residentDistance = Math.hypot(player.root.position.x - resident.root.position.x, player.root.position.z - resident.root.position.z);
  animateIdlePerson(resident, dt, time, residentDistance < 3);
  camera.update(dt);
  interactions.update(dt, time);
  scene.render();
  stats.update(dt);
});
window.addEventListener("resize", () => engine.resize());
hideLoading();
