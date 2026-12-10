// Other people (NPCs). How a person is built is in figure.ts; this file says who looks like what,
// and how they stand, breathe, glance around and walk.
import { Scene, TransformNode, Color3, Vector3 } from "@babylonjs/core";
import type { Materials } from "./scene";
import { buildFigure, makeContactShadow, blinkAt, talkAt, createGaze, EYE_HEIGHT, type FigureLook, type Rig } from "./figure";

export type PersonLook = FigureLook & {
  size?: number;   // 1 = normal height; 1.06 = a bit taller, 0.94 = a bit shorter
  build?: number;  // 1 = normal; 1.15 = stout, 0.85 = slight
};

// (1.0) Everyone in the game, so their bodies can be built when they're first seen (see buildPeopleInSight).
const everyone: { root: TransformNode; build: () => void; built: () => boolean }[] = [];

// A person standing still. facing = the angle they look at until you come near.
// (1.0) Where they stand is set straight away, but the body itself (the slow part: head, hair, clothes, skeleton)
// is built the first time they're on screen. Building all 130-odd people at launch took most of a minute on a phone.
export function createPerson(scene: Scene, look: PersonLook, x: number, z: number, facing: number) {
  const npc = new TransformNode(look.name, scene);
  let rig: Rig | null = null;
  const build = () => {
    if (rig) return rig;
    const figure = buildFigure(scene, look);
    figure.mesh.parent = npc;
    figure.mesh.scaling.x = figure.mesh.scaling.z = look.build ?? 1;
    rig = figure.rig;
    return rig;
  };
  everyone.push({ root: npc, build, built: () => rig !== null });
  makeContactShadow(scene, 0.9 * (look.build ?? 1)).parent = npc;
  npc.position.set(x, 0, z);
  npc.rotation.y = facing;
  npc.scaling.setAll(look.size ?? 1);
  // walk/walkAmount are set by createPatrol for people who walk about; headYaw eases towards where they look;
  // gaze moves the eyes.
  return { root: npc, get rig() { return build(); }, walk: 0, walkAmount: 0, headYaw: 0, gaze: createGaze(x * 3.1 + z) };
}
export type Person = ReturnType<typeof createPerson>;

// (1.0) Called every frame: builds the body of anyone now in sight (in the place you're in) who hasn't got one yet.
// Changing place happens behind a black fade or the ring's white light, so the moment it takes isn't seen.
export function buildPeopleInSight() {
  for (const p of everyone) if (!p.built() && p.root.isEnabled()) p.build();
}
export const peopleBuilt = () => everyone.filter(p => p.built()).length + " of " + everyone.length;

// Colours taken from the shared materials, so people match the rest of the palette.
const c = (m: { diffuseColor: Color3 }) => m.diffuseColor;
const GREY_HAIR = new Color3(0.6, 0.58, 0.55);
const GINGER = new Color3(0.42, 0.2, 0.09);
const BLACK_HAIR = new Color3(0.07, 0.06, 0.06);
const FAIR_SKIN = new Color3(0.85, 0.66, 0.55);
const RUDDY_SKIN = new Color3(0.8, 0.54, 0.43);
const BRASS = new Color3(0.7, 0.52, 0.22);

// The local resident in the street: a long brown coat and a bowler.
export const createResident = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "resident", coat: c(m.npc), coatLength: "long", hat: "bowler", moustache: true, hair: GREY_HAIR, old: true }, x, z, facing);

// Thomas Pike, the Gazette's clerk: waistcoat, shirt sleeves, no hat.
export const createClerk = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "clerk", coat: c(m.waistcoat), sleeves: c(m.shirt), coatLength: "short", buttons: BRASS, skin: FAIR_SKIN }, x, z, facing);

// Mrs. Dorcas Pell, the landlady: a plum dress and an apron, hair in a bun, a little shorter.
export const createLandlady = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "landlady", coat: c(m.dress), coatLength: "dress", woman: true, hairStyle: "bun", hair: GREY_HAIR, apron: c(m.paper), old: true, size: 0.94 }, x, z, facing);

// Edmund Hale: a worn overcoat, tall.
export const createHale = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "hale", coat: c(m.overcoat), coatLength: "long", hair: BLACK_HAIR, size: 1.06 }, x, z, facing);

// Sam Oakley, the Red Lion's barman: waistcoat, shirt sleeves and a long apron, big.
export const createBarman = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "barman", coat: c(m.waistcoat), sleeves: c(m.shirt), coatLength: "short", apron: c(m.apron), moustache: true, hair: GINGER, skin: RUDDY_SKIN, size: 1.08, build: 1.1 }, x, z, facing);

// A docker drinking at a table: a brown jacket and a flat cap.
export const createDocker = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "docker", coat: c(m.jacket), coatLength: "short", hat: "cap", hatColour: c(m.overcoat), size: 1.02 }, x, z, facing);

// A woman at the bar in a green shawl, small.
export const createGossip = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "gossip", coat: c(m.npc), coatLength: "dress", woman: true, shawl: c(m.shawl), hairStyle: "bun", hair: GINGER, size: 0.9 }, x, z, facing);

// ---- Street people ----
// A costermonger (fruit seller): a mustard jacket, flat cap, stout.
export const createCostermonger = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "costermonger", coat: c(m.costerJacket), coatLength: "short", hat: "cap", hatColour: new Color3(0.34, 0.29, 0.22), moustache: true, skin: RUDDY_SKIN, size: 0.97, build: 1.15 }, x, z, facing);

// A constable on his rounds: dark blue tunic with brass buttons, and the tall helmet.
export const createConstable = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "constable", coat: c(m.uniform), coatLength: "long", trousers: c(m.uniform), buttons: BRASS, hat: "helmet", hatColour: c(m.uniform), moustache: true, size: 1.1 }, x, z, facing);

// Nell, a match girl: a brown dress and shawl, small and slight, with a tray of matches.
export const createMatchGirl = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "nell", coat: c(m.brownShawl).scale(0.8), coatLength: "dress", woman: true, shawl: c(m.brownShawl), hairStyle: "bun", tray: c(m.wood), skin: FAIR_SKIN, size: 0.8, build: 0.85 }, x, z, facing);

// An old sailor: a navy pea coat, cap and a grey beard.
export const createSailor = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "sailor", coat: c(m.peaCoat), coatLength: "short", buttons: BRASS, hat: "cap", hatColour: c(m.peaCoat), beard: true, moustache: true, hair: GREY_HAIR, old: true, size: 0.95, build: 1.05 }, x, z, facing);

// ---- The Lantern & Oar (chapter two) ----
// Mrs. Bess Rook, the Lantern & Oar's landlady: a dark green dress, sleeves rolled, a long apron, black hair, stout.
export const createRiverLandlady = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "river landlady", coat: c(m.uniform).scale(0.6).add(new Color3(0.02, 0.1, 0.05)), coatLength: "dress", woman: true, hairStyle: "bun", hair: BLACK_HAIR, apron: c(m.apron), skin: RUDDY_SKIN, size: 0.97, build: 1.12 }, x, z, facing);

// Old Josiah Marr, a lighterman: a pea coat, a cap, a long white beard, small and bent.
export const createLighterman = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "lighterman", coat: c(m.peaCoat).scale(0.75), coatLength: "short", hat: "cap", hatColour: c(m.jacket), beard: true, moustache: true, hair: new Color3(0.82, 0.8, 0.76), old: true, size: 0.92 }, x, z, facing);

// A young waterman: a jacket, shirt sleeves showing, a cap, ginger.
export const createWaterman = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "waterman", coat: c(m.costerJacket).scale(0.7), coatLength: "short", hat: "cap", hatColour: c(m.overcoat), hair: GINGER, skin: FAIR_SKIN, size: 1.03, build: 0.95 }, x, z, facing);

// ---- Cutter's Wharf (chapter two) ----
// Pip, a mudlark: a boy in a muddy, too-big jacket, a cap and a ragged scarf.
export const createMudlark = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "mudlark", coat: new Color3(0.3, 0.25, 0.18), coatLength: "short", trousers: new Color3(0.22, 0.2, 0.17), hat: "cap", hatColour: new Color3(0.2, 0.18, 0.15), scarf: new Color3(0.38, 0.14, 0.1), hair: GINGER, skin: FAIR_SKIN, size: 0.72, build: 0.85 }, x, z, facing);

// THE LEGACY's man on the quay: a dove-grey coat, a black bowler, a neat grey moustache. Clean, which nobody else here is.
export const createWatcher = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "watcher", coat: new Color3(0.42, 0.42, 0.44), coatLength: "long", trousers: new Color3(0.14, 0.14, 0.16), hat: "bowler", hatColour: new Color3(0.06, 0.06, 0.07), moustache: true, hair: new Color3(0.3, 0.28, 0.27), eyes: new Color3(0.35, 0.45, 0.5), size: 1.05 }, x, z, facing);

// Ada Finch: fifteen, thin, a worn grey dress and a dark shawl, her dark hair hacked short.
export const createAda = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "ada", coat: new Color3(0.3, 0.29, 0.28), coatLength: "dress", woman: true, shawl: new Color3(0.16, 0.14, 0.15), hairStyle: "short", hair: BLACK_HAIR, skin: FAIR_SKIN, size: 0.84, build: 0.82 }, x, z, facing);

// ---- Chronos HQ, 2048 (Prototype 1.0) ----
// Dr. Evelyn Shaw, who runs the Chronos programme: a long white coat over a dark suit, grey-streaked hair in a bun.
export const createShaw = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "shaw", coat: new Color3(0.86, 0.87, 0.89), coatLength: "long", trousers: new Color3(0.13, 0.14, 0.17), shirt: new Color3(0.2, 0.22, 0.27), woman: true, hairStyle: "bun", hair: new Color3(0.36, 0.34, 0.33), eyes: new Color3(0.38, 0.45, 0.5), skin: FAIR_SKIN, size: 0.97 }, x, z, facing);

// Professor Arthur Hayes, the historian: an old tweed jacket, a grey beard, the only person at HQ who looks like 1888 might suit him.
export const createHayes = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "hayes", coat: new Color3(0.4, 0.33, 0.24), coatLength: "short", trousers: new Color3(0.26, 0.22, 0.18), buttons: c(m.dark), beard: true, moustache: true, hair: GREY_HAIR, old: true, size: 0.98, build: 1.05 }, x, z, facing);

// A Chronos technician at the jump desk: the navy version of the uniform.
export const createTechnician = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "technician", coat: new Color3(0.12, 0.16, 0.25), coatLength: "short", trousers: new Color3(0.1, 0.12, 0.17), shirt: new Color3(0.55, 0.78, 0.95), buttons: new Color3(0.55, 0.8, 1), hair: GINGER, skin: FAIR_SKIN, size: 1.0, build: 0.92 }, x, z, facing);

// ---- Paris, May 1889 (Prototype 1.2) ----
const STRAW = new Color3(0.84, 0.72, 0.46);
// Père Anselme, the lamplighter: a blue workman's smock, a cap, a white beard, old and a little bent.
export const createLamplighter = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "lamplighter", coat: new Color3(0.2, 0.28, 0.46), coatLength: "long", trousers: new Color3(0.2, 0.18, 0.16), hat: "cap", hatColour: new Color3(0.16, 0.16, 0.2), beard: true, moustache: true, hair: new Color3(0.85, 0.83, 0.8), old: true, size: 0.94 }, x, z, facing);

// Margot, a flower seller: a faded rose dress, a cream shawl and a tray of violets.
export const createFlowerSeller = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "flower seller", coat: new Color3(0.55, 0.32, 0.34), coatLength: "dress", woman: true, shawl: new Color3(0.86, 0.8, 0.68), hairStyle: "bun", hair: new Color3(0.32, 0.2, 0.1), tray: new Color3(0.42, 0.3, 0.55), skin: FAIR_SKIN, size: 0.88, build: 0.9 }, x, z, facing);

// Gaston, the Société's guard: a dark blue uniform coat with brass buttons, red trousers, a kepi and a soldier's moustache.
export const createGuard = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "guard", coat: new Color3(0.12, 0.14, 0.26), coatLength: "long", trousers: new Color3(0.55, 0.12, 0.1), buttons: BRASS, hat: "kepi", hatColour: new Color3(0.12, 0.14, 0.26), moustache: true, hair: GREY_HAIR, old: true, size: 1.04, build: 1.08 }, x, z, facing);

// Madame Fleury, who keeps the café: a plum dress with a bustle, a long white apron, black hair, stout.
export const createCafeOwner = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "café owner", coat: new Color3(0.36, 0.18, 0.26), coatLength: "dress", woman: true, bustle: true, apron: new Color3(0.9, 0.88, 0.82), hairStyle: "bun", hair: BLACK_HAIR, skin: RUDDY_SKIN, size: 0.96, build: 1.12 }, x, z, facing);

// Lucien Bréval, a journalist for Le Figaro: a light grey suit, a straw boater, a waxed moustache.
export const createJournalist = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "journalist", coat: new Color3(0.58, 0.58, 0.56), coatLength: "short", trousers: new Color3(0.36, 0.36, 0.36), hat: "boater", hatColour: STRAW, moustache: true, hair: new Color3(0.2, 0.13, 0.08), skin: FAIR_SKIN, size: 1.02, build: 0.92 }, x, z, facing);

// Jules Vautrin, Céleste's brother, a riveter on the tower: a blue work jacket, a cap, young and broad.
export const createJules = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "jules", coat: new Color3(0.18, 0.3, 0.52), coatLength: "short", trousers: new Color3(0.28, 0.25, 0.2), scarf: new Color3(0.6, 0.15, 0.12), hat: "cap", hatColour: new Color3(0.22, 0.2, 0.18), hair: new Color3(0.25, 0.16, 0.09), size: 1.04, build: 1.06 }, x, z, facing);

// A couple out for the evening, looking at the tower: she in a blue-grey dress with a bustle, he in a dark coat and boater.
export const createStrollerLady = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "stroller lady", coat: new Color3(0.4, 0.46, 0.56), coatLength: "dress", woman: true, bustle: true, hairStyle: "bun", hair: new Color3(0.45, 0.3, 0.15), skin: FAIR_SKIN, size: 0.92 }, x, z, facing);
export const createStrollerMan = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "stroller man", coat: new Color3(0.16, 0.16, 0.2), coatLength: "long", hat: "boater", hatColour: STRAW, moustache: true, size: 1.03 }, x, z, facing);

// ---- Paris, chapter two (Prototype 1.3) ----
// Monsieur Dufresne, a real inspector from the Commission: a black frock coat, a top hat, grey side-whiskers, stiff.
export const createInspector = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "inspector", coat: new Color3(0.08, 0.08, 0.09), coatLength: "long", trousers: new Color3(0.2, 0.2, 0.22), hat: "top", hatColour: new Color3(0.05, 0.05, 0.06), buttons: c(m.dark), beard: true, hair: GREY_HAIR, old: true, size: 1.05, build: 0.9 }, x, z, facing);

// Madame Roux, Céleste's landlady: a black dress, a grey shawl, a lace cap of a bun, small and sharp.
export const createLandladyRoux = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "madame roux", coat: new Color3(0.1, 0.09, 0.1), coatLength: "dress", woman: true, shawl: new Color3(0.45, 0.44, 0.42), hairStyle: "bun", hair: new Color3(0.78, 0.76, 0.72), old: true, size: 0.88 }, x, z, facing);

// Baptiste, the riveters' night foreman on the tower: a leather apron over a blue smock, a cap, a black beard, big.
export const createForeman = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "foreman", coat: new Color3(0.2, 0.27, 0.42), coatLength: "short", trousers: new Color3(0.24, 0.21, 0.17), apron: new Color3(0.32, 0.2, 0.12), hat: "cap", hatColour: new Color3(0.14, 0.13, 0.12), beard: true, moustache: true, hair: BLACK_HAIR, skin: RUDDY_SKIN, size: 1.08, build: 1.15 }, x, z, facing);

// Céleste Vautrin, hiding among the riveters: a man's blue work jacket too big for her, trousers, a cap over her hair.
export const createCeleste = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "celeste", coat: new Color3(0.18, 0.3, 0.52), coatLength: "short", trousers: new Color3(0.26, 0.23, 0.19), woman: true, hat: "cap", hatColour: new Color3(0.22, 0.2, 0.18), hairStyle: "bun", hair: new Color3(0.25, 0.16, 0.09), eyes: new Color3(0.32, 0.42, 0.36), skin: FAIR_SKIN, size: 0.93, build: 0.88 }, x, z, facing);

// ---- Paris, chapter three (Prototype 1.4) ----
// Old Morel, the beacon's keeper at the top of the tower: a navy pea jacket, a cap, a white moustache, weathered.
export const createKeeper = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "keeper", coat: new Color3(0.1, 0.13, 0.24), coatLength: "short", trousers: new Color3(0.16, 0.16, 0.18), buttons: BRASS, scarf: new Color3(0.5, 0.46, 0.4), hat: "cap", hatColour: new Color3(0.08, 0.1, 0.18), moustache: true, hair: new Color3(0.88, 0.86, 0.82), skin: RUDDY_SKIN, old: true, size: 0.96 }, x, z, facing);

// ---- Lisbon, October 1908 (Prototype 1.5) ----
const OLIVE_SKIN = new Color3(0.74, 0.55, 0.42);
// Senhor Sequeira, the photographer: a brown waistcoat and shirtsleeves, bald, a grey moustache, spectacles' worth of squint.
export const createPhotographer = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "photographer", coat: new Color3(0.36, 0.24, 0.16), sleeves: new Color3(0.9, 0.88, 0.82), coatLength: "short", trousers: new Color3(0.2, 0.19, 0.18), hairStyle: "bald", hair: GREY_HAIR, moustache: true, skin: OLIVE_SKIN, old: true, size: 0.95, build: 1.05 }, x, z, facing);
// The tram conductor: a dark blue uniform with brass buttons and a peaked cap.
export const createConductor = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "conductor", coat: new Color3(0.1, 0.13, 0.24), coatLength: "short", trousers: new Color3(0.1, 0.12, 0.2), buttons: BRASS, hat: "kepi", hatColour: new Color3(0.1, 0.13, 0.24), moustache: true, hair: BLACK_HAIR, skin: OLIVE_SKIN, size: 1.0 }, x, z, facing);
// Dona Amélia, who keeps the café: a black dress, a white apron, grey hair in a bun, stout and sharp-eyed.
export const createAmelia = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "amelia", coat: new Color3(0.1, 0.09, 0.1), coatLength: "dress", woman: true, apron: new Color3(0.93, 0.92, 0.88), hairStyle: "bun", hair: GREY_HAIR, skin: OLIVE_SKIN, old: true, size: 0.92, build: 1.12 }, x, z, facing);
// Rosa, the washerwoman: a faded red skirt, a blue shawl, her sleeves rolled up, young and quick.
export const createWasherwoman = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "rosa", coat: new Color3(0.62, 0.28, 0.24), coatLength: "dress", woman: true, shawl: new Color3(0.3, 0.42, 0.66), apron: new Color3(0.88, 0.86, 0.8), hairStyle: "bun", hair: BLACK_HAIR, skin: OLIVE_SKIN, size: 0.9, build: 0.92 }, x, z, facing);
// Tó, a boy selling newspapers: a grey jacket too big for him, a cap, a satchel of papers (the tray).
export const createNewsboy = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "newsboy", coat: new Color3(0.4, 0.4, 0.38), coatLength: "short", trousers: new Color3(0.26, 0.22, 0.18), hat: "cap", hatColour: new Color3(0.22, 0.2, 0.18), hair: BLACK_HAIR, skin: OLIVE_SKIN, tray: new Color3(0.86, 0.84, 0.76), size: 0.74, build: 0.85 }, x, z, facing);
// Mrs. Clara Wynn, "of London": a dove-grey travelling dress, a dark blue shawl, fair hair pinned up. The other traveller.
export const createTraveller = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "traveller in grey", coat: new Color3(0.56, 0.57, 0.6), coatLength: "dress", woman: true, shawl: new Color3(0.14, 0.18, 0.32), hairStyle: "bun", hair: new Color3(0.72, 0.6, 0.38), eyes: new Color3(0.4, 0.5, 0.6), skin: FAIR_SKIN, size: 0.96, build: 0.9 }, x, z, facing);

// (1.6) Dona Fernanda, who keeps the Pensão Estrela: a dark green dress, a black shawl, black hair going grey, thin and upright.
export const createFernanda = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "fernanda", coat: new Color3(0.14, 0.24, 0.2), coatLength: "dress", woman: true, shawl: new Color3(0.06, 0.06, 0.07), hairStyle: "bun", hair: new Color3(0.3, 0.28, 0.27), skin: OLIVE_SKIN, old: true, size: 0.97, build: 0.88 }, x, z, facing);
// (1.6) Senhor Abílio, the night watchman: a long brown cloak-coat, a cap, a grey beard. He carries a lantern (main.ts)
// and the keys of every street door on the hill.
export const createWatchman = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "watchman", coat: new Color3(0.3, 0.22, 0.15), coatLength: "long", trousers: new Color3(0.18, 0.16, 0.14), hat: "cap", hatColour: new Color3(0.12, 0.12, 0.14), beard: true, hair: GREY_HAIR, skin: OLIVE_SKIN, old: true, size: 1.0, build: 1.08 }, x, z, facing);

// ---- Belém, the 31st of October 1908 (Prototype 1.7) ----
// Senhor Bento, keeper of the little fort on the water: a navy pea jacket with brass buttons, a cap, a white beard, bent.
export const createFortKeeper = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "fort keeper", coat: new Color3(0.1, 0.12, 0.22), coatLength: "short", trousers: new Color3(0.2, 0.19, 0.18), buttons: BRASS, scarf: new Color3(0.62, 0.22, 0.18), hat: "cap", hatColour: new Color3(0.08, 0.1, 0.16), beard: true, moustache: true, hair: new Color3(0.9, 0.88, 0.84), skin: OLIVE_SKIN, old: true, size: 0.93, build: 1.05 }, x, z, facing);
// Mr. Kell, a Chronos field agent from 2048 sent "off the books": a charcoal overcoat, a bowler, clean-shaven, too neat.
export const createAgent = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "agent", coat: new Color3(0.2, 0.21, 0.23), coatLength: "long", trousers: new Color3(0.1, 0.1, 0.12), scarf: new Color3(0.08, 0.09, 0.12), hat: "bowler", hatColour: new Color3(0.05, 0.05, 0.06), hair: new Color3(0.16, 0.12, 0.09), eyes: new Color3(0.3, 0.32, 0.34), skin: FAIR_SKIN, size: 1.06, build: 1.02 }, x, z, facing);
// Dr. Shaw in 1908: a long dark blue travelling coat over a grey dress, her hair pinned up, no hat (she forgot it).
export const createShaw1908 = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "shaw 1908", coat: new Color3(0.12, 0.15, 0.26), coatLength: "dress", woman: true, shawl: new Color3(0.4, 0.4, 0.42), hairStyle: "bun", hair: new Color3(0.36, 0.34, 0.33), eyes: new Color3(0.38, 0.45, 0.5), skin: FAIR_SKIN, size: 0.97 }, x, z, facing);

// (1.8) The Board, upstairs at Chronos, 2048 (all made up). Ms. Vale, Operations: a slim dark suit, silver hair cut
// short, very upright. Mr. Penrose, Finance: old and heavy, a cream waistcoat under a grey jacket. Dr. Kade, Research:
// a white lab coat over black, her hair in a bun, quick.
export const createVale = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "vale", coat: new Color3(0.12, 0.13, 0.17), coatLength: "dress", woman: true, shirt: new Color3(0.86, 0.88, 0.9), buttons: new Color3(0.55, 0.8, 1), hair: new Color3(0.78, 0.78, 0.8), eyes: new Color3(0.32, 0.4, 0.46), skin: FAIR_SKIN, size: 0.99 }, x, z, facing);
export const createPenrose = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "penrose", coat: new Color3(0.34, 0.35, 0.37), coatLength: "short", trousers: new Color3(0.22, 0.22, 0.24), shirt: new Color3(0.86, 0.8, 0.66), hairStyle: "bald", hair: new Color3(0.7, 0.68, 0.64), moustache: true, old: true, skin: FAIR_SKIN, size: 0.97, build: 1.2 }, x, z, facing);
export const createKade = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "kade", coat: new Color3(0.9, 0.91, 0.92), coatLength: "long", trousers: new Color3(0.08, 0.08, 0.09), shirt: new Color3(0.1, 0.1, 0.11), woman: true, hairStyle: "bun", hair: new Color3(0.1, 0.08, 0.07), eyes: new Color3(0.28, 0.2, 0.12), skin: OLIVE_SKIN, size: 0.96 }, x, z, facing);
// (1.8) Venice, carnival, February 1912: a mask seller in a red shawl, a gondolier in his striped jersey and straw
// hat, a fiddler in a harlequin half-mask, two revellers in coloured half-masks, and three figures in the white bauta,
// the full white mask under a black tricorne and cloak (one of them is from 2048).
export const createMaskSeller = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "mask seller", coat: new Color3(0.2, 0.15, 0.14), coatLength: "dress", woman: true, shawl: new Color3(0.62, 0.12, 0.12), hairStyle: "bun", hair: new Color3(0.2, 0.15, 0.12), skin: OLIVE_SKIN, old: true, size: 0.92 }, x, z, facing);
export const createGondolier = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "gondolier", coat: new Color3(0.86, 0.86, 0.84), sleeves: new Color3(0.12, 0.16, 0.32), coatLength: "short", trousers: new Color3(0.08, 0.08, 0.1), scarf: new Color3(0.62, 0.14, 0.12), hat: "boater", hatColour: new Color3(0.84, 0.74, 0.5), moustache: true, skin: OLIVE_SKIN, size: 1.02 }, x, z, facing);
export const createMusician = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "musician", coat: new Color3(0.5, 0.12, 0.14), coatLength: "short", trousers: new Color3(0.14, 0.12, 0.1), hat: "bowler", hatColour: new Color3(0.12, 0.1, 0.09), mask: new Color3(0.2, 0.36, 0.62), skin: OLIVE_SKIN, size: 0.98 }, x, z, facing);
export const createReveller = (scene: Scene, m: Materials, x: number, z: number, facing: number, woman: boolean) =>
  createPerson(scene, woman
    ? { name: "reveller", coat: new Color3(0.34, 0.12, 0.36), coatLength: "dress", woman: true, shawl: new Color3(0.8, 0.66, 0.36), hairStyle: "bun", hair: new Color3(0.32, 0.2, 0.12), mask: new Color3(0.86, 0.72, 0.36), skin: FAIR_SKIN, size: 0.95 }
    : { name: "reveller", coat: new Color3(0.1, 0.22, 0.2), coatLength: "long", trousers: new Color3(0.1, 0.1, 0.1), hat: "top", hatColour: new Color3(0.06, 0.06, 0.07), mask: new Color3(0.72, 0.16, 0.14), skin: FAIR_SKIN, size: 1.02 }, x, z, facing);
export const createBauta = (scene: Scene, m: Materials, x: number, z: number, facing: number, size = 1) =>
  createPerson(scene, { name: "bauta", coat: new Color3(0.05, 0.05, 0.06), coatLength: "dress", shawl: new Color3(0.04, 0.04, 0.05), hat: "top", hatColour: new Color3(0.04, 0.04, 0.05), mask: new Color3(0.92, 0.9, 0.86), maskFull: true, skin: FAIR_SKIN, size }, x, z, facing);
// (1.9) Tomas Rye, the Chronos agent from the bridge, with his mask off: the black cloak, dark hair, tired, about thirty.
// Lucia, the glassmaker's daughter: a dark blue dress, a grey shawl over her head against the mist, sixteen or so.
export const createTomas = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "tomas", coat: new Color3(0.05, 0.05, 0.06), coatLength: "long", trousers: new Color3(0.1, 0.1, 0.11), shirt: new Color3(0.9, 0.88, 0.84), hair: new Color3(0.12, 0.09, 0.07), eyes: new Color3(0.32, 0.36, 0.3), skin: FAIR_SKIN, size: 1.04 }, x, z, facing);
export const createLucia = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "lucia", coat: new Color3(0.12, 0.16, 0.3), coatLength: "dress", woman: true, shawl: new Color3(0.42, 0.42, 0.44), hairStyle: "bun", hair: new Color3(0.14, 0.1, 0.07), skin: OLIVE_SKIN, size: 0.9 }, x, z, facing);
// (1.10) On the Isola dei Vetri: Maestro Orso, the old glassmaker, in a scorched leather apron, bald, white-bearded;
// and Ms. Vale in 1912 travelling clothes, unmasked: a long dove-grey coat, her silver hair pinned up.
export const createOrso = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "orso", coat: new Color3(0.36, 0.24, 0.15), coatLength: "short", sleeves: new Color3(0.82, 0.78, 0.7), trousers: new Color3(0.2, 0.18, 0.16), hairStyle: "bald", hair: new Color3(0.9, 0.88, 0.84), beard: true, moustache: true, old: true, skin: OLIVE_SKIN, size: 0.94, build: 1.1 }, x, z, facing);
export const createVale1912 = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "vale 1912", coat: new Color3(0.5, 0.5, 0.52), coatLength: "dress", woman: true, shawl: new Color3(0.2, 0.2, 0.24), hairStyle: "bun", hair: new Color3(0.8, 0.8, 0.82), eyes: new Color3(0.32, 0.4, 0.46), skin: FAIR_SKIN, size: 0.99 }, x, z, facing);
// (1.11) New York, December 1925: the newsboy Sal, the doorman Otto, the cook Mrs. Dunne in the alley, the singer
// Josie, the barman Frankie, the three in the band, and Mr. Crane, the man with the tie pin, at the back booth.
const BROWN_SKIN = new Color3(0.45, 0.31, 0.22);
export const createSal = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "sal", coat: new Color3(0.3, 0.26, 0.2), coatLength: "short", trousers: new Color3(0.22, 0.2, 0.18), scarf: new Color3(0.5, 0.14, 0.12), hat: "cap", hatColour: new Color3(0.26, 0.24, 0.2), hair: new Color3(0.5, 0.3, 0.14), skin: RUDDY_SKIN, size: 0.8 }, x, z, facing);
export const createDoorman = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "doorman", coat: new Color3(0.12, 0.12, 0.14), coatLength: "long", trousers: new Color3(0.08, 0.08, 0.1), buttons: new Color3(0.78, 0.6, 0.26), hat: "cap", hatColour: new Color3(0.1, 0.1, 0.12), moustache: true, skin: RUDDY_SKIN, size: 1.12, build: 1.25 }, x, z, facing);
export const createCook = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "cook", coat: new Color3(0.86, 0.84, 0.8), coatLength: "dress", woman: true, apron: new Color3(0.94, 0.93, 0.9), shawl: new Color3(0.3, 0.24, 0.2), hairStyle: "bun", hair: new Color3(0.56, 0.2, 0.1), old: true, skin: FAIR_SKIN, size: 0.94, build: 1.1 }, x, z, facing);
export const createSinger = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "singer", coat: new Color3(0.82, 0.64, 0.3), coatLength: "dress", woman: true, hairStyle: "short", hair: new Color3(0.06, 0.05, 0.05), skin: BROWN_SKIN, size: 0.96 }, x, z, facing);
export const createClubBarman = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "club barman", coat: new Color3(0.14, 0.12, 0.12), sleeves: new Color3(0.9, 0.88, 0.84), coatLength: "short", trousers: new Color3(0.1, 0.1, 0.1), apron: new Color3(0.9, 0.88, 0.84), hair: new Color3(0.1, 0.08, 0.07), moustache: true, skin: OLIVE_SKIN, size: 1.0 }, x, z, facing);
export const createBandPlayer = (scene: Scene, m: Materials, x: number, z: number, facing: number, which: number) =>
  createPerson(scene, { name: "band " + which, coat: [new Color3(0.1, 0.1, 0.12), new Color3(0.36, 0.3, 0.24), new Color3(0.14, 0.18, 0.28)][which % 3], coatLength: "short", trousers: new Color3(0.08, 0.08, 0.1), hair: new Color3(0.06, 0.05, 0.05), skin: [BROWN_SKIN, OLIVE_SKIN, BROWN_SKIN][which % 3], size: 0.98 + (which % 2) * 0.05 }, x, z, facing);
export const createCrane = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "crane", coat: new Color3(0.2, 0.22, 0.26), coatLength: "short", trousers: new Color3(0.2, 0.22, 0.26), shirt: new Color3(0.94, 0.92, 0.88), buttons: new Color3(0.78, 0.6, 0.26), hairStyle: "short", hair: new Color3(0.7, 0.68, 0.64), eyes: new Color3(0.4, 0.42, 0.46), old: true, skin: FAIR_SKIN, size: 1.02 }, x, z, facing);
// (1.12) Miss Hale, Mr. Crane's assistant, on his rooftop: tall like her grandfather, in a long worn overcoat like
// his, with the same black hair, cut short; and Mr. Crane himself up there, in his overcoat and a grey hat.
export const createMissHale = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "miss hale", coat: c(m.overcoat), coatLength: "long", woman: true, scarf: new Color3(0.5, 0.12, 0.14), hairStyle: "short", hair: BLACK_HAIR, eyes: new Color3(0.36, 0.3, 0.22), skin: FAIR_SKIN, size: 1.0 }, x, z, facing);
export const createCraneOutdoors = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "crane outdoors", coat: new Color3(0.16, 0.17, 0.2), coatLength: "long", trousers: new Color3(0.2, 0.22, 0.26), shirt: new Color3(0.94, 0.92, 0.88), scarf: new Color3(0.86, 0.84, 0.8), hat: "fedora", hatColour: new Color3(0.5, 0.5, 0.52), hair: new Color3(0.7, 0.68, 0.64), eyes: new Color3(0.4, 0.42, 0.46), old: true, skin: FAIR_SKIN, size: 1.02 }, x, z, facing);
// (1.14) The Alps, August 1905 (all made up): Herr Imboden, the station master, in his dark blue uniform and cap;
// Frau Zurbriggen, the cheese-maker, in a black bodice and white sleeves with a red apron; Anni, the young guide, in
// a loden jacket with a coil of rope; and Dr. Ilse Brandt, in a long white work coat over a grey dress, fair hair in a bun.
export const createStationMaster = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "station master", coat: new Color3(0.12, 0.16, 0.3), coatLength: "short", trousers: new Color3(0.1, 0.12, 0.22), buttons: new Color3(0.78, 0.6, 0.26), hat: "kepi", hatColour: new Color3(0.1, 0.13, 0.26), moustache: true, beard: true, hair: new Color3(0.5, 0.46, 0.42), old: true, skin: RUDDY_SKIN, size: 1.0, build: 1.15 }, x, z, facing);
export const createCheesemaker = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "cheesemaker", coat: new Color3(0.08, 0.08, 0.09), sleeves: new Color3(0.93, 0.92, 0.88), coatLength: "dress", woman: true, apron: new Color3(0.66, 0.14, 0.14), hairStyle: "bun", hair: new Color3(0.42, 0.3, 0.18), skin: RUDDY_SKIN, size: 0.95, build: 1.1 }, x, z, facing);
export const createGuide = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "guide", coat: new Color3(0.22, 0.3, 0.2), coatLength: "short", trousers: new Color3(0.3, 0.24, 0.16), shawl: new Color3(0.72, 0.62, 0.42), hat: "cap", hatColour: new Color3(0.22, 0.3, 0.2), woman: true, hairStyle: "bun", hair: new Color3(0.6, 0.42, 0.2), skin: RUDDY_SKIN, size: 0.9 }, x, z, facing);
export const createBrandt = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "brandt", coat: new Color3(0.92, 0.91, 0.88), coatLength: "dress", woman: true, shirt: new Color3(0.5, 0.5, 0.52), hairStyle: "bun", hair: new Color3(0.82, 0.7, 0.42), eyes: new Color3(0.3, 0.42, 0.52), skin: FAIR_SKIN, size: 0.98 }, x, z, facing);
// (1.15) Herr Voss, the gentleman from Berlin: a long grey coat and a grey homburg, like THE LEGACY's man in Paris.
export const createVoss = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "voss", coat: new Color3(0.4, 0.4, 0.42), coatLength: "long", trousers: new Color3(0.22, 0.22, 0.24), hat: "fedora", hatColour: new Color3(0.36, 0.36, 0.38), moustache: true, hair: new Color3(0.5, 0.46, 0.4), eyes: new Color3(0.42, 0.44, 0.48), skin: FAIR_SKIN, size: 1.04, build: 0.92 }, x, z, facing);
// (1.17) Rome, March 44 BC (all made up): Felix the baker, floury and bald; Drusilla, who keeps the wine shop, in a
// dusty blue stola; Lycus, an old Greek who sells stones, in a long green tunic; and Marcus, a boy of about ten.
const BARE_LEGS = new Color3(0.8, 0.6, 0.47);
// (1.0) Rome's townspeople all wear plain togas, no stripes: beige, grey or white.
export const createBaker = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "felix", coat: new Color3(0.78, 0.68, 0.52), toga: true, hairStyle: "bald", skin: BARE_LEGS, size: 1.02, build: 1.25 }, x, z, facing);
export const createWineKeeper = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "drusilla", coat: new Color3(0.6, 0.6, 0.58), toga: true, woman: true, hairStyle: "bun", hair: new Color3(0.14, 0.1, 0.08), skin: BARE_LEGS, size: 0.96 }, x, z, facing);
export const createGemDealer = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "lycus", coat: new Color3(0.9, 0.88, 0.83), toga: true, moustache: true, beard: true, hair: new Color3(0.7, 0.68, 0.64), old: true, skin: new Color3(0.76, 0.58, 0.45), size: 0.97 }, x, z, facing);
// (1.18) Fräulein Dr. Hedda Wolff of the Gesellschaft des Erbes, Berlin 1933, in a long grey cloak over a Roman dress.
export const createWomanInGrey = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "hedda", coat: new Color3(0.42, 0.42, 0.44), coatLength: "dress", woman: true, shawl: new Color3(0.32, 0.32, 0.34), hairStyle: "bun", hair: new Color3(0.78, 0.66, 0.42), skin: new Color3(0.86, 0.72, 0.62), size: 1.0 }, x, z, facing);
export const createRomanBoy = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "marcus", coat: new Color3(0.82, 0.74, 0.6), toga: true, hairStyle: "short", hair: new Color3(0.2, 0.13, 0.08), skin: BARE_LEGS, size: 0.72 }, x, z, facing);
// (1.19) Berlin, January 1933 (all made up): Otto at the newspaper kiosk, in a cap and muffler; Liesl, a waitress
// from the café, in black with a white apron and a cardigan; Herr Krüger the taxi driver, in a leather coat and
// peaked cap; and Paul Adler, a young archivist of the Gesellschaft, thin, in a good coat that's too big for him.
export const createNewsVendor = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "otto", coat: new Color3(0.3, 0.27, 0.22), coatLength: "short", trousers: new Color3(0.2, 0.19, 0.18), scarf: new Color3(0.5, 0.18, 0.14), hat: "cap", hatColour: new Color3(0.22, 0.2, 0.18), moustache: true, hair: new Color3(0.6, 0.58, 0.55), old: true, size: 0.95, build: 1.15 }, x, z, facing);
export const createWaitress = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "liesl", coat: new Color3(0.1, 0.1, 0.11), coatLength: "dress", woman: true, apron: new Color3(0.94, 0.93, 0.9), shawl: new Color3(0.5, 0.44, 0.36), hairStyle: "bun", hair: new Color3(0.42, 0.26, 0.14), size: 0.95 }, x, z, facing);
export const createTaxiDriver = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "kruger", coat: new Color3(0.2, 0.14, 0.1), coatLength: "long", trousers: new Color3(0.16, 0.15, 0.14), hat: "cap", hatColour: new Color3(0.1, 0.1, 0.11), moustache: true, hair: new Color3(0.3, 0.24, 0.18), size: 1.04, build: 1.25 }, x, z, facing);
// (1.20) Professor Matthias Lenz, eighty, white-bearded, in a black frock coat; and the members, in evening clothes.
export const createLenz = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "lenz", coat: new Color3(0.08, 0.08, 0.09), coatLength: "long", trousers: new Color3(0.1, 0.1, 0.11), shirt: new Color3(0.92, 0.9, 0.86), moustache: true, beard: true, hair: new Color3(0.88, 0.87, 0.84), old: true, size: 0.94 }, x, z, facing);
export const createMember = (scene: Scene, m: Materials, x: number, z: number, facing: number, woman = false) =>
  createPerson(scene, woman
    ? { name: "member", coat: new Color3(0.32, 0.12, 0.16), coatLength: "dress", woman: true, hairStyle: "bun", hair: new Color3(0.3, 0.22, 0.16), size: 0.95 }
    : { name: "member", coat: new Color3(0.07, 0.07, 0.08), coatLength: "long", trousers: new Color3(0.07, 0.07, 0.08), shirt: new Color3(0.95, 0.95, 0.93), moustache: x > 0, hair: new Color3(0.4, 0.36, 0.3), size: 1.0 }, x, z, facing);
export const createArchivist = (scene: Scene, m: Materials, x: number, z: number, facing: number) =>
  createPerson(scene, { name: "adler", coat: new Color3(0.24, 0.24, 0.26), coatLength: "long", trousers: new Color3(0.18, 0.18, 0.2), scarf: new Color3(0.6, 0.6, 0.62), hat: "fedora", hatColour: new Color3(0.2, 0.2, 0.22), hair: new Color3(0.16, 0.12, 0.08), size: 1.0, build: 0.85 }, x, z, facing);
// Someone walking slowly back and forth between two points (e.g. a constable on his rounds).
// They stop and turn to you when you're close, and walk on when you leave.
// obstacle = their collision circle, kept in step with them.
export function createPatrol(person: Person, from: { x: number; z: number }, to: { x: number; z: number }, obstacle: { x: number; z: number }) {
  const SPEED = 1.0; // metres per second: an unhurried walk
  const STRIDE = 1.2; // metres per pair of steps
  let target = to;
  return function update(dt: number, playerNear: boolean) {
    const pos = person.root.position;
    let moving = false;
    if (!playerNear) {
      const dx = target.x - pos.x, dz = target.z - pos.z, d = Math.hypot(dx, dz);
      if (d < 0.05) target = target === to ? from : to; // turn round at each end
      else {
        const step = Math.min(d, SPEED * dt);
        pos.x += (dx / d) * step; pos.z += (dz / d) * step;
        person.walk += (step / STRIDE) * Math.PI * 2;
        person.root.rotation.y = Math.atan2(dx, dz);
        moving = true;
      }
    }
    // The legs ease into and out of their stride.
    person.walkAmount += ((moving ? 1 : 0) - person.walkAmount) * Math.min(1, dt * 6);
    obstacle.x = pos.x; obstacle.z = pos.z;
  };
}

// Life for a person, every frame: breathing, a slow sway, glancing around, and their stride if they're walking.
// attentive = the player is close, so they look straight at them instead.
// seed = shifts the timing, so two people don't move in step.
// eyesOf = where the player's eyes are (world position): when attentive, they look you in the eye.
// speech = while they're saying a line: how far into it and how long it is (seconds); null when quiet.
export function animateIdlePerson(person: Person, dt: number, time: number, attentive: boolean, seed = 0, eyesOf?: Vector3,
  speech: { into: number; length: number } | null = null) {
  if (!person.root.isEnabled()) return; // (1.0) not here: nothing to see, and no body needed yet
  const t = time + seed;
  // Two slow waves mixed together, so the glances don't look mechanical.
  const glance = attentive ? 0 : Math.sin(t * 0.45) * Math.sin(t * 0.17 + 1) * 0.9;
  person.headYaw += (glance - person.headYaw) * Math.min(1, dt * 3);
  // The eyes: towards the player's eyes (in this person's own frame, minus where the head is turned), or glancing
  // ahead of the head's next turn.
  let look: { yaw: number; pitch: number } | null = null;
  if (attentive && eyesOf) {
    const root = person.root, r = root.rotation.y, size = root.scaling.y;
    const dx = eyesOf.x - root.position.x, dz = eyesOf.z - root.position.z;
    const lx = dx * Math.cos(r) - dz * Math.sin(r), lz = dx * Math.sin(r) + dz * Math.cos(r);
    const dy = eyesOf.y - (root.position.y + EYE_HEIGHT * size);
    look = { yaw: Math.atan2(lx, lz) - person.headYaw, pitch: -Math.atan2(dy, Math.hypot(lx, lz)) };
  }
  const eyes = person.gaze(dt, look, (glance - person.headYaw) * 1.2);
  const a = person.walkAmount;
  person.rig.pose({
    walk: person.walk, walkAmount: a,
    bob: Math.abs(Math.sin(person.walk)) * 0.03 * a,   // up on each step
    sway: Math.sin(t * 0.55) * 0.02 * (1 - a),         // a slow sway from foot to foot when standing
    lean: 0.03 * a, breathe: t, headYaw: person.headYaw, blink: blinkAt(time, seed), eyeYaw: eyes.yaw, eyePitch: eyes.pitch,
    talk: speech ? talkAt(speech.into, speech.length) : 0
  });
}
