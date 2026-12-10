// The story content for the third mission, THE OTHER TRAVELLER (Prototype 1.5): Lisbon, October 1908.
// A woman appears in three photographs taken in Lisbon that autumn, wearing a Chronos cuff stud: the one you press
// to come home. Chronos has never sent anyone to 1908. Chapter one: from Shaw's briefing to choosing how to approach
// her. All of it is the game's own story, with made-up people, never real history.
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable, StoryView } from "./interactions";
import type { Objective, Progress } from "./story";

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
  {
    // The end of what's built so far: chapter two comes in a later version.
    mission: LISBON_MISSION_TITLE,
    text: "End of chapter one. Chapter two is still to come. Explore Lisbon, or signal Chronos where you arrived, at the top of the street.",
    isComplete: () => false
  }
];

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
      available: (s) => s.has("paris-debrief"),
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
      repeatPages: () => ["\"Lisbon. The woman with our stud.\" Shaw doesn't look up. \"Go.\""],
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
      available: (s) => s.has("lisbon-briefing") && s.has("hayes-celeste"),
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
      pages: [
        "\"O Século! Diário de Notícias! Ten réis, senhor!\" The boy looks you up and down. \"You're English. English pay twenty.\"",
        "\"Sequeira? The photographer? Halfway down, on the right, with all the faces in the window. He took mine once for nothing, to test a new lens. I came out looking like a ghost.\"",
        "\"There's another English. A lady. She buys the papers in English from me, every day, and the shipping news. She never reads the front. Only the ships.\""
      ],
      repeatPages: () => ["\"Twenty réis, senhor. The English lady pays twenty too. She reads the ships.\""],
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
      pages: [
        "The conductor is smoking beside his tram, which isn't going anywhere. \"The line's down at the bottom. A cart. Twenty minutes, they say, which in Lisbon means an hour.\"",
        "\"Electric, these. Since 1901. Before that, mules.\" He pats the yellow paint. \"The mules were slower, but they never stopped for no reason. Last Tuesday every tram on the hill stopped dead at the same moment, for a breath, and then went on. Nobody knows why.\"",
        "\"Photographs? Sequeira. He was out here with his big camera that afternoon, as it happens. Taking the view. He took me, and the tram, and whoever else was in the way.\""
      ],
      repeatPages: () => ["\"Every tram on the hill, senhor. For one breath. Like the city held its breath.\""],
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
      pages: (s) => [s.has("traveller")
        ? "The Pensão Estrela: four floors of blue tiles, a brass bell, and a window at the very top. Chapter two will open that door."
        : "The Pensão Estrela: four floors of blue tiles and a brass bell. A card in the window: QUARTOS · ROOMS · CHAMBRES. The door is locked."],
      repeatPages: (s) => [s.has("traveller") ? "The window at the top. Not yet." : "The door is locked."],
      done: false
    },
    {
      id: "lisbon-view",
      speaker: "LISBON · THE TERRACE",
      prompt: "LOOK OUT OVER THE RIVER",
      position: places.viewSpot,
      range: 1.4,
      markerHeight: lift(places.viewSpot, 1.6),
      pages: [
        "Below the railing the roofs fall away, red and orange, to the river: so wide it could be the sea, silver now, with the low far bank going blue.",
        "A steamer is coming in slowly, trailing smoke. On the terrace, nobody looks at it but you."
      ],
      repeatPages: () => ["The river, and the roofs, and a steamer coming in."],
      done: false
    }
  ];
}

// The notice when you jump to Lisbon.
export function lisbonArrivalNote(s: StoryView): string {
  return s.has("traveller")
    ? "Lisbon again. Gulls, tram bells, the smell of the river. At the bottom of the street, the Pensão Estrela keeps its secrets."
    : "Warm stone, tram bells, gulls, washing in the sun. And at the bottom of the street, the river, wide as the sea.";
}
