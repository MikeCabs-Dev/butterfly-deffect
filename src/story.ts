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
  { text: "Look around the newspaper office.", isComplete: (p) => p.finished.has("plaque") || p.finished.has("editor-note") },
  { text: "Find out what the symbol on the plaque means.", isComplete: (p) => p.finished.has("editor-note") },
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
  {
    text: "Find Ada Finch before THE LEGACY does.",
    isComplete: () => false // the next chapter, in a later prototype
  }
];
const isHonest = (p: Progress) => p.choices.get("clerk") === "honest";

// The id that marks the end of this chapter (the closing card has been shown).
export const CHAPTER_END = "chapter-1-end";
export const CHAPTER_END_TITLE = "END OF CHAPTER ONE";
export const CHAPTER_END_TEXT = "Ada Finch saw THE LEGACY at their table, and now she is hiding somewhere in Whitechapel. Find her before they do. The story continues in a later prototype. You can keep exploring.";
// The chapter ends once you know about Ada (from Hale, or from his letter).
export const chapterComplete = (has: (id: string) => boolean) => has("hale") || has("hale-letter");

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
      repeatPages: () => ["Still here? Mind how you go."],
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
      repeatPages: () => ["If you find Ada, tell her Nell's keeping her place by the lamp."],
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
    }
  ];
}
