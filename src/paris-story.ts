// The story content for the second mission, THE IMPOSSIBLE MACHINE (Prototype 1.2): Paris, May 1889.
// The Société de l'Héritage (THE LEGACY, in French) has a pavilion at the Exposition Universelle that no record can
// account for, and Céleste Vautrin, an engineer who worked for them, vanished in the week the exhibition opened.
// Chapter one: from Shaw's new briefing to getting inside the Société's pavilion.
// Writing story here never touches the game's logic (see story.ts for the first mission).
import { Vector3, TransformNode } from "@babylonjs/core";
import type { Interactable, StoryView } from "./interactions";
import type { Objective, Progress } from "./story";

export const PARIS_MISSION_TITLE = "THE IMPOSSIBLE MACHINE";

// Marked when you first arrive in Paris (main.ts, after the jump).
export const PARIS_ARRIVED = "paris-arrived";
// The first objective in Paris: talk to any 2 of the people on the avenue (or go straight to Jules).
const PARIS_LOCALS = ["lamplighter", "flower-seller", "cafe-owner", "journalist"];
const LOCALS_NEEDED = 2;
const localsTalkedTo = (p: Progress) => PARIS_LOCALS.filter(id => p.finished.has(id)).length;
const searchedPavilion = (s: { has: (id: string) => boolean }) => s.has("bolt-ring") && s.has("blueprint");

export const PARIS_OBJECTIVES: Objective[] = [
  {
    mission: PARIS_MISSION_TITLE,
    text: "Step into the ring. The technician will set it for Paris, May 1889.",
    isComplete: (p) => p.finished.has(PARIS_ARRIVED)
  },
  {
    mission: PARIS_MISSION_TITLE,
    text: (p) => `Ask around the Champ de Mars about the Société's green pavilion (${Math.min(localsTalkedTo(p), LOCALS_NEEDED)} of ${LOCALS_NEEDED}).`,
    isComplete: (p) => localsTalkedTo(p) >= LOCALS_NEEDED || p.finished.has("jules")
  },
  {
    mission: PARIS_MISSION_TITLE,
    text: "Find Céleste's brother, Jules. He waits under the chestnuts across from the Société's pavilion every evening.",
    isComplete: (p) => p.finished.has("jules")
  },
  { mission: PARIS_MISSION_TITLE, text: "Get past Gaston, the guard at the Société's door.", isComplete: (p) => p.finished.has("guard") },
  { mission: PARIS_MISSION_TITLE, text: "Go into the Société's pavilion.", isComplete: (p) => p.finished.has("pavilion-door") },
  {
    mission: PARIS_MISSION_TITLE,
    text: "Search the pavilion before Gaston's ten minutes are up.",
    isComplete: (p) => searchedPavilion({ has: (id) => p.finished.has(id) })
  },
  // ---- Chapter two (1.3): night falls. Each answer you gave Gaston has its own way into Céleste's room. ----
  {
    mission: PARIS_MISSION_TITLE,
    text: (p) => {
      const has = (id: string) => p.finished.has(id);
      switch (p.choices.get("guard")) {
        case "bribe":
          return !has("grey-man")
            ? "Night has fallen. A gentleman in grey is waiting on the avenue, by the gate to the Avenue de Suffren."
            : "Céleste's landlady, Madame Roux, is by the gate to the Avenue de Suffren. Ask her to let you up.";
        case "lie":
          return !has("inspector")
            ? "Night has fallen. A real inspector from the Commission is at the Société's door, asking for his colleague."
            : !has("lucien-deal") ? "Lucien Bréval saved your skin. He's on the café terrace, and he wants his story."
            : "Lucien sent you to Céleste's landlady, Madame Roux, by the gate to the Avenue de Suffren.";
        default:
          return "Night has fallen. Gaston wants a word with you, at the Société's door.";
      }
    },
    isComplete: (p) => hasWayToRoom({ has: (id) => p.finished.has(id) })
  },
  {
    mission: PARIS_MISSION_TITLE,
    text: "Go to Céleste's room, through the gate onto the Avenue de Suffren.",
    isComplete: (p) => p.finished.has("lodgings-gate")
  },
  { mission: PARIS_MISSION_TITLE, text: "Céleste left a letter for Jules. Read it.", isComplete: (p) => p.finished.has("letter") },
  {
    mission: PARIS_MISSION_TITLE,
    text: "Take what the letter says to Jules. At night he waits at the workmen's gate, at the end of the avenue.",
    isComplete: (p) => p.finished.has("jules-night")
  },
  {
    mission: PARIS_MISSION_TITLE,
    text: "Find Céleste on the tower's first floor. The night foreman knows where.",
    isComplete: (p) => p.finished.has("celeste")
  },
  {
    // The end of what's built so far: chapter three comes in a later version.
    mission: PARIS_MISSION_TITLE,
    text: "End of chapter two: Céleste is found. Chapter three is still to come. Explore Paris, or signal Chronos where you arrived, at the top of the avenue.",
    isComplete: () => false
  }
];

// (1.3) Night falls on the Champ de Mars once you've searched the Société's pavilion (the end of chapter one).
export const parisNight = (s: { has: (id: string) => boolean }) => s.has("bolt-ring") && s.has("blueprint");
// A way into Céleste's room: her key from Gaston (the truth), or her landlady (the bribe and the lie).
const hasWayToRoom = (s: { has: (id: string) => boolean }) => s.has("gaston-night") || s.has("roux");

const seenAtBarge = (s: StoryView) => s.choice("seen") === "yes";
const night = (s: StoryView) => parisNight(s);
const guardWas = (s: StoryView, answer: string) => s.choice("guard") === answer;
// THE LEGACY's man in grey is on your trail in Paris if you bribed Gaston, or if he saw you at the barge.
export const greyOnYourTrail = (s: StoryView) => guardWas(s, "bribe") || seenAtBarge(s);

// The end of chapter two: Céleste is found. What she told you depends on what you told her; and Gaston's answer.
export const PARIS_CHAPTER_TWO_END = "paris-chapter-2-end";
export const PARIS_CHAPTER_TWO_END_TITLE = "END OF CHAPTER TWO";
export const parisChapterTwoComplete = (has: (id: string) => boolean) => has("celeste");
export function parisChapterTwoEndText(s: StoryView): string {
  const told = ({
    truth: "She told you everything: the man in grey who stood in her ring for one breath, and the heart of the machine, hidden at the top of the tower.",
    half: "She told you some of it. The rest, and the part that makes the machine work, she's keeping until she trusts you.",
    nothing: "She told you almost nothing. Until she knows who you are, the tower keeps her secrets."
  } as Record<string, string>)[s.choice("celeste") ?? ""] ?? "";
  const gaston = ({
    truth: "Gaston is on your side.",
    bribe: "THE LEGACY's man knows you're in Paris, and what you paid.",
    lie: "And Lucien Bréval of Le Figaro wants the whole story, with his name on it."
  } as Record<string, string>)[s.choice("guard") ?? ""] ?? "";
  return "Céleste Vautrin is alive, hiding among the riveters on the tower's first floor. THE LEGACY has her machine, somewhere by the river. " +
    told + " " + gaston;
}

// The end of chapter one in Paris: what you found, and how you got past Gaston.
export const PARIS_CHAPTER_END = "paris-chapter-1-end";
export const PARIS_CHAPTER_END_TITLE = "END OF CHAPTER ONE";
export const parisChapterComplete = (has: (id: string) => boolean) => has("bolt-ring") && has("blueprint");
export function parisChapterEndText(s: StoryView): string {
  const gaston = ({
    truth: "Gaston let you in for Céleste's sake. He'll keep your secret as long as he can.",
    bribe: "Twenty francs bought you ten minutes. Gaston's silence may cost more, and THE LEGACY can pay it.",
    lie: "Gaston thinks he let in an inspector from the Commission. When a real one comes, he'll remember your face."
  } as Record<string, string>)[s.choice("guard") ?? ""] ?? "";
  return "Céleste Vautrin built something for THE LEGACY: a ring three metres across that burned the floor it stood on. " +
    "It isn't here any more, and neither is she. Somewhere in Paris there is a machine like the one at Chronos, a hundred and fifty years too early. " +
    gaston + (seenAtBarge(s) ? " And THE LEGACY's man in grey told Gaston to expect your face." : "");
}
export function parisDecisions(s: StoryView): string[] {
  return [({
    truth: "You told Gaston the truth about Céleste.",
    bribe: "You bribed Gaston.",
    lie: "You lied to Gaston: an inspector from the Commission."
  } as Record<string, string>)[s.choice("guard") ?? ""] ?? "", ({
    truth: "You told Céleste the truth: you come from 2048.",
    half: "You told Céleste a half-truth: an investigator from London.",
    nothing: "You told Céleste nothing about yourself."
  } as Record<string, string>)[s.choice("celeste") ?? ""] ?? ""].filter(Boolean);
}

// What the Paris story needs from the world (filled in by main.ts).
export type ParisPlaces = {
  shaw: TransformNode;
  hayes: TransformNode;
  technician: TransformNode;
  ringSpot: Vector3;
  jumpByRing: () => void;          // the ring: off to wherever the technician set it (or nowhere, "not yet")
  parisArrival: Vector3;           // where you arrive in Paris (and where you signal to go home)
  jumpHome: () => void;
  lamplighter: TransformNode;
  flowerSeller: TransformNode;
  cafeOwner: TransformNode;
  journalist: TransformNode;
  jules: TransformNode;
  guard: TransformNode;
  societyDoor: Vector3;            // stand here to go into the Société's pavilion
  enterPavilion: () => void;
  pavilionExit: Vector3;           // inside, by the door
  leavePavilion: () => void;
  ringMarks: Vector3;              // inside: the ring of cut bolts
  blueprint: Vector3;              // inside: the drafting table
  // (1.3) Chapter two
  grey: TransformNode;             // THE LEGACY's man in grey (on the avenue at night)
  inspector: TransformNode;        // the real Commission inspector (the lie only)
  roux: TransformNode;             // Céleste's landlady
  lodgingsGate: Vector3;           // the gate onto the Avenue de Suffren
  enterLodgings: () => void;
  lodgingsExit: Vector3;           // inside Céleste's room, by the door
  leaveLodgings: () => void;
  letterSpot: Vector3;
  notebookSpot: Vector3;
  ticketSpot: Vector3;
  climbTower: () => void;          // up the north pillar's stairs with Jules
  towerStairs: Vector3;            // on the first floor, the stairs down
  descendTower: () => void;
  julesDeck: TransformNode;        // Jules again, up on the first floor
  foreman: TransformNode;
  celeste: TransformNode;
  towerView: Vector3;              // at the railing
};

export function createParisInteractables(places: ParisPlaces): Interactable[] {
  return [
    // ---- Chronos HQ, 2048: the new briefing ----
    {
      // Shaw's second briefing, once the first mission's debrief is done.
      id: "paris-briefing",
      speaker: "CHRONOS · DR. SHAW, DIRECTOR",
      prompt: "REPORT TO DR. SHAW",
      position: places.shaw.position,
      range: 2.3,
      markerHeight: 2.6,
      turnToFace: places.shaw,
      available: (s) => s.has("debrief"),
      pages: (s) => [
        "Shaw turns her tablet round so you can see it. A photograph: a young woman in an engineer's apron, beside a machine of brass and glass, squinting at the camera as if it had interrupted her.",
        "\"Céleste Vautrin. Engineer. Paris, May 1889: the Exposition Universelle. The world's fair, the iron tower, electric light on the Champ de Mars.\"",
        "\"Among the pavilions, there's one the records can't agree on. The Société de l'Héritage. No architect, no exhibitor's licence, no visitors' book. THE LEGACY, in French.\"",
        "\"Céleste worked for them. In the week the exhibition opened, she vanished. And this morning her name began to vanish too, out of the registers, the papers, the patents. Sound familiar?\"",
        s.choice("debrief") === "report"
          ? "\"Your report on the 2048 page went up the line. Nobody upstairs has said a word about it since.\" She taps the desk. \"That worries me more than the page did.\""
          : "She lowers her voice. \"And the page we spoke about. Still between us. If THE LEGACY knew about 2048 in 1888, I want to know what they were building in 1889.\"",
        "\"Find out what she built, and what happened to her. Wardrobe has Paris things for you at the ring: lighter cloth, it's spring there. Tell the technician where you're going.\""
      ],
      repeatPages: () => ["\"Paris. The ring. Céleste Vautrin.\" She doesn't look up. \"Go.\""],
      clue: "Chronos briefing: Céleste Vautrin, an engineer working for the Société de l'Héritage (THE LEGACY) at the Paris exhibition of May 1889, vanished. Her name is vanishing from the record.",
      done: false
    },
    {
      // Hayes's word about Paris, once he has asked his question (story.ts) and Shaw has briefed you.
      id: "hayes-paris",
      speaker: "CHRONOS · PROFESSOR HAYES, ARCHIVIST",
      prompt: "TALK TO PROFESSOR HAYES",
      position: places.hayes.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      // (1.3) Not while you have Céleste's card to give him (hayes-ticket, below).
      available: (s) => s.has("paris-briefing") && s.has("hayes-question") && !(s.has("ticket") && !s.has("hayes-ticket")),
      pages: [
        "Hayes has a new book open: engravings of the exhibition. \"Paris, 1889. Thirty-two million visitors. A gallery of machines a quarter of a mile long. And the tower, which every artist in Paris signed a letter against.\"",
        "\"The Société de l'Héritage I can find nowhere. Not in the catalogue, not in the newspapers. Which, for a pavilion on the Champ de Mars, is a remarkable piece of work.\"",
        "\"One thing from an old man who has read too many memoirs. In Paris a franc opens more doors than a lie, and closes fewer. The truth, now and then, opens the best ones.\"",
        "He smiles. \"Bring me back something for the archive. Even a ticket.\""
      ],
      repeatPages: () => ["\"A franc, a lie, or the truth. Choose well. And bring me a ticket.\""],
      clue: "Professor Hayes: in Paris a franc opens more doors than a lie, and closes fewer; the truth now and then opens the best ones.",
      done: false
    },
    {
      // The ring, from the second mission on: the technician asks where to. (The answer isn't a story decision:
      // main.ts only remembers the destination for the jump.)
      id: "ring",
      speaker: "CHRONOS · JUMP TECHNICIAN",
      prompt: "STEP INTO THE RING",
      position: places.ringSpot,
      range: 1.4,
      markerHeight: 1.6,
      available: (s) => s.has("paris-briefing"),
      pages: (s) => [
        {
          question: s.has(PARIS_ARRIVED)
            ? "The technician looks up from the jump desk. \"Where to? Paris again, or Whitechapel?\""
            : "The ring begins to hum as you step onto the pad. The technician looks up from the jump desk. \"Where to? Dr. Shaw says Paris, but the old coordinates are still in.\"",
          options: [
            {
              label: "Paris, May 1889.",
              id: "paris",
              replies: ["\"Paris. The Champ de Mars, an evening in May.\" The ring begins to sing, and the cold comes up through your boots. \"Mind the tower. Everyone does.\""],
              decision: ""
            },
            {
              label: "Whitechapel, 1888.",
              id: "whitechapel",
              replies: ["\"Whitechapel. Fog and horses.\" The ring begins to sing, and the cold comes up through your boots."],
              decision: ""
            },
            {
              label: "Not yet.",
              id: "stay",
              replies: ["You step back off the pad. The hum dies away. \"Whenever you're ready,\" says the technician."],
              decision: ""
            }
          ]
        }
      ],
      action: places.jumpByRing,
      done: false
    },

    // ---- Paris, May 1889: the Champ de Mars ----
    {
      // Where you arrive: you can go home from here at any time.
      id: "paris-home",
      speaker: "PARIS · WHERE YOU ARRIVED",
      prompt: "SIGNAL CHRONOS",
      position: places.parisArrival,
      range: 1.4,
      markerHeight: 1.6,
      pages: ["You stand where you arrived and press the stud inside your cuff. The warm evening turns cold, then bright."],
      repeatPages: () => ["You press the stud inside your cuff. The evening turns cold, then bright."],
      action: places.jumpHome,
      done: false
    },
    {
      id: "lamplighter",
      speaker: "PARIS · PÈRE ANSELME, LAMPLIGHTER",
      prompt: "TALK TO THE LAMPLIGHTER",
      position: places.lamplighter.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.lamplighter,
      pages: [
        "\"Bonsoir, monsieur.\" He nods up at the tall lamps down the middle of the avenue, with their white globes. \"Arc lights. Like little moons. Thirty years I've lit the gas in this quarter, and next year they'll do it all with a switch.\"",
        "\"Every pavilion goes dark at eleven, by order of the Commission. All but one.\" He points his pole at the small green pavilion on the right. \"The Société's. Lit all night, every night this week. By electricity. Who exhibits to nobody at three in the morning?\"",
        "\"And on Monday night, near midnight, every arc lamp on the Champ de Mars dimmed at once. Just for a moment. Like a breath.\" He crosses himself. \"Thirty years. I've never seen the like.\""
      ],
      repeatPages: (s) => [s.has("bolt-ring")
        ? "\"You've been in there? Then you know more than me, monsieur, and I'd rather not.\""
        : "\"Like a breath, monsieur. Every lamp at once.\""],
      clue: "Père Anselme, the lamplighter: the Société's pavilion is lit all night by electricity. On Monday near midnight every arc lamp on the Champ de Mars dimmed at once, for a moment.",
      done: false
    },
    {
      id: "flower-seller",
      speaker: "PARIS · MARGOT, FLOWER SELLER",
      prompt: "TALK TO THE FLOWER SELLER",
      position: places.flowerSeller.position,
      range: 2.0,
      markerHeight: 2.3,
      turnToFace: places.flowerSeller,
      available: (s) => !night(s), // she goes home at nightfall
      pages: [
        "\"Violettes! Muguet! Lily of the valley for luck, monsieur, it's May!\"",
        "\"The green pavilion? Nobody buys flowers there. Except her. Mademoiselle Céleste. A bunch of violets every morning, for her desk, she said. She liked something alive in there.\"",
        "\"Not since Monday. Her brother stands under the chestnuts across from it every evening now, like a dog waiting at a door. Poor Jules.\""
      ],
      repeatPages: (s) => [s.has("jules")
        ? "\"You found Jules? Give him these, from me.\" She tucks a few violets into your buttonhole and won't take a sou."
        : "\"Violettes! Oh, it's you. Jules is under the chestnuts, across from the green pavilion.\""],
      clue: "Margot, the flower seller: Céleste Vautrin bought violets every morning on her way into the Société's pavilion, until Monday. Her brother Jules waits under the chestnuts across from it every evening.",
      done: false
    },
    {
      id: "cafe-owner",
      speaker: "PARIS · MADAME FLEURY, CAFÉ DE LA TOUR",
      prompt: "TALK TO MADAME FLEURY",
      position: places.cafeOwner.position,
      range: 2.2,
      markerHeight: 2.5,
      turnToFace: places.cafeOwner,
      pages: [
        "\"Bonsoir! A table on the terrace? The best view of the tower in Paris, and the worst coffee. Everybody says so, and everybody comes back.\"",
        "\"The Société? They have an account here. They never pay it. Once a month a gentleman in grey comes and settles it, in English gold, and doesn't wait for his change.\"",
        "\"Gaston, their guard, takes his coffee here at six, with a drop of something in it. A good man, and poorly paid. Be kind to him, or be generous. With Gaston it comes to the same.\""
      ],
      repeatPages: () => ["\"Kind or generous, monsieur. With Gaston it comes to the same.\""],
      clue: "Madame Fleury, at the café: a gentleman in grey settles the Société's account in English gold. Their guard, Gaston, is a good man, and poorly paid.",
      done: false
    },
    {
      id: "journalist",
      speaker: "PARIS · LUCIEN BRÉVAL, LE FIGARO",
      prompt: "TALK TO THE JOURNALIST",
      position: places.journalist.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.journalist,
      available: (s) => !(night(s) && guardWas(s, "lie")), // on the lie, at night he has a deal for you instead (lucien-deal)
      pages: (s) => [
        "\"Lucien Bréval, Le Figaro.\" He doesn't offer a hand; he's writing. \"Everybody writes about the tower. Three hundred metres of iron, the shame of Paris, the wonder of the age. I am sick of the tower.\"",
        "\"I write about what nobody writes about. That green pavilion: no architect, no exhibitor's licence, no line in the official catalogue. I asked at the Commission. They told me it doesn't exist.\"",
        // An echo of the first mission: what happened to the book of names, as Paris heard it.
        ({
          take: "\"And a story from London. Last autumn a ledger of theirs was stolen: names, dates. Every editor in Fleet Street was offered it, and every one of them said no, in the same week.\" He smiles. \"Interesting, non?\"",
          tear: "\"And a story from London. A ledger of theirs was found with its last pages torn out. Their people have been buying every scrap of paper in Whitechapel since.\" He smiles. \"I find that very funny.\"",
          burn: "\"And a story from London. Their book of names burned last autumn. Since then, they say, the Société writes nothing down.\" He sighs. \"Which makes my work harder.\""
        } as Record<string, string>)[s.choice("book-fate") ?? ""] ?? "\"They say there's a London branch. Nobody there will talk to me either.\"",
        "\"If you get inside, monsieur, come and tell me. I'll be here, drinking the worst coffee in Paris.\""
      ],
      repeatPages: (s) => [s.has("pavilion-door")
        ? "\"Well? No, not here.\" He glances at the green pavilion. \"Walls have ears, and pavilions have guards.\""
        : "\"Bring me something, monsieur. Anything. A name.\""],
      clue: "Lucien Bréval of Le Figaro: the Société's pavilion has no architect, no licence and no line in the catalogue. The Commission says it doesn't exist.",
      done: false
    },
    {
      id: "jules",
      speaker: "PARIS · JULES VAUTRIN, RIVETER",
      prompt: "TALK TO THE YOUNG WORKMAN",
      position: places.jules.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.jules,
      available: (s) => !night(s), // at night he's at the workmen's gate (jules-night)
      pages: [
        "The young man under the chestnuts doesn't take his eyes off the green pavilion. \"You're not from the Société.\" He looks you up and down. \"No. They wear grey.\"",
        "\"Jules Vautrin. I rivet on the tower, up there with the wind.\" He nods at it. \"Céleste is my sister. An engineer. The schools wouldn't take a woman, so she learned on the railways, at night. The Société hired her in the winter. Good money. Too good.\"",
        "\"Monday she went in at seven, like always. She never came out. Gaston, the guard, says she left by the back at nine.\" He laughs, not kindly. \"There is no back.\"",
        "\"Tuesday, men came to her room with a letter in her hand. 'Gone to Lyon, don't worry.' Céleste hates Lyon. And she spelt our own name wrong in it. On purpose, I think.\"",
        "\"I can't get in. Gaston knows my face, they've told him about me. But you...\" He looks at you properly for the first time. \"Gaston isn't a bad man. Only a poor one.\""
      ],
      repeatPages: (s) => [
        s.has("bolt-ring") ? "\"A ring, burned into the floor?\" He goes pale. \"She drew rings all winter. On napkins, on my cigarette papers. I thought it was a wheel.\""
          : s.has("guard") ? "\"He let you in? Go, then. Quickly.\""
          : "\"Gaston. Be kind, or be rich. He's not a bad man.\""
      ],
      clue: "Jules Vautrin: his sister Céleste went into the Société's pavilion on Monday and never came out. A letter in her hand says she went to Lyon, but she spelt their name wrong in it, on purpose. Gaston the guard knows Jules's face.",
      done: false
    },
    {
      // Gaston, at the Société's door. Before Jules, he only sends you away. Then the first choice in Paris.
      id: "guard",
      speaker: "PARIS · GASTON, THE SOCIÉTÉ'S GUARD",
      prompt: "TALK TO THE GUARD",
      position: places.guard.position,
      range: 2.2,
      markerHeight: 2.7,
      turnToFace: places.guard,
      available: (s) => !night(s), // at night: gaston-night
      ready: (s) => s.has("jules"),
      notReadyPages: ["\"Fermé, monsieur. The Société's pavilion is closed to the public.\" He doesn't look at you. \"Enjoy the exhibition.\""],
      pages: (s) => [
        "Gaston plants himself in front of the door. \"Fermé, monsieur. Closed.\" He's sixty, with a soldier's moustache and a uniform somebody else paid for.",
        seenAtBarge(s)
          ? "He looks at you a moment too long. \"A gentleman left word this morning. Grey coat. A ring. If someone with your face came asking, I was to send for him.\" He spits on the gravel. \"He didn't pay me, and I don't like him.\""
          : "\"Nobody goes in. Orders from the Société. Not the public, not the Commission, not the brother.\"",
        {
          question: "He isn't moving. How do you get past him?",
          options: [
            {
              label: "Tell him the truth: you're looking for Céleste Vautrin.",
              id: "truth",
              replies: [
                "His face changes. \"Mademoiselle Céleste.\" He looks down the avenue, then back at you. \"She brought me coffee every morning. Real coffee, not what Madame Fleury sells.\"",
                "\"She didn't leave by the back. I'd have seen. Nobody left that pavilion on Monday night. Nobody.\" He takes a key from his belt. \"Ten minutes. For her. Then I never saw you.\""
              ],
              clue: "Gaston, the guard: nobody left the Société's pavilion on Monday night. Céleste went in, and never came out.",
              decision: "You told Gaston the truth: you're looking for Céleste."
            },
            {
              label: "Slip him a gold coin.",
              id: "bribe",
              replies: [
                "You press a twenty-franc piece into his hand. He weighs it without looking down. \"The Société pays me three francs a day to stand here.\"",
                "The coin disappears. \"Ten minutes. The door will be unlocked, and I'll be looking at the tower. Everyone looks at the tower.\""
              ],
              decision: "You bribed Gaston with twenty francs in gold."
            },
            {
              label: "Say you're an inspector from the exhibition's Commission.",
              id: "lie",
              replies: [
                "\"An inspector.\" He reads your face like a bad banknote. \"The Commission sends its inspectors in pairs, monsieur. With papers.\"",
                "Then he shrugs. \"But it's late, and I'm not paid to argue with gentlemen. After you, Monsieur l'Inspecteur.\""
              ],
              decision: "You lied to Gaston: an inspector from the Commission."
            }
          ]
        }
      ],
      repeatPages: (s) => [({
        truth: "\"Ten minutes. For her.\"",
        bribe: "\"I'm looking at the tower, monsieur.\"",
        lie: "\"Monsieur l'Inspecteur.\" He doesn't quite meet your eye."
      } as Record<string, string>)[s.choice("guard") ?? ""] ?? "\"Fermé, monsieur.\""],
      done: false
    },
    {
      id: "pavilion-door",
      speaker: "PARIS · SOCIÉTÉ DE L'HÉRITAGE",
      prompt: "GO INTO THE PAVILION",
      position: places.societyDoor,
      range: 1.3,
      markerHeight: 2.9,
      ready: (s) => s.has("guard"),
      notReadyPages: ["The door is shut, and Gaston is standing beside it with his arms folded."],
      pages: (s) => s.has("pavilion-door") ? [] : [
        ({
          truth: "Gaston unlocks the door and turns his back, to look at the tower like everyone else.",
          bribe: "The door is unlocked, as he promised. Gaston is looking at the tower.",
          lie: "Gaston unlocks the door and holds it for you, a little too politely."
        } as Record<string, string>)[s.choice("guard") ?? ""] ?? "The door opens.",
        "Inside it's dim and smells of hot metal and floor polish. The electric light hums."
      ],
      action: places.enterPavilion,
      done: false
    },
    {
      id: "pavilion-exit",
      speaker: "SOCIÉTÉ DE L'HÉRITAGE",
      prompt: "GO BACK OUT TO THE AVENUE",
      position: places.pavilionExit,
      range: 1.0,
      markerHeight: 2.4,
      pages: [],
      action: places.leavePavilion,
      done: false
    },
    {
      id: "bolt-ring",
      speaker: "SOCIÉTÉ DE L'HÉRITAGE · THE EMPTY HALL",
      prompt: "LOOK AT THE FLOOR",
      position: places.ringMarks,
      range: 1.8,
      markerHeight: 1.2,
      pages: [
        "The hall is empty. In the middle of the parquet, a ring of bolts three metres across, every one sawn off flush with the floor. Recently: the cut iron is still bright.",
        "Inside the ring the floor is scorched black, in a perfect circle. Not a fire: nothing else is burned, not even the cables lying cut beside it. Something here got very hot, very quickly, once.",
        "You've seen a ring like this before. Its twin hums at the west end of the hall at Chronos, a hundred and fifty-nine years from here."
      ],
      repeatPages: () => ["Twelve bolts, sawn off. A scorched circle. A ring like the one at Chronos."],
      clue: "Inside the Société's pavilion: a ring of cut bolts three metres across, the floor inside scorched in a perfect circle. Something like the Chronos ring stood here.",
      done: false
    },
    {
      id: "blueprint",
      speaker: "SOCIÉTÉ DE L'HÉRITAGE · THE DRAFTING TABLE",
      prompt: "LOOK AT THE DRAFTING TABLE",
      position: places.blueprint,
      range: 1.3,
      markerHeight: 1.5,
      pages: [
        "On the drafting table, a sheet torn across, the rest of it taken. What's left is the corner of a blueprint in a fine, careful hand: a ring, drawn in section, and columns of figures in the margin.",
        "Signed in the corner: C. Vautrin. And beside her signature, stamped in violet ink, the circle and the line.",
        "Under it, pencilled and underlined twice in the same hand: \"Ce n'est pas une machine à vapeur.\" It isn't a steam engine."
      ],
      repeatPages: () => ["\"Ce n'est pas une machine à vapeur.\" C. Vautrin."],
      clue: "A torn blueprint of a ring, signed C. Vautrin and stamped with THE LEGACY's mark. She wrote under it: \"It isn't a steam engine.\"",
      done: false
    },

    // ---- Chapter two (1.3): the Champ de Mars at night ----
    {
      // Gaston after dark. Only on the truth does he have more to tell, and her key.
      id: "gaston-night",
      speaker: "PARIS · GASTON, THE SOCIÉTÉ'S GUARD",
      prompt: "TALK TO GASTON",
      position: places.guard.position,
      range: 2.2,
      markerHeight: 2.7,
      turnToFace: places.guard,
      available: night,
      ready: (s) => guardWas(s, "truth"),
      notReadyPages: (s) => guardWas(s, "lie")
        ? ["\"Monsieur l'Inspecteur.\" Gaston jerks his head at a stiff man in a black frock coat by the door. \"Your colleague from the Commission is here. He's very keen to meet you.\""]
        : ["Gaston is looking up at the tower, all lit up now. He doesn't look round. \"I'm looking at the tower, monsieur. I've been paid to.\"",
          "Paid twice, you think. And not only by you."],
      pages: [
        "Gaston is looking up at the tower, all lit up now. \"Mademoiselle Céleste. I've been thinking.\" He doesn't turn round.",
        "\"Monday night, one in the morning, a covered cart came round the back of the pavilion. Two men in grey coats and four porters, and something under canvas so heavy the horses slipped on the gravel. They went off towards the river.\"",
        "\"And this.\" A key on a string. \"She left it with me last week. If anything happens, give it to Jules, she said. But Jules can't come near, they know his face.\" He presses it into your hand.",
        "\"Her room's on the Avenue de Suffren, through that gate. Madame Roux's house. Go up quietly.\""
      ],
      repeatPages: () => ["\"Ten minutes was all I could give her. You give her more.\""],
      clue: "Gaston: at one in the morning on Monday, a covered cart took something very heavy from the Société's pavilion towards the river, with two men in grey. Céleste left him the key to her room, for Jules.",
      done: false
    },
    {
      // THE LEGACY's man, on your trail if you bribed Gaston, or if he saw you at the barge in Whitechapel.
      id: "grey-man",
      speaker: "PARIS · THE GENTLEMAN IN GREY",
      prompt: "TALK TO THE GENTLEMAN IN GREY",
      position: places.grey.position,
      range: 2.2,
      markerHeight: 2.7,
      turnToFace: places.grey,
      available: (s) => night(s) && greyOnYourTrail(s),
      pages: (s) => [
        guardWas(s, "bribe")
          ? "The gentleman in grey raises his hat. Dove-grey coat, a ring, an English voice. \"Twenty francs. Gaston told me so himself, for another twenty.\""
          : "The gentleman in grey raises his hat. Dove-grey coat, a ring, an English voice. \"We've met. A barge on the Thames, last autumn. You were behind the coal sacks.\"",
        "\"You're looking for Mademoiselle Vautrin. So are we. The difference is that we pay better, and we don't hurt anyone who doesn't need hurting.\"",
        "\"Whatever you are, you're a long way from home.\" He smiles. \"Go back there. Paris is ours this year.\"",
        "He steps aside from the gate, and touches his hat. \"Her landlady won't let you up, you know. She won't let me up either. Good night.\""
      ],
      repeatPages: () => ["\"Still here?\" He looks at the tower, not at you. \"So am I.\""],
      clue: "THE LEGACY's man in grey is in Paris, looking for Céleste too. He knows your face.",
      done: false
    },
    {
      // The lie: a real inspector from the Commission, and Lucien Bréval to the rescue. (He leaves after.)
      id: "inspector",
      speaker: "PARIS · M. DUFRESNE, COMMISSION OF THE EXPOSITION",
      prompt: "TALK TO THE INSPECTOR",
      position: places.inspector.position,
      range: 2.2,
      markerHeight: 2.8,
      turnToFace: places.inspector,
      available: (s) => night(s) && guardWas(s, "lie") && !s.has("inspector"),
      pages: [
        "A tall man in a black frock coat and a top hat steps into your way. \"Dufresne. Inspector, Commission of the Exposition.\" He looks you up and down. \"And you, Gaston tells me, are also an inspector of the Commission. Curious. I know every one of them. I don't know you.\"",
        "\"Impersonating an officer of the Commission is a matter for the police. Your papers, monsieur.\"",
        "\"Dufresne! There you are.\" Lucien Bréval strolls up from the café, notebook in hand. \"This gentleman is with me. Le Figaro. A little joke on Gaston, for a piece on the Commission's fine work. You'll be in it, naturally. Spelt correctly.\"",
        "Dufresne goes red, then white. \"See that I am, Bréval.\" He stalks off towards the Commission's offices. Lucien watches him go. \"Now you owe me. Come to my table.\""
      ],
      done: false
    },
    {
      // The lie, after the inspector: Lucien's price.
      id: "lucien-deal",
      speaker: "PARIS · LUCIEN BRÉVAL, LE FIGARO",
      prompt: "TALK TO THE JOURNALIST",
      position: places.journalist.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.journalist,
      available: (s) => night(s) && guardWas(s, "lie"),
      ready: (s) => s.has("inspector"),
      notReadyPages: ["Bréval nods towards the Société's door, where a stiff man in a black frock coat is talking to Gaston. \"Your colleague from the Commission is here, Monsieur l'Inspecteur. I'd go and say hello.\" He grins. \"I'll be watching.\""],
      pages: [
        "\"Sit. No, don't. Listen.\" He taps his notebook. \"I've saved you from a night in the cells. In return, when this is over, I want the story. All of it. The Société, the girl, the man in grey. My name on it.\"",
        "\"Céleste Vautrin lodges on the Avenue de Suffren, with Madame Roux. Madame Roux trusts me: I once wrote that her soup was the best in the quarter.\" He shrugs. \"It isn't. Tell her I sent you.\""
      ],
      repeatPages: () => ["\"The whole story, monsieur. With my name on it.\""],
      clue: "Lucien Bréval covered for you with the Commission's real inspector. In return he wants the whole story. He sent you to Céleste's landlady, Madame Roux.",
      done: false
    },
    {
      // Céleste's landlady, by the gate. On the bribe and the lie she's your way in.
      id: "roux",
      speaker: "PARIS · MADAME ROUX, CÉLESTE'S LANDLADY",
      prompt: "TALK TO THE LANDLADY",
      position: places.roux.position,
      range: 2.0,
      markerHeight: 2.3,
      turnToFace: places.roux,
      available: night,
      ready: (s) => guardWas(s, "truth") ? s.has("gaston-night") : guardWas(s, "bribe") ? s.has("grey-man") : s.has("lucien-deal"),
      notReadyPages: (s) => guardWas(s, "bribe")
        ? ["\"Mademoiselle Vautrin's room? There's a gentleman in grey been asking that all evening.\" She looks past you at the avenue. \"Talk to him first. I want to know what he wants.\""]
        : guardWas(s, "lie")
          ? ["\"Céleste's room? I don't let strangers up. Not inspectors, not anybody.\" She pulls her shawl tight. \"Monsieur Bréval from the paper, him I'd trust. Not you.\""]
          : ["\"Mademoiselle Vautrin's room? Nobody goes up. Not you, not the gentleman in grey.\" She sniffs. \"Gaston at the Société looks out for her. Not that it did her any good.\""],
      pages: (s) => [
        guardWas(s, "truth")
          ? "\"You have her key? From Gaston?\" She looks at it, and at you. \"Then go up, quietly. Fourth floor, the door at the end.\""
          : guardWas(s, "bribe")
            ? "\"That gentleman in grey offered me a hundred francs for her key. A hundred!\" She folds her arms. \"Anyone he wants kept out, I let in. Fourth floor, the door at the end.\""
            : "\"Monsieur Bréval sent you? He writes very nice things about my soup.\" She looks you over. \"Go up. Fourth floor, the door at the end. If anyone asks, you're the gas man.\"",
        "\"Two men came on Tuesday with a letter in her hand, put it on her desk for Jules, and went through her drawers. I said nothing. I'm not a fool.\" Her voice catches. \"Bring her back to me.\""
      ],
      repeatPages: () => ["\"Fourth floor, the door at the end. Quietly.\""],
      clue: "Madame Roux, Céleste's landlady: on Tuesday two men brought the 'Lyon' letter in Céleste's hand, left it on her desk for Jules, and searched her drawers.",
      done: false
    },
    {
      id: "lodgings-gate",
      speaker: "PARIS · AVENUE DE SUFFREN",
      prompt: "GO TO CÉLESTE'S LODGINGS",
      position: places.lodgingsGate,
      range: 1.3,
      markerHeight: 2.6,
      available: night,
      ready: (s) => hasWayToRoom(s),
      notReadyPages: ["The gate onto the Avenue de Suffren. Céleste's lodgings are a few doors along, but you can't just walk into a stranger's house at night. You need her key, or her landlady."],
      pages: (s) => s.has("lodgings-gate") ? [] : [
        guardWas(s, "truth")
          ? "Along the Avenue de Suffren, in at a dark doorway, up four flights of stairs that smell of cabbage and lamp oil. Céleste's key turns without a sound."
          : "Madame Roux leads you up four flights of stairs with a candle, unlocks the door at the end, and leaves you to it."
      ],
      action: places.enterLodgings,
      done: false
    },
    {
      id: "lodgings-exit",
      speaker: "CÉLESTE'S ROOM",
      prompt: "GO BACK DOWN TO THE AVENUE",
      position: places.lodgingsExit,
      range: 1.0,
      markerHeight: 2.3,
      pages: [],
      action: places.leaveLodgings,
      done: false
    },
    {
      // The letter, and its little puzzle: the four wrong letters spell NORD. Any answer gets you there.
      id: "letter",
      speaker: "CÉLESTE'S ROOM · THE LETTER",
      prompt: "READ THE LETTER",
      position: places.letterSpot,
      range: 1.3,
      markerHeight: 1.4,
      pages: [
        "On the desk, where Jules would see it first: the letter. Not in an envelope, not hidden. Whoever left it here wanted it found.",
        "\"Dear Jnles, Koss maman for me. I have gone to Lyon for the Sociéré. Do not worry, and do not come looking. Your sister, Céleste Vaudrin.\"",
        "Céleste's notebooks don't have a single blot in them. And this short letter has four mistakes: Jnles, Koss, Sociéré, Vaudrin.",
        {
          question: "Take the wrong letter from each mistake, in order. What do they spell?",
          options: [
            {
              label: "N, O, R, D: NORD. North.",
              id: "nord",
              replies: ["NORD. On the tower, the north pillar is Jules's: he rivets on it. She didn't go to Lyon. She went up."],
              decision: ""
            },
            {
              label: "R, O, N, D: ROND. A ring.",
              id: "rond",
              replies: ["A ring... no. In the order she wrote them: n, o, r, d. NORD. On the tower, the north pillar is Jules's: he rivets on it. She didn't go to Lyon. She went up."],
              decision: ""
            },
            {
              label: "Nothing. She really went to Lyon.",
              id: "lyon",
              replies: ["Céleste hates Lyon, Jules said. Take the wrong letters in order: n, o, r, d. NORD. On the tower, the north pillar is Jules's. She didn't go to Lyon. She went up."],
              decision: ""
            }
          ]
        }
      ],
      repeatPages: () => ["\"Dear Jnles, Koss maman for me...\" N, O, R, D. Nord."],
      clue: "Céleste's 'Lyon' letter has four wrong letters: N, O, R, D. NORD: the tower's north pillar, where Jules works. She didn't go to Lyon. She went up the tower.",
      done: false
    },
    {
      id: "notebook",
      speaker: "CÉLESTE'S ROOM · THE NOTEBOOKS",
      prompt: "LOOK AT THE NOTEBOOKS",
      position: places.notebookSpot,
      range: 1.2,
      markerHeight: 1.4,
      pages: [
        "Notebook after notebook of rings: in plan, in section, in pieces. Columns of figures for electric current, far more than any machine in the Galerie uses.",
        "The last notebook falls open at a page headed Monday. \"Full power at midnight. The arc lamps will feel it.\" Then, in a hand that's shaking: \"It opened. Someone was IN it.\"",
        "The rest of the page has been torn out."
      ],
      repeatPages: () => ["\"It opened. Someone was IN it.\""],
      clue: "Céleste's notebook: on Monday at midnight her ring ran at full power. Then, shaken: \"It opened. Someone was IN it.\"",
      done: false
    },
    {
      // For Hayes's archive (he asked for a ticket).
      id: "ticket",
      speaker: "CÉLESTE'S ROOM · THE WASHSTAND",
      prompt: "LOOK AT THE CARD",
      position: places.ticketSpot,
      range: 1.2,
      markerHeight: 1.4,
      pages: [
        "Propped against the jug, a card with her photograph: CARTE D'EXPOSANT · EXPOSITION UNIVERSELLE 1889 · Mlle C. VAUTRIN · SOCIÉTÉ DE L'HÉRITAGE.",
        "Hayes asked you for a ticket for the archive. This is better than a ticket. You slip it into your coat."
      ],
      repeatPages: () => ["Her exhibitor's card is in your coat, for Hayes."],
      clue: "Céleste's exhibitor's card, with her photograph. For Professor Hayes's archive.",
      done: false
    },
    {
      // Jules at night, at the workmen's gate under the tower. Once you know NORD, he takes you up.
      id: "jules-night",
      speaker: "PARIS · JULES VAUTRIN, RIVETER",
      prompt: "TALK TO JULES",
      position: places.jules.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.jules,
      available: night,
      ready: (s) => s.has("letter"),
      notReadyPages: ["Jules is at the workmen's gate, his cap in his hands. \"I come up here at night. The night gang lets me work, it stops me thinking.\"",
        "\"Did you find her room? Her letter will be there. Read it properly. Céleste never wrote a careless word in her life.\""],
      pages: [
        "\"Nord?\" Jules stares at you, then up at the tower over the hoarding, every lamp on it lit. \"The north pillar. My pillar. She's been up there since Tuesday, and I've been down here looking at a door.\"",
        "\"The night gang are my friends. They'll have hidden her, and not told me, so I couldn't give her away.\" He unlocks the works gate with his own key. \"Come on. Three hundred and forty-seven steps to the first floor. Don't look down until the top.\""
      ],
      repeatPages: () => ["\"Up?\" He opens the works gate. \"Mind the steps.\""],
      action: places.climbTower,
      done: false
    },

    // ---- The tower's first floor, at night ----
    {
      id: "tower-down",
      speaker: "THE TOWER · FIRST FLOOR",
      prompt: "GO BACK DOWN THE STAIRS",
      position: places.towerStairs,
      range: 1.2,
      markerHeight: 1.4,
      pages: [],
      action: places.descendTower,
      done: false
    },
    {
      id: "tower-view",
      speaker: "THE TOWER · FIRST FLOOR",
      prompt: "LOOK OUT OVER PARIS",
      position: places.towerView,
      range: 1.4,
      markerHeight: 1.6,
      pages: [
        "Fifty-seven metres below you, the Champ de Mars runs away to the great glowing hall of the Galerie, its two lines of lamps like a necklace dropped on a dark floor.",
        "To the west, the Seine, black, with a bridge of lamps across it. Then the city, all the way to the edge of the sky: a scatter of lit windows, a hundred and fifty-nine years before the ring."
      ],
      repeatPages: () => ["Paris, at night, from the tower. Nobody alive has seen it like this for more than a few weeks."],
      done: false
    },
    {
      id: "jules-deck",
      speaker: "THE TOWER · JULES VAUTRIN",
      prompt: "TALK TO JULES",
      position: places.julesDeck.position,
      range: 2.0,
      markerHeight: 2.6,
      turnToFace: places.julesDeck,
      pages: [
        "Jules is breathing hard, and grinning. \"Fifty-seven metres. Go and look over the rail, the whole Exposition's down there like a toy.\"",
        "\"Baptiste runs the night gang. The big one by the forge. Ask him.\""
      ],
      repeatPages: (s) => [s.has("celeste") ? "\"She's alive.\" He keeps saying it, as if he's checking." : "\"Baptiste. By the forge.\""],
      done: false
    },
    {
      id: "foreman",
      speaker: "THE TOWER · BAPTISTE, NIGHT FOREMAN",
      prompt: "TALK TO THE FOREMAN",
      position: places.foreman.position,
      range: 2.2,
      markerHeight: 2.8,
      turnToFace: places.foreman,
      pages: [
        "A big man with a black beard and a leather apron, a rivet glowing in his tongs. \"Riveters only, monsieur. The public comes up next week, with a ticket.\"",
        "Jules calls from the stairs: \"Baptiste! It's me. This one's looking for Céleste. Not from the Société.\" Baptiste looks over at Jules for a long moment, then back at you.",
        "\"Nobody up here has seen any Céleste,\" he says, loudly. Then, quietly: \"Third hut. She's had nothing hot since Tuesday.\" He bangs twice on the door of the third hut with his tongs."
      ],
      repeatPages: () => ["\"Third hut. And none of us saw anything.\""],
      clue: "Baptiste, the night foreman: the riveters have been hiding Céleste in the third hut on the first floor since Tuesday.",
      done: false
    },
    {
      // Céleste, and the second choice in Paris: what you tell her.
      id: "celeste",
      speaker: "THE TOWER · CÉLESTE VAUTRIN",
      prompt: "TALK TO CÉLESTE",
      position: places.celeste.position,
      range: 2.0,
      markerHeight: 2.4,
      turnToFace: places.celeste,
      available: (s) => s.has("foreman"),
      pages: [
        "The door of the third hut opens a hand's width. A young woman in a riveter's jacket too big for her, a cap pulled down, a spanner held like a weapon. \"Jules?\"",
        "Jules pushes past you and hugs her, spanner and all. When she lets go of him she looks at you over his shoulder. \"Who are you? You're not the Société. Their people don't sweat on stairs.\"",
        {
          question: "She waits. What do you tell her?",
          options: [
            {
              label: "The truth: you come from 2048, through a ring like hers.",
              id: "truth",
              replies: [
                "She laughs. Then she looks at your face and stops laughing. \"A ring,\" she says slowly. \"Like mine. That works.\"",
                "\"Then I'll tell you everything. On Monday at midnight we ran it at full power. Every arc lamp on the Champ de Mars dimmed. The ring opened, like a hole in the air, and for one breath there was a man standing in it. A man in grey. Then it closed, and the floor was burning.\"",
                "\"They found me on Tuesday, before I could run, and made me write to Jules. I wrote what they said, and spelt it my way. I got out of their carriage at the Pont d'Iéna and came up here, the one place they'd never look.\"",
                "\"They have the machine. They don't have its heart: the regulator, a crystal the size of your fist. Without it the ring is scrap.\" She looks up, past the girders, to the top of the tower. \"I hid it where nobody will look for a long time. Up there.\""
              ],
              clue: "Céleste Vautrin: on Monday her ring opened at full power, and for one breath a man in grey stood in it. She took its heart, a crystal regulator, and hid it at the top of the tower.",
              decision: "You told Céleste the truth: you come from 2048."
            },
            {
              label: "A half-truth: an investigator from London, on THE LEGACY's trail.",
              id: "half",
              replies: [
                "\"London.\" She weighs you up. \"The Société has a London house. Grey coats, English gold.\" A nod. \"Then you know what they are better than I do.\"",
                "\"On Monday at midnight we ran the machine at full power. The arc lamps dimmed all over the Champ de Mars. Something happened in the ring. I won't say what. You'd think I was mad.\"",
                "\"They made me write to Jules. I spelt it my way, and ran. They have the machine. They don't have the part that makes it work.\" She folds her arms. \"And I'm not telling a man from London where that is. Not yet.\""
              ],
              clue: "Céleste Vautrin: something happened in her ring on Monday at full power. THE LEGACY has the machine, but not the part that makes it work, and she won't say yet where it is.",
              decision: "You told Céleste a half-truth: an investigator from London."
            },
            {
              label: "Nothing about yourself. Only ask questions.",
              id: "nothing",
              replies: [
                "\"You ask a lot and say nothing.\" She keeps hold of the spanner. \"The Société does that.\"",
                "Jules: \"Céleste. He found your letter. He read it right.\" She softens, a little. \"Then you're not stupid. That's something.\"",
                "\"They wanted a machine, and I built it. On Monday it worked, and I saw what they want it for. So I broke it, and ran.\" She won't say more. \"When you tell me who you are, I'll tell you what I saw.\""
              ],
              clue: "Céleste Vautrin: her machine worked on Monday, she saw what THE LEGACY wants it for, and she broke it and ran. She'll say no more until you tell her who you are.",
              decision: "You told Céleste nothing about yourself."
            }
          ]
        }
      ],
      repeatPages: (s) => [({
        truth: "\"The top of the tower,\" she says. \"When they open it to the public, it'll be too late to get it out quietly.\"",
        half: "\"London.\" She still doesn't quite believe it. \"We'll see.\"",
        nothing: "\"Still nobody?\" She almost smiles. \"Then I'm still nobody too.\""
      } as Record<string, string>)[s.choice("celeste") ?? ""] ?? "\"Jules. Stay with me a minute.\""],
      done: false
    },

    // ---- Back at Chronos: Céleste's card, for Hayes ----
    {
      id: "hayes-ticket",
      speaker: "CHRONOS · PROFESSOR HAYES, ARCHIVIST",
      prompt: "GIVE HAYES THE CARD",
      position: places.hayes.position,
      range: 2.2,
      markerHeight: 2.6,
      turnToFace: places.hayes,
      available: (s) => s.has("ticket") && s.has("paris-briefing") && s.has("hayes-question") && !s.has("hayes-ticket"),
      pages: [
        "You give Hayes the card. He holds it under his lamp for a long time. \"Mademoiselle C. Vautrin. Exposant.\" He touches the photograph with one finger, very lightly.",
        "\"Better than a ticket. Much better.\" He slides it into a clear sleeve for the archive, and then, after a moment, into his breast pocket instead. \"Find her a better ending than the record has, will you?\""
      ],
      clue: "Professor Hayes has Céleste's exhibitor's card, for the archive. (He kept it in his pocket.)",
      done: false
    }
  ];
}
