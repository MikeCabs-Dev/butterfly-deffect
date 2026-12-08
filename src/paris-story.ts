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
  {
    // The end of what's built so far: chapter two comes in a later version.
    mission: PARIS_MISSION_TITLE,
    text: "End of chapter one: Céleste's machine is gone, and so is she. Chapter two is still to come. Explore Paris, or signal Chronos where you arrived, at the top of the avenue.",
    isComplete: () => false
  }
];

const seenAtBarge = (s: StoryView) => s.choice("seen") === "yes";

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
  } as Record<string, string>)[s.choice("guard") ?? ""] ?? ""].filter(Boolean);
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
      available: (s) => s.has("paris-briefing") && s.has("hayes-question"),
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
    }
  ];
}
