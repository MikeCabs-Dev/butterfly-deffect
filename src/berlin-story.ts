// The story content for the eighth and last mission, THE LEGACY (Prototype 1.19). Berlin, the evening of 30 January
// 1933. Everybody in the city knows what happened today; nobody in this quiet street wants to talk about it, and the
// game doesn't show it: no politicians, no flags, only the orange glow of torches far off in the sky. The mission is
// about the Gesellschaft des Erbes, founded 1889, and its old house at the end of the street. All the people are
// made up (except the cameo, in cameos.ts).
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable, StoryView } from "./interactions";
import type { Objective, Progress } from "./story";

export const LEGACY_MISSION_TITLE = "THE LEGACY";
export const BERLIN_ARRIVED = "berlin-arrived"; // marked when you first arrive in Berlin (main.ts)

const STREET = ["berlin-otto", "berlin-liesl", "berlin-kruger"];
const countP = (ids: string[], p: Progress) => ids.filter(id => p.finished.has(id)).length;
const count = (ids: string[], has: (id: string) => boolean) => ids.filter(has).length;
const adlerChoice = (s: StoryView) => s.choice("adler");

export const LEGACY_OBJECTIVES: Objective[] = [
  {
    mission: LEGACY_MISSION_TITLE,
    text: (p) => `The house of the Gesellschaft des Erbes is at the end of this street. Find out what happens there tonight: Otto at the kiosk, the waitress outside the café, the taxi driver (${countP(STREET, p)} of 3).`,
    isComplete: (p) => countP(STREET, p) >= 3 || p.finished.has("adler")
  },
  {
    mission: LEGACY_MISSION_TITLE,
    text: "A young man from the Gesellschaft is smoking by the gate, and he doesn't look happy. Talk to him.",
    isComplete: (p) => p.finished.has("adler")
  },
  // ---- Chapter two (1.20): nine o'clock ----
  {
    mission: LEGACY_MISSION_TITLE,
    text: (p) => p.choices.get("adler") === "key"
      ? "Nine o'clock. Go round to the archive door with Paul Adler's key (at the gate)."
      : p.choices.get("adler") === "card"
      ? "Nine o'clock. Go in at the gate with Paul Adler's card."
      : "Nine o'clock. Meet Paul Adler at the gate.",
    isComplete: (p) => p.finished.has("berlin-enter")
  },
  {
    mission: LEGACY_MISSION_TITLE,
    text: "Find Professor Lenz. He's down in the cellar, with the ring.",
    isComplete: (p) => p.finished.has("lenz")
  },
  {
    mission: LEGACY_MISSION_TITLE,
    text: "It's over. Signal Chronos, and go home to Professor Hayes.",
    isComplete: (p) => p.finished.has("finale-hayes")
  },
  {
    mission: "THE END",
    text: "Thank you for playing THE BUTTERFLY (D)EFFECT. You can still go anywhere, read the timeline wall, and look for any cameos you missed.",
    isComplete: () => false
  }
];
export const lenzChoice = (s: StoryView) => s.choice("lenz");
export const heddaInHall = (s: StoryView) => (s.choice("hedda") === "take" || s.choice("hedda") === "read") && !s.has("lenz");

// (1.20) The end of the mission, and of the game.
export const LEGACY_MISSION_END = "legacy-mission-end";
export const LEGACY_MISSION_END_TITLE = "THE LEGACY · MISSION COMPLETE";
export const legacyMissionComplete = (has: (id: string) => boolean) => has("lenz");
export function legacyMissionEndText(s: StoryView): string {
  const what = ({
    break: "You smashed the stone at the top of his ring, and the hum stopped, and forty-four years of work went quiet. The Gesellschaft des Erbes never opens its door.",
    keep: "You signalled Chronos with your hand on the ring, and the flash took all of it: the ring, the stone, and you. The Gesellschaft is left with an empty cellar. Chronos inherits the ring.",
    show: "You let him open the door, and turned it to show him what his clever new masters would bring: this city, twelve years from now, in ruins. He looked for a long time. Then he took the stone out of the ring with his own hands, and gave it to you."
  } as Record<string, string>)[lenzChoice(s) ?? ""] ?? "";
  return "Professor Matthias Lenz was the gentleman with the gold ring in Whitechapel in 1888, and the man in grey on the Champ de Mars in 1889. He saw Chronos once, for a second, through Céleste Vautrin's machine, and spent the rest of his life building his own ring, so that his society of historians could steer history from the inside. " + what;
}
export function legacyMissionDecisions(s: StoryView): string[] {
  return [({
    break: "You smashed the stone in Professor Lenz's ring.",
    keep: "You took Professor Lenz's ring home to Chronos.",
    show: "You showed Professor Lenz what was coming, and he closed his ring himself."
  } as Record<string, string>)[lenzChoice(s) ?? ""] ?? ""].filter(Boolean);
}
export const GAME_END = "game-end";
export const GAME_END_TITLE = "THE BUTTERFLY (D)EFFECT · THE END";
export const gameComplete = (has: (id: string) => boolean) => has("finale-hayes");
export function gameEndText(s: StoryView): string {
  const pick = (id: string, lines: Record<string, string>) => lines[s.choice(id) ?? ""] ?? "";
  const lines = [
    pick("ada", { nell: "Ada Finch grew up in Whitechapel, with Nell.", hale: "Ada Finch left London with Edmund Hale.", police: "Ada Finch told the police everything, and was forgotten." }),
    pick("heart-fate", { take: "The crystal heart of Céleste Vautrin's machine is in a drawer at Chronos.", give: "Céleste Vautrin kept the heart of her machine, and never sold it.", destroy: "The heart of Céleste Vautrin's machine is splinters in the grass of the Champ de Mars." }),
    pick("cellar-fate", { cut: "Mr. Crane's ring in New York never opened.", open: "Mr. Crane walked through his ring, and came out at Chronos.", hale: "Miss Hale took the switch, and the ring stayed shut." }),
    s.choice("brandt-fate") === "sell" ? "Dr. Brandt's crystal was sold, and came to Chronos the long way round." : pick("brandt-dawn", { anni: "Anni kept Dr. Brandt's crystal in a cheese box for seventy-five years.", brandt: "Dr. Brandt kept her crystal, and a note for a professor not yet born." }),
    pick("hedda", { persuade: "Hedda Wolff left Berlin, and never went back.", take: "The stone from Rome sits in a brass cage at Chronos.", read: "You read Hedda Wolff's glass, and came to Berlin knowing where to look." })
  ].filter(Boolean);
  return "Eight missions, from Whitechapel in 1888 to a cellar in Berlin in 1933, and two thousand years before that in Rome. History happened the way it always did: the big things, the terrible things, all where they were. What changed was smaller, and closer, and yours. " + lines.join(" ") + " And the circle and the line, THE LEGACY's mark, is a circle that has finally closed.";
}
export function gameEndDecisions(s: StoryView): string[] {
  return legacyMissionDecisions(s);
}

// The end of chapter one: how you'll get into the house tonight.
export const LEGACY_CHAPTER_END = "legacy-chapter-1-end";
export const LEGACY_CHAPTER_END_TITLE = "END OF CHAPTER ONE";
export const legacyChapterComplete = (has: (id: string) => boolean) => has("adler");
export function legacyChapterEndText(s: StoryView): string {
  const how = ({
    guest: "Paul Adler will sign you in at nine as his guest, a cousin from Hamburg who is interested in old coins.",
    key: "Paul Adler gave you the key to the archive door in the courtyard, and told you which stair creaks.",
    card: "Paul Adler gave you his membership card and went home, and said he'd never been so glad to be rid of anything."
  } as Record<string, string>)[adlerChoice(s) ?? ""] ?? "";
  return "The Gesellschaft des Erbes was founded in 1889, the year of the great exhibition in Paris, by a young engineer called Matthias Lenz. Tonight, on the evening everything changes in Berlin, the old Professor Lenz has called his society together, because tonight, he says, the door opens. In the cellar of the house at the end of the street, under the archive, there is a ring of dark metal, and in it, a stone from a cave beyond the Alps. " + how;
}
export function legacyDecisions(s: StoryView): string[] {
  return [({
    guest: "You'll go in at nine as Paul Adler's guest.",
    key: "You took Paul Adler's key to the archive door.",
    card: "You took Paul Adler's membership card, and sent him home."
  } as Record<string, string>)[adlerChoice(s) ?? ""] ?? ""].filter(Boolean);
}
export function berlinArrivalNote(s: StoryView): string {
  return s.has(BERLIN_ARRIVED)
    ? "Berlin. The cold, the gas lamps, and the orange glow in the east."
    : "Cold: real cold, the kind that gets inside your coat. A quiet street of tall grey houses, lit windows, old snow along the kerbs, a gas lamp hissing. Far off to the east, over the roofs, the sky is orange, and there's a sound like the sea, which isn't the sea. Somewhere in the middle of the city, tonight, a great many people are carrying torches.";
}

export type LegacyPlaces = {
  berlinArrival: Vector3;
  jumpHome: () => void;
  otto: TransformNode;
  liesl: TransformNode;
  kruger: TransformNode;
  adler: TransformNode;
  gate: Vector3;
  // (1.20)
  goIn: () => void;
  hallExit: Vector3;
  leaveHall: () => void;
  photo: Vector3;
  members: Vector3;
  hedda: TransformNode;
  stairsDown: Vector3;
  goDown: () => void;
  cellarExit: Vector3;
  goUp: () => void;
  ring: Vector3;
  lenz: TransformNode;
  hayes: TransformNode;
};

export function createLegacyInteractables(places: LegacyPlaces): Interactable[] {
  return [
    {
      id: "berlin-home",
      speaker: "BERLIN · WHERE YOU ARRIVED",
      prompt: "SIGNAL CHRONOS",
      position: places.berlinArrival,
      range: 1.4,
      markerHeight: 1.6,
      pages: ["You turn your back to the wind and press the stud inside your cuff. The cold goes, and then everything is bright."],
      repeatPages: () => ["The cold, then bright light."],
      action: places.jumpHome,
      done: false
    },
    {
      id: "berlin-otto",
      speaker: "BERLIN · OTTO, AT THE KIOSK",
      prompt: "TALK TO THE NEWSPAPER SELLER",
      position: places.otto.position,
      range: 2.4,
      markerHeight: 2.5,
      turnToFace: places.otto,
      pages: [
        "An old man in a cap and three scarves is stamping his feet in front of a kiosk full of evening papers. Every one of them has the same headline. He turns them all face down when he sees you looking. \"Otto. Papers, cigarettes, matches. No opinions. I'm out of opinions; sold the last one this afternoon.\"",
        "\"The house at the end?\" He doesn't look at it. \"The Gesellschaft. Historians, they say. Old money. Black cars all evening, one after another, and the old Professor himself at nine. They've never had so many.\" He lowers his voice. \"Thirty years I've been on this corner, and that house has never once bought a paper.\""
      ],
      repeatPages: () => ["\"No opinions,\" says Otto. \"Nine o'clock, the black cars.\""],
      clue: "Otto at the kiosk: the Gesellschaft's house at the end of the street has black cars arriving all evening. The old Professor himself comes at nine.",
      done: false
    },
    {
      id: "berlin-liesl",
      speaker: "BERLIN · LIESL, A WAITRESS",
      prompt: "TALK TO THE WAITRESS",
      position: places.liesl.position,
      range: 2.3,
      markerHeight: 2.4,
      turnToFace: places.liesl,
      pages: (s) => [
        "A young woman in a black dress and a white apron is standing outside the café door with a cardigan round her shoulders, getting her breath back. \"Liesl. If you want a table, there's one, but I'll warn you, everybody inside is either crying or celebrating, and the coffee's terrible either way.\"",
        ({
          persuade: "\"You're the one from far away. She said you'd come.\" She takes an envelope out of her apron. \"A fair-haired lady. Dr. Wolff. She came in this morning with a suitcase, wrote this, and took a taxi to the station. Said to give it to someone with a gold scarf.\" The note says: \"Nine o'clock. They are going to open the old ring. I'm sorry. H.W.\"",
          take: "\"A fair-haired lady was in here this morning, Dr. Wolff, from the house at the end. Furious. She broke a cup.\" Liesl shrugs. \"She kept saying somebody took something of hers, in Rome, which I suppose is a joke. Then she went back to the house and she hasn't come out.\"",
          read: "\"A fair-haired lady was in here at lunchtime, Dr. Wolff, from the house at the end. She kept looking at the door, as if she was waiting for someone. She asked me, if anybody came asking for her with a gold scarf, to say: they know you're coming.\" Liesl looks at your scarf, and then away."
        } as Record<string, string>)[s.choice("hedda") ?? ""] ?? "\"The house at the end? Historians. Very polite. Very bad tippers.\""
      ],
      repeatPages: () => ["\"The coffee's terrible either way,\" says Liesl."],
      clue: "Liesl, the waitress: Dr. Hedda Wolff of the Gesellschaft was in the café today. Something is happening at the house at nine o'clock.",
      done: false
    },
    {
      id: "berlin-kruger",
      speaker: "BERLIN · HERR KRÜGER, A TAXI DRIVER",
      prompt: "TALK TO THE TAXI DRIVER",
      position: places.kruger.position,
      range: 2.4,
      markerHeight: 2.6,
      turnToFace: places.kruger,
      pages: [
        "A big man in a leather coat is leaning on his taxi, smoking, watching the orange in the sky. \"Krüger. I'm not going into the middle tonight, whatever you pay. Thirty thousand of them with torches, marching through the Brandenburg Gate. I'll take you anywhere else in Berlin.\"",
        "\"The Gesellschaft? I drive the old Professor every Monday. Lenz. Matthias Lenz. Eighty if he's a day, sharp as a razor. Started the whole thing in 1889, he told me once, after he came back from the exhibition in Paris.\" He drops his cigarette in the snow. \"Tonight he got into my cab, and for the first time in ten years he was smiling. He said: tonight the door opens, Krüger. I didn't ask which door.\""
      ],
      repeatPages: () => ["\"Tonight the door opens,\" says Krüger. \"I didn't ask.\""],
      clue: "Herr Krüger, the taxi driver: old Professor Matthias Lenz founded the Gesellschaft in 1889 after the Paris exhibition. Tonight he said: tonight the door opens.",
      done: false
    },
    {
      id: "berlin-gate",
      speaker: "BERLIN · THE GATE",
      prompt: "LOOK AT THE HOUSE",
      position: places.gate,
      range: 1.6,
      markerHeight: 1.6,
      available: (s) => !s.has(LEGACY_CHAPTER_END),
      pages: ["An iron gate, locked, and behind it a dark stone house with one lit window high up. A brass plate by the door: GESELLSCHAFT DES ERBES · GEGR. 1889. Under the words, small, engraved: a circle, crossed by a line."],
      repeatPages: () => ["The brass plate: a circle, crossed by a line."],
      done: false
    },
    {
      id: "adler",
      speaker: "BERLIN · A YOUNG MAN BY THE GATE",
      prompt: "TALK TO THE YOUNG MAN",
      position: places.adler.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.adler,
      available: (s) => count(STREET, s.has) >= 3,
      pages: [
        "A thin young man in a coat too big for him is smoking by the gate, badly, as if he's only just started. \"Paul Adler. Junior archivist. Very junior.\" He looks at the house behind him. \"Are you one of them? No. You'd be inside. Everybody's inside.\"",
        "\"I catalogue things. Coins, letters, a broken pocket watch from New York with a crystal for a face. I thought it was a society of historians.\" He laughs, not happily. \"Tonight the Professor says we stop collecting history and start making it. There's a ring in the cellar. I've seen it. It hums.\"",
        "\"And today, of all days.\" He looks at the orange sky. \"They're all very excited about today, inside. They say it's the right time. That with the ring, and the right people in charge, they can make sure it all goes the way they want. Not just this year. Every year.\" He throws the cigarette away. \"I don't want to go back in there.\"",
        {
          question: "\"You're not a cousin from Hamburg, are you. Whoever you are, what do you want me to do?\"",
          options: [
            {
              label: "\"Take me in tonight as your guest.\"",
              id: "guest",
              replies: ["\"As my guest.\" He swallows. \"A cousin from Hamburg. Interested in old coins.\" He looks at your coat. \"You'll do. Nine o'clock, here at the gate. Don't speak to the Professor unless he speaks to you. He always does.\""],
              decision: "You'll go in at nine as Paul Adler's guest."
            },
            {
              label: "\"Give me the key to the back way.\"",
              id: "key",
              replies: ["He hesitates, then takes a key off his ring. \"The archive door, in the courtyard, round the side. It goes straight down to the cellar. The third stair creaks.\" He presses it into your hand. \"If anyone asks, I lost it. I lose everything.\""],
              decision: "You took Paul Adler's key to the archive door."
            },
            {
              label: "\"Go home, and give me your card.\"",
              id: "card",
              replies: ["He looks at you for a long moment. Then he takes a little grey card out of his wallet, with his photograph on it and the circle and the line, and gives it to you. \"Paul Adler, junior archivist.\" He tries to smile. \"You don't look like me at all. Nobody looks at the photographs.\" Then he turns his collar up and walks away up the street, fast, and doesn't look back."],
              decision: "You took Paul Adler's membership card, and sent him home."
            }
          ]
        }
      ],
      repeatPages: (s) => [adlerChoice(s) === "card" ? "Paul Adler has gone home." : "\"Nine o'clock,\" says Paul Adler, and lights another cigarette he doesn't want."],
      clue: "Paul Adler, a junior archivist of the Gesellschaft: there is a ring in the cellar. Tonight Professor Lenz means to use it to make history go the Gesellschaft's way, not just this year, but every year.",
      done: false
    }
 ,

    // ---- Chapter two (1.20): nine o'clock ----
    {
      id: "berlin-enter",
      speaker: "BERLIN · NINE O'CLOCK",
      prompt: "GO IN",
      position: places.gate,
      range: 1.6,
      markerHeight: 1.6,
      available: (s) => s.has(LEGACY_CHAPTER_END) && !s.has("lenz"),
      pages: (s) => [s.has("berlin-enter")
        ? "Through the gate, and into the house."
        : ({
          guest: "Somewhere a church clock strikes nine. Paul Adler is waiting at the gate, white as paper, and he takes you in past the porter. \"My cousin. From Hamburg. Old coins.\" The porter doesn't even look up. \"Down the stairs at the end,\" whispers Adler. \"I'll be by the door. If you need to run, run.\"",
          key: "Somewhere a church clock strikes nine. You go round the side of the house, into a dark courtyard, and Paul Adler's key turns in the archive door as if it's been waiting. Inside: shelves, the smell of paper, and stairs going down. You miss the third one.",
          card: "Somewhere a church clock strikes nine. The porter takes Paul Adler's card, looks at the circle and the line, doesn't look at the photograph, and opens the door. \"Evening, Herr Adler. They're all in the hall. The Professor's gone down already.\""
        } as Record<string, string>)[adlerChoice(s) ?? ""] ?? "Somewhere a church clock strikes nine."],
      repeatPages: () => ["Into the house."],
      action: places.goIn,
      done: false
    },
    {
      id: "gesellschaft-exit",
      speaker: "BERLIN · THE FRONT DOOR",
      prompt: "GO OUT TO THE STREET",
      position: places.hallExit,
      range: 1.3,
      markerHeight: 1.8,
      pages: ["Out past the porter, into the cold."],
      repeatPages: () => ["Out into the street."],
      action: places.leaveHall,
      done: false
    },
    {
      id: "hall-photo",
      speaker: "BERLIN · OVER THE FIREPLACE",
      prompt: "LOOK AT THE PHOTOGRAPH",
      position: places.photo,
      range: 1.6,
      markerHeight: 2.2,
      pages: (s) => [
        "A big photograph in a black frame: the Champ de Mars, Paris, 1889, the tower half-built behind. In front, a strange machine of copper and glass, a ring as tall as a man, and beside it a young woman in an engineer's apron, Céleste Vautrin, not smiling. And beside her, in a grey suit, with a gold ring on his finger, a young man who is.",
        "Written underneath, in white ink: \"Die Gründung. M. Lenz, Paris, Mai 1889.\" The founding. " + (({
          take: "In the photograph, the heart of her machine is still there, glowing. You know where it is now: in a drawer at Chronos.",
          give: "In the photograph, the heart of her machine is glowing. She never sold it to him. He never stopped asking.",
          destroy: "In the photograph, the heart of her machine is glowing. You remember the sound it made when it broke."
        } as Record<string, string>)[s.choice("heart-fate") ?? ""] ?? "")
      ],
      repeatPages: () => ["Paris, May 1889: the founding."],
      clue: "Over the fireplace: a photograph of Céleste Vautrin's machine in Paris, 1889, and beside it the young Matthias Lenz, the man in grey, with a gold ring. The founding of the Gesellschaft.",
      done: false
    },
    {
      id: "hall-members",
      speaker: "BERLIN · THE MEMBERS",
      prompt: "LISTEN TO THE MEMBERS",
      position: places.members,
      range: 2.2,
      markerHeight: 2.4,
      pages: [
        "Twenty men and a few women in evening clothes, standing round the long table with glasses in their hands, not drinking. Bankers, professors, a judge you half recognise from a photograph. A man with an American accent says he came all the way from the Heritage Club in New York for this.",
        "Somebody raises a glass. \"To the door.\" They all raise theirs. \"To the door.\" Then, more quietly, as if it's a prayer: \"Wer die Geschichte kennt, besitzt sie.\" Whoever knows history, owns it."
      ],
      repeatPages: () => ["\"To the door,\" says somebody, again."],
      done: false
    },
    {
      id: "hall-hedda",
      speaker: "BERLIN · DR. HEDDA WOLFF",
      prompt: "TALK TO DR. WOLFF",
      position: places.hedda.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.hedda,
      available: (s) => heddaInHall(s),
      pages: (s) => [s.choice("hedda") === "take"
        ? "Dr. Wolff is standing apart from the others, with a glass she hasn't touched. She sees you, and doesn't call the porter, which surprises both of you. \"I told him you'd come. He was delighted.\" She looks at the floor, at what's under it. \"I wanted to find where the stones began. He wants to use them to choose which future we get. I didn't understand that until today.\""
        : "Dr. Wolff is standing apart from the others, with a glass she hasn't touched. She sees you and almost smiles. \"You read my glass. Good.\" She lowers her voice. \"He means to look ahead through the ring, and send word back, year after year: which man, which bridge, which vote. I'll keep them busy up here. The stairs are behind you. Go.\""],
      repeatPages: () => ["\"Go,\" says Dr. Wolff. \"Down the stairs.\""],
      done: false
    },
    {
      id: "gesellschaft-stairs",
      speaker: "BERLIN · THE CELLAR STAIRS",
      prompt: "GO DOWN TO THE CELLAR",
      position: places.stairsDown,
      range: 1.3,
      markerHeight: 1.8,
      pages: ["A narrow stone stair, going down, and a hum coming up it that you feel in your teeth."],
      repeatPages: () => ["Down to the cellar."],
      action: places.goDown,
      done: false
    },
    {
      id: "cellar-exit",
      speaker: "BERLIN · THE STAIRS",
      prompt: "GO UP TO THE HALL",
      position: places.cellarExit,
      range: 1.3,
      markerHeight: 1.8,
      pages: ["Up the narrow stair, towards the voices."],
      repeatPages: () => ["Up to the hall."],
      action: places.goUp,
      done: false
    },
    {
      id: "cellar-ring",
      speaker: "BERLIN · THE RING",
      prompt: "LOOK AT THE RING",
      position: places.ring,
      range: 1.6,
      markerHeight: 2.0,
      pages: (s) => [({
        break: "The great ring stands dark and silent. At the top, where the stone was, a little heap of glittering dust.",
        keep: "An empty iron base, and scratches on the floor where the ring stood. That's all.",
        show: "The great ring stands dark and silent, and empty at the top. Just metal, now."
      } as Record<string, string>)[lenzChoice(s) ?? ""] ?? "A ring of dark metal, three metres across, standing on its edge on an iron base. It hums. Riveted together out of a dozen different pieces: some old, some new, one stamped HERITAGE CLUB · N.Y., one engraved in French. At the top, in a little brass claw, a stone that glows exactly like Dr. Brandt's."],
      repeatPages: () => ["The ring."],
      done: false
    },
    {
      id: "lenz",
      speaker: "BERLIN · PROFESSOR MATTHIAS LENZ",
      prompt: "TALK TO PROFESSOR LENZ",
      position: places.lenz.position,
      range: 2.4,
      markerHeight: 2.5,
      turnToFace: places.lenz,
      available: (s) => !s.has("lenz"),
      pages: (s) => [
        "A very old man with a white beard, in a black frock coat forty years out of fashion, is standing beside the ring with his hand on it, like a man with his hand on a horse. On his finger, a gold ring. He turns, and his face lights up. \"Chronos. At last. I have been waiting for you since May 1889. Do you know, you have hardly changed.\"",
        "\"You don't remember me. Of course; for you it's been a few weeks. In Whitechapel I was a young man with a gold ring and a book of names, learning. On the Champ de Mars I stood in Céleste Vautrin's machine, and for one second I saw your Chronos: the ring, the light, the year. 2048.\" He smiles. \"" + (({
          take: "Then you took her crystal heart away, and I spent forty years without one.",
          give: "She kept her crystal heart, and would never sell it to me, not for any price.",
          destroy: "Then you smashed her crystal heart, and I spent a week picking splinters out of the grass."
        } as Record<string, string>)[s.choice("heart-fate") ?? ""] ?? "") + "\"",
        "\"Everything since has been for this.\" He pats the ring. \"The Heritage Club in New York, for the pieces. Herr Voss on the Sonnhorn, for the crystals. Hedda in Rome, to find where they begin. Forty-four years. And tonight, of all nights, it's ready.\"",
        "\"Tonight the men who will run this country came to power, and they are fools, and dangerous fools. But fools can be steered. With the ring I can look ahead, and send back word: which bridge, which vote, which man to help and which to stop. Not this year. Every year.\" His eyes shine. \"History, at last, in the hands of historians. That is the legacy. Will you stop an old man from doing good?\"",
        {
          question: "The ring hums louder. His hand is on the lever. What do you do?",
          options: [
            {
              label: "Smash the stone at the top of the ring.",
              id: "break",
              replies: ["You climb the iron base and bring your fist down on the brass claw, and the little stone cracks like ice, and then goes to dust. The hum stops. The light goes. In the silence you can hear the members upstairs, still toasting. Professor Lenz sits down on a crate, very slowly. \"Forty-four years,\" he says. And then, almost to himself: \"Perhaps it is better not to know.\""],
              decision: "You smashed the stone in Professor Lenz's ring."
            },
            {
              label: "Take the ring home to Chronos.",
              id: "keep",
              replies: ["You put one hand on the ring and press the stud in your cuff with the other. \"No!\" says Lenz, and then, as the light comes, he laughs, a real laugh. \"Of course. Chronos inherits it. That is the legacy, after all.\" The cellar flashes white, and when it's gone, so is the ring. You come back a moment later, alone, to an empty base and an old man laughing in the dark."],
              decision: "You took Professor Lenz's ring home to Chronos."
            },
            {
              label: "Let him look, and show him what's coming.",
              id: "show",
              replies: ["\"Look, then,\" you say, and you put your hand over his on the lever, and turn the dial forward twelve years. The ring opens: a door of blue light. Through it, this same city, in 1945: smoke, broken walls, no roofs, people pulling a cart through rubble. Lenz looks for a long time. He doesn't speak. Then he closes the door himself, and reaches up, and takes the stone out of its claw, and puts it in your hand. \"Tell them I looked,\" he says."],
              decision: "You showed Professor Lenz what was coming, and he closed his ring himself."
            }
          ]
        }
      ],
      repeatPages: () => ["Professor Lenz sits on a crate in the dark, turning his gold ring round and round."],
      clue: "Professor Matthias Lenz, founder of the Gesellschaft des Erbes: the man with the gold ring in Whitechapel, 1888, and the man in grey in Paris, 1889. He built his own ring to look ahead and steer history, every year.",
      done: false
    },
    {
      id: "cellar-home",
      speaker: "BERLIN · THE CELLAR",
      prompt: "SIGNAL CHRONOS",
      position: places.lenz.position, // where he stood (he's sitting on a crate now; his own talk is over)
      range: 1.8,
      markerHeight: 1.4,
      available: (s) => s.has("lenz") && !s.has("finale-hayes"),
      pages: ["You press the stud inside your cuff for the last time this mission. The hum, the dark, the old man, and then everything is bright."],
      repeatPages: () => ["Bright light."],
      action: places.jumpHome,
      done: false
    },
    {
      id: "finale-hayes",
      speaker: "CHRONOS · PROFESSOR HAYES",
      prompt: "TELL HAYES",
      position: places.hayes.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("lenz"),
      pages: (s) => [
        "Hayes has been waiting by the ring with Kade and the technician, and nobody is pretending to work. He listens to all of it without a word. When you get to the photograph of 1889, he sits down.",
        ({
          break: "\"Dust,\" he says at last. \"Forty-four years, and you left him dust.\" He shakes his head. \"Good. Some doors ought to stay shut.\"",
          keep: "Kade is already standing by the second ring the technicians wheeled in, the one that arrived in a flash an hour ago, staring at it. \"It's ours now,\" says Hayes. \"Heaven help us. We'll have to be better at this than he was.\"",
          show: "\"You let him look.\" Hayes turns Lenz's stone over in his fingers. \"That was cruel, and it was kind, and I don't know which.\" He puts it on his desk, next to the old Roman coin's empty sleeve. \"Tell them I looked. Yes. We'll tell them.\""
        } as Record<string, string>)[lenzChoice(s) ?? ""] ?? "",
        "\"Eight missions.\" He looks at the timeline wall: the bars, the names, the small things that are different now. \"The big things all happened. They always do. But Ada Finch, and Céleste, and the Brandts, and a boy at a fountain in Rome... that's what you changed. That's what anybody ever changes.\"",
        "\"Go home. Sleep for a week.\" Then, as you get to the door: \"Oh, and the Board wants to know if you're free on Monday. Something about Alexandria.\" He doesn't look up. \"I told them you'd think about it.\""
      ],
      repeatPages: () => ["\"Alexandria,\" says Hayes. \"Think about it.\""],
      done: false
    }
  ];
}