// The story content for Whitechapel 1888: the mission, its objectives, who you can talk to, what they say
// and which clues you find. Writing story here never touches the game's logic.
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable } from "./interactions";

export const MISSION_TITLE = "THE MISSING WITNESS";

// What you've done so far. "finished" = ids of the conversations and examinations read to the end;
// "choices" = the answers you picked (e.g. "clerk" → "honest").
export type Progress = { finished: Set<string>; choices: Map<string, string> };

// The mission's objectives, in order. The one shown is the first that isn't complete yet.
// The text can depend on your choices.
export type Objective = { text: string | ((p: Progress) => string); isComplete: (p: Progress) => boolean };
export const OBJECTIVES: Objective[] = [
  { text: "Ask the locals what has been happening on this street.", isComplete: (p) => p.finished.has("resident") },
  { text: "Look around the newspaper office.", isComplete: (p) => p.finished.has("plaque") || p.finished.has("editor-note") },
  { text: "Find out what the symbol on the plaque means.", isComplete: (p) => p.finished.has("editor-note") },
  { text: "Find out where Mr. Hale is. Someone at the Gazette may know him.", isComplete: (p) => p.finished.has("clerk") },
  {
    // Where the clerk sent you depends on whether you told him the truth.
    text: (p) => p.choices.get("clerk") === "honest"
      ? "Look for Mr. Hale at the lodging house across the street."
      : "Look for Mr. Hale at the Red Lion public house.",
    isComplete: () => false // the story continues in a later prototype
  }
];

// Where things are in the world, and what happens at the doors (filled in by main.ts).
export type StoryPlaces = {
  resident: TransformNode;
  clerk: TransformNode;
  plaquePosition: Vector3;
  gazetteDoor: Vector3;      // outside, on the office front
  gazetteExit: Vector3;      // inside, by the door
  editorNote: Vector3;       // inside, in front of the desk
  enterGazette: () => void;
  leaveGazette: () => void;
};

// Everyone and everything you can interact with. To add a new person or clue, add one entry to this list.
export function createWhitechapelInteractables(places: StoryPlaces): Interactable[] {
  return [
    {
      id: "resident",
      speaker: "WHITECHAPEL · LOCAL RESIDENT",
      prompt: "TALK TO RESIDENT",
      position: places.resident.position,
      range: 2.5,
      markerHeight: 2.7,
      turnToFace: places.resident,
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
      position: new Vector3(places.plaquePosition.x - 0.4, 0, places.plaquePosition.z),
      range: 2.2,
      markerHeight: 2.3,
      pages: [
        "THE EAST LONDON GAZETTE. The office is closed for the evening.",
        "A brass plaque bears a curious symbol: a circle crossed by a small line. You make a note of it in your journal."
      ],
      clue: "A circle crossed by a small line, engraved on the Gazette's brass plaque.",
      done: false
    },
    {
      id: "gazette-door",
      speaker: "THE EAST LONDON GAZETTE",
      prompt: "ENTER THE GAZETTE OFFICE",
      position: new Vector3(places.gazetteDoor.x - 0.4, 0, places.gazetteDoor.z),
      range: 1.5,
      markerHeight: 2.6,
      pages: [],
      action: places.enterGazette,
      done: false
    },
    {
      id: "gazette-exit",
      speaker: "THE EAST LONDON GAZETTE",
      prompt: "LEAVE THE OFFICE",
      position: places.gazetteExit,
      range: 1.0,
      markerHeight: 2.4,
      pages: [],
      action: places.leaveGazette,
      done: false
    },
    {
      id: "editor-note",
      speaker: "THE EAST LONDON GAZETTE · EDITOR'S DESK",
      prompt: "READ NOTE ON DESK",
      position: places.editorNote,
      range: 1.5,
      markerHeight: 1.35,
      pages: [
        "A note in a hurried hand, left on top of the day's proofs:",
        "\"Hale came again tonight, asking after the girl who saw too much. He drew that mark for me, the circle and the line, and called it the sign of THE LEGACY. He says they were here long before any of us.\"",
        "\"I have locked his letters away. If he returns, I'll tell him nothing more. God help us if he's right. — J. Whitcombe, Editor\""
      ],
      clue: "The circle-and-line mark is the sign of THE LEGACY. A man called Hale is looking into them (editor's note).",
      done: false
    },
    {
      // The first conversation with a choice. Your answer changes where he sends you, and how he treats you after.
      id: "clerk",
      speaker: "THE EAST LONDON GAZETTE · THOMAS PIKE, CLERK",
      prompt: "TALK TO THE CLERK",
      position: places.clerk.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.clerk,
      pages: [
        "We're closed. Mr. Whitcombe has gone home for the night.",
        "Unless you're another one come asking after that Mr. Hale? He's been in here three nights running.",
        {
          question: "\"So who are you, and what's your business with him?\"",
          options: [
            {
              label: "Tell the truth: you're new here, looking for the man who asks about the disappeared.",
              id: "honest",
              replies: [
                "An honest answer. You don't hear many of those round here.",
                "Hale lodges across the road, at the lodging house. Top of the stairs. Tell him Pike sent you, and tell him to stop coming here before he gets us all in trouble."
              ],
              clue: "Thomas Pike, the Gazette's clerk, says Hale lodges at the lodging house across the street.",
              decision: "You told Thomas Pike the truth about why you're looking for Hale."
            },
            {
              label: "Lie: say you're a reporter from The Star.",
              id: "lie",
              replies: [
                "The Star? I know every man at The Star, and I've never seen you before.",
                "If you want Hale, try the Red Lion. He drinks there most nights. Now, good evening."
              ],
              clue: "Thomas Pike, the clerk, didn't believe your story. He sent you to the Red Lion to find Hale. He may be lying.",
              decision: "You lied to Thomas Pike, claiming to be a reporter from The Star."
            }
          ]
        }
      ],
      // Talking to him again afterwards.
      repeatPages: (choice) => choice === "honest"
        ? ["Across the road, the lodging house. Top of the stairs. Go on, before I change my mind."]
        : ["I've told you: the Red Lion. Good evening, \"reporter\"."],
      done: false
    }
  ];
}
