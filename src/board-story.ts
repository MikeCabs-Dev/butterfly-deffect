// The story content for the fourth mission, UPSTAIRS (Prototype 1.8). Somebody signed Mr. Kell's jump to Lisbon with
// the Board's own seal. Chapter one: Shaw's briefing, the Board floor above the hall (three Board members, three
// things to find), who you tell, and Venice at carnival, February 1912, where somebody from 2048 is hiding behind
// a mask. Which Board member is behind it stays a secret until the end of the mission.
// All of it is the game's own story, with made-up people, never real history.
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable, StoryView } from "./interactions";
import type { Objective, Progress } from "./story";

export const BOARD_MISSION_TITLE = "UPSTAIRS";
export const UPSTAIRS_ARRIVED = "upstairs-arrived";   // marked the first time you come up in the lift (main.ts)
export const VENICE_ARRIVED = "venice-arrived";       // marked when you first arrive in Venice (main.ts)

const BOARD = ["board-vale", "board-penrose", "board-kade"];
const FINDS = ["seal-log", "deleted-request", "carnival-mask"];
const LOCALS = ["mask-seller", "gondolier", "musician"];
const LOCALS_NEEDED = 2;
const WRONG_MASKS = ["bauta-dancer", "bauta-cafe"];
const count = (ids: string[], has: (id: string) => boolean) => ids.filter(has).length;
const countP = (ids: string[], p: Progress) => ids.filter(id => p.finished.has(id)).length;
export const isBoardFind = (id: string) => FINDS.includes(id);
export const boardFindsCount = (has: (id: string) => boolean) => count(FINDS, has);

export const BOARD_OBJECTIVES: Objective[] = [
  {
    mission: BOARD_MISSION_TITLE,
    text: "Dr. Shaw wants to see you.",
    isComplete: (p) => p.finished.has("upstairs-briefing")
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: "Take the lift up to the Board floor: the steel door at the east end of the hall.",
    isComplete: (p) => p.finished.has(UPSTAIRS_ARRIVED)
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: (p) => `Talk to the three members of the Board: Ms. Vale, Mr. Penrose and Dr. Kade (${countP(BOARD, p)} of 3).`,
    isComplete: (p) => countP(BOARD, p) >= 3
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: (p) => `Look around the Board floor while nobody's watching: the seal's log, the records terminal, the empty office (${countP(FINDS, p)} of 3).`,
    isComplete: (p) => countP(FINDS, p) >= 3
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: "A jump to Venice, booked off the books. Decide who to tell. Stand by the boardroom table.",
    isComplete: (p) => p.finished.has("venice-choice")
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: "Step into the ring. The technician will set it for Venice, February 1912.",
    isComplete: (p) => p.finished.has(VENICE_ARRIVED)
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: (p) => `Somebody from 2048 is here, behind a mask. Ask around the square, quietly (${Math.min(countP(LOCALS, p), LOCALS_NEEDED)} of ${LOCALS_NEEDED}).`,
    isComplete: (p) => countP(LOCALS, p) >= LOCALS_NEEDED || p.finished.has("bauta-bridge")
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: "Three white masks in the square. Find the one from 2048, without being seen looking.",
    isComplete: (p) => p.finished.has("bauta-bridge")
  },
  // ---- (1.9) Chapter two: midnight ----
  {
    mission: BOARD_MISSION_TITLE,
    text: "Midnight. The café is shut: go in by its side door, just to the east of the front, and find the man from the bridge.",
    isComplete: (p) => p.finished.has("tomas")
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: "Find Lucia, the glassmaker's daughter. Tomas says she's waiting by the bridge.",
    isComplete: (p) => p.finished.has("lucia")
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: "Go back to Tomas in the back room, and decide what to do with him.",
    isComplete: (p) => p.finished.has("tomas-choice")
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: "Go home: signal Chronos where you arrived, and report to Dr. Shaw.",
    isComplete: (p) => p.finished.has("midnight-debrief")
  },
  {
    // The end of what's built so far.
    mission: BOARD_MISSION_TITLE,
    text: "Chapter two of UPSTAIRS is over. Read the timeline wall, or go back to Venice.",
    isComplete: (p) => p.finished.has("midnight-debrief") // (1.10) then chapter three
  },
  // ---- (1.10) Chapter three: the Isola dei Vetri ----
  {
    mission: BOARD_MISSION_TITLE,
    text: "Go back to Venice. The gondolier by the canal knows where the gold mask went.",
    isComplete: (p) => p.finished.has(ISLAND_ARRIVED)
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: "Find the glassmaker, Maestro Orso. He's in the glassworks, by the furnace.",
    isComplete: (p) => p.finished.has("orso")
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: (p) => `Look round the glassworks: the drawing, the silver shell, and what she left on the bench (${countP(ISLAND_FINDS, p)} of 3).`,
    isComplete: (p) => countP(ISLAND_FINDS, p) >= 3
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: "She's come back for the ring. She's at the furnace. Face her.",
    isComplete: (p) => p.finished.has("ring-fate")
  },
  {
    mission: BOARD_MISSION_TITLE,
    text: "Go home: the gondola back to Venice, signal Chronos where you arrived, and report to Dr. Shaw.",
    isComplete: (p) => p.finished.has("vale-debrief")
  },
  {
    // The end of what's built so far.
    mission: BOARD_MISSION_TITLE,
    text: "UPSTAIRS is over. Dr. Kade has sent word from upstairs: she wants to see you.",
    isComplete: (p) => p.finished.has("ripple-summons") // (1.11) then THE SEVENTH RIPPLE
  }
];
// ---- (1.10) Chapter three ----
export const ISLAND_ARRIVED = "island-arrived";
const ISLAND_FINDS = ["island-drawing", "island-shell", "island-mask"];
export const isIslandFind = (id: string) => ISLAND_FINDS.includes(id);
export const islandFindsCount = (has: (id: string) => boolean) => count(ISLAND_FINDS, has);
export const valeOnIsland = (s: StoryView) => count(ISLAND_FINDS, s.has) >= 3 && !s.has("ring-fate");
export const valeInOffice = (s: StoryView) => !s.has("ring-fate") || s.choice("ring-fate") === "kade";
// The end of the fourth mission: what became of the small ring.
export const BOARD_MISSION_END = "board-mission-end";
export const BOARD_MISSION_END_TITLE = "MISSION COMPLETE";
export const boardMissionComplete = (has: (id: string) => boolean) => has("ring-fate");
export function boardMissionEndText(s: StoryView): string {
  const end = ({
    furnace: "You dropped the small ring into Maestro Orso's furnace, and it burned blue for an hour. There is nothing left to prove what Ms. Vale did, and nothing left for anyone to use. She went back to 2048 without it.",
    shaw: "You took the small ring home to Dr. Shaw, wrapped in Orso's leather apron. Chronos has proof now, and a second ring, and a Board with an empty chair.",
    kade: "You gave the small ring to Dr. Kade. Her seven ripples have an answer, and research has a ring nobody else can see. Ms. Vale still signs every jump, and now she knows that you know."
  } as Record<string, string>)[s.choice("ring-fate") ?? ""] ?? "";
  return "Ms. Vale signed Kell's jump, sent Tomas as a decoy, and built a ring of her own from what Chronos learned of Clara's, so the Board could never be told no again. " + end;
}
export function boardMissionDecisions(s: StoryView): string[] {
  return [...boardChapterTwoDecisions(s), ({
    furnace: "You destroyed Ms. Vale's ring in the furnace.",
    shaw: "You brought Ms. Vale's ring home to Dr. Shaw.",
    kade: "You gave Ms. Vale's ring to Dr. Kade."
  } as Record<string, string>)[s.choice("ring-fate") ?? ""] ?? ""].filter(Boolean);
}
// (1.9) After you've found him at the bridge, it's midnight in Venice.
export const veniceNight = (s: StoryView) => s.has("bauta-bridge");
export const tomasInBackRoom = (s: StoryView) => !s.has("tomas-choice");
export const luciaAtBridge = (s: StoryView) => veniceNight(s) && !s.has("lucia");
// The end of chapter two: what you did with Tomas.
export const BOARD_CHAPTER_TWO_END = "board-chapter-2-end";
export const BOARD_CHAPTER_TWO_END_TITLE = "END OF CHAPTER TWO";
export const boardChapterTwoComplete = (has: (id: string) => boolean) => has("tomas-choice");
export function boardChapterTwoEndText(s: StoryView): string {
  const end = ({
    home: "Tomas Rye is coming home with you, to tell Shaw everything he knows. It isn't much, but it's sworn, and it's his. By morning, somebody upstairs will know he didn't come back alone.",
    inside: "Tomas Rye goes home alone, as if nothing happened, to report an empty errand and keep his eyes open upstairs. You have a friend on the Board floor now. You hope.",
    follow: "You let Tomas go, wherever he likes. You have the gondola Lucia saw, and the lagoon, and the gold mask somewhere out on it. You have no witness at all."
  } as Record<string, string>)[s.choice("tomas-choice") ?? ""] ?? "";
  return "The case was never Tomas's to collect. A woman in a gold mask got there first, paid in coins from 1913, and went off across the lagoon with something that hums when you hold it. Lucia saw her face, and the little gold seal on her thumb ring. " + end;
}
export function boardChapterTwoDecisions(s: StoryView): string[] {
  return [...boardDecisions(s), ({
    home: "You brought Tomas Rye home to Dr. Shaw.",
    inside: "You sent Tomas Rye back upstairs, as your friend on the inside.",
    follow: "You let Tomas Rye go, and followed the gold mask."
  } as Record<string, string>)[s.choice("tomas-choice") ?? ""] ?? ""].filter(Boolean);
}

// The end of chapter one: you found him.
export const BOARD_CHAPTER_END = "board-chapter-1-end";
export const BOARD_CHAPTER_END_TITLE = "END OF CHAPTER ONE";
export const boardChapterComplete = (has: (id: string) => boolean) => has("bauta-bridge");
export function boardChapterEndText(s: StoryView): string {
  const told = ({
    shaw: "Shaw knows where you are, and so, by now, may somebody upstairs: she's had them watched since morning, and people who are watched notice.",
    hayes: "Hayes knows where you are, and nobody else. He's searching the archive for anyone who has ever been to Venice in 1912. It will take him weeks.",
    nobody: "Nobody at Chronos knows where you are. The technician thinks you're on a training jump. If anything happens to you here, nobody is coming."
  } as Record<string, string>)[s.choice("venice-choice") ?? ""] ?? "";
  const seen = count(WRONG_MASKS, s.has) > 0
    ? " You looked under the wrong mask first, and he saw you do it."
    : " You went straight to him. He didn't see you coming, and he didn't like that.";
  return "The seal was used at night, for a jump nobody logged, to Venice in carnival. The man in the white mask at the foot of the bridge is from 2048: he has a Chronos stud on his cuff, and he's waiting for someone." +
    seen + " " + told + " Midnight, he said. The back room of the café.";
}
export function boardDecisions(s: StoryView): string[] {
  return [({
    shaw: "You told Dr. Shaw about the Venice jump.",
    hayes: "You told Professor Hayes about the Venice jump, and nobody else.",
    nobody: "You told nobody about the Venice jump."
  } as Record<string, string>)[s.choice("venice-choice") ?? ""] ?? "",
  count(WRONG_MASKS, s.has) > 0 ? "In Venice you looked under the wrong mask first." : ""].filter(Boolean);
}

// What the story needs from the world (filled in by main.ts).
export type BoardPlaces = {
  shaw: TransformNode;
  liftUp: Vector3;            // the steel door in the hall
  goUp: () => void;
  liftDown: Vector3;          // the lift door on the Board floor
  goDown: () => void;
  vale: TransformNode;
  penrose: TransformNode;
  kade: TransformNode;
  sealLog: Vector3;
  records: Vector3;
  maskSpot: Vector3;
  tableSpot: Vector3;
  veniceArrival: Vector3;
  jumpHome: () => void;
  seller: TransformNode;
  gondolier: TransformNode;
  musician: TransformNode;
  bautaDancer: TransformNode;
  bautaCafe: TransformNode;
  bautaBridge: TransformNode;
  // (1.9) Chapter two: the side door, the back room, Tomas and Lucia.
  sideDoor: Vector3;
  enterBackRoom: () => void;
  backRoomExit: Vector3;
  leaveBackRoom: () => void;
  tomas: TransformNode;
  lucia: TransformNode;
  backTable: Vector3;
  // (1.10) Chapter three: the crossing, the island, and Vale's empty office.
  crossToIsland: () => void;
  boatSpot: Vector3;
  crossBack: () => void;
  orso: TransformNode;
  drawing: Vector3;
  shell: Vector3;
  goldMask: Vector3;
  vale1912: TransformNode;
  valeOffice: Vector3;
};

export function createBoardInteractables(places: BoardPlaces): Interactable[] {
  const suspectsReady = (s: StoryView) => count(LOCALS, s.has) >= LOCALS_NEEDED;
  const items: Interactable[] = [
    // ---- Chronos HQ, 2048: the fourth briefing ----
    {
      id: "upstairs-briefing",
      speaker: "CHRONOS · DR. SHAW, DIRECTOR",
      prompt: "REPORT TO DR. SHAW",
      position: places.shaw.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.shaw,
      available: (s) => s.has("hayes-confession") && !s.has("tomas-choice"), // (1.9) then her midnight debrief
      pages: [
        "Shaw has a single sheet of paper on her desk, face down. She turns it over: a jump record, Kell's, to Lisbon, 1908. At the bottom, where her signature should be, there's a small gold circle.",
        "\"The Board's seal. Three people in this building can use it, and all three of them work upstairs.\" She taps the gold circle. \"Ms. Vale, Operations. Mr. Penrose, Finance. Dr. Kade, Research.\"",
        "\"If I go up there, they'll know why before the lift doors open. But you've just come back from Lisbon, and the Board always wants to meet the agent. Go up. Be polite. Be bored. Look at everything.\"",
        "\"The lift is the steel door at the east end of the hall. It knows you now.\" She turns the paper face down again. \"And whatever you find, think hard about who you tell.\""
      ],
      repeatPages: (s) => [({
        shaw: "\"Venice.\" Shaw hasn't stopped looking at the lift door. \"Be careful. Upstairs knows I'm watching now.\"",
        hayes: "\"Anything?\" You tell her you're still looking. Shaw nods, and doesn't believe you, and lets it go.",
        nobody: "\"Anything?\" You tell her you're still looking. Shaw nods, and doesn't believe you, and lets it go."
      } as Record<string, string>)[s.choice("venice-choice") ?? ""] ?? "\"Upstairs,\" Shaw says. \"The steel door. Be bored.\""],
      clue: "Kell's jump to Lisbon was signed with the Board's own seal. Only the three Board members can use it: Ms. Vale (Operations), Mr. Penrose (Finance) and Dr. Kade (Research).",
      done: false
    },
    {
      id: "lift-up",
      speaker: "CHRONOS · THE LIFT",
      prompt: "TAKE THE LIFT UPSTAIRS",
      position: places.liftUp,
      range: 1.3,
      markerHeight: 2.4,
      available: (s) => s.has("upstairs-briefing"),
      pages: ["The steel door slides open for you. The lift doesn't have buttons: it simply knows where you're allowed to go, and goes up."],
      repeatPages: () => ["The lift goes up without a sound."],
      action: places.goUp,
      done: false
    },
    {
      id: "lift-down",
      speaker: "CHRONOS · THE LIFT",
      prompt: "TAKE THE LIFT DOWN",
      position: places.liftDown,
      range: 1.3,
      markerHeight: 2.4,
      pages: ["The lift takes you down to the hall."],
      repeatPages: () => ["Down to the hall."],
      action: places.goDown,
      done: false
    },

    // ---- The Board floor ----
    {
      id: "board-vale",
      speaker: "CHRONOS · MS. VALE, OPERATIONS",
      prompt: "TALK TO MS. VALE",
      position: places.vale.position,
      range: 2.4,
      markerHeight: 2.6,
      turnToFace: places.vale,
      available: valeInOffice,
      pages: [
        "Ms. Vale's office has nothing in it but a desk, a chair and her. She doesn't get up. \"The agent from Lisbon. Sit, if you like. Nobody ever does.\"",
        "\"I sign every jump this building makes. Four thousand, one hundred and six of them. I've read every one, and I remember every one.\" She looks at you without blinking. \"I don't remember signing Mr. Kell's.\"",
        "\"Which means either I've started forgetting things,\" she says, \"or somebody has started borrowing them. I'd be grateful to know which, before the Board meets on Friday.\""
      ],
      repeatPages: () => ["\"Four thousand, one hundred and six,\" says Ms. Vale, and goes back to her reading."],
      clue: "Ms. Vale (Operations) signs every jump and remembers them all. She says she never signed Kell's.",
      done: false
    },
    {
      id: "board-penrose",
      speaker: "CHRONOS · MR. PENROSE, FINANCE",
      prompt: "TALK TO MR. PENROSE",
      position: places.penrose.position,
      range: 2.4,
      markerHeight: 2.6,
      turnToFace: places.penrose,
      pages: [
        "Mr. Penrose is standing at the window with his hands behind his back, looking down at London as if he's adding it up. \"Lisbon,\" he says. \"And a lady from 2071. Fascinating.\"",
        "\"Do you know what a working ring from 2071 would be worth? I do. I've done the sums.\" He smiles, very kindly. \"It's my job to do the sums. Somebody has to keep the lights on in this building.\"",
        "\"Of course, nobody brought one back.\" He turns from the window. \"Did they?\""
      ],
      repeatPages: () => ["\"Nobody brought one back,\" Mr. Penrose says to the window. \"Pity.\""],
      clue: "Mr. Penrose (Finance) has worked out what a ring from 2071 would be worth, and asked whether anyone brought one back.",
      done: false
    },
    {
      id: "board-kade",
      speaker: "CHRONOS · DR. KADE, RESEARCH",
      prompt: "TALK TO DR. KADE",
      position: places.kade.position,
      range: 2.4,
      markerHeight: 2.6,
      turnToFace: places.kade,
      available: (s) => !s.has("vale-debrief"), // (1.11) then her summons
      pages: [
        "Dr. Kade is at the head of the long table, three screens open in front of her, none of them about you. \"Lisbon. Yes. I read your report. Then I read Hayes's archive, all of it, which nobody else up here has bothered to do.\"",
        "\"Hayes has been chasing one woman for eleven years. I've been chasing something else: every jump our ring has ever made leaves a little noise in the records, a ripple. Some ripples have no jump attached to them.\"",
        "\"Seven of them, so far. Somebody is using a ring I can't see.\" She closes one screen. \"Now go away. You're making me think out loud.\""
      ],
      repeatPages: () => ["\"Seven ripples,\" Dr. Kade says, without looking up. \"Go away.\""],
      clue: "Dr. Kade (Research) has found seven ripples in the records with no jump attached: somebody is using a ring she can't see.",
      done: false
    },
    {
      id: "seal-log",
      speaker: "CHRONOS · THE BOARD'S SEAL",
      prompt: "READ THE SEAL'S LOG",
      position: places.sealLog,
      range: 1.3,
      markerHeight: 2.0,
      pages: (s) => [
        "The seal sits in its glass case, gold, with a thin ring of light around it. Beside it a screen keeps its log: every time it's used, and by whose hand.",
        "Most of the lines are dull. Two are not. Kell's jump, to Lisbon: the seal was used at 03:12 in the morning, and the hand is blank, as if nobody touched it at all.",
        ...(s.choice("heart-fate") === "take" ? ["03:12. The same minute, the night the archive drawer with Céleste's crystal was found open."] : []),
        "And three nights ago, at 03:12 again, the seal was used once more, for a jump that isn't anywhere in the jump log."
      ],
      repeatPages: () => ["03:12, twice. The hand left blank."],
      clue: "The seal's log: used at 03:12 for Kell's jump, and again at 03:12 three nights ago, for a jump that isn't in the jump log. Both times the hand is left blank.",
      done: false
    },
    {
      id: "deleted-request",
      speaker: "CHRONOS · THE RECORDS TERMINAL",
      prompt: "SEARCH THE RECORDS",
      position: places.records,
      range: 1.3,
      markerHeight: 2.0,
      pages: [
        "The records terminal lets you see whatever you're cleared for, which isn't much. But it also keeps what's been deleted, for thirty days, in a folder nobody ever opens.",
        "One deleted jump request, three days old. Destination: Venice, the 12th of February 1912. Carnival. Purpose: retrieval. Signed: the Board's seal.",
        "The traveller's name has been left empty. Somebody didn't want to be written down, even in a deleted file."
      ],
      repeatPages: () => ["Venice, the 12th of February 1912. Purpose: retrieval. No name."],
      clue: "A deleted jump request, three days old: Venice, 12 February 1912, during the carnival. Purpose: retrieval. Sealed by the Board, with no traveller's name.",
      done: false
    },
    {
      id: "carnival-mask",
      speaker: "CHRONOS · THE EMPTY OFFICE",
      prompt: "LOOK AT THE MASK",
      position: places.maskSpot,
      range: 1.3,
      markerHeight: 1.6,
      pages: [
        "The fourth office has no nameplate, just two screw holes. The desk is bare except for one thing: a carnival half-mask, red and gold, with a ribbon.",
        "It isn't a copy. The paper inside is old, and the gold leaf is real, and it smells faintly of canal water and candle smoke.",
        "Tucked inside it, a little printed receipt: Ca' dei Visi, mask makers, Venice. The 11th of February, 1912. Somebody has been to Venice already, and come back, and left this here for somebody else to find."
      ],
      repeatPages: () => ["The red and gold mask, and the receipt from Venice: the 11th of February, 1912."],
      clue: "In the empty fourth office: a real carnival mask from Venice, with a receipt dated 11 February 1912. Someone has already been there, and come back.",
      done: false
    },
    {
      id: "venice-choice",
      speaker: "CHRONOS · THE BOARD FLOOR",
      prompt: "DECIDE WHO TO TELL",
      position: places.tableSpot,
      range: 1.8,
      markerHeight: 1.8,
      available: (s) => count(FINDS, s.has) >= 3,
      pages: [
        "You stand by the long table and put it together. The seal, used twice at 03:12 by nobody's hand. A jump to Venice in carnival, for a retrieval. A mask from Venice, left on an empty desk like an invitation.",
        {
          question: "Somebody on this floor is using the seal. Who do you tell about Venice?",
          options: [
            {
              label: "Tell Dr. Shaw.",
              id: "shaw",
              replies: ["You go down and tell Shaw everything. She listens, and then picks up her phone. \"I'll have them watched. All three.\" She puts it down. \"Which means, by tonight, they'll know they're being watched. Go quickly.\""],
              decision: "You told Dr. Shaw about the Venice jump."
            },
            {
              label: "Tell Professor Hayes.",
              id: "hayes",
              replies: ["You find Hayes in the archive and tell him, quietly. He writes nothing down. \"Venice, 1912. I'll look for anyone who was ever there. It'll take weeks.\" He looks at you over his glasses. \"Don't tell Shaw yet. Not because I don't trust her. Because they're watching her.\""],
              decision: "You told Professor Hayes about the Venice jump, and nobody else."
            },
            {
              label: "Tell nobody.",
              id: "nobody",
              replies: ["You tell nobody. On the way down in the lift you write the coordinates on the inside of your wrist, small, and roll your sleeve down over them. If you're going, you're going alone."],
              decision: "You told nobody about the Venice jump."
            }
          ]
        }
      ],
      repeatPages: () => ["The long table, and the empty chairs. Venice, then."],
      done: false
    },

    // ---- Venice, carnival, February 1912 ----
    {
      id: "venice-home",
      speaker: "VENICE · WHERE YOU ARRIVED",
      prompt: "SIGNAL CHRONOS",
      position: places.veniceArrival,
      range: 1.4,
      markerHeight: 1.6,
      pages: ["You stand where you arrived and press the stud inside your cuff. The lanterns and the music fade into cold, and then bright light."],
      repeatPages: () => ["You press the stud inside your cuff. The square fades, cold, then bright."],
      action: places.jumpHome,
      done: false
    },
    {
      id: "mask-seller",
      speaker: "VENICE · THE MASK SELLER",
      prompt: "TALK TO THE MASK SELLER",
      position: places.seller.position,
      range: 2.2,
      markerHeight: 2.4,
      turnToFace: places.seller,
      pages: [
        "\"Masks, signore! You have one already, I see. Gold. Not one of mine.\" The old woman sniffs. \"Mine are better.\"",
        "\"A foreigner bought a bauta from me yesterday, the plain white one, with the black hat and cloak. He didn't haggle. Nobody doesn't haggle.\" She holds up a coin. \"And he paid me with this.\"",
        "It's a silver lira, quite new. The date on it is 1913. Next year."
      ],
      repeatPages: () => ["\"A coin from next year,\" she says, and laughs, and bites it again."],
      clue: "The mask seller: a foreigner bought a plain white bauta yesterday, didn't haggle, and paid with a coin dated 1913.",
      done: false
    },
    {
      id: "gondolier",
      speaker: "VENICE · THE GONDOLIER",
      prompt: "TALK TO THE GONDOLIER",
      position: places.gondolier.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.gondolier,
      available: (s) => !s.has("midnight-debrief"), // (1.10) then he takes you across the lagoon
      pages: [
        "The gondolier is leaning on his pole, watching the bridge. \"Too many masks tonight. Half of Venice is somebody else.\"",
        "\"That one, at the foot of the bridge, in the white bauta. He's asked me twice which way the tide runs. Twice! Like he's waiting for something to come up the canal.\"",
        "\"And he keeps touching his left cuff, like this.\" He pinches his own wrist. \"As if there's something there he's afraid of losing.\""
      ],
      repeatPages: () => ["\"Twice, he asked,\" says the gondolier. \"Which way the tide runs.\""],
      clue: "The gondolier: the white bauta at the foot of the bridge asked twice which way the tide runs, and keeps touching his left cuff.",
      done: false
    },
    {
      id: "musician",
      speaker: "VENICE · THE FIDDLER",
      prompt: "TALK TO THE FIDDLER",
      position: places.musician.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.musician,
      pages: [
        "The fiddler finishes his tune with a flourish and lifts his blue half-mask. \"You're looking at the white masks. Everybody looks at the white masks.\"",
        "\"The one dancing by the well is my cousin Nina, who says she isn't. The one at the café is Count Bragadin, who comes every year and sits at the same table and complains about the coffee.\"",
        "\"The third one I don't know.\" He tucks his fiddle under his chin again. \"He doesn't tap his feet. Everyone taps their feet when I play.\""
      ],
      repeatPages: () => ["\"Nina, the Count, and one I don't know,\" says the fiddler, and plays on."],
      clue: "The fiddler: the white mask dancing by the well is his cousin Nina; the one at the café is old Count Bragadin. The third, he doesn't know.",
      done: false
    },
    {
      id: "bauta-dancer",
      speaker: "VENICE · A WHITE MASK, DANCING",
      prompt: "LOOK UNDER THE MASK",
      position: places.bautaDancer.position,
      range: 1.8,
      markerHeight: 2.5,
      turnToFace: places.bautaDancer,
      available: suspectsReady,
      pages: [
        "You step close and lift the edge of the white mask, very politely. Underneath is a girl of seventeen with her hair coming down, who shrieks with laughter and slaps your hand.",
        "\"Signore! Not until midnight!\" She spins off round the well. Across the square, someone in a white mask has turned to watch you."
      ],
      repeatPages: () => ["\"Not until midnight!\" Nina laughs, and spins away."],
      done: false
    },
    {
      id: "bauta-cafe",
      speaker: "VENICE · A WHITE MASK AT THE CAFÉ",
      prompt: "LOOK UNDER THE MASK",
      position: places.bautaCafe.position,
      range: 1.8,
      markerHeight: 2.5,
      turnToFace: places.bautaCafe,
      available: suspectsReady,
      pages: [
        "You lean over the café table. The white mask lifts an inch by itself, and an old Venetian face looks out at you from under it, very offended.",
        "\"Young man. I have sat at this table every carnival for fifty-one years, and nobody has ever done that.\" He lowers the mask. Across the square, someone in a white mask has turned to watch you."
      ],
      repeatPages: () => ["The Count does not look at you. Pointedly."],
      done: false
    },
    {
      id: "bauta-bridge",
      speaker: "VENICE · A WHITE MASK AT THE BRIDGE",
      prompt: "STAND BESIDE HIM",
      position: places.bautaBridge.position,
      range: 1.8,
      markerHeight: 2.5,
      turnToFace: places.bautaBridge,
      available: suspectsReady,
      pages: (s) => [
        "You don't lift his mask. You stand beside him at the foot of the bridge, and look at the water, the way he's looking at it, and wait.",
        "After a while he touches his left cuff. You see it then, under the black lace: a small bright stud. The same as yours.",
        count(WRONG_MASKS, s.has) > 0
          ? "\"You looked under the others first,\" he says, quietly, in an accent from 2048. \"Everybody saw you. Including the people I'm here to meet.\""
          : "\"Nobody saw you coming,\" he says, quietly, in an accent from 2048. \"Good. I didn't either. That's not a compliment.\"",
        ({
          shaw: "\"Shaw sent you. No, don't answer. Upstairs knows she's watching. Which means they know I'm here.\"",
          hayes: "\"Somebody sent you who doesn't trust Shaw. Interesting. So you know what the seal is for.\"",
          nobody: "\"Nobody sent you. You just came.\" Behind the white mask, something like a laugh. \"Then nobody will miss you either. Be careful.\""
        } as Record<string, string>)[s.choice("venice-choice") ?? ""] ?? "",
        "\"Not here. Midnight, the back room of the café. Come alone.\" He turns, and goes up over the bridge, and the crowd closes behind him."
      ].filter(Boolean),
      repeatPages: () => ["The foot of the bridge is empty now. Midnight, he said. The back room of the café."],
      clue: "The white mask at the foot of the bridge is from 2048: a Chronos stud on his cuff. He'll meet you at midnight in the back room of the café.",
      done: false
    },

    // ---- (1.9) Midnight: the back room, Tomas, Lucia ----
    {
      id: "cafe-side-door",
      speaker: "VENICE · THE CAFÉ'S SIDE DOOR",
      prompt: "GO IN BY THE SIDE DOOR",
      position: places.sideDoor,
      range: 1.3,
      markerHeight: 2.4,
      available: veniceNight,
      pages: ["The side door isn't locked. Inside, a short passage smelling of coffee and wine, and a line of candlelight under a door at the end."],
      repeatPages: () => ["The side door, and the candlelight at the end of the passage."],
      action: places.enterBackRoom,
      done: false
    },
    {
      id: "backroom-exit",
      speaker: "VENICE · THE BACK ROOM",
      prompt: "GO OUT TO THE SQUARE",
      position: places.backRoomExit,
      range: 1.2,
      markerHeight: 2.3,
      pages: ["Back along the passage, and out into the cold."],
      repeatPages: () => ["Out into the square."],
      action: places.leaveBackRoom,
      done: false
    },
    {
      id: "tomas",
      speaker: "VENICE · TOMAS RYE",
      prompt: "TALK TO THE MAN FROM THE BRIDGE",
      position: places.tomas.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.tomas,
      available: (s) => veniceNight(s) && !s.has("lucia"),
      pages: [
        "He's at the table with the white mask beside the candle, and without it he's just a tired man of thirty with ink on his fingers. \"Tomas Rye. Field operations, third floor. We've passed each other in the canteen.\"",
        "\"I was told it was a Board errand. Quiet, important, very well paid. Come to Venice, wear the mask, and at midnight a glassmaker called Bastian brings me a sealed case. Bring it home. Don't open it.\"",
        "\"Bastian didn't come. I've waited two nights.\" He turns the mask over. \"And somewhere in the second night I started wondering why the Board needs a man in a mask to collect a box from 1912.\"",
        "\"Bastian has a daughter, Lucia. She's been watching me from the bridge since dusk, as if she knows something. She won't talk to me: I'm the man in the mask. She might talk to you.\""
      ],
      repeatPages: () => ["\"Lucia,\" Tomas says. \"By the bridge. Go on.\""],
      clue: "Tomas Rye, Chronos field operations, was sent on a 'Board errand': collect a sealed case from Bastian the glassmaker at midnight. Bastian never came. His daughter Lucia waits by the bridge.",
      done: false
    },
    {
      id: "lucia",
      speaker: "VENICE · LUCIA, THE GLASSMAKER'S DAUGHTER",
      prompt: "TALK TO THE GIRL BY THE BRIDGE",
      position: places.lucia.position,
      range: 2.2,
      markerHeight: 2.3,
      turnToFace: places.lucia,
      available: (s) => s.has("tomas") && !s.has("lucia"),
      pages: [
        "She's sixteen at the most, with a grey shawl over her hair against the mist. She looks at your gold mask, and then at your face, and decides something. \"You're not with the white one.\"",
        "\"My father made the case. Glass inside, silver outside, very heavy, and cold. It hums when you hold it, like a bee in a jar. He was frightened of it. He said a lady had ordered it from a drawing nobody could understand.\"",
        "\"Last night the lady came herself, before midnight, in a gold mask. She paid in silver, new coins, the wrong year. My father gave her the case, and she went off in a gondola, out towards the lagoon.\"",
        "\"When she paid, she took her glove off. She wore a ring on her thumb with a little gold circle on it.\" Lucia makes a circle with her finger. \"And she had grey eyes. Not young, not old. She looked at me as if she was counting me.\""
      ],
      repeatPages: () => ["\"Grey eyes,\" Lucia says. \"And the ring with the gold circle.\""],
      clue: "Lucia: a woman in a gold mask collected the humming case herself, paid in coins of the wrong year, and left by gondola for the lagoon. Grey eyes, and a thumb ring with a little gold circle, like the Board's seal.",
      done: false
    },
    {
      id: "tomas-choice",
      speaker: "VENICE · TOMAS RYE",
      prompt: "DECIDE ABOUT TOMAS",
      position: places.tomas.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.tomas,
      available: (s) => s.has("lucia") && !s.has("tomas-choice"),
      pages: [
        "You tell Tomas what Lucia saw. He listens without moving, and when you get to the ring with the gold circle he closes his eyes. \"Then I was the decoy. Somebody wanted a Chronos man in a white mask standing at the bridge, being looked at.\"",
        {
          question: "\"So,\" Tomas says. \"What do you want me to do?\"",
          options: [
            {
              label: "Come home with me. Tell Shaw.",
              id: "home",
              replies: ["\"Shaw.\" He breathes out. \"All right. I'll tell her everything, which won't take long.\" He picks up the white mask, and then puts it down again and leaves it on the table. \"They'll know by morning I didn't come back alone.\""],
              decision: "You brought Tomas Rye home to Dr. Shaw."
            },
            {
              label: "Go home alone. Say it was empty. Watch them.",
              id: "inside",
              replies: ["\"Report an empty errand, smile, and keep my eyes open on the third floor.\" He nods slowly. \"I can do that. I've been doing it for years without meaning to.\" He holds out his hand. \"If you need someone upstairs, I'm in the canteen at eleven.\""],
              decision: "You sent Tomas Rye back upstairs, as your friend on the inside."
            },
            {
              label: "Go wherever you like. I'm following her.",
              id: "follow",
              replies: ["\"The lagoon at night, after a woman with that ring.\" Tomas almost laughs. \"Rather you than me.\" He puts on the white mask again. \"I'll be somewhere nobody's looking. Good luck.\" The water door creaks, and he's gone."],
              decision: "You let Tomas Rye go, and followed the gold mask."
            }
          ]
        }
      ],
      done: false
    },
    {
      id: "midnight-debrief",
      speaker: "CHRONOS · DR. SHAW, DIRECTOR",
      prompt: "REPORT TO DR. SHAW",
      position: places.shaw.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.shaw,
      available: (s) => s.has("tomas-choice") && !s.has("ring-fate"), // (1.10) then the last debrief
      pages: (s) => [
        ({
          shaw: "Shaw is waiting for you, as she said she would be. \"Venice,\" she says. \"Tell me.\"",
          hayes: "Shaw looks up as you come in, and then at Hayes's empty chair, and then back at you. \"Venice,\" she says. \"Hayes told me nothing, very loudly. Tell me.\"",
          nobody: "Shaw looks up as you come in. \"A training jump,\" she says. \"To Venice. In carnival.\" She puts her pen down. \"Tell me.\""
        } as Record<string, string>)[s.choice("venice-choice") ?? ""] ?? "\"Venice,\" Shaw says. \"Tell me.\"",
        "You tell her: the seal, the white mask, Tomas, the case that hums, and Lucia, and the gold ring on a woman's thumb.",
        ({
          home: "\"Rye is downstairs with a cup of tea and two of my people. He's told them everything three times.\" Shaw rubs her eyes. \"A decoy. Somebody upstairs has a sense of humour.\"",
          inside: "\"You sent him back up there.\" Shaw is quiet for a moment. \"Good. It's what I'd have done, and I'd have hated it too.\"",
          follow: "\"You let him go.\" Shaw looks at you for a long time. \"Then we'd better find her before she finds him.\""
        } as Record<string, string>)[s.choice("tomas-choice") ?? ""] ?? "",
        "\"Grey eyes, and the seal on a ring.\" Shaw looks at the ceiling, at the floor above it. \"All three of them wear that ring. I've seen them do it.\""
      ].filter(Boolean),
      repeatPages: () => ["\"All three of them wear that ring,\" Shaw says, to the ceiling."],
      clue: "Dr. Shaw: all three Board members wear the ring with the seal.",
      done: false
    }
  ];
  items.push(
    // ---- (1.10) Chapter three: across the lagoon, the Isola dei Vetri ----
    {
      id: "cross-lagoon",
      speaker: "VENICE · THE GONDOLIER",
      prompt: "ASK THE GONDOLIER TO TAKE YOU",
      position: places.gondolier.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.gondolier,
      available: (s) => s.has("midnight-debrief"),
      pages: (s) => [
        ({
          home: "\"Your friend with the white mask told the Signora Shaw everything, and the Signora Shaw sent you back.\" The gondolier grins. \"Everybody in Venice knows everything by now. The lady in gold went to the Isola dei Vetri. The glassworks.\"",
          inside: "A boy runs up with a folded note: Tomas's handwriting, from a hundred and thirty-six years away, left in a mask shop for you. It says: The glass island. Orso's furnace. She melts the case off at dawn. Be careful. T.",
          follow: "\"You're still here.\" The gondolier looks pleased. \"Good. Nobody else came asking. The lady in gold went out to the Isola dei Vetri, to old Orso's glassworks. I watched her go.\""
        } as Record<string, string>)[s.choice("tomas-choice") ?? ""] ?? "\"The lady in gold went to the Isola dei Vetri,\" the gondolier says.",
        "\"I'll take you. Before dawn the lagoon is like milk, and nobody sees anybody.\" He holds out his hand to help you down into the gondola."
      ],
      repeatPages: () => ["\"The glass island? Get in.\""],
      action: places.crossToIsland,
      done: false
    },
    {
      id: "island-boat",
      speaker: "ISOLA DEI VETRI · THE GONDOLA",
      prompt: "TAKE THE GONDOLA BACK",
      position: places.boatSpot,
      range: 1.4,
      markerHeight: 1.6,
      pages: ["The gondolier pushes off, and the island goes grey and small behind you."],
      repeatPages: () => ["Back across the lagoon to the square."],
      action: places.crossBack,
      done: false
    },
    {
      id: "orso",
      speaker: "ISOLA DEI VETRI · MAESTRO ORSO",
      prompt: "TALK TO THE GLASSMAKER",
      position: places.orso.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.orso,
      pages: [
        "The old glassmaker doesn't look round from his furnace. \"Bastian's case. You've come about Bastian's case. Everybody's come about Bastian's case tonight.\"",
        "\"A lady brought it before midnight, in a gold mask. She paid me to melt off the silver, and set what was inside into glass, so it would look like a plate. A green plate. Very ordinary.\" He spits into the fire. \"It isn't ordinary.\"",
        "\"It's a ring, signore. A ring of something that isn't metal, as wide as a dinner plate, and when the silver came off it started to sing.\" He nods at the benches. \"She's gone to fetch her boat. Look, if you like. I'm too old to stop you.\""
      ],
      repeatPages: () => ["\"Look, if you like,\" says Orso, and feeds the fire."],
      clue: "Maestro Orso: the gold mask paid him to melt off the case's silver and hide what was inside in glass. Inside was a ring, as wide as a dinner plate, that sings.",
      done: false
    },
    {
      id: "island-drawing",
      speaker: "ISOLA DEI VETRI · THE DRAWING",
      prompt: "LOOK AT THE DRAWING",
      position: places.drawing,
      range: 1.2,
      markerHeight: 1.6,
      available: (s) => s.has("orso"),
      pages: [
        "A sheet of paper pinned under a stone: the drawing the lady gave Bastian. Circles inside circles, and numbers in a neat small hand.",
        "You know the hand. You've seen it at the bottom of four thousand, one hundred and six jump records. In the corner, very small, the same initials as on the first nameplate upstairs: I. V."
      ],
      repeatPages: () => ["The drawing, and the initials in the corner: I. V."],
      clue: "The drawing for the case is in Ms. Vale's hand, initialled I. V.",
      done: false
    },
    {
      id: "island-shell",
      speaker: "ISOLA DEI VETRI · THE SILVER SHELL",
      prompt: "LOOK AT THE SILVER SHELL",
      position: places.shell,
      range: 1.1,
      markerHeight: 1.6,
      available: (s) => s.has("orso"),
      pages: [
        "The case's silver shell, melted at one edge and opened like a tin. Inside it is lined with something soft and grey, still faintly warm.",
        "Stamped into the lining, upside down, so only someone who opened it would ever see: the Chronos mark. And a line of tiny numbers that looks like a date: 2048, three months ago."
      ],
      repeatPages: () => ["The empty silver shell, stamped with the Chronos mark."],
      clue: "The case's lining carries the Chronos mark and a date three months ago: the ring inside was made at Chronos, in 2048.",
      done: false
    },
    {
      id: "island-mask",
      speaker: "ISOLA DEI VETRI · THE GOLD MASK",
      prompt: "LOOK AT THE GOLD MASK",
      position: places.goldMask,
      range: 1.1,
      markerHeight: 1.6,
      available: (s) => s.has("orso"),
      pages: [
        "The gold mask, put down carelessly on the bench by someone who meant to come back for it. Inside, one silver hair is caught in the ribbon.",
        "And it smells, very faintly, of the Board floor: the clean, cold air of 2048."
      ],
      repeatPages: () => ["The gold mask, and the silver hair in its ribbon."],
      clue: "The gold mask, left on the bench, has a silver hair caught in its ribbon.",
      done: false
    },
    {
      id: "ring-fate",
      speaker: "ISOLA DEI VETRI · MS. VALE",
      prompt: "FACE HER",
      position: places.vale1912.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.vale1912,
      available: (s) => count(ISLAND_FINDS, s.has) >= 3 && !s.has("ring-fate"),
      pages: [
        "She's standing at the furnace's mouth in a long grey coat, her silver hair pinned up, holding a plate of green glass in both hands as if it weighs nothing. It hums. \"The agent from Lisbon,\" says Ms. Vale. \"Of course.\"",
        "\"Four thousand, one hundred and six jumps. Every one of them begged for, argued over, signed by me, and every week the Board told someone no.\" She turns the plate in the firelight. \"Clara's ring showed us it could be done smaller. So I did it smaller. A ring of our own. Nobody to ask.\"",
        "\"Kell was meant to bring back her ring. Tomas was meant to be looked at. You were meant to be busy.\" For the first time she almost smiles. \"I did forget something, after all. I forgot that Hayes always sends someone kind.\"",
        {
          question: "She holds out the small ring, in its green glass. \"Well? You're the one holding the furnace door.\"",
          options: [
            {
              label: "Drop it in the furnace.",
              id: "furnace",
              replies: ["You take it from her and drop it into the fire. The glass cracks, and the ring inside burns blue, a clean hard blue, for a long time. Ms. Vale watches it until it's gone. \"There,\" she says quietly. \"Now nobody can prove a thing.\" She walks down to the landing, and doesn't look back."],
              decision: "You destroyed Ms. Vale's ring in the furnace."
            },
            {
              label: "Take it home to Dr. Shaw.",
              id: "shaw",
              replies: ["You take it from her and wrap it in Orso's leather apron. It's heavier than it looks, and it hums against your ribs. \"Shaw will love that,\" says Ms. Vale. \"A ring of her own. Ask her how long it takes before she stops asking anyone.\" She walks down to the landing, and doesn't look back."],
              decision: "You brought Ms. Vale's ring home to Dr. Shaw."
            },
            {
              label: "Give it to Dr. Kade.",
              id: "kade",
              replies: ["\"Kade.\" Ms. Vale considers that. \"She'll take it to pieces and never put it back together, and she'll never tell a soul, because then she'd have to give it up.\" She puts the green plate into your hands. \"Clever. I'll see you upstairs.\" She walks down to the landing, and doesn't look back."],
              decision: "You gave Ms. Vale's ring to Dr. Kade."
            }
          ]
        }
      ],
      done: false
    },
    {
      id: "vale-debrief",
      speaker: "CHRONOS · DR. SHAW, DIRECTOR",
      prompt: "REPORT TO DR. SHAW",
      position: places.shaw.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.shaw,
      available: (s) => s.has("ring-fate") && !s.has("cellar-fate"), // (1.13) then the fifth mission's debrief
      pages: (s) => [
        "Shaw hears it all without a word: the glass island, the furnace, the drawing in Ms. Vale's hand, and the ring that sings.",
        ({
          furnace: "\"Burned.\" Shaw lets out a long breath. \"Then there's nothing to put in front of the Board, and nothing for anyone to steal. Vale resigned an hour ago. For her health, she says.\" She almost smiles. \"I hope it's a long illness.\"",
          shaw: "Shaw looks at the green plate on her desk for a long time without touching it. \"Proof. And a ring of my own.\" She puts a cloth over it. \"Vale's office is empty. Nobody saw her leave. Ask me in a year whether I've used this.\"",
          kade: "\"Kade.\" Shaw closes her eyes. \"So Research has it, and Vale's still upstairs, signing jumps as if nothing happened. And she knows you know.\" She opens them again. \"You've made yourself a very interesting enemy. Be careful in the lift.\""
        } as Record<string, string>)[s.choice("ring-fate") ?? ""] ?? "",
        "\"Go and see Hayes,\" Shaw says. \"He's been pretending not to wait for you all night.\""
      ].filter(Boolean),
      repeatPages: () => ["\"The Board meets on Friday,\" Shaw says. \"I can hardly wait.\""],
      done: false
    },
    {
      id: "vale-office",
      speaker: "CHRONOS · MS. VALE'S OFFICE",
      prompt: "LOOK INTO VALE'S OFFICE",
      position: places.valeOffice,
      range: 2.2,
      markerHeight: 1.8,
      available: (s) => s.has("ring-fate") && !valeInOffice(s),
      pages: ["Ms. Vale's office is empty. The desk is bare, the chair pushed in. Somebody has already taken her nameplate down, and left two little screw holes."],
      repeatPages: () => ["The empty office, and the two screw holes."],
      done: false
    }
  );
  // (1.9) At midnight the stall, the fiddler, the revellers and the other white masks have gone home.
  const DUSK_ONLY = ["mask-seller", "musician", "bauta-dancer", "bauta-cafe"];
  for (const item of items) if (DUSK_ONLY.includes(item.id)) {
    const before = item.available;
    item.available = (s) => (before ? before(s) : true) && !veniceNight(s);
  }
  return items;
}
// The notice when you jump to Venice.
export function veniceArrivalNote(s: StoryView): string {
  return s.has(VENICE_ARRIVED)
    ? "Venice again: the lanterns, the fiddler, the canal going dark."
    : "Cold air, candle smoke, a fiddle somewhere, and the whole square in masks. Your own is gold. Nobody looks at it twice.";
}
