// The story content for the fifth mission, THE SEVENTH RIPPLE (Prototype 1.11). Dr. Kade found seven ripples in
// the records with no jump attached; Ms. Vale's ring explains six. The seventh is older than her ring, and bigger,
// and it's centred on a New York nightclub, the Golden Hour, in December 1925. Hayes finds a photograph of its opening
// night: in the corner, a man with a tie pin in the shape of THE LEGACY's mark, the circle and the line.
// Chapter one: Kade's summons, Hayes's photograph, the snowy street, three ways into the club, and the man at the
// back booth. All of it is the game's own story, with made-up people, never real history.
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable, StoryView } from "./interactions";
import type { Objective, Progress } from "./story";

export const RIPPLE_MISSION_TITLE = "THE SEVENTH RIPPLE";
export const NEW_YORK_ARRIVED = "new-york-arrived";   // marked when you first arrive in New York (main.ts)

const STREET = ["sal", "doorman"];
const INSIDE = ["singer", "club-barman"];
const countP = (ids: string[], p: Progress) => ids.filter(id => p.finished.has(id)).length;
const count = (ids: string[], has: (id: string) => boolean) => ids.filter(has).length;
const way = (s: StoryView) => s.choice("club-way");
const cameInFront = (s: StoryView) => way(s) === "password" || way(s) === "bluff";
// (1.12) Chapter two: the next night. It's "late" in New York once you've chosen what to bring Mr. Crane.
const ADVICE = ["kade-advice", "hayes-advice"];
export const NEW_YORK_LATE = "new-york-late";       // marked when you first arrive on the next night (main.ts)
export const newYorkLate = (s: { has: (id: string) => boolean }) => s.has("crane-gift") && !s.has("ripple-letter");
const firstNight = (s: StoryView) => !s.has("crane-gift");
const gift = (s: StoryView) => s.choice("crane-gift");
// (1.13) Chapter three: New Year's Eve, once Hayes has given you Miss Hale's letter; the cellar under the stage.
export const NEW_YORK_NEW_YEAR = "new-york-new-year"; // marked when you first arrive on New Year's Eve (main.ts)
export const CELLAR_ARRIVED = "cellar-arrived";       // marked when you first come down the cellar stairs (main.ts)
export const newYorkNewYear = (s: { has: (id: string) => boolean }) => s.has("ripple-letter");
export type NewYorkPhase = "first" | "late" | "newyear";
export const newYorkPhase = (s: { has: (id: string) => boolean }): NewYorkPhase =>
  newYorkNewYear(s) ? "newyear" : newYorkLate(s) ? "late" : "first";
const CELLAR_FINDS = ["cellar-wiring", "cellar-notebook", "cellar-crack"];
const fate = (s: StoryView) => s.choice("crane-fate");
const anchored = (s: StoryView) => gift(s) === "stud" || gift(s) === "coin"; // his ring has something from 2048 to hold
export const craneInCellar = (s: StoryView) => s.choice("cellar-fate") !== "open";
export const haleInCellar = (s: StoryView) => s.choice("cellar-fate") !== "hale";

export const RIPPLE_OBJECTIVES: Objective[] = [
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Ask Professor Hayes about the seventh ripple: New York, December 1925, a club called the Golden Hour.",
    isComplete: (p) => p.finished.has("hayes-photo")
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Step into the ring. The technician will set it for New York, December 1925.",
    isComplete: (p) => p.finished.has(NEW_YORK_ARRIVED)
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: (p) => `The Golden Hour is on this street, under a little green light. Ask around first: the newsboy, the doorman (${countP(STREET, p)} of 2).`,
    isComplete: (p) => countP(STREET, p) >= 2 || p.finished.has("club-way")
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "The doorman wants a word you don't have. Decide how you get in: talk to him again.",
    isComplete: (p) => p.finished.has("club-way")
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: (p) => p.choices.get("club-way") === "back"
      ? "Round the back: the alley just east of the club, and the kitchen door."
      : "In you go: the club's door, down the steps under the green light.",
    isComplete: (p) => p.finished.has("club-inside")
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: (p) => `Inside the Golden Hour. Don't stare at the back booth. Talk to the singer and the barman first (${countP(INSIDE, p)} of 2).`,
    isComplete: (p) => countP(INSIDE, p) >= 2
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "The man with the tie pin is at the back booth. Sit down opposite him.",
    isComplete: (p) => p.finished.has("crane")
  },
  {
    // The end of what's built so far.
    mission: RIPPLE_MISSION_TITLE,
    text: "Chapter one is over. Mr. Crane wants one thing from your time. Go home and ask Dr. Kade and Professor Hayes what to bring him.",
    isComplete: (p) => countP(ADVICE, p) >= 1
  },
  // ---- (1.12) Chapter two: the next night ----
  {
    mission: RIPPLE_MISSION_TITLE,
    text: (p) => `Ask Dr. Kade (upstairs) and Professor Hayes what to bring Mr. Crane (${countP(ADVICE, p)} of 2).`,
    isComplete: (p) => countP(ADVICE, p) >= 2
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Decide what to bring Mr. Crane. Hayes has it all laid out on his desk.",
    isComplete: (p) => p.finished.has("crane-gift")
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Step into the ring: New York, the next night.",
    isComplete: (p) => p.finished.has(NEW_YORK_LATE)
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "The Golden Hour's green light is out. Talk to Otto at the door.",
    isComplete: (p) => p.finished.has("otto-night")
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Up on the roof. Somebody is waiting by the pigeon loft.",
    isComplete: (p) => p.finished.has("miss-hale")
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Mr. Crane is outside his greenhouse. Give him what you brought, and hear him out.",
    isComplete: (p) => p.finished.has("crane-fate")
  },
  // ---- (1.13) Chapter three: New Year's Eve ----
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Go home. Professor Hayes has found something in the archive with your name on it.",
    isComplete: (p) => p.finished.has("ripple-letter")
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Step into the ring: New York, New Year's Eve 1925, twenty minutes to midnight.",
    isComplete: (p) => p.finished.has(NEW_YORK_NEW_YEAR)
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Round the back, as Miss Hale said: the alley east of the club, the kitchen door, and down the cellar stairs.",
    isComplete: (p) => p.finished.has(CELLAR_ARRIVED)
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Miss Hale is at the bottom of the stairs.",
    isComplete: (p) => p.finished.has("cellar-hale")
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: (p) => `Before midnight, look at what he's built: the wiring, his notebook, the crack in the ring (${countP(CELLAR_FINDS, p)} of 3).`,
    isComplete: (p) => countP(CELLAR_FINDS, p) >= 3
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "A minute to midnight. Mr. Crane is at the switch.",
    isComplete: (p) => p.finished.has("cellar-fate")
  },
  {
    mission: RIPPLE_MISSION_TITLE,
    text: "Go home: up the stairs, signal Chronos where you arrived, and report to Dr. Shaw.",
    isComplete: (p) => p.finished.has("crane-debrief")
  },
  {
    // The end of what's built so far.
    mission: RIPPLE_MISSION_TITLE,
    text: "THE SEVENTH RIPPLE is over. Read the timeline wall to see what changed.",
    isComplete: (p) => p.finished.has("crane-debrief") // (1.14) then THE CRYSTAL
  }
];
// (1.13) The end of the fifth mission: what happened at midnight.
export const RIPPLE_MISSION_END = "ripple-mission-end";
export const RIPPLE_MISSION_END_TITLE = "MISSION COMPLETE";
export const rippleMissionComplete = (has: (id: string) => boolean) => has("cellar-fate");
export function rippleMissionEndText(s: StoryView): string {
  const end = ({
    cut: "At a minute to midnight you pulled the cable out of the switchboard. The ring went dark, and the crack ran right round it, and upstairs the band played the old year out without missing a note. Mr. Crane sat down on a barrel and laughed until he cried. The seventh ripple closed like a door.",
    open: "You left the switch alone. At midnight every light in New York dipped, and the ring opened on a white room you know: the pad at Chronos. Mr. Crane straightened his tie and stepped through, and the ring cracked behind him and went dark. He's in 2048 now.",
    hale: "You put the switch in Miss Hale's hand. She opened the ring for one second, threw Mr. Crane's glowing watch through it, back where it came from, and cut the power. Then she picked up his notebook and walked up the stairs, and nobody saw her again."
  } as Record<string, string>)[s.choice("cellar-fate") ?? ""] ?? "";
  return "THE LEGACY built the first ring in a cellar under a New York nightclub in 1925. It opened once, on its opening night, because a ring in the future happened to be open at the same moment. " + end;
}
export function rippleMissionDecisions(s: StoryView): string[] {
  return [...rippleDecisions(s), ...rippleChapterTwoDecisions(s), ({
    cut: "You cut the power to Mr. Crane's ring.",
    open: "You let Mr. Crane's ring open, and he stepped through to 2048.",
    hale: "You gave the switch to Miss Hale."
  } as Record<string, string>)[s.choice("cellar-fate") ?? ""] ?? ""].filter(Boolean);
}
// The end of chapter two: what you told Mr. Crane about his ring.
export const RIPPLE_CHAPTER_TWO_END = "ripple-chapter-2-end";
export const RIPPLE_CHAPTER_TWO_END_TITLE = "END OF CHAPTER TWO";
export const rippleChapterTwoComplete = (has: (id: string) => boolean) => has("crane-fate");
export function rippleChapterTwoEndText(s: StoryView): string {
  const brought = ({
    stud: "You gave Mr. Crane your Chronos stud, and he put it in his pocket next to the watch that doesn't tick. Now THE LEGACY hold the one thing that tells a ring where Chronos is.",
    coin: "You gave Mr. Crane a coin from 2048. He laughed at it, and then he kept it, and then he stopped laughing.",
    fake: "You gave Mr. Crane Hayes's clever fake. He saw through it in a second, and told you half the story anyway."
  } as Record<string, string>)[gift(s) ?? ""] ?? "";
  const told = ({
    help: "You told him the truth: his ring opened once because something on the other side held the door, and it will open again the day it has something from the future to hold on to. He thanked you. He looked at what you'd brought him.",
    lie: "You told him it was the weather, a freak of the storm, and that nothing he builds will ever work twice. He smiled politely. Miss Hale watched your face the whole time.",
    walk: "You didn't tell him anything. You walked back to the fire escape, and he let you go, and the snow came down on his oranges."
  } as Record<string, string>)[s.choice("crane-fate") ?? ""] ?? "";
  return "THE LEGACY switched on a ring of their own on the Golden Hour's opening night, in 1925, in the cellar under the stage, and every light in New York went out. That is the seventh ripple. " +
    brought + " " + told + " And Miss Hale has a message for you: her grandfather's.";
}
export function rippleChapterTwoDecisions(s: StoryView): string[] {
  return [
    ({ stud: "You gave Mr. Crane your Chronos stud.", coin: "You gave Mr. Crane a coin from 2048.", fake: "You gave Mr. Crane a fake from Hayes's drawer." } as Record<string, string>)[gift(s) ?? ""] ?? "",
    ({ help: "You told Mr. Crane why his ring worked once.", lie: "You lied to Mr. Crane about his ring.", walk: "You walked out on Mr. Crane." } as Record<string, string>)[s.choice("crane-fate") ?? ""] ?? ""
  ].filter(Boolean);
}

// The end of chapter one: you sit down opposite Mr. Crane.
export const RIPPLE_CHAPTER_END = "ripple-chapter-1-end";
export const RIPPLE_CHAPTER_END_TITLE = "END OF CHAPTER ONE";
export const rippleChapterComplete = (has: (id: string) => boolean) => has("crane");
export function rippleChapterEndText(s: StoryView): string {
  const how = ({
    password: "You came in by the front door with a word bought for a dollar, the way everybody does.",
    bluff: "You came in by the front door on Mr. Crane's own name, and he knew it before you'd reached the bar.",
    back: "You came in through the kitchen, past Mrs. Dunne and the soup, and nobody at the door ever saw you."
  } as Record<string, string>)[way(s) ?? ""] ?? "";
  return "The seventh ripple is older than Chronos, and it's centred here, on a snowy street in 1925. The man at the back booth wears THE LEGACY's mark on his tie, and he's been waiting for somebody from 2048 for a very long time. " +
    how + " He says he'll tell you everything, tomorrow night, if you bring him one thing from the future first.";
}
export function rippleDecisions(s: StoryView): string[] {
  return [({
    password: "You bought the Golden Hour's password from the newsboy.",
    bluff: "You bluffed your way into the Golden Hour with Mr. Crane's name.",
    back: "You went into the Golden Hour round the back, through the kitchen."
  } as Record<string, string>)[way(s) ?? ""] ?? ""].filter(Boolean);
}
export function newYorkArrivalNote(s: StoryView): string {
  if (newYorkNewYear(s)) return s.has(NEW_YORK_NEW_YEAR) || s.has("cellar-fate")
    ? "New Year's Eve: streamers in the snow, a party behind every window."
    : "New Year's Eve, twenty minutes to midnight. Paper streamers strung across the street, a party behind every window, a gramophone somewhere, and the Golden Hour so full the music is coming up through the pavement.";
  if (newYorkLate(s)) return s.has(NEW_YORK_LATE)
    ? "The next night: harder snow, the green light out." 
    : "The next night, an hour later than before and ten degrees colder. The snow is coming down hard now, the street is empty, and the little green light over the club's door is out.";
  return s.has(NEW_YORK_ARRIVED)
    ? "The snowy street, the steam from the grating, the little green light."
    : "Snow, falling straight down out of an orange sky. A street of brownstones, a car parked under a coat of white, steam rising from a grating, and halfway along, a little green light over a door below the pavement.";
}

// What the story needs from the world (filled in by main.ts).
export type RipplePlaces = {
  kade: TransformNode;
  hayes: TransformNode;
  newYorkArrival: Vector3;
  jumpHome: () => void;
  newsboy: TransformNode;
  doorman: TransformNode;
  cook: TransformNode;
  clubDoor: Vector3;
  kitchenDoor: Vector3;
  enterFront: () => void;
  enterKitchen: () => void;
  frontExit: Vector3;
  kitchenExit: Vector3;
  leaveFront: () => void;
  leaveKitchen: () => void;
  afterClubWay: () => void;
  singer: TransformNode;
  barman: TransformNode;
  crane: TransformNode;
  // (1.12) Chapter two: the rooftop.
  goUpToRoof: () => void;
  roofLadder: Vector3;
  goDownFromRoof: () => void;
  missHale: TransformNode;
  craneRoof: TransformNode;
  greenhouse: Vector3;
  // (1.13) Chapter three: the cellar, and Shaw.
  shaw: TransformNode;
  enterCellar: () => void;
  cellarStairs: Vector3;
  leaveCellar: () => void;
  haleCellar: TransformNode;
  craneCellar: TransformNode;
  wiring: Vector3;
  notebook: Vector3;
  crack: Vector3;
};

export function createRippleInteractables(places: RipplePlaces): Interactable[] {
  return [
    // ---- Chronos, 2048: Kade's summons, and Hayes's photograph ----
    {
      id: "ripple-summons",
      speaker: "CHRONOS · DR. KADE, RESEARCH",
      prompt: "TALK TO DR. KADE",
      position: places.kade.position,
      range: 2.4,
      markerHeight: 2.6,
      turnToFace: places.kade,
      available: (s) => s.has("vale-debrief") && !s.has("crane"), // (1.12) then her advice
      pages: (s) => [
        s.choice("ring-fate") === "kade"
          ? "Kade has the small ring on her desk in three pieces, and doesn't hide it. \"I've had it apart. Six of my seven ripples have its fingerprints all over them. Vale's jumps, the ones nobody signed.\" She closes a screen. \"The seventh doesn't.\""
          : "Kade doesn't look up from her screens. \"Vale's ring. Yes. I read Shaw's report. It explains six of my seven ripples: Vale's jumps, the ones nobody signed.\" Now she looks up. \"It doesn't explain the seventh.\"",
        "\"The seventh is older than Vale's ring. Older than Chronos. December 1925, New York.\" She turns a screen round: a single dark circle, wider than all the others put together. \"And it's the biggest of all. A ripple that size doesn't happen by accident.\"",
        "\"Something happened in a club called the Golden Hour that should never have been possible in 1925. Hayes keeps an archive of everything nobody else wants. Ask him.\" She turns the screen back. \"And don't tell the Board. What's left of it.\""
      ],
      repeatPages: () => ["\"The Golden Hour, New York, 1925,\" says Kade, without looking up. \"Ask Hayes.\""],
      clue: "Dr. Kade: the seventh ripple is older than Vale's ring, and the biggest of all, centred on a New York club called the Golden Hour, December 1925.",
      done: false
    },
    {
      id: "hayes-photo",
      speaker: "CHRONOS · PROFESSOR HAYES",
      prompt: "ASK HAYES ABOUT THE GOLDEN HOUR",
      position: places.hayes.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("ripple-summons") && !s.has("crane"), // (1.12) then his advice
      pages: [
        "\"The Golden Hour.\" Hayes is already up and at a drawer, as if he's been waiting years for somebody to ask. He comes back with a photograph, brown with age: a crowded room, a band, a singer at a microphone, and a banner across the stage, OPENING NIGHT, DECEMBER 1925.",
        "\"Look in the corner.\" A man at a booth at the back, older, grey, smiling at the camera as if he knew it would end up here. On his tie there's a pin: a circle, crossed by a small line.",
        "You know that mark. A brass plaque in Whitechapel, and the room at the top. A man in grey, in Paris. THE LEGACY. Hayes turns the photograph over. On the back, in faded ink: With compliments, E. Crane.",
        "\"I thought we'd seen the last of them,\" Hayes says quietly. \"The technician has New York in the ring now. Go carefully. And wrap up warm.\""
      ],
      repeatPages: () => ["\"E. Crane,\" says Hayes, looking at the photograph again. \"With compliments. I don't like it.\""],
      clue: "Hayes's photograph of the Golden Hour's opening night, December 1925: at the back booth, a man wearing THE LEGACY's mark as a tie pin. On the back: With compliments, E. Crane.",
      done: false
    },

    // ---- New York, December 1925: the street ----
    {
      id: "new-york-home",
      speaker: "NEW YORK · WHERE YOU ARRIVED",
      prompt: "SIGNAL CHRONOS",
      position: places.newYorkArrival,
      range: 1.4,
      markerHeight: 1.6,
      pages: (s) => [s.choice("crane-gift") === "stud" && s.has("crane-fate") // (1.12) no stud: the technician finds you by hand
        ? "You stand where you arrived, with no stud in your cuff, and wait in the snow. It takes the technician eleven minutes to find you by hand. Then the snow stops falling, and everything is bright."
        : "You stand where you arrived and press the stud inside your cuff. The snow stops falling, and then everything is bright."],
      repeatPages: (s) => [s.choice("crane-gift") === "stud" && s.has("crane-fate") ? "You wait in the snow until the technician finds you." : "You press the stud inside your cuff. Snow, cold, then bright light."],
      action: places.jumpHome,
      done: false
    },
    {
      id: "sal",
      speaker: "NEW YORK · THE NEWSBOY",
      prompt: "TALK TO THE NEWSBOY",
      position: places.newsboy.position,
      range: 2.0,
      markerHeight: 2.0,
      turnToFace: places.newsboy,
      pages: [
        "\"Paper, mister? It's all snow and Congress.\" The boy stamps his feet. He can't be more than twelve. \"Name's Sal. You're looking at the Golden Hour. Everybody looks at the Golden Hour.\"",
        "\"You need the word to get in. It changes every night. Otto on the door won't let his own mother in without it.\" He grins. \"I know it. It costs a dollar. Mr. Crane always pays me two, to keep the price up.\"",
        "\"Mr. Crane? Grey hair, nice suit, funny little pin. He's there every night, at the booth at the back, since the place opened. Waiting for somebody, Josie says. Josie sings.\""
      ],
      repeatPages: () => ["\"A dollar for the word, mister,\" says Sal. \"Price of a hot dinner.\""],
      clue: "Sal the newsboy sells the Golden Hour's password for a dollar. Mr. Crane, grey-haired with a funny little pin, is at the back booth every night, waiting for somebody.",
      done: false
    },
    {
      id: "doorman",
      speaker: "NEW YORK · THE DOORMAN",
      prompt: "TALK TO THE DOORMAN",
      position: places.doorman.position,
      range: 2.0,
      markerHeight: 2.7,
      turnToFace: places.doorman,
      available: (s) => !(s.has("sal") && s.has("doorman")) && firstNight(s), // then the choice
      pages: [
        "The doorman is the size of a wardrobe, with a moustache like a broom and snow on his shoulders that he hasn't bothered to brush off. \"Evening.\" He doesn't move. \"Word?\"",
        "You don't have a word. He looks at you for a long, slow moment. \"Then it's a nice night for a walk.\""
      ],
      repeatPages: () => ["\"Word?\" says Otto. He doesn't move."],
      clue: "Otto, the doorman of the Golden Hour, won't let anybody in without the night's password.",
      done: false
    },
    {
      id: "club-way",
      speaker: "NEW YORK · THE DOORMAN",
      prompt: "TRY THE DOOR",
      position: places.doorman.position,
      range: 2.0,
      markerHeight: 2.7,
      turnToFace: places.doorman,
      available: (s) => s.has("sal") && s.has("doorman") && firstNight(s),
      pages: [
        {
          question: "Otto folds his arms. Behind him, through the door, a trumpet and a laugh. \"Word?\"",
          options: [
            {
              label: "Buy the word from Sal, and come back.",
              id: "password",
              replies: ["You walk back across to Sal and give him a dollar. He whispers it: \"Persimmon.\" You come back and say it to Otto, and Otto steps aside as if he's never seen you before in his life."],
              decision: "You bought the Golden Hour's password from the newsboy."
            },
            {
              label: "Bluff: \"Mr. Crane is expecting me.\"",
              id: "bluff",
              replies: ["Otto's eyebrows go up, a long way. He looks at you, at your coat, at your shoes. Then he steps aside. \"Booth at the back,\" he says, and as you go down the steps you hear him whistle, and a boy run off inside ahead of you."],
              decision: "You bluffed your way into the Golden Hour with Mr. Crane's name."
            },
            {
              label: "Walk away, and go round the back.",
              id: "back",
              replies: ["\"Nice night for a walk,\" you agree, and walk away. Just east of the club there's an alley, dark and narrow, and at the end of it, a kitchen door with a light over it."],
              decision: "You went into the Golden Hour round the back, through the kitchen."
            }
          ]
        }
      ],
      repeatPages: (s) => [way(s) === "back" ? "\"Nice night for a walk,\" says Otto." : "Otto nods you towards the steps."],
      action: places.afterClubWay,
      done: false
    },
    {
      id: "club-front",
      speaker: "NEW YORK · THE GOLDEN HOUR",
      prompt: "GO IN",
      position: places.clubDoor,
      range: 1.3,
      markerHeight: 2.3,
      available: (s) => cameInFront(s) && firstNight(s),
      pages: ["Down three steps, through a heavy door, and into warmth and noise and smoke."],
      repeatPages: () => ["Down the steps, and in."],
      action: places.enterFront,
      done: false
    },
    {
      id: "cook",
      speaker: "NEW YORK · THE COOK",
      prompt: "TALK TO THE COOK",
      position: places.cook.position,
      range: 2.0,
      markerHeight: 2.4,
      turnToFace: places.cook,
      available: firstNight, // (1.12) she isn't there the next night; (1.13) other words on New Year's Eve
      pages: (s) => way(s) === "back" ? [
        "A woman in a white apron is smoking by the kitchen door with her eyes shut, as if the snow were the warmest thing she'd felt all night. \"You're not delivering anything,\" she says, without opening them. \"Mrs. Dunne. I cook.\"",
        "\"Otto turned you away. He turns away everybody with nice manners.\" She opens one eye. \"Carry that crate of onions in for me, and nobody will ask you a thing. Mr. Crane always says the kitchen's the only honest door in New York.\""
      ] : [
        "A woman in a white apron is smoking by the kitchen door with her eyes shut. \"Front door's round the front,\" she says, without opening them. \"Mrs. Dunne. I cook. Go and talk to Otto.\""
      ],
      repeatPages: (s) => [way(s) === "back" ? "\"The onions,\" says Mrs. Dunne. \"Go on in.\"" : "\"Front door,\" says Mrs. Dunne. \"Round the front.\""],
      done: false
    },
    {
      id: "club-kitchen",
      speaker: "NEW YORK · THE KITCHEN DOOR",
      prompt: "GO IN BY THE KITCHEN",
      position: places.kitchenDoor,
      range: 1.3,
      markerHeight: 2.3,
      available: (s) => way(s) === "back" && firstNight(s),
      pages: ["You carry the crate of onions in through steam and shouting, put it down by a stove, and walk on through a swing door as if you've worked here for years."],
      repeatPages: () => ["In through the kitchen."],
      action: places.enterKitchen,
      done: false
    },

    // ---- Inside the Golden Hour ----
    {
      id: "club-front-exit",
      speaker: "NEW YORK · THE GOLDEN HOUR",
      prompt: "GO UP TO THE STREET",
      position: places.frontExit,
      range: 1.2,
      markerHeight: 2.3,
      pages: ["Up the steps, into the snow."],
      repeatPages: () => ["Up into the snow."],
      action: places.leaveFront,
      done: false
    },
    {
      id: "club-kitchen-exit",
      speaker: "NEW YORK · THE KITCHEN",
      prompt: "GO OUT THROUGH THE KITCHEN",
      position: places.kitchenExit,
      range: 1.2,
      markerHeight: 2.3,
      pages: ["Through the swing door, the kitchen, and out into the alley."],
      repeatPages: () => ["Out into the alley."],
      action: places.leaveKitchen,
      done: false
    },
    {
      id: "singer",
      speaker: "THE GOLDEN HOUR · JOSIE, WHO SINGS",
      prompt: "TALK TO THE SINGER",
      position: places.singer.position,
      range: 2.4,
      markerHeight: 2.8,
      turnToFace: places.singer,
      pages: [
        "Between songs the singer steps down off the stage for a glass of water, and finds you in her way. \"You're new,\" she says. \"Nobody new comes in here in December. I'm Josie.\"",
        "\"Him at the back? Mr. Crane. He owns a little of everything in this town, and none of it in his own name.\" She drinks. \"Every night since we opened, he sits there and watches the door. He says he's waiting for a friend from out of town.\"",
        "\"Want to know the funny thing? The night we opened, the lights went out for a second, all over the city, and he laughed. Like he'd been told a joke nobody else heard.\""
      ],
      repeatPages: () => ["\"He's still watching the door,\" says Josie. \"Or maybe he's watching you.\""],
      clue: "Josie, the singer: Mr. Crane has sat at the back booth every night since the club opened, watching the door for a friend from out of town. On opening night the lights went out all over the city for a second, and he laughed.",
      done: false
    },
    {
      id: "club-barman",
      speaker: "THE GOLDEN HOUR · FRANKIE, THE BARMAN",
      prompt: "TALK TO THE BARMAN",
      position: places.barman.position,
      range: 2.4,
      markerHeight: 2.6,
      turnToFace: places.barman,
      pages: [
        "\"Coffee,\" says the barman, and puts down a cup of something that isn't. \"Frankie. You're looking at the booth. Everybody does, the first time.\"",
        "\"Mr. Crane drinks nothing, eats nothing, tips like a king. Every night at ten he takes out a watch that doesn't tick and looks at it for a long time.\" Frankie polishes a glass. \"I asked him once what it's for. He said: for when my guest arrives, Frankie. So I'll know it's really them.\""
      ],
      repeatPages: () => ["\"Coffee?\" says Frankie, and winks."],
      clue: "Frankie, the barman: every night at ten Mr. Crane looks at a watch that doesn't tick, to know his guest when they arrive.",
      done: false
    },
    {
      id: "crane",
      speaker: "THE GOLDEN HOUR · MR. CRANE",
      prompt: "SIT DOWN OPPOSITE HIM",
      position: places.crane.position,
      range: 2.3,
      markerHeight: 2.7,
      turnToFace: places.crane,
      available: (s) => count(INSIDE, s.has) >= 2,
      pages: (s) => [
        ({
          password: "You sit down opposite him. He doesn't look surprised. \"Persimmon,\" he says. \"Sal always sells it to the right people. I pay him to.\"",
          bluff: "You sit down opposite him. He's smiling already. \"Expecting you,\" he says. \"Yes. That's quite true. Otto sent a boy to tell me a stranger had used my name, and I've never been so pleased in my life.\"",
          back: "You sit down opposite him, with onion still on your hands. He laughs, quietly. \"The kitchen. Of course. Mrs. Dunne's the only honest door in New York.\""
        } as Record<string, string>)[way(s) ?? ""] ?? "You sit down opposite him.",
        "He takes out a pocket watch and opens it. It doesn't tick. Inside, where the hands should be, there's a little crystal, and it has just begun, very faintly, to glow. \"Two thousand and forty-eight,\" says Mr. Crane. \"I did wonder which year it would be.\"",
        "\"My name is Elias Crane. I've been waiting at this table for a friend from the future since the night the lights went out.\" He touches the pin on his tie: the circle and the line. \"You've met some of us. Whitechapel. Paris. We're not what your Professor Hayes thinks we are.\"",
        "\"Tomorrow night, I'll tell you what happened here, and why your instruments make such a fuss about it.\" He closes the watch. \"But first, bring me one thing from your time. Anything. I need to be sure.\""
      ],
      repeatPages: () => ["\"Tomorrow night,\" says Mr. Crane. \"Bring me something from your time.\""],
      clue: "Mr. Elias Crane of THE LEGACY has waited at the Golden Hour since opening night for somebody from 2048. His watch glows when they're near. He'll explain the seventh ripple tomorrow night, if you bring him something from your time.",
      done: false
    },

    // ---- (1.12) Chapter two: back at Chronos, what to bring him ----
    {
      id: "kade-advice",
      speaker: "CHRONOS · DR. KADE, RESEARCH",
      prompt: "ASK KADE WHAT TO BRING",
      position: places.kade.position,
      range: 2.4,
      markerHeight: 2.6,
      turnToFace: places.kade,
      available: (s) => s.has("crane") && !s.has("crane-debrief"), // (1.14) then the crystal
      pages: [
        "\"Something from our time.\" Kade stops typing. \"He's testing you, and he's testing it. Whatever you take him, he'll hold it up to that watch of his and see what the crystal does.\"",
        "\"Take him something real, or he won't talk. Your stud, if you're brave. It's the realest thing you own.\" She goes back to her screens. \"Of course, it's also how we find you. I'd think about that.\""
      ],
      repeatPages: () => ["\"Something real,\" says Kade, \"or he won't talk.\""],
      clue: "Dr. Kade: take Mr. Crane something real from 2048, or he won't talk. The realest thing you own is your stud, which is also how Chronos finds you.",
      done: false
    },
    {
      id: "hayes-advice",
      speaker: "CHRONOS · PROFESSOR HAYES",
      prompt: "ASK HAYES WHAT TO BRING",
      position: places.hayes.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("crane") && !(s.has("kade-advice") && s.has("hayes-advice")), // then the choice
      pages: [
        "\"Nothing real.\" Hayes doesn't even look up. \"THE LEGACY keep everything. A button, a hair, a ticket. A hundred years later somebody opens a drawer.\" He opens one of his own. \"I should know.\"",
        "He lays three things on his desk: a small gold coin stamped 2048, a little silver box he's been aging with tea and a candle, and, after a long pause, a picture of your own stud. \"Choose when you're ready. I'll be here.\""
      ],
      repeatPages: () => ["\"Nothing real,\" says Hayes. \"They keep everything.\""],
      clue: "Professor Hayes: give THE LEGACY nothing real, because they keep everything. He has made a fake from 2048, just in case.",
      done: false
    },
    {
      id: "crane-gift",
      speaker: "CHRONOS · PROFESSOR HAYES",
      prompt: "CHOOSE WHAT TO BRING",
      position: places.hayes.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("kade-advice") && s.has("hayes-advice") && !s.has("crane-fate"), // (1.13) then the letter
      pages: [
        {
          question: "The three things on Hayes's desk: the coin, the little silver box, and the picture of your stud. Hayes waits.",
          options: [
            {
              label: "My stud. The real thing.",
              id: "stud",
              replies: ["You unclip the stud from inside your cuff. It's warm. Hayes looks at it, and then at you. \"Then the technician will have to watch for you by hand,\" he says quietly. \"Come back by the ring, and don't be late.\""],
              decision: "You gave Mr. Crane your Chronos stud."
            },
            {
              label: "The coin from 2048.",
              id: "coin",
              replies: ["You pocket the little gold coin. \"Small,\" says Hayes. \"Harmless. Probably.\" He doesn't sound sure."],
              decision: "You gave Mr. Crane a coin from 2048."
            },
            {
              label: "Hayes's fake.",
              id: "fake",
              replies: ["Hayes beams, and wraps the silver box in a handkerchief for you. \"Forty years I've wanted to fool one of them,\" he says. \"Bring me back his face.\""],
              decision: "You gave Mr. Crane a fake from Hayes's drawer."
            }
          ]
        }
      ],
      repeatPages: (s) => [({
        stud: "\"No stud,\" says Hayes. \"Come home by the ring.\"",
        coin: "\"The coin,\" says Hayes. \"Probably harmless.\"",
        fake: "\"Bring me back his face,\" says Hayes."
      } as Record<string, string>)[gift(s) ?? ""] ?? "Hayes waits."],
      done: false
    },

    // ---- (1.12) New York, the next night: Otto, the fire escape, the roof ----
    {
      id: "otto-night",
      speaker: "NEW YORK · THE DOORMAN",
      prompt: "TALK TO OTTO",
      position: places.doorman.position,
      range: 2.0,
      markerHeight: 2.7,
      turnToFace: places.doorman,
      available: newYorkLate,
      pages: [
        "Otto has a card on the door behind him: CLOSED, private party. Snow is piling up on his hat, and he still hasn't brushed it off. \"Not tonight.\"",
        "Then he looks at you properly. \"Oh. You.\" He jerks his head at the iron ladder above the club's door. \"Mr. Crane says you're to come up the fire escape. Mind the third rung. It's iced.\""
      ],
      repeatPages: () => ["\"Fire escape,\" says Otto. \"Mind the third rung.\""],
      action: places.goUpToRoof,
      done: false
    },
    {
      id: "roof-ladder",
      speaker: "NEW YORK · THE FIRE ESCAPE",
      prompt: "GO DOWN THE FIRE ESCAPE",
      position: places.roofLadder,
      range: 1.3,
      markerHeight: 2.2,
      pages: ["Down the iron ladder, rung by icy rung, to the street."],
      repeatPages: () => ["Down to the street."],
      action: places.goDownFromRoof,
      done: false
    },
    {
      id: "miss-hale",
      speaker: "THE ROOF · MISS HALE",
      prompt: "TALK TO THE WOMAN BY THE LOFT",
      position: places.missHale.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.missHale,
      pages: [
        "A tall woman in a long worn overcoat is feeding the pigeons through the wire, and she doesn't stop when you come up. \"Miss Hale. I work for Mr. Crane. I keep his books, and his birds.\"",
        "She looks round at last: black hair, a long serious face, and eyes you've seen before, under a gas lamp in Whitechapel in 1888. \"My grandfather spent his whole life looking for THE LEGACY,\" she says. \"I found them. I just walked in and asked for a job.\"",
        "\"Mr. Crane doesn't know whose granddaughter I am.\" She shuts the loft. \"Don't tell him. And whatever he asks you for, think about my grandfather before you give it.\""
      ],
      repeatPages: () => ["\"Think about my grandfather,\" says Miss Hale, \"before you give him anything.\""],
      clue: "Miss Hale, Mr. Crane's assistant, is the granddaughter of Hale, who hunted THE LEGACY in Whitechapel in 1888. Crane doesn't know.",
      done: false
    },
    {
      id: "greenhouse",
      speaker: "THE ROOF · THE GREENHOUSE",
      prompt: "LOOK INTO THE GREENHOUSE",
      position: places.greenhouse,
      range: 1.3,
      markerHeight: 1.8,
      pages: ["Three little orange trees in tubs, in a glass box full of warm light, in the middle of a snowstorm. On the bench inside, half hidden under a cloth, there's a ring of dark metal the size of a dinner plate, cracked right across."],
      repeatPages: () => ["The oranges, and the cracked ring under the cloth."],
      clue: "In Mr. Crane's greenhouse, under a cloth: a cracked ring of dark metal the size of a dinner plate.",
      done: false
    },
    {
      id: "crane-fate",
      speaker: "THE ROOF · MR. CRANE",
      prompt: "GIVE HIM WHAT YOU BROUGHT",
      position: places.craneRoof.position,
      range: 2.3,
      markerHeight: 2.7,
      turnToFace: places.craneRoof,
      available: (s) => s.has("miss-hale"),
      pages: (s) => [
        ({
          stud: "You hold out your stud. Crane takes out his watch and holds the two together, and the crystal inside the watch blazes up so bright that the snow around you turns gold. \"Real,\" he whispers. \"Thank you.\" He puts the stud in his pocket, next to the watch.",
          coin: "You hold out the coin. Crane laughs out loud. \"Money! Of course the future still has money.\" He holds it to his watch, and the crystal glows, steady and warm. He stops laughing, and puts the coin away.",
          fake: "You hold out Hayes's little silver box. Crane holds it to his watch, and the crystal does nothing at all. He smiles. \"Professor Hayes,\" he says. \"Give him my compliments. It's very good.\" He hands it back."
        } as Record<string, string>)[gift(s) ?? ""] ?? "You hold out your hands, empty.",
        "\"Opening night, 1925. Under the stage there's a cellar, and in the cellar there was a ring, ours, the first anyone ever made. We switched it on at the stroke of ten.\" He looks out over the glowing city. \"Every light in New York went out. And for one second the ring opened, and something came through.\"",
        "He opens the watch: the little crystal inside. \"This. Nothing else. And the ring cracked, and it never opened again.\" He looks at you. \"Three weeks I've had that ring in my greenhouse among the oranges. Why did it work once?\"",
        gift(s) === "fake"
          ? "\"You won't tell me the whole truth,\" says Crane gently. \"You brought me a fake. So I'll only tell you half of mine. But I'll ask anyway.\""
          : "\"You know,\" says Crane. \"I can see it in your face. You know exactly why.\"",
        {
          question: "Mr. Crane waits. Behind him, Miss Hale has stopped pretending to feed the pigeons.",
          options: [
            {
              label: "Tell him the truth.",
              id: "help",
              replies: ["\"Something on the other side held the door open,\" you tell him. \"A ring in the future. Yours worked once because someone else's ring was open at the same moment. Without one, it never will.\" Crane closes his eyes, and smiles like a man who has waited all his life for exactly that. \"Thank you,\" he says. \"Then I'll wait for the next one.\""],
              decision: "You told Mr. Crane why his ring worked once."
            },
            {
              label: "Lie: it was the storm.",
              id: "lie",
              replies: ["\"It was the storm,\" you say. \"Lightning on the wires, a freak of the weather. It will never happen twice.\" Crane nods slowly, politely, as if you'd told him the price of oranges. Over his shoulder, Miss Hale looks at you and gives the smallest nod."],
              decision: "You lied to Mr. Crane about his ring."
            },
            {
              label: "Say nothing, and walk out.",
              id: "walk",
              replies: ["You don't say anything. You turn and walk back across the snow to the fire escape. Behind you, Crane laughs softly. \"Tomorrow, then,\" he calls. \"Or in a hundred years. I'm a patient man.\""],
              decision: "You walked out on Mr. Crane."
            }
          ]
        }
      ],
      repeatPages: () => ["\"I'm a patient man,\" says Mr. Crane, and looks at his oranges."],
      clue: "Mr. Crane: on opening night in 1925 THE LEGACY switched on the first ring ever made, in the cellar under the Golden Hour, and every light in New York went out. It opened for one second, let through a crystal, and cracked.",
      done: false
    },

    // ---- (1.13) Chapter three: Miss Hale's letter ----
    {
      id: "ripple-letter",
      speaker: "CHRONOS · PROFESSOR HAYES",
      prompt: "TALK TO HAYES",
      position: places.hayes.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("crane-fate") && !s.has("crystal-kade"), // (1.14) then the ring's heart
      pages: (s) => [
        "Hayes is holding an envelope as if it might go off. It's yellow and soft with age, with a two-cent stamp, and it's addressed in a neat, sloping hand: For the agent from 2048. To be kept until asked for.",
        "\"It's been in a sealed box in the archive for a hundred and twenty-three years,\" he says. \"Nobody ever asked for it. This morning, the box was on my desk.\" He hands it to you. \"I haven't opened it. I wanted to. Very badly.\"",
        "Inside, one sheet: \"He is going to switch it on again. New Year's Eve, at the stroke of midnight, when your own ring opens to bring you home. He says it will hold the door. Come round by the kitchen and down the cellar stairs, and come before twelve. R. H.\"",
        ({
          help: "\"You told him the truth,\" says Hayes slowly, \"and now he knows exactly what he needs. Our ring, open at the same moment as his.\" He takes off his glasses. \"He's going to use us as the other side of the door.\"",
          lie: "\"You told him it was the weather,\" says Hayes, \"and he didn't believe a word. So he's guessing. With the whole of New York's electricity.\" He takes off his glasses. \"That's worse.\"",
          walk: "\"You walked out on him,\" says Hayes, \"and he's still waiting for you. Of course he is. A man who sat at one table for a month.\" He takes off his glasses. \"He's set the date for you.\""
        } as Record<string, string>)[fate(s) ?? ""] ?? "",
        "\"The technician has it set: New Year's Eve, 1925, twenty minutes to midnight.\" Hayes puts the empty envelope in his pocket, very carefully. \"I'm keeping this.\""
      ].filter(Boolean),
      repeatPages: () => ["\"Twenty minutes to midnight,\" says Hayes. \"By the kitchen. Before twelve.\""],
      clue: "A letter from Miss Hale, kept in the archive since 1925: Mr. Crane will switch his ring on again at midnight on New Year's Eve, when the Chronos ring opens. Go down the cellar stairs by the kitchen, before twelve.",
      done: false
    },

    // ---- (1.13) New York, New Year's Eve: Otto, Mrs. Dunne, and the kitchen ----
    {
      id: "otto-new-year",
      speaker: "NEW YORK · THE DOORMAN",
      prompt: "TALK TO OTTO",
      position: places.doorman.position,
      range: 2.0,
      markerHeight: 2.7,
      turnToFace: places.doorman,
      available: newYorkNewYear,
      pages: [
        "Otto has a paper hat on, tied under his chin with string. He looks at you, and doesn't take it off. \"Full,\" he says. \"Fire marshal's inside, drunk.\"",
        "He jerks his head towards the alley. \"Miss Hale said you'd come. She said round the back, and she said hurry.\""
      ],
      repeatPages: () => ["\"Round the back,\" says Otto, in his paper hat. \"Hurry.\""],
      done: false
    },
    {
      id: "dunne-new-year",
      speaker: "NEW YORK · THE COOK",
      prompt: "TALK TO THE COOK",
      position: places.cook.position,
      range: 2.0,
      markerHeight: 2.4,
      turnToFace: places.cook,
      available: newYorkNewYear,
      pages: [
        "Mrs. Dunne is by the kitchen door again, not smoking this time, with her arms folded tight. \"He's been down that cellar since Christmas,\" she says. \"The lights in my kitchen go brown every time he tries something.\"",
        "\"Go on. Past the stoves, the door on the left, and mind the bottom step.\" She looks at you. \"If he blows the place up on New Year's Eve, I'll never forgive him.\""
      ],
      repeatPages: () => ["\"The door on the left,\" says Mrs. Dunne. \"Mind the bottom step.\""],
      done: false
    },
    {
      id: "cellar-way",
      speaker: "NEW YORK · THE KITCHEN DOOR",
      prompt: "GO DOWN TO THE CELLAR",
      position: places.kitchenDoor,
      range: 1.3,
      markerHeight: 2.3,
      available: newYorkNewYear,
      pages: ["In through the steam and the shouting, past the stoves, through the door on the left, and down a steep brick stair. The band is right overhead. Under the music, something is humming."],
      repeatPages: () => ["Through the kitchen, and down the cellar stairs."],
      action: places.enterCellar,
      done: false
    },

    // ---- (1.13) The cellar under the stage ----
    {
      id: "cellar-stairs",
      speaker: "THE CELLAR · THE STAIRS",
      prompt: "GO UP TO THE ALLEY",
      position: places.cellarStairs,
      range: 1.2,
      markerHeight: 2.3,
      pages: ["Up the brick stairs, through the kitchen, and out into the snow."],
      repeatPages: () => ["Up, and out into the alley."],
      action: places.leaveCellar,
      done: false
    },
    {
      id: "cellar-hale",
      speaker: "THE CELLAR · MISS HALE",
      prompt: "TALK TO MISS HALE",
      position: places.haleCellar.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.haleCellar,
      available: haleInCellar,
      pages: (s) => [
        "Miss Hale is waiting at the bottom of the stairs with her coat buttoned to the neck. \"You got my letter.\" For a second she looks almost young. \"I didn't know if it would work. I just gave it to a lawyer and told him never to lose it.\"",
        ({
          help: "\"You told him the truth on the roof, and he's been happy ever since. Singing. He's had the whole thing rewired for a week.\" She looks at the ring. \"He knows exactly what he's doing now. That's what frightens me.\"",
          lie: "\"He didn't believe you, on the roof. He's been down here every night since, guessing. Doubling the wires. Tripling them.\" She looks at the ring. \"He's going to pull every light in the city through that thing, and he doesn't know what happens then. Neither do I.\"",
          walk: "\"He knew you'd come back. He put a chair out for you.\" There is a chair, by the switchboard, with a paper hat on it. \"He's been waiting all his life. He thinks a week more is nothing.\""
        } as Record<string, string>)[fate(s) ?? ""] ?? "",
        anchored(s)
          ? `"And he has your ${gift(s) === "stud" ? "stud" : "coin"}. It's wired into the ring, right in the crack. He says it's a handhold. Something on the other side to hold on to."`
          : "\"He has nothing from your time. The professor's box was a fake, he says, very good. So he'll make up for it with power. All of it.\"",
        "\"Look at it before midnight: the wiring, his notebook, the crack. Then do whatever you think is right.\" She looks at the ceiling as the band starts a new tune. \"I've decided what I'd do. Nobody's asked me.\""
      ].filter(Boolean),
      repeatPages: () => ["\"Before midnight,\" says Miss Hale. \"The wiring, the notebook, the crack.\""],
      clue: "Miss Hale: Mr. Crane will switch his ring on at midnight, with all the city's power behind it. She has decided what she would do, but nobody has asked her.",
      done: false
    },
    {
      id: "cellar-wiring",
      speaker: "THE CELLAR · THE WIRING",
      prompt: "LOOK AT THE WIRING",
      position: places.wiring,
      range: 1.3,
      markerHeight: 1.4,
      available: (s) => s.has("cellar-hale"),
      pages: (s) => [
        "Three thick black cables run across the floor from the ring to a switchboard on the wall, and from the switchboard a fourth goes up through the ceiling, straight into the street. Somebody has tapped the city's mains.",
        fate(s) === "lie"
          ? "The cables are doubled and doubled again, and the insulation is scorched brown where they meet. The junction box is too hot to touch. It's not going to last a second time."
          : "It's careful work: every joint bound and labelled in a neat small hand. Enough for every light on Broadway, the labels say. Pull this one, and it all stops."
      ],
      repeatPages: () => ["The cables, the junction box, and the one that goes up into the street."],
      clue: "Mr. Crane's ring is wired to the city's mains through a switchboard in the cellar. One cable carries it all.",
      done: false
    },
    {
      id: "cellar-notebook",
      speaker: "THE CELLAR · CRANE'S NOTEBOOK",
      prompt: "READ THE NOTEBOOK",
      position: places.notebook,
      range: 1.3,
      markerHeight: 1.4,
      available: (s) => s.has("cellar-hale"),
      pages: [
        "A school exercise book, open on a crate. Page after page of sums, and dates, and one line underlined twice: 31 Dec 1925, 12 midnight. Their ring opens to take the agent home. Hold the door, and walk through.",
        "On the inside of the back cover, a list of names, the people who work for him. Otto. Mrs. Dunne. Josie. Frankie. Sal. And at the bottom: Miss R. Hale, books and birds. Inspector Hale's granddaughter. Keep her close.",
        "He knows. He's always known."
      ],
      repeatPages: () => ["Hold the door, and walk through. And: Keep her close."],
      clue: "Crane's notebook: at midnight he means to hold the door while the Chronos ring opens, and walk through to 2048. He knows exactly whose granddaughter Miss Hale is.",
      done: false
    },
    {
      id: "cellar-crack",
      speaker: "THE CELLAR · THE RING",
      prompt: "LOOK AT THE CRACK",
      position: places.crack,
      range: 1.3,
      markerHeight: 1.6,
      available: (s) => s.has("cellar-hale"),
      pages: (s) => [
        "Close to, the ring is taller than you are, dark metal wound with copper, humming so low you feel it in your teeth. The crack runs across the top of it, a hand's width, and a cold blue light seeps out of it like breath.",
        anchored(s)
          ? `Wedged right in the crack, bound in with copper wire, is your ${gift(s) === "stud" ? "Chronos stud. It's glowing" : "coin from 2048. It's glowing"}. For a second, through the blue, you hear a hum you know: the ring at Chronos, a hundred and twenty-three years away.`
          : "There's nothing in the crack but light. For a second, through the blue, you think you hear a hum you know, very far away. Then it's gone.",
        "When it opens at midnight, the crack will either hold, or it won't."
      ],
      repeatPages: () => ["The crack, and the cold blue light."],
      clue: "Crane's ring is cracked right across the top. Through the crack, for a second, you can hear the Chronos ring.",
      done: false
    },
    {
      id: "cellar-fate",
      speaker: "THE CELLAR · MR. CRANE",
      prompt: "GO TO MR. CRANE",
      position: places.craneCellar.position,
      range: 2.3,
      markerHeight: 2.7,
      turnToFace: places.craneCellar,
      available: (s) => count(CELLAR_FINDS, s.has) >= 3 && craneInCellar(s),
      pages: (s) => [
        ({
          help: "Mr. Crane is in shirtsleeves at the switchboard, with his dinner jacket folded on the chair, humming along to the band. \"There you are! The very person. You told me how a door is held, and here I am, holding it.\"",
          lie: "Mr. Crane is in shirtsleeves at the switchboard, with soot on his face, and he doesn't smile. \"The weather,\" he says. \"You told me it was the weather. Well. There's no weather down here. Only this.\" He lays his hand on the switch.",
          walk: "Mr. Crane is in shirtsleeves at the switchboard, and when he sees you he laughs out loud. \"You came back. I said you would. I told Miss Hale, and she said a hundred years. A week, I said.\""
        } as Record<string, string>)[fate(s) ?? ""] ?? "Mr. Crane is at the switchboard.",
        "He takes out his watch and opens it. The little crystal inside is blazing. \"A minute to midnight. Up there they're counting. In a minute your ring opens, a hundred and twenty-three years from here, and so does mine. And I walk through.\"",
        anchored(s)
          ? "\"Thanks to you, it has something to hold on to.\" He nods at the crack. \"I don't think it'll go wrong. I think it'll go exactly right.\""
          : "\"It has nothing of yours to hold on to. So I'll give it everything the city has, and hope.\" He nods at the crack. \"It might hold. It might take the street with it.\"",
        {
          question: "Upstairs the band stops, and a whole room starts to count. TEN. Mr. Crane's hand is on the switch. Miss Hale is watching you, not him. NINE.",
          options: [
            {
              label: "Pull the cable and cut the power.",
              id: "cut",
              replies: ["You pull the thick cable out of the back of the switchboard. It spits blue fire and goes dead. The ring's hum drops and stops, the crack runs right round it with a sound like ice, and it's only dark metal. Upstairs, they reach ONE, and cheer, and the band plays the old year out. Mr. Crane sits down on a barrel, and after a while he begins to laugh, and he can't stop."],
              decision: "You cut the power to Mr. Crane's ring."
            },
            {
              label: "Leave it alone. Let it open.",
              id: "open",
              replies: ["You step back from the switch. Mr. Crane pushes it home. Every bulb in the cellar dips brown, and the ring fills with white light, and in the middle of the light there's a room you know: clean white walls, a pad, a technician looking up from her desk with her mouth open. Mr. Crane straightens his tie. \"Happy New Year,\" he says, and steps through, and the ring cracks behind him and goes dark."],
              decision: "You let Mr. Crane's ring open, and he stepped through to 2048."
            },
            {
              label: "Give the switch to Miss Hale.",
              id: "hale",
              replies: ["You take Mr. Crane's hand off the switch, gently, and put Miss Hale's there instead. She doesn't hesitate. She pushes it home, and the ring fills with light, and she takes the glowing watch out of Mr. Crane's waistcoat pocket and throws it straight through, back to where it came from. Then she pulls the cable out. \"My grandfather's compliments,\" she says. She picks up the notebook, and walks up the stairs, and doesn't look back."],
              decision: "You gave the switch to Miss Hale."
            }
          ]
        }
      ],
      repeatPages: (s) => [s.choice("cellar-fate") === "hale"
        ? "\"She took my notebook,\" says Mr. Crane, to nobody. \"Twenty years of work.\""
        : "\"Happy New Year,\" says Mr. Crane, sitting on his barrel. \"A hundred years. I'm a patient man.\""],
      clue: "At midnight on New Year's Eve 1925, Mr. Crane's ring opened, or didn't, because of you.",
      done: false
    },

    // ---- (1.13) Back at Chronos: Shaw's debrief ----
    {
      id: "crane-debrief",
      speaker: "CHRONOS · DR. SHAW, DIRECTOR",
      prompt: "REPORT TO DR. SHAW",
      position: places.shaw.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.shaw,
      available: (s) => s.has("cellar-fate"),
      pages: (s) => [
        "Shaw hears it all: Kade's seven ripples, the photograph, the snow, Mr. Crane at his booth and on his roof, the cellar, and midnight.",
        ({
          cut: "\"Kade says the seventh ripple closed at midnight, 1925, like a door.\" Shaw leans back. \"So THE LEGACY's first ring is scrap in a nightclub cellar, and an old man in New York is still laughing.\" She almost smiles. \"I can live with that.\"",
          open: "\"At midnight our ring opened by itself,\" says Shaw, \"and an old man in a dinner jacket stepped off the pad and asked the technician for a cup of tea. He's in room four.\" She looks at you for a long time. \"He's asked for you. Only you.\"",
          hale: "\"At midnight our ring opened by itself for one second,\" says Shaw, \"and threw a pocket watch onto the pad. It's still warm.\" She puts it on the desk between you. \"There was a card with it. With compliments. R. H.\" She turns it over. \"Who on earth is R. H.?\""
        } as Record<string, string>)[s.choice("cellar-fate") ?? ""] ?? "",
        "\"Go and see Hayes,\" Shaw says. \"He has that photograph out again, and he keeps looking at it.\""
      ].filter(Boolean),
      repeatPages: () => ["\"THE LEGACY,\" says Shaw. \"A hundred years, and we're still learning their names.\""],
      done: false
    }
  ];
}
