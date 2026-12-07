// How talking to people and examining things works: markers, the "press E" hint, dialogue pages and choices.
// What each person says lives in story.ts.
import { Scene, Vector3, Color3, MeshBuilder, StandardMaterial, Mesh, TransformNode } from "@babylonjs/core";
import { turnTowards } from "./utils";
import * as ui from "./ui";

// A dialogue page where the player picks an answer. The chosen answer's replies are shown next.
export type ChoiceOption = {
  label: string;      // the button text, e.g. "Tell the truth"
  id: string;         // remembered as the choice, e.g. "honest"
  replies: string[];  // pages shown after picking it
  clue?: string;      // journal clue for this answer (instead of the item's own clue)
  decision: string;   // written in the journal's DECISIONS list
};
export type ChoicePage = { question: string; options: ChoiceOption[] };
export type Page = string | ChoicePage;

// What the story knows so far, for lines and people that depend on it.
export type StoryView = {
  choice: (id: string) => string | undefined; // the answer picked when talking to id (e.g. "clerk" → "honest")
  has: (id: string) => boolean;                // true once id has been read to the end
};

export type Interactable = {
  id: string;                  // short name used by objectives and saving, e.g. "resident"
  speaker: string;             // shown at the top of the dialogue box
  prompt: string;              // shown in the hint when you are close
  position: Vector3;           // point on the ground used to measure distance
  range: number;               // how close you must be, in metres
  markerHeight: number;        // height of the floating marker
  // Dialogue, one box per page (can be empty, e.g. for a door). Can depend on the story so far.
  pages: Page[] | ((s: StoryView) => Page[]);
  repeatPages?: (s: StoryView) => string[]; // what they say if you talk again afterwards
  available?: (s: StoryView) => boolean;    // false = not there at all (no marker, can't interact)
  ready?: (s: StoryView) => boolean;        // false = not yet: notReadyPages are shown and nothing is recorded
  notReadyPages?: string[] | ((s: StoryView) => string[]);
  notReadyRecords?: string;    // reading the "not yet" pages to the end records this id (e.g. a first chat that counts as talking)
  action?: () => void;         // done every time after the last page (e.g. go through a door)
  clue?: string | ((s: StoryView) => string | undefined); // written in the journal the first time (can depend on the story)
  turnToFace?: TransformNode;  // people turn towards you when you are close
  done: boolean;               // true once you have read it to the end
  marker?: Mesh;
};

// What the journal needs to hear about.
export type InteractionEvents = {
  finished: (item: Interactable, clues: string[]) => void;  // first time read to the end, with the clues found
  chose: (item: Interactable, option: ChoiceOption) => void; // an answer was picked
  view: StoryView;
};

export function createInteractions(scene: Scene, player: TransformNode, interactables: Interactable[], events: InteractionEvents) {
  // Floating gold markers show where you can interact. They glow and ignore the fog.
  const markerMaterial = new StandardMaterial("interaction marker", scene);
  markerMaterial.diffuseColor = new Color3(0, 0, 0);
  markerMaterial.emissiveColor = new Color3(0.95, 0.72, 0.35);
  markerMaterial.disableLighting = true;
  markerMaterial.fogEnabled = false;
  for (const item of interactables) {
    const marker = MeshBuilder.CreatePolyhedron("interaction marker", { type: 1, size: 0.13 }, scene);
    marker.material = markerMaterial;
    marker.position.set(item.position.x, item.markerHeight, item.position.z);
    item.marker = marker;
  }

  let nearby: Interactable | null = null;   // the closest thing in range
  let active: Interactable | null = null;   // what the dialogue box is showing
  let queue: Page[] = [];                   // the pages of the current conversation
  let page = 0;
  let pickedClues: string[] = [];           // clues from the answers picked in this conversation
  let notYet = false;                       // this conversation is a "not yet" one: record nothing

  const isChoice = (p: Page | undefined): p is ChoicePage => typeof p === "object";
  const isAvailable = (item: Interactable) => !item.available || item.available(events.view);

  // Who is talking (the person's node) and when their current line started and ends, in seconds (performance clock).
  let talker: TransformNode | null = null, talkStart = 0, talkLength = 0;
  function showPage() {
    if (!active) return;
    const current = queue[page];
    // About 14 letters a second, like someone speaking at an easy pace; at least half a second, at most 7.
    const words = isChoice(current) ? current.question : current;
    talker = active.turnToFace ?? null;
    talkStart = performance.now() / 1000;
    talkLength = Math.max(0.5, Math.min(7, words.length / 14));
    if (isChoice(current)) ui.showChoices(active.speaker, current.question, current.options.map(o => o.label));
    else ui.showDialogue(active.speaker, current, page >= queue.length - 1);
  }
  function openDialogue(item: Interactable) {
    const s = events.view;
    pickedClues = []; // a fresh conversation (also for doors, which finish straight away)
    notYet = !!item.ready && !item.ready(s);
    // Talking again to someone you've already finished with gives their shorter "repeat" lines.
    const pages = notYet ? (typeof item.notReadyPages === "function" ? item.notReadyPages(s) : item.notReadyPages ?? [])
      : item.done && item.repeatPages ? item.repeatPages(s)
      : typeof item.pages === "function" ? item.pages(s) : item.pages;
    if (pages.length === 0) { if (!notYet) finish(item); return; } // nothing to read: act straight away
    active = item;
    queue = [...pages];
    page = 0;
    showPage();
  }
  function advanceDialogue() {
    if (!active || isChoice(queue[page])) return; // a question needs an answer, not CONTINUE
    page++;
    if (page < queue.length) { showPage(); return; }
    const finished = active;
    active = null;
    ui.hideDialogue();
    if (!notYet) finish(finished);
    else if (finished.notReadyRecords && !events.view.has(finished.notReadyRecords)) {
      events.finished({ ...finished, id: finished.notReadyRecords }, []); // counts as having talked, no clue
    }
  }
  // number = which answer (0 = first).
  function choose(number: number) {
    const current = queue[page];
    if (!active || !isChoice(current)) return;
    const option = current.options[number];
    if (!option) return;
    events.chose(active, option);
    if (option.clue) pickedClues.push(option.clue);
    queue.splice(page + 1, 0, ...option.replies); // the chosen answer's replies come next
    page++;
    if (page < queue.length) showPage();
    else advanceDialogue();
  }
  function finish(item: Interactable) {
    if (!item.done) {
      item.done = true;
      // The item's own clue first, then any from the answers picked.
      const ownClue = typeof item.clue === "function" ? item.clue(events.view) : item.clue;
      events.finished(item, [...(ownClue ? [ownClue] : []), ...pickedClues]);
    }
    item.action?.();
  }
  ui.onDialogueButton(advanceDialogue);
  ui.onChoice(choose);

  // Called by E or the INTERACT button.
  function interact() {
    if (active) advanceDialogue();
    else if (nearby) openDialogue(nearby);
  }

  function updateProximity() {
    // Find the closest interactable thing within its range.
    nearby = null;
    let best = Infinity;
    for (const item of interactables) {
      if (!isAvailable(item)) continue;
      const distance = Math.hypot(player.position.x - item.position.x, player.position.z - item.position.z);
      if (distance < item.range && distance < best) { best = distance; nearby = item; }
    }
    ui.showHint(nearby && !active ? `${nearby.prompt} · E / INTERACT` : null);
    ui.setInteractAvailable(!!nearby);
  }

  function update(dt: number, time: number) {
    updateProximity();
    for (const item of interactables) {
      // Markers bob and spin; they grow when you are close and fade once you have read them.
      if (item.marker) {
        item.marker.position.set(item.position.x, item.markerHeight + Math.sin(time * 2.5) * 0.08, item.position.z); // follows people who walk
        item.marker.rotation.y += dt * 1.5;
        item.marker.scaling.setAll(item === nearby ? 1.5 : 1);
        item.marker.visibility = item.done && !item.action ? 0.35 : 1; // doors stay bright: you can always use them
        // Hide a marker that is right in front of the camera lens (it would fill the screen).
        const cam = scene.activeCamera;
        // Markers more than 25 m away (other rooms, the far end of the street) aren't drawn at all.
        const far = Math.hypot(player.position.x - item.position.x, player.position.z - item.position.z) > 25;
        item.marker.isVisible = !far && isAvailable(item) && (!cam || Vector3.Distance(cam.position, item.marker.position) > 1.2);
      }
      // People turn smoothly to face you while you are close or talking to them.
      const person = item.turnToFace;
      if (person && (item === nearby || item === active)) {
        const targetAngle = Math.atan2(player.position.x - person.position.x, player.position.z - person.position.z);
        person.rotation.y = turnTowards(person.rotation.y, targetAngle, Math.min(1, dt * 6));
      }
    }
  }

  // True while a dialogue is open (the player can't walk then).
  const isBusy = () => active !== null;
  // For the mouths: if `node` is saying a line now, how far into it (seconds) and how long it is; otherwise null.
  const speaking = (node: TransformNode, time: number) =>
    active && talker === node ? { into: time - talkStart, length: talkLength } : null;

  // Which conversation is open, and which page of it (0 = first); undefined when none.
  // (Ada only steps out once her door opens, on the third page.) "Not yet" conversations don't count.
  const activeId = () => (notYet ? undefined : active?.id);
  const activePage = () => page;
  return { interact, choose, update, isBusy, speaking, activeId, activePage };
}
