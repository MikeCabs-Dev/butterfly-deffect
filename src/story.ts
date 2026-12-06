// The story content for Whitechapel 1888: who you can talk to, what they say and which clues you find.
// To add a new person or clue, add one entry to this list.
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable } from "./interactions";

export function createWhitechapelInteractables(resident: TransformNode, plaquePosition: Vector3): Interactable[] {
  return [
    {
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
