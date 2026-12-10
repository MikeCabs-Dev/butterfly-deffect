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
    text: "Chapter one of THE SEVENTH RIPPLE is over. Chapter two is still to come. Read the timeline wall, or walk round the club.",
    isComplete: () => false
  }
];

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
      available: (s) => s.has("vale-debrief"),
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
      available: (s) => s.has("ripple-summons"),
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
      pages: ["You stand where you arrived and press the stud inside your cuff. The snow stops falling, and then everything is bright."],
      repeatPages: () => ["You press the stud inside your cuff. Snow, cold, then bright light."],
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
      available: (s) => !(s.has("sal") && s.has("doorman")), // then the choice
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
      available: (s) => s.has("sal") && s.has("doorman"),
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
      available: cameInFront,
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
      available: (s) => way(s) === "back",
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
    }
  ];
}
