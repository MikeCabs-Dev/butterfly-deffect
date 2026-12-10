// The story content for the sixth mission, THE CRYSTAL (Prototype 1.14). Dr. Kade has studied the little crystal
// from Mr. Crane's watch: it's the same stuff as the heart of the Chronos ring, and nobody ever asked where that came
// from. Hayes's archive points to an observatory in the Alps, August 1905, and a scientist, Dr. Ilse Brandt, who grew
// crystals that "remembered light". Chapter one: the crystal at Chronos, the high meadow at Alpweg, three ways up the
// mountain, and Dr. Brandt among her crystals. All of it is the game's own story, with made-up people.
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable, StoryView } from "./interactions";
import type { Objective, Progress } from "./story";

export const CRYSTAL_MISSION_TITLE = "THE CRYSTAL";
export const ALPS_ARRIVED = "alps-arrived";               // marked when you first arrive in the Alps (main.ts)
export const OBSERVATORY_INSIDE = "observatory-inside";   // marked when you first go into the observatory (main.ts)
export const ALPS_DAWN = "alps-dawn";                     // (1.16) marked when you wait with Dr. Brandt for the dawn (main.ts)
export const ALPS_NIGHT = "alps-night";                   // (1.15) marked when you first come down to the meadow at night (main.ts)

const VILLAGE = ["station-master", "cheesemaker", "guide"];
const LOOKS = ["brandt-crystals", "brandt-board"];
const countP = (ids: string[], p: Progress) => ids.filter(id => p.finished.has(id)).length;
const count = (ids: string[], has: (id: string) => boolean) => ids.filter(has).length;
const ending = (s: StoryView) => s.choice("cellar-fate");   // how New York ended
const way = (s: StoryView) => s.choice("alps-way");
export const craneAtChronos = (s: StoryView) => ending(s) === "open"; // he stepped through the ring in 1925
// (1.15) Chapter two: night falls once chapter one is over (the meadow and the observatory change behind a fade).
export const alpsNight = (s: { has: (id: string) => boolean }) => s.has(CRYSTAL_CHAPTER_END);
const NIGHT_TALKS = ["imboden-night", "zurbriggen-night", "anni-night"];
const HUT_FINDS = ["hut-case", "hut-letter", "hut-coat"];
export const isHutFind = (id: string) => HUT_FINDS.includes(id);
export const hutFindsCount = (has: (id: string) => boolean) => count(HUT_FINDS, has);
export const vossAtObservatory = (s: StoryView) => count(HUT_FINDS, s.has) >= 3; // he's gone up the path by then
const fate = (s: StoryView) => s.choice("brandt-fate");
// (1.16) Chapter three: the dawn. Where crystal fourteen ends up: sold to Voss, or kept by Anni, or by Dr. Brandt.
export const alpsPhase = (s: { has: (id: string) => boolean }): "day" | "night" | "dawn" => s.has(ALPS_DAWN) ? "dawn" : alpsNight(s) ? "night" : "day";
const keeper = (s: StoryView) => fate(s) === "sell" ? "sell" : s.choice("brandt-dawn");
export const crystalKeeper = keeper;

export const CRYSTAL_OBJECTIVES: Objective[] = [
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Dr. Kade has sent for you. She's upstairs, with the crystal from Mr. Crane's watch.",
    isComplete: (p) => p.finished.has("crystal-kade")
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Ask Professor Hayes where the heart of the Chronos ring came from.",
    isComplete: (p) => p.finished.has("crystal-hayes")
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Step into the ring. The technician will set it for the Alps, August 1905.",
    isComplete: (p) => p.finished.has(ALPS_ARRIVED)
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: (p) => `The observatory is up on the mountain. Ask around: the station master, the cheese-maker, the guide (${countP(VILLAGE, p)} of 3).`,
    isComplete: (p) => countP(VILLAGE, p) >= 3 || p.finished.has("alps-way")
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Decide how you go up: at the funicular car, by the station.",
    isComplete: (p) => p.finished.has("alps-way")
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: (p) => `Inside the observatory. Look round first: the crystals, the blackboard (${countP(LOOKS, p)} of 2).`,
    isComplete: (p) => countP(LOOKS, p) >= 2
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Dr. Brandt is at her crystal bench. Talk to her.",
    isComplete: (p) => p.finished.has("brandt")
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Dr. Brandt has asked you back after dark, for the shooting stars. Go down to the village and wait for nightfall.",
    isComplete: (p) => p.finished.has(ALPS_NIGHT)
  },
  // ---- Chapter two (1.15): the night of the shooting stars ----
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: (p) => `Somebody came up on the last car. Ask around: Herr Imboden, Frau Zurbriggen, Anni (${countP(NIGHT_TALKS, p)} of 3).`,
    isComplete: (p) => countP(NIGHT_TALKS, p) >= 3
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: (p) => `The stranger is lodging in Frau Zurbriggen's hut, and he's out. Look through his things (${countP(HUT_FINDS, p)} of 3).`,
    isComplete: (p) => countP(HUT_FINDS, p) >= 3
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "He's gone up the mountain in the dark. Take the car up to the observatory, and find him.",
    isComplete: (p) => p.finished.has("voss")
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Dr. Brandt has to decide about crystal fourteen. Talk to her.",
    isComplete: (p) => p.finished.has("brandt-fate")
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Dr. Brandt wants to try the door at first light. Wait with her for the dawn.",
    isComplete: (p) => p.finished.has(ALPS_DAWN)
  },
  // ---- Chapter three (1.16): the dawn ----
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Sunrise. Watch the crystals as the first light comes through the slit in the dome.",
    isComplete: (p) => p.finished.has("dawn-crystals")
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Talk to Dr. Brandt, one last time.",
    isComplete: (p) => p.finished.has("brandt-dawn")
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "Go home to Chronos, and ask Professor Hayes to show you the bill of sale again.",
    isComplete: (p) => p.finished.has("crystal-hayes-end")
  },
  {
    mission: CRYSTAL_MISSION_TITLE,
    text: "THE CRYSTAL is over. Read the timeline wall. Then go upstairs: Dr. Kade has found something new in the logs from the dawn on the Sonnhorn.",
    isComplete: (p) => p.finished.has("rome-kade") // (1.17) THE IDES carries on from here
  }
];

// The end of chapter one: you meet Dr. Brandt.
export const CRYSTAL_CHAPTER_END = "crystal-chapter-1-end";
export const CRYSTAL_CHAPTER_END_TITLE = "END OF CHAPTER ONE";
export const crystalChapterComplete = (has: (id: string) => boolean) => has("brandt");
export function crystalChapterEndText(s: StoryView): string {
  const how = ({
    crate: "You went up the mountain in the funicular with Frau Zurbriggen's crate of cheese on your knees, as the delivery.",
    letter: "You went up the mountain in the funicular, first class, on a letter of introduction from a professor who won't be born for another eighty years.",
    path: "You went up the mountain the hard way, by the climbers' path, with Anni and her rope."
  } as Record<string, string>)[way(s) ?? ""] ?? "";
  return "The heart of the Chronos ring is a crystal, and the first of its kind was grown in 1905, in an observatory on the Sonnhorn, by Dr. Ilse Brandt. " +
    how + " She has a crystal that answers another one, and a circle with a line through it on her blackboard. She doesn't know what it means yet. You do.";
}
export function crystalDecisions(s: StoryView): string[] {
  return [({
    crate: "You went up to the observatory as the cheese delivery.",
    letter: "You went up to the observatory with Hayes's letter of introduction.",
    path: "You climbed up to the observatory by the climbers' path."
  } as Record<string, string>)[way(s) ?? ""] ?? ""].filter(Boolean);
}
export function alpsArrivalNote(s: StoryView): string {
  if (alpsNight(s)) return "Night on the mountain. Stars like spilt salt over the peaks, and every few seconds one of them falls. Up on the Sonnhorn, the dome is glowing blue.";
  return s.has(ALPS_ARRIVED)
    ? "Sun, cowbells, the smell of hay. The observatory's white dome, high on the mountain."
    : "Sunlight, so bright after New York that you have to shut your eyes. Cowbells. A meadow full of flowers, a little red railway car waiting by a wooden station, and high up on the mountain, a small white dome.";
}

// (1.15) The end of chapter two: what Dr. Brandt does about Herr Voss and crystal fourteen.
export const CRYSTAL_CHAPTER_TWO_END = "crystal-chapter-2-end";
export const CRYSTAL_CHAPTER_TWO_END_TITLE = "END OF CHAPTER TWO";
export const crystalChapterTwoComplete = (has: (id: string) => boolean) => has("brandt-fate");
const FATE_TEXT: Record<string, string> = {
  truth: "You told her everything: where you come from, what her crystals become, and who Herr Voss really works for. She listened to all of it without a word, and then she locked number fourteen in her desk and asked him to leave. He went, politely. He said he would be back.",
  letter: "You put his own letter in front of her, and said nothing about yourself. She read it twice, and asked him to leave. He went, politely, and said he would be back. She never asked how you came by it, and you never said.",
  sell: "You told her to sell him number fourteen and keep the rest safe. She did. He paid in gold, wrapped the crystal in velvet, and went down the path with his lantern. Now THE LEGACY has a crystal that remembers light."
};
export function crystalChapterTwoEndText(s: StoryView): string {
  return "On the night of the shooting stars, a gentleman from Berlin came up the Sonnhorn for Dr. Brandt's crystal number fourteen. His case had THE LEGACY's mark on the lock, and his letter came from a society in Berlin that wants her crystals, and doesn't want her told why. " + (FATE_TEXT[fate(s) ?? ""] ?? "");
}
export function crystalChapterTwoDecisions(s: StoryView): string[] {
  return [({
    truth: "You told Dr. Brandt the truth about yourself and about Herr Voss.",
    letter: "You showed Dr. Brandt Herr Voss's letter, and kept your own secret.",
    sell: "You told Dr. Brandt to sell crystal fourteen to Herr Voss."
  } as Record<string, string>)[fate(s) ?? ""] ?? ""].filter(Boolean);
}

// (1.16) The end of THE CRYSTAL: where crystal fourteen went, and what the bill of sale at Chronos says now.
export const CRYSTAL_MISSION_END = "crystal-mission-end";
export const CRYSTAL_MISSION_END_TITLE = "THE CRYSTAL · MISSION COMPLETE";
export const crystalMissionComplete = (has: (id: string) => boolean) => has("crystal-hayes-end");
const ENDINGS: Record<string, string> = {
  anni: "Dr. Brandt gave crystal fourteen to Anni, and Anni kept it for seventy years in a cheese box under her bed, and her grandchildren kept it after her. In 2031 her family sold it to Chronos. The heart of the Chronos ring was kept safe on a mountain by a girl who counted shooting stars.",
  brandt: "Dr. Brandt kept crystal fourteen herself, published nothing, and never let it out of her sight. In 2031 the Brandt family sold it to Chronos. The heart of the Chronos ring came from the woman who grew it, and she knew exactly what it would become.",
  sell: "Herr Voss took crystal fourteen down the mountain in velvet. In 2031 Chronos bought the heart of its ring from a lawyer in Zürich, acting for a Swiss estate, and in the small print, for the Gesellschaft des Erbes, Berlin. The heart of the Chronos ring was sold to Chronos by THE LEGACY."
};
export function crystalMissionEndText(s: StoryView): string {
  return "Somebody showed Chronos how to build its ring, Mr. Crane said. Now you know where its heart came from: a crystal grown in 1905 on the Sonnhorn, that answered across a room, and across a hundred and twenty-six years. " + (ENDINGS[keeper(s) ?? ""] ?? "") + " And in Berlin, a society with a circle and a line for a mark is still waiting.";
}
export function crystalMissionDecisions(s: StoryView): string[] {
  return [
    ...crystalDecisions(s),
    ...crystalChapterTwoDecisions(s),
    ({ anni: "Dr. Brandt gave crystal fourteen to Anni to keep.", brandt: "Dr. Brandt kept crystal fourteen herself." } as Record<string, string>)[s.choice("brandt-dawn") ?? ""] ?? ""
  ].filter(Boolean);
}

// What the story needs from the world (filled in by main.ts).
export type CrystalPlaces = {
  kade: TransformNode;
  hayes: TransformNode;
  craneHQ: TransformNode;
  alpsArrival: Vector3;
  jumpHome: () => void;
  stationMaster: TransformNode;
  cheesemaker: TransformNode;
  guide: TransformNode;
  car: Vector3;
  goUp: () => void;
  observatoryExit: Vector3;
  goDown: () => void;
  brandt: TransformNode;
  crystals: Vector3;
  board: Vector3;
  // (1.15) Chapter two
  hutDoor: Vector3;
  enterHut: () => void;
  hutExit: Vector3;
  leaveHut: () => void;
  hutCase: Vector3;
  hutLetter: Vector3;
  hutCoat: Vector3;
  voss: TransformNode;
  waitForDawn: () => void; // (1.16)
};

export function createCrystalInteractables(places: CrystalPlaces): Interactable[] {
  return [
    // ---- Chronos, 2048: the crystal ----
    {
      id: "crystal-kade",
      speaker: "CHRONOS · DR. KADE, RESEARCH",
      prompt: "TALK TO DR. KADE",
      position: places.kade.position,
      range: 2.4,
      markerHeight: 2.6,
      turnToFace: places.kade,
      available: (s) => s.has("crane-debrief") && !s.has("crystal-hayes-end"), // (1.17) Rome takes over
      pages: (s) => [
        ({
          cut: "Kade has a little crystal under a glass on her desk, no bigger than a fingernail. \"Hayes's archive kept it, in a sealed box marked GOLDEN HOUR, CELLAR. It's been sitting there for a hundred and twenty-three years.\"",
          open: "Kade has a little crystal under a glass on her desk, no bigger than a fingernail. \"Your Mr. Crane handed it over. He made me promise you'd come and talk to him. He's downstairs, by the windows, drinking our tea and complaining about it.\"",
          hale: "Kade has a little crystal under a glass on her desk, no bigger than a fingernail. \"Out of the watch Miss Hale threw onto the pad. I had to break the watch to get it. Hayes still isn't speaking to me.\""
        } as Record<string, string>)[ending(s) ?? ""] ?? "Kade has a little crystal under a glass on her desk, no bigger than a fingernail.",
        "\"I've had it under every instrument we own.\" She taps the glass. \"It isn't from 1925. It isn't from anywhere. It's the same stuff as the heart of our ring. Exactly the same. Down to the flaws.\"",
        "\"And here's the thing nobody here ever asked: where did the heart of our ring come from?\" She sits back. \"Chronos bought it. In 2031. Nobody ever asked who from. Ask Hayes. He keeps everything.\""
      ],
      repeatPages: () => ["\"The same stuff as our ring,\" says Kade. \"Down to the flaws. Ask Hayes.\""],
      clue: "Dr. Kade: the crystal from Mr. Crane's watch is the same stuff as the heart of the Chronos ring, down to the flaws. Chronos bought the ring's heart in 2031, and never asked who from.",
      done: false
    },
    {
      id: "crane-hq",
      speaker: "CHRONOS · MR. CRANE, A GUEST",
      prompt: "TALK TO MR. CRANE",
      position: places.craneHQ.position,
      range: 2.2,
      markerHeight: 2.7,
      turnToFace: places.craneHQ,
      available: craneAtChronos,
      pages: [
        "Mr. Crane is standing at the windows with a cup of tea, looking out at London in 2048 like a boy at a fair. \"Everything is so clean,\" he says. \"And the tea is terrible. I didn't think anything could be both.\"",
        "\"Your Dr. Kade has my crystal. I gave it to her on one condition: that she'd tell you where it really came from, when she finds out.\" He smiles. \"I think I know. I think I've always known. We didn't invent the ring, you see. Somebody showed us how.\"",
        "\"Go and find out who. And when you do,\" he says, turning back to the window, \"come and tell an old man.\""
      ],
      repeatPages: () => ["\"Terrible tea,\" says Mr. Crane happily, and drinks it."],
      clue: "Mr. Crane, at Chronos: THE LEGACY didn't invent the ring. Somebody showed them how.",
      done: false
    },
    {
      id: "crystal-hayes",
      speaker: "CHRONOS · PROFESSOR HAYES",
      prompt: "ASK HAYES ABOUT THE RING'S HEART",
      position: places.hayes.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("crystal-kade") && !s.has("brandt-dawn"),
      pages: [
        "\"Where the heart came from.\" Hayes doesn't go to a drawer this time. He goes to a locked cabinet, and it takes him three keys. \"I've been waiting forty years for somebody to ask me that.\"",
        "A bill of sale, 2031: one crystal, from the estate of a family in Switzerland. And with it, an old glass photograph: a white dome on a mountain, and a woman in a long white coat holding up something that shines. On the back: Dr. I. Brandt, Sonnhorn Observatory, August 1905.",
        "\"She grew crystals that remembered light,\" says Hayes. \"Put light in, and days later, light came out. Nobody believed her. She published nothing after 1905.\" He looks at the photograph. \"Nothing at all.\"",
        "He hands you an envelope. \"A letter of introduction, from a professor at a London university that will let me pretend for a day. Paper, ink and spelling all from 1905.\" He almost smiles. \"In case the front door is easier than the back, for once.\""
      ],
      repeatPages: () => ["\"Dr. Brandt, the Sonnhorn, August 1905,\" says Hayes. \"Take the letter.\""],
      clue: "Professor Hayes: Chronos bought the heart of its ring in 2031 from a Swiss family's estate. It was grown in 1905 at the Sonnhorn Observatory by Dr. Ilse Brandt, who published nothing after that summer. Hayes has written you a letter of introduction.",
      done: false
    },

    // ---- The Alps, August 1905: the meadow at Alpweg ----
    {
      id: "alps-home",
      speaker: "THE ALPS · WHERE YOU ARRIVED",
      prompt: "SIGNAL CHRONOS",
      position: places.alpsArrival,
      range: 1.4,
      markerHeight: 1.6,
      pages: (s) => [s.choice("crane-gift") === "stud"
        ? "You stand where you arrived, and wait among the flowers. You still have no stud. It takes the technician a long time to find you, and the cows come to watch. Then everything is bright."
        : "You stand where you arrived and press the stud inside your cuff. The cowbells fade, and then everything is bright."],
      repeatPages: () => ["The cowbells, then bright light."],
      action: places.jumpHome,
      done: false
    },
    {
      id: "station-master",
      available: (s) => !alpsNight(s),
      speaker: "ALPWEG · HERR IMBODEN, STATION MASTER",
      prompt: "TALK TO THE STATION MASTER",
      position: places.stationMaster.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.stationMaster,
      pages: [
        "\"Grüezi.\" The station master has a beard like a haystack and a watch on a chain, and he looks at you over both. \"Imboden. You want the car up the Sonnhorn. Everybody wants the car up the Sonnhorn, and nobody may have it.\"",
        "\"The car goes up twice a day for the Herr Doktor. Her supplies, her post, her coal. Passengers only with a letter.\" He taps the watch. \"She does not like visitors. Last month a man from Zürich went up without one, and came down the same car, very fast.\""
      ],
      repeatPages: () => ["\"Supplies, post, coal,\" says Herr Imboden. \"Passengers with a letter.\""],
      clue: "Herr Imboden, the station master: the funicular goes up to the observatory twice a day with Dr. Brandt's supplies. Passengers only with a letter.",
      done: false
    },
    {
      id: "cheesemaker",
      available: (s) => !alpsNight(s),
      speaker: "ALPWEG · FRAU ZURBRIGGEN",
      prompt: "TALK TO THE CHEESE-MAKER",
      position: places.cheesemaker.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.cheesemaker,
      pages: [
        "A broad woman in a red apron is turning cheeses on the bench as if each one had personally let her down. \"Zurbriggen. You are not from here. Your boots are too clean.\"",
        "\"The Herr Doktor up there buys my cheese every week, and every week I carry it to the car myself, because Imboden's boy drops things.\" She looks you up and down. \"You have strong arms. You could carry it. Nobody asks the cheese who it is.\"",
        "\"She is a good woman, the Doktor. Strange. At night her dome glows blue, and the cows will not go near it.\""
      ],
      repeatPages: () => ["\"Nobody asks the cheese who it is,\" says Frau Zurbriggen."],
      clue: "Frau Zurbriggen, the cheese-maker, sends a crate up to the observatory every week. At night, she says, the dome glows blue, and the cows won't go near it.",
      done: false
    },
    {
      id: "guide",
      available: (s) => !alpsNight(s),
      speaker: "ALPWEG · ANNI, A GUIDE",
      prompt: "TALK TO THE GUIDE",
      position: places.guide.position,
      range: 2.2,
      markerHeight: 2.4,
      turnToFace: places.guide,
      pages: [
        "A girl of about seventeen with a coil of rope over her shoulder is sitting on the fence by the signpost, eating an apple. \"Anni. Guide. Best on the mountain, and the cheapest, because nobody believes a girl.\"",
        "\"The path goes up behind the station. Two hours, if you are fast. Three, if you are you.\" She grins. \"It comes out at the back of the observatory, by the coal door. The Doktor never locks it. She says the mountain is lock enough.\""
      ],
      repeatPages: () => ["\"Two hours,\" says Anni. \"Three, if you are you.\""],
      clue: "Anni, the guide: the climbers' path takes two hours and comes out at the observatory's coal door, which is never locked.",
      done: false
    },
    {
      id: "alps-way",
      speaker: "ALPWEG · THE FUNICULAR",
      prompt: "GO UP THE MOUNTAIN",
      position: places.car,
      range: 1.4,
      markerHeight: 2.6,
      available: (s) => count(VILLAGE, s.has) >= 3,
      pages: [
        {
          question: "The little red car waits on its track, and the white dome waits at the top. How do you go up?",
          options: [
            {
              label: "Carry Frau Zurbriggen's cheese up, as the delivery.",
              id: "crate",
              replies: ["Frau Zurbriggen puts a crate in your arms that weighs as much as a calf. \"Careful,\" she says. Herr Imboden doesn't even look at you: he looks at the cheese, and nods it aboard. The car jerks, and climbs, and the meadow drops away below you."],
              decision: "You went up to the observatory as the cheese delivery."
            },
            {
              label: "Show Herr Imboden Professor Hayes's letter.",
              id: "letter",
              replies: ["Herr Imboden reads the letter twice, holds it up to the sun, and reads it a third time. \"London,\" he says, impressed despite himself, and opens the car's door for you with a little bow. The car jerks, and climbs, and the meadow drops away below you."],
              decision: "You went up to the observatory with Hayes's letter of introduction."
            },
            {
              label: "Go up the climbers' path with Anni.",
              id: "path",
              replies: ["Anni throws away her apple core and the rope over her shoulder. It takes two hours and fifty minutes. \"I told you,\" she says at the top, not even out of breath, and points you at a small black door in the back of the white dome."],
              decision: "You climbed up to the observatory by the climbers' path."
            }
          ]
        }
      ],
      repeatPages: () => ["Up to the observatory again."],
      action: places.goUp,
      done: false
    },

    // ---- The Sonnhorn Observatory ----
    {
      id: "observatory-exit",
      speaker: "THE OBSERVATORY · THE DOOR",
      prompt: "GO DOWN TO THE VILLAGE",
      position: places.observatoryExit,
      range: 1.2,
      markerHeight: 2.3,
      pages: ["Out, and down the mountain in the little red car, rattling, with the whole valley spread out below you."],
      repeatPages: () => ["Down to the village."],
      action: places.goDown,
      done: false
    },
    {
      id: "brandt-crystals",
      speaker: "THE OBSERVATORY · THE CRYSTALS",
      prompt: "LOOK AT THE CRYSTALS",
      available: (s) => !s.has(ALPS_DAWN),
      position: places.crystals,
      range: 1.3,
      markerHeight: 1.6,
      pages: [
        "Rows of crystals growing in shallow dishes along the bench, clear as ice, some no bigger than a grain of rice, some as long as your finger. Every one of them is glowing, very faintly, blue, in broad daylight.",
        "There's a label on each dish in a neat hand, with a date and a time. Exposed to sunlight, 3 Aug., 4 min. Still glowing, 11 Aug. You look at the little crystal at the end of the row, and you know it. You saw one exactly like it in a watch in New York."
      ],
      repeatPages: () => ["The crystals, glowing blue in the daylight."],
      clue: "Dr. Brandt's crystals glow for days after a few minutes in the sun. The smallest is exactly like the one in Mr. Crane's watch.",
      done: false
    },
    {
      id: "brandt-board",
      speaker: "THE OBSERVATORY · THE BLACKBOARD",
      prompt: "LOOK AT THE BLACKBOARD",
      position: places.board,
      range: 1.4,
      markerHeight: 2.4,
      pages: [
        "Sums in chalk, and dates, and one line underlined: Aug. 11: no. 14 answered no. 9. And under it, with a question mark: a door?",
        "In the corner of the board, drawn big and careful, and drawn more than once: a circle, crossed by a small line. THE LEGACY's mark. Here, it isn't a badge. It's a diagram."
      ],
      repeatPages: () => ["A door? And the circle, crossed by a line."],
      clue: "On Dr. Brandt's blackboard: crystal 14 \"answered\" crystal 9, and \"a door?\". And THE LEGACY's mark, the circle and the line, drawn as a diagram.",
      done: false
    },
    {
      id: "brandt",
      speaker: "THE OBSERVATORY · DR. ILSE BRANDT",
      prompt: "TALK TO DR. BRANDT",
      position: places.brandt.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.brandt,
      available: (s) => count(LOOKS, s.has) >= 2 && !s.has(ALPS_NIGHT),
      pages: (s) => [
        ({
          crate: "\"The cheese! Put it anywhere, there, on the telescope if you like.\" The woman in the long white coat turns round from her bench. \"You're not Frau Zurbriggen's nephew. He's shorter, and he always drops it.\"",
          letter: "\"A letter from London.\" The woman in the long white coat reads it, and reads the signature twice. \"Professor Hayes. I don't know a Professor Hayes.\" She folds it carefully. \"Yet. Something tells me I will.\"",
          path: "\"Through the coal door! Nobody comes in through the coal door but Anni and the coal.\" The woman in the long white coat turns round from her bench, delighted. \"You must want to see me very much.\""
        } as Record<string, string>)[way(s) ?? ""] ?? "The woman in the long white coat turns round from her bench.",
        "\"Ilse Brandt.\" She shakes your hand, and doesn't let go at once. She's looking at your wrist, where the stud is, or was. \"How strange. My crystals have been glowing brighter since this morning. All of them. As if something had arrived.\"",
        "She picks up the crystal at the end of the row. \"This is number fourteen. Last week I shone a lamp on number nine, on the other side of the room, and fourteen lit up. Nothing touching them. Nothing between them. As if one had called, and the other answered.\"",
        "\"A door,\" she says softly, and looks at the circle on her blackboard. \"Two crystals, and a door between them. I don't know what it means yet.\" She looks back at you, and smiles. \"But I think you do. I think you've come from a long way off to tell me. Haven't you?\"",
        "Before you can answer, she shakes her head. \"No. Not now. Come back tonight, after dark. It's the night of the shooting stars, and I want to try something with number fourteen. Then you can tell me.\""
      ],
      repeatPages: () => ["\"Come back after dark,\" says Dr. Brandt. \"The shooting stars. Then you can tell me.\""],
      clue: "Dr. Ilse Brandt: her crystal no. 14 lit up when she shone a light on no. 9, with nothing between them. \"A door.\" Her crystals have glowed brighter since you arrived.",
      done: false
    },

    // ---- (1.15) Chapter two: the night of the shooting stars ----
    {
      id: "imboden-night",
      speaker: "ALPWEG · HERR IMBODEN, STATION MASTER",
      prompt: "TALK TO THE STATION MASTER",
      position: places.stationMaster.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.stationMaster,
      available: alpsNight,
      pages: [
        "Herr Imboden is lighting the platform lantern, and grumbling at it. \"The last car brought one passenger. A gentleman from Berlin. Grey coat, grey hat, and a case so heavy I had to help him with it.\"",
        "\"He asked for the lady with the crystals. Paid me in gold, first class, and didn't want change.\" He blows out the match. \"I don't like gold in my hand at night. It's never honest.\""
      ],
      repeatPages: () => ["\"A gentleman from Berlin,\" says Herr Imboden. \"Paid in gold.\""],
      clue: "Herr Imboden: a gentleman from Berlin, in a grey coat and hat, came up on the last car with a heavy case, asking for Dr. Brandt. He paid in gold.",
      done: false
    },
    {
      id: "zurbriggen-night",
      speaker: "ALPWEG · FRAU ZURBRIGGEN",
      prompt: "TALK TO THE CHEESE-MAKER",
      position: places.cheesemaker.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.cheesemaker,
      available: alpsNight,
      pages: [
        "Frau Zurbriggen is sitting on her bench in the dark with a pipe, which surprises you, and doesn't surprise her. \"The Berliner has taken my bed for the night. He paid three times what it's worth, without asking. People who don't ask the price are buying something else.\"",
        "\"He went out an hour ago with a lantern, up the climbers' path. In the dark. His case is in there, by the bed.\" She puffs. \"The door isn't locked. I'm going to sit here and look at the stars, and I won't see a thing.\""
      ],
      repeatPages: () => ["\"I'm looking at the stars,\" says Frau Zurbriggen. \"I don't see a thing.\""],
      clue: "Frau Zurbriggen: the Berliner has taken the bed in her hut, and went out up the climbers' path with a lantern. His case is in the hut, and the door isn't locked.",
      done: false
    },
    {
      id: "anni-night",
      speaker: "ALPWEG · ANNI, A GUIDE",
      prompt: "TALK TO THE GUIDE",
      position: places.guide.position,
      range: 2.2,
      markerHeight: 2.4,
      turnToFace: places.guide,
      available: alpsNight,
      pages: [
        "Anni is lying on her back on the fence rail, counting shooting stars. \"Forty-one. He asked me the way up, the Berliner. In the dark! I said, two hours and fifty minutes, and in the dark you'll break your neck. He paid me to tell him, and paid me again not to come.\"",
        "She sits up. \"He had no rope. But he had a little watch that glowed, like the Doktor's crystals. He kept looking at it, not at the path.\" She lies back down. \"Forty-two.\""
      ],
      repeatPages: () => ["\"Forty-three,\" says Anni, to the sky."],
      clue: "Anni: the Berliner went up the climbers' path in the dark, without a rope, looking at a little watch that glowed like Dr. Brandt's crystals.",
      done: false
    },
    {
      id: "hut-door",
      speaker: "ALPWEG · THE CHEESE HUT",
      prompt: "GO INTO THE HUT",
      position: places.hutDoor,
      range: 1.3,
      markerHeight: 2.3,
      available: (s) => s.has("zurbriggen-night"),
      pages: [],
      action: places.enterHut,
      done: false
    },
    {
      id: "hut-exit",
      speaker: "THE CHEESE HUT · THE DOOR",
      prompt: "GO OUT",
      position: places.hutExit,
      range: 1.2,
      markerHeight: 2.0,
      pages: [],
      action: places.leaveHut,
      done: false
    },
    {
      id: "hut-case",
      speaker: "THE CHEESE HUT · THE STRANGER'S CASE",
      prompt: "LOOK AT THE CASE",
      position: places.hutCase,
      range: 1.2,
      markerHeight: 1.2,
      pages: [
        "A heavy leather case, locked, with brass corners. Stamped into the leather beside the lock, small and neat: a circle, crossed by a little line.",
        "The hinge has a gap you can see through, if you hold the candle close. Velvet inside, cut into slots, twelve of them, each the size of a finger. Made to carry crystals. All twelve are empty."
      ],
      repeatPages: () => ["THE LEGACY's mark on the lock, and twelve empty velvet slots."],
      clue: "The stranger's case has THE LEGACY's mark by the lock, and inside it twelve empty velvet slots, made to carry crystals.",
      done: false
    },
    {
      id: "hut-letter",
      speaker: "THE CHEESE HUT · A LETTER ON THE TABLE",
      prompt: "READ THE LETTER",
      position: places.hutLetter,
      range: 1.2,
      markerHeight: 1.4,
      pages: [
        "A typed letter, folded in three, under the candlestick. The letterhead is a circle crossed by a line, and under it, in small capitals: GESELLSCHAFT DES ERBES, BERLIN. The Society of the Legacy.",
        "\"Herr Voss. Specimen no. 14 is to be obtained by any means. The lady is not to be harmed, and not to be told why. The rest of her work is of no further interest, and may be destroyed.\" No signature. Just the mark again, in ink, at the bottom."
      ],
      repeatPages: () => ["\"Specimen no. 14 is to be obtained by any means.\""],
      clue: "A letter to Herr Voss from the Society of the Legacy, Berlin: get crystal no. 14 by any means; Dr. Brandt is not to be harmed or told why; the rest of her work may be destroyed.",
      done: false
    },
    {
      id: "hut-coat",
      speaker: "THE CHEESE HUT · A COAT ON A HOOK",
      prompt: "LOOK IN THE COAT",
      position: places.hutCoat,
      range: 1.2,
      markerHeight: 1.8,
      pages: [
        "A spare grey coat, good wool, on the hook by the bed. In one pocket: a railway ticket, Berlin to Interlaken, and a calling card: VOSS. Nothing else on it. No first name, no firm.",
        "In the other pocket, wrapped in a handkerchief: a glass photograph. A white dome on a mountain, and a woman in a long white coat holding up something that shines. You've seen it before. Professor Hayes has the same photograph, in a locked cabinet, in 2048."
      ],
      repeatPages: () => ["VOSS. And the same photograph as Hayes's."],
      clue: "In the stranger's coat: a ticket from Berlin, a calling card that says only VOSS, and a glass photograph of Dr. Brandt, the same one Hayes keeps at Chronos.",
      done: false
    },
    {
      id: "voss",
      speaker: "THE OBSERVATORY · THE GENTLEMAN FROM BERLIN",
      prompt: "TALK TO THE GENTLEMAN",
      position: places.voss.position,
      range: 2.2,
      markerHeight: 2.7,
      turnToFace: places.voss,
      available: vossAtObservatory,
      pages: [
        "A tall, thin man in a grey coat is holding crystal number fourteen up to the lamp, very gently, the way you'd hold a bird. There's mud to his knees, and no rope. \"Voss,\" he says, without turning round. \"I represent a firm in Berlin with an interest in light.\"",
        "Then he does turn round, and looks at you, and at your wrist. \"Ah. And you represent a firm in London with an interest in time.\" He smiles. \"You're early. By about a hundred and twenty-six years.\"",
        "\"Don't worry. I haven't told her, and I won't. We're not so different, you and I. We both want the same little stone.\" He puts number fourteen back in its dish, exactly where it was. \"And in the end, one of us always gets it. Ask your Professor Hayes who he bought his from.\""
      ],
      repeatPages: () => ["\"One of us always gets it,\" says Herr Voss, and smiles."],
      clue: "Herr Voss, at the observatory, knows you're from Chronos. He wants crystal no. 14, and says one side or the other always gets it in the end: \"Ask your Professor Hayes who he bought his from.\"",
      done: false
    },
    {
      id: "brandt-fate",
      speaker: "THE OBSERVATORY · DR. ILSE BRANDT",
      prompt: "TALK TO DR. BRANDT",
      position: places.brandt.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.brandt,
      available: (s) => s.has(ALPS_NIGHT) && !s.has(CRYSTAL_CHAPTER_TWO_END),
      ready: (s) => s.has("voss"),
      notReadyPages: (s) => [vossAtObservatory(s)
        ? "Dr. Brandt glances at the man in grey by the bench, and then at you, and says nothing at all. Whatever this is, she's waiting for you to talk to him first."
        : "Dr. Brandt is at the telescope, with the slit open and the sky pouring in. \"You came! The shooting stars are at their best near midnight. Number fourteen is ready.\" She glances at the door. \"I've a visitor coming, too. A gentleman from Berlin wrote to me. He wants to buy.\""],
      pages: [
        "When Herr Voss steps out onto the gallery to look at the stars, Dr. Brandt takes your arm. \"He's offered me more than this observatory is worth. For one crystal. Number fourteen.\" She's very pale. \"Nobody has ever wanted anything I made. And now I'm afraid.\"",
        {
          question: "\"You know something about him. I can see it. Tell me what to do.\"",
          options: [
            {
              label: "Tell her the truth: where you're from, and who he works for.",
              id: "truth",
              replies: ["You tell her everything: the year you come from, the ring her crystal will become, THE LEGACY and its mark. She listens without a word. Then she takes number fourteen out of its dish, locks it in her desk, and puts the key on a string round her neck. \"Herr Voss,\" she calls. \"I'm afraid it isn't for sale.\""],
              decision: "You told Dr. Brandt the truth about yourself and about Herr Voss."
            },
            {
              label: "Show her the letter from his case, and say nothing about yourself.",
              id: "letter",
              replies: ["You give her the letter. She reads it twice: \"may be destroyed.\" Then she folds it, very small, and puts it in her pocket. \"Herr Voss,\" she calls. \"I'm afraid it isn't for sale.\" She never asks how you came by it."],
              decision: "You showed Dr. Brandt Herr Voss's letter, and kept your own secret."
            },
            {
              label: "Tell her to sell him number fourteen, and keep the rest safe.",
              id: "sell",
              replies: ["\"One crystal,\" you say, \"for all the others.\" She closes her eyes, and nods. Herr Voss pays in gold, counts it twice onto her desk, and wraps number fourteen in velvet. At the door he touches his hat to you. \"You see? One of us always gets it.\""],
              decision: "You told Dr. Brandt to sell crystal fourteen to Herr Voss."
            }
          ]
        }
      ],
      repeatPages: (s) => [fate(s) === "sell" ? "\"Thirteen crystals,\" says Dr. Brandt, \"and a pile of gold.\" She doesn't look at the gold." : "\"He'll be back,\" says Dr. Brandt, looking at the door."],
      done: false
    },

    // ---- (1.16) Chapter three: the dawn ----
    {
      id: "brandt-wait",
      speaker: "THE OBSERVATORY · DR. ILSE BRANDT",
      prompt: "WAIT FOR THE DAWN",
      position: places.brandt.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.brandt,
      available: (s) => s.has(CRYSTAL_CHAPTER_TWO_END) && !s.has(ALPS_DAWN),
      pages: (s) => [
        fate(s) === "sell"
          ? "\"Thirteen crystals,\" says Dr. Brandt, and makes a pot of coffee on the spirit stove. \"Well. Thirteen is still a door, I think. Stay. At first light I'll put the sun through the slit and onto number nine, and we'll see what answers.\""
          : "Dr. Brandt makes a pot of coffee on the spirit stove, and keeps one hand on her desk drawer, where number fourteen is. \"Stay. At first light I'll put the sun through the slit and onto number nine, and we'll see what answers.\"",
        "You sit on the floor with your backs against the telescope's pier, and drink terrible coffee, and watch the stars fall through the slit in the dome until there aren't any more stars, and the sky turns grey, and then gold."
      ],
      repeatPages: () => ["Coffee, and the last of the stars."],
      action: places.waitForDawn,
      done: false
    },
    {
      id: "dawn-crystals",
      speaker: "THE OBSERVATORY · THE CRYSTALS, AT DAWN",
      prompt: "WATCH THE CRYSTALS",
      position: places.crystals,
      range: 1.4,
      markerHeight: 1.6,
      available: (s) => s.has(ALPS_DAWN),
      pages: (s) => [
        "Dr. Brandt swings the big mirror, and a bar of gold sunlight comes down through the slit and lands on crystal number nine. It blazes. Every crystal on both benches blazes with it.",
        fate(s) === "sell"
          ? "And then the stud in your cuff warms against your wrist. Faint, very far away, through crackle, a voice you know: the technician at Chronos. \"…getting a signal… from 1905? That's not possible…\" The light fades. Dr. Brandt is staring at your wrist."
          : "And then number fourteen, locked in her desk, shines straight through the wood. The stud in your cuff warms against your wrist. Faint, very far away, through crackle, a voice you know: the technician at Chronos. \"…getting a signal… from 1905? That's not possible…\" The light fades. Dr. Brandt is staring at your wrist.",
        "\"A door,\" she whispers. \"Not across a room. Across years.\" She sits down on the floor, quite suddenly. \"My crystal is the heart of your door. Isn't it? That's why you came.\""
      ],
      repeatPages: () => ["The crystals, still glowing gold from the dawn."],
      clue: "At dawn, sunlight on crystal nine lit every crystal, and your cuff stud picked up the technician's voice at Chronos, 2048. Dr. Brandt's crystals are the heart of the Chronos ring: a door across years.",
      done: false
    },
    {
      id: "brandt-dawn",
      speaker: "THE OBSERVATORY · DR. ILSE BRANDT",
      prompt: "TALK TO DR. BRANDT",
      position: places.brandt.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.brandt,
      available: (s) => s.has(ALPS_DAWN),
      ready: (s) => s.has("dawn-crystals"),
      notReadyPages: ["\"Watch the crystals,\" says Dr. Brandt, swinging the mirror into place. \"Now. Here it comes.\""],
      pages: (s) => fate(s) === "sell"
        ? [
          "\"So Herr Voss has the heart of your door.\" Dr. Brandt looks at the empty dish for a long time. \"And one day his society will sell it back to you, I suppose, for a great deal more than he paid me.\" She almost laughs. \"I would like to see their faces.\"",
          "\"I'll grow more. Better ones. And I'll publish nothing, ever, so that nobody comes up this mountain again with a case full of empty velvet.\" She shakes your hand, and this time she lets go. \"Go home. Tell your Professor Hayes I said hello.\""
        ]
        : [
          "Dr. Brandt unlocks her desk. Number fourteen is still glowing faintly gold. \"Herr Voss will come back. Next year, or in ten years. His sort always do.\" She turns it over in her fingers. \"It can't stay here.\"",
          {
            question: "\"Where should it go? You know where it ends up. Tell me who should keep it until then.\"",
            options: [
              {
                label: "\"Give it to Anni. The mountain is lock enough.\"",
                id: "anni",
                replies: ["\"Anni!\" She laughs out loud. \"Of course. Nobody believes a girl, and nobody climbs where Anni climbs.\" She wraps the crystal in her handkerchief. \"I'll take it down this morning. In a cheese box.\" She shakes your hand, and this time she lets go. \"Go home. Tell your Professor Hayes I said hello.\""],
                decision: "Dr. Brandt gave crystal fourteen to Anni to keep."
              },
              {
                label: "\"Keep it yourself. It's yours.\"",
                id: "brandt",
                replies: ["\"Mine.\" She closes her hand round it. \"Yes. I grew it. I'll keep it, and publish nothing, ever, so that nobody comes up this mountain again with a case full of empty velvet.\" She shakes your hand, and this time she lets go. \"Go home. Tell your Professor Hayes I said hello.\""],
                decision: "Dr. Brandt kept crystal fourteen herself."
              }
            ]
          }
        ],
      repeatPages: () => ["\"Go home,\" says Dr. Brandt. \"Tell your Professor Hayes I said hello.\""],
      done: false
    },
    {
      id: "crystal-hayes-end",
      speaker: "CHRONOS · PROFESSOR HAYES",
      prompt: "ASK HAYES ABOUT THE BILL OF SALE",
      position: places.hayes.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("brandt-dawn") && !s.has("rome-kade"),
      pages: (s) => [
        "Hayes already has the bill of sale out on his table, and he's reading it the way you'd read a letter from someone you thought was dead. \"It's changed,\" he says. \"No. It hasn't. It's always said this. I just never read it properly.\"",
        ({
          anni: "\"One crystal. From the estate of Mrs. Anna Zurbriggen-Imboden, mountain guide, of Alpweg, 1888 to 1981. Kept in the family since August 1905.\" He looks up. \"A cheese box. It came to us in a cheese box. I always thought that was a joke.\"",
          brandt: "\"One crystal. From the estate of the Brandt family, Zürich. With a note in the box, in a lady's hand, dated 1905: For the Professor Hayes who sent the letter. Hello.\" He takes off his glasses. \"She knew my name. In 1905.\"",
          sell: "\"One crystal. From a lawyer in Zürich, acting for a Swiss estate.\" He turns it over. \"And in the small print, on the back, the real seller: Gesellschaft des Erbes, Berlin.\" He puts it down very carefully, as if it might bite. \"We bought the heart of our ring from THE LEGACY. For seventeen years we've been running on their stone.\""
        } as Record<string, string>)[keeper(s) ?? ""] ?? "",
        "\"Somebody showed us how,\" Hayes says quietly. \"Crane was right. And now I know the other half: who wanted us to.\" He looks at the timeline wall. \"Berlin. It always comes back to Berlin.\""
      ],
      repeatPages: () => ["\"Berlin,\" says Hayes. \"It always comes back to Berlin.\""],
      clue: (s) => ({
        anni: "The bill of sale: Chronos bought the heart of its ring in 2031 from the estate of Anni, the guide, whose family kept crystal fourteen since 1905.",
        brandt: "The bill of sale: Chronos bought the heart of its ring in 2031 from the Brandt family, with a note from Dr. Brandt to Hayes, dated 1905.",
        sell: "The bill of sale: Chronos bought the heart of its ring in 2031 from THE LEGACY, the Gesellschaft des Erbes, Berlin, through a Zürich lawyer."
      } as Record<string, string>)[keeper(s) ?? ""],
      done: false
    }
  ];
}
