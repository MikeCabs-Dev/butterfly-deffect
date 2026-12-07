// The story content for Whitechapel 1888: the mission, its objectives, who you can talk to, what they say
// and which clues you find. Writing story here never touches the game's logic.
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable, StoryView } from "./interactions";
import type { WatcherSight } from "./watcher";

export const MISSION_TITLE = "THE MISSING WITNESS";

// What you've done so far. "finished" = ids of the conversations and examinations read to the end;
// "choices" = the answers you picked (e.g. "clerk" → "honest").
export type Progress = { finished: Set<string>; choices: Map<string, string> };

// The mission's objectives, in order. The one shown is the first that isn't complete yet.
// The text can depend on your choices.
export type Objective = { text: string | ((p: Progress) => string); isComplete: (p: Progress) => boolean };
// The first objective: talk to any 2 of the people on the street. Each of them points you to the Gazette.
// (Going straight to the Gazette also moves it on, so nobody gets stuck.)
const STREET_LOCALS = ["resident", "costermonger", "sailor", "constable", "nell-chat"];
const LOCALS_NEEDED = 2;
const localsTalkedTo = (p: Progress) => STREET_LOCALS.filter(id => p.finished.has(id)).length;
export const OBJECTIVES: Objective[] = [
  {
    text: (p) => `Ask the locals about the stranger asking after the disappeared (${Math.min(localsTalkedTo(p), LOCALS_NEEDED)} of ${LOCALS_NEEDED}).`,
    isComplete: (p) => localsTalkedTo(p) >= LOCALS_NEEDED || p.finished.has("plaque") || p.finished.has("editor-note") || p.finished.has("clerk")
  },
  // (Talking to the clerk also moves these two on: you can skip the plaque and the note, and the objective
  // mustn't get stuck on them for the rest of the game.)
  { text: "Look around the newspaper office.", isComplete: (p) => p.finished.has("plaque") || p.finished.has("editor-note") || p.finished.has("clerk") },
  { text: "Find out what the symbol on the plaque means.", isComplete: (p) => p.finished.has("editor-note") || p.finished.has("clerk") },
  { text: "Find out where Mr. Hale is. Someone at the Gazette may know him.", isComplete: (p) => p.finished.has("clerk") },
  {
    // Where the clerk sent you depends on whether you told him the truth.
    // (On the lie path, finding out at the lodging house first also counts.)
    text: (p) => isHonest(p)
      ? "Look for Mr. Hale at the lodging house across the street."
      : "Look for Mr. Hale at the Red Lion public house.",
    isComplete: (p) => p.finished.has("landlady") || (!isHonest(p) && p.finished.has("barman"))
  },
  {
    // Lie path only: the Red Lion sends you on to the lodging house. (Skipped on the honest path.)
    text: "Look for Mr. Hale at the lodging house across the street.",
    isComplete: (p) => isHonest(p) || p.finished.has("landlady")
  },
  {
    text: (p) => isHonest(p) ? "Talk to Mr. Hale, upstairs at the lodging house." : "Search Mr. Hale's room upstairs.",
    isComplete: (p) => p.finished.has("hale") || p.finished.has("hale-letter")
  },
  // ---- Chapter two: where the river men go ----
  {
    text: "Find Ada Finch before THE LEGACY does. Start where the river men drink, down at Cutter's Wharf.",
    isComplete: (p) => p.finished.has("river-landlady")
  },
  {
    // Mrs. Rook only points you to old Marr warmly if someone vouched for you in chapter one.
    text: (p) => vouchedFor(viewOf(p))
      ? "Ask old Marr, the lighterman by the fire, about the girl."
      : "Buy old Marr, the lighterman by the fire, a rum, and ask about the girl.",
    isComplete: (p) => p.finished.has("lighterman")
  },
  { text: "Find Pip, the mudlark boy, at the west end of the quay.", isComplete: (p) => p.finished.has("mudlark") },
  {
    // Only if you didn't hear Nell's message in the street: Ada won't trust a stranger without it.
    text: "Ada won't trust a stranger. Ask her friend Nell, the match girl up in the street, for a word to give her.",
    isComplete: (p) => p.finished.has("nell")
  },
  {
    text: (p) => p.finished.has("watcher")
      ? "Find Ada in the cabin of the Mary Ellen. Knock when the gentleman with the ring isn't looking, or get someone to keep him busy."
      : "Find Ada in the cabin of the Mary Ellen, the barge with the cabin. Make sure nobody is watching.",
    isComplete: (p) => p.finished.has("ada")
  },
  {
    // The end of what's built: depends on where you sent Ada.
    text: (p) => `To be continued in chapter three. ${ADA_WHERE[p.choices.get("ada") ?? ""] ?? ""}`.trim(),
    isComplete: () => false
  }
];
const ADA_WHERE: Record<string, string> = {
  nell: "Ada is with Nell, near the match works.",
  hale: "Ada has gone down the river with Hale, to Gravesend.",
  police: "Ada is with the police at Leman Street."
};
const isHonest = (p: Progress) => p.choices.get("clerk") === "honest";
const viewOf = (p: Progress): StoryView => ({ choice: (id) => p.choices.get(id), has: (id) => p.finished.has(id) });

// Chapter two depends on how chapter one went:
// - someone vouches for you at the Lantern & Oar if Hale trusted you (you shared the editor's note),
//   or, on the lie path, if you owned up to Mrs. Pell (she and Mrs. Rook were girls together);
// - Nell's message ("keeping her place by the lamp") is what makes Pip, and later Ada, trust you.
const vouchedByHale = (s: StoryView) => s.choice("hale") === "share";
const vouchedByPell = (s: StoryView) => s.choice("landlady") === "truth";
const vouchedFor = (s: StoryView) => vouchedByHale(s) || vouchedByPell(s);
const liedToPike = (s: StoryView) => s.choice("clerk") === "lie";
// Hale at the river (see "hale-river"): is he on your side now? (Used by Ada's choice: only an ally can take her away.)
export const haleIsAlly = (s: StoryView) => s.has("hale-river") &&
  (s.choice("hale") === "share" || s.choice("hale-river") === "trust" || s.choice("hale-river") === "sorry");
// He's on the wharf in chapter two, unless you kept lying to him there and he left, or he's taken Ada away.
export const haleAtRiver = (s: StoryView) => s.choice("hale-river") !== "lie" && s.choice("ada") !== "hale";
// Once you know where Ada is (from Pip), Hale (if he's on your side) offers to keep the watcher talking,
// and Pip offers to make a racket. Each replaces that person's usual "talk again" lines until used.
const haleOffersHelp = (s: StoryView) => haleIsAlly(s) && haleAtRiver(s) && s.has("mudlark") && !s.has("ada") && !s.has("hale-distract");
const pipOffersHelp = (s: StoryView) => s.has("mudlark") && !s.has("ada") && !s.has("mudlark-distract");
// Hale keeps him busy for good once asked (Pip only for a while: see watcher.ts).
export const haleDistracting = (s: StoryView) => s.has("hale-distract") && haleAtRiver(s);

// ---- After Ada: what people say once chapter two has ended (null = nothing new, use their usual lines) ----
// Depends on where you sent her (choice "ada": nell / hale / police) and whether the watcher saw you ("seen").
const adaWent = (s: StoryView) => s.has("ada") ? s.choice("ada") : undefined;
const watcherSawYou = (s: StoryView) => s.choice("seen") === "yes";
function afterAda(who: string, s: StoryView): string[] | null {
  const went = adaWent(s);
  if (!went) return null;
  const seen = watcherSawYou(s);
  switch (who) {
    case "nell": return {
      nell: ["\"She's safe with me now, mister. I owe you.\" Nell squeezes Ada's hand and doesn't let go."],
      hale: ["\"Gone down the river with that Mr. Hale, to the sea?\" Nell looks at the fog for a long time. \"I hope he's kind to her.\""],
      police: ["\"The police?\" Nell's face falls. \"Ada never trusted the police. I hope you're right, mister. I hope you're right.\""]
    }[went] ?? null;
    case "constable": return went !== "police" ? null : seen
      ? ["\"The girl you brought in? Her statement's with the inspector.\" He frowns. \"Odd thing, though. A gentleman came asking for a copy within the hour. Said he was her uncle. Fine coat. Gold ring.\""]
      : ["\"The girl you brought in? Her statement's with the inspector, and she's safe at the station for now.\" He touches his helmet. \"You did right.\""];
    case "river-landlady": return [
      "\"Marr says the girl's gone from the Mary Ellen. Whatever you did, I don't want to know.\" She pours you a drink you didn't ask for.",
      ...(seen ? ["\"That gent in the good coat came in asking questions again. Asked about you this time. I told him nothing. Again.\""] : [])
    ];
    case "lighterman": return ["\"The Mary Ellen's stove has gone cold.\" He taps his ear. \"Fifty years. I know that sound too.\""];
    case "mudlark": return [
      ({
        nell: "\"Gone up top with Nell? Good. Nell's all right.\"",
        hale: "\"Gone down the river, has she?\" He scuffs at the mud with his boot. \"She never said goodbye.\"",
        police: "\"The peelers?\" He spits in the river. \"Hope you know what you're doing, mister.\""
      } as Record<string, string>)[went] ?? "",
      ...(seen ? ["\"And he saw. The gent. I saw him see.\""] : [])
    ];
    case "watcher": return seen
      ? ["He raises his hat to you. \"Thank you for your help this evening. I know where to look now.\""]
      : ["\"Still no sign of her.\" He looks out at the black water. \"Perhaps she drowned. The river takes so many.\""];
    case "hale-river": return went === "hale" ? null : [
      went === "nell"
        ? "\"So she's with Nell. I'd have done it different, but it's done. Watch your back.\""
        : "\"The police.\" He shakes his head slowly. \"I was police for nineteen years. That's why I'd not have done it. Watch your back.\""
    ];
  }
  return null;
}

// The id that marks the end of this chapter (the closing card has been shown).
export const CHAPTER_END = "chapter-1-end";
export const CHAPTER_END_TITLE = "END OF CHAPTER ONE";
export const CHAPTER_END_TEXT = "Ada Finch saw THE LEGACY at their table, and now she is hiding somewhere in Whitechapel. Find her before they do. Everything points to the river: the gate to the river stairs, at the bottom of the street, is open now.";
// The chapter ends once you know about Ada (from Hale, or from his letter).
export const chapterComplete = (has: (id: string) => boolean) => has("hale") || has("hale-letter");

// Chapter two ends when you've decided where Ada goes. The card depends on that choice.
export const CHAPTER_TWO_END = "chapter-2-end";
export const CHAPTER_TWO_END_TITLE = "END OF CHAPTER TWO";
export const chapterTwoComplete = (has: (id: string) => boolean) => has("ada");
export const chapterTwoEndText = (adaChoice: string | undefined, seen: boolean) => (({
  nell: "Ada is with Nell now, among friends, a stone's throw from the match works. But THE LEGACY paid her foreman once, and they know where the works are.",
  hale: "Ada is going down the river with Edmund Hale, to Gravesend on the morning tide: out of London, out of sight, and in the hands of a man you've known for one night.",
  police: "Ada is at Leman Street police station, giving her statement to a constable who seemed honest. But nobody knows how far THE LEGACY's money reaches."
} as Record<string, string>)[adaChoice ?? ""] ?? "") +
  (seen ? " And the man with the ring saw you at the Mary Ellen. He knows who Ada trusted." : " The man with the ring never saw you go to her.") +
  " Chapter three will follow on from your choices.";
// Recorded in the journal when you knock on the Mary Ellen (choice "seen": "yes" or "no").
export const SEEN_DECISIONS: Record<WatcherSight, string> = {
  seen: "THE LEGACY's man saw you go to Ada's barge.",
  back: "You went to Ada while THE LEGACY's man had his back to the barges.",
  hale: "Hale kept THE LEGACY's man talking while you went to Ada.",
  pip: "Pip's racket kept THE LEGACY's man looking the other way while you went to Ada."
};

// Where things are in the world, and what happens at the doors (filled in by main.ts).
export type StoryPlaces = {
  resident: TransformNode;
  clerk: TransformNode;
  landlady: TransformNode;
  hale: TransformNode;
  plaquePosition: Vector3;
  gazetteDoor: Vector3;      // outside, on the office front
  gazetteExit: Vector3;      // inside, by the door
  editorNote: Vector3;       // inside, in front of the desk
  lodgingDoor: Vector3;      // outside, on the lodging house front
  lodgingExit: Vector3;      // inside the hallway, by the street door
  stairsDoor: Vector3;       // inside the hallway, by the door to the stairs
  haleRoomExit: Vector3;     // inside Hale's room, by the door
  letterSpot: Vector3;       // inside Hale's room, in front of the fireplace
  costermonger: TransformNode;
  sailor: TransformNode;
  nell: TransformNode;
  constable: TransformNode;  // walks his beat, so his position changes
  barman: TransformNode;
  docker: TransformNode;
  gossip: TransformNode;
  redLionDoor: Vector3;      // outside, on the Red Lion's front
  redLionExit: Vector3;      // inside the pub, by the street door
  enterRedLion: () => void;
  leaveRedLion: () => void;
  enterGazette: () => void;
  leaveGazette: () => void;
  enterLodging: () => void;
  leaveLodging: () => void;
  goUpstairs: () => void;
  goDownstairs: () => void;
  riverGate: Vector3;        // outside, the gate in the barricade at the bottom of the street
  wharfStairs: Vector3;      // at the wharf, the foot of the stairs back up
  goDownToRiver: () => void;
  goUpToStreet: () => void;
  lanternDoor: Vector3;      // at the wharf, the Lantern & Oar's door
  lanternExit: Vector3;      // inside the Lantern & Oar, its door
  enterLantern: () => void;
  leaveLantern: () => void;
  riverLandlady: TransformNode;
  lighterman: TransformNode;
  waterman: TransformNode;
  riverHale: TransformNode;  // Hale on the wharf: by the stairs (honest path) or hiding behind the crates (lie path)
  mudlark: TransformNode;    // on the wharf, at the west end
  watcher: TransformNode;    // on the wharf, under the west lamp
  ada: TransformNode;        // on the Mary Ellen's deck (only seen while you talk to her)
  adaKnock: Vector3;         // on the quay edge, in front of the Mary Ellen's cabin door
  adaStreet: TransformNode;  // after chapter two, beside Nell at her lamp (if you took Ada to her)
  watcherSight: () => WatcherSight; // can THE LEGACY's man see the Mary Ellen right now? (asked when you knock)
  pipDistraction: () => void;       // Pip makes a racket: the watcher looks the other way for a while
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

    // ---- Street life ----
    {
      id: "costermonger",
      speaker: "WHITECHAPEL · A COSTERMONGER",
      prompt: "TALK TO THE FRUIT SELLER",
      position: places.costermonger.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.costermonger,
      pages: [
        "Apples! Sweet English apples, penny a pound!",
        "You've a hungry look about you. I don't give credit, mind. Not since the last gentleman with a hungry look.",
        "Him in the shabby brown overcoat? Bought nothing, asked about folk gone missing, then off he went to the Gazette. Same as yesterday."
      ],
      clue: "The fruit seller: the man asking about the missing wears a shabby brown overcoat, and keeps going to the Gazette.",
      repeatPages: () => ["Apples! ...Oh, it's you. Him in the brown coat went to the Gazette, I told you."],
      done: false
    },
    {
      id: "sailor",
      speaker: "WHITECHAPEL · AN OLD SAILOR",
      prompt: "TALK TO THE OLD SAILOR",
      position: places.sailor.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.sailor,
      pages: [
        "Forty years before the mast, and I end up watching carts go by.",
        "Mind the fog, young 'un. It comes up off the river thick as soup, and all sorts come up with it.",
        "You're the second stranger this week asking questions. The other walks like a copper. Spends his evenings at that newspaper office."
      ],
      clue: "The old sailor: the other stranger asking questions walks like a policeman, and spends his evenings at the newspaper office.",
      repeatPages: () => ["Walks like a copper, that one. Try the newspaper office."],
      done: false
    },
    {
      id: "constable",
      speaker: "WHITECHAPEL · A CONSTABLE ON HIS ROUNDS",
      prompt: "TALK TO THE CONSTABLE",
      position: places.constable.position, // he walks his beat; this follows him
      range: 2.2,
      markerHeight: 2.9,
      turnToFace: places.constable,
      pages: [
        "Evening. Keep to the lit side of the street, if you've any sense.",
        "Folk round here are jumpy enough without strangers asking questions. Mind how you go.",
        "And if you see the old fellow who keeps pestering the Gazette about missing persons, tell him missing persons are police business."
      ],
      clue: "The constable: an old man keeps pestering the Gazette about missing persons.",
      repeatPages: (s) => afterAda("constable", s) ?? ["Still here? Mind how you go."],
      done: false
    },
    {
      // Nell knows Ada. She only says so once you know Ada's name (from Hale, or from his letter).
      id: "nell",
      speaker: "WHITECHAPEL · NELL, A MATCH GIRL",
      prompt: "TALK TO THE MATCH GIRL",
      position: places.nell.position,
      range: 2.0,
      markerHeight: 2.2,
      turnToFace: places.nell,
      ready: (s) => s.has("hale") || s.has("hale-letter"),
      notReadyPages: [
        "Matches! Penny a box! Best Bryant & May!",
        "Fourteen hours a day dipping these, and they fine you if you talk. Buy a box, mister?",
        "There's a man been asking everyone about the ones who went missing. He goes in and out of the Gazette. I never said nothing to him."
      ],
      notReadyRecords: "nell-chat", // this first chat counts as asking the locals
      pages: [
        "Ada? You know Ada Finch? ...She hasn't been home in four nights. Her mum's beside herself.",
        "She told me once the men with the ring paid her foreman. Paid him to look the other way, she said.",
        "She was frightened of them. If you find her, tell her Nell's keeping her place by the lamp."
      ],
      clue: "Nell, a match girl: Ada Finch hasn't been home in four nights. Ada said \"the men with the ring\" paid her foreman.",
      repeatPages: (s) => afterAda("nell", s) ?? ["If you find Ada, tell her Nell's keeping her place by the lamp."],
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
      markerHeight: 2.3, // below the shop sign
      pages: [],
      action: places.enterGazette,
      done: false
    },
    {
      // The way down to the river (chapter two). Shut until you know about Ada (from Hale, or from his letter).
      id: "river-gate",
      speaker: "THE BOTTOM OF THE STREET · ROAD WORKS",
      prompt: "GO DOWN TO THE RIVER",
      position: new Vector3(places.riverGate.x, 0, places.riverGate.z + 0.7),
      range: 1.6,
      markerHeight: 2.45, // above the sign
      ready: (s) => chapterComplete(s.has),
      notReadyPages: [
        "The gate in the barricade is chained shut. A sign above it points down the river stairs, to Cutter's Wharf.",
        "You've no reason to go down to the river. Not yet."
      ],
      pages: [],
      action: places.goDownToRiver,
      done: false
    },
    {
      id: "wharf-stairs",
      speaker: "CUTTER'S WHARF · RIVER STAIRS",
      prompt: "GO BACK UP TO THE STREET",
      position: places.wharfStairs,
      range: 1.3,
      markerHeight: 2.4,
      pages: [],
      action: places.goUpToStreet,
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
      repeatPages: (s) => s.choice("clerk") === "honest"
        ? ["Across the road, the lodging house. Top of the stairs. Go on, before I change my mind."]
        : ["I've told you: the Red Lion. Good evening, \"reporter\"."],
      done: false
    },

    // ---- Mrs. Pell's lodging house ----
    {
      id: "lodging-door",
      speaker: "MRS. PELL'S LODGING HOUSE",
      prompt: "ENTER THE LODGING HOUSE",
      position: new Vector3(places.lodgingDoor.x + 0.4, 0, places.lodgingDoor.z),
      range: 1.5,
      markerHeight: 2.3, // below the shop sign
      pages: [],
      action: places.enterLodging,
      done: false
    },
    {
      id: "lodging-exit",
      speaker: "MRS. PELL'S LODGING HOUSE",
      prompt: "LEAVE THE LODGING HOUSE",
      position: places.lodgingExit,
      range: 1.0,
      markerHeight: 2.4,
      pages: [],
      action: places.leaveLodging,
      done: false
    },
    {
      // How Mrs. Pell treats you depends on what you told Pike: he sent his boy over to warn her either way.
      id: "landlady",
      speaker: "LODGING HOUSE · MRS. DORCAS PELL",
      prompt: "TALK TO THE LANDLADY",
      position: places.landlady.position,
      range: 2.2,
      markerHeight: 2.4,
      turnToFace: places.landlady,
      // Before you've spoken to Pike, she has nothing to say to a stranger.
      ready: (s) => s.choice("clerk") !== undefined,
      notReadyPages: [
        "Rooms are all let, love, and I don't gossip about my lodgers.",
        "If you're after one of them, you'll want somebody to vouch for you first."
      ],
      pages: (s) => s.choice("clerk") === "honest"
        ? [
          "Mr. Pike's boy ran over not ten minutes ago. Said a straight-talking sort might come asking for Mr. Hale.",
          "Go on up, then. Top of the stairs. But knock first. He keeps a poker by the door, and he's in a mood tonight."
        ]
        : [
          "He's gone. Paid till Sunday, packed in ten minutes and out the back way.",
          "Mr. Pike's boy came running. Said a \"reporter\" might come sniffing about. I suppose that's you.",
          {
            question: "She folds her arms and waits. \"Well?\"",
            options: [
              {
                label: "Tell her the truth: you lied to Pike, and you only want to help Hale.",
                id: "truth",
                replies: [
                  "...Well. At least you've the decency to say so.",
                  "He always goes down to the river when he's frightened. Don't ask me where, he never says. You can look at his room if you must. It's open."
                ],
                clue: "Mrs. Pell: when Hale is frightened, he goes down to the river.",
                decision: "You admitted to Mrs. Pell that you lied to Pike."
              },
              {
                label: "Say nothing, and ask to see his room.",
                id: "silent",
                replies: ["Suit yourself. Top of the stairs. Touch nothing that isn't yours."],
                decision: "You told Mrs. Pell nothing."
              }
            ]
          }
        ],
      repeatPages: (s) => s.choice("clerk") === "honest" ? ["Up you go. And mind that poker."]
        : s.choice("landlady") === "truth" ? ["The river, love. That's all I know."]
        : ["I've nothing more to say to you."],
      done: false
    },
    {
      id: "upstairs",
      speaker: "MRS. PELL'S LODGING HOUSE",
      prompt: "GO UPSTAIRS",
      position: places.stairsDoor,
      range: 1.0,
      markerHeight: 2.4,
      // Mrs. Pell won't let a stranger up without a word first.
      ready: (s) => s.has("landlady"),
      notReadyPages: ["\"Oi! Not up my stairs without a word to me first.\" The landlady plants herself in your way."],
      pages: [],
      action: places.goUpstairs,
      done: false
    },
    {
      id: "downstairs",
      speaker: "MRS. PELL'S LODGING HOUSE",
      prompt: "GO BACK DOWNSTAIRS",
      position: places.haleRoomExit,
      range: 1.0,
      markerHeight: 2.2,
      pages: [],
      action: places.goDownstairs,
      done: false
    },
    {
      // Honest path: Hale is in his room and talks to you.
      id: "hale",
      speaker: "LODGING HOUSE · EDMUND HALE",
      prompt: "TALK TO MR. HALE",
      position: places.hale.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.hale,
      available: (s) => s.choice("clerk") === "honest",
      pages: (s) => {
        const meetTomorrow = "Meet me here tomorrow evening. And make sure you're not followed.";
        const story = [
          "Pike sent word you'd be coming. He says you're straight, and Pike's rarely wrong. You have five minutes.",
          "I was a sergeant at Leman Street for nineteen years. These past months I've been counting the people who vanish after they see something they shouldn't.",
          "The latest is a girl called Ada Finch. Fifteen, a match girl from the Bryant & May works. She saw men round a table, under that circle-and-line mark. She ran. Nobody has seen her since.",
          "I think she's alive, and hiding. And I think the men who own that mark want her found before I find her.",
          "One more thing, for what it's worth. There's a gentleman who comes and goes in all this. I saw him in '71, when I was a young constable. I saw him again last month. He hadn't aged a day."
        ];
        // If you've read the editor's note, you can choose whether to share it.
        if (!s.has("editor-note")) return [...story, meetTomorrow];
        return [...story, {
          question: "He studies you. \"Your turn. What do you know?\"",
          options: [
            {
              label: "Show him what the editor, Whitcombe, wrote about him and THE LEGACY.",
              id: "share",
              replies: [
                "So Whitcombe's frightened enough to lock my letters away. Good. Frightened men are careful men.",
                "You've been honest with me, so here's something for you. Ada once told a friend she knew a place where the river men go. If she's anywhere, she's there.",
                meetTomorrow
              ],
              clue: "Hale: Ada may be hiding \"where the river men go\".",
              decision: "You showed Hale the editor's note. He trusts you."
            },
            {
              label: "Keep what you found to yourself.",
              id: "keep",
              replies: ["Careful. I can respect that. I'd do the same.", meetTomorrow],
              decision: "You kept what you found to yourself. Hale stays guarded."
            }
          ]
        }];
      },
      clue: "The missing witness is Ada Finch, a 15-year-old match girl who saw THE LEGACY at their table. Hale believes she is alive and hiding.",
      repeatPages: () => ["Tomorrow evening. Don't be followed."],
      done: false
    },
    {
      // Lie path: Hale has fled, but a half-burnt letter in the grate tells you what you need.
      id: "hale-letter",
      speaker: "LODGING HOUSE · HALE'S ROOM",
      prompt: "EXAMINE THE FIREPLACE",
      position: places.letterSpot,
      range: 1.3,
      markerHeight: 0.8,
      available: (s) => s.choice("clerk") === "lie",
      pages: [
        "Hale left in a hurry. In the cold grate lies a letter he tried to burn. Half of it survived.",
        "\"...the girl, Ada Finch, saw them at their table, under the mark. She ran, and she is hiding. If they find her before I do, she will vanish like the others...\"",
        "\"...and the gentleman again, the same one from '71. He looked no older in '88 than he did then. Whitcombe will say I'm mad...\"",
        "The rest is ash. Whoever Hale thinks you are, he won't be waiting for you now."
      ],
      clue: "Hale's half-burnt letter: the missing witness is Ada Finch, a match girl who saw THE LEGACY at their table. She is hiding.",
      done: false
    },

    // ---- The Red Lion public house ----
    {
      id: "red-lion-door",
      speaker: "THE RED LION PUBLIC HOUSE",
      prompt: "ENTER THE RED LION",
      position: new Vector3(places.redLionDoor.x + 0.4, 0, places.redLionDoor.z),
      range: 1.5,
      markerHeight: 2.3, // below the shop sign
      pages: [],
      action: places.enterRedLion,
      done: false
    },
    {
      id: "red-lion-exit",
      speaker: "THE RED LION PUBLIC HOUSE",
      prompt: "LEAVE THE RED LION",
      position: places.redLionExit,
      range: 1.0,
      markerHeight: 2.4,
      pages: [],
      action: places.leaveRedLion,
      done: false
    },
    {
      // Sam Oakley sells what he knows for the price of a drink. On the lie path he lets slip that Pike warned Hale.
      id: "barman",
      speaker: "THE RED LION · SAM OAKLEY, BARMAN",
      prompt: "TALK TO THE BARMAN",
      position: places.barman.position,
      range: 2.4, // he's behind the counter
      markerHeight: 2.7,
      turnToFace: places.barman,
      // Until you've asked Pike about Hale, you're just another customer.
      ready: (s) => s.choice("clerk") !== undefined,
      notReadyPages: ["Evening. Drink or don't, but don't stand there blocking my light."],
      pages: (s) => s.choice("clerk") === "honest"
        ? [
          "Hale? Sits in that corner most nights, watching the door. Not tonight, though.",
          "Went home early, to Mrs. Pell's across from the Gazette. Said he was expecting company."
        ]
        : [
          "Hale? Gone. Pike's boy came running an hour ago. Said some \"reporter from The Star\" was sniffing about.",
          "Hale drank up and left without a word. Didn't even finish his pint, and that's not like him.",
          "He looks you up and down. \"Reporter, is it? Then you'll be buying a drink. Reporters always buy.\"",
          "You put a coin on the bar. He pours you something brown and keeps the change.",
          "He lodges with Mrs. Pell, across the road from the Gazette. If he's still there."
        ],
      clue: (s) => s.choice("clerk") === "lie"
        ? "Sam Oakley, the barman: Pike sent a boy to warn Hale about a \"reporter\", and Hale left the Red Lion in a hurry. He lodges with Mrs. Pell, across from the Gazette."
        : undefined,
      repeatPages: (s) => s.choice("clerk") === "honest"
        ? ["Mrs. Pell's, across from the Gazette. He'll be there."]
        : ["Mrs. Pell's, across from the Gazette. And you didn't hear it from me."],
      done: false
    },
    {
      id: "docker",
      speaker: "THE RED LION · A DOCKER",
      prompt: "TALK TO THE DOCKER",
      position: places.docker.position,
      range: 2.0,
      markerHeight: 2.6,
      turnToFace: places.docker,
      pages: ["Don't mind me. I'm drinking to forget what the foreman said this morning."],
      done: false
    },
    {
      id: "gossip",
      speaker: "THE RED LION · A WOMAN AT THE BAR",
      prompt: "TALK TO THE WOMAN",
      position: places.gossip.position,
      range: 1.5, // short, so standing at the bar talks to the barman, not her
      markerHeight: 2.3,
      turnToFace: places.gossip,
      pages: (s) => s.choice("clerk") === "lie"
        ? ["Looking for the old sergeant? Pike's boy whispered in his ear and off he went, quick as you like."]
        : ["Sam waters the gin, you know. Everybody knows. We drink it anyway."],
      done: false
    },

    // ---- Chapter two: the Lantern & Oar, the watermen's pub on Cutter's Wharf ----
    // The trail to Ada: Mrs. Rook → old Marr → Pip the mudlark (→ Nell, if you hadn't heard her message) → the Mary Ellen.
    // The watcher on the quay is optional, but you should know he's there.
    {
      id: "lantern-door",
      speaker: "CUTTER'S WHARF · THE LANTERN & OAR",
      prompt: "GO INTO THE LANTERN & OAR",
      position: new Vector3(places.lanternDoor.x, 0, places.lanternDoor.z - 0.6),
      range: 1.2,
      markerHeight: 2.6,
      pages: [],
      action: places.enterLantern,
      done: false
    },
    {
      id: "lantern-exit",
      speaker: "THE LANTERN & OAR",
      prompt: "GO BACK OUT TO THE WHARF",
      position: places.lanternExit,
      range: 1.0,
      markerHeight: 2.3,
      pages: [],
      action: places.leaveLantern,
      done: false
    },
    {
      id: "river-landlady",
      speaker: "THE LANTERN & OAR · MRS. ROOK, LANDLADY",
      prompt: "TALK TO THE LANDLADY",
      position: places.riverLandlady.position,
      range: 2.3, // she's behind the bar
      markerHeight: 2.5,
      turnToFace: places.riverLandlady,
      // She only opens up if someone she trusts sent you: Hale (if he trusted you) or Mrs. Pell (if you owned up to her).
      pages: (s) => {
        const first = "She looks at your coat, then at your boots. \"You're not off a boat. Nor off a barge, neither. What do you want?\"";
        const girl = "\"A girl came in four nights back, soaked to the skin, fifteen if she's a day. I sat her by the fire with a bowl of soup. She asked old Marr something, quiet like, and then she was gone.\"";
        const gentleman = "\"And mind yourself. There's a gentleman been on the quay two nights now, in a coat worth more than this house, asking after a girl. Says she's his niece.\" She snorts. \"Nobody's niece runs from her uncle in the rain.\"";
        const toMarr = "\"Marr's by the fire. Ask him gentle. He's old, not daft.\"";
        if (vouchedByHale(s)) return [
          first,
          "You tell her Edmund Hale sent you. He's looking for a girl who ran, and so are you.",
          "\"Hale? The old sergeant?\" Her face softens. \"He drinks here when the street gets too much for him. Too honest for his own good. He said he might come down tonight.\"",
          girl, gentleman, toMarr
        ];
        if (vouchedByPell(s)) return [
          first,
          "You tell her Mrs. Pell sent you: when Hale is frightened, he goes down to the river.",
          "\"Dorcas Pell? We were girls together on Wapping Stairs.\" She looks at you a long moment. \"If Dorcas sent you, you'll do.\"",
          "\"Hale was in here last night, white as a sheet, and wouldn't say why. Hasn't been back.\"",
          girl, gentleman, toMarr
        ];
        return [
          first,
          "You ask about a girl. Fifteen, a match girl, frightened. Her face shuts like a door.",
          "\"No girls here. This is a watermen's house.\"",
          "\"You're the second stranger this week asking after a girl. The first had a fine coat and a gold ring, and I told him nothing. I'll tell you the same.\"",
          "\"If it's gossip you want, old Marr by the fire sells it for the price of a rum. Don't say I sent you.\""
        ];
      },
      clue: (s) => vouchedFor(s)
        ? "Mrs. Rook, at the Lantern & Oar: a soaked, frightened girl came in four nights ago and spoke to old Marr, the lighterman. A gentleman in a fine coat has been on the quay asking after his \"niece\"."
        : "Mrs. Rook, at the Lantern & Oar, won't talk about the girl. Another stranger, a gentleman with a gold ring, has asked her the same. Old Marr, the lighterman by the fire, sells gossip for a rum.",
      repeatPages: (s) => afterAda("river-landlady", s) ?? (vouchedFor(s) ? ["\"Marr's by the fire. Ask him gentle.\""] : ["\"Rum's fourpence. Marr's by the fire.\""]),
      done: false
    },
    {
      id: "lighterman",
      speaker: "THE LANTERN & OAR · JOSIAH MARR, LIGHTERMAN",
      prompt: "TALK TO THE OLD MAN",
      position: places.lighterman.position,
      range: 1.8,
      markerHeight: 2.3,
      turnToFace: places.lighterman,
      // He won't talk to a stranger who hasn't had a word with Bess Rook first.
      ready: (s) => s.has("river-landlady"),
      notReadyPages: [
        "Fifty years on this river, man and boy. I know every barge from Wapping to Limehouse by the sound of her.",
        "He looks you over and turns back to the fire. \"This is Bess's house. Have a word with her first.\""
      ],
      pages: (s) => vouchedFor(s)
        ? [
          "Bess says you're alright. Bess is never wrong, more's the pity for her late husband.",
          "Aye, the girl. She asked me which barge hadn't moved in a while. I told her the Mary Ellen, the one with the cabin. Her owner drank himself to death, and the yard hasn't sold her yet.",
          "Next night, I hear the Mary Ellen's stove going. Fifty years, I know every barge by her sound, and that stovepipe ticks when it's warm.",
          "There's a mudlark lad, Pip, at the west end of the quay. Takes her bread, I'd wager. He'll know more than me."
        ]
        : [
          "You buy him a rum. He drinks half of it before he says a word.",
          "\"A girl? Plenty of girls on the river. I don't see so well these days.\" He taps his ear. \"Hear well enough, mind.\"",
          "\"I'll tell you what I told the gent with the ring: nothing.\" He finishes the rum. \"But there's a mudlark lad, Pip, at the west end of the quay. Knows where everyone sleeps. Costs you a penny.\""
        ],
      clue: (s) => vouchedFor(s)
        ? "Old Marr, the lighterman: the girl asked which barge was empty. Since then the stove on the Mary Ellen, the barge with the cabin, has been lit at night. Pip, a mudlark boy, may be taking her bread."
        : "Old Marr, the lighterman, says nothing about the girl, except that Pip, a mudlark boy at the west end of the quay, knows where everyone sleeps.",
      repeatPages: (s) => afterAda("lighterman", s) ?? (vouchedFor(s) ? ["\"The Mary Ellen. Ask Pip.\""] : ["\"Pip. West end. A penny.\""]),
      done: false
    },
    {
      // Pip the mudlark knows where Ada is. Nell's message makes him trust you; without it, a penny does,
      // but he warns you that Ada won't open to a stranger.
      id: "mudlark",
      speaker: "CUTTER'S WHARF · PIP, A MUDLARK",
      prompt: "TALK TO THE BOY",
      position: places.mudlark.position,
      range: 1.8,
      markerHeight: 1.9,
      turnToFace: places.mudlark,
      available: (s) => !pipOffersHelp(s), // while he's offering a distraction, "mudlark-distract" takes over
      ready: (s) => s.has("lighterman"),
      notReadyPages: [
        "\"Got a penny, mister? No? Then shove off, I'm working.\"",
        "He goes back to sorting the day's finds: bent nails, a spoon, a length of rope, a clay pipe."
      ],
      pages: (s) => {
        const watching = "He looks past you, along the quay, to the gentleman under the lamp. \"Don't go now, though. Not while he's watching. He's been there two nights, and he never looks at the river. Only the barges.\"";
        // On the lie path, Pip has also spotted Hale hiding (until you've found him).
        const hiding = liedToPike(s) && !s.has("hale-river")
          ? ["\"And there's an old cove hiding behind the crates by the warehouse, with a boathook. Thinks nobody's seen him.\" Pip grins. \"I seen him.\""]
          : [];
        if (s.has("nell")) return [
          "\"Who's asking?\" He holds a bent spoon like a knife.",
          "You tell him Nell is keeping her place by the lamp.",
          "His eyes go wide. \"That's what she said! She said if anyone come saying that, they was from Nell and they was alright.\"",
          "\"She's on the Mary Ellen, in the cabin. I take her bread. She don't come out in the day.\"",
          ...hiding,
          watching
        ];
        return [
          "\"Who's asking?\" He holds a bent spoon like a knife.",
          "You give him a penny. He bites it, then decides you'll do.",
          "\"The girl? She's on the Mary Ellen, in the cabin. I take her bread. She don't come out in the day.\"",
          "\"She won't open to you, mind. She don't trust nobody. She said only a friend of hers would know the word. Her friend from the match works, up top. Nell.\"",
          ...hiding,
          watching
        ];
      },
      clue: (s) => s.has("nell")
        ? "Pip, a mudlark: Ada is hiding in the cabin of the Mary Ellen. Nell's words, \"keeping her place by the lamp\", are the sign that you're a friend."
        : "Pip, a mudlark: Ada is hiding in the cabin of the Mary Ellen. She won't trust anyone without a word from her friend Nell, the match girl up in the street.",
      repeatPages: (s) => afterAda("mudlark", s) ?? (s.has("nell")
        ? ["\"The Mary Ellen. Mind the gent under the lamp.\""]
        : ["\"Nell. Up top, with the matches. Get the word off her first.\""]),
      done: false
    },
    {
      // Hale at the river. Honest path: watching from the shadow by the stairs; if he already trusts you (you shared
      // the editor's note) he helps at once, otherwise you get one more chance to trust him. Lie path: hiding behind
      // the crates with a boathook; you can own up and give back his letter, or keep lying and lose him for good.
      id: "hale-river",
      speaker: "CUTTER'S WHARF · EDMUND HALE",
      prompt: "TALK TO MR. HALE",
      position: places.riverHale.position, // moved to the right spot for your path by main.ts
      range: 1.8,
      markerHeight: 2.6,
      turnToFace: places.riverHale,
      available: (s) => haleAtRiver(s) && !haleOffersHelp(s), // while he's offering help, "hale-distract" takes over
      pages: (s) => {
        const legacyMan = "\"Don't look, but the gentleman under the lamp: I've watched him two nights now. I know that face. I saw it in '71, over a body in Flower and Dean Street. Same face. Not a day older.\"";
        const leadHim = "\"He's waiting for someone to lead him to her. Don't let it be you.\"";
        const gravesend = "\"If you find her, I can get her out. A lighter goes down to Gravesend on the morning tide, and my sister keeps a lodging there. Nobody would think to look.\"";
        if (liedToPike(s)) return [
          "Behind the crates, in the dark against the warehouse wall, a man in a worn overcoat is crouching. He comes up fast, a boathook in his hands.",
          "\"You. Pike's 'reporter'.\" It's Edmund Hale. \"Followed me down here, did you? Who are you working for?\"",
          ...(vouchedByPell(s)
            ? ["You tell him Mrs. Pell said he'd be by the river. \"Dorcas told you that?\" The boathook drops an inch. \"Dorcas doesn't tell anyone anything.\""]
            : []),
          {
            question: "The boathook doesn't waver. \"Well?\"",
            options: [
              {
                label: "Tell him the truth: you lied to Pike, you're on his side, and give back the letter from his grate.",
                id: "sorry",
                replies: [
                  "You hold out the half-burnt letter. He looks at it for a long time.",
                  "\"Lying to Pike. That was stupid. It nearly put me in the river.\" He lowers the boathook. \"But you came to give it back, and you're still looking for the girl. That counts for something.\"",
                  legacyMan, leadHim, gravesend
                ],
                clue: "Hale was hiding on the wharf. You owned up, and he gave you a second chance. The gentleman with the ring is the man he saw in 1871, not a day older. If you find Ada, Hale can take her to his sister in Gravesend on the morning tide.",
                decision: "At the river, you owned up to Hale and gave back his letter. He gave you a second chance."
              },
              {
                label: "Stick to your story: you're from The Star, and this could be the scoop of the year.",
                id: "lie",
                replies: [
                  "\"Then print this.\" He pushes past you, and he's up the river stairs and gone before you can say another word.",
                  "Whoever Hale thinks you are now, he won't be coming back."
                ],
                clue: "Hale was hiding on the wharf. You kept lying to him, and he's gone.",
                decision: "At the river, you kept lying to Hale. He's gone, and he won't help you now."
              }
            ]
          }
        ];
        const intro = "Hale stands in the shadow by the river stairs, his collar up, watching the quay. He doesn't turn his head.";
        if (vouchedByHale(s)) return [intro, "\"You came down. Good. Keep your voice low.\"", legacyMan, leadHim, gravesend];
        return [
          intro,
          "\"Thought I said tomorrow evening.\" He keeps his eyes on the quay. \"Well. You're here now.\"",
          legacyMan,
          {
            question: "\"I'll ask you once more, and then I'll stop asking. What do you know?\"",
            options: [
              {
                label: "Tell him everything you've learned, at the Gazette and down here.",
                id: "trust",
                replies: ["He listens without a word. Then he nods, slowly.", leadHim, gravesend],
                clue: "Hale is on the wharf, watching the gentleman with the ring: the man he saw in 1871, not a day older. You told him everything. If you find Ada, he can take her to his sister in Gravesend on the morning tide.",
                decision: "At the river, you told Hale everything. Now he trusts you."
              },
              {
                label: "Keep your own counsel.",
                id: "guarded",
                replies: ["\"Suit yourself. Then we each go our own way, and God help the girl.\""],
                clue: "Hale is on the wharf, watching the gentleman with the ring: the man he saw in 1871, not a day older. You kept your own counsel, and so does he.",
                decision: "At the river, you kept your own counsel again. Hale won't help you."
              }
            ]
          }
        ];
      },
      // Only when there's no choice to make (he already trusted you): the answers above bring their own clues.
      clue: (s) => !liedToPike(s) && vouchedByHale(s)
        ? "Hale is on the wharf, watching the gentleman with the ring: the man he saw in 1871, not a day older. If you find Ada, he can take her to his sister in Gravesend on the morning tide."
        : undefined,
      repeatPages: (s) => afterAda("hale-river", s) ?? (haleIsAlly(s)
        ? ["\"Gravesend, on the morning tide. Find her first, and don't be followed.\""]
        : ["\"Our own ways, I said.\" He doesn't look at you."]),
      done: false
    },
    {
      // Hale offers to keep THE LEGACY's man talking (only if he's on your side, once you know where Ada is).
      // After this he walks over to him and stays there; the watcher turns his back to the barges.
      id: "hale-distract",
      speaker: "CUTTER'S WHARF · EDMUND HALE",
      prompt: "TALK TO MR. HALE",
      position: places.riverHale.position,
      range: 1.8,
      markerHeight: 2.6,
      turnToFace: places.riverHale,
      available: haleOffersHelp,
      pages: [
        "\"You've found her, haven't you? I can see it in your face.\"",
        "\"Leave the gentleman to me. I'll ask him for a light and talk about the weather until he wants to throw me in the river.\"",
        "\"When I've got him turned round, go to her. Not before.\"",
        "He turns up his collar and strolls off along the quay towards the man in grey."
      ],
      repeatPages: () => ["\"Go on. I'll keep him talking.\""],
      done: false
    },
    {
      // Pip offers to make a racket at the west end, so the watcher looks the other way (for a while only).
      id: "mudlark-distract",
      speaker: "CUTTER'S WHARF · PIP, A MUDLARK",
      prompt: "TALK TO THE BOY",
      position: places.mudlark.position,
      range: 1.8,
      markerHeight: 1.9,
      turnToFace: places.mudlark,
      available: pipOffersHelp,
      pages: [
        "\"Want him looking the other way? Tuppence, and I'll give him something to look at.\"",
        "You give him tuppence. He grins, and sizes up the stack of barrels by the pub.",
        "\"I can keep it up for half a minute, maybe. Don't dawdle.\""
      ],
      action: places.pipDistraction,
      repeatPages: () => ["\"That's all the barrels I've got, mister.\""],
      done: false
    },
    {
      // Ada Finch, hiding in the Mary Ellen's cabin. You only know to knock once Pip has told you; she only opens
      // to Nell's word. Then her story, and the choice that ends chapter two: Nell, Hale (only if he's on your
      // side now) or the police.
      id: "ada",
      speaker: "THE MARY ELLEN · ADA FINCH",
      prompt: "KNOCK ON THE CABIN DOOR",
      position: places.adaKnock,
      range: 1.6,
      markerHeight: 1.6,
      turnToFace: places.ada,
      available: (s) => s.has("mudlark") && !s.has("ada"),
      ready: (s) => s.has("nell"),
      notReadyPages: [
        "You lean out over the edge and knock softly on the cabin door. Inside, the stove ticks. Nothing else.",
        "Then a girl's voice, very low: \"Go away. I've got a knife, and I know how to use it.\"",
        "\"I don't know you. Nobody comes here without a word from a friend.\""
      ],
      pages: (s) => {
        const toNell = {
          label: "Take her to Nell, among friends near the match works.",
          id: "nell",
          replies: [
            "For the first time, Ada almost smiles. \"Nell. Yes. Nell will hide me.\"",
            "You take her up the river stairs and through the fog to Nell's lamp. Nell drops her tray of matches and holds on to her as if she'll never let go.",
            "Behind them, the chimneys of the match works stand black against the sky."
          ],
          decision: "You took Ada to Nell, among friends, close to the match works where THE LEGACY paid her foreman."
        };
        const toHale = {
          label: "Trust Hale to get her out of London, to his sister in Gravesend.",
          id: "hale",
          replies: [
            "\"Your Mr. Hale?\" She thinks about it for a long moment, then nods. \"Pip says he's been keeping watch for me too.\"",
            "Hale comes out of the shadows without a word, wraps his coat round her shoulders, and leads her along the barges to a lighter casting off on the turning tide.",
            "The last you see of them is two shapes in the fog, and then only the sound of oars."
          ],
          decision: "You trusted Hale with Ada. She went down the river to Gravesend on the morning tide."
        };
        const toPolice = {
          label: "Take her to the police: the constable up on the street seemed honest.",
          id: "police",
          replies: [
            "\"The peelers?\" Her face goes white. Then, slowly: \"...If you say he's straight.\"",
            "You find the constable on his beat. He listens, writes everything down in a careful hand, and walks her to Leman Street himself.",
            "At the corner, Ada looks back at you once. You can't tell whether it's thanks or a question."
          ],
          decision: "You took Ada to the police. The constable seemed honest. You hope he is."
        };
        // Is THE LEGACY's man looking this way as she comes out? (main.ts records the answer in the journal.)
        const sight = places.watcherSight();
        const behindYou: Record<WatcherSight, string[]> = {
          seen: [
            "Over your shoulder, the gentleman in grey has stopped walking. He's looking straight at the barge. At you. At her.",
            "Ada sees him too. \"He's seen me.\" Her voice cracks. \"Oh God, he's seen me.\""
          ],
          back: ["Along the quay, the gentleman in grey has his back to the barges. Ada keeps her eyes on him. \"Quick, then. Talk quiet.\""],
          hale: ["Along the quay, Hale is lighting a pipe from the gentleman's match, standing so the man has his back to the barges. Ada lets out a breath. \"Quick, then. Talk quiet.\""],
          pip: ["From the far end of the quay comes a crash of barrels and a boy yelling blue murder. The gentleman has turned to look. Ada almost laughs. \"Pip. Quick, then.\""]
        };
        return [
          "You lean out over the edge and knock softly on the cabin door. Inside, the stove ticks. Nothing else.",
          "You say it low: \"Nell's keeping your place by the lamp.\"",
          "A bolt slides. The door opens a hand's width, and a girl slips out onto the deck: fifteen, thin, her dark hair hacked short with a knife. She's holding a gutting blade.",
          "\"Nell sent you?\" She looks past you along the quay. \"He's always out there.\"",
          ...behindYou[sight],
          "\"I do cleaning of an evening, for extra. A big house on Commercial Street. There's a room at the top with that mark on the door, the circle and the line. I went in to do the grate, and there they were. Six men at a table. And him, from the quay, at the head of it.\"",
          "\"They had a book open. Names, with dates beside them. Some of the names I knew: girls from the works who went missing. And some of the dates...\" She swallows. \"Some of the dates haven't happened yet.\"",
          "\"One of them looked up and saw me. I ran. I've been running ever since.\"",
          {
            question: "\"I can't stay here. Pip says he's started watching the barges. Where do I go?\"",
            options: haleIsAlly(s) ? [toNell, toHale, toPolice] : [toNell, toPolice]
          }
        ];
      },
      clue: "Ada Finch saw THE LEGACY at a table in a house on Commercial Street, with the gentleman from the quay at its head. Their book held the names of girls who went missing, beside dates that haven't happened yet.",
      done: false
    },
    {
      // THE LEGACY's man. Polite, clean, and he already knows who you are (from Pike, either way).
      id: "watcher",
      speaker: "CUTTER'S WHARF · A GENTLEMAN",
      prompt: "TALK TO THE GENTLEMAN",
      position: places.watcher.position,
      range: 2.0,
      markerHeight: 2.6,
      turnToFace: places.watcher,
      pages: (s) => [
        "A gentleman in a dove-grey coat and grey gloves. Everything about him is clean, which on this quay is the strangest thing of all. He looks about forty. Something in his face seems older.",
        liedToPike(s)
          ? "\"Good evening. The reporter from The Star, I believe? Mr. Pike was most amused.\""
          : "\"Good evening. You're new to Whitechapel, I think. Mr. Pike speaks very well of you. An honest man is such a rare thing.\"",
        "\"I'm looking for my niece. Fifteen, dark hair, a little wild. She's run away, and her family are sick with worry. If you see her, you'll tell me, won't you?\"",
        "He takes off a glove to shake your hand. On his finger is a heavy signet ring, and on the ring a circle crossed by a small line.",
        "\"We'll speak again, I'm sure.\""
      ],
      clue: "A gentleman on the quay is looking for his \"niece\". He already knows who you are, and his signet ring bears the mark of THE LEGACY.",
      repeatPages: (s) => afterAda("watcher", s) ?? ["\"Still no sign of her? A pity. I'm a patient man.\""],
      done: false
    },
    {
      // After Ada: the Mary Ellen's cabin, empty now. If the watcher saw her come out, someone has been here since.
      id: "mary-ellen-empty",
      speaker: "THE MARY ELLEN · THE CABIN",
      prompt: "LOOK INTO THE CABIN",
      position: places.adaKnock,
      range: 1.6,
      markerHeight: 1.6,
      available: (s) => s.has("ada"),
      pages: (s) => s.choice("seen") === "yes"
        ? [
          "The cabin door hangs open. Someone has been here since you left.",
          "The blanket on the bunk has been slashed to ribbons, and the little stove is kicked over, its ashes trodden into the boards.",
          "Whoever it was, they were looking for something. Or making sure she knew they'd been."
        ]
        : [
          "The cabin door stands open. Inside: a cold stove, a folded blanket, the heel of a loaf.",
          "Whoever comes looking for Ada here will find nothing but that."
        ],
      repeatPages: (s) => s.choice("seen") === "yes"
        ? ["The slashed blanket. The kicked-over stove. You don't stay long."]
        : ["A cold stove, a folded blanket. Nothing else."],
      done: false
    },
    {
      // After Ada, if you took her to Nell: she stands with Nell at the lamp in the street.
      id: "ada-street",
      speaker: "WHITECHAPEL · ADA FINCH",
      prompt: "TALK TO ADA",
      position: places.adaStreet.position,
      range: 1.8,
      markerHeight: 2.2,
      turnToFace: places.adaStreet,
      available: (s) => s.choice("ada") === "nell",
      pages: (s) => [
        "Ada has a shawl of Nell's round her shoulders and a tray of matches in her hands, like any other match girl.",
        "\"Nell's got me a place at her aunt's. Nobody looks for a match girl among match girls.\"",
        ...(s.choice("seen") === "yes" ? ["She glances down the street towards the river. \"If he saw me... I'll be careful. I'm good at careful.\""] : []),
        "\"Thank you, mister. I won't forget it.\""
      ],
      repeatPages: () => ["\"Matches, mister? ...Only joking.\" She almost smiles."],
      done: false
    },
    {
      id: "waterman",
      speaker: "THE LANTERN & OAR · A YOUNG WATERMAN",
      prompt: "TALK TO THE WATERMAN",
      position: places.waterman.position,
      range: 1.8,
      markerHeight: 2.5,
      turnToFace: places.waterman,
      pages: ["Tide turns at midnight. Till then there's nothing to do but drink and lose at cards."],
      done: false
    }
  ];
}
