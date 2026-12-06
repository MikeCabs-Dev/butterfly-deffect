// The story content for Whitechapel 1888: the mission, its objectives, who you can talk to, what they say
// and which clues you find. Writing story here never touches the game's logic.
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable } from "./interactions";

export const MISSION_TITLE = "THE MISSING WITNESS";

// The mission's objectives, in order. The one shown is the first that isn't complete yet.
// "finished" holds the ids of the conversations and examinations you've read to the end.
export type Objective = { text: string; isComplete: (finished: Set<string>) => boolean };
export const OBJECTIVES: Objective[] = [
  { text: "Ask the locals what has been happening on this street.", isComplete: (f) => f.has("resident") },
  { text: "Look around the newspaper office.", isComplete: (f) => f.has("plaque") },
  { text: "Find out what the symbol on the plaque means.", isComplete: () => false } // continues in task 4 (the interior)
];

// Everyone and everything you can interact with. To add a new person or clue, add one entry to this list.
export function createWhitechapelInteractables(resident: TransformNode, plaquePosition: Vector3): Interactable[] {
  return [
    {
      id: "resident",
      speaker: "WHITECHAPEL · LOCAL RESIDENT",
      prompt: "TALK TO RESIDENT",
      position: resident.position,
      range: 2.5,
      markerHeight: 2.7,
      turnToFace: resident,
      pages: [
        "You look lost, stranger. Keep your eyes open around here.",
        "A man has been asking questions about people who disappeared. I saw him near the newspaper office."
      ],
      clue: "A stranger asking about the disappeared was seen near the newspaper office.",
      done: false
    },
    {
      id: "plaque",
      speaker: "THE EAST LONDON GAZETTE · NEWSPAPER OFFICE",
      prompt: "EXAMINE BRASS PLAQUE",
      position: new Vector3(plaquePosition.x - 0.4, 0, plaquePosition.z),
      range: 3.2,
      markerHeight: 2.3,
      pages: [
        "THE EAST LONDON GAZETTE. The office is closed for the evening.",
        "A brass plaque bears a curious symbol: a circle crossed by a small line. You make a note of it in your journal."
      ],
      clue: "A circle crossed by a small line, engraved on the Gazette's brass plaque.",
      done: false
    }
  ];
}
