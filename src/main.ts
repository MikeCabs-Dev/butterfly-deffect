// THE BUTTERFLY (D)EFFECT — entry point. Builds the scene, connects the parts and runs the game loop.
//
// Where things live:
//   config.ts        numbers to tweak (street size, speeds, camera)
//   scene.ts         engine, materials, lights, fog
//   areas.ts         what an "area" is (street, rooms): walls, furniture, camera limits, lighting
//   world.ts         the street: buildings, pavements, lamps, barricades, plaque (and merging static meshes)
//   interior.ts      the newspaper office room
//   player.ts        the player character, movement and collisions
//   people.ts        other people (NPCs)
//   camera.ts        third-person camera
//   controls.ts      keyboard, joystick and phone buttons
//   interactions.ts  markers and dialogue
//   story.ts         the mission, objectives, what people say and the clues
//   journal.ts       clues found, decisions, current objective, journal screen
//   save.ts          saving progress in the browser
//   ui.ts            on-screen panels
//   stats.ts         optional FPS counter (F key or ?fps)
//   fullscreen.ts    FULL SCREEN button
import "./style.css";
import { Vector3 } from "@babylonjs/core";
import { createScene } from "./scene";
import type { Area } from "./areas";
import { buildStreet } from "./world";
import { buildGazetteOffice } from "./interior";
import { createPlayer, createPlayerAnimator, movePlayer, keepPlayerInArea } from "./player";
import { createResident, createClerk, animateIdlePerson } from "./people";
import { createThirdPersonCamera } from "./camera";
import { createControls } from "./controls";
import { createInteractions } from "./interactions";
import { createWhitechapelInteractables, MISSION_TITLE, OBJECTIVES } from "./story";
import { createJournal } from "./journal";
import { createStatsDisplay } from "./stats";
import { setupFullscreenButton } from "./fullscreen";
import { loadSave, writeSave, clearSave } from "./save";
import { hideLoading, onObjectiveClick, fadeScreen, setLocation, showNotice, onNewGame } from "./ui";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const { engine, scene, materials, lights } = createScene(canvas);
const street = buildStreet(scene, materials);
const office = buildGazetteOffice(scene, materials);
const player = createPlayer(scene, materials);
const animatePlayer = createPlayerAnimator(player.visual, player.body);

// The resident looks across the street until you come near.
const resident = createResident(scene, materials, -3.2, 5, Math.PI / 2);
street.area.obstacles.push({ x: resident.root.position.x, z: resident.root.position.z, r: 0.4 });
// Thomas Pike, the clerk, stands at the back of the office looking towards the door.
const clerkSpot = office.at(3.2, 2.4);
const clerk = createClerk(scene, materials, clerkSpot.x, clerkSpot.z, -Math.PI / 2);
office.area.obstacles.push({ x: clerkSpot.x, z: clerkSpot.z, r: 0.4 });
const people = [resident, clerk];

const camera = createThirdPersonCamera(scene, canvas, player.root, player.parts);

// ---- Areas and doors ----
let currentArea: Area = street.area;
let travelling = false; // true during the fade through a door
function applyArea(area: Area) {
  currentArea = area;
  lights.ambient.intensity = area.ambient;
  lights.sun.setEnabled(area.sun);
  for (const light of [...street.area.lights, ...office.area.lights]) light.setEnabled(area.lights.includes(light));
  setLocation(area.location);
}
// Fade to black, move the player to the other side of the door, fade back in.
async function travel(area: Area, position: Vector3, facing: number) {
  if (travelling) return;
  travelling = true;
  await fadeScreen(true);
  applyArea(area);
  player.root.position.set(position.x, area.floorHeight(position.x, position.z), position.z);
  player.root.rotation.y = facing;
  camera.snapTo(facing); // camera behind the player, looking the same way
  await fadeScreen(false);
  travelling = false;
  saveGame();
}
// Coming out, you appear on the pavement edge, just outside the door's range (so it doesn't trigger again).
const outsideGazette = new Vector3(street.gazetteDoor.x - 2.2, 0, street.gazetteDoor.z);
const enterGazette = () => travel(office.area, office.entrance, Math.PI / 2);   // walk in facing into the room
const leaveGazette = () => travel(street.area, outsideGazette, -Math.PI / 2);   // come out facing the street

// ---- Saving ----
// Progress is saved in this browser whenever something is recorded in the journal, after going through a
// door, every few seconds (your position), and when the page is hidden or closed.
const saved = loadSave();
let resetting = false; // true while starting a new game, so nothing is saved again before the reload
function saveGame() {
  if (resetting || travelling) return;
  writeSave({
    ...journal.state(),
    area: currentArea.name,
    x: player.root.position.x, z: player.root.position.z,
    facing: player.root.rotation.y
  });
}
function newGame() {
  resetting = true;
  clearSave();
  window.location.reload();
}

// ---- Story, journal and controls ----
const journal = createJournal(MISSION_TITLE, OBJECTIVES, saved, saveGame);
const interactables = createWhitechapelInteractables({
  resident: resident.root,
  clerk: clerk.root,
  plaquePosition: street.plaquePosition,
  gazetteDoor: street.gazetteDoor,
  gazetteExit: office.exitDoor,
  editorNote: office.notePosition,
  enterGazette,
  leaveGazette
});
// Things already read in an earlier visit are marked done (dimmed markers, "repeat" lines, no second clue).
for (const item of interactables) item.done = journal.hasFinished(item.id);
const interactions = createInteractions(scene, player.root, interactables, {
  finished: (item, clue) => journal.recordFinished(item.id, clue),
  chose: (item, option) => journal.recordChoice(item.id, option.id, option.decision),
  choiceOf: journal.choiceOf
});

// The journal can't open in the middle of a conversation, and nothing else reacts while it's open.
const toggleJournal = () => { if (!interactions.isBusy() && !travelling) journal.toggle(); };
onObjectiveClick(toggleJournal);
const controls = createControls({
  interact: () => { if (!journal.isOpen() && !travelling) interactions.interact(); },
  journal: toggleJournal,
  back: () => { if (journal.isOpen()) journal.close(); },
  choose: (number) => { if (!journal.isOpen()) interactions.choose(number); }
});
const stats = createStatsDisplay(engine, scene);
setupFullscreenButton();
onNewGame(newGame);

// Start where you left off, or at the beginning of the street.
const savedArea = [street.area, office.area].find(a => a.name === saved?.area);
if (saved && savedArea) {
  applyArea(savedArea);
  player.root.position.set(saved.x, 0, saved.z);
  keepPlayerInArea(player.root, savedArea); // never start inside a wall, even if the room changed since
  player.root.rotation.y = saved.facing;
  camera.snapTo(saved.facing);
  if (saved.finished.length > 0) showNotice("WELCOME BACK", "Your investigation continues where you left it. To start again, open the journal and choose NEW GAME.");
} else {
  applyArea(street.area);
}
window.setInterval(saveGame, 3000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveGame(); });
window.addEventListener("pagehide", saveGame);

let last = performance.now();
engine.runRenderLoop(() => {
  const now = performance.now();
  const dt = Math.min(0.04, (now - last) / 1000);
  last = now;
  const time = now / 1000;
  let speed = 0;
  if (!interactions.isBusy() && !journal.isOpen() && !travelling) speed = movePlayer(player.root, controls.read(), camera, currentArea, dt);
  animatePlayer(speed, dt, time);
  people.forEach((person, i) => {
    const distance = Math.hypot(player.root.position.x - person.root.position.x, player.root.position.z - person.root.position.z);
    animateIdlePerson(person, dt, time, distance < 3, i * 7); // each person on their own timing
  });
  camera.update(dt, currentArea.camera);
  interactions.update(dt, time);
  scene.render();
  stats.update(dt);
});
window.addEventListener("resize", () => engine.resize());
hideLoading();
