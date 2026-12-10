// THE BUTTERFLY (D)EFFECT — entry point. Builds the scene, connects the parts and runs the game loop.
//
// Where things live:
//   config.ts        numbers to tweak (street size, speeds, camera)
//   scene.ts         engine, materials, lights, fog
//   areas.ts         what an "area" is (street, rooms): walls, furniture, camera limits, lighting
//   world.ts         the street: buildings, pavements, lamps, barricades, plaque (and merging static meshes)
//   rooms.ts         the recipe that builds indoor rooms (walls, doors, lamps, furniture, collisions)
//   interior.ts      the rooms themselves (newspaper office, lodging house, Red Lion), described as recipes
//   wharf.ts         Cutter's Wharf by the river (chapter two); its pub, the Lantern & Oar, is in interior.ts
//   chronos.ts       Chronos HQ, London, 2048: the hub, the ring and the timeline wall
//   paris.ts         Paris, May 1889: the Champ de Mars, the tower, and inside the Société's pavilion (mission two)
//   paris-tower.ts   Paris, chapter two: Céleste's room, and the tower's first floor at night
//   paris-story.ts   mission two's objectives, people and clues (story.ts has mission one)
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
import { Vector3, MeshBuilder } from "@babylonjs/core";
import { createScene } from "./scene";
import { EYE_HEIGHT } from "./figure";
import type { Area } from "./areas";
import { buildStreet } from "./world";
import { buildGazetteOffice, buildLodgingHouse, buildRedLion, buildLanternAndOar, buildHouseKitchen, buildTopRoom } from "./interior";
import { buildWharf } from "./wharf";
import { buildChronosHQ } from "./chronos";
import { buildParis } from "./paris";
import { buildCelesteRoom, buildTowerDeck, buildTowerTop } from "./paris-tower";
import {
  createParisInteractables, PARIS_OBJECTIVES, PARIS_ARRIVED, PARIS_MISSION_TITLE, PARIS_CHAPTER_END, PARIS_CHAPTER_END_TITLE,
  parisChapterComplete, parisChapterEndText, parisDecisions,
  parisNight, greyOnYourTrail, PARIS_CHAPTER_TWO_END, PARIS_CHAPTER_TWO_END_TITLE, parisChapterTwoComplete, parisChapterTwoEndText,
  celesteOnTop, greyAtTop, lucienAtTop, PARIS_MISSION_END, PARIS_MISSION_END_TITLE, parisMissionComplete, parisMissionEndText, parisMissionDecisions, parisTalk
} from "./paris-story";
import { buildLisbon, buildPensao, type LisbonTime } from "./lisbon";
import { buildBelem } from "./belem";
import { buildUpstairs } from "./upstairs";
import { buildVenice, buildBackRoom } from "./venice";
import { buildIsland } from "./island";
import { buildNewYork, buildClub, buildRooftop, buildCellar } from "./newyork";
import {
  createRippleInteractables, RIPPLE_OBJECTIVES, RIPPLE_MISSION_TITLE, NEW_YORK_ARRIVED, RIPPLE_CHAPTER_END, RIPPLE_CHAPTER_END_TITLE,
  rippleChapterComplete, rippleChapterEndText, rippleDecisions, newYorkArrivalNote,
  NEW_YORK_LATE, newYorkLate, RIPPLE_CHAPTER_TWO_END, RIPPLE_CHAPTER_TWO_END_TITLE, rippleChapterTwoComplete, rippleChapterTwoEndText, rippleChapterTwoDecisions,
  newYorkPhase, newYorkNewYear, NEW_YORK_NEW_YEAR, CELLAR_ARRIVED, craneInCellar, haleInCellar, type NewYorkPhase,
  RIPPLE_MISSION_END, RIPPLE_MISSION_END_TITLE, rippleMissionComplete, rippleMissionEndText, rippleMissionDecisions
} from "./newyork-story";
import {
  createBoardInteractables, BOARD_OBJECTIVES, BOARD_MISSION_TITLE, UPSTAIRS_ARRIVED, VENICE_ARRIVED, BOARD_CHAPTER_END, BOARD_CHAPTER_END_TITLE,
  boardChapterComplete, boardChapterEndText, boardDecisions, veniceArrivalNote,
  veniceNight, tomasInBackRoom, luciaAtBridge, BOARD_CHAPTER_TWO_END, BOARD_CHAPTER_TWO_END_TITLE, boardChapterTwoComplete, boardChapterTwoEndText, boardChapterTwoDecisions,
  ISLAND_ARRIVED, isIslandFind, islandFindsCount, valeOnIsland, valeInOffice, BOARD_MISSION_END, BOARD_MISSION_END_TITLE, boardMissionComplete, boardMissionEndText, boardMissionDecisions
} from "./board-story";
import {
  createLisbonInteractables, LISBON_OBJECTIVES, LISBON_ARRIVED, LISBON_MISSION_TITLE, LISBON_CHAPTER_END, LISBON_CHAPTER_END_TITLE,
  lisbonChapterComplete, lisbonChapterEndText, lisbonDecisions, lisbonArrivalNote,
  lisbonTime, lisbonPeople, wynnAtRailing, wynnAtStop, wynnInRoom, isSearch, searchedCount,
  LISBON_CHAPTER_TWO_END, LISBON_CHAPTER_TWO_END_TITLE, lisbonChapterTwoComplete, lisbonChapterTwoEndText, lisbonChapterTwoDecisions,
  LISBON_31ST, BELEM_ARRIVED, claraAtBelem, agentAtBelem, shawAtBelem, LISBON_MISSION_END, LISBON_MISSION_END_TITLE, lisbonMissionComplete, lisbonMissionEndText, lisbonMissionDecisions
} from "./lisbon-story";
import { createWatcherRounds, walkTowards, type WatcherSight } from "./watcher";
import { createPlayer, createPlayerAnimator, movePlayer, keepPlayerInArea } from "./player";
import {
  createResident, createClerk, createLandlady, createHale, createBarman, createDocker, createGossip, animateIdlePerson,
  createCostermonger, createConstable, createMatchGirl, createSailor, createPatrol,
  createRiverLandlady, createLighterman, createWaterman, createMudlark, createWatcher, createAda,
  createShaw, createHayes, createTechnician,
  createLamplighter, createFlowerSeller, createGuard, createCafeOwner, createJournalist, createJules, createStrollerLady, createStrollerMan,
  createInspector, createLandladyRoux, createForeman, createCeleste, createKeeper,
  createPhotographer, createConductor, createAmelia, createWasherwoman, createNewsboy, createTraveller, createFernanda, createWatchman,
  createFortKeeper, createAgent, createShaw1908, createVale, createPenrose, createKade,
  createMaskSeller, createGondolier, createMusician, createReveller, createBauta, createTomas, createLucia, createOrso, createVale1912, createDoorman, createCook, createSinger, createClubBarman, createBandPlayer, createCrane, createSal, createMissHale, createCraneOutdoors,
  createStationMaster, createCheesemaker, createGuide, createBrandt, createVoss, createBaker, createWineKeeper, createGemDealer, createRomanBoy, createWomanInGrey, createNewsVendor, createWaitress, createTaxiDriver, createArchivist, createLenz, createMember, buildPeopleInSight, peopleBuilt, type Person
} from "./people";
import { buildAlps, buildObservatory, buildHut } from "./alps";
import { createCameos } from "./cameos";
import { buildRome, buildRomeRoom } from "./rome";
import { buildBerlin, buildGesellschaft } from "./berlin";
import {
  createLegacyInteractables, LEGACY_OBJECTIVES, LEGACY_MISSION_TITLE, BERLIN_ARRIVED, berlinArrivalNote,
  LEGACY_CHAPTER_END, LEGACY_CHAPTER_END_TITLE, legacyChapterComplete, legacyChapterEndText, legacyDecisions,
  LEGACY_MISSION_END, LEGACY_MISSION_END_TITLE, legacyMissionComplete, legacyMissionEndText, legacyMissionDecisions,
  GAME_END, GAME_END_TITLE, gameComplete, gameEndText, gameEndDecisions, heddaInHall, lenzChoice
} from "./berlin-story";
import {
  createIdesInteractables, IDES_OBJECTIVES, IDES_MISSION_TITLE, ROME_ARRIVED, romeArrivalNote,
  IDES_CHAPTER_END, IDES_CHAPTER_END_TITLE, idesChapterComplete, idesChapterEndText, idesDecisions,
  ROME_DUSK, romeDusk, IDES_MISSION_END, IDES_MISSION_END_TITLE, idesMissionComplete, idesMissionEndText, idesMissionDecisions
} from "./rome-story";
import {
  createCrystalInteractables, CRYSTAL_OBJECTIVES, CRYSTAL_MISSION_TITLE, ALPS_ARRIVED, OBSERVATORY_INSIDE, craneAtChronos,
  CRYSTAL_CHAPTER_END, CRYSTAL_CHAPTER_END_TITLE, crystalChapterComplete, crystalChapterEndText, crystalDecisions, alpsArrivalNote,
  ALPS_NIGHT, ALPS_DAWN, alpsPhase, isHutFind, hutFindsCount, vossAtObservatory,
  CRYSTAL_CHAPTER_TWO_END, CRYSTAL_CHAPTER_TWO_END_TITLE, crystalChapterTwoComplete, crystalChapterTwoEndText, crystalChapterTwoDecisions,
  CRYSTAL_MISSION_END, CRYSTAL_MISSION_END_TITLE, crystalMissionComplete, crystalMissionEndText, crystalMissionDecisions
} from "./alps-story";
import { createThirdPersonCamera } from "./camera";
import { createControls } from "./controls";
import { createInteractions } from "./interactions";
import type { Obstacle } from "./areas";
import { FRONT_X, PLAYER_START_X, PLAYER_START_Z, PLAYER_START_FACING } from "./config";
import {
  createWhitechapelInteractables, MISSION_TITLE, OBJECTIVES, CHAPTER_END, CHAPTER_END_TITLE, CHAPTER_END_TEXT, chapterComplete,
  haleAtRiver, CHAPTER_TWO_END, CHAPTER_TWO_END_TITLE, chapterTwoComplete, chapterTwoEndText,
  haleDistracting, SEEN_DECISIONS, hasWayIn, MISSION_END, MISSION_END_TITLE, missionComplete, missionEndText, missionDecisions, CHRONOS_START, streetTalk
} from "./story";
import { timelineOf } from "./timeline";
import { createJournal } from "./journal";
import { createStatsDisplay } from "./stats";
import { setupFullscreenButton } from "./fullscreen";
import { loadSave, writeSave, clearSave } from "./save";
import { showMainMenu, skipMenuThisTime } from "./menu";
import { createSound } from "./sound";
import {
  hideLoading, onObjectiveClick, fadeScreen, flashScreen, setLocation, showNotice, onNewGame, showChapterCard, hideChapterCard, onChapterCardClose
} from "./ui";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const { engine, scene, materials, lights, setAtmosphere } = createScene(canvas);
const sound = createSound();
const street = buildStreet(scene, materials);
const office = buildGazetteOffice(scene, materials);
const lodging = buildLodgingHouse(scene, materials);
const redLion = buildRedLion(scene, materials);
const wharf = buildWharf(scene, materials);
const lantern = buildLanternAndOar(scene, materials);
const kitchen = buildHouseKitchen(scene, materials); // the house on Commercial Street (chapter three)
const topRoom = buildTopRoom(scene, materials);     // ...and the room at the top, where THE LEGACY meet
const hq = buildChronosHQ(scene, materials);         // Chronos HQ, London, 2048: the player's hub (Prototype 1.0)
const paris = buildParis(scene, materials);          // Paris, May 1889: the Champ de Mars, and the Société's pavilion (1.2)
const celesteRoom = buildCelesteRoom(scene, materials); // (1.3) Céleste's room off the Avenue de Suffren
const towerDeck = buildTowerDeck(scene, materials);     // (1.3) the tower's first floor, at night
const towerTop = buildTowerTop(scene, materials);       // (1.4) the top of the tower, at dawn
const lisbon = buildLisbon(scene, materials);           // (1.5) Lisbon, October 1908: the Rua do Mirante
const pensao = buildPensao(scene, materials);           // (1.6) inside the Pensão Estrela: the hall, and her room at the top
const belem = buildBelem(scene, materials);             // (1.7) Belém, the 31st of October, at dusk: the quay and the way home
const upstairs = buildUpstairs(scene, materials);       // (1.8) the Board floor, above the hall at Chronos
const venice = buildVenice(scene, materials);           // (1.8) Venice, carnival, February 1912: a little square on a canal
const backRoom = buildBackRoom(scene, materials);       // (1.9) the back room of the café, at midnight
const island = buildIsland(scene, materials);           // (1.10) the Isola dei Vetri, before dawn
const newYork = buildNewYork(scene, materials);         // (1.11) New York, a snowy night in December 1925
const club = buildClub(scene, materials);               // (1.11) ...and the Golden Hour, the club on that street
const rooftop = buildRooftop(scene, materials);         // (1.12) ...and Mr. Crane's roof above it, the next night
const cellar = buildCellar(scene, materials);           // (1.13) ...and the cellar under its stage, New Year's Eve
const alps = buildAlps(scene, materials);               // (1.14) The Alps, a high meadow in August 1905
const observatory = buildObservatory(scene, materials); // (1.14) ...and the observatory on the mountain above it
const hut = buildHut(scene, materials);
const rome = buildRome(scene, materials);               // (1.17) Rome, a street by the Forum, 14 March 44 BC
const romeRoom = buildRomeRoom(scene, materials);       // (1.18) the room over the wine shop
const berlin = buildBerlin(scene, materials);           // (1.19) Berlin, a street in Charlottenburg, 30 January 1933
const house = buildGesellschaft(scene, materials);      // (1.20) inside the Gesellschaft's house: the hall and the cellar                 // (1.15) ...and Frau Zurbriggen's cheese hut, at night
const allAreas = [street.area, office.area, lodging.hall.area, lodging.room.area, redLion.area, wharf.area, lantern.area, kitchen.area, topRoom.area, hq.area,
  paris.area, paris.pavilion.area, celesteRoom.area, towerDeck.area, towerTop.area, lisbon.area, pensao.hall.area, pensao.room.area, belem.area,
  upstairs.area, venice.area, backRoom.area, island.area, newYork.area, club.area, rooftop.area, cellar.area, alps.area, observatory.area, hut.area, rome.area, romeRoom.area, berlin.area, house.hall, house.cellar];
const lisbonAreas = [lisbon.area, pensao.hall.area, pensao.room.area, belem.area];
const parisAreas = [paris.area, paris.pavilion.area, celesteRoom.area, towerDeck.area, towerTop.area];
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
// The Lantern & Oar: Mrs. Rook behind her bar, old Marr in the corner by the fire, a young waterman by the door.
const riverLandlady = createRiverLandlady(scene, materials, lantern.landladySpot.x, lantern.landladySpot.z, Math.PI);
const lighterman = createLighterman(scene, materials, lantern.lightermanSpot.x, lantern.lightermanSpot.z, Math.PI * 0.8);
const waterman = createWaterman(scene, materials, lantern.watermanSpot.x, lantern.watermanSpot.z, Math.PI * 0.25);
for (const p of [lighterman, waterman]) lantern.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
lantern.area.nodes.push(riverLandlady.root, lighterman.root, waterman.root);
// On the wharf: Pip the mudlark by the pub's barrels at the west end, and THE LEGACY's man walking the quay,
// watching the barges (see watcher.ts).
const mudlark = createMudlark(scene, materials, wharf.mudlarkSpot.x, wharf.mudlarkSpot.z, Math.PI * 0.6);
const watcher = createWatcher(scene, materials, wharf.watcherSpot.x, wharf.watcherSpot.z, 1.9);
const watcherObstacle: Obstacle = { x: wharf.watcherSpot.x, z: wharf.watcherSpot.z, r: 0.4 };
wharf.area.obstacles.push({ x: mudlark.root.position.x, z: mudlark.root.position.z, r: 0.4 }, watcherObstacle);
wharf.area.nodes.push(mudlark.root, watcher.root);
const watcherRounds = createWatcherRounds(watcher, watcherObstacle, wharf.watcherBeat);
let lastSight: WatcherSight = "back"; // what he could see when you last knocked on the Mary Ellen
// Hale at the river: where he stands depends on chapter one, and he leaves if you keep lying to him
// (see refreshStoryWorld below).
const riverHale = createHale(scene, materials, wharf.haleWatchSpot.x, wharf.haleWatchSpot.z, -2.76);
// Ada, on the Mary Ellen's deck: she only steps out while you talk to her (see the render loop).
const ada = createAda(scene, materials, wharf.adaSpot.x, wharf.adaSpot.z, 0);
ada.root.position.y = wharf.adaSpot.y;
ada.root.setEnabled(false);
// After chapter two, if you took her to Nell: Ada again, beside Nell at her lamp (see refreshStoryWorld).
const adaStreet = createAda(scene, materials, 6.4, -2.35, -Math.PI / 2 - 0.35);
adaStreet.root.position.y = street.area.floorHeight(6.4, -2.35);
adaStreet.root.setEnabled(false);
const adaStreetObstacle: Obstacle = { x: 6.4, z: -2.35, r: 0.4 };
// Chapter three: if THE LEGACY's man saw you at the barge, he is waiting in the room at the top, standing at the head
// of the table beside the high chair (see refreshStoryWorld). The Observer.
const observerSpot = topRoom.at(2.6, 1.0); // north of the high chair, clear of the spot for looking at the mark
const observer = createWatcher(scene, materials, observerSpot.x, observerSpot.z, -Math.PI / 2 - 0.4); // facing the door you come in by
observer.root.setEnabled(false);
const observerObstacle: Obstacle = { x: observerSpot.x, z: observerSpot.z, r: 0.4 };
const riverHaleObstacle: Obstacle = { x: wharf.haleWatchSpot.x, z: wharf.haleWatchSpot.z, r: 0.4 };
let haleRoute: { x: number; z: number }[] | null = null; // where Hale still has to walk, once he's gone to distract the watcher
// Chronos HQ, 2048: Dr. Shaw behind her desk, Professor Hayes by his reading table, a technician at the jump desk.
const shaw = createShaw(scene, materials, hq.shawSpot.x, hq.shawSpot.z, Math.PI);
const hayes = createHayes(scene, materials, hq.hayesSpot.x, hq.hayesSpot.z, -Math.PI / 2 - 0.4);
const technician = createTechnician(scene, materials, hq.techSpot.x, hq.techSpot.z, -0.35);
hq.area.nodes.push(shaw.root, hayes.root, technician.root);
for (const person of [shaw, hayes, technician]) hq.area.obstacles.push({ x: person.root.position.x, z: person.root.position.z, r: 0.4 });
// Paris, May 1889: the people of the Champ de Mars, and a couple at the end of the walk looking at the tower.
const lamplighter = createLamplighter(scene, materials, paris.lamplighterSpot.x, paris.lamplighterSpot.z, 0.9); // towards his lamp
const flowerSeller = createFlowerSeller(scene, materials, paris.flowerSpot.x, paris.flowerSpot.z, 0.3);
const guard = createGuard(scene, materials, paris.guardSpot.x, paris.guardSpot.z, -Math.PI / 2);       // facing the avenue
const cafeOwner = createCafeOwner(scene, materials, paris.cafeOwnerSpot.x, paris.cafeOwnerSpot.z, Math.PI / 2);
const journalist = createJournalist(scene, materials, paris.journalistSpot.x, paris.journalistSpot.z, -2.3); // towards his table
const jules = createJules(scene, materials, paris.julesSpot.x, paris.julesSpot.z, 1.63);              // watching the Société's door
const strollers = [
  createStrollerLady(scene, materials, paris.strollerSpots[0].x, paris.strollerSpots[0].z, Math.PI - 0.15),
  createStrollerMan(scene, materials, paris.strollerSpots[1].x, paris.strollerSpots[1].z, Math.PI + 0.1)
];
// Always on the avenue, evening or night:
const parisRegulars = [lamplighter, guard, cafeOwner, journalist];
paris.area.nodes.push(...parisRegulars.map(p => p.root));
for (const p of parisRegulars) paris.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
// (1.3) People who come and go with the night (see refreshStoryWorld): the flower seller and the couple go home,
// Jules moves to the workmen's gate, and the man in grey, the inspector and Céleste's landlady come out.
const grey = createWatcher(scene, materials, paris.greySpot.x, paris.greySpot.z, 1.4); // THE LEGACY's man, again
const inspector = createInspector(scene, materials, paris.inspectorSpot.x, paris.inspectorSpot.z, 0.5);
const roux = createLandladyRoux(scene, materials, paris.rouxSpot.x, paris.rouxSpot.z, 0.9);
type Comer = { person: Person; area: Area; obstacle: Obstacle };
const comer = (person: Person, area: Area): Comer => ({ person, area, obstacle: { x: person.root.position.x, z: person.root.position.z, r: 0.4 } });
const parisComers = {
  flowerSeller: comer(flowerSeller, paris.area), strollerLady: comer(strollers[0], paris.area), strollerMan: comer(strollers[1], paris.area),
  jules: comer(jules, paris.area), grey: comer(grey, paris.area), inspector: comer(inspector, paris.area), roux: comer(roux, paris.area)
};
let julesAtNight = false, greyNear = true; // where Jules and the man in grey are now
// Up on the tower: Jules (again), Baptiste the night foreman by his forge, and Céleste once he's knocked for her.
const julesDeck = createJules(scene, materials, towerDeck.julesSpot.x, towerDeck.julesSpot.z, -Math.PI / 2 - 0.5);
const foreman = createForeman(scene, materials, towerDeck.foremanSpot.x, towerDeck.foremanSpot.z, Math.PI / 2);
const celeste = createCeleste(scene, materials, towerDeck.celesteSpot.x, towerDeck.celesteSpot.z, Math.PI);
towerDeck.area.nodes.push(julesDeck.root, foreman.root);
for (const p of [julesDeck, foreman]) towerDeck.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
const celesteComer = comer(celeste, towerDeck.area);
// (1.4) At the top: old Morel by the beacon, Céleste (on the truth), the man in grey and Lucien (on the lie).
const keeper = createKeeper(scene, materials, towerTop.keeperSpot.x, towerTop.keeperSpot.z, Math.PI / 2 + 0.6);
towerTop.area.nodes.push(keeper.root);
towerTop.area.obstacles.push({ x: keeper.root.position.x, z: keeper.root.position.z, r: 0.4 });
const celesteTop = createCeleste(scene, materials, towerTop.celesteSpot.x, towerTop.celesteSpot.z, Math.PI);
const greyTop = createWatcher(scene, materials, towerTop.greyArrivingSpot.x, towerTop.greyArrivingSpot.z, -Math.PI / 2);
const lucienTop = createJournalist(scene, materials, towerTop.lucienSpot.x, towerTop.lucienSpot.z, Math.PI - 0.4);
const topComers = { celeste: comer(celesteTop, towerTop.area), grey: comer(greyTop, towerTop.area), lucien: comer(lucienTop, towerTop.area) };
let greyWaiting = false; // where the man in grey is at the top: waiting by the rail (the bribe), or come up behind you
// (1.5) Lisbon: the newspaper boy near the top, the photographer at his door, Dona Amélia at the café, Rosa under the
// washing lines, the conductor by his tram, and Mrs. Wynn at the railing at the bottom. The street slopes, so each
// stands on the ground where they are.
const newsboy = createNewsboy(scene, materials, lisbon.newsboySpot.x, lisbon.newsboySpot.z, -Math.PI / 2 - 0.5);
const photographer = createPhotographer(scene, materials, lisbon.photographerSpot.x, lisbon.photographerSpot.z, -Math.PI / 2);
const amelia = createAmelia(scene, materials, lisbon.cafeOwnerSpot.x, lisbon.cafeOwnerSpot.z, Math.PI / 2);
const rosa = createWasherwoman(scene, materials, lisbon.washerwomanSpot.x, lisbon.washerwomanSpot.z, -Math.PI / 2 - 0.4);
const conductor = createConductor(scene, materials, lisbon.conductorSpot.x, lisbon.conductorSpot.z, Math.PI / 2 + 0.6);
const traveller = createTraveller(scene, materials, lisbon.travellerSpot.x, lisbon.travellerSpot.z, Math.PI);
// (1.6) At night: the night watchman (with his lantern). In the morning: Mrs. Wynn at the tram stop. In the pensão:
// Dona Fernanda in the hall, and Mrs. Wynn in her room at the top.
const watchman = createWatchman(scene, materials, lisbon.watchmanSpot.x, lisbon.watchmanSpot.z, Math.PI / 2 + 0.5);
{
  const lantern = MeshBuilder.CreateBox("watchman's lantern", { width: 0.16, height: 0.24, depth: 0.16 }, scene);
  lantern.material = materials.lamp; lantern.parent = watchman.root; lantern.position.set(0.34, 0.72, 0.12);
}
const wynnStop = createTraveller(scene, materials, lisbon.tramStopSpot.x, lisbon.tramStopSpot.z, -Math.PI / 2 - 0.3);
const fernanda = createFernanda(scene, materials, pensao.hall.fernandaSpot.x, pensao.hall.fernandaSpot.z, Math.PI - 0.5);
const wynnRoom = createTraveller(scene, materials, pensao.room.wynnSpot.x, pensao.room.wynnSpot.z, Math.PI - 0.4);
pensao.hall.area.nodes.push(fernanda.root);
pensao.hall.area.obstacles.push({ x: fernanda.root.position.x, z: fernanda.root.position.z, r: 0.4 });
const lisbonPeopleAll = [newsboy, photographer, amelia, rosa, conductor, traveller, watchman, wynnStop];
for (const p of lisbonPeopleAll) p.root.position.y = lisbon.area.floorHeight(p.root.position.x, p.root.position.z);
lisbon.area.nodes.push(amelia.root);
lisbon.area.obstacles.push({ x: amelia.root.position.x, z: amelia.root.position.z, r: 0.4 });
// Who's in the street depends on the time of day (refreshStoryWorld).
const lisbonComers = {
  newsboy: comer(newsboy, lisbon.area), photographer: comer(photographer, lisbon.area), rosa: comer(rosa, lisbon.area),
  conductor: comer(conductor, lisbon.area), watchman: comer(watchman, lisbon.area), wynnStop: comer(wynnStop, lisbon.area),
  wynnRoom: comer(wynnRoom, pensao.room.area)
};
// (1.7) Belém: Senhor Bento by his fort; Clara near the end of the quay; Mr. Kell and (if you reported Clara) Dr. Shaw,
// who come once you know when the way opens.
const fortKeeper = createFortKeeper(scene, materials, belem.keeperSpot.x, belem.keeperSpot.z, Math.PI / 2 + 0.3);
belem.area.nodes.push(fortKeeper.root);
belem.area.obstacles.push({ x: fortKeeper.root.position.x, z: fortKeeper.root.position.z, r: 0.4 });
const claraBelem = createTraveller(scene, materials, belem.claraSpot.x, belem.claraSpot.z, Math.PI / 2 + 0.5);
const agent = createAgent(scene, materials, belem.agentSpot.x, belem.agentSpot.z, Math.PI / 2 + 0.6);
const shawBelem = createShaw1908(scene, materials, belem.shawSpot.x, belem.shawSpot.z, Math.PI / 2 + 0.3);
const belemComers = { clara: comer(claraBelem, belem.area), agent: comer(agent, belem.area), shaw: comer(shawBelem, belem.area) };
// (1.8) Upstairs: Ms. Vale in her office, Mr. Penrose at the window, Dr. Kade at the head of the table.
const vale = createVale(scene, materials, upstairs.valeSpot.x, upstairs.valeSpot.z, Math.PI);
const penrose = createPenrose(scene, materials, upstairs.penroseSpot.x, upstairs.penroseSpot.z, 0.3);
const kade = createKade(scene, materials, upstairs.kadeSpot.x, upstairs.kadeSpot.z, -Math.PI / 2);
const boardPeople = [vale, penrose, kade];
upstairs.area.nodes.push(penrose.root, kade.root);
for (const p of [penrose, kade]) upstairs.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
const valeComer = comer(vale, upstairs.area); // (1.10) gone, on some endings
// (1.8) Venice: the mask seller, the gondolier, the fiddler, two revellers, and three white masks (one from 2048).
const maskSeller = createMaskSeller(scene, materials, venice.sellerSpot.x, venice.sellerSpot.z, Math.PI / 2);
const gondolier = createGondolier(scene, materials, venice.gondolierSpot.x, venice.gondolierSpot.z, 0.4);
const musician = createMusician(scene, materials, venice.musicianSpot.x, venice.musicianSpot.z, Math.PI + 0.4);
const revellers = [
  createReveller(scene, materials, venice.revellerSpots[0].x, venice.revellerSpots[0].z, 0.9, true),
  createReveller(scene, materials, venice.revellerSpots[1].x, venice.revellerSpots[1].z, -2.2, false)
];
const bautaDancer = createBauta(scene, materials, venice.bautaDancerSpot.x, venice.bautaDancerSpot.z, -1.2, 0.93);
const bautaCafe = createBauta(scene, materials, venice.bautaCafeSpot.x, venice.bautaCafeSpot.z, Math.PI);
const bautaBridge = createBauta(scene, materials, venice.bautaBridgeSpot.x, venice.bautaBridgeSpot.z, Math.PI, 1.04); // looking at the water
const venicePeople = [maskSeller, gondolier, musician, ...revellers, bautaDancer, bautaCafe];
venice.area.nodes.push(gondolier.root);
venice.area.obstacles.push({ x: gondolier.root.position.x, z: gondolier.root.position.z, r: 0.4 });
// (1.9) At midnight the crowd goes home; Lucia waits by the bridge; Tomas is in the back room until you decide.
const duskComers = [maskSeller, musician, ...revellers, bautaDancer, bautaCafe].map(p => comer(p, venice.area));
const tomas = createTomas(scene, materials, backRoom.tomasSpot.x, backRoom.tomasSpot.z, -Math.PI / 2 - 0.3);
const lucia = createLucia(scene, materials, venice.luciaSpot.x, venice.luciaSpot.z, 0.4);
const tomasComer = comer(tomas, backRoom.area), luciaComer = comer(lucia, venice.area);
let veniceShownNight = false; // like Lisbon's time of day, it only changes behind a fade
// (1.10) On the island: Maestro Orso by his furnace, and Ms. Vale once you've looked round; Vale upstairs only while
// she still has her office.
const orso = createOrso(scene, materials, island.orsoSpot.x, island.orsoSpot.z, Math.PI - 0.3);
island.area.nodes.push(orso.root);
island.area.obstacles.push({ x: orso.root.position.x, z: orso.root.position.z, r: 0.4 });
const vale1912 = createVale1912(scene, materials, island.valeSpot.x, island.valeSpot.z, Math.PI + 0.4);
const vale1912Comer = comer(vale1912, island.area);
// (1.11) New York: Sal by his newsstand, Otto at the club's steps, Mrs. Dunne in the alley; inside, Josie on the
// stage with the band, Frankie behind the bar, and Mr. Crane at the back booth.
const sal = createSal(scene, materials, newYork.newsboySpot.x, newYork.newsboySpot.z, 0.3);
const doorman = createDoorman(scene, materials, newYork.doormanSpot.x, newYork.doormanSpot.z, Math.PI);
const cook = createCook(scene, materials, newYork.cookSpot.x, newYork.cookSpot.z, Math.PI + 0.5);
const singer = createSinger(scene, materials, club.singerSpot.x, club.singerSpot.z, Math.PI);
const clubBarman = createClubBarman(scene, materials, club.barmanSpot.x, club.barmanSpot.z, Math.PI / 2);
const band = club.bandSpots.map((p, i) => createBandPlayer(scene, materials, p.x, p.z, Math.PI + (i - 1) * 0.3, i));
const crane = createCrane(scene, materials, club.boothSpot.x, club.boothSpot.z, -Math.PI / 2 - 0.6);
for (const p of [singer, ...band]) p.root.position.y = club.stageY; // up on the stage
const newYorkPeople = [sal, doorman, cook], clubPeople = [singer, clubBarman, ...band, crane];
newYork.area.nodes.push(sal.root, doorman.root);
const cookComer = comer(cook, newYork.area); // (1.12) not there the next night
// (1.12) On the roof: Miss Hale by the pigeon loft, Mr. Crane outside his greenhouse.
const missHale = createMissHale(scene, materials, rooftop.haleSpot.x, rooftop.haleSpot.z, Math.PI / 2 + 0.3);
const craneRoof = createCraneOutdoors(scene, materials, rooftop.craneSpot.x, rooftop.craneSpot.z, -Math.PI / 2 - 0.4);
const roofPeople = [missHale, craneRoof];
rooftop.area.nodes.push(...roofPeople.map(p => p.root));
for (const p of roofPeople) rooftop.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
let newYorkShown: NewYorkPhase = "first"; // like Venice's midnight, it only changes behind a fade
// (1.13) In the cellar on New Year's Eve: Miss Hale at the bottom of the stairs, Mr. Crane at the switchboard.
const haleCellar = createMissHale(scene, materials, cellar.haleSpot.x, cellar.haleSpot.z, Math.PI / 2 + 0.6);
const craneCellar = createCrane(scene, materials, cellar.craneSpot.x, cellar.craneSpot.z, -Math.PI / 2 - 0.4);
const cellarPeople = [haleCellar, craneCellar];
const haleCellarComer = comer(haleCellar, cellar.area), craneCellarComer = comer(craneCellar, cellar.area);
// (1.14) The Alps: Herr Imboden on the platform, Frau Zurbriggen by her cheeses, Anni by the signpost; Dr. Brandt in
// her observatory; and, if he stepped through the ring in 1925, Mr. Crane by the windows at Chronos.
const stationMaster = createStationMaster(scene, materials, alps.stationMasterSpot.x, alps.stationMasterSpot.z, Math.PI + 0.3);
const cheesemaker = createCheesemaker(scene, materials, alps.cheesemakerSpot.x, alps.cheesemakerSpot.z, Math.PI - 0.4);
const guide = createGuide(scene, materials, alps.guideSpot.x, alps.guideSpot.z, Math.PI + 0.8);
const alpsPeople = [stationMaster, cheesemaker, guide];
alps.area.nodes.push(...alpsPeople.map(p => p.root));
for (const p of alpsPeople) alps.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
const brandt = createBrandt(scene, materials, observatory.brandtSpot.x, observatory.brandtSpot.z, -Math.PI / 2);
observatory.area.nodes.push(brandt.root);
observatory.area.obstacles.push({ x: brandt.root.position.x, z: brandt.root.position.z, r: 0.4 });
// (1.15) Herr Voss, at the west bench on the night of the shooting stars, once he's come up the path.
const voss = createVoss(scene, materials, observatory.vossSpot.x, observatory.vossSpot.z, Math.PI / 2);
const vossComer = comer(voss, observatory.area);
// (1.17) Rome: Felix behind his bread, Drusilla at her wine counter, Lycus at his stones, Marcus at the fountain.
const baker = createBaker(scene, materials, rome.bakerSpot.x, rome.bakerSpot.z, Math.PI / 2);
const wineKeeper = createWineKeeper(scene, materials, rome.wineSpot.x, rome.wineSpot.z, -Math.PI / 2);
const lycus = createGemDealer(scene, materials, rome.lycusSpot.x, rome.lycusSpot.z, -Math.PI / 2);
const romanBoy = createRomanBoy(scene, materials, rome.boySpot.x, rome.boySpot.z, Math.PI + 0.5);
const romePeople = [baker, wineKeeper, lycus, romanBoy];
rome.area.nodes.push(...romePeople.map(p => p.root));
for (const p of romePeople) rome.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
// (1.18) Dr. Wolff, by the window of her room, until you've talked to her.
const hedda = createWomanInGrey(scene, materials, romeRoom.greteSpot.x, romeRoom.greteSpot.z, Math.PI / 2 + 0.6);
const heddaComer = comer(hedda, romeRoom.area);
let romeShownDusk = false; // changes only behind a fade
// (1.19) Berlin: Otto at his kiosk, Liesl outside the café, Herr Krüger by his taxi, Paul Adler by the gate.
const otto = createNewsVendor(scene, materials, berlin.kioskSpot.x, berlin.kioskSpot.z, -Math.PI / 2);
const liesl = createWaitress(scene, materials, berlin.waitressSpot.x, berlin.waitressSpot.z, Math.PI / 2 + 0.3);
const kruger = createTaxiDriver(scene, materials, berlin.driverSpot.x, berlin.driverSpot.z, -Math.PI / 2 + 0.5);
const adler = createArchivist(scene, materials, berlin.adlerSpot.x, berlin.adlerSpot.z, 0.5);
const berlinPeople = [otto, liesl, kruger];
berlin.area.nodes.push(...berlinPeople.map(p => p.root));
for (const p of berlinPeople) berlin.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
const adlerComer = comer(adler, berlin.area); // he goes home if you take his card
// (1.20) In the house: the members round the long table, Dr. Wolff apart (on two of the Rome endings), Lenz below.
const membersAt = house.membersSpot;
const members = [createMember(scene, materials, membersAt.x - 1.6, membersAt.z - 0.1, 0.3), createMember(scene, materials, membersAt.x - 0.6, membersAt.z + 0.1, -0.2, true),
  createMember(scene, materials, membersAt.x + 0.6, membersAt.z - 0.2, 0.4), createMember(scene, materials, membersAt.x - 2.8, membersAt.z + 0.2, 0)];
house.hall.nodes.push(...members.map(p => p.root));
for (const p of members) house.hall.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
const heddaHall = createWomanInGrey(scene, materials, house.heddaSpot.x, house.heddaSpot.z, -Math.PI / 2 - 0.5);
const heddaHallComer = comer(heddaHall, house.hall);
const lenz = createLenz(scene, materials, house.lenzSpot.x, house.lenzSpot.z, -Math.PI / 2);
house.cellar.nodes.push(lenz.root);
house.cellar.obstacles.push({ x: lenz.root.position.x, z: lenz.root.position.z, r: 0.4 });
let alpsShown: "day" | "night" | "dawn" = "day"; // like Venice's midnight, it only changes behind a fade
const craneHQ = createCrane(scene, materials, hq.windowSpot.x + 1.0, hq.windowSpot.z - 1.2, 0.2);
const craneHQComer = comer(craneHQ, hq.area);
// (1.14) Cameos: a real person from history in each old mission, with one small question, and the details they leave.
const lift = (v: Vector3, dx: number, dz: number, y: number) => new Vector3(v.x + dx, y, v.z + dz);
const cameos = createCameos(scene, {
  doyle: { x: 3.0, z: 7.6, area: street.area },
  eiffel: { x: paris.lamplighterSpot.x - 1.6, z: paris.lamplighterSpot.z - 3.6, area: paris.area },
  pessoa: { x: lisbon.cafeOwnerSpot.x + 1.0, z: lisbon.cafeOwnerSpot.z + 2.4, area: lisbon.area },
  fortuny: { x: venice.arrival.x + 2.8, z: venice.arrival.z - 1.0, area: venice.area },
  houdini: { x: newYork.arrival.x + 2.5, z: newYork.arrival.z + 1.6, area: newYork.area },
  einstein: { x: alps.einsteinSpot.x, z: alps.einsteinSpot.z, area: alps.area },
  poster: lift(hq.at(-6.6, -4.97), 0, 0, 2.0),
  cicero: { x: rome.ciceroSpot.x, z: rome.ciceroSpot.z, area: rome.area },
  motto: lift(hq.at(7.93, 0.2), 0, 0, 2.62),
  meitner: { x: berlin.meitnerSpot.x, z: berlin.meitnerSpot.z, area: berlin.area },
  sketch: lift(hq.at(-5.5, -4.97), 0, 0, 1.75),
  globe: lift(hq.at(3.7, -3.9), 0, 0, 1.17), hq: hq.area,
  readingTable: lift(hq.at(5.5, -2.45), 0, 0, 0.77),
  bar: lift(club.barmanSpot, 0.85, -2.2, 1.145), club: club.area,
  boardTable: lift(upstairs.tableSpot, -3.2, -1.55, 0.8), upstairs: upstairs.area,
  blackboard: lift(observatory.boardSpot, -2.5, 1.66, 1.2), observatory: observatory.area
});
club.area.nodes.push(...clubPeople.map(p => p.root));
for (const p of [sal, doorman]) newYork.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
for (const p of clubPeople) club.area.obstacles.push({ x: p.root.position.x, z: p.root.position.z, r: 0.4 });
const bautaBridgeComer = comer(bautaBridge, venice.area); // he goes over the bridge once you've found him
const travellerComer = comer(traveller, lisbon.area); // at the railing (chapter one; and at night while you search her room)
let lisbonShownTime: LisbonTime = "day"; // the time of day the street is showing (it changes behind a fade)
let conductorAtStop = false;
let tramRiding = false;
let ridingWithWynn = false; // (1.6) the ride with her; (1.7) alone, down to Belém
const people = [resident, clerk, landlady, hale, barman, docker, gossip, costermonger, sailor, nell, constable, riverLandlady, lighterman, waterman, mudlark, watcher, riverHale, ada, adaStreet, observer, shaw, hayes, technician,
  ...parisRegulars, flowerSeller, ...strollers, jules, grey, inspector, roux, julesDeck, foreman, celeste, keeper, celesteTop, greyTop, lucienTop, ...lisbonPeopleAll, fernanda, wynnRoom, fortKeeper, claraBelem, agent, shawBelem,
  ...boardPeople, ...venicePeople, bautaBridge, tomas, lucia, orso, vale1912, ...newYorkPeople, ...clubPeople, ...roofPeople, ...cellarPeople, ...alpsPeople, brandt, craneHQ, voss, ...romePeople, hedda, ...berlinPeople, adler, ...members, heddaHall, lenz, ...cameos.people];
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
  lisbonShownTime = lisbonTime({ choice: journal.choiceOf, has: journal.hasFinished }); // (1.6) changes only behind a fade
  veniceShownNight = veniceNight({ choice: journal.choiceOf, has: journal.hasFinished }); // (1.9) likewise
  newYorkShown = newYorkPhase({ has: journal.hasFinished }); // (1.12) likewise; (1.13) New Year's Eve
  newYork.setPhase(newYorkShown);
  cellar.setRing(!journal.hasFinished("cellar-fate")); // (1.13) the ring hums until midnight
  alpsShown = alpsPhase({ has: journal.hasFinished }); // (1.15) the night of the shooting stars; (1.16) the dawn
  observatory.setPhase(alpsShown);
  romeShownDusk = romeDusk(journal.hasFinished); // (1.18)
  refreshStoryWorld();
  if (area === alps.area && alpsShown === "night" && !journal.hasFinished(ALPS_NIGHT)) {
    journal.recordFinished(ALPS_NIGHT);
    showNotice("ALPWEG · NIGHT", "By the time the little car reaches the bottom, the sun has gone behind the mountains. The sky turns blue, then black, then fills with stars, and the stars begin to fall. A lantern on the platform. Someone has come up on the last car.");
  }
  // the street murmur is muffled indoors; voices in the pub (and a party: the club, the cellar under it, and the
  // street on New Year's Eve); water, ropes and a bell by the river
  const party = area === club.area || area === cellar.area || (area === newYork.area && newYorkShown === "newyear");
  sound.setOutdoors(area.sun, area === redLion.area || area === lantern.area || party, area === wharf.area || area === belem.area || area === venice.area || area === island.area);
  lights.ambient.intensity = area.ambient;
  lights.sun.setEnabled(area.sun);
  // The Chronos uniform at HQ, lighter spring clothes in Paris, the dark coat and top hat in 1888.
  const inParis = parisAreas.includes(area);
  player.setOutfit(area === hq.area || area === upstairs.area ? "chronos" : area === venice.area || area === backRoom.area || area === island.area ? "1912" : area === newYork.area || area === club.area || area === rooftop.area || area === cellar.area ? "1925" : area === alps.area || area === observatory.area || area === hut.area ? "1905" : area === rome.area || area === romeRoom.area ? "44bc" : area === berlin.area || area === house.hall || area === house.cellar ? "1933" : inParis ? "1889" : lisbonAreas.includes(area) ? "1908" : "1888");
  // Fog and cold sky outdoors (a warm haze in Paris, a thin blue one at night), warm light and no fog indoors
  // (cool white at HQ).
  setAtmosphere(area.sun, area.cold, area.warm, area.night, area.fog, area.clear);
  camera.setViewDistance(area.viewDistance ?? 150);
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
// The river stairs: down from the gate at the bottom of the street, and back up (arriving facing up the street).
const aboveRiverStairs = new Vector3(street.riverGate.x, 0, street.riverGate.z + 2.6);
const goDownToRiver = () => travel(wharf.area, wharf.entrance, wharf.entranceFacing);
const goUpToStreet = () => travel(street.area, aboveRiverStairs, 0);
// The Lantern & Oar: in from the wharf, and back out facing the river.
const outsideLantern = new Vector3(wharf.pubDoor.x, 0, wharf.pubDoor.z - 2.2);
const enterLantern = () => travel(lantern.area, lantern.entrance, lantern.entranceFacing);
const leaveLantern = () => travel(wharf.area, outsideLantern, Math.PI);
// The house on Commercial Street: through the passage at the top of the street to the servants' door, and back
// (coming out facing down the street).
const belowPassage = new Vector3(street.passageGate.x, 0, street.passageGate.z - 2.6);
const enterHouse = () => travel(kitchen.area, kitchen.entrance, kitchen.entranceFacing);
const leaveHouse = () => travel(street.area, belowPassage, Math.PI);
// Up the back stairs to the room at the top, and back down to the kitchen.
const goUpToTopRoom = () => travel(topRoom.area, topRoom.entrance, topRoom.entranceFacing);
const goDownToKitchen = () => travel(kitchen.area, kitchen.fromUpstairs, kitchen.fromUpstairsFacing);
// Straight after deciding the book's fate you go down the stairs (behind the MISSION COMPLETE card); not on later visits.
let leavingWithBook = false;
const afterBookFate = () => { if (leavingWithBook) { leavingWithBook = false; goDownToKitchen(); } };

// The ring at HQ: its inner ring always turns slowly; during a jump it spins up and a column of light rises
// (jumpPower 0 → 1). See chronos.ts.
let jumpPower = 0;
let leavingHQ = false; // the column of light only rises when you leave
scene.onBeforeRenderObservable.add(() => {
  if (currentArea === hq.area) hq.setJumpPower(jumpPower, Math.min(0.1, engine.getDeltaTime() / 1000), leavingHQ);
});
// Runs step(k) every frame for the given time, k going from 0 to 1; resolves at the end.
function animate(seconds: number, step: (k: number) => void) {
  return new Promise<void>(resolve => {
    const start = performance.now();
    const observer = scene.onBeforeRenderObservable.add(() => {
      const k = Math.min(1, (performance.now() - start) / (seconds * 1000));
      step(k);
      if (k >= 1) { scene.onBeforeRenderObservable.remove(observer); resolve(); }
    });
  });
}
// A jump through time, used both ways. Leaving HQ: the inner ring spins up, a column of light rises around you and
// every Chronos light swells. On screen, a ring of white light opens from the middle and swallows the picture,
// then shrinks away on the other side (style.css). Arriving in 1888: the fog is thick for a moment, then clears.
// Arriving at HQ: the pad still glows, then fades. The clothes change with the place.
// arrived (optional) runs the moment you're there, behind the flash (e.g. marking your first arrival in Paris).
async function jump(area: Area, x: number, z: number, facing: number, kicker: string, note: string, arrived?: () => void) {
  if (travelling) return;
  travelling = true;
  sound.jump();
  const glow = materials.glow.emissiveColor;
  const normalGlow = glow.clone();
  const fromHQ = currentArea === hq.area;
  leavingHQ = fromHQ;
  const brighten = animate(1.5, k => {
    if (fromHQ) { jumpPower = k; glow.copyFrom(normalGlow.scale(1 + 2 * k)); }
  });
  await flashScreen(true);
  await brighten;
  glow.copyFrom(normalGlow);
  leavingHQ = false;
  jumpPower = area === hq.area ? 1 : 0;
  applyArea(area);
  player.root.position.set(x, area.floorHeight(x, z), z);
  player.root.rotation.y = facing;
  camera.snapTo(facing, area === paris.area ? 0.06 : undefined); // in Paris, low and looking up at the tower
  arrived?.();
  const clearFog = scene.fogDensity; // what the place's own fog is (setAtmosphere)
  if (clearFog > 0) scene.fogDensity = clearFog * 4;
  await new Promise(resolve => window.setTimeout(resolve, 400));
  await flashScreen(false);
  travelling = false;
  saveGame();
  showNotice(kicker, note);
  // The fog thins back to normal, or the pad's light dies away.
  await animate(2.5, k => {
    if (clearFog > 0 && currentArea === area) scene.fogDensity = clearFog * (4 - 3 * k);
    if (area === hq.area) { jumpPower = 1 - k; glow.copyFrom(normalGlow.scale(1 + 2 * (1 - k))); } // the pad and lights fade
  });
  glow.copyFrom(normalGlow);
}
// To 1888 through the ring: you arrive at the top of the street, facing down it.
const jumpTo1888 = () => jump(street.area, PLAYER_START_X, PLAYER_START_Z, PLAYER_START_FACING,
  "WHITECHAPEL · 1888", streetTalk({ choice: journal.choiceOf, has: journal.hasFinished }) // (1.1) after the mission, the street has news
    ?? "Fog, horses, coal smoke. The ring is a hundred and sixty years away.");
// Home from where you arrived: you step out of the ring at HQ, facing down the hall.
const arrivalSpot = new Vector3(PLAYER_START_X, 0, PLAYER_START_Z);
const jumpHome = () => jump(hq.area, hq.fromRing.x, hq.fromRing.z, hq.fromRingFacing,
  "CHRONOS · 2048", "Clean air, white light, the hum of the ring dying away. Home.");
// To Paris (1.2): you arrive at the top of the avenue, facing the tower. The first time is marked in the journal.
const jumpToParis = () => jump(paris.area, paris.arrival.x, paris.arrival.z, paris.arrivalFacing,
  "PARIS · MAY 1889", parisTalk({ choice: journal.choiceOf, has: journal.hasFinished }) ?? (parisNight({ has: journal.hasFinished })
    ? "Night on the Champ de Mars. The arc lamps hum, and the tower is lit from top to bottom."
    : "A warm evening, chestnut blossom, a crowd in its Sunday best. And at the end of the avenue, the tower."),
  () => { if (!journal.hasFinished(PARIS_ARRIVED)) journal.recordFinished(PARIS_ARRIVED); });
// From the second mission on, the technician asks where to; the answer only sets where the ring sends you.
let ringDestination = "stay";
const jumpByRing = () => {
  const where = ringDestination;
  ringDestination = "stay";
  if (where === "paris") void jumpToParis();
  else if (where === "whitechapel") void jumpTo1888();
  else if (where === "lisbon") void jumpToLisbon();
  else if (where === "venice") void jumpToVenice();
  else if (where === "newyork") void jumpToNewYork();
  else if (where === "alps") void jumpToAlps();
  else if (where === "rome") void jumpToRome();
  else if (where === "berlin") void jumpToBerlin();
};
// (1.11) To New York: you arrive at the west end of the street, looking along it to the club's green light.
const jumpToNewYork = () => jump(newYork.area, newYork.arrival.x, newYork.arrival.z, newYork.arrivalFacing,
  newYorkNewYear({ has: journal.hasFinished }) ? "NEW YORK · NEW YEAR'S EVE 1925" : "NEW YORK · DECEMBER 1925",
  newYorkArrivalNote({ choice: journal.choiceOf, has: journal.hasFinished }),
  () => {
    if (!journal.hasFinished(NEW_YORK_ARRIVED)) journal.recordFinished(NEW_YORK_ARRIVED);
    if (newYorkLate({ has: journal.hasFinished }) && !journal.hasFinished(NEW_YORK_LATE)) journal.recordFinished(NEW_YORK_LATE); // (1.12)
    if (newYorkNewYear({ has: journal.hasFinished }) && !journal.hasFinished(NEW_YORK_NEW_YEAR)) journal.recordFinished(NEW_YORK_NEW_YEAR); // (1.13)
  });
// (1.13) Down the cellar stairs from the kitchen (the first time is marked), and back up to the alley.
async function enterCellar() {
  await travel(cellar.area, cellar.entrance, cellar.entranceFacing);
  if (!journal.hasFinished(CELLAR_ARRIVED)) {
    journal.recordFinished(CELLAR_ARRIVED);
    showNotice("UNDER THE GOLDEN HOUR", "Brick arches, barrels, the smell of coal, and the band thumping right overhead. In the middle of the cellar stands a ring of dark metal as tall as a door, humming, with cold blue light leaking out of a crack across the top.");
  }
}
// (1.11) Into the Golden Hour by the front steps or the kitchen (the first time is marked), and back out.
async function enterClub(front: boolean) {
  await travel(club.area, front ? club.frontEntrance : club.kitchenEntrance, front ? club.frontFacing : club.kitchenFacing);
  if (!journal.hasFinished("club-inside")) {
    journal.recordFinished("club-inside");
    showNotice("THE GOLDEN HOUR", "Smoke, a trumpet, a singer in gold, and every table full. And at the back, in a red booth, a grey-haired man sitting alone, watching the door.");
  }
}
const afterClubWay = () => { const w = journal.choiceOf("club-way"); if (w === "password" || w === "bluff") void enterClub(true); };
// (1.8) To Venice: you arrive in a corner of the square, looking across it to the bridge.
// (1.14) To the Alps: you arrive on the path across the meadow, looking up at the mountain.
const jumpToAlps = () => jump(alps.area, alps.arrival.x, alps.arrival.z, alps.arrivalFacing,
  "THE ALPS · AUGUST 1905", alpsArrivalNote({ choice: journal.choiceOf, has: journal.hasFinished }),
  () => { if (!journal.hasFinished(ALPS_ARRIVED)) journal.recordFinished(ALPS_ARRIVED); });
// (1.19) To Berlin: you arrive at the north end of the street, looking down it to the Gesellschaft's house.
const jumpToBerlin = () => jump(berlin.area, berlin.arrival.x, berlin.arrival.z, berlin.arrivalFacing,
  "BERLIN · 30 JANUARY 1933", berlinArrivalNote({ choice: journal.choiceOf, has: journal.hasFinished }),
  () => { if (!journal.hasFinished(BERLIN_ARRIVED)) journal.recordFinished(BERLIN_ARRIVED); });
// (1.17) To Rome: you arrive under the arch at the top of the street, looking down it to the temple.
const jumpToRome = () => jump(rome.area, rome.arrival.x, rome.arrival.z, rome.arrivalFacing,
  "ROME · 14 MARCH 44 BC", romeArrivalNote({ choice: journal.choiceOf, has: journal.hasFinished }),
  () => { if (!journal.hasFinished(ROME_ARRIVED)) journal.recordFinished(ROME_ARRIVED); });
// (1.14) Up to the observatory (the first time is marked), and back down to the station.
async function enterObservatory() {
  await travel(observatory.area, observatory.entrance, observatory.entranceFacing);
  if (!journal.hasFinished(OBSERVATORY_INSIDE)) {
    journal.recordFinished(OBSERVATORY_INSIDE);
    showNotice("THE SONNHORN OBSERVATORY", "A round white room under a dome, full of light from the slit in the roof. A brass telescope, a blackboard covered in chalk, and two long benches of crystals, every one of them glowing faintly blue. A woman in a long white coat, with her back to you, is humming.");
  }
}
const jumpToVenice = () => jump(venice.area, venice.arrival.x, venice.arrival.z, venice.arrivalFacing,
  "VENICE · FEBRUARY 1912", veniceArrivalNote({ choice: journal.choiceOf, has: journal.hasFinished }),
  () => { if (!journal.hasFinished(VENICE_ARRIVED)) journal.recordFinished(VENICE_ARRIVED); });
// (1.8) The lift up to the Board floor (the first time is marked), and back down to the hall.
async function goUpstairsToBoard() {
  await travel(upstairs.area, upstairs.arrival, upstairs.arrivalFacing);
  if (!journal.hasFinished(UPSTAIRS_ARRIVED)) {
    journal.recordFinished(UPSTAIRS_ARRIVED);
    showNotice("CHRONOS · THE BOARD FLOOR", "Quiet carpet, glass offices, and the whole of London below the windows. Nobody comes to meet you.");
  }
}
const goDownFromBoard = () => travel(hq.area, hq.fromLift, hq.fromLiftFacing);
// (1.9) The café's back room, by the side door, and back out; and midnight falling after chapter one.
const enterBackRoom = () => travel(backRoom.area, backRoom.entrance, backRoom.entranceFacing);
const leaveBackRoom = () => travel(venice.area, venice.fromSideDoor, venice.fromSideDoorFacing);
// (1.10) Across the lagoon with the gondolier, and back to the square (the first crossing is marked).
async function crossToIsland() {
  await travel(island.area, island.arrival, island.arrivalFacing);
  const first = !journal.hasFinished(ISLAND_ARRIVED);
  if (first) journal.recordFinished(ISLAND_ARRIVED);
  showNotice("ISOLA DEI VETRI · BEFORE DAWN", first
    ? "An hour across water as still as milk, past islands you can't see. Then a stone landing, a bell tower leaning in the mist, and the orange glow of a furnace in an open shed."
    : "The glass island, the furnace, and the lagoon going pale.");
}
const crossBack = () => travel(venice.area, new Vector3(venice.gondolierSpot.x + 1.2, 0, venice.gondolierSpot.z + 1.2), 0.6);
let veniceTimeToPass = false;
async function passVeniceTime() {
  await travel(venice.area, player.root.position.clone(), player.root.rotation.y);
  showNotice("MIDNIGHT", "The fiddler packs up. The crowd thins and goes home in twos and threes, laughing. Mist comes up off the canal, and the café puts up its shutters. Its side door, just east of the front, is ajar.");
}
// To Lisbon (1.5): you arrive at the top of the street, looking down it to the river.
// (1.7) If you went home after chapter two, coming back it's the 31st.
const jumpToLisbon = () => { markThe31st(); return jumpToLisbonNow(); };
const markThe31st = () => { if (journal.hasFinished("wynn-choice") && !journal.hasFinished(LISBON_31ST)) journal.recordFinished(LISBON_31ST); };
const jumpToLisbonNow = () => jump(lisbon.area, lisbon.arrival.x, lisbon.arrival.z, lisbon.arrivalFacing,
  "LISBON · OCTOBER 1908", lisbonArrivalNote({ choice: journal.choiceOf, has: journal.hasFinished }),
  () => { if (!journal.hasFinished(LISBON_ARRIVED)) journal.recordFinished(LISBON_ARRIVED); });
// (1.6) The Pensão Estrela: in by the front door to the hall, up the stairs to her room, and back; or the back way,
// through the yard gate and up the back stairs straight to her room.
const enterHall = () => travel(pensao.hall.area, pensao.hall.entrance, pensao.hall.entranceFacing);
const leaveHall = () => travel(lisbon.area, lisbon.outsidePensao, lisbon.outsidePensaoFacing);
const goUpToWynn = () => travel(pensao.room.area, pensao.room.fromStairs, pensao.room.fromStairsFacing);
const goDownToHall = () => travel(pensao.hall.area, pensao.hall.fromUpstairs, pensao.hall.fromUpstairsFacing);
const enterByYard = () => travel(pensao.room.area, pensao.room.fromBack, pensao.room.fromBackFacing);
const leaveByBack = () => travel(lisbon.area, lisbon.outsideYard, lisbon.outsideYardFacing);
// (1.6) Through Rosa: one stop down the hill on the back platform of the tram, beside Mrs. Wynn; then up the back way.
async function rideTram(withWynn = true) {
  if (travelling) return;
  travelling = true;
  tramRiding = true;
  ridingWithWynn = withWynn;
  refreshStoryWorld();
  lisbonComers.conductor.person.root.setEnabled(false); // (he's at the front, driving)
  camera.snapTo(Math.PI, 0.22);
  const from = lisbon.tramStopZ, to = lisbon.tramParkedZ;
  await animate(9, k => {
    const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2; // gently away, gently to a stop
    lisbon.setTramZ(from + (to - from) * e);
    player.root.position.copyFrom(lisbon.tramPoint(0.45, 0.42, 3.75));
    player.root.rotation.y = Math.PI;
    if (withWynn) { wynnStop.root.position.copyFrom(lisbon.tramPoint(-0.45, 0.42, 3.75)); wynnStop.root.rotation.y = Math.PI; }
  });
  if (!withWynn) { tramRiding = false; travelling = false; await goToBelem(); return; }
  journal.recordFinished("tram-ride");
  tramRiding = false;
  travelling = false;
  const spot = lisbon.tramStopSpot;
  wynnStop.root.position.set(spot.x, lisbon.area.floorHeight(spot.x, spot.z), spot.z);
  showNotice("LISBON · THE RUA DO MIRANTE", "One stop down the hill, the bell ringing all the way. At the bottom she steps off without a word, and turns in at a green gate in the wall.");
  await enterByYard();
}
// (1.7) Off the tram at Belém (the first time is marked), and back up to the Rua do Mirante.
async function goToBelem() {
  await travel(belem.area, belem.arrival, belem.arrivalFacing);
  const first = !journal.hasFinished(BELEM_ARRIVED);
  if (first) journal.recordFinished(BELEM_ARRIVED);
  showNotice("BELÉM · 31 OCTOBER 1908", first
    ? "Forty minutes along the river, and the city thins to quays and gardens. The sun is going down behind the little fort on the water, and the lamps are being lit."
    : "The quay at Belém, the fort on the water, and the river going dark.");
}
const backFromBelem = new Vector3(lisbon.tramStopSpot.x - 1.2, 0, lisbon.tramStopSpot.z - 1.6);
const tramBackUp = () => travel(lisbon.area, backFromBelem, Math.PI);
// (1.7) The last choice: the way opens at the end of the quay (and takes Clara, or Kell), then closes.
async function openTheWay() {
  const look = Math.atan2(belem.way.x - player.root.position.x, belem.way.z - player.root.position.z);
  player.root.rotation.y = look;
  camera.snapTo(look, 0.12); // looking out past the end of the quay, at the way
  await animate(3, k => belem.setWay(k * k));
  sound.jump();
  await flashScreen(true);
  const choice = journal.choiceOf("belem-choice");
  if (choice === "help") claraBelem.root.setEnabled(false); else agent.root.setEnabled(false);
  await new Promise(resolve => window.setTimeout(resolve, 300));
  await flashScreen(false);
  await animate(2.5, k => belem.setWay(1 - k));
}
// (1.6) After you've chosen how to approach her, time passes in Lisbon: the night falls, or it's the next morning.
let lisbonTimeToPass = false;
async function passLisbonTime() {
  // (1.7) After chapter two: out into the street, and it's the 31st.
  if (journal.hasFinished("wynn-choice")) {
    markThe31st();
    await travel(lisbon.area, lisbon.outsidePensao, lisbon.outsidePensaoFacing);
    showNotice("THE 31ST OF OCTOBER", "Five days pass. You don't see Clara again: Dona Fernanda says she paid her bill this morning and went down to the river with one small bag. The tram for Belém is waiting at the stop.");
    return;
  }
  const view = { choice: journal.choiceOf, has: journal.hasFinished };
  await travel(lisbon.area, player.root.position.clone(), player.root.rotation.y);
  const way = journal.choiceOf("traveller");
  if (lisbonTime(view) === "morning") showNotice("THE NEXT MORNING", "Shutters opening, the first tram bell, bread on the air. Eight o'clock, she said, at the tram stop.");
  else if (way === "follow") showNotice("LATER THAT NIGHT", "The lanterns are lit. She has come out again and gone back down to the railing, alone. Her room at the top is empty.");
  else showNotice("LATER THAT NIGHT", "The lanterns are lit along the Rua do Mirante, and there's a light in the window at the very top of the Pensão Estrela.");
}
// The Société's pavilion: in through its door on the avenue, and back out facing the avenue.
const enterPavilion = () => travel(paris.pavilion.area, paris.pavilion.entrance, paris.pavilion.entranceFacing);
const leavePavilion = () => travel(paris.area, paris.outsideDoor, paris.outsideFacing);
// (1.3) Céleste's room, through the gate onto the Avenue de Suffren; and up the north pillar to the first floor.
const enterLodgings = () => travel(celesteRoom.area, celesteRoom.entrance, celesteRoom.entranceFacing);
const leaveLodgings = () => travel(paris.area, paris.outsideLodgings, paris.outsideLodgingsFacing);
const climbTower = () => travel(towerDeck.area, towerDeck.arrival, towerDeck.arrivalFacing);
const descendTower = () => travel(paris.area, paris.belowTower, paris.belowTowerFacing);
// (1.4) On up to the top of the tower, and back down to the first floor.
const climbToTop = () => travel(towerTop.area, towerTop.arrival, towerTop.arrivalFacing);
const descendTop = () => travel(towerDeck.area, towerDeck.fromTop, towerDeck.fromTopFacing);

// People who are only there in some versions of the story. Hale is in his room only if you were honest with Pike.
function refreshStoryWorld() {
  const haleHere = journal.choiceOf("clerk") === "honest";
  hale.root.setEnabled(haleHere && currentArea === lodging.room.area); // drawn only when you're in his room
  const obstacles = lodging.room.area.obstacles;
  const index = obstacles.indexOf(haleObstacle);
  if (haleHere && index < 0) obstacles.push(haleObstacle);
  if (!haleHere && index >= 0) obstacles.splice(index, 1);
  // The gate to the river stairs stands open once you know about Ada.
  street.setRiverGate(chapterComplete(journal.hasFinished));
  // The gate to the passage at the top of the street stands open once you know the way into the house.
  street.setPassageGate(hasWayIn({ choice: journal.choiceOf, has: journal.hasFinished }));
  // Hale at the river: by the stairs on the honest path, hiding behind the crates on the lie path; gone if you
  // kept lying to him there.
  const hiding = journal.choiceOf("clerk") === "lie";
  const spot = hiding ? wharf.haleHidingSpot : wharf.haleWatchSpot;
  const view = { choice: journal.choiceOf, has: journal.hasFinished };
  if (!haleRoute && (riverHale.root.position.x !== spot.x || riverHale.root.position.z !== spot.z)) { // only when the path changes
    riverHale.root.position.set(spot.x, 0, spot.z);
    riverHale.root.rotation.y = hiding ? 1.3 : -2.76; // hiding: towards where you'd come round the crates; else watching the watcher
    riverHaleObstacle.x = spot.x; riverHaleObstacle.z = spot.z;
  }
  // Once asked, Hale walks over to keep THE LEGACY's man talking (round the crates if he was hiding behind them),
  // and stays with him (see the render loop).
  if (haleDistracting(view) && !haleRoute) {
    const w = wharf.watcherBeat.west;
    haleRoute = [...(hiding ? [{ x: wharf.haleHidingSpot.x - 2, z: wharf.haleHidingSpot.z - 0.1 }] : []), { x: w.x - 1.1, z: w.z + 0.3 }];
    watcherRounds.distractWithHale(riverHale);
  }
  const haleThere = haleAtRiver(view);
  riverHale.root.setEnabled(haleThere && currentArea === wharf.area);
  const wharfObstacles = wharf.area.obstacles;
  const haleIndex = wharfObstacles.indexOf(riverHaleObstacle);
  if (haleThere && haleIndex < 0) wharfObstacles.push(riverHaleObstacle);
  if (!haleThere && haleIndex >= 0) wharfObstacles.splice(haleIndex, 1);
  // If Hale has gone (down the river with Ada), the watcher goes back to his rounds.
  if (!haleThere && haleRoute) { haleRoute = null; watcherRounds.distractWithHale(null); }
  // Ada at Nell's lamp, if that's where you took her.
  const adaWithNell = journal.choiceOf("ada") === "nell";
  adaStreet.root.setEnabled(adaWithNell && currentArea === street.area);
  const streetObstacles = street.area.obstacles;
  const adaIndex = streetObstacles.indexOf(adaStreetObstacle);
  if (adaWithNell && adaIndex < 0) streetObstacles.push(adaStreetObstacle);
  if (!adaWithNell && adaIndex >= 0) streetObstacles.splice(adaIndex, 1);
  // The Observer in the room at the top, if the watcher saw you.
  const observerHere = journal.choiceOf("seen") === "yes";
  observer.root.setEnabled(observerHere && currentArea === topRoom.area);
  const topObstacles = topRoom.area.obstacles;
  const observerIndex = topObstacles.indexOf(observerObstacle);
  if (observerHere && observerIndex < 0) topObstacles.push(observerObstacle);
  if (!observerHere && observerIndex >= 0) topObstacles.splice(observerIndex, 1);
  // (1.3) Paris: night falls once you've searched the Société's pavilion, and people come and go with it.
  const night = parisNight(view);
  paris.setNight(night);
  const place = (c: Comer, here: boolean) => {
    c.person.root.setEnabled(here && currentArea === c.area);
    const list = c.area.obstacles, i = list.indexOf(c.obstacle);
    if (here && i < 0) list.push(c.obstacle);
    if (!here && i >= 0) list.splice(i, 1);
  };
  // Jules moves to the workmen's gate at night (only when that changes, so he keeps facing you).
  if (julesAtNight !== night) {
    julesAtNight = night;
    const spot = night ? paris.julesNightSpot : paris.julesSpot;
    jules.root.position.set(spot.x, 0, spot.z);
    jules.root.rotation.y = night ? 0 : 1.63; // up the avenue, or watching the Société's door
    parisComers.jules.obstacle.x = spot.x; parisComers.jules.obstacle.z = spot.z;
  }
  // The man in grey: by the gate to Suffren if he's on your trail, otherwise far off beyond the hoarding, watching.
  const trail = greyOnYourTrail(view);
  if (greyNear !== trail) {
    greyNear = trail;
    const spot = trail ? paris.greySpot : paris.greyFarSpot;
    grey.root.position.set(spot.x, 0, spot.z);
    grey.root.rotation.y = trail ? 1.4 : 0; // facing the avenue (and you), or up the avenue from the far end
    parisComers.grey.obstacle.x = spot.x; parisComers.grey.obstacle.z = spot.z;
  }
  place(parisComers.flowerSeller, !night);
  place(parisComers.strollerLady, !night);
  place(parisComers.strollerMan, !night);
  place(parisComers.jules, true);
  place(parisComers.grey, night && !journal.hasFinished("heart-fate")); // (1.4) gone after the top of the tower
  place(parisComers.inspector, night && journal.choiceOf("guard") === "lie" && !journal.hasFinished("inspector"));
  place(parisComers.roux, night);
  place(celesteComer, journal.hasFinished("foreman") && !celesteOnTop(view));
  // (1.4) The top of the tower: Céleste (the truth), the man in grey (waiting on the bribe, else after you find the
  // heart), Lucien (the lie).
  const waiting = journal.choiceOf("guard") === "bribe";
  if (greyWaiting !== waiting) {
    greyWaiting = waiting;
    const spot = waiting ? towerTop.greyWaitingSpot : towerTop.greyArrivingSpot;
    greyTop.root.position.set(spot.x, 0, spot.z);
    greyTop.root.rotation.y = waiting ? Math.PI - 0.6 : -Math.PI / 2;
    topComers.grey.obstacle.x = spot.x; topComers.grey.obstacle.z = spot.z;
  }
  place(topComers.celeste, celesteOnTop(view));
  place(topComers.grey, greyAtTop(view));
  place(topComers.lucien, lucienAtTop(view));
  // (1.6) Lisbon: the time of day, who's out in the street, the tram, and where Mrs. Wynn is.
  lisbon.setTime(lisbonShownTime);
  pensao.setTime(lisbonShownTime);
  const out = lisbonPeople(view, lisbonShownTime);
  place(lisbonComers.newsboy, out.newsboy);
  place(lisbonComers.photographer, out.photographer);
  place(lisbonComers.rosa, out.rosa);
  place(lisbonComers.watchman, out.watchman);
  const atStop = (lisbonShownTime === "morning" && !journal.hasFinished("tram-ride")) || journal.hasFinished(LISBON_31ST); // (1.7) the tram to Belém
  if (conductorAtStop !== atStop) {
    conductorAtStop = atStop;
    const spot = atStop ? lisbon.morningConductorSpot : lisbon.conductorSpot;
    conductor.root.position.set(spot.x, lisbon.area.floorHeight(spot.x, spot.z), spot.z);
    lisbonComers.conductor.obstacle.x = spot.x; lisbonComers.conductor.obstacle.z = spot.z;
  }
  if (!tramRiding) {
    place(lisbonComers.conductor, out.conductor);
    lisbon.setTramZ(atStop ? lisbon.tramStopZ : lisbon.tramParkedZ);
  }
  place(travellerComer, wynnAtRailing(view));
  place(lisbonComers.wynnStop, wynnAtStop(view) || (tramRiding && ridingWithWynn));
  // (1.7) Belém: Clara, Mr. Kell and (on one path) Dr. Shaw.
  place(belemComers.clara, claraAtBelem(view));
  place(belemComers.agent, agentAtBelem(view));
  place(belemComers.shaw, shawAtBelem(view));
  place(lisbonComers.wynnRoom, wynnInRoom(view));
  // (1.8) Venice: the white mask at the bridge goes once you've found him.
  place(bautaBridgeComer, !journal.hasFinished("bauta-bridge"));
  // (1.9) Midnight: the square empties, Lucia by the bridge, Tomas in the back room.
  venice.setNight(veniceShownNight);
  for (const c of duskComers) place(c, !veniceShownNight);
  place(luciaComer, veniceShownNight && luciaAtBridge(view));
  place(tomasComer, veniceShownNight && tomasInBackRoom(view));
  place(cookComer, newYorkShown !== "late"); // (1.12)
  place(haleCellarComer, haleInCellar(view)); // (1.13) she goes up the stairs if you give her the switch
  place(craneCellarComer, craneInCellar(view)); // (1.13) he goes through if you let the ring open
  place(craneHQComer, craneAtChronos(view)); // (1.14) ...and turns up at Chronos
  alps.setPhase(alpsShown, currentArea === alps.area); // (1.15) (1.16)
  place(vossComer, vossAtObservatory(view) && !journal.hasFinished("brandt-fate")); // (1.15) he leaves once she's decided
  rome.setPhase(romeShownDusk, currentArea === rome.area); // (1.18) dusk
  place(heddaComer, !journal.hasFinished("hedda"));
  place(adlerComer, journal.choiceOf("adler") !== "card" && !journal.hasFinished("berlin-enter")); // (1.19) (1.20) inside at nine
  place(heddaHallComer, heddaInHall(view)); // (1.20)
  { const c = lenzChoice(view); house.setRing(!c ? "humming" : c === "keep" ? "gone" : "dead", currentArea === house.cellar); }
  // (1.10) Ms. Vale: on the island once you've looked round; in her office upstairs unless she's gone.
  place(vale1912Comer, valeOnIsland(view));
  place(valeComer, valeInOffice(view));
  // The five bars on the timeline wall at HQ follow your decisions.
  cameos.refresh(view, currentArea); // (1.14) the small things the cameos leave behind
  hq.setMeasures(timelineOf({ choice: journal.choiceOf, has: journal.hasFinished }).measures.map(m => m.value));
}

// The closing card for each chapter, shown once.
let chapterCardOpen = false;
function checkChapterEnd() {
  if (chapterComplete(journal.hasFinished) && !journal.hasFinished(CHAPTER_END)) {
    journal.recordFinished(CHAPTER_END);
    chapterCardOpen = true;
    showChapterCard(CHAPTER_END_TITLE, CHAPTER_END_TEXT);
  }
  // Chapter two: the card says where Ada went.
  if (chapterTwoComplete(journal.hasFinished) && !journal.hasFinished(CHAPTER_TWO_END)) {
    journal.recordFinished(CHAPTER_TWO_END);
    chapterCardOpen = true;
    showChapterCard(CHAPTER_TWO_END_TITLE, chapterTwoEndText(journal.choiceOf("ada"), journal.choiceOf("seen") === "yes"));
  }
  // Chapter three, and the first mission: what you did with the book, and your main decisions.
  if (missionComplete(journal.hasFinished) && !journal.hasFinished(MISSION_END)) {
    journal.recordFinished(MISSION_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(MISSION_END_TITLE, missionEndText(view), missionDecisions(view));
  }
  // The second mission, chapter one (Paris): once you've searched the empty pavilion.
  if (parisChapterComplete(journal.hasFinished) && !journal.hasFinished(PARIS_CHAPTER_END)) {
    journal.recordFinished(PARIS_CHAPTER_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(PARIS_CHAPTER_END_TITLE, parisChapterEndText(view), parisDecisions(view), undefined, PARIS_MISSION_TITLE);
  }
  // (1.3) Chapter two in Paris: once you've found Céleste and told her (or not) who you are.
  if (parisChapterTwoComplete(journal.hasFinished) && !journal.hasFinished(PARIS_CHAPTER_TWO_END)) {
    journal.recordFinished(PARIS_CHAPTER_TWO_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(PARIS_CHAPTER_TWO_END_TITLE, parisChapterTwoEndText(view), parisDecisions(view), undefined, PARIS_MISSION_TITLE);
  }
  // (1.4) The end of the second mission: the heart's fate, and your main decisions in Paris.
  if (parisMissionComplete(journal.hasFinished) && !journal.hasFinished(PARIS_MISSION_END)) {
    journal.recordFinished(PARIS_MISSION_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(PARIS_MISSION_END_TITLE, parisMissionEndText(view), parisMissionDecisions(view), undefined, PARIS_MISSION_TITLE);
  }
  // (1.5) The third mission, chapter one (Lisbon): once you've chosen how to approach Mrs. Wynn.
  if (lisbonChapterComplete(journal.hasFinished) && !journal.hasFinished(LISBON_CHAPTER_END)) {
    journal.recordFinished(LISBON_CHAPTER_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(LISBON_CHAPTER_END_TITLE, lisbonChapterEndText(view), lisbonDecisions(view), undefined, LISBON_MISSION_TITLE);
  }
  // (1.6) Chapter two in Lisbon: once you've answered Clara.
  if (lisbonChapterTwoComplete(journal.hasFinished) && !journal.hasFinished(LISBON_CHAPTER_TWO_END)) {
    journal.recordFinished(LISBON_CHAPTER_TWO_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(LISBON_CHAPTER_TWO_END_TITLE, lisbonChapterTwoEndText(view), lisbonChapterTwoDecisions(view), undefined, LISBON_MISSION_TITLE);
  }
  // (1.7) The end of the third mission: what happened at Belém, and your main decisions in Lisbon.
  if (lisbonMissionComplete(journal.hasFinished) && !journal.hasFinished(LISBON_MISSION_END)) {
    journal.recordFinished(LISBON_MISSION_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(LISBON_MISSION_END_TITLE, lisbonMissionEndText(view), lisbonMissionDecisions(view), undefined, LISBON_MISSION_TITLE);
  }
  // (1.8) The fourth mission, chapter one: once you've found the man from 2048 in Venice.
  if (boardChapterComplete(journal.hasFinished) && !journal.hasFinished(BOARD_CHAPTER_END)) {
    journal.recordFinished(BOARD_CHAPTER_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(BOARD_CHAPTER_END_TITLE, boardChapterEndText(view), boardDecisions(view), undefined, BOARD_MISSION_TITLE);
  }
  // (1.9) Chapter two: once you've decided about Tomas.
  if (boardChapterTwoComplete(journal.hasFinished) && !journal.hasFinished(BOARD_CHAPTER_TWO_END)) {
    journal.recordFinished(BOARD_CHAPTER_TWO_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(BOARD_CHAPTER_TWO_END_TITLE, boardChapterTwoEndText(view), boardChapterTwoDecisions(view), undefined, BOARD_MISSION_TITLE);
  }
  // (1.12) The end of chapter two: what you told Mr. Crane.
  if (rippleChapterTwoComplete(journal.hasFinished) && !journal.hasFinished(RIPPLE_CHAPTER_TWO_END)) {
    journal.recordFinished(RIPPLE_CHAPTER_TWO_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(RIPPLE_CHAPTER_TWO_END_TITLE, rippleChapterTwoEndText(view), rippleChapterTwoDecisions(view), undefined, RIPPLE_MISSION_TITLE);
  }
  // (1.14) The sixth mission, chapter one: you meet Dr. Brandt.
  if (crystalChapterComplete(journal.hasFinished) && !journal.hasFinished(CRYSTAL_CHAPTER_END)) {
    journal.recordFinished(CRYSTAL_CHAPTER_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(CRYSTAL_CHAPTER_END_TITLE, crystalChapterEndText(view), crystalDecisions(view), undefined, CRYSTAL_MISSION_TITLE);
  }
  // (1.15) Chapter two: what Dr. Brandt does about Herr Voss.
  if (crystalChapterTwoComplete(journal.hasFinished) && !journal.hasFinished(CRYSTAL_CHAPTER_TWO_END)) {
    journal.recordFinished(CRYSTAL_CHAPTER_TWO_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(CRYSTAL_CHAPTER_TWO_END_TITLE, crystalChapterTwoEndText(view), crystalChapterTwoDecisions(view), undefined, CRYSTAL_MISSION_TITLE);
  }
  // (1.16) The end of the sixth mission: what the bill of sale says now.
  if (crystalMissionComplete(journal.hasFinished) && !journal.hasFinished(CRYSTAL_MISSION_END)) {
    journal.recordFinished(CRYSTAL_MISSION_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(CRYSTAL_MISSION_END_TITLE, crystalMissionEndText(view), crystalMissionDecisions(view), undefined, CRYSTAL_MISSION_TITLE);
  }
  // (1.17) The seventh mission, chapter one: Lycus and his last stone.
  if (idesChapterComplete(journal.hasFinished) && !journal.hasFinished(IDES_CHAPTER_END)) {
    journal.recordFinished(IDES_CHAPTER_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(IDES_CHAPTER_END_TITLE, idesChapterEndText(view), idesDecisions(view), undefined, IDES_MISSION_TITLE);
  }
  // (1.18) The end of the seventh mission: Dr. Wolff.
  if (idesMissionComplete(journal.hasFinished) && !journal.hasFinished(IDES_MISSION_END)) {
    journal.recordFinished(IDES_MISSION_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(IDES_MISSION_END_TITLE, idesMissionEndText(view), idesMissionDecisions(view), undefined, IDES_MISSION_TITLE);
  }
  // (1.19) The eighth mission, chapter one: Paul Adler.
  if (legacyChapterComplete(journal.hasFinished) && !journal.hasFinished(LEGACY_CHAPTER_END)) {
    journal.recordFinished(LEGACY_CHAPTER_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(LEGACY_CHAPTER_END_TITLE, legacyChapterEndText(view), legacyDecisions(view), undefined, LEGACY_MISSION_TITLE);
  }
  // (1.20) The end of the last mission, and then of the game.
  if (legacyMissionComplete(journal.hasFinished) && !journal.hasFinished(LEGACY_MISSION_END)) {
    journal.recordFinished(LEGACY_MISSION_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(LEGACY_MISSION_END_TITLE, legacyMissionEndText(view), legacyMissionDecisions(view), undefined, LEGACY_MISSION_TITLE);
  }
  if (gameComplete(journal.hasFinished) && !journal.hasFinished(GAME_END)) {
    journal.recordFinished(GAME_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(GAME_END_TITLE, gameEndText(view), gameEndDecisions(view), undefined, "THE END");
  }
  // (1.13) The end of the fifth mission: what happened at midnight in the cellar.
  if (rippleMissionComplete(journal.hasFinished) && !journal.hasFinished(RIPPLE_MISSION_END)) {
    journal.recordFinished(RIPPLE_MISSION_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(RIPPLE_MISSION_END_TITLE, rippleMissionEndText(view), rippleMissionDecisions(view), undefined, RIPPLE_MISSION_TITLE);
  }
  // (1.11) The end of the fifth mission's first chapter: you sit down opposite Mr. Crane.
  if (rippleChapterComplete(journal.hasFinished) && !journal.hasFinished(RIPPLE_CHAPTER_END)) {
    journal.recordFinished(RIPPLE_CHAPTER_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(RIPPLE_CHAPTER_END_TITLE, rippleChapterEndText(view), rippleDecisions(view), undefined, RIPPLE_MISSION_TITLE);
  }
  // (1.10) The end of the fourth mission: what became of the small ring.
  if (boardMissionComplete(journal.hasFinished) && !journal.hasFinished(BOARD_MISSION_END)) {
    journal.recordFinished(BOARD_MISSION_END);
    chapterCardOpen = true;
    const view = { choice: journal.choiceOf, has: journal.hasFinished };
    showChapterCard(BOARD_MISSION_END_TITLE, boardMissionEndText(view), boardMissionDecisions(view), undefined, BOARD_MISSION_TITLE);
  }
}
function closeChapterCard() {
  chapterCardOpen = false;
  hideChapterCard();
  if (lisbonTimeToPass) { lisbonTimeToPass = false; void passLisbonTime(); } // (1.6) the night falls, or the morning comes
  if (veniceTimeToPass) { veniceTimeToPass = false; void passVeniceTime(); } // (1.9) midnight in Venice
}
onChapterCardClose(closeChapterCard);
// The timeline wall at HQ: the same card, in the Chronos look, with what the records say now and the five measures.
function showTimeline() {
  const timeline = timelineOf({ choice: journal.choiceOf, has: journal.hasFinished });
  chapterCardOpen = true;
  showChapterCard("THE TIMELINE · 1888 → 2048", timeline.intro, timeline.records, { bars: timeline.measures });
}

// ---- Saving ----
// Progress is saved in this browser whenever something is recorded in the journal, after going through a
// door, every few seconds (your position), and when the page is hidden or closed.
const saved = loadSave();
let resetting = false; // true while starting a new game, so nothing is saved again before the reload
function saveGame(evenInMenu = false) {
  if (resetting || travelling) return;
  if (menuOpen && !evenInMenu) return; // (1.0) nothing is saved behind the main menu unless you choose to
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
const journal = createJournal(MISSION_TITLE, [...OBJECTIVES, ...PARIS_OBJECTIVES, ...LISBON_OBJECTIVES, ...BOARD_OBJECTIVES, ...RIPPLE_OBJECTIVES, ...CRYSTAL_OBJECTIVES, ...IDES_OBJECTIVES, ...LEGACY_OBJECTIVES], saved, saveGame); // missions one to eight
const interactables = [...createWhitechapelInteractables({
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
  goDownstairs,
  riverGate: street.riverGate,
  wharfStairs: wharf.stairs,
  goDownToRiver,
  goUpToStreet,
  lanternDoor: wharf.pubDoor,
  lanternExit: lantern.exitDoor,
  passageGate: street.passageGate,
  houseExit: kitchen.exitDoor,
  enterHouse,
  leaveHouse,
  kitchenTray: kitchen.traySpot,
  bellBoard: kitchen.bellSpot,
  backStairs: kitchen.stairsDoor,
  topRoomExit: topRoom.exitDoor,
  goUpToTopRoom,
  goDownToKitchen,
  theMark: topRoom.markSpot,
  afterBookFate,
  theBook: topRoom.bookSpot,
  observer: observer.root,
  shaw: shaw.root,
  hayes: hayes.root,
  technician: technician.root,
  ringSpot: hq.ringSpot,
  jumpTo1888,
  arrivalSpot,
  jumpHome,
  timelineSpot: hq.timelineSpot,
  showTimeline,
  enterLantern,
  leaveLantern,
  riverLandlady: riverLandlady.root,
  lighterman: lighterman.root,
  waterman: waterman.root,
  riverHale: riverHale.root,
  mudlark: mudlark.root,
  watcher: watcher.root,
  ada: ada.root,
  adaKnock: wharf.adaKnock,
  adaStreet: adaStreet.root,
  watcherSight: () => (lastSight = watcherRounds.sight(wharf.adaKnock, performance.now() / 1000)),
  pipDistraction: () => {
    watcherRounds.distractWithPip(mudlark.root.position, performance.now() / 1000, 30);
    showNotice("CUTTER'S WHARF", "A crash of barrels at the west end, and a boy yelling blue murder. The gentleman in grey turns to look. Go now.");
  }
}), ...createParisInteractables({
  shaw: shaw.root,
  hayes: hayes.root,
  technician: technician.root,
  ringSpot: hq.ringSpot,
  jumpByRing,
  parisArrival: paris.arrival,
  jumpHome,
  lamplighter: lamplighter.root,
  flowerSeller: flowerSeller.root,
  cafeOwner: cafeOwner.root,
  journalist: journalist.root,
  jules: jules.root,
  guard: guard.root,
  societyDoor: paris.societyDoor,
  enterPavilion,
  pavilionExit: paris.pavilion.exitDoor,
  leavePavilion,
  ringMarks: paris.pavilion.ringSpot,
  blueprint: paris.pavilion.blueprintSpot,
  grey: grey.root,
  inspector: inspector.root,
  roux: roux.root,
  lodgingsGate: paris.lodgingsGate,
  enterLodgings,
  lodgingsExit: celesteRoom.exitDoor,
  leaveLodgings,
  letterSpot: celesteRoom.letterSpot,
  notebookSpot: celesteRoom.notebookSpot,
  ticketSpot: celesteRoom.ticketSpot,
  climbTower,
  towerStairs: towerDeck.stairsDown,
  descendTower,
  julesDeck: julesDeck.root,
  foreman: foreman.root,
  celeste: celeste.root,
  towerView: towerDeck.viewSpot,
  stairsUp: towerDeck.stairsUp,
  climbToTop,
  topStairs: towerTop.stairsDown,
  descendTop,
  topView: towerTop.viewSpot,
  lanternDoor: towerTop.lanternDoor,
  keeper: keeper.root,
  celesteTop: celesteTop.root,
  greyTop: greyTop.root,
  lucienTop: lucienTop.root
}), ...createLisbonInteractables({
  shaw: shaw.root,
  hayes: hayes.root,
  lisbonArrival: lisbon.arrival,
  jumpHome,
  heightAt: lisbon.heightAt,
  newsboy: newsboy.root,
  conductor: conductor.root,
  rosa: rosa.root,
  amelia: amelia.root,
  photographer: photographer.root,
  traveller: traveller.root,
  pensaoDoor: lisbon.pensaoDoor,
  viewSpot: lisbon.viewSpot,
  watchman: watchman.root,
  fernanda: fernanda.root,
  wynnStop: wynnStop.root,
  wynnRoom: wynnRoom.root,
  enterHall,
  hallExit: pensao.hall.exitDoor,
  leaveHall,
  hallStairs: pensao.hall.stairs,
  goUpstairs: goUpToWynn,
  roomStairsDoor: pensao.room.stairsDoor,
  goDownstairs: goDownToHall,
  roomBackDoor: pensao.room.backDoor,
  leaveByBack,
  yardGate: lisbon.yardGate,
  enterByYard,
  rideTram: () => void rideTram(),
  trunk: pensao.room.trunkSpot,
  wardrobe: pensao.room.wardrobeSpot,
  telescope: pensao.room.telescopeSpot,
  desk: pensao.room.deskSpot,
  postcards: lisbon.postcards,
  tramStop: lisbon.tramStopSpot,
  rideToBelem: () => void rideTram(false),
  belemTram: belem.tramStop,
  tramBackUp,
  fortKeeper: fortKeeper.root,
  tideBoard: belem.tideBoard,
  claraBelem: claraBelem.root,
  agent: agent.root,
  shawBelem: shawBelem.root,
  shipBell: belem.bellSpot
}), ...createBoardInteractables({
  shaw: shaw.root,
  liftUp: hq.staffDoor,
  goUp: () => void goUpstairsToBoard(),
  liftDown: upstairs.liftDoor,
  goDown: goDownFromBoard,
  vale: vale.root,
  penrose: penrose.root,
  kade: kade.root,
  sealLog: upstairs.sealLog,
  records: upstairs.recordsSpot,
  maskSpot: upstairs.maskSpot,
  tableSpot: upstairs.tableSpot,
  veniceArrival: venice.arrival,
  jumpHome,
  seller: maskSeller.root,
  gondolier: gondolier.root,
  musician: musician.root,
  bautaDancer: bautaDancer.root,
  bautaCafe: bautaCafe.root,
  bautaBridge: bautaBridge.root,
  sideDoor: venice.sideDoor,
  enterBackRoom,
  backRoomExit: backRoom.exitDoor,
  leaveBackRoom,
  tomas: tomas.root,
  lucia: lucia.root,
  backTable: backRoom.tableSpot,
  crossToIsland: () => void crossToIsland(),
  boatSpot: island.boatSpot,
  crossBack,
  orso: orso.root,
  drawing: island.drawingSpot,
  shell: island.shellSpot,
  goldMask: island.maskSpot,
  vale1912: vale1912.root,
  valeOffice: upstairs.valeSpot
}), ...createRippleInteractables({
  kade: kade.root,
  hayes: hayes.root,
  newYorkArrival: newYork.arrival,
  jumpHome,
  newsboy: sal.root,
  doorman: doorman.root,
  cook: cook.root,
  clubDoor: newYork.clubDoor,
  kitchenDoor: newYork.kitchenDoor,
  enterFront: () => void enterClub(true),
  enterKitchen: () => void enterClub(false),
  frontExit: club.frontExit,
  kitchenExit: club.kitchenExit,
  leaveFront: () => void travel(newYork.area, newYork.outsideClub, newYork.outsideClubFacing),
  leaveKitchen: () => void travel(newYork.area, newYork.outsideKitchen, newYork.outsideKitchenFacing),
  afterClubWay,
  singer: singer.root,
  barman: clubBarman.root,
  crane: crane.root,
  goUpToRoof: () => void travel(rooftop.area, rooftop.arrival, rooftop.arrivalFacing),
  roofLadder: rooftop.ladderSpot,
  goDownFromRoof: () => void travel(newYork.area, newYork.outsideClub, newYork.outsideClubFacing),
  missHale: missHale.root,
  craneRoof: craneRoof.root,
  greenhouse: rooftop.greenhouseSpot,
  shaw: shaw.root,
  enterCellar: () => void enterCellar(),
  cellarStairs: cellar.stairs,
  leaveCellar: () => void travel(newYork.area, newYork.outsideKitchen, newYork.outsideKitchenFacing),
  haleCellar: haleCellar.root,
  craneCellar: craneCellar.root,
  wiring: cellar.wiringSpot,
  notebook: cellar.notebookSpot,
  crack: cellar.crackSpot
}), ...createCrystalInteractables({
  kade: kade.root,
  hayes: hayes.root,
  craneHQ: craneHQ.root,
  alpsArrival: alps.arrival,
  jumpHome,
  stationMaster: stationMaster.root,
  cheesemaker: cheesemaker.root,
  guide: guide.root,
  car: alps.carSpot,
  goUp: () => void enterObservatory(),
  observatoryExit: observatory.exit,
  goDown: () => void travel(alps.area, alps.fromObservatory, alps.fromObservatoryFacing),
  brandt: brandt.root,
  crystals: observatory.crystalsSpot,
  board: observatory.boardSpot,
  hutDoor: alps.hutDoor,
  enterHut: () => void travel(hut.area, hut.entrance, hut.entranceFacing),
  hutExit: hut.exit,
  leaveHut: () => void travel(alps.area, alps.fromHut, alps.fromHutFacing),
  hutCase: hut.caseSpot,
  hutLetter: hut.letterSpot,
  hutCoat: hut.coatSpot,
  voss: voss.root,
  waitForDawn: () => void (async () => { // (1.16) the night passes behind a fade, and it's dawn
    journal.recordFinished(ALPS_DAWN);
    await travel(observatory.area, observatory.crystalsSpot.add(new Vector3(1.2, 0, 0.6)), -Math.PI / 2);
    showNotice("THE SONNHORN OBSERVATORY · DAWN", "The slit in the dome turns from black to grey to rose. Somewhere far below, a cowbell. Dr. Brandt stands up, stiff, and goes to the big mirror.");
  })()
}), ...createIdesInteractables({
  kade: kade.root,
  hayes: hayes.root,
  romeArrival: rome.arrival,
  jumpHome,
  baker: baker.root,
  boy: romanBoy.root,
  wine: wineKeeper.root,
  lycus: lycus.root,
  waitSpot: rome.waitSpot,
  waitForDusk: () => void (async () => { // (1.18) the afternoon passes behind a fade
    journal.recordFinished(ROME_DUSK);
    await travel(rome.area, rome.waitSpot.add(new Vector3(0.9, 0, 1.4)), Math.PI);
    showNotice("ROME · DUSK", "The street goes gold, then pink, then blue. Lamps in the shops. Somebody is singing, badly, in a room upstairs. And a grey cloak comes up the street from the Forum, and goes in beside the wine shop.");
  })(),
  stairs: rome.stairs,
  goUpstairs: () => void travel(romeRoom.area, romeRoom.entrance, romeRoom.entranceFacing),
  roomExit: romeRoom.exit,
  goDownstairs: () => void travel(rome.area, rome.fromStairs, rome.fromStairsFacing),
  hedda: hedda.root,
  table: romeRoom.tableSpot
}), ...createLegacyInteractables({
  berlinArrival: berlin.arrival,
  jumpHome,
  otto: otto.root,
  liesl: liesl.root,
  kruger: kruger.root,
  adler: adler.root,
  gate: berlin.gateSpot,
  goIn: () => void (journal.choiceOf("adler") === "key"
    ? travel(house.cellar, house.cellarEntrance, house.cellarEntranceFacing)
    : travel(house.hall, house.hallEntrance, house.hallEntranceFacing)),
  hallExit: house.hallExit,
  leaveHall: () => void travel(berlin.area, berlin.gateSpot.add(new Vector3(0, 0, 0.8)), 0),
  photo: house.photoSpot,
  members: house.membersSpot,
  hedda: heddaHall.root,
  stairsDown: house.stairsDown,
  goDown: () => void travel(house.cellar, house.cellarEntrance, house.cellarEntranceFacing),
  cellarExit: house.cellarExit,
  goUp: () => void travel(house.hall, house.fromCellar, house.fromCellarFacing),
  ring: house.ringSpot,
  lenz: lenz.root,
  hayes: hayes.root
}), ...cameos.interactables];
// Things already read in an earlier visit are marked done (dimmed markers, "repeat" lines, no second clue).
for (const item of interactables) item.done = journal.hasFinished(item.id);
const interactions = createInteractions(scene, player.root, interactables, {
  finished: (item, clues) => {
    // (1.7) The last choice at Belém: the way opens first, then it's recorded and the mission card shows.
    if (item.id === "belem-choice" && !journal.hasFinished("belem-choice")) {
      travelling = true;
      void openTheWay().then(() => {
        travelling = false;
        if (clues.length > 0) sound.journal();
        journal.recordFinished(item.id, clues);
        checkChapterEnd();
        refreshStoryWorld();
      });
      return;
    }
    if (clues.length > 0) sound.journal();
    // After Ada's scene: whether THE LEGACY's man saw you at the Mary Ellen (remembered for the ending card and chapter three).
    if (item.id === "ada" && journal.choiceOf("seen") === undefined) {
      journal.recordChoice("seen", lastSight === "seen" ? "yes" : "no", SEEN_DECISIONS[lastSight]);
    }
    journal.recordFinished(item.id, clues);
    // (1.6) Searching her room: when you've found the third thing, she comes back.
    if (item.id === "bauta-bridge") veniceTimeToPass = true; // (1.9) after the chapter card, midnight
    if (isIslandFind(item.id) && islandFindsCount(journal.hasFinished) === 3) showNotice("ISOLA DEI VETRI", "A boat bumps against the landing. Quick light steps on the stones, and someone in a long grey coat walks past you to the furnace without a glance.");
    if (isHutFind(item.id) && hutFindsCount(journal.hasFinished) === 3) showNotice("THE CHEESE HUT", "Through the little window: a lantern, far up the mountain, bobbing slowly towards the blue dome.");
    if (item.id === "belem-time") showNotice("BELÉM", "Footsteps along the quay from the tram: quick, and too neat for the quay.");
    if (isSearch(item.id) && searchedCount(journal.hasFinished) === 3) showNotice("THE ROOM AT THE TOP", "Footsteps on the back stairs. The door opens behind you.");
    checkChapterEnd();
    refreshStoryWorld(); // e.g. the river gate opens once you know about Ada
  },
  chose: (item, option) => {
    if (item.id === "ring") { ringDestination = option.id; return; } // where the ring sends you isn't a story decision
    journal.recordChoice(item.id, option.id, option.decision);
    if (item.id === "book-fate") leavingWithBook = true;
    if (item.id === "cellar-fate") cellar.setRing(false); // (1.13) midnight: the ring goes dark, whatever you chose
    if (item.id === "traveller" || item.id === "wynn-choice") lisbonTimeToPass = true; // (1.6) after the chapter card; (1.7) to the 31st
    refreshStoryWorld();
  },
  view: { choice: journal.choiceOf, has: journal.hasFinished }
});
refreshStoryWorld();

// The journal can't open in the middle of a conversation, and nothing else reacts while it (or the chapter card) is open.
// (1.0) The main menu is shown on launch, over the world; nothing in the game reacts until it's gone.
let menuOpen = !skipMenuThisTime();
const somethingOpen = () => menuOpen || journal.isOpen() || chapterCardOpen;
const toggleJournal = () => { if (!menuOpen && !interactions.isBusy() && !travelling && !chapterCardOpen) journal.toggle(); };
onObjectiveClick(toggleJournal);
const controls = createControls({
  interact: () => {
    if (menuOpen) return;
    if (chapterCardOpen) closeChapterCard();
    else if (!journal.isOpen() && !travelling) interactions.interact();
  },
  journal: toggleJournal,
  back: () => { if (menuOpen) return; if (chapterCardOpen) closeChapterCard(); else if (journal.isOpen()) journal.close(); },
  choose: (number) => { if (!somethingOpen()) interactions.choose(number); }
});
const stats = createStatsDisplay(engine, scene);
setupFullscreenButton();
onNewGame(newGame);

// Start where you left off, or (a new game) at Chronos HQ in 2048, in front of the ring, facing down the hall
// towards Dr. Shaw. The CHRONOS_START marker turns on the HQ objectives (older saves don't have it).
const savedArea = allAreas.find(a => a.name === saved?.area);
if (!saved) {
  journal.recordFinished(CHRONOS_START);
  applyArea(hq.area);
  player.root.position.set(hq.fromRing.x, 0, hq.fromRing.z);
  player.root.rotation.y = hq.fromRingFacing;
  camera.snapTo(hq.fromRingFacing);
  saveGame();
} else if (savedArea) {
  applyArea(savedArea);
  player.root.position.set(saved.x, 0, saved.z);
  keepPlayerInArea(player.root, savedArea); // never start inside a wall, even if the room changed since
  player.root.rotation.y = saved.facing;
  camera.snapTo(saved.facing);
} else {
  applyArea(street.area);
}
const gameRoot = document.getElementById("game-root")!;
if (menuOpen) showMainMenu(gameRoot, {
  hasSave: !!saved,
  newGame,
  quit: saveGame,
  closed: () => { menuOpen = false; }
});
// (1.0) The MAIN MENU button during play: asks whether to save, then shows the menu (CONTINUE carries straight on).
// While the menu is up the game isn't saved by the timer, so NO really leaves the last save as it was.
const menuButton = document.getElementById("menu-button") as HTMLButtonElement;
menuButton.addEventListener("click", (e) => {
  e.stopPropagation();
  menuButton.blur();
  if (menuOpen || travelling) return;
  menuOpen = true;
  showMainMenu(gameRoot, {
    hasSave: true,
    newGame,
    quit: () => saveGame(true),
    closed: () => { menuOpen = false; },
    askSave: () => saveGame(true)
  });
});
window.setInterval(() => saveGame(), 3000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveGame(); });
window.addEventListener("pagehide", () => saveGame());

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

// (1.0) Frame rate: 30 or 60, picked with the FPS button (top right). Every launch starts at 30: steadier and
// kinder to a phone's battery. At 30, every other screen refresh is skipped (with a little slack, so a refresh
// that comes a hair early still counts).
let fpsCap = 30;
const fpsButton = document.getElementById("fps-button") as HTMLButtonElement;
fpsButton.addEventListener("click", (e) => {
  e.stopPropagation();
  fpsButton.blur();
  fpsCap = fpsCap === 30 ? 60 : 30;
  fpsButton.textContent = fpsCap + " FPS";
});
let last = performance.now();
const playerEyes = new Vector3(); // where the player's eyes are, so people can look them in the eye
engine.runRenderLoop(() => {
  const now = performance.now();
  if (now - last < 1000 / fpsCap - 4) return; // too soon for the chosen frame rate: skip this refresh
  fitCanvas();
  const dt = Math.min(0.04, (now - last) / 1000);
  last = now;
  const time = now / 1000;
  let speed = 0;
  if (!interactions.isBusy() && !somethingOpen() && !travelling) speed = movePlayer(player.root, controls.read(), camera, currentArea, dt);
  animatePlayer(speed, dt, time);
  sound.footsteps(speed, dt);
  if (currentArea === wharf.area) wharf.update(time); // ripples and light on the water
  if (currentArea === newYork.area) newYork.updateSnow(dt); // (1.11) the snow falling
  if (currentArea === rooftop.area) rooftop.updateSnow(dt); // (1.12)
  if (currentArea === cellar.area) cellar.update(dt); // (1.13) the ring's light flickering
  // Ada steps out on deck only while she's talking to you, once her door opens (the third page). Without Nell's
  // word she stays inside ("not yet" conversations don't count as talking to her).
  ada.root.setEnabled(currentArea === wharf.area && interactions.activeId() === "ada" && interactions.activePage() >= 2);
  playerEyes.set(player.root.position.x, player.root.position.y + EYE_HEIGHT * 1.05, player.root.position.z);
  people.forEach((person, i) => {
    const distance = Math.hypot(player.root.position.x - person.root.position.x, player.root.position.z - person.root.position.z);
    // each person on their own timing; the one you're talking to moves their mouth while their line is up
    animateIdlePerson(person, dt, time, distance < 3, i * 7, playerEyes, interactions.speaking(person.root, time));
  });
  // The constable stops when you're near him on the street (or talking to him), and walks on when you leave.
  const constableDistance = Math.hypot(player.root.position.x - constable.root.position.x, player.root.position.z - constable.root.position.z);
  constableRounds(dt, currentArea === street.area && constableDistance < 3);
  // THE LEGACY's man walks the quay (and stops when you're near him); Hale walks over to him once asked.
  if (currentArea === wharf.area) {
    const watcherDistance = Math.hypot(player.root.position.x - watcher.root.position.x, player.root.position.z - watcher.root.position.z);
    watcherRounds.update(dt, time, watcherDistance < 3);
    if (haleRoute) {
      let walking = false;
      if (haleRoute.length > 0) {
        if (walkTowards(riverHale, haleRoute[0], dt, 1.1)) haleRoute.shift();
        walking = haleRoute.length > 0;
      }
      const haleDistance = Math.hypot(player.root.position.x - riverHale.root.position.x, player.root.position.z - riverHale.root.position.z);
      if (!walking && haleDistance > 2.5) { // there: he faces the man he's keeping busy (unless you come over)
        riverHale.root.rotation.y = Math.atan2(watcher.root.position.x - riverHale.root.position.x, watcher.root.position.z - riverHale.root.position.z);
      }
      riverHale.walkAmount += ((walking ? 1 : 0) - riverHale.walkAmount) * Math.min(1, dt * 6);
      riverHaleObstacle.x = riverHale.root.position.x; riverHaleObstacle.z = riverHale.root.position.z;
    }
  }
  camera.update(dt, currentArea.camera);
  interactions.update(dt, time);
  sound.update();
  buildPeopleInSight(); // (1.0) bodies are built the first time someone is in sight
  scene.render();
  stats.update(dt);
});
window.addEventListener("resize", fitCanvas);
(window as any).__peopleBuilt = peopleBuilt; // (1.0) for testing: how many bodies are built so far
hideLoading();
