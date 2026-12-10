// The timeline wall at Chronos HQ (Prototype 1.0): what the records say now, after what you did in 1888, and the
// five measures Chronos watches, nudged a little by each decision. All of it is the game's own alternate
// history, with made-up people, never real history.
import type { StoryView } from "./interactions";

export type Measure = { name: string; value: number; change: number }; // value 0–100; 50 is where history stood
export type Timeline = { intro: string; records: string[]; measures: Measure[] };

const MEASURES = ["POLITICAL STABILITY", "TECHNOLOGY", "PUBLIC FREEDOM", "GLOBAL CONFLICT", "CHRONOS INFLUENCE"] as const;
type Nudge = Partial<Record<(typeof MEASURES)[number], number>>;

// Each decision: one line about the record now, and its nudge to the measures.
type Entry = { record: string; nudge: Nudge };
const PIKE: Record<string, Entry> = {
  honest: { record: "You told Pike the truth. In December 1888 the Gazette prints a short piece on the disappeared. Nobody reads it twice.", nudge: { "PUBLIC FREEDOM": 3 } },
  lie: { record: "You lied to Pike. The Gazette prints nothing. A note in its files mentions \"a reporter from The Star\" who never existed.", nudge: { "POLITICAL STABILITY": -2 } }
};
const ADA: Record<string, Entry> = {
  nell: { record: "Ada Finch stays in Whitechapel with Nell. The 1891 census finds her at the match works, aged eighteen. She marries in 1897 and lives to see 1950.", nudge: { "PUBLIC FREEDOM": 3 } },
  hale: { record: "Ada Finch leaves London with Edmund Hale. The record loses her at Gravesend in April 1889: the date written in the book.", nudge: { "GLOBAL CONFLICT": 2 } },
  police: { record: "Ada Finch's statement is filed at Leman Street, then lost. She appears once more, as a witness in a court case in 1890, and never again.", nudge: { "POLITICAL STABILITY": 3, "PUBLIC FREEDOM": -3 } }
};
const SEEN: Record<string, Entry> = {
  yes: { record: "THE LEGACY saw your face. A gentleman with a gold ring turns up in three more records of 1888 and 1889, each time near someone you spoke to.", nudge: { "GLOBAL CONFLICT": 3, "CHRONOS INFLUENCE": -3 } },
  no: { record: "THE LEGACY never saw you. In the records of 1888 you are a stranger nobody remembers.", nudge: { "CHRONOS INFLUENCE": 2 } }
};
const BOOK: Record<string, Entry> = {
  take: { record: "The book of names surfaces at a London auction in 1923, its last page cut out. The buyer's name is not recorded.", nudge: { "PUBLIC FREEDOM": 4, "POLITICAL STABILITY": -3 } },
  tear: { record: "Rose Marlow and Esther Lane now live into the twentieth century. The other names in the book keep their dates.", nudge: { "GLOBAL CONFLICT": -3 } },
  burn: { record: "The book of names is gone. Fewer names vanish after 1888, but the circle and the line are seen again in 1889.", nudge: { "TECHNOLOGY": -2, "POLITICAL STABILITY": 2 } }
};
const REPORT: Record<string, Entry> = {
  hide: { record: "Your report says nothing about 2048.", nudge: { "CHRONOS INFLUENCE": -2 } },
  report: { record: "Your report mentions 2048. It was opened twice before you had finished writing it.", nudge: { "CHRONOS INFLUENCE": 5 } }
};

// (1.4) Paris, 1889: Gaston, what you told Céleste, the heart's fate, and your Paris report.
const GASTON: Record<string, Entry> = {
  truth: { record: "Gaston keeps his post until the Société's pavilion is pulled down in November 1889. He dies in 1903. Céleste Vautrin is at his funeral.", nudge: { "PUBLIC FREEDOM": 2 } },
  bribe: { record: "THE LEGACY's accounts for May 1889 show forty francs paid to \"G.\" The same initial appears in them every month until 1895.", nudge: { "CHRONOS INFLUENCE": -2, "POLITICAL STABILITY": -1 } },
  lie: { record: "Le Figaro of 20 May 1889 runs a piece by Lucien Bréval on the Commission's \"phantom inspectors\". Monsieur Dufresne resigns.", nudge: { "POLITICAL STABILITY": -2, "PUBLIC FREEDOM": 2 } }
};
const CELESTE: Record<string, Entry> = {
  truth: { record: "Céleste Vautrin's notebook for 1889 now mentions \"the visitor from 2048\". Someone has underlined it, in a different ink.", nudge: { "CHRONOS INFLUENCE": -3, "TECHNOLOGY": 2 } },
  half: { record: "In the summer of 1889 Céleste Vautrin writes to a London address. The letters come back unopened.", nudge: { "GLOBAL CONFLICT": 1 } },
  nothing: { record: "Céleste Vautrin's notebook for 1889 mentions a stranger on the tower \"who never said who they were\".", nudge: { "CHRONOS INFLUENCE": 2 } }
};
const HEART: Record<string, Entry> = {
  take: { record: "Chronos holds a regulator of crystal, made in 1889, that no record can account for. It is kept in the archive, in a drawer under Professor Hayes's name.", nudge: { "TECHNOLOGY": 3, "CHRONOS INFLUENCE": 5, "GLOBAL CONFLICT": 2 } },
  give: { record: "Céleste Vautrin applies for a patent in 1894 for \"a regulator of electric current\". It is refused, and the file is lost. She lives to 1951.", nudge: { "TECHNOLOGY": 5, "PUBLIC FREEDOM": 2, "GLOBAL CONFLICT": 1 } },
  destroy: { record: "No ring like hers is built again in the nineteenth century. Splinters of crystal are found on the Champ de Mars in 1890, and sold as souvenirs.", nudge: { "TECHNOLOGY": -4, "GLOBAL CONFLICT": -3 } }
};
const PARIS_REPORT: Record<string, Entry> = {
  all: { record: "Your Paris report names Céleste Vautrin, her machine, and the man in grey who stood in it.", nudge: { "CHRONOS INFLUENCE": 3 } },
  spare: { record: "Your Paris report calls her \"an engineer of the exhibition, name unknown\".", nudge: { "CHRONOS INFLUENCE": -2, "PUBLIC FREEDOM": 1 } }
};

export function timelineOf(s: StoryView): Timeline {
  const finished = s.has("book-fate");
  const paris = s.has("heart-fate");
  const entries = [
    ...(finished ? [PIKE[s.choice("clerk") ?? ""], ADA[s.choice("ada") ?? ""], SEEN[s.choice("seen") ?? ""], BOOK[s.choice("book-fate") ?? ""], REPORT[s.choice("debrief") ?? ""]] : []),
    ...(paris ? [GASTON[s.choice("guard") ?? ""], CELESTE[s.choice("celeste") ?? ""], HEART[s.choice("heart-fate") ?? ""], PARIS_REPORT[s.choice("paris-debrief") ?? ""]] : [])
  ].filter((e): e is Entry => e !== undefined);
  const measures = MEASURES.map(name => {
    const change = entries.reduce((sum, e) => sum + (e.nudge[name] ?? 0), 0);
    return { name, value: Math.max(0, Math.min(100, 50 + change)), change };
  });
  return {
    intro: paris
      ? "1888 and 1889 are the first points on the line. Since you came back from Paris, this is what the records say."
      : finished
      ? "1888 is the first point on the line. Since you came back, this is what the records say."
      : "1888 is the first point on the line. Nothing has changed yet: the record of Whitechapel is as it was.",
    records: entries.map(e => e.record),
    measures
  };
}
