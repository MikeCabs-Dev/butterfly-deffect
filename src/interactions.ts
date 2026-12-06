// How talking to people and examining things works: markers, the "press E" hint, dialogue pages and the journal.
// What each person says lives in story.ts.
import { Scene, Vector3, Color3, MeshBuilder, StandardMaterial, Mesh, TransformNode } from "@babylonjs/core";
import { turnTowards } from "./utils";
import * as ui from "./ui";

export type Interactable = {
  speaker: string;             // shown at the top of the dialogue box
  prompt: string;              // shown in the hint when you are close
  position: Vector3;           // point on the ground used to measure distance
  range: number;               // how close you must be, in metres
  markerHeight: number;        // height of the floating marker
  pages: string[];             // dialogue text, one box per page
  clue?: string;               // written in the journal the first time
  turnToFace?: TransformNode;  // people turn towards you when you are close
  done: boolean;               // true once you have read it to the end
  marker?: Mesh;
};

export function createInteractions(scene: Scene, player: TransformNode, interactables: Interactable[]) {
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
  let page = 0;

  // The journal: for now it just collects clues and shows a short note when one is added.
  const journal: string[] = [];
  function addJournalEntry(text: string) {
    journal.push(text);
    ui.showJournalNote(journal.length, text);
  }

  function showPage() {
    if (!active) return;
    ui.showDialogue(active.speaker, active.pages[page], page >= active.pages.length - 1);
  }
  function openDialogue(item: Interactable) {
    active = item;
    page = 0;
    showPage();
  }
  function advanceDialogue() {
    if (!active) return;
    page++;
    if (page < active.pages.length) { showPage(); return; }
    const finished = active;
    active = null;
    ui.hideDialogue();
    if (!finished.done) {
      finished.done = true;
      if (finished.clue) addJournalEntry(finished.clue);
    }
  }
  ui.onDialogueButton(advanceDialogue);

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
        item.marker.position.y = item.markerHeight + Math.sin(time * 2.5) * 0.08;
        item.marker.rotation.y += dt * 1.5;
        item.marker.scaling.setAll(item === nearby ? 1.5 : 1);
        item.marker.visibility = item.done ? 0.35 : 1;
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

  return { interact, update, isBusy, journal };
}
