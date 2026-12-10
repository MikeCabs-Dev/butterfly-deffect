// The story content for the seventh mission, THE IDES (Prototype 1.17). When Dr. Brandt put the dawn through crystal
// nine, the Chronos ring answered, and so did something else: a third crystal, very faint, in Rome, 14 March 44 BC,
// the day before the Ides. Chapter one: the echo at Chronos, Hayes's oldest coin, and a street by the Forum where a
// woman in a grey cloak arrived out of nowhere and bought a stone that glows. All of it is the game's own story, with
// made-up people (and one real one, in cameos.ts); nothing here changes what happened on the Ides.
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable, StoryView } from "./interactions";
import type { Objective, Progress } from "./story";

export const IDES_MISSION_TITLE = "THE IDES";
export const ROME_ARRIVED = "rome-arrived"; // marked when you first arrive in Rome (main.ts)

const STREET = ["rome-baker", "rome-boy", "rome-wine"];
const countP = (ids: string[], p: Progress) => ids.filter(id => p.finished.has(id)).length;
const count = (ids: string[], has: (id: string) => boolean) => ids.filter(has).length;
const lycusChoice = (s: StoryView) => s.choice("lycus");

export const IDES_OBJECTIVES: Objective[] = [
  {
    mission: IDES_MISSION_TITLE,
    text: "Dr. Kade has found something in the logs from the dawn on the Sonnhorn. She's upstairs.",
    isComplete: (p) => p.finished.has("rome-kade")
  },
  {
    mission: IDES_MISSION_TITLE,
    text: "Ask Professor Hayes what he has from Rome.",
    isComplete: (p) => p.finished.has("rome-hayes")
  },
  {
    mission: IDES_MISSION_TITLE,
    text: "Step into the ring. The technician will set it for Rome, March 44 BC.",
    isComplete: (p) => p.finished.has(ROME_ARRIVED)
  },
  {
    mission: IDES_MISSION_TITLE,
    text: (p) => `Somebody in this street has a stone that glows. Ask around: Felix the baker, the boy at the fountain, Drusilla at the wine shop (${countP(STREET, p)} of 3).`,
    isComplete: (p) => countP(STREET, p) >= 3 || p.finished.has("lycus")
  },
  {
    mission: IDES_MISSION_TITLE,
    text: "Lycus, the Greek who sells stones, has a stone like Dr. Brandt's. Talk to him at his counter.",
    isComplete: (p) => p.finished.has("lycus")
  },
  // ---- Chapter two (1.18): dusk, and the room over the wine shop ----
  {
    mission: IDES_MISSION_TITLE,
    text: (p) => p.finished.has("lycus") && p.choices.get("lycus") === "follow"
      ? "She comes back up the street at dusk. Wait by the fountain for Lycus's whistle."
      : "She comes back up the street at dusk. Wait by the fountain.",
    isComplete: (p) => p.finished.has(ROME_DUSK)
  },
  {
    mission: IDES_MISSION_TITLE,
    text: "It's dusk, and she's home. Drusilla at the wine shop knows the way up.",
    isComplete: (p) => p.finished.has("rome-wine-dusk")
  },
  {
    mission: IDES_MISSION_TITLE,
    text: "Go up the back stairs beside the wine shop, to the room of the woman in grey.",
    isComplete: (p) => p.finished.has("hedda")
  },
  {
    mission: IDES_MISSION_TITLE,
    text: "She's gone. Signal Chronos from under the arch, and tell Professor Hayes.",
    isComplete: (p) => p.finished.has("rome-hayes-end")
  },
  {
    // The end of what's built so far.
    mission: IDES_MISSION_TITLE,
    text: "THE IDES is over. Read the timeline wall. Then step into the ring: Berlin, 30 January 1933.",
    isComplete: (p) => p.finished.has("berlin-arrived") // (1.19) THE LEGACY carries on from here
  }
];
export const ROME_DUSK = "rome-dusk"; // (1.18) marked when you wait at the fountain and the day goes
export const romeDusk = (has: (id: string) => boolean) => has(ROME_DUSK);
const heddaChoice = (s: StoryView) => s.choice("hedda");

// (1.18) The end of the mission.
export const IDES_MISSION_END = "ides-mission-end";
export const IDES_MISSION_END_TITLE = "THE IDES · MISSION COMPLETE";
export const idesMissionComplete = (has: (id: string) => boolean) => has("hedda");
export function idesMissionEndText(s: StoryView): string {
  const what = ({
    persuade: "You told her what the stones did on a mountain in 1905, and what they will do in a ring in 2048. She listened. Then she left the brass cage on the table, and went home without it.",
    take: "You took the cage off the table while she was talking, and she let you, which was the worst part. \"Keep it,\" she said. \"We know where they come from now.\" Then the flash.",
    read: "You let her go, and as she went you read her glass over her shoulder: an address in Berlin, and a date. 30 January 1933."
  } as Record<string, string>)[heddaChoice(s) ?? ""] ?? "";
  return "The woman in grey was Dr. Hedda Wolff, historian, of the Gesellschaft des Erbes in Berlin: THE LEGACY, in its own words, in its own time. She came to Rome to find where the stones began, and she found it: a cave beyond the Alps. " + what + " Tomorrow is the Ides of March. History will happen exactly as it always has. The thing that changed is quieter: THE LEGACY knows that you know.";
}
export function idesMissionDecisions(s: StoryView): string[] {
  return [({
    persuade: "You talked Dr. Wolff into leaving her stone behind.",
    take: "You took Dr. Wolff's stone from under her nose.",
    read: "You let Dr. Wolff go, and read her destination: Berlin, 30 January 1933."
  } as Record<string, string>)[heddaChoice(s) ?? ""] ?? ""].filter(Boolean);
}

// The end of chapter one: what you do about Lycus's last stone.
export const IDES_CHAPTER_END = "ides-chapter-1-end";
export const IDES_CHAPTER_END_TITLE = "END OF CHAPTER ONE";
export const idesChapterComplete = (has: (id: string) => boolean) => has("lycus");
export function idesChapterEndText(s: StoryView): string {
  const what = ({
    coin: "You bought his last stone with Hayes's old coin, the one with the circle and the line. Lycus bit it, and grinned: it was one of hers. Somewhere a coin has just gone round in a circle two thousand years long.",
    hide: "You told him to hide his last stone and sell it to nobody, and he put it in his mouth, there and then, and said he'd swallow it before he sold it.",
    follow: "You asked him to point her out when she comes back, and he said she always comes back at dusk, up the street from the Forum, and he'll whistle."
  } as Record<string, string>)[lycusChoice(s) ?? ""] ?? "";
  return "The oldest echo the Chronos ring has ever heard came from a street by the Forum, on the day before the Ides of March. A woman in a grey cloak arrived there out of nowhere, in a flash, at dawn, paid in coins with a circle and a line on them, and bought a stone that glows from a Greek called Lycus. The stone came from a cave in the mountains far to the north. " + what;
}
export function idesDecisions(s: StoryView): string[] {
  return [({
    coin: "You bought Lycus's last glowing stone with Hayes's coin.",
    hide: "You told Lycus to hide his last stone and sell it to nobody.",
    follow: "You asked Lycus to point out the woman in grey when she comes back."
  } as Record<string, string>)[lycusChoice(s) ?? ""] ?? ""].filter(Boolean);
}
export function romeArrivalNote(s: StoryView): string {
  return s.has(ROME_ARRIVED)
    ? "Rome. Bread, smoke, shouting, and the white temple at the end of the street."
    : "Heat, and noise, and the smell of bread and smoke and something worse. A narrow street of tall plastered houses, shops open at the front, shouting in Latin. And at the end of the street, so white it hurts, a temple. You're two thousand and ninety-one years from home.";
}

// What the story needs from the world (filled in by main.ts).
export type IdesPlaces = {
  kade: TransformNode;
  hayes: TransformNode;
  romeArrival: Vector3;
  jumpHome: () => void;
  baker: TransformNode;
  boy: TransformNode;
  wine: TransformNode;
  lycus: TransformNode;
  // (1.18)
  waitSpot: Vector3;
  waitForDusk: () => void;
  stairs: Vector3;
  goUpstairs: () => void;
  roomExit: Vector3;
  goDownstairs: () => void;
  hedda: TransformNode;
  table: Vector3;
};

export function createIdesInteractables(places: IdesPlaces): Interactable[] {
  return [
    // ---- Chronos, 2048: the echo ----
    {
      id: "rome-kade",
      speaker: "CHRONOS · DR. KADE, RESEARCH",
      prompt: "TALK TO DR. KADE",
      position: places.kade.position,
      range: 2.4,
      markerHeight: 2.6,
      turnToFace: places.kade,
      available: (s) => s.has("crystal-hayes-end"),
      pages: [
        "Kade has the ring's logs spread across three screens, and she hasn't slept. \"When your Dr. Brandt put the dawn through crystal nine, our ring answered. We all heard it. The technician nearly fell off her chair.\"",
        "\"But it wasn't the only thing that answered.\" She taps one line, very faint, under all the others. \"A third crystal. Much older. Much further. I've run it forty times.\" She looks at you. \"Rome. The fourteenth of March, 44 BC. The day before the Ides.\"",
        "\"Somebody had one of Brandt's stones two thousand years before Brandt grew it. Or somebody took one there.\" She rubs her eyes. \"Ask Hayes. He'll have something Roman in a drawer. He always does.\""
      ],
      repeatPages: () => ["\"Rome,\" says Kade. \"The day before the Ides. Ask Hayes.\""],
      clue: "Dr. Kade: when Brandt's dawn experiment lit the crystals, a third, much older crystal answered too: in Rome, 14 March 44 BC, the day before the Ides.",
      done: false
    },
    {
      id: "rome-hayes",
      speaker: "CHRONOS · PROFESSOR HAYES",
      prompt: "ASK HAYES ABOUT ROME",
      position: places.hayes.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("rome-kade") && !s.has("hedda"),
      pages: [
        "\"Something Roman in a drawer.\" Hayes doesn't even pretend to be offended. He opens a drawer, and takes out a little silver coin in a plastic sleeve. \"The oldest thing I own. A denarius, dug up by the Forum in 1911, in a layer of ash dated to the spring of 44 BC.\"",
        "Where the head of some general or god should be, there's a circle, crossed by a small line. \"THE LEGACY's mark,\" says Hayes. \"On a Roman coin. I've kept it in a drawer for thirty years because nobody would have believed me.\"",
        "He puts it in your hand. \"Take it. Wardrobe has a tunic for you, and sandals, and a cloak. Don't drink the water, don't get involved in politics, and whatever you do,\" he says, \"stay away from the theatre of Pompey tomorrow.\""
      ],
      repeatPages: () => ["\"Stay away from the theatre of Pompey,\" says Hayes. \"Tomorrow especially.\""],
      clue: "Professor Hayes's oldest coin: a Roman denarius from the Forum, spring 44 BC, with THE LEGACY's circle and line where a head should be. He gave it to you.",
      done: false
    },

    // ---- Rome, 14 March 44 BC ----
    {
      id: "rome-home",
      speaker: "ROME · WHERE YOU ARRIVED",
      prompt: "SIGNAL CHRONOS",
      position: places.romeArrival,
      range: 1.4,
      markerHeight: 1.6,
      pages: ["You stand under the arch where you arrived and press the stud inside your cuff. The shouting fades, and then everything is bright."],
      repeatPages: () => ["The shouting, then bright light."],
      action: places.jumpHome,
      done: false
    },
    {
      id: "rome-baker",
      speaker: "ROME · FELIX, A BAKER",
      prompt: "TALK TO THE BAKER",
      position: places.baker.position,
      range: 2.4,
      markerHeight: 2.6,
      turnToFace: places.baker,
      pages: [
        "A big bald man white with flour to the elbows is slapping loaves onto his counter as if they owed him money. \"Bread! Bread for the Ides! Two for an as!\" He looks you over. \"You're not from round here. Nobody from round here has teeth like that.\"",
        "\"A stone that glows? Ha!\" He jerks his thumb across the street. \"Lycus, the Greek. Sells stones, says they're magic, they're not. Except yesterday he was dancing in the street. Said he'd sold one to a foreign lady for more than I make in a year.\""
      ],
      repeatPages: () => ["\"Two for an as!\" says Felix. \"Lycus is across the way.\""],
      clue: "Felix the baker: Lycus, the Greek across the street, sells stones, and yesterday sold one to a foreign lady for a fortune.",
      done: false
    },
    {
      id: "rome-boy",
      speaker: "ROME · MARCUS, A BOY AT THE FOUNTAIN",
      prompt: "TALK TO THE BOY",
      position: places.boy.position,
      range: 2.0,
      markerHeight: 2.0,
      turnToFace: places.boy,
      pages: [
        "A skinny boy with wet hair is sitting on the edge of the fountain, kicking his heels. \"I saw a lady come out of nowhere. Yesterday, at dawn, right there.\" He points at the paving under the arch, where you arrived. \"A flash, like lightning, and then she was standing there in a grey cloak. Nobody believes me.\"",
        "\"She gave me this to keep quiet.\" He opens his fist: a little silver coin, and on it, where a head should be, a circle crossed by a line. \"So I'm keeping quiet.\" He closes his fist. \"Except to you. You came out of the lightning too, didn't you?\""
      ],
      repeatPages: () => ["\"I'm keeping quiet,\" says Marcus, loudly."],
      clue: "Marcus, a boy at the fountain: yesterday at dawn a woman in a grey cloak appeared under the arch in a flash. She paid him to keep quiet with a coin marked with THE LEGACY's circle and line.",
      done: false
    },
    {
      id: "rome-wine",
      speaker: "ROME · DRUSILLA, AT THE WINE SHOP",
      prompt: "TALK TO THE WINE SELLER",
      position: places.wine.position,
      range: 2.4,
      markerHeight: 2.5,
      turnToFace: places.wine,
      pages: [
        "A woman in a dusty blue dress is wiping cups behind a counter of wine jars. \"Drusilla. Wine, water, or bad news?\" She doesn't wait. \"A foreign woman took my room upstairs. Paid a month in advance, in coins I've never seen, and asked for no change.\"",
        "\"Out at dawn, back at dusk, talks to nobody. At night she writes in a little book with no pages. Just a piece of glass, that glows.\" She puts down the cup. \"I don't ask. In this city, this month, you don't ask anybody anything.\""
      ],
      available: (s) => !s.has(ROME_DUSK),
      repeatPages: () => ["\"In this city, this month, you don't ask,\" says Drusilla."],
      clue: "Drusilla, the wine seller: a foreign woman has taken the room above her shop, paid in strange coins, goes out at dawn and back at dusk, and at night writes on a glowing piece of glass.",
      done: false
    },
    {
      id: "lycus",
      speaker: "ROME · LYCUS, A SELLER OF STONES",
      prompt: "TALK TO THE STONE SELLER",
      position: places.lycus.position,
      range: 2.4,
      markerHeight: 2.5,
      turnToFace: places.lycus,
      available: (s) => count(STREET, s.has) >= 3 && !s.has(ROME_DUSK),
      pages: [
        "An old Greek with a white beard is arranging stones on a cloth: amber, jet, a green stone with a fly in it. \"Lycus, of Massilia. Every stone here has a story, and the stories are free.\" Then he sees your face, and stops smiling. \"Ah. You've come about the other one.\"",
        "He looks up and down the street, and lifts a corner of the cloth. Under it, a little clear crystal, no bigger than a fingernail, glowing faintly blue in the shade. Exactly like Dr. Brandt's. \"From a cave in the mountains, far to the north, beyond the Alps. The traders bring them down. They hold the sun.\"",
        "\"There were two. Yesterday a woman in a grey cloak bought the other, for a bag of silver like this.\" He shows you a coin: the circle and the line. \"She asked where they come from, and I told her, and she wrote it on her glass. Then she asked if there were more. I said no.\" He covers the stone. \"I lied.\"",
        {
          question: "\"So. You want this one too, I suppose. Everybody wants something, this week.\"",
          options: [
            {
              label: "Buy it with Hayes's old coin.",
              id: "coin",
              replies: ["You put Hayes's coin on his cloth. Lycus picks it up, and bites it, and grins with every one of his six teeth. \"Hers! One of hers. Well, silver is silver.\" He wraps the little crystal in a scrap of linen and presses it into your hand. \"It's yours. May it bring you more luck than it's bringing her.\""],
              decision: "You bought Lycus's last glowing stone with Hayes's coin."
            },
            {
              label: "Tell him to hide it, and sell it to nobody.",
              id: "hide",
              replies: ["\"Nobody?\" He looks at you for a long moment. Then he puts the little crystal in his mouth, in his cheek, like a sweet. \"Nobody,\" he says thickly. \"If she comes back, I'll swallow it. I've swallowed worse.\""],
              decision: "You told Lycus to hide his last stone and sell it to nobody."
            },
            {
              label: "Ask him to point her out when she comes back.",
              id: "follow",
              replies: ["\"Point her out.\" He strokes his beard. \"She comes back up the street at dusk, from the Forum, every day. When I see the grey cloak, I'll whistle.\" He whistles, softly, two notes. \"Like that. Then you're on your own.\""],
              decision: "You asked Lycus to point out the woman in grey when she comes back."
            }
          ]
        }
      ],
      repeatPages: (s) => [lycusChoice(s) === "follow" ? "\"Two notes,\" says Lycus, and whistles them. \"At dusk.\"" : "\"Every stone has a story,\" says Lycus. \"That one's yours now.\""],
      clue: "Lycus, a Greek who sells stones: the glowing stones come from a cave in the mountains beyond the Alps. Yesterday the woman in grey bought one of his two, paid in coins with THE LEGACY's mark, and wrote down where they come from on her glowing glass.",
      done: false
    }
 ,

    // ---- Chapter two (1.18): dusk ----
    {
      id: "rome-wait",
      speaker: "ROME · THE FOUNTAIN",
      prompt: "WAIT FOR DUSK",
      position: places.waitSpot,
      range: 1.6,
      markerHeight: 1.6,
      available: (s) => s.has(IDES_CHAPTER_END) && !s.has(ROME_DUSK),
      pages: (s) => [lycusChoice(s) === "follow"
        ? "You sit on the edge of the fountain and wait. The shadows climb the houses. Felix sells his last loaf. The temple turns gold, then pink. And then, from across the street, softly, two notes: Lycus's whistle."
        : "You sit on the edge of the fountain and wait. The shadows climb the houses. Felix sells his last loaf. The temple turns gold, then pink, and the lamps are lit in the shops."],
      repeatPages: () => ["Dusk."],
      action: places.waitForDusk,
      done: false
    },
    {
      id: "rome-wine-dusk",
      speaker: "ROME · DRUSILLA, AT THE WINE SHOP",
      prompt: "TALK TO DRUSILLA",
      position: places.wine.position,
      range: 2.4,
      markerHeight: 2.5,
      turnToFace: places.wine,
      available: (s) => s.has(ROME_DUSK),
      pages: (s) => [
        lycusChoice(s) === "follow"
          ? "\"She went up five minutes ago, grey cloak and all, and Lycus whistling like a blackbird across the street.\" Drusilla doesn't look up from her cups. \"Very subtle, the pair of you.\""
          : "\"She's back. Went up five minutes ago, grey cloak and all, and didn't say good evening.\" Drusilla doesn't look up from her cups.",
        "\"The back stairs are beside my counter. The door at the top doesn't lock; I've been meaning to fix it for nine years.\" She puts a cup down, very carefully. \"I didn't see you go up. I don't see anything. I sell wine.\""
      ],
      repeatPages: () => ["\"I sell wine,\" says Drusilla. \"That's all I do.\""],
      clue: "Drusilla: the woman in grey is back in her room. The back stairs beside the wine shop go up to it, and the door doesn't lock.",
      done: false
    },
    {
      id: "rome-stairs",
      speaker: "ROME · THE BACK STAIRS",
      prompt: "GO UP THE STAIRS",
      position: places.stairs,
      range: 1.4,
      markerHeight: 1.8,
      available: (s) => s.has("rome-wine-dusk"),
      pages: (s) => [s.has("hedda") ? "The stairs creak all the way up. The room is empty now." : "The stairs creak on every step. At the top, a door that doesn't lock, and lamplight under it, and the smell of lamp oil."],
      repeatPages: () => ["Up the creaking stairs."],
      action: places.goUpstairs,
      done: false
    },
    {
      id: "rome-room-exit",
      speaker: "ROME · THE DOOR",
      prompt: "GO DOWN TO THE STREET",
      position: places.roomExit,
      range: 1.3,
      markerHeight: 1.8,
      pages: ["Down the creaking stairs, into the street."],
      repeatPages: () => ["Down to the street."],
      action: places.goDownstairs,
      done: false
    },
    {
      id: "hedda",
      speaker: "ROME · THE WOMAN IN GREY",
      prompt: "TALK TO THE WOMAN IN GREY",
      position: places.hedda.position,
      range: 2.4,
      markerHeight: 2.5,
      turnToFace: places.hedda,
      available: (s) => !s.has("hedda"),
      pages: (s) => [
        "She's at the window, watching the street, and she doesn't turn round. \"You took your time. The tunic is wrong, by the way. Nobody here has worn that red since Sulla.\" Then she turns. Fair hair, pinned up; a face that would look at home in a library. \"Dr. Hedda Wolff. Historian. You'll be from Chronos.\"",
        "\"Don't look so surprised. Your ring makes a noise like a church bell when it opens. We've been listening to it for years.\" She nods at the table: a slab of glowing glass, and beside it, in a little brass cage, Lycus's stone. \"The Gesellschaft des Erbes. You call us THE LEGACY, I believe. We think of ourselves as a society of historians.\"",
        ({
          coin: "\"And you bought the old Greek's other stone. With one of my own coins.\" She almost laughs. \"Somebody in your time must have found one in the ash, and kept it in a drawer. How long have you had it? Thirty years?\"",
          hide: "\"And the old Greek wouldn't sell me his other stone this morning, at any price. He kept talking with his mouth full.\" She looks at you. \"That was you, wasn't it.\"",
          follow: "\"And the old Greek whistled when I came up the street. Two notes. Very subtle.\" She looks at you. \"I assume he was whistling for you.\""
        } as Record<string, string>)[lycusChoice(s) ?? ""] ?? "",
        "\"I came to find where the stones begin. Now I know: a cave beyond the Alps, two thousand years of traders. In my time it's a hole in a hillside that nobody has ever thought to dig.\" She touches the glass. \"I go home in an hour. To Berlin. Where things are about to become very difficult for everyone.\"",
        {
          question: "\"So. You've come up the stairs. What now?\"",
          options: [
            {
              label: "Tell her what the stones did in 1905.",
              id: "persuade",
              replies: ["You tell her about the Sonnhorn: the shooting stars, the dawn through crystal nine, and a ring in 2048 whose heart is one of those stones. She listens without moving. At the end she sits down. \"Then you're telling me they're not ours to collect,\" she says. \"They're everyone's.\" She pushes the brass cage across the table, to you. Then she presses something at her wrist, and the room flashes white, and she's gone."],
              decision: "You talked Dr. Wolff into leaving her stone behind."
            },
            {
              label: "Take the stone while she talks.",
              id: "take",
              replies: ["While she talks you lift the brass cage off the table, and she watches you do it, and doesn't stop you. \"Keep it,\" says Dr. Wolff. \"We know where they come from now. We'll dig.\" She presses something at her wrist. \"Berlin will be ready for you.\" The room flashes white, and she's gone."],
              decision: "You took Dr. Wolff's stone from under her nose."
            },
            {
              label: "Let her go, and read the glass as she leaves.",
              id: "read",
              replies: ["\"Nothing,\" you say. \"Go home.\" She looks at you as if you've failed a test, and picks up her glass, and in the second before she presses her wrist you read it upside down: a street in Berlin, a house number, and a date. 30 January 1933. Then the room flashes white, and she's gone."],
              decision: "You let Dr. Wolff go, and read her destination: Berlin, 30 January 1933."
            }
          ]
        }
      ],
      repeatPages: () => ["The window, the street, and nobody."],
      clue: "Dr. Hedda Wolff, historian, of the Gesellschaft des Erbes in Berlin (THE LEGACY), came to Rome to find where the stones begin: a cave beyond the Alps. She has gone home to Berlin, 1933.",
      done: false
    },
    {
      id: "rome-table",
      speaker: "ROME · HER TABLE",
      prompt: "LOOK AT THE TABLE",
      position: places.table,
      range: 1.3,
      markerHeight: 1.6,
      available: (s) => s.has("hedda"),
      pages: (s) => [heddaChoice(s) === "take" || heddaChoice(s) === "persuade"
        ? "The oil lamp, still burning. A ring of dust where the glass lay. A Roman coin with a circle and a line on it, left for the rent, and a pile of them more for Drusilla than she'll earn this year."
        : "The oil lamp, still burning. A ring of dust where the glass lay, and an empty space where the brass cage was. A pile of coins with a circle and a line on them, for Drusilla."],
      repeatPages: () => ["The lamp, the coins, and nothing else."],
      done: false
    },
    {
      id: "rome-hayes-end",
      speaker: "CHRONOS · PROFESSOR HAYES",
      prompt: "TELL HAYES ABOUT ROME",
      position: places.hayes.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("hedda") && !s.has("lenz"),
      pages: (s) => [
        "Hayes listens to all of it, standing up, which he never does. \"Wolff. Hedda Wolff.\" He goes to his shelves and comes back with a thin book in German, foxed and brown. \"A history of the Roman coinage, Berlin, 1932. By H. Wolff. I bought it for the pictures.\"",
        heddaChoice(s) === "read"
          ? "\"The thirtieth of January 1933.\" He doesn't need to look it up; nobody does. \"The day the new chancellor is sworn in. The day everything in Berlin begins to go wrong. And THE LEGACY has an address there.\""
          : "\"Kade traced her jump home from the echo. Berlin, the thirtieth of January 1933.\" He doesn't need to look that up; nobody does. \"The day the new chancellor is sworn in. The day everything in Berlin begins to go wrong.\"",
        "\"That's where they began, then, and that's where they are. The Gesellschaft des Erbes, founded 1889.\" He closes the book. \"One more jump. The last one, I think. Get some sleep first.\""
      ],
      repeatPages: () => ["\"Berlin,\" says Hayes. \"Get some sleep first.\""],
      clue: "Professor Hayes: Dr. Wolff went home to Berlin, 30 January 1933, the day the new chancellor was sworn in. The Gesellschaft des Erbes is there. One more jump.",
      done: false
    }
  ];
}