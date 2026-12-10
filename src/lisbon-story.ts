// The story content for the third mission, THE OTHER TRAVELLER (Prototype 1.5): Lisbon, October 1908.
// A woman appears in three photographs taken in Lisbon that autumn, wearing a Chronos cuff stud: the one you press
// to come home. Chronos has never sent anyone to 1908. Chapter one: from Shaw's briefing to choosing how to approach
// her. All of it is the game's own story, with made-up people, never real history.
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable, StoryView } from "./interactions";
import type { Objective, Progress } from "./story";
import type { LisbonTime } from "./lisbon";

export const LISBON_MISSION_TITLE = "THE OTHER TRAVELLER";

// Marked when you first arrive in Lisbon (main.ts, after the jump).
export const LISBON_ARRIVED = "lisbon-arrived";
// The first objective in Lisbon: talk to any 2 of the people in the street (or go straight to the photographer).
const LISBON_LOCALS = ["newsboy", "conductor", "rosa", "amelia-first"];
const LOCALS_NEEDED = 2;
const localsTalkedTo = (p: Progress) => LISBON_LOCALS.filter(id => p.finished.has(id)).length;

export const LISBON_OBJECTIVES: Objective[] = [
  {
    mission: LISBON_MISSION_TITLE,
    text: "Step into the ring. The technician will set it for Lisbon, October 1908.",
    isComplete: (p) => p.finished.has(LISBON_ARRIVED)
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: (p) => `Ask around the street about the photographer whose name is on the back of the pictures, J. Sequeira (${Math.min(localsTalkedTo(p), LOCALS_NEEDED)} of ${LOCALS_NEEDED}).`,
    isComplete: (p) => localsTalkedTo(p) >= LOCALS_NEEDED || p.finished.has("photographer")
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: "Find Senhor Sequeira, the photographer. His studio is on the right, halfway down the street.",
    isComplete: (p) => p.finished.has("photographer")
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: "Ask Dona Amélia, at the Café do Mirante, about the Englishwoman, Mrs. Wynn.",
    isComplete: (p) => p.finished.has("amelia")
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: "Mrs. Wynn watches the river from the terrace at the bottom of the street every evening. Decide how to approach her.",
    isComplete: (p) => p.finished.has("traveller")
  },
  // ---- (1.6) Chapter two: the room at the top. The first step depends on how you approached her. ----
  {
    mission: LISBON_MISSION_TITLE,
    text: (p) => {
      const way = p.choices.get("traveller");
      if (way === "open") return p.finished.has("fernanda")
        ? "Go up the stairs to the room at the top. Mrs. Wynn is waiting."
        : "Night. Go into the Pensão Estrela, at the bottom of the street on the left. Dona Fernanda is expecting you.";
      if (way === "note") return p.finished.has("tram-ride")
        ? "Hear what Mrs. Wynn has to say."
        : "Morning. Meet Mrs. Wynn at the tram stop, on the right, below the photographer's.";
      if (!p.finished.has("watchman")) return "Night, and she's at the railing again. Get into her room while she's there: the night watchman has the keys of every door on the hill.";
      const n = SEARCHES.filter(id => p.finished.has(id)).length;
      return n < SEARCHES.length
        ? `Through the yard gate (on the left, above the pensão) and up the back stairs. Search her room before she comes back (${n} of ${SEARCHES.length}).`
        : "She's back, and she's found you. Hear what she has to say.";
    },
    isComplete: (p) => p.finished.has("wynn-story")
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: "Read the shipping news on her desk. She has circled some of the ships.",
    isComplete: (p) => p.finished.has("shipping")
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: "She asks you not to tell Dr. Shaw about her. Decide.",
    isComplete: (p) => p.finished.has("wynn-choice")
  },
  // ---- (1.7) Chapter three: Belém, the 31st of October ----
  {
    mission: LISBON_MISSION_TITLE,
    text: "The 31st of October. Clara has gone ahead to Belém. Take the tram down the river: it waits at the stop on the right, below the photographer's.",
    isComplete: (p) => p.finished.has(BELEM_ARRIVED)
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: "Find Clara on the quay. She'll be near the end of it, by the water.",
    isComplete: (p) => p.finished.has("clara-quay")
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: (p) => `The way home opens for a minute, at high water. Find out exactly when: read the tide board by the fort, and ask its keeper (${["tide-board", "fort-keeper"].filter(id => p.finished.has(id)).length} of 2). Then tell Clara.`,
    isComplete: (p) => p.finished.has("belem-time")
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: (p) => p.choices.get("wynn-choice") === "refuse"
      ? "Dr. Shaw has come to Belém herself, and she isn't alone. Talk to the man in the charcoal coat."
      : "Someone has come along the quay: a man in a charcoal coat, from 2048. Find out what he wants.",
    isComplete: (p) => p.finished.has("belem-arrival")
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: "The way is opening at the end of the quay. Go to Clara, and decide.",
    isComplete: (p) => p.finished.has("belem-choice")
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: "Go home: the tram back up to the Rua do Mirante, signal Chronos where you arrived, and report to Dr. Shaw.",
    isComplete: (p) => p.finished.has("lisbon-debrief")
  },
  {
    mission: LISBON_MISSION_TITLE,
    text: "Professor Hayes wants a word with you, alone.",
    isComplete: (p) => p.finished.has("hayes-confession")
  },
  {
    // The end of what's built so far.
    mission: LISBON_MISSION_TITLE,
    text: "THE OTHER TRAVELLER is over. Read the timeline wall, or go back and see Lisbon again.",
    isComplete: (p) => p.finished.has("hayes-confession") // (1.8) then the fourth mission begins
  }
];

// ---- (1.6) The state of chapter two ----
// The three things to find in her room, if you got in while she was out.
const SEARCHES = ["search-trunk", "search-wardrobe", "search-telescope"];
export const searchedCount = (has: (id: string) => boolean) => SEARCHES.filter(has).length;
export const isSearch = (id: string) => SEARCHES.includes(id);
// The time of day in Lisbon: the afternoon until you've approached her; then the night (openly, or following her)
// or the next morning (the note through Rosa).
export function lisbonTime(s: StoryView): LisbonTime {
  if (!s.has("traveller") || s.has(LISBON_31ST)) return "day"; // (1.7) the 31st: an afternoon again
  return s.choice("traveller") === "note" ? "morning" : "night";
}
// Where Mrs. Wynn is: at the railing (chapter one, and while you search her room), at the tram stop (the morning,
// until the ride), or in her room.
export const wynnAtRailing = (s: StoryView) => !s.has("traveller") || (s.choice("traveller") === "follow" && searchedCount(s.has) < SEARCHES.length);
export const wynnAtStop = (s: StoryView) => s.choice("traveller") === "note" && !s.has("tram-ride");
export function wynnInRoom(s: StoryView) {
  if (s.has(LISBON_31ST)) return false; // (1.7) she's gone ahead to Belém
  const way = s.choice("traveller");
  if (way === "open") return true;
  if (way === "note") return s.has("tram-ride");
  if (way === "follow") return searchedCount(s.has) >= SEARCHES.length;
  return false;
}
// Who is out in the street at which time of day.
export function lisbonPeople(s: StoryView, t: LisbonTime = lisbonTime(s)) {
  return {
    newsboy: t !== "night", rosa: t !== "night", photographer: t === "day", conductor: t !== "night",
    watchman: t === "night", conductorAtStop: t === "morning" && !s.has("tram-ride")
  };
}

// The end of chapter two: who she is, and what you decided.
export const LISBON_CHAPTER_TWO_END = "lisbon-chapter-2-end";
export const LISBON_CHAPTER_TWO_END_TITLE = "END OF CHAPTER TWO";
export const lisbonChapterTwoComplete = (has: (id: string) => boolean) => has("wynn-choice");
export function lisbonChapterTwoEndText(s: StoryView): string {
  const choice = ({
    promise: "You promised to keep her secret. For now, Shaw will hear that you're still looking.",
    refuse: "You told her you'd report everything to Shaw. She didn't argue. She just asked you to be there at Belém, in case.",
    take: "You offered to take her home on your own stud. She said no, gently: two travellers on one stud, and nobody knows where you'd both come out. But she looked at you differently after that."
  } as Record<string, string>)[s.choice("wynn-choice") ?? ""] ?? "";
  return "Mrs. Wynn is Clara, a Chronos traveller from 2071, sent by a Chronos that doesn't exist yet. On the day every tram on the hill stopped, she arrived, and her stud went dead. " +
    "Her way home opens at Belém, on the 31st of October, if someone else doesn't get there first. And somebody in 2048 told the search where to find those photographs. " + choice;
}
export function lisbonChapterTwoDecisions(s: StoryView): string[] {
  return [...lisbonDecisions(s), ({
    promise: "You promised Clara not to tell Dr. Shaw about her.",
    refuse: "You told Clara you would report her to Dr. Shaw.",
    take: "You offered to take Clara home on your own stud."
  } as Record<string, string>)[s.choice("wynn-choice") ?? ""] ?? ""].filter(Boolean);
}

// ---- (1.7) Chapter three: Belém ----
// Marked when the 31st comes (after the chapter-two card, or arriving in Lisbon after it); and on arriving at Belém.
export const LISBON_31ST = "lisbon-31st";
export const BELEM_ARRIVED = "belem-arrived";
// Who's on the quay: Clara (unless she's gone home), the man in the charcoal coat and, if you reported Clara, Dr. Shaw
// (they come once you know when the way opens, and leave when it closes).
export const claraAtBelem = (s: StoryView) => !(s.has("belem-choice") && s.choice("belem-choice") === "help");
export const agentAtBelem = (s: StoryView) => s.has("belem-time") && !s.has("belem-choice");
export const shawAtBelem = (s: StoryView) => agentAtBelem(s) && s.choice("wynn-choice") === "refuse";
// The end of the third mission: the last choice, and your main decisions in Lisbon.
export const LISBON_MISSION_END = "lisbon-mission-end";
export const LISBON_MISSION_END_TITLE = "MISSION COMPLETE";
export const lisbonMissionComplete = (has: (id: string) => boolean) => has("belem-choice");
export function lisbonMissionEndText(s: StoryView): string {
  const end = ({
    help: "You held Mr. Kell back while the way opened, and Clara walked into the light at the end of the quay and was gone, home to 2071. Kell went back to 2048 with nothing.",
    ring: "You gave Clara's cracked ring to Mr. Kell. Chronos in 2048 has a piece of 2071 now. The way opened at the end of the quay, and closed again, empty. Clara stayed in 1908, as Mrs. Wynn, for good.",
    trick: "When Kell caught hold of Clara at the edge, you pushed her dead ring into his hand, and the way took him instead: into 2071, where her Chronos will have questions for him. Clara stayed behind. The next way opens in a year."
  } as Record<string, string>)[s.choice("belem-choice") ?? ""] ?? "";
  return end + " Somebody at Chronos sent him, and somebody at Chronos told the search where to find her. You're going home to ask.";
}
export function lisbonMissionDecisions(s: StoryView): string[] {
  return [...lisbonChapterTwoDecisions(s), ({
    help: "You helped Clara home to 2071.",
    ring: "You gave Clara's ring to the man from Chronos.",
    trick: "You sent the man from Chronos through Clara's way instead."
  } as Record<string, string>)[s.choice("belem-choice") ?? ""] ?? ""].filter(Boolean);
}

// The end of chapter one in Lisbon: how you chose to approach her.
export const LISBON_CHAPTER_END = "lisbon-chapter-1-end";
export const LISBON_CHAPTER_END_TITLE = "END OF CHAPTER ONE";
export const lisbonChapterComplete = (has: (id: string) => boolean) => has("traveller");
export function lisbonChapterEndText(s: StoryView): string {
  const how = ({
    open: "You showed her your cuff stud, and she knew it at once. She's agreed to see you tonight, alone, at the Pensão Estrela. She didn't look pleased about it.",
    note: "You sent her a note by Rosa: three words. She's agreed to meet you tomorrow morning at the tram stop. She knows your face now. All you really know of hers is a photograph.",
    follow: "You followed her to the Pensão Estrela without being seen, you think. You know her window. She doesn't know you know. You hope."
  } as Record<string, string>)[s.choice("traveller") ?? ""] ?? "";
  return "Mrs. Clara Wynn, \"of London\", has been in Lisbon since September. She pays in gold, she watches the river, and she wears a Chronos cuff stud. " +
    how + " Chronos has never sent anyone to 1908. So who sent her?";
}
export function lisbonDecisions(s: StoryView): string[] {
  return [({
    open: "You approached Mrs. Wynn openly, as a fellow traveller.",
    note: "You sent Mrs. Wynn a note through Rosa, the washerwoman.",
    follow: "You followed Mrs. Wynn without a word."
  } as Record<string, string>)[s.choice("traveller") ?? ""] ?? ""].filter(Boolean);
}

// What the Lisbon story needs from the world (filled in by main.ts).
export type LisbonPlaces = {
  shaw: TransformNode;
  hayes: TransformNode;
  lisbonArrival: Vector3;          // where you arrive in Lisbon (and where you signal to go home)
  jumpHome: () => void;
  heightAt: (z: number) => number; // the street slopes: the ground's height at a world z (for the markers)
  newsboy: TransformNode;
  conductor: TransformNode;
  rosa: TransformNode;
  amelia: TransformNode;
  photographer: TransformNode;
  traveller: TransformNode;
  pensaoDoor: Vector3;
  viewSpot: Vector3;
  // (1.6) Chapter two: the night watchman, Dona Fernanda, Mrs. Wynn at the tram stop and in her room, the doors and
  // the things in her room.
  watchman: TransformNode;
  fernanda: TransformNode;
  wynnStop: TransformNode;
  wynnRoom: TransformNode;
  enterHall: () => void;
  hallExit: Vector3;
  leaveHall: () => void;
  hallStairs: Vector3;
  goUpstairs: () => void;
  roomStairsDoor: Vector3;
  goDownstairs: () => void;
  roomBackDoor: Vector3;
  leaveByBack: () => void;
  yardGate: Vector3;
  enterByYard: () => void;
  rideTram: () => void;
  trunk: Vector3;
  wardrobe: Vector3;
  telescope: Vector3;
  desk: Vector3;
  postcards: Vector3;
  // (1.7) Chapter three: the tram to Belém and back, and the quay.
  tramStop: Vector3;
  rideToBelem: () => void;
  belemTram: Vector3;
  tramBackUp: () => void;
  fortKeeper: TransformNode;
  tideBoard: Vector3;
  claraBelem: TransformNode;
  agent: TransformNode;
  shawBelem: TransformNode;
  shipBell: Vector3;
};

export function createLisbonInteractables(places: LisbonPlaces): Interactable[] {
  const lift = (p: Vector3, h: number) => places.heightAt(p.z) + h;
  return [
    // ---- Chronos HQ, 2048: the third briefing ----
    {
      id: "lisbon-briefing",
      speaker: "CHRONOS · DR. SHAW, DIRECTOR",
      prompt: "REPORT TO DR. SHAW",
      position: places.shaw.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.shaw,
      available: (s) => s.has("paris-debrief") && !s.has("belem-choice"), // (1.7) then the Lisbon debrief takes over
      pages: (s) => [
        "Shaw doesn't say hello. She lays three photographs on the desk, side by side: brown and cream, a little foxed at the corners. A street of tiled houses running down to a river. A tram. A woman at a railing.",
        "\"Lisbon. October 1908. Found in a photographer's archive this morning, by one of the search programs.\" She taps the woman's wrist with her pen. \"Look at her cuff.\"",
        "You look. On the woman's left cuff, small and bright, there's a stud. The same as the one on yours: the one you press to come home.",
        "\"Chronos has never sent anyone to 1908. Not once. I've checked the logs twice, and then I had them checked by someone who doesn't like me.\"",
        ...(s.choice("heart-fate") === "take"
          ? ["\"And while I'm telling you things: last night, at 03:12, someone opened the archive drawer with Céleste's crystal in it. Nothing was taken. Nothing was logged. The drawer was simply open in the morning.\""]
          : []),
        ...(s.choice("celeste") === "truth"
          ? ["\"One more thing. A pawnshop ledger, Lisbon, 1908: a notebook pledged for two milreis. The clerk copied out its first line: 'the visitor from 2048'.\" She looks at you. \"Céleste's.\""]
          : []),
        "\"Find out who she is. Find out who sent her. And do it before anyone upstairs sees these.\" She slides the photographs into a drawer and locks it. \"Wardrobe has autumn things for you at the ring. Tell the technician: Lisbon.\""
      ],
      repeatPages: (s) => [s.choice("wynn-choice") === "promise"
        ? "\"Well?\" You tell Shaw you're still looking. She studies you for a long moment, and says nothing at all."
        : s.choice("wynn-choice") ? "\"A traveller from 2071.\" Shaw says it twice, quietly, as if it might change. \"Belém, the 31st. Be there.\""
        : "\"Lisbon. The woman with our stud.\" Shaw doesn't look up. \"Go.\""],
      clue: "Chronos briefing: three photographs taken in Lisbon in October 1908 show a woman wearing a Chronos cuff stud. Chronos has never sent anyone to 1908. Find out who she is, and who sent her.",
      done: false
    },
    {
      id: "hayes-lisbon",
      speaker: "CHRONOS · PROFESSOR HAYES, ARCHIVIST",
      prompt: "TALK TO PROFESSOR HAYES",
      position: places.hayes.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("lisbon-briefing") && s.has("hayes-celeste") && !s.has("postcard") && !s.has("lisbon-debrief"), // (1.6) then the postcard; (1.7) then his confession
      pages: [
        "Hayes has a map of Lisbon open, so old the river is drawn in the wrong place. \"Shaw showed me. I asked for copies. She said no, which I'm told is a first.\"",
        "\"A stud like yours, on a woman in 1908. Either somebody here is lying, or somebody here hasn't been born yet.\" He doesn't smile. \"I don't know which frightens me more.\"",
        "\"Ask her where she got it. Ask her kindly. People who are a long way from home are either very glad to see someone, or very frightened.\" He folds the map. \"And bring me a postcard. Lisbon has lovely postcards.\""
      ],
      repeatPages: () => ["\"Kindly. And a postcard.\""],
      clue: "Professor Hayes: a stud like yours on a woman in 1908 means somebody at Chronos is lying, or somebody hasn't been born yet.",
      done: false
    },

    // ---- Lisbon, October 1908: Rua do Mirante ----
    {
      id: "lisbon-home",
      speaker: "LISBON · WHERE YOU ARRIVED",
      prompt: "SIGNAL CHRONOS",
      position: places.lisbonArrival,
      range: 1.4,
      markerHeight: lift(places.lisbonArrival, 1.6),
      pages: ["You stand where you arrived and press the stud inside your cuff. The warm afternoon turns cold, then bright."],
      repeatPages: () => ["You press the stud inside your cuff. The afternoon turns cold, then bright."],
      action: places.jumpHome,
      done: false
    },
    {
      id: "newsboy",
      speaker: "LISBON · TÓ, NEWSPAPER BOY",
      prompt: "TALK TO THE NEWSPAPER BOY",
      position: places.newsboy.position,
      range: 2.0,
      markerHeight: lift(places.newsboy.position, 1.9),
      turnToFace: places.newsboy,
      available: (s) => lisbonPeople(s).newsboy,
      pages: [
        "\"O Século! Diário de Notícias! Ten réis, senhor!\" The boy looks you up and down. \"You're English. English pay twenty.\"",
        "\"Sequeira? The photographer? Halfway down, on the right, with all the faces in the window. He took mine once for nothing, to test a new lens. I came out looking like a ghost.\"",
        "\"There's another English. A lady. She buys the papers in English from me, every day, and the shipping news. She never reads the front. Only the ships.\""
      ],
      repeatPages: (s) => [lisbonTime(s) === "morning"
        ? "\"Early, senhor! The papers are still warm.\" He grins. \"The English lady was here before you. The shipping news, as always.\""
        : "\"Twenty réis, senhor. The English lady pays twenty too. She reads the ships.\""],
      clue: "Tó, the newspaper boy: an Englishwoman buys the papers from him every day, and only reads the shipping news. Sequeira's studio is halfway down the street on the right.",
      done: false
    },
    {
      id: "conductor",
      speaker: "LISBON · SENHOR NUNES, TRAM CONDUCTOR",
      prompt: "TALK TO THE CONDUCTOR",
      position: places.conductor.position,
      range: 2.2,
      markerHeight: lift(places.conductor.position, 2.4),
      turnToFace: places.conductor,
      available: (s) => lisbonPeople(s).conductor,
      pages: [
        "The conductor is smoking beside his tram, which isn't going anywhere. \"The line's down at the bottom. A cart. Twenty minutes, they say, which in Lisbon means an hour.\"",
        "\"Electric, these. Since 1901. Before that, mules.\" He pats the yellow paint. \"The mules were slower, but they never stopped for no reason. Last Tuesday every tram on the hill stopped dead at the same moment, for a breath, and then went on. Nobody knows why.\"",
        "\"Photographs? Sequeira. He was out here with his big camera that afternoon, as it happens. Taking the view. He took me, and the tram, and whoever else was in the way.\""
      ],
      repeatPages: (s) => [lisbonTime(s) === "morning"
        ? (s.has("tram-ride") ? "\"One stop, and you get off at the bottom. The English always do something strange.\"" : "\"The first tram of the day, senhor. We go when I've finished this.\" He taps his cigarette.")
        : "\"Every tram on the hill, senhor. For one breath. Like the city held its breath.\""],
      clue: "Senhor Nunes, the tram conductor: last Tuesday every tram on the hill stopped dead for a moment, at the same time. Sequeira was out photographing the street that afternoon.",
      done: false
    },
    {
      id: "rosa",
      speaker: "LISBON · ROSA, WASHERWOMAN",
      prompt: "TALK TO THE WASHERWOMAN",
      position: places.rosa.position,
      range: 2.0,
      markerHeight: lift(places.rosa.position, 2.2),
      turnToFace: places.rosa,
      available: (s) => lisbonPeople(s).rosa,
      pages: [
        "A young woman with a basket of wet linen on her hip and her sleeves rolled up. \"If you want your shirts washed, it's three days. If you want them washed well, it's four.\"",
        "\"I do for the Pensão Estrela, at the bottom. And for the English lady who lodges there, Senhora Wynn. Very good linen. Very strange: no maker's names, and the buttons don't come off.\"",
        "\"She's kind. She gave me a whole gold coin when my mother was sick, and asked me not to tell anyone.\" Rosa shrugs. \"So I'm telling only you.\""
      ],
      repeatPages: (s) => [s.choice("traveller") === "note"
        ? "\"I gave her your note. She read it twice and laughed, once. Not a happy laugh.\""
        : "\"Three days for washing, four for washing well.\""],
      clue: "Rosa, the washerwoman: the Englishwoman at the Pensão Estrela, Senhora Wynn, has very strange linen, with no maker's names and buttons that don't come off. She pays in gold, and she trusts Rosa.",
      done: false
    },
    {
      // Dona Amélia before the photographer: a little about the street (counts as one of the locals).
      id: "amelia-first",
      speaker: "LISBON · DONA AMÉLIA, CAFÉ DO MIRANTE",
      prompt: "TALK TO DONA AMÉLIA",
      position: places.amelia.position,
      range: 2.2,
      markerHeight: lift(places.amelia.position, 2.3),
      turnToFace: places.amelia,
      available: (s) => !s.has("photographer"),
      pages: [
        "\"A bica? A coffee, then, the way they drink it in this street: small, black and strong enough to stand a spoon in.\" She doesn't wait for an answer; she's already pouring.",
        "\"Sequeira? Across the street, with the faces in the window. Forty years he's been photographing this hill. He knows everyone's face, and he forgets none of them.\""
      ],
      repeatPages: () => ["\"Another bica?\""],
      clue: "Dona Amélia, at the Café do Mirante: Sequeira the photographer has worked on this street for forty years, and never forgets a face.",
      done: false
    },
    {
      // The photographer: the three pictures, and the woman's name.
      id: "photographer",
      speaker: "LISBON · SENHOR SEQUEIRA, PHOTOGRAPHER",
      prompt: "TALK TO THE PHOTOGRAPHER",
      position: places.photographer.position,
      range: 2.2,
      markerHeight: lift(places.photographer.position, 2.4),
      turnToFace: places.photographer,
      available: (s) => lisbonPeople(s).photographer,
      pages: [
        "An old man in shirtsleeves, squinting at you from his doorway as if you were slightly out of focus. \"A portrait? Cabinet size, carte de visite? I can make you look honest. It costs extra.\"",
        "You describe the three photographs: the street, the tram, the woman at the railing. His face changes. \"Ah. Those. Come in, but only as far as the door. It's a small studio and a large camera.\"",
        "\"An Englishwoman. Senhora Wynn. She came in the next day and bought every print of those three plates, in gold, and asked me to break the plates. I told her I would.\" He lifts a glass plate from a drawer, wrapped in a cloth. \"Forty years. I have never broken a plate.\"",
        "He holds it to the window. The woman at the railing, in negative, her face dark and her dress pale. And on her cuff, a tiny spot of pure white, where the light caught something very bright.",
        "\"She asked if anyone else had seen them. I said no. She seemed sorry for that, as if she'd hoped someone would.\" He wraps the plate again. \"Ask Dona Amélia at the café. Foreigners drink her coffee, and she knows where all of them sleep.\""
      ],
      repeatPages: () => ["\"I have never broken a plate.\" He pats the drawer."],
      clue: "Senhor Sequeira, the photographer: the woman is an Englishwoman, Senhora Wynn. She bought every print of the three photographs and asked him to break the plates. He kept one. On her cuff, something very bright catches the light.",
      done: false
    },
    {
      // Dona Amélia, once you know the name: where Mrs. Wynn stays, and what she does every evening.
      id: "amelia",
      speaker: "LISBON · DONA AMÉLIA, CAFÉ DO MIRANTE",
      prompt: "TALK TO DONA AMÉLIA",
      position: places.amelia.position,
      range: 2.2,
      markerHeight: lift(places.amelia.position, 2.3),
      turnToFace: places.amelia,
      available: (s) => s.has("photographer"),
      pages: [
        "\"Senhora Wynn? The Pensão Estrela, at the bottom of the street, the room at the top.\" She lowers her voice, which in Dona Amélia is still quite loud. \"Since September. Paid till Christmas, in gold.\"",
        "\"Every evening at six she stands at the railing on the terrace and watches the river, as if she's waiting for a ship. She never takes one. She never talks to anyone, except Rosa, who does her washing.\"",
        "\"She came in here once, the first week. Asked what year it was.\" Dona Amélia shakes her head. \"I said 1908, senhora, the same as yesterday. She said thank you, very politely, and went white.\""
      ],
      repeatPages: (s) => [s.has("traveller")
        ? "\"Another bica? You look like someone who's been talking to the English.\""
        : "\"Six o'clock, at the railing. You can set the clocks by her.\""],
      clue: "Dona Amélia: Mrs. Wynn lodges at the Pensão Estrela, at the top. Every evening at six she watches the river from the terrace. The first week, she asked what year it was.",
      done: false
    },
    {
      // The first choice in Lisbon: how to approach her.
      id: "traveller",
      speaker: "LISBON · THE WOMAN AT THE RAILING",
      prompt: "LOOK AT THE WOMAN AT THE RAILING",
      position: places.traveller.position,
      range: 2.6,
      markerHeight: lift(places.traveller.position, 2.3),
      turnToFace: places.traveller,
      available: (s) => !s.has("traveller"), // after the choice, she's gone
      ready: (s) => s.has("amelia"),
      notReadyPages: ["A woman in a grey travelling dress stands at the railing, watching the river. Something about the way she stands, very still, makes you not want to walk up to her without knowing more."],
      pages: [
        "Mrs. Wynn stands at the railing in her grey dress, her hands folded on the iron, watching the river go gold. She hasn't turned round, but you have the feeling she knows exactly where you are.",
        "On her left cuff, the stud catches the sun.",
        {
          question: "How do you approach her?",
          options: [
            {
              label: "Openly. Lean on the rail beside her and turn your cuff to the light.",
              id: "open",
              replies: [
                "You lean on the rail a little way from her and turn your wrist, so the stud on your cuff catches the sun. For a long moment she looks at it, and then at you.",
                "\"Not here,\" she says, in English, very quietly. \"Pensão Estrela, the room at the top. After dark. Come alone, and for God's sake don't press that thing.\" She walks away up the street without hurrying."
              ],
              clue: "Mrs. Wynn knew your cuff stud at once. She'll see you after dark, alone, at the Pensão Estrela.",
              decision: "You approached Mrs. Wynn openly, as a fellow traveller."
            },
            {
              label: "Through Rosa: send her a note with the clean linen.",
              id: "note",
              replies: [
                "You write three words on the back of Sequeira's card, CHRONOS. 2048. WHO?, and give it to Rosa with a coin. She carries it down to the terrace on top of the clean linen.",
                "Mrs. Wynn reads it twice. Then she looks straight up the street at you, folds it into her glove, and walks away. Rosa comes back. \"Tomorrow, at eight, at the tram stop, she says. And she says you write like a policeman.\""
              ],
              clue: "You sent Mrs. Wynn a note through Rosa. She'll meet you tomorrow at eight, at the tram stop.",
              decision: "You sent Mrs. Wynn a note through Rosa, the washerwoman."
            },
            {
              label: "Say nothing. Wait, and follow her when she leaves.",
              id: "follow",
              replies: [
                "You wait on a bench with a newspaper you can't read. At half past six she turns from the railing and goes, and you follow at a distance.",
                "She doesn't look back once. She goes into the Pensão Estrela, and a minute later the lamp in the room at the top comes on. You know where she is. She doesn't know you know. At least, you hope she doesn't."
              ],
              clue: "You followed Mrs. Wynn to the Pensão Estrela without a word. The room at the top is hers.",
              decision: "You followed Mrs. Wynn without a word."
            }
          ]
        }
      ],
      done: false
    },
    {
      id: "pensao",
      speaker: "LISBON · PENSÃO ESTRELA",
      prompt: "LOOK AT THE PENSÃO",
      position: places.pensaoDoor,
      range: 1.4,
      markerHeight: lift(places.pensaoDoor, 2.6),
      available: (s) => s.choice("traveller") !== "open", // (1.6) openly, the door is on the latch for you ("pensao-door")
      pages: (s) => [!s.has("traveller")
        ? "The Pensão Estrela: four floors of blue tiles and a brass bell. A card in the window: QUARTOS · ROOMS · CHAMBRES. The door is locked."
        : lisbonTime(s) === "morning"
        ? "The Pensão Estrela, its shutters still closed. The door is locked: Dona Fernanda opens at nine."
        : "The Pensão Estrela, dark but for the lamp in the hall and the window at the very top. The door is locked: Dona Fernanda locks up at ten."],
      repeatPages: (s) => [s.has("traveller") ? "Locked. The window at the top." : "The door is locked."],
      done: false
    },
    {
      id: "pensao-door",
      speaker: "LISBON · PENSÃO ESTRELA",
      prompt: "GO INTO THE PENSÃO",
      position: places.pensaoDoor,
      range: 1.4,
      markerHeight: lift(places.pensaoDoor, 2.6),
      available: (s) => s.choice("traveller") === "open",
      pages: ["The door is on the latch. Inside, a lamp is burning low in the hall."],
      repeatPages: () => ["You go in."],
      action: places.enterHall,
      done: false
    },

    // ---- (1.6) The night watchman (at night), and the yard gate: the back way into the pensão ----
    {
      id: "watchman",
      speaker: "LISBON · SENHOR ABÍLIO, NIGHT WATCHMAN",
      prompt: "TALK TO THE NIGHT WATCHMAN",
      position: places.watchman.position,
      range: 2.2,
      markerHeight: lift(places.watchman.position, 2.3),
      turnToFace: places.watchman,
      available: (s) => lisbonPeople(s).watchman,
      pages: (s) => s.choice("traveller") === "follow" ? [
        "An old man in a long brown coat, a lantern in one hand and a great ring of keys at his belt. \"Boa noite, senhor. A fine night to be out, if you have somewhere to go.\"",
        "You tell him you lodge at the Estrela and you've come back late, and Dona Fernanda has locked up. He looks at you for a long time, and then at the coin in your hand.",
        "\"Every street door on this hill, senhor. I've the key to all of them. That's what a watchman is for.\" The coin goes into his coat. \"The yard gate, above the pensão. And I didn't see you.\""
      ] : [
        "An old man in a long brown coat, a lantern in one hand and a great ring of keys at his belt. \"Boa noite, senhor.\"",
        "\"Every street door on this hill, I've a key to. People come home late, they clap their hands, and I come and let them in.\" He lifts the lantern to look at your face. \"You're the one Dona Fernanda's expecting. Go on, then. The door's on the latch for you.\""
      ],
      repeatPages: () => ["\"I didn't see you, senhor. I never see anyone.\""],
      clue: (s) => s.choice("traveller") === "follow" ? "Senhor Abílio, the night watchman, has the key to every street door on the hill. For a coin, he's opened the pensão's yard gate: the back way up to her room." : undefined,
      done: false
    },
    {
      id: "yard-gate",
      speaker: "LISBON · THE YARD GATE",
      prompt: "GO THROUGH THE YARD GATE",
      position: places.yardGate,
      range: 1.3,
      markerHeight: lift(places.yardGate, 2.4),
      available: (s) => s.has("traveller"),
      ready: (s) => s.choice("traveller") === "follow" ? s.has("watchman") : s.has("wynn-story"),
      notReadyPages: (s) => [s.choice("traveller") === "follow"
        ? "A green wooden gate in the wall: the pensão's yard. Locked. The night watchman will have a key: they have the keys to every door on the hill."
        : "A green wooden gate in the wall: the pensão's yard. Locked."],
      pages: (s) => [s.has("wynn-story")
        ? "Through the yard, past the well and the washing, and up the back stairs."
        : "The gate swings open without a sound. A little yard with a well, washing on a line, and a stair going up the back of the house in the dark. You climb it as quietly as you can. At the top, her door. It isn't locked."],
      repeatPages: () => ["Through the yard and up the back stairs."],
      action: places.enterByYard,
      done: false
    },

    // ---- (1.6) Through Rosa: the morning, the tram stop, and one stop on the tram ----
    {
      id: "tram-stop",
      speaker: "LISBON · MRS. WYNN",
      prompt: "TALK TO MRS. WYNN",
      position: places.wynnStop.position,
      range: 2.2,
      markerHeight: lift(places.wynnStop.position, 2.3),
      turnToFace: places.wynnStop,
      available: (s) => wynnAtStop(s),
      pages: [
        "She's at the tram stop in her grey dress, a newspaper folded under her arm, as if she's been waiting for a tram all her life. She doesn't look at you. \"Good morning. You write like a policeman.\"",
        "\"We're going to ride one stop. You'll stand on the back platform and say nothing, and look at the view, and anyone watching will see two foreigners admiring Lisbon.\"",
        "\"Then we'll go up to my room by the back way. Dona Fernanda doesn't need to know everything.\" The conductor rings the bell. \"After you.\""
      ],
      repeatPages: () => ["\"After you.\""],
      action: places.rideTram,
      done: false
    },

    // ---- (1.6) The Pensão Estrela inside: the hall, Dona Fernanda, the stairs ----
    {
      id: "hall-exit",
      speaker: "PENSÃO ESTRELA · THE STREET DOOR",
      prompt: "GO OUT TO THE STREET",
      position: places.hallExit,
      range: 1.2,
      markerHeight: 2.4,
      pages: [],
      action: places.leaveHall,
      done: false
    },
    {
      id: "fernanda",
      speaker: "PENSÃO ESTRELA · DONA FERNANDA",
      prompt: "TALK TO DONA FERNANDA",
      position: places.fernanda.position,
      range: 2.2,
      markerHeight: 2.3,
      turnToFace: places.fernanda,
      pages: (s) => s.choice("traveller") === "open" ? [
        "A thin woman in dark green, her keys at her waist, standing very straight beside her desk. She looks at you the way she'd look at a stain. \"You'll be the gentleman.\"",
        "\"Senhora Wynn says you're a cousin, from London. I've kept this house thirty years, senhor, and I've never yet met a cousin who arrived after ten at night.\"",
        "\"The room at the top. You'll keep your voice down, and you'll leave the door open a hand's width, and you'll be gone by midnight.\" She sits down, and opens the register, and doesn't look up again."
      ] : [
        "A thin woman in dark green, her keys at her waist. She stares at you coming down her stairs as if you'd come down the chimney. \"And who let you in?\"",
        "You start to explain. She holds up a hand. \"The back stairs. Of course. Abílio, or Rosa.\" She sighs. \"Senhora Wynn's visitors always come the back way. You're the first one I've seen.\""
      ],
      repeatPages: (s) => [s.has("wynn-choice")
        ? "\"Senhora Wynn has paid till Christmas.\" She turns a page of the register. \"I hope she means to stay till Christmas.\""
        : "\"The room at the top, senhor. Quietly.\""],
      done: false
    },
    {
      id: "hall-stairs",
      speaker: "PENSÃO ESTRELA · THE STAIRS",
      prompt: "GO UP THE STAIRS",
      position: places.hallStairs,
      range: 1.2,
      markerHeight: 2.0,
      ready: (s) => s.choice("traveller") !== "open" || s.has("fernanda"),
      notReadyPages: ["Dona Fernanda clears her throat from behind her desk. \"Senhor. A word, first.\""],
      pages: ["Up four flights of narrow stairs, past closed doors and the smell of soap, to the room at the top."],
      repeatPages: () => ["Up the stairs to the room at the top."],
      action: places.goUpstairs,
      done: false
    },

    // ---- (1.6) Her room at the top ----
    {
      id: "room-stairs",
      speaker: "THE ROOM AT THE TOP · THE STAIRS",
      prompt: "GO DOWN TO THE HALL",
      position: places.roomStairsDoor,
      range: 1.1,
      markerHeight: 2.3,
      pages: [],
      action: places.goDownstairs,
      done: false
    },
    {
      id: "room-back",
      speaker: "THE ROOM AT THE TOP · THE BACK STAIRS",
      prompt: "THE BACK STAIRS",
      position: places.roomBackDoor,
      range: 1.1,
      markerHeight: 2.3,
      pages: [],
      action: places.leaveByBack,
      done: false
    },
    // Following her: three things to find before she comes back.
    {
      id: "search-trunk",
      speaker: "THE ROOM AT THE TOP · HER TRUNK",
      prompt: "SEARCH THE TRUNK",
      position: places.trunk,
      range: 1.2,
      markerHeight: 1.3,
      available: (s) => s.choice("traveller") === "follow" && !s.has("wynn-story"),
      pages: [
        "A good leather trunk with the lid up. Dresses, a shawl, a Baedeker for Portugal with the hotels crossed out. And under the lining, flat in a cloth, a ring of dark metal no bigger than a bracelet.",
        "You know it at once, though you've never seen one so small: a Chronos field ring. Yours at HQ is the size of a room. This one is cracked right across, and cold."
      ],
      repeatPages: () => ["The little cracked ring, in its cloth."],
      clue: "In her trunk, under the lining: a Chronos field ring no bigger than a bracelet, cracked right across. Nobody at Chronos in 2048 can build one that small.",
      done: false
    },
    {
      id: "search-wardrobe",
      speaker: "THE ROOM AT THE TOP · THE WARDROBE",
      prompt: "SEARCH THE WARDROBE",
      position: places.wardrobe,
      range: 1.1,
      markerHeight: 2.3,
      available: (s) => s.choice("traveller") === "follow" && !s.has("wynn-story"),
      pages: [
        "Two grey dresses, one blue. Rosa was right: no maker's names, and the buttons are part of the cloth. In a coat pocket, a card in a little plastic sleeve that nobody in 1908 could have made.",
        "CHRONOS · FIELD SERVICE · C. WYNN · 2071. Under it, a line of small print: In case of loss of contact, read the shipping news."
      ],
      repeatPages: () => ["CHRONOS · FIELD SERVICE · 2071."],
      clue: "In her wardrobe: a Chronos field-service card, C. WYNN, 2071. \"In case of loss of contact, read the shipping news.\"",
      done: false
    },
    {
      id: "search-telescope",
      speaker: "THE ROOM AT THE TOP · THE TELESCOPE",
      prompt: "LOOK THROUGH THE TELESCOPE",
      position: places.telescope,
      range: 1.1,
      markerHeight: 1.8,
      available: (s) => s.choice("traveller") === "follow" && !s.has("wynn-story"),
      pages: [
        "A little brass telescope on a stand, pointed not at the river but down at the terrace. You put your eye to it. The railing, the lamp, the benches. And the bench where you sat this evening, pretending to read.",
        "She's been watching the terrace from up here. She's been watching you."
      ],
      repeatPages: () => ["The telescope, pointed at the terrace."],
      clue: "Her telescope points down at the terrace, not the river. She's been watching who watches her.",
      done: false
    },
    {
      // Her story, once she's in the room with you (by each way, its own beginning).
      id: "wynn-story",
      speaker: "THE ROOM AT THE TOP · MRS. WYNN",
      prompt: "TALK TO MRS. WYNN",
      position: places.wynnRoom.position,
      range: 2.2,
      markerHeight: 2.3,
      turnToFace: places.wynnRoom,
      available: (s) => wynnInRoom(s) && !s.has("shipping"),
      pages: (s) => [
        ...(s.choice("traveller") === "open" ? [
          "She's standing at the window with the lamp turned low, and she doesn't turn round. \"You showed that stud to the whole terrace. Do you know what you've done?\"",
          "\"No. Of course you don't. Shut the door. Not all the way: Fernanda has rules.\""
        ] : s.choice("traveller") === "note" ? [
          "She shuts the door behind you, unpins her hat, and sits on the end of the bed, quite calm. \"Well. Two Chronos travellers in one small room. Somebody should write it down.\""
        ] : [
          "The door opens behind you. She's standing in it, her shawl still on, and she doesn't look surprised at all. \"The telescope's a good one, isn't it? I watched you watching me.\"",
          "\"Put my things back, please. Then sit down. I'm going to tell you, because if I don't, you'll only keep finding out.\""
        ]),
        "\"My name is Clara. The Wynn is borrowed. I work for Chronos, the same as you, except that I left for 1908 in the year 2071.\" She lets that sit. \"Your Chronos is twenty-three years younger than mine. You're a sort of ancestor.\"",
        "\"I was sent to watch one afternoon on this hill. Only watch. I arrived, and at that moment every tram on the hill stopped dead. And my stud went cold, and it has stayed cold for six weeks.\"",
        "\"I've changed nothing I could help. I bought bread. I paid a doctor for Rosa's mother. I let a photographer take my picture, once, by accident, and then I bought every print and asked him to break the plates.\"",
        "\"Your search program didn't find those photographs, by the way. Somebody told it where to look. Somebody in 2048.\" She looks at you. \"So, you see, I don't know yet whose side you're on.\"",
        "\"There's a way home. Every field traveller has one: if you go quiet, the ring looks for you at one place, at one time. They hide it in something ordinary you're sure to read.\" She nods at the desk. \"Mine is in the shipping news. And I can't read it.\""
      ],
      repeatPages: () => ["\"The shipping news,\" she says. \"On the desk. You're the clever one, apparently.\""],
      clue: "Clara \"Wynn\" is a Chronos traveller from 2071. She arrived on the day every tram on the hill stopped, and her stud has been dead ever since. Somebody in 2048 told the search where to find her photographs.",
      done: false
    },
    {
      // The puzzle: the circled ships' first letters spell the place; they're all due on the same day.
      id: "shipping",
      speaker: "THE ROOM AT THE TOP · THE SHIPPING NEWS",
      prompt: "READ THE SHIPPING NEWS",
      position: places.desk,
      range: 1.2,
      markerHeight: 1.4,
      available: (s) => s.has("wynn-story"),
      pages: [
        "Six weeks of newspapers, folded to the shipping news. In each, she has circled one ship, in pencil. You lay them out in order, the oldest first.",
        "Boa Vista, from Funchal. Estrela d'Alva, from Cádiz. Lidador, from Porto. Esmeralda, from Southampton. Minerva, from Rio.",
        "Five ships from five places, all due in the river on the same day: the 31st of October.",
        {
          question: "Read the circled ships in order. Where will her way home open?",
          options: [
            {
              label: "B, E, L, E, M: Belém, on the river, on the 31st.",
              id: "belem",
              replies: ["\"Belém.\" Clara takes the papers out of your hands and reads them again, and laughs, once. \"Down the river, where the ships come in. On the 31st. Five weeks of reading it every morning, and it was the first letters.\" She sits down rather suddenly. \"Thank you.\""],
              decision: ""
            },
            {
              label: "The docks: they're all ships, so it's wherever they come in.",
              id: "docks",
              replies: ["Clara shakes her head. \"There are six miles of docks. They'd never be so vague.\" She runs her finger down the names. \"B, E, L, E, M.\" She looks up. \"Belém. Down the river, on the 31st.\" She sits down rather suddenly."],
              decision: ""
            },
            {
              label: "The Esmeralda: she's meant to board one of the ships.",
              id: "ship",
              replies: ["\"Board a ship? And go where, Rio?\" But it makes her look again. \"B, E, L, E, M. Oh.\" She puts her hand over her mouth. \"Belém. Down the river, on the 31st. It was the first letters.\""],
              decision: ""
            }
          ]
        }
      ],
      repeatPages: () => ["Boa Vista, Estrela d'Alva, Lidador, Esmeralda, Minerva. BELÉM, on the 31st of October."],
      clue: "The shipping news: the ships Clara circled spell BELÉM, and all of them are due on the 31st of October. Her way home opens at Belém, by the river, on the 31st.",
      done: false
    },
    {
      // The second choice in Lisbon.
      id: "wynn-choice",
      speaker: "THE ROOM AT THE TOP · CLARA",
      prompt: "TALK TO CLARA",
      position: places.wynnRoom.position,
      range: 2.2,
      markerHeight: 2.3,
      turnToFace: places.wynnRoom,
      available: (s) => s.has("shipping"),
      pages: [
        "\"Belém. The 31st.\" Clara stands at the window, looking down the river towards it. \"Five days. And then I go home, and you go home, and nobody ever hears about this.\"",
        "She turns round. \"Which is what I'm going to ask you for. Don't tell Shaw. Not yet. Somebody at your Chronos told the search where to find me. Until we know who, every person who knows I'm here is one more person who can tell them where I'll be on the 31st.\"",
        {
          question: "What do you tell her?",
          options: [
            {
              label: "\"I promise. Shaw won't hear it from me.\"",
              id: "promise",
              replies: ["Clara lets out a breath. \"Thank you.\" Then, more quietly: \"I'm sorry. I know what it costs, lying to her. I used to work for her too, you know. In a way.\" She doesn't explain that."],
              clue: "You promised Clara not to tell Dr. Shaw about her, until you know who in 2048 told the search where to find her.",
              decision: "You promised Clara not to tell Dr. Shaw about her."
            },
            {
              label: "\"I can't. I report everything to Shaw.\"",
              id: "refuse",
              replies: ["She looks at you for a long moment, and then nods. \"Honest, at least. That's something.\" She turns back to the window. \"Then tell her. And be at Belém on the 31st yourself, please, in case she isn't the one who needs watching.\""],
              clue: "You told Clara you would report her to Dr. Shaw. She asked you to be at Belém on the 31st yourself.",
              decision: "You told Clara you would report her to Dr. Shaw."
            },
            {
              label: "\"Come with me now. Hold my cuff and I'll press my stud.\"",
              id: "take",
              replies: ["For a moment she almost does it: her hand goes to your sleeve. Then she takes it back. \"Two travellers on one stud. Nobody knows where you'd come out. Or when. Or in how many pieces.\" She smiles, properly, for the first time. \"But thank you. I'll wait for Belém.\""],
              clue: "You offered to take Clara home on your own stud. She said no: nobody knows where two travellers on one stud would come out.",
              decision: "You offered to take Clara home on your own stud."
            }
          ]
        }
      ],
      repeatPages: (s) => [({
        promise: "\"Belém, the 31st,\" Clara says. \"And not a word to Shaw.\"",
        refuse: "\"Tell her, then.\" Clara doesn't turn from the window. \"But be at Belém yourself.\"",
        take: "\"Two on one stud.\" She shakes her head, smiling. \"No. Belém, the 31st.\""
      } as Record<string, string>)[s.choice("wynn-choice") ?? ""] ?? "\"Belém, the 31st.\""],
      done: false
    },

    // ---- (1.7) Chapter three: the tram down the river to Belém, and back ----
    {
      id: "tram-belem",
      speaker: "LISBON · THE TRAM TO BELÉM",
      prompt: "TAKE THE TRAM TO BELÉM",
      position: places.tramStop,
      range: 1.8,
      markerHeight: lift(places.tramStop, 2.4),
      available: (s) => s.has(LISBON_31ST),
      pages: [
        "The little yellow tram is waiting at the stop with BELÉM on the board over its front. Senhor Nunes punches your ticket. \"All the way down the river, senhor. Forty minutes, if God and the carts allow.\"",
        "\"The English lady went down on the first one, with a bag.\" He rings the bell. \"She tipped me a whole milreis. I think she wasn't coming back.\""
      ],
      repeatPages: () => ["\"Belém, senhor? All the way down the river.\""],
      action: places.rideToBelem,
      done: false
    },
    {
      id: "belem-tram",
      speaker: "BELÉM · THE TRAM",
      prompt: "TAKE THE TRAM BACK UP",
      position: places.belemTram,
      range: 1.6,
      markerHeight: 2.6,
      pages: ["You climb onto the tram, and it grinds back along the river towards the city, its bell ringing at every corner, all the way up the hill to the Rua do Mirante."],
      repeatPages: () => ["The tram back up to the Rua do Mirante."],
      action: places.tramBackUp,
      done: false
    },

    // ---- (1.7) Belém: the fort's keeper, the tide board, the Minerva ----
    {
      id: "fort-keeper",
      speaker: "BELÉM · SENHOR BENTO, KEEPER OF THE FORT",
      prompt: "TALK TO THE FORT'S KEEPER",
      position: places.fortKeeper.position,
      range: 2.2,
      markerHeight: 2.3,
      turnToFace: places.fortKeeper,
      pages: [
        "An old man in a pea jacket and a red scarf, with a pipe, watching the steamer. \"Boa tarde. The fort's closed, senhor. It's been closed since before I was born, but somebody has to keep it.\"",
        "\"The tides? Sixty years I've watched them.\" He points his pipe at the board by the causeway. \"That's the harbour master's board. Every word on it is true, at Cais do Sodré, up in the city.\"",
        "\"Down here the water's in a hurry. High water comes to Belém twenty-five minutes before it reaches the city. Every fisherman knows it. The harbour master doesn't, because he never comes down.\""
      ],
      repeatPages: () => ["\"Twenty-five minutes ahead of the city, senhor. The water's in a hurry down here.\""],
      clue: "Senhor Bento, keeper of the fort: high water comes to Belém twenty-five minutes before the time on the harbour master's board, which is for Cais do Sodré, in the city.",
      done: false
    },
    {
      id: "tide-board",
      speaker: "BELÉM · THE TIDE BOARD",
      prompt: "READ THE TIDE BOARD",
      position: places.tideBoard,
      range: 1.3,
      markerHeight: 2.5,
      pages: [
        "A painted board on a post by the causeway. MARÉS · TIDES · 31 OUTUBRO 1908. High water: 5.52 in the morning, and 18.17 in the evening. Low water: 0.06 and 12.31.",
        "Underneath, in small letters: Horas do Cais do Sodré. The times at the quay in the city."
      ],
      repeatPages: () => ["High water: 5.52 and 18.17, by the times at Cais do Sodré, in the city."],
      clue: "The tide board at Belém: high water on the 31st is at 5.52 in the morning and 18.17 (6.17) in the evening, by the times at Cais do Sodré, in the city.",
      done: false
    },
    {
      id: "ship-bell",
      speaker: "BELÉM · THE MINERVA",
      prompt: "LOOK AT THE SHIP",
      position: places.shipBell,
      range: 1.6,
      markerHeight: 2.2,
      pages: [
        "The Minerva, of Lisbon: black hull, a red funnel, her brass bell shining by the gangway. A sailor coiling rope tells you she came in this morning from Rio, with coffee and four passengers.",
        "\"Last of the five due today, senhor. Boa Vista, Estrela d'Alva, Lidador, Esmeralda, and us.\" He grins. \"Everybody's in on the 31st. Like a party.\""
      ],
      repeatPages: () => ["The Minerva, in from Rio. The last of the five ships."],
      done: false
    },

    // ---- (1.7) Clara on the quay: when the way opens, and the last choice ----
    {
      id: "clara-quay",
      speaker: "BELÉM · CLARA",
      prompt: "TALK TO CLARA",
      position: places.claraBelem.position,
      range: 2.2,
      markerHeight: 2.3,
      turnToFace: places.claraBelem,
      available: (s) => !s.has("clara-quay"),
      pages: (s) => [
        "Clara is standing near the end of the quay in her grey dress, a small bag at her feet: everything she's taking. She doesn't look surprised to see you. \"You came. Good.\"",
        s.choice("wynn-choice") === "refuse"
          ? "\"Did you tell her?\" You nod. \"Then she'll come. Shaw always comes herself.\" She almost smiles. \"I know that about her, you see. I've read her biography.\""
          : "\"Nobody followed you?\" She looks along the quay to the road, twice. \"Somebody will. Somebody in 2048 already knows where I am.\"",
        "\"It opens at high water: slack water, when the river stands still between coming in and going out. For one minute. Then it's shut, and the next one is a year away.\"",
        "\"And I don't know when high water is. Isn't that ridiculous? I know the tide tables for 2071 by heart.\" She nods back along the quay. \"There's a board by the fort, and an old man who's lived by it all his life. Ask them. I'm not leaving this spot.\""
      ],
      clue: "Clara's way home opens at the end of the quay at Belém, at high water on the 31st, for one minute. Miss it, and the next one is a year away.",
      done: false
    },
    {
      // The puzzle: the board's evening high water, less the keeper's twenty-five minutes.
      id: "belem-time",
      speaker: "BELÉM · CLARA",
      prompt: "TELL CLARA WHEN",
      position: places.claraBelem.position,
      range: 2.2,
      markerHeight: 2.3,
      turnToFace: places.claraBelem,
      available: (s) => s.has("clara-quay") && !s.has("belem-time"),
      ready: (s) => s.has("tide-board") && s.has("fort-keeper"),
      notReadyPages: ["\"The tide board, by the fort. And the old man,\" Clara says, without taking her eyes off the water. \"I'm not leaving this spot.\""],
      pages: [
        "\"Well?\" Clara has her watch out: a man's watch, too big for her wrist.",
        {
          question: "When does the way open?",
          options: [
            {
              label: "Six seventeen this evening: high water, as the board says.",
              id: "board",
              replies: ["\"Seventeen minutes past six.\" Then she frowns. \"The board's for the city, isn't it? And the old man said the water's quicker down here.\" She works it out under her breath. \"Twenty-five minutes. Eight minutes to six.\" She looks at her watch. \"That's twenty minutes from now.\" Then she looks past you, along the quay, and her face changes."],
              decision: ""
            },
            {
              label: "Eight minutes to six this evening: twenty-five minutes before the board.",
              id: "right",
              replies: ["\"Eight minutes to six.\" She lets out a breath she's been holding for five weeks. \"Twenty minutes from now.\" Then she looks past you, along the quay, and her face changes."],
              decision: ""
            },
            {
              label: "5.52 this morning. The morning tide. We've missed it.",
              id: "morning",
              replies: ["For a moment her face goes white. Then: \"No. It's at dusk: the ships are all due in the evening.\" She checks the board's evening time against her watch. \"Six seventeen, less the old man's twenty-five minutes. Eight minutes to six. Twenty minutes from now.\" Then she looks past you, along the quay, and her face changes."],
              decision: ""
            }
          ]
        }
      ],
      clue: "The way home opens at eight minutes to six this evening: high water at Belém, twenty-five minutes before the time on the city's board.",
      done: false
    },
    {
      id: "belem-arrival",
      speaker: "BELÉM · THE MAN IN THE CHARCOAL COAT",
      prompt: "TALK TO THE MAN IN THE CHARCOAL COAT",
      position: places.agent.position,
      range: 2.3,
      markerHeight: 2.4,
      turnToFace: places.agent,
      available: (s) => agentAtBelem(s),
      pages: (s) => s.choice("wynn-choice") === "refuse" ? [
        "Dr. Shaw is standing on the quay in a long blue travelling coat, without a hat, looking at Clara as if a photograph had come to life. \"I read your report,\" she says to you, without taking her eyes off her. \"I had to see.\"",
        "Behind her a man in a charcoal overcoat and a bowler, too neat for the quay, comes to a stop and touches his hat. \"Director. I didn't expect to find you here.\" \"No,\" says Shaw. \"Neither did whoever sent you.\"",
        "\"Kell. Field operations.\" He says it to you. \"I'm here for the ring she came with. 2071 technology, in 1908, in a state to be pawned. You can see why someone would want it safely home.\"",
        "Shaw turns, very slowly. \"Someone. Who signed your jump, Mr. Kell?\" Kell smiles politely, and says nothing at all. Out past the end of the quay, the water has gone perfectly still."
      ] : [
        "A man in a charcoal overcoat and a bowler, too neat for the quay, comes along it from the tram, stops in front of you and touches his hat. \"Kell. Field operations. We haven't met. I'm off the books today, like you.\"",
        s.choice("wynn-choice") === "take"
          ? "\"You offered to take her home on your own stud. Brave. Stupid, but brave. Somebody upstairs was very interested to hear about that.\""
          : "\"You didn't tell the Director about her. That was kind of you. It was also very convenient for us.\"",
        "\"I'm here for the ring she came with. 2071 technology, in 1908, in a state to be pawned. Somebody wants it safely home, in a drawer, in 2048.\" He doesn't look at Clara at all. \"She can stay or go. Nobody's interested in her.\"",
        "You ask him who sent him. He smiles politely, and says nothing at all. Out past the end of the quay, the water has gone perfectly still."
      ],
      repeatPages: () => ["\"The ring, please,\" Kell says pleasantly. \"Before the water turns.\""],
      clue: "Mr. Kell, a Chronos field agent from 2048, off the books: he's come for Clara's ring, which is 2071 technology. He won't say who sent him.",
      done: false
    },
    {
      // The last choice in Lisbon: it ends the mission (main.ts opens the way, then shows the card).
      id: "belem-choice",
      speaker: "BELÉM · CLARA",
      prompt: "GO TO CLARA",
      position: places.claraBelem.position,
      range: 2.2,
      markerHeight: 2.3,
      turnToFace: places.claraBelem,
      available: (s) => s.has("belem-time") && claraAtBelem(s),
      ready: (s) => s.has("belem-arrival"),
      notReadyPages: ["Clara doesn't take her eyes off the man in the charcoal coat. \"Find out who he is. Who sent him. Please. I can't.\""],
      pages: (s) => {
        const shaw = s.choice("wynn-choice") === "refuse";
        return [
          "Out past the end of the quay, a ring of white light has opened on the still water, no wider than a cartwheel, and it's growing. Clara picks up her bag. Kell takes a step towards her." + (shaw ? " Shaw doesn't move at all." : ""),
          "\"The way knows my ring,\" Clara says, very quietly. \"Without it, it won't know me.\" She looks at you. \"Help me, or don't. But decide now.\"",
          {
            question: "What do you do?",
            options: [
              {
                label: "Stand between Kell and the end of the quay. \"Go, Clara.\"",
                id: "help",
                replies: [
                  "Kell tries to go round you, and you get in his way, and he tries again, and by then it's too late. Clara walks to the edge of the quay and steps down into the light as if it were the first stair of a house she knows.",
                  "She turns once, in the middle of it, and says something you can't hear. Then the light folds up around her like a letter, and the water is only water." +
                    (shaw ? " Shaw lets out a long breath. \"2071,\" she says. \"Well. We'll find out.\"" : " Kell straightens his coat, presses his stud, and is gone without a word.")
                ],
                clue: "You helped Clara home to 2071. Kell went back to 2048 with nothing.",
                decision: "You helped Clara home to 2071."
              },
              {
                label: "Take the cracked ring from her bag and give it to Kell.",
                id: "ring",
                replies: [
                  "Clara doesn't stop you. She watches you hand it over, and Kell pockets it like a cigarette case. \"Thank you. Someone will be very pleased.\" He presses his own stud and is gone in a flash of white." + (shaw ? " Shaw stares at the place where he stood." : ""),
                  "The light at the end of the quay waits out its minute, for nobody, and closes. Clara sits down on a bollard. \"Well,\" she says, after a long time. \"I always liked Lisbon.\""
                ],
                clue: "You gave Clara's ring to Kell. Without it the way doesn't know her: she's staying in 1908.",
                decision: "You gave Clara's ring to the man from Chronos."
              },
              {
                label: "Let Kell grab for her, and push her dead ring into his hand at the edge.",
                id: "trick",
                replies: [
                  "Kell lunges as Clara reaches the edge and catches her arm, and you catch his, and push the cracked ring into his fingers. The light knows the ring. It doesn't know whose hand it's in.",
                  "It takes him. One moment he's holding Clara's sleeve; the next, she's staggering back onto the quay alone, and the way is folding shut on a man in a bowler hat, on his way to 2071. Clara stares at the water. \"They'll have questions for him,\" she says. \"So will I. Next year.\""
                ],
                clue: "You sent Kell through Clara's way, into 2071. Clara stayed behind: the next way opens in a year, at Belém.",
                decision: "You sent the man from Chronos through Clara's way instead."
              }
            ]
          }
        ];
      },
      repeatPages: (s) => [s.choice("belem-choice") === "ring"
        ? "\"I always liked Lisbon,\" Clara says, looking at the river. \"I'll learn to like it more.\""
        : "\"A year,\" Clara says. \"Same place, same tide. You'll come?\""],
      done: false
    },

    // ---- (1.7) Back at Chronos: the Lisbon debrief, and Hayes's confession ----
    {
      id: "lisbon-debrief",
      speaker: "CHRONOS · DR. SHAW, DIRECTOR",
      prompt: "REPORT TO DR. SHAW",
      position: places.shaw.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.shaw,
      available: (s) => s.has("belem-choice") && !s.has("hayes-confession"), // (1.8) then the fourth briefing
      pages: (s) => [
        s.choice("wynn-choice") === "refuse"
          ? "Shaw is back behind her desk, still in the blue travelling coat, sand on its hem. \"We were both there,\" she says. \"So we'll skip the part where you tell me what happened.\""
          : "Shaw listens to all of it without a word: the room at the top, the shipping news, Belém, the man in the charcoal coat. When you've finished she puts her pen down very carefully. \"Kell. Field operations. On a jump I didn't sign.\"",
        ...(s.choice("wynn-choice") === "promise"
          ? ["\"And you didn't tell me about her.\" She looks at you for a long time. \"You'd promised. Good. I'd rather have people who keep promises, even the ones that inconvenience me.\""]
          : []),
        ({
          help: "\"Home to 2071.\" She looks at the timeline wall, where nothing has changed yet. \"Then one day somebody in this building builds a ring that can reach 1908. I hope I'm still here to sign the form.\"",
          ring: "\"Kell's ring isn't in our archive. I looked before you arrived.\" She folds her hands. \"Wherever he took it, it's somewhere I can't see. I don't like that at all.\"",
          trick: "\"You sent one of my agents to 2071.\" She almost laughs. \"Upstairs will want a report. I'll write it. It will be very short.\""
        } as Record<string, string>)[s.choice("belem-choice") ?? ""] ?? "",
        "\"Somebody in this building signed Kell's jump, and somebody told the search where to look. I'll find out who.\" She glances past you, across the hall. \"Go and see Hayes. He's asked for you twice.\""
      ].filter(Boolean),
      repeatPages: (s) => [s.has("hayes-confession")
        ? "\"Hayes told me.\" Shaw doesn't look up. \"I'm still deciding what to do about it.\""
        : "\"Hayes,\" Shaw says, without looking up. \"He's waiting.\""],
      done: false
    },
    {
      id: "hayes-confession",
      speaker: "CHRONOS · PROFESSOR HAYES, ARCHIVIST",
      prompt: "TALK TO PROFESSOR HAYES",
      position: places.hayes.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("lisbon-debrief") && !(s.has("postcard") && !s.has("hayes-postcard")) && !s.has("ripple-summons"), // (1.11) then the photograph
      pages: (s) => [
        "Hayes is sitting very still at his reading table with his hands folded, as if he's been waiting a long time." + (s.has("hayes-postcard") ? " Your postcard of the river is still propped against his lamp." : ""),
        "\"It was me,\" he says. \"The search. I told it where to look: Sequeira's archive, the box for October 1908.\" He takes his glasses off. \"I've known about her for eleven years.\"",
        "\"There's a letter in our archive, filed in 1909, in a hand nobody could ever match. Mrs. C. Wynn, of London, writing to nobody in particular, about the river. I read it when I was young, and I've been looking for her ever since.\"",
        "\"I couldn't go to Shaw. The moment anyone upstairs knew, they'd send someone like Kell. So I made sure the photographs found their way to the one person Shaw would send.\" He looks at you. \"Someone kind. I'm sorry I used you.\"",
        ({
          help: "\"She got home.\" He closes his eyes. \"Good. Good.\"",
          ring: "\"She stayed.\" He's quiet for a moment. \"Then the letter of 1909 is hers. I've read it forty times. She was happy, I think, by then.\"",
          trick: "\"A year,\" he says. \"Same place, same tide.\" He almost smiles. \"I'll make sure someone kind is sent again.\""
        } as Record<string, string>)[s.choice("belem-choice") ?? ""] ?? "",
        "\"Kell wasn't me. I'd never. But somebody upstairs read the search results before Shaw did.\" He puts his glasses back on. \"And that, I think, will be your next mission.\""
      ].filter(Boolean),
      repeatPages: () => ["\"Somebody upstairs,\" Hayes says. \"Be careful.\""],
      clue: "Professor Hayes told the search where to find Clara's photographs. He's known of her for years, from a letter of 1909 in the archive, and wanted someone kind sent to her first. He didn't send Kell: somebody upstairs read the search before Shaw did.",
      done: false
    },
    // ---- (1.6) A postcard for Professor Hayes ----
    {
      id: "postcard",
      speaker: "LISBON · DONA AMÉLIA'S POSTCARDS",
      prompt: "BUY A POSTCARD FOR HAYES",
      position: places.postcards,
      range: 1.2,
      markerHeight: lift(places.postcards, 1.9),
      available: (s) => s.has("hayes-lisbon"),
      pages: [
        "A rack of postcards by the café wall: the river, the tram, a fountain, a fishwife with a basket on her head. You choose the river at sunset, and leave twenty réis on the café table.",
        "On the back, you write: Wish you were here. Don't show Shaw. Then you think better of the second part, and cross it out so hard the card tears a little."
      ],
      repeatPages: () => ["The postcard of the river, for Hayes."],
      done: false
    },
    {
      id: "hayes-postcard",
      speaker: "CHRONOS · PROFESSOR HAYES, ARCHIVIST",
      prompt: "GIVE HAYES THE POSTCARD",
      position: places.hayes.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("postcard") && !(s.has("hayes-postcard") && s.has("lisbon-debrief")), // (1.7) then his confession
      pages: [
        "Hayes holds the postcard by its edges, as if it were a hundred and forty years old, which it is. \"The river at sunset. Lovely.\" He turns it over, and reads the crossed-out line, and doesn't say anything about it.",
        "\"I'll put it in the archive. Under P, for personal.\" He props it against his lamp instead. \"Thank you. Nobody's brought me a postcard since 2031.\""
      ],
      repeatPages: () => ["The postcard is still propped against his lamp."],
      done: false
    },
    {
      id: "lisbon-view",
      speaker: "LISBON · THE TERRACE",
      prompt: "LOOK OUT OVER THE RIVER",
      position: places.viewSpot,
      range: 1.4,
      markerHeight: lift(places.viewSpot, 1.6),
      pages: (s) => lisbonTime(s) === "night" ? [
        "Below the railing the roofs fall away into the dark, pricked with lit windows, down to the river: black now, with a few lights on the far bank and the stars coming out over it."
      ] : lisbonTime(s) === "morning" ? [
        "Below the railing the roofs fall away, pale in the early light, to the river, silver and still. Somewhere down there, past the bend, is Belém."
      ] : [
        "Below the railing the roofs fall away, red and orange, to the river: so wide it could be the sea, silver now, with the low far bank going blue.",
        "A steamer is coming in slowly, trailing smoke. On the terrace, nobody looks at it but you."
      ],
      repeatPages: (s) => [lisbonTime(s) === "night" ? "The dark river, and the lights on the far bank." : "The river, and the roofs, and a steamer coming in."],
      done: false
    }
  ];
}
// The notice when you jump to Lisbon.
export function lisbonArrivalNote(s: StoryView): string {
  if (s.has("traveller") && lisbonTime(s) === "night") return "Night on the Rua do Mirante. Lanterns on the walls, a lit window at the top of the Pensão Estrela, and the river dark below.";
  if (s.has("traveller") && lisbonTime(s) === "morning") return "Early morning. Shutters opening, the first tram bell, bread on the air, and the river pale below.";
  return s.has("traveller")
    ? "Lisbon again. Gulls, tram bells, the smell of the river. At the bottom of the street, the Pensão Estrela keeps its secrets."
    : "Warm stone, tram bells, gulls, washing in the sun. And at the bottom of the street, the river, wide as the sea.";
}
