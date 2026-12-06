// THE BUTTERFLY (D)EFFECT — entry point. Builds the scene, connects the parts and runs the game loop.
//
// Where things live:
//   config.ts        numbers to tweak (street size, speeds, camera)
//   scene.ts         engine, materials, lights, fog
//   areas.ts         what an "area" is (street, rooms): walls, furniture, camera limits, lighting
//   world.ts         the street: buildings, pavements, lamps, barricades, plaque (and merging static meshes)
//   rooms.ts         the recipe that builds indoor rooms (walls, doors, lamps, furniture, collisions)
//   interior.ts      the rooms themselves (newspaper office, lodging house, Red Lion), described as recipes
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
//   sound.ts         street murmur, footsteps, pub voices, door and journal sounds, SOUND button (made in code, no files)
import "./style.css";
import { Vector3 } from "@babylonjs/core";
import { createScene } from "./scene";
import { EYE_HEIGHT } from "./figure";
import type { Area } from "./areas";
import { buildStreet } from "./world";
import { buildGazetteOffice, buildLodgingHouse, buildRedLion } from "./interior";
import { createPlayer, createPlayerAnimator, movePlayer, keepPlayerInArea } from "./player";
import {
  createResident, createClerk, createLandlady, createHale, createBarman, createDocker, createGossip, animateIdlePerson,
  createCostermonger, createConstable, createMatchGirl, createSailor, createPatrol
} from "./people";
import { createThirdPersonCamera } from "./camera";
import { createControls } from "./controls";
import { createInteractions } from "./interactions";
import type { Obstacle } from "./areas";
import { FRONT_X } from "./config";
import {
  createWhitechapelInteractables, MISSION_TITLE, OBJECTIVES, CHAPTER_END, CHAPTER_END_TITLE, CHAPTER_END_TEXT, chapterComplete
} from "./story";
import { createJournal } from "./journal";
import { createStatsDisplay } from "./stats";
import { setupFullscreenButton } from "./fullscreen";
import { loadSave, writeSave, clearSave } from "./save";
import { createSound } from "./sound";
import {
  hideLoading, onObjectiveClick, fadeScreen, setLocation, showNotice, onNewGame, showChapterCard, hideChapterCard, onChapterCardClose
} from "./ui";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const { engine, scene, materials, lights, setAtmosphere } = createScene(canvas);
const sound = createSound();
const street = buildStreet(scene, materials);
const office = buildGazetteOffice(scene, materials);
const lodging = buildLodgingHouse(scene, materials);
const redLion = buildRedLion(scene, materials);
const allAreas = [street.area, office.area, lodging.hall.area, lodging.room.area, redLion.area];
const player = createPlayer(scene, materials);
const animatePlayer = createPlayerAnimator(player.rig);

// The resident looks across the street until you come near.
const resident = createResident(scene, materials, -3.2, 5, Math.PI / 2);
street.area.obstacles.push({ x: resident.root.position.x, z: resident.root.position.z, r: 0.4 });
// Thomas Pike, the clerk, stands at the back of the office looking towards the door.
const clerkSpot = office.at(3.2, 2.4);
const clerk = createClerk(scene, materials, clerkSpot.x, clerkSpot.z, -Math.PI / 2);
office.area.obstacles.push({ x: clerkSpot.x, z: clerkSpot.z, r: 0.4 });
// Mrs. Pell keeps watch in her hallway, by the stairs.
const pellSpot = lodging.hall.landladySpot;
const landlady = createLandlady(scene, materials, pellSpot.x, pellSpot.z, -Math.PI / 2);
lodging.hall.area.obstacles.push({ x: pellSpot.x, z: pellSpot.z, r: 0.4 });
// Hale waits in his room, but only if he wasn't warned off (see refreshStoryWorld below).
const haleSpot = lodging.room.haleSpot;
const hale = createHale(scene, materials, haleSpot.x, haleSpot.z, -Math.PI / 2);
const haleObstacle: Obstacle = { x: haleSpot.x, z: haleSpot.z, r: 0.4 };
// The Red Lion: Sam Oakley behind his bar (the counter keeps you out), a docker at a table, a woman at the bar.
const barman = createBarman(scene, materials, redLion.barmanSpot.x, redLion.barmanSpot.z, -Math.PI / 2);
const docker = createDocker(scene, materials, redLion.drinkerSpot.x, redLion.drinkerSpot.z, -Math.PI * 0.6);
const gossip = createGossip(scene, materials, redLion.gossipSpot.x, redLion.gossipSpot.z, Math.PI / 2);
for (const p of [docker, gossip]) redLion.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
// Street life: a costermonger by his barrow, an old sailor against the chandler's wall, Nell selling matches,
// and a constable walking his beat on the right-hand pavement.
const costermonger = createCostermonger(scene, materials, -6.2, -6.75, Math.PI / 2);
const sailor = createSailor(scene, materials, -6.85, 7.2, Math.PI / 2);
const nell = createMatchGirl(scene, materials, 6.35, -3.1, -Math.PI / 2); // her spot by the lamp
for (const p of [costermonger, sailor, nell]) street.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
const constable = createConstable(scene, materials, 6.3, 0, 0);
const constableObstacle: Obstacle = { x: 6.3, z: 0, r: 0.4 };
street.area.obstacles.push(constableObstacle);
const constableRounds = createPatrol(constable, { x: 6.3, z: 0 }, { x: 6.3, z: 10 }, constableObstacle);
// Stand street people on the ground under them (the pavements are a step up from the road).
for (const p of [resident, costermonger, sailor, nell, constable]) p.root.position.y = street.area.floorHeight(p.root.position.x, p.root.position.z);
const people = [resident, clerk, landlady, hale, barman, docker, gossip, costermonger, sailor, nell, constable];
// Each person belongs to a place and is only drawn while you're there. (Hale is handled by refreshStoryWorld.)
street.area.nodes.push(resident.root, costermonger.root, sailor.root, nell.root, constable.root);
office.area.nodes.push(clerk.root);
lodging.hall.area.nodes.push(landlady.root);
redLion.area.nodes.push(barman.root, docker.root, gossip.root);

const camera = createThirdPersonCamera(scene, canvas, player.root, player.parts);

// ---- Areas and doors ----
let currentArea: Area = street.area;
let travelling = false; // true during the fade through a door
function applyArea(area: Area) {
  // Lamps of the place you leave go off, lamps of the place you enter come on (any room, no list to update).
  for (const light of currentArea.lights) light.setEnabled(false);
  for (const light of area.lights) light.setEnabled(true);
  // Only the place you're in is drawn. The others are out of sight anyway, but drawing them costs time
  // (looking up the street, the camera used to draw every room as well, ~150 draw calls instead of ~50).
  for (const a of allAreas) for (const node of a.nodes) node.setEnabled(a === area);
  currentArea = area;
  refreshStoryWorld();
  sound.setOutdoors(area.sun, area === redLion.area); // the street murmur is muffled indoors; voices in the pub
  lights.ambient.intensity = area.ambient;
  lights.sun.setEnabled(area.sun);
  setAtmosphere(area.sun); // fog and cold sky outdoors, warm light and no fog indoors
  setLocation(area.location);
}
// Fade to black, move the player to the other side of the door, fade back in.
async function travel(area: Area, position: Vector3, facing: number) {
  if (travelling) return;
  travelling = true;
  sound.door();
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
const enterGazette = () => travel(office.area, office.entrance, office.entranceFacing); // walk in facing into the room
const leaveGazette = () => travel(street.area, outsideGazette, -Math.PI / 2);   // come out facing the street
const outsideLodging = new Vector3(-FRONT_X + 2.2, 0, street.lodgingDoor.z);
const enterLodging = () => travel(lodging.hall.area, lodging.hall.entrance, lodging.hall.entranceFacing);
const leaveLodging = () => travel(street.area, outsideLodging, Math.PI / 2);
const goUpstairs = () => travel(lodging.room.area, lodging.room.entrance, lodging.room.entranceFacing);
const goDownstairs = () => travel(lodging.hall.area, lodging.hall.fromUpstairs, lodging.hall.fromUpstairsFacing);
const outsideRedLion = new Vector3(-FRONT_X + 2.2, 0, street.redLionDoor.z);
const enterRedLion = () => travel(redLion.area, redLion.entrance, redLion.entranceFacing);
const leaveRedLion = () => travel(street.area, outsideRedLion, Math.PI / 2);

// People who are only there in some versions of the story. Hale is in his room only if you were honest with Pike.
function refreshStoryWorld() {
  const haleHere = journal.choiceOf("clerk") === "honest";
  hale.root.setEnabled(haleHere && currentArea === lodging.room.area); // drawn only when you're in his room
  const obstacles = lodging.room.area.obstacles;
  const index = obstacles.indexOf(haleObstacle);
  if (haleHere && index < 0) obstacles.push(haleObstacle);
  if (!haleHere && index >= 0) obstacles.splice(index, 1);
}

// The closing card for this chapter, shown once.
let chapterCardOpen = false;
function checkChapterEnd() {
  if (!chapterComplete(journal.hasFinished) || journal.hasFinished(CHAPTER_END)) return;
  journal.recordFinished(CHAPTER_END);
  chapterCardOpen = true;
  showChapterCard(CHAPTER_END_TITLE, CHAPTER_END_TEXT);
}
function closeChapterCard() {
  chapterCardOpen = false;
  hideChapterCard();
}
onChapterCardClose(closeChapterCard);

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
  landlady: landlady.root,
  hale: hale.root,
  lodgingDoor: street.lodgingDoor,
  lodgingExit: lodging.hall.exitDoor,
  stairsDoor: lodging.hall.stairsDoor,
  haleRoomExit: lodging.room.exitDoor,
  letterSpot: lodging.room.letterSpot,
  costermonger: costermonger.root,
  sailor: sailor.root,
  nell: nell.root,
  constable: constable.root,
  barman: barman.root,
  docker: docker.root,
  gossip: gossip.root,
  redLionDoor: street.redLionDoor,
  redLionExit: redLion.exitDoor,
  enterRedLion,
  leaveRedLion,
  enterGazette,
  leaveGazette,
  enterLodging,
  leaveLodging,
  goUpstairs,
  goDownstairs
});
// Things already read in an earlier visit are marked done (dimmed markers, "repeat" lines, no second clue).
for (const item of interactables) item.done = journal.hasFinished(item.id);
const interactions = createInteractions(scene, player.root, interactables, {
  finished: (item, clues) => {
    if (clues.length > 0) sound.journal();
    journal.recordFinished(item.id, clues);
    checkChapterEnd();
  },
  chose: (item, option) => { journal.recordChoice(item.id, option.id, option.decision); refreshStoryWorld(); },
  view: { choice: journal.choiceOf, has: journal.hasFinished }
});
refreshStoryWorld();

// The journal can't open in the middle of a conversation, and nothing else reacts while it (or the chapter card) is open.
const somethingOpen = () => journal.isOpen() || chapterCardOpen;
const toggleJournal = () => { if (!interactions.isBusy() && !travelling && !chapterCardOpen) journal.toggle(); };
onObjectiveClick(toggleJournal);
const controls = createControls({
  interact: () => {
    if (chapterCardOpen) closeChapterCard();
    else if (!journal.isOpen() && !travelling) interactions.interact();
  },
  journal: toggleJournal,
  back: () => { if (chapterCardOpen) closeChapterCard(); else if (journal.isOpen()) journal.close(); },
  choose: (number) => { if (!somethingOpen()) interactions.choose(number); }
});
const stats = createStatsDisplay(engine, scene);
setupFullscreenButton();
onNewGame(newGame);

// Start where you left off, or at the beginning of the street.
const savedArea = allAreas.find(a => a.name === saved?.area);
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

// Keep the 3D picture the same shape as the screen. On iPhones the "resize" event after turning the
// phone arrives before the page has its new size, so the picture kept the old (portrait) shape and
// looked squashed. Checking the canvas size every frame catches the change whenever it really happens.
let canvasW = 0, canvasH = 0;
function fitCanvas() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (w === canvasW && h === canvasH) return;
  canvasW = w; canvasH = h;
  engine.resize();
}

let last = performance.now();
const playerEyes = new Vector3(); // where the player's eyes are, so people can look them in the eye
engine.runRenderLoop(() => {
  fitCanvas();
  const now = performance.now();
  const dt = Math.min(0.04, (now - last) / 1000);
  last = now;
  const time = now / 1000;
  let speed = 0;
  if (!interactions.isBusy() && !somethingOpen() && !travelling) speed = movePlayer(player.root, controls.read(), camera, currentArea, dt);
  animatePlayer(speed, dt, time);
  sound.footsteps(speed, dt);
  playerEyes.set(player.root.position.x, player.root.position.y + EYE_HEIGHT * 1.05, player.root.position.z);
  people.forEach((person, i) => {
    const distance = Math.hypot(player.root.position.x - person.root.position.x, player.root.position.z - person.root.position.z);
    // each person on their own timing; the one you're talking to moves their mouth while their line is up
    animateIdlePerson(person, dt, time, distance < 3, i * 7, playerEyes, interactions.speaking(person.root, time));
  });
  // The constable stops when you're near him on the street (or talking to him), and walks on when you leave.
  const constableDistance = Math.hypot(player.root.position.x - constable.root.position.x, player.root.position.z - constable.root.position.z);
  constableRounds(dt, currentArea === street.area && constableDistance < 3);
  camera.update(dt, currentArea.camera);
  interactions.update(dt, time);
  sound.update();
  scene.render();
  stats.update(dt);
});
window.addEventListener("resize", fitCanvas);
hideLoading();
