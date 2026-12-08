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
// The text can depend on your choices. mission = whose objective it is (shown above it; default: the first
// mission's title). The second mission's objectives are in paris-story.ts and come after these.
export type Objective = { text: string | ((p: Progress) => string); isComplete: (p: Progress) => boolean; mission?: string };
// The first objective: talk to any 2 of the people on the street. Each of them points you to the Gazette.
// (Going straight to the Gazette also moves it on, so nobody gets stuck.)
const STREET_LOCALS = ["resident", "costermonger", "sailor", "constable", "nell-chat"];
const LOCALS_NEEDED = 2;
const localsTalkedTo = (p: Progress) => STREET_LOCALS.filter(id => p.finished.has(id)).length;
// Games started from 1.0 on begin at Chronos HQ in 2048; this marker is recorded when a new game starts there.
// Saves from before 1.0 don't have it, so they skip the HQ objectives and carry on in 1888 as before.
export const CHRONOS_START = "chronos-start";
const startedAtHQ = (p: Progress) => p.finished.has(CHRONOS_START);
export const OBJECTIVES: Objective[] = [
  // ---- Prologue: Chronos HQ, London, 2048 ----
  {
    text: "Report to Dr. Shaw. Her desk is at the east end of the hall, by the door.",
    isComplete: (p) => !startedAtHQ(p) || p.finished.has("shaw-briefing")
  },
  {
    text: (p) => p.finished.has("hayes-warning")
      ? "Step into the ring at the west end of the hall. Whitechapel, 1888."
      : "Step into the ring at the west end of the hall. Whitechapel, 1888. (Professor Hayes, in the archive, might have a word for you first.)",
    isComplete: (p) => !startedAtHQ(p) || p.finished.has("jump-1888")
  },
  // ---- Chapter one: the missing witness ----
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
  // ---- Chapter three: the book of names ----
  {
    // Who can show you the way into the house depends on where you sent Ada.
    text: (p) => `Find a way into the house on Commercial Street, where Ada saw THE LEGACY at their table. ${WAY_IN_HINT[p.choices.get("ada") ?? ""] ?? ""}`.trim(),
    isComplete: (p) => hasWayIn(viewOf(p))
  },
  {
    text: "Get into the house on Commercial Street by the servants' door, through the passage at the top of the street. Go tonight, before they move the book.",
    isComplete: (p) => p.finished.has("house-door")
  },
  {
    text: "Find the room at the top of the house, where THE LEGACY meet. The back stairs are by the bells.",
    isComplete: (p) => p.finished.has("back-stairs")
  },
  {
    // The end of what's built so far (reading the book comes in 0.9 task 4).
    text: "The book of names is on its stand at the foot of the table. Read it, before anyone comes.",
    isComplete: (p) => p.finished.has("the-book")
  },
  {
    // If the watcher didn't see you, someone is coming up the stairs; if he did, he is waiting for your choice.
    text: (p) => viewOf(p).choice("seen") === "yes"
      ? "You've read the book of names. He is waiting for you to decide what to do with it."
      : "Footsteps on the back stairs! Decide what to do with the book, quickly.",
    isComplete: (p) => p.finished.has("book-fate")
  },
  // ---- Home: back to Chronos HQ, and the debrief ----
  {
    text: "The mission is over. Go back to where you arrived, at the top of the street, and signal Chronos to bring you home.",
    isComplete: (p) => p.finished.has("jump-home")
  },
  { text: "Report to Dr. Shaw at her desk.", isComplete: (p) => p.finished.has("debrief") },
  // (If you go straight on to the Paris briefing, Hayes's question waits; the objective doesn't.)
  { text: "Professor Hayes is waiting for you in the archive.", isComplete: (p) => p.finished.has("hayes-question") || p.finished.has("paris-briefing") },
  {
    // The first mission is over. From 1.2 the second one starts with Shaw's new briefing (paris-story.ts).
    text: "The Missing Witness is over. See what changed on the timeline wall. And Dr. Shaw has something new for you.",
    isComplete: (p) => p.finished.has("paris-briefing")
  }
];
const WAY_IN_HINT: Record<string, string> = {
  nell: "Ada used to clean there. She's with Nell, at her lamp.",
  hale: "Ada has gone down the river with Hale. Maybe he sent word: Pip hears everything on the quay.",
  police: "The constable who took Ada to the station may know what she told them."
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

// ---- Chapter three: the way into the house on Commercial Street ----
// Nell ending: Ada gives you her key ("ada-key"). Hale ending: Pip has Hale's message ("pip-message").
// Police ending: the constable gives you the address ("constable-address"). Each is offered once, then that
// person goes back to their usual lines.
const adaHasKey = (s: StoryView) => s.choice("ada") === "nell" && s.has("ada") && !s.has("ada-key");
const pipHasMessage = (s: StoryView) => s.choice("ada") === "hale" && s.has("ada") && !s.has("pip-message");
const constableHasAddress = (s: StoryView) => s.choice("ada") === "police" && s.has("ada") && !s.has("constable-address");
export const hasWayIn = (s: StoryView) => s.has("ada-key") || s.has("pip-message") || s.has("constable-address");

// ---- After Ada: what people say once chapter two has ended (null = nothing new, use their usual lines) ----
// Depends on where you sent her (choice "ada": nell / hale / police) and whether the watcher saw you ("seen").
const adaWent = (s: StoryView) => s.has("ada") ? s.choice("ada") : undefined;
const watcherSawYou = (s: StoryView) => s.choice("seen") === "yes";

// The book of names (chapter three): Ada's own entry, written by where you sent her. Each version is in fresh
// ink: the book has changed tonight, because of what you did.
function adaEntry(s: StoryView): string[] {
  const line = "And then, in ink fresher than the rest: \"Ada Finch, 15, match girl, Bryant & May.\"";
  switch (s.choice("ada")) {
    case "nell": return [
      `${line} The whole line has been struck through, hard enough to tear the paper.`,
      "In the margin, in another hand: \"Gone to ground among her own. Not worth the noise.\" They've let her go. For now."
    ];
    case "hale": return [
      `${line} The date beside it has been scratched out, and written again further on: \"Gravesend. April 1889.\"`,
      "They know where Hale took her. They're only waiting."
    ];
    case "police": return [
      `${line} Where every other name has a date, hers has none. The space is empty, as if someone is still deciding.`,
      "Beside it, very small, in pencil: \"Leman Street. Our friend will advise.\" The police station. Orders from above."
    ];
    default: return [`${line} No date beside it yet.`];
  }
}
// The short version of Ada's entry, for the journal and for reading the book again.
const ADA_ENTRY_CLUE: Record<string, string> = {
  nell: "Ada's entry is struck through: \"Gone to ground among her own. Not worth the noise.\"",
  hale: "Ada's date is rewritten: \"Gravesend. April 1889.\" They know where Hale took her.",
  police: "Ada's entry has no date, only \"Leman Street. Our friend will advise.\""
};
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
    case "constable": return went !== "police" ? null
      : s.has("constable-address") ? ["\"Commercial Street, the servants' door. I'll be at the corner. If you shout, I'll hear.\""]
      : seen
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
        hale: s.has("pip-message")
          ? "\"Sorry she never said goodbye, she said. Daft.\" He grins anyway."
          : "\"Gone down the river, has she?\" He scuffs at the mud with his boot. \"She never said goodbye.\"",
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

// ---- After the mission (1.1): what Whitechapel says once the book's fate is decided (null = nothing new) ----
// Mostly depends on what you did with the book ("book-fate": take / tear / burn); Nell's on where Ada went.
const BOOK_TALK: Record<string, Record<string, string>> = {
  costermonger: {
    take: "\"Heard there was a to-do up Commercial Street last night. Gents running about with lamps, looking for a book, of all things.\" He polishes an apple. \"Never seen gentlemen in such a state over reading.\"",
    tear: "\"Funny thing. Gent come by this morning, asking if anyone'd been selling torn-out pages. Pages! I sell apples.\"",
    burn: "\"Smell that? Burnt leather, all down Commercial Street this morning. Somebody had a bonfire of their library.\""
  },
  constable: {
    take: "\"There's men in good coats asking questions up and down my beat. Asking after a book. I told them I've not read one in years.\"",
    tear: "\"Odd night. A gentleman from the house on Commercial Street came to report a theft, then thought better of it. Wouldn't say what of.\"",
    burn: "\"A fire at the house on Commercial Street, I hear. Only in the grate, mind. And nobody's asked the police about it, which is the strange part.\""
  },
  clerk: {
    take: "Pike lowers his voice. \"I hear a certain book changed hands last night. If it should ever land on an editor's desk... this editor's desk...\" He lets it hang.",
    tear: "\"Strange morning. A gentleman came in to place a notice, then asked whether anyone had brought in loose pages. I told him we print pages, we don't collect them.\"",
    burn: "\"Did you hear? A fire at the house on Commercial Street. And the gentlemen who meet there have cancelled all their advertising with us.\" He doesn't look sorry."
  },
  barman: {
    take: "\"Two gents in here at closing, asking if anyone had been flashing a red leather book about. I told them this is a pub, not a library.\"",
    tear: "\"Gent in a good coat drank three brandies at dinner time and never said a word. Kept muttering about pages.\"",
    burn: "\"Word is there was a fire up Commercial Street. Small one. Only took a book with it.\" He wipes the bar. \"Some books want burning, my old mum used to say.\""
  }
};
function afterMission(who: string, s: StoryView): string[] | null {
  const fate = s.choice("book-fate");
  if (!fate) return null;
  if (who === "nell") {
    const line = ({
      nell: "Nell nods at Ada beside her. \"She slept last night. First time in a week. Whatever you did up there, mister, thank you.\"",
      hale: "\"Any word from Gravesend? No?\" She strikes a match and watches it burn down. \"I'll keep her place by the lamp anyway.\"",
      police: "\"The police let Ada send me a note. Two lines. She can't spell, but she's alive.\" Nell holds the paper as if it might blow away."
    } as Record<string, string>)[s.choice("ada") ?? ""];
    return line ? [line] : null;
  }
  const line = BOOK_TALK[who]?.[fate];
  if (!line) return null;
  const extra = who === "constable" && s.choice("ada") === "police" ? ["\"The girl's still safe at the station. I see to it myself.\""]
    : who === "clerk" && s.choice("clerk") === "lie" ? ["\"Good day, 'reporter'.\""]
    : [];
  return [line, ...extra];
}
// What the street is talking about when you come back after the mission (the notice on arrival).
export function streetTalk(s: StoryView): string | null {
  const talk = ({
    take: "a book stolen from the house on Commercial Street, and the gentlemen hunting for it.",
    tear: "gentlemen from the house on Commercial Street, asking everyone about missing pages.",
    burn: "a fire in the room at the top of the house on Commercial Street."
  } as Record<string, string>)[s.choice("book-fate") ?? ""];
  return talk ? `Fog, horses, coal smoke. And the street is talking about last night: ${talk}` : null;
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
  " But Ada told you where THE LEGACY meet: a house on Commercial Street, with their book of names. It won't stay there long.";
// The end of the first mission (chapter three): what you did with the book of names, then your main decisions.
export const MISSION_END = "mission-end";
export const MISSION_END_TITLE = "MISSION COMPLETE";
export const missionComplete = (has: (id: string) => boolean) => has("book-fate");
export function missionEndText(s: StoryView): string {
  const fate = ({
    take: "You carried THE LEGACY's book of names out into the Whitechapel night: proof, for Hale and the newspapers. They will want it back, and now they know who has it.",
    tear: "You tore out the names still to come and left the rest. Rose Marlow, Esther Lane and the others may never know how close it came. THE LEGACY keeps its book, and its past.",
    burn: "The book of names burned in the grate of the room at the top. Nobody can use it now: not THE LEGACY, not Hale, not you."
  } as Record<string, string>)[s.choice("book-fate") ?? ""] ?? "";
  return fate + (watcherSawYou(s) ? " He watched you do it, and he will remember." : " You were down the stairs and away before anyone saw your face.");
}
// The short list of your main decisions on the card: Pike, Hale, Ada, seen or not, the book.
export function missionDecisions(s: StoryView): string[] {
  const hale = ({ sorry: "You owned up to Hale.", lie: "You kept lying to Hale, and lost him.", trust: "You told Hale everything.", guarded: "You kept your own counsel with Hale." } as Record<string, string>)[s.choice("hale-river") ?? ""]
    ?? (s.choice("hale") === "share" ? "You trusted Hale from the start." : "You kept what you knew from Hale.");
  return [
    s.choice("clerk") === "lie" ? "You lied to Pike." : "You told Pike the truth.",
    hale,
    ({ nell: "You took Ada to Nell.", hale: "You sent Ada down the river with Hale.", police: "You took Ada to the police." } as Record<string, string>)[s.choice("ada") ?? ""] ?? "You found Ada.",
    watcherSawYou(s) ? "THE LEGACY's man saw you go to her." : "THE LEGACY's man never saw you go to her.",
    ({ take: "You took the book of names.", tear: "You tore out the names still to come.", burn: "You burned the book of names." } as Record<string, string>)[s.choice("book-fate") ?? ""] ?? ""
  ];
}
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
  // Chapter three: the passage at the top of the street, and the house on Commercial Street.
  passageGate: Vector3;      // the gate in the top barricade
  houseExit: Vector3;        // inside the kitchen, by the servants' door
  enterHouse: () => void;
  leaveHouse: () => void;
  kitchenTray: Vector3;      // stand here to look at the tray on the kitchen table
  bellBoard: Vector3;        // stand here to look at the bell board
  backStairs: Vector3;       // inside the kitchen, by the door to the back stairs
  topRoomExit: Vector3;      // inside the room at the top, by the door back down
  goUpToTopRoom: () => void;
  goDownToKitchen: () => void;
  theMark: Vector3;          // stand here to look at the mark behind the head of the table
  afterBookFate: () => void; // after the last choice: you go down the stairs (only straight after choosing)
  theBook: Vector3;          // stand here, at the foot of the table, to read the book of names
  observer: TransformNode;   // THE LEGACY's man, waiting at the head of the table (only if he saw you at the barge)
  // Chronos HQ, 2048: the people there, and the ring.
  shaw: TransformNode;       // Dr. Shaw, behind her desk
  hayes: TransformNode;      // Professor Hayes, in the archive
  technician: TransformNode; // at the jump desk
  ringSpot: Vector3;         // the middle of the ring's pad
  jumpTo1888: () => void;    // the jump: the ring, the flash, and the street in 1888
  arrivalSpot: Vector3;      // in 1888, where you arrive (and where you signal to go home)
  jumpHome: () => void;      // the jump back: the flash, and the ring at HQ
  timelineSpot: Vector3;     // in front of the timeline wall at HQ
  showTimeline: () => void;  // opens the timeline card (what the records say now, and the five measures)
  watcherSight: () => WatcherSight; // can THE LEGACY's man see the Mary Ellen right now? (asked when you knock)
  pipDistraction: () => void;       // Pip makes a racket: the watcher looks the other way for a while
};

// Everyone and everything you can interact with. To add a new person or clue, add one entry to this list.
export function createWhitechapelInteractables(places: StoryPlaces): Interactable[] {
  return [
    // ---- Chronos HQ, 2048 ----
    {
      id: "shaw-briefing",
      speaker: "CHRONOS · DR. SHAW, DIRECTOR",
      prompt: "REPORT TO DR. SHAW",
      position: places.shaw.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.shaw,
      pages: [
        "Dr. Shaw doesn't look up from the glass tablet on her desk. \"You're late. Don't sit; you won't be here long.\"",
        "\"Whitechapel, London. Autumn 1888. For a week now our record of it has been moving. People who disappeared that autumn are disappearing a second time: out of the registers, the papers, the census. As if someone were tidying them away.\"",
        "\"Somebody was asking about those people at the time. A stranger, going up and down the street with questions. Find out who he was and what he found. If there's a witness, find the witness before whoever is doing the tidying does.\"",
        "\"The rules haven't changed. Their clothes, their manners, and change as little as you can. Every choice you make there ends up on that wall.\" She nods past you at the timeline screen.",
        "\"Wardrobe has left your 1888 things at the ring. Go when you're ready, and bring me back the truth.\""
      ],
      repeatPages: () => ["\"Still here? The ring is at the other end of the hall. Whitechapel has waited a hundred and sixty years; I'd rather it didn't wait for you.\""],
      available: (s) => !s.has("jump-home"), // after the mission, the debrief takes over at her desk
      clue: "Chronos briefing: people who disappeared in Whitechapel in the autumn of 1888 are vanishing from the record. A stranger was asking about them at the time. Find him, and any witness, before whoever is tidying them away.",
      done: false
    },
    {
      id: "hayes-warning",
      speaker: "CHRONOS · PROFESSOR HAYES, ARCHIVIST",
      prompt: "TALK TO PROFESSOR HAYES",
      position: places.hayes.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      pages: [
        "Professor Hayes closes a book older than both of you. \"Whitechapel. Shaw told me. I was a boy when I first read about that autumn, and I've been reading about it ever since.\"",
        "\"Something you won't find in the briefing. The people there aren't records. The match girl, the landlady, the man behind the bar: they'll remember what you say to them, and what you do.\"",
        "\"The truth opens doors slowly. A lie opens them quickly, and they close behind you. Neither is free.\"",
        "He smiles. \"A butterfly, they say, can start a storm on the other side of the world. Mind where you put your feet.\""
      ],
      repeatPages: () => ["\"Go on. I'll be here when you come back. I always am.\""],
      available: (s) => !s.has("jump-home"), // after the mission, his question takes over
      clue: "Professor Hayes: the people of 1888 will remember what you say. The truth opens doors slowly; a lie opens them quickly, and they close behind you.",
      done: false
    },
    {
      id: "technician",
      speaker: "CHRONOS · JUMP TECHNICIAN",
      prompt: "TALK TO THE TECHNICIAN",
      position: places.technician.position,
      range: 2.0,
      markerHeight: 2.5,
      turnToFace: places.technician,
      pages: [
        "\"Coordinates are set: a quiet corner of Whitechapel Road, after dark. Nobody looks up in that fog.\"",
        "\"Stand in the middle of the ring. You'll feel the cold first, then nothing at all. Then horses.\""
      ],
      repeatPages: () => ["\"The ring's warm whenever you are.\""],
      done: false
    },
    {
      id: "jump-1888",
      speaker: "CHRONOS · THE RING",
      prompt: "STEP INTO THE RING",
      position: places.ringSpot,
      range: 1.4,
      markerHeight: 1.6,
      ready: (s) => s.has("shaw-briefing") || s.has("jump-home"), // (older saves come home without a briefing)
      available: (s) => !s.has("paris-briefing"), // from the second mission on, the technician asks where to ("ring")
      notReadyPages: ["The technician looks up from the desk. \"Not without Dr. Shaw's say-so. She's at her desk, by the door.\""],
      pages: ["You step onto the pad. The ring begins to hum, then to sing, and the cold comes up through your boots. Somewhere behind you the technician counts down from five."],
      repeatPages: () => ["The ring hums. Whitechapel again."],
      action: places.jumpTo1888,
      done: false
    },
    {
      // The debrief: Shaw reacts to what you did (Ada, whether you were seen, the book), then the 2048 page.
      id: "debrief",
      speaker: "CHRONOS · DR. SHAW, DIRECTOR",
      prompt: "REPORT TO DR. SHAW",
      position: places.shaw.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.shaw,
      available: (s) => s.has("jump-home") && !s.has("debrief"), // once done, the Paris briefing takes over at her desk
      pages: (s) => [
        "Dr. Shaw is on her feet before you reach the desk. \"Well? Sit down. No, don't. Tell me.\"",
        ({
          nell: "You tell her about Ada, and Nell's lamp. \"With the match girl. Among her own.\" She turns it over. \"Small. Quiet. The record barely noticed. That's how it should be done.\"",
          hale: "You tell her about Ada, and the boat to Gravesend. \"Down the river with a policeman who left the force.\" Her mouth tightens. \"Gravesend has records too. We'll be watching them.\"",
          police: "You tell her about Ada, and Leman Street. \"The police. In 1888.\" She nearly laughs. \"Well. Their ledgers have just become very interesting.\""
        } as Record<string, string>)[s.choice("ada") ?? ""] ?? "You tell her about Ada Finch. She listens without a word.",
        watcherSawYou(s)
          ? "\"And you were seen.\" It isn't a question. \"By one of them, at the barge. Then they know your face, and they're patient people.\""
          : "\"And nobody saw you go to her. Good.\" For the first time she sits down. \"Good.\"",
        ({
          take: "\"You took the book.\" She taps the desk. \"Then somewhere in 1888 there's proof, and somebody hunting for it. Books like that have a way of ending up in archives.\" She glances towards Hayes's shelves.",
          tear: "\"You tore out the names still to come.\" She is quiet a moment, reading her tablet. \"Rose Marlow. Esther Lane. They're in the 1901 census now, both grown up. Two lines that weren't there this morning.\"",
          burn: "\"Burned.\" She nods slowly. \"Clean. Nobody will use it again. Nobody will learn anything from it either.\""
        } as Record<string, string>)[s.choice("book-fate") ?? ""] ?? "\"And the book?\" You tell her.",
        "\"Anything else? Anything at all in that book?\" You tell her about the last page. \"1st January 2048.\" The circle and the line.",
        "Shaw goes very still. For a long moment she says nothing. Then she reaches over and switches off the tablet on her desk.",
        {
          question: "\"Leave that page out of your report,\" she says quietly. \"Please. Not for my sake. Until I know who else would read it.\"",
          options: [
            {
              label: "Leave it out, as she asks.",
              id: "hide",
              replies: [
                "You nod. She lets out a breath you hadn't noticed she was holding.",
                "\"Thank you. This stays between the two of us. For now.\" She switches the tablet back on, and she's the director again. \"Good work. Go and see Hayes; he's been pacing all morning.\""
              ],
              clue: "Dr. Shaw asked you to leave the 2048 page out of your report, and you agreed. She didn't say why.",
              decision: "You left the 2048 page out of your report, as Dr. Shaw asked."
            },
            {
              label: "Put it in the report. Chronos should know.",
              id: "report",
              replies: [
                "\"Then put it in.\" Her voice is level, but her hand is flat on the desk, pressing down.",
                "\"I hope you never find out why I asked.\" She switches the tablet back on. \"Go and see Hayes. He's been pacing all morning.\""
              ],
              clue: "Dr. Shaw asked you to leave the 2048 page out of your report. You put it in anyway.",
              decision: "You reported the 2048 page, against Dr. Shaw's wish."
            }
          ]
        }
      ],
      repeatPages: (s) => [s.choice("debrief") === "report"
        ? "\"Your report's filed.\" She doesn't look up. \"All of it.\""
        : "\"Rest. There'll be another jump soon enough.\" She doesn't mention the page. Neither do you."],
      done: false
    },
    {
      // Hayes's question, after the mission: the uncomfortable one the whole game is built on.
      id: "hayes-question",
      speaker: "CHRONOS · PROFESSOR HAYES, ARCHIVIST",
      prompt: "TALK TO PROFESSOR HAYES",
      position: places.hayes.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      // After the Paris briefing (once you've heard this), his word about Paris takes over ("hayes-paris").
      available: (s) => s.has("jump-home") && !(s.has("paris-briefing") && s.has("hayes-question")),
      pages: (s) => [
        "Hayes looks up from his book. \"You're back. And the record has moved again; three of my books disagree with each other this morning.\"",
        ...(s.has("debrief") ? [] : ["\"Go and see Shaw first, if you haven't. She'll want it from you before she hears it from me.\""]),
        "\"May I ask you something nobody else here will? Those girls in the book. You saved some of them, or you tried to.\"",
        "\"Who decided they should be saved? You? Shaw? Or somebody who wrote a date on the last page of a book, a hundred and sixty years ago?\"",
        "He opens the old book in front of him again. \"I don't know the answer. I'd only like somebody in this building to be asking.\""
      ],
      repeatPages: () => ["\"Still thinking about it? Good. Keep thinking.\""],
      clue: "Professor Hayes: if you saved those girls, who decided they should be saved?",
      done: false
    },
    {
      // The timeline wall: always there at HQ. Touching it opens the card (see timeline.ts).
      id: "timeline",
      speaker: "CHRONOS · THE TIMELINE",
      prompt: "READ THE TIMELINE",
      position: places.timelineSpot,
      range: 1.8,
      markerHeight: 2.0,
      pages: (s) => [s.has("book-fate")
        ? "You touch the wall. The line from 1888 to 2048 lights up, and the records rearrange themselves around what you did."
        : "You touch the wall. One line, from 1888 to 2048. Nothing on it has changed yet."],
      repeatPages: () => ["The timeline wall lights up at your touch."],
      action: places.showTimeline,
      done: false
    },
    {
      // In 1888, after the mission: back to where you arrived, and Chronos brings you home.
      id: "jump-home",
      speaker: "WHITECHAPEL · WHERE YOU ARRIVED",
      prompt: "SIGNAL CHRONOS",
      position: places.arrivalSpot,
      range: 1.4,
      markerHeight: 1.6,
      available: (s) => s.has("book-fate"),
      pages: ["You stand on the stones where you arrived and press the stud inside your cuff. The fog around you turns cold, then bright."],
      repeatPages: () => ["You press the stud inside your cuff. The fog turns cold, then bright."],
      action: places.jumpHome,
      done: false
    },

    // ---- Whitechapel, 1888 ----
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
      repeatPages: (s) => afterMission("costermonger", s) ?? ["Apples! ...Oh, it's you. Him in the brown coat went to the Gazette, I told you."],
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
      available: (s) => !constableHasAddress(s), // while he has news for you, "constable-address" takes over
      repeatPages: (s) => afterMission("constable", s) ?? afterAda("constable", s) ?? ["Still here? Mind how you go."],
      done: false
    },
    {
      // Chapter three, police ending: the constable read Ada's statement, and gives you the house's address.
      id: "constable-address",
      speaker: "WHITECHAPEL · THE CONSTABLE",
      prompt: "TALK TO THE CONSTABLE",
      position: places.constable.position,
      range: 2.2,
      markerHeight: 2.9,
      turnToFace: places.constable,
      available: constableHasAddress,
      pages: (s) => [
        "\"You. A word.\" The constable steps out of the lamplight into a doorway, and lowers his voice.",
        "\"I took the girl's statement to the inspector myself. He read it, put it in his drawer and told me to forget it. Orders from above, he says.\"",
        ...(watcherSawYou(s) ? ["\"And a gentleman with a gold ring walked out of the station with a copy of it. Nobody stopped him.\""] : []),
        "\"I can't go into that house. Not without a warrant, and I'll never get one. But you're not police.\"",
        "\"Commercial Street. The servants' door, through the passage at the top of this street. The girl said it's never bolted till the last of them leaves.\"",
        "\"I'll keep my beat at the corner. If you shout, I'll hear.\""
      ],
      clue: "The constable: the inspector buried Ada's statement. The house is on Commercial Street; the servants' door, through the passage at the top of the street, isn't bolted till the last of them leaves.",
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
      repeatPages: (s) => afterMission("nell", s) ?? afterAda("nell", s) ?? ["If you find Ada, tell her Nell's keeping her place by the lamp."],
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
      // The way into the house on Commercial Street (chapter three). Chained until someone has told you the way in.
      id: "house-door",
      speaker: "THE TOP OF THE STREET · THE PASSAGE",
      prompt: "GO THROUGH TO COMMERCIAL STREET",
      position: new Vector3(places.passageGate.x, 0, places.passageGate.z - 0.7),
      range: 1.6,
      markerHeight: 2.45, // above the sign
      ready: hasWayIn,
      notReadyPages: (s) => s.has("ada")
        ? [
          "The gate in the barricade is chained. Beyond it, a dark passage runs through to Commercial Street.",
          "Somewhere along there is the house Ada spoke of. But which one, and which door? Someone must know the way in."
        ]
        : [
          "The gate in the barricade is chained. Beyond it, a dark passage runs through to Commercial Street.",
          "You've no business down there. Not tonight, anyway."
        ],
      pages: (s) => s.has("house-door") ? [] : [
        "The chain hangs loose. Beyond the gate, the passage is barely wider than your shoulders, black and dripping, and smells of drains.",
        "It comes out behind a tall house on Commercial Street. Every window is dark but one, right at the top.",
        s.has("constable-address")
          ? "Down three steps, the servants' door. You try the handle: not bolted, just as the girl said."
          : "Down three steps, the servants' door. The key turns stiffly, and the door gives."
      ],
      action: places.enterHouse,
      done: false
    },
    {
      id: "house-exit",
      speaker: "COMMERCIAL STREET · THE SERVANTS' DOOR",
      prompt: "GO BACK OUT TO THE STREET",
      position: places.houseExit,
      range: 1.0,
      markerHeight: 2.4,
      pages: [],
      action: places.leaveHouse,
      done: false
    },
    {
      // In the kitchen: a tray laid ready to go up. Seven glasses: six men at the table, and him at the head.
      id: "kitchen-tray",
      speaker: "COMMERCIAL STREET · THE KITCHEN TABLE",
      prompt: "LOOK AT THE TRAY",
      position: places.kitchenTray,
      range: 1.4,
      markerHeight: 1.3,
      pages: (s) => [
        "A silver tray, laid ready to go up: a decanter of port, and seven glasses polished till they shine.",
        "Six men at the table, Ada said. And him at the head of it. Seven.",
        "Tucked under the decanter is a card, printed with the circle and the line: \"The usual room. Half past eleven. The book will be read.\"",
        watcherSawYou(s)
          ? "The kitchen clock says twenty past. Overhead, a floorboard creaks. Someone is already up there."
          : "The kitchen clock says ten past eleven. The house is silent. You have a little time, not much."
      ],
      clue: "In the kitchen of the house on Commercial Street: a tray with seven glasses, and a card with THE LEGACY's mark: \"The usual room. Half past eleven. The book will be read.\"",
      repeatPages: () => ["Seven glasses. The usual room. Half past eleven."],
      done: false
    },
    {
      // In the kitchen: the bell board, with one bell that has no name, only the mark.
      id: "bell-board",
      speaker: "COMMERCIAL STREET · THE BELL BOARD",
      prompt: "LOOK AT THE BELLS",
      position: places.bellBoard,
      range: 1.5,
      markerHeight: 2.6,
      pages: [
        "A row of bells on curled springs, one for each room, so the servants know who is calling. Each has a painted label: DRAWING ROOM. DINING ROOM. STUDY. MASTER BEDROOM. LIBRARY.",
        "The last bell has no name. Just a circle crossed by a small line. Its wire runs up the wall and through the ceiling, towards the top of the house.",
        "As you watch, it gives one small shiver, and is still."
      ],
      clue: "The house's bell board: the last bell has no name, only THE LEGACY's mark. Its wire runs to the top of the house, up the back stairs.",
      repeatPages: () => ["The nameless bell. Still now."],
      done: false
    },
    {
      // Up the back stairs to the room at the top. The first time, the climb; after that, straight up.
      id: "back-stairs",
      speaker: "COMMERCIAL STREET · THE BACK STAIRS",
      prompt: "GO UP THE BACK STAIRS",
      position: places.backStairs,
      range: 1.0,
      markerHeight: 2.4,
      pages: (s) => s.has("back-stairs") ? [] : [
        "Behind the door, the back stairs: narrow, steep and black as a chimney. You climb by feel, one hand on the wall.",
        s.has("ada-key")
          ? "Ada's warning: the ninth stair creaks. You count them under your breath, and step over it."
          : "Halfway up, a stair groans under your foot. You freeze. Nothing stirs below, nothing above.",
        watcherSawYou(s)
          ? "At the very top, a door with the circle and the line painted on it. Candlelight shows underneath. Before you touch the handle, a mild voice inside says: \"Come in. It isn't locked.\""
          : "At the very top, a door with the circle and the line painted on it. Candlelight shows underneath, but not a sound."
      ],
      action: places.goUpToTopRoom,
      done: false
    },
    {
      id: "top-room-exit",
      speaker: "COMMERCIAL STREET · THE BACK STAIRS",
      prompt: "GO BACK DOWN TO THE KITCHEN",
      position: places.topRoomExit,
      range: 1.0,
      markerHeight: 2.3,
      // Once someone is coming up the stairs (you weren't seen, and you've read the book), that way is shut until
      // you've decided what to do with the book.
      ready: (s) => watcherSawYou(s) || !s.has("the-book") || s.has("book-fate"),
      notReadyPages: ["The footsteps are on the stairs below, slow and unhurried, and getting closer. Not that way. Not now."],
      pages: [],
      action: places.goDownToKitchen,
      done: false
    },
    {
      // Seen at the barge: THE LEGACY's man is waiting at the head of the table. The Observer.
      id: "observer",
      speaker: "THE ROOM AT THE TOP · THE GENTLEMAN",
      prompt: "TALK TO THE GENTLEMAN",
      position: places.observer.position,
      range: 2.2,
      markerHeight: 2.35,
      available: watcherSawYou,
      turnToFace: places.observer,
      pages: (s) => [
        "The gentleman from the quay: the dove-grey coat, the neat moustache, the ring. He stands at the head of the table, one hand resting on the high chair, as if he's been waiting a while and doesn't mind.",
        `"Do close the door. Draughty house." His voice is mild. ${
          s.has("ada-key") ? "\"Ada kept a key, I see. Careless of us.\""
          : s.has("pip-message") ? "\"Mr. Hale's message reached you, then. The river carries everything, in the end.\""
          : "\"Our honest constable gave you the address, I expect. There's always one.\""}`,
        "\"I'm not going to hurt you. We don't do that, not to people like you. It upsets things.\"",
        s.choice("ada") === "nell" ? "\"The match girl is with her friends. Let her stay there. A girl among the matches is very hard to find, and harder to care about.\""
          : s.choice("ada") === "hale" ? "\"Gravesend is pleasant in the spring. Mr. Hale's sister keeps a tidy house.\""
          : "\"Leman Street will look after her. We have friends at Leman Street.\"",
        "He studies you the way a man studies a clock that's keeping the wrong time. \"You weren't born yet, were you? Not for a long while.\"",
        "\"A man stood where you're standing once. Seventy-one, it would have been. Same questions. Same look about the eyes.\" He smiles. He looks no more than forty. \"I'm told I haven't changed.\"",
        "\"Read the book, if you like. It's what you came for. Then do with it whatever you think best. I'll remember what you choose.\" A small pause. \"I remember everything.\""
      ],
      clue: "THE LEGACY's man was waiting in the room at the top. He knew where Ada went, and said you \"weren't born yet\". He saw someone like you in 1871, and hasn't aged since.",
      repeatPages: (s) => [s.has("book-fate") ? "\"Goodnight. Mind the ninth stair.\""
        : s.has("the-book") ? "\"Well? I'm in no hurry. I never am.\""
        : "\"The book is at the foot of the table. Take your time. I have plenty.\""],
      done: false
    },
    {
      // In the room at the top: THE LEGACY's mark, in brass, behind the chair at the head of the table.
      id: "the-mark",
      speaker: "COMMERCIAL STREET · THE ROOM AT THE TOP",
      prompt: "LOOK AT THE MARK",
      position: places.theMark,
      range: 1.5,
      markerHeight: 2.5,
      pages: [
        "On the panelling behind the high chair: a circle crossed by a small line, inlaid in brass and polished till it glows in the candlelight.",
        "On the Gazette's plaque and the nameless bell downstairs, the mark was small and half hidden. Here it hangs in pride of place.",
        "Six chairs and the high one at the head. Seven blotters laid. And at the foot of the table, open on its stand, a heavy book."
      ],
      clue: "The room at the top of the house on Commercial Street: a long table, six chairs and a high chair at the head, under THE LEGACY's mark in brass. A book lies open on a stand at the foot of the table.",
      repeatPages: (s) => [watcherSawYou(s)
        ? "The mark gleams above him. He doesn't turn to look at it."
        : "The mark gleams over the empty chair at the head of the table."],
      done: false
    },
    {
      // THE LEGACY's book of names. Ada's own entry is written by what you did with her: the book changes when
      // you change history. The last page carries a date in 2048, the year you came from.
      id: "the-book",
      speaker: "THE ROOM AT THE TOP · THE BOOK OF NAMES",
      prompt: "READ THE BOOK",
      position: places.theBook,
      range: 1.2,
      markerHeight: 1.55,
      // If he's waiting at the head of the table, he speaks first.
      ready: (s) => !watcherSawYou(s) || s.has("observer"),
      notReadyPages: ["\"Manners, please,\" says the gentleman at the head of the table, without raising his voice. \"We haven't been introduced.\""],
      pages: (s) => [
        "A heavy book bound in dark red leather, the circle and the line stamped on its cover. Inside, page after page of names, all in the same careful hand.",
        "Girls, every one. A name, an age, a street, and a date. \"Lizzie Coombs, 14, Flower and Dean Street. 3rd March 1887.\" \"Hannah Pratt, 16, Dorset Street. 22nd August 1887.\" Beside each date, a small neat tick.",
        "You turn the pages. The ticks stop at tonight. The names don't. \"Rose Marlow, 13, Thrawl Street. 2nd February 1889.\" \"Esther Lane, 15, Hanbury Street. 30th June 1890.\" Dates that haven't happened yet.",
        ...adaEntry(s),
        ...(watcherSawYou(s)
          ? ["Under hers, the newest line of all, the ink not quite dry. No name. \"The stranger who asks after the missing. Watch. Do not touch. Not yet.\""]
          : []),
        s.choice("clerk") === "lie"
          ? "A note is tucked between the pages, in Pike's cramped hand: \"A reporter from The Star, asking after Hale. Gives his name as...\" The rest is torn away."
          : "A note is tucked between the pages, in Pike's cramped hand: \"A newcomer asking after Hale. An honest face. Harmless, I think.\" Someone has underlined \"I think\" twice.",
        "After that, the book is empty. Page after blank page. Except the last.",
        "On the last page, alone in the middle, in the same careful hand: \"1st January 2048.\" Nothing else, only the circle and the line beneath it.",
        "2048. The year you left. Nobody in 1888 should know it.",
        ...(watcherSawYou(s)
          ? ["You look up. He hasn't moved. He's watching you the way he watched the barges, patient and polite."]
          : ["Then, far below: a door. Footsteps on the back stairs, slow and unhurried. Coming up."])
      ],
      clue: (s) => `THE LEGACY's book of names: missing girls, with dates, and some of the dates haven't happened yet. ${ADA_ENTRY_CLUE[s.choice("ada") ?? ""] ?? ""} The last page says only "1st January 2048": the year you came from.`,
      repeatPages: (s) => [ADA_ENTRY_CLUE[s.choice("ada") ?? ""] ?? "Names and dates.", "And on the last page, alone: 1st January 2048."],
      available: (s) => !s.has("the-book"), // once read, "book-fate" takes over at the stand
      done: false
    },
    {
      // The last choice of the mission: what to do with the book. Seen: he lets you choose, and remembers.
      // Not seen: the footsteps reach the door, and you slip out past whoever comes in.
      id: "book-fate",
      speaker: "THE ROOM AT THE TOP · THE BOOK OF NAMES",
      prompt: "DECIDE WHAT TO DO WITH THE BOOK",
      position: places.theBook,
      range: 1.2,
      markerHeight: 1.55,
      available: (s) => s.has("the-book"),
      pages: (s) => {
        const seen = watcherSawYou(s);
        const goodnight = "He steps aside from the door. \"Goodnight.\"";
        const slipOut = "You blow out the candles and stand flat behind the door. It opens; a man steps in, cursing the dark. You slip round him and down the stairs.";
        return [{
          question: seen ? "He waits, hands folded. The book lies open in front of you." : "The footsteps are almost at the top. The book lies open in front of you.",
          options: [
            {
              label: "Take it: proof, for Hale and the newspapers.",
              id: "take",
              replies: seen
                ? ["You close the book and tuck it under your coat. He makes no move to stop you.", "\"Proof,\" he says. \"For Mr. Hale, and the newspapers. It's heavier than it looks. People will come for it.\"", goodnight]
                : ["You snap the book shut and push it under your coat. The footsteps reach the landing.", `${slipOut} The book is hard against your ribs.`],
              clue: "You took THE LEGACY's book of names: proof, for Hale and the newspapers. THE LEGACY will want it back.",
              decision: "You took THE LEGACY's book of names, as proof. They will hunt for it."
            },
            {
              label: "Tear out the names still to come, and leave the rest.",
              id: "tear",
              replies: seen
                ? ["You find the pages of names still to come, and tear them out cleanly. He watches, his head on one side.", "\"Those ones, then. Not the others.\" Something like interest crosses his face. \"Mercy is very particular, isn't it?\"", goodnight]
                : ["You rip out the pages of names still to come and push them inside your coat. The footsteps reach the landing.", `${slipOut} Behind you, someone finds the book and starts to shout.`],
              clue: "You tore the names still to come out of THE LEGACY's book, and left the rest.",
              decision: "You tore out the names still to come, and left THE LEGACY its book."
            },
            {
              label: "Burn it in the grate.",
              id: "burn",
              replies: seen
                ? ["You carry the book to the grate and push it into the coals. The leather blisters, and the pages curl and go.", "He watches it burn without a flicker. \"We've had books before,\" he says gently. \"We'll have books again.\"", goodnight]
                : ["You thrust the book into the grate. It catches with a soft roar. On the stairs, the footsteps break into a run.", "You're behind the door when it bursts open. A man rushes to the fire, beating at the flames with his bare hands, and you slip past him and down the stairs."],
              clue: "You burned THE LEGACY's book of names. Nobody can use it now, you included.",
              decision: "You burned THE LEGACY's book of names."
            }
          ]
        }];
      },
      action: places.afterBookFate,
      repeatPages: (s) => [({
        take: "The stand is empty. The book is under your coat.",
        tear: "The book lies open where you left it, a ragged edge where the last pages were.",
        burn: "The stand is empty. In the grate, a black curl of leather is still smoking."
      } as Record<string, string>)[s.choice("book-fate") ?? ""] ?? "The stand."],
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
      repeatPages: (s) => afterMission("clerk", s) ?? (s.choice("clerk") === "honest"
        ? ["Across the road, the lodging house. Top of the stairs. Go on, before I change my mind."]
        : ["I've told you: the Red Lion. Good evening, \"reporter\"."]),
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
      repeatPages: (s) => afterMission("barman", s) ?? (s.choice("clerk") === "honest"
        ? ["Mrs. Pell's, across from the Gazette. He'll be there."]
        : ["Mrs. Pell's, across from the Gazette. And you didn't hear it from me."]),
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
      available: (s) => !pipOffersHelp(s) && !pipHasMessage(s), // "mudlark-distract" / "pip-message" take over meanwhile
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
      // Chapter three, Hale ending: a lighterman brought Pip a message from Hale (and Ada) on the tide.
      id: "pip-message",
      speaker: "CUTTER'S WHARF · PIP, A MUDLARK",
      prompt: "TALK TO THE BOY",
      position: places.mudlark.position,
      range: 1.8,
      markerHeight: 1.9,
      turnToFace: places.mudlark,
      available: pipHasMessage,
      pages: (s) => [
        "\"Mister! Psst!\" Pip waves you over, very pleased with himself. \"Lighterman come up on the tide. Brung a message from your Mr. Hale. Paid me a whole sixpence to keep it for you.\"",
        "He shuts his eyes and recites it carefully: \"Ada says: the house on Commercial Street. Servants' door, through the passage at the top of the street. Key's under the boot scraper. Third stair from the top creaks.\"",
        ...(watcherSawYou(s) ? ["\"And Mr. Hale says: they know you've been to her. Go careful, and go tonight.\""] : ["\"And Mr. Hale says: go tonight, before they move it. Whatever it is.\""]),
        "\"And she says...\" He looks away, at the river. \"She says sorry she never said goodbye.\""
      ],
      clue: "Hale's message, through Pip: the house is on Commercial Street. The servants' door is through the passage at the top of the street, the key under the boot scraper. The third stair from the top creaks.",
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
      // After Ada, if you took her to Nell: she stands with Nell at the lamp in the street. The first time, she
      // gives you the key to the house on Commercial Street (chapter three's way in).
      id: "ada-key",
      speaker: "WHITECHAPEL · ADA FINCH",
      prompt: "TALK TO ADA",
      position: places.adaStreet.position,
      range: 1.8,
      markerHeight: 2.2,
      turnToFace: places.adaStreet,
      available: adaHasKey,
      pages: (s) => [
        "Ada has a shawl of Nell's round her shoulders and a tray of matches in her hands, like any other match girl.",
        "\"Nell's got me a place at her aunt's. Nobody looks for a match girl among match girls.\"",
        ...(watcherSawYou(s) ? ["She glances down the street towards the river. \"If he saw me... I'll be careful. I'm good at careful.\""] : []),
        "\"That house. On Commercial Street.\" She presses something cold into your hand: a heavy iron key. \"The servants' door, through the passage at the top of this street. I never gave it back.\"",
        "\"They meet late. If you want that book, go tonight, before they move it. And mind the third stair from the top. It creaks.\"",
        "\"Thank you, mister. I won't forget it.\""
      ],
      clue: "Ada gave you her key to the servants' door of the house on Commercial Street, through the passage at the top of the street. The third stair from the top creaks.",
      done: false
    },
    {
      // Ada at Nell's lamp, once she's given you the key.
      id: "ada-street",
      speaker: "WHITECHAPEL · ADA FINCH",
      prompt: "TALK TO ADA",
      position: places.adaStreet.position,
      range: 1.8,
      markerHeight: 2.2,
      turnToFace: places.adaStreet,
      available: (s) => s.choice("ada") === "nell" && s.has("ada-key"),
      pages: ["\"Go on. Tonight, before they move it. Third stair from the top.\""],
      repeatPages: () => ["\"Matches, mister? ...Only joking.\" She almost smiles. \"Go on. Tonight.\""],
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
