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

// (1.11) The third mission, THE OTHER TRAVELLER: what you did about Clara, and what happened at Belém.
const CLARA: Record<string, Entry> = {
  promise: { record: "No Chronos report from 1908 mentions a Mrs. Wynn. You kept your promise.", nudge: { "CHRONOS INFLUENCE": -2, "PUBLIC FREEDOM": 1 } },
  refuse: { record: "Dr. Shaw's file on Mrs. C. Wynn, of London, runs to forty pages. Most of them are about you.", nudge: { "CHRONOS INFLUENCE": 3 } },
  take: { record: "Chronos logs an offer, made in Lisbon in 1908, to bring a traveller from 2071 home on a 2048 stud. The offer is marked: declined.", nudge: { "CHRONOS INFLUENCE": 1 } }
};
const BELEM: Record<string, Entry> = {
  help: { record: "A letter of 1909, filed in the Chronos archive, is never written. Professor Hayes has one less thing to look for.", nudge: { "TECHNOLOGY": 2, "PUBLIC FREEDOM": 2 } },
  ring: { record: "Chronos holds a cracked ring from 2071, somewhere Dr. Shaw can't see. Mrs. C. Wynn writes a letter about the river in 1909.", nudge: { "TECHNOLOGY": 4, "CHRONOS INFLUENCE": 4, "GLOBAL CONFLICT": 1 } },
  trick: { record: "A Chronos field agent, Mr. Kell, is listed as missing on a jump the Board never signed. A way opens at Belém again in 1909.", nudge: { "CHRONOS INFLUENCE": -3, "POLITICAL STABILITY": -1 } }
};
// (1.12) The fifth mission, THE SEVENTH RIPPLE: what you told Mr. Crane about his ring.
const CRANE: Record<string, Entry> = {
  help: { record: "A New York society of collectors, the Heritage Club, buys every scientific instrument it can find for the next twenty years, and waits.", nudge: { "TECHNOLOGY": 3, "CHRONOS INFLUENCE": -2, "GLOBAL CONFLICT": 1 } },
  lie: { record: "A cracked ring of dark metal is sold for scrap in Brooklyn in 1926. A Miss R. Hale, bookkeeper, buys it, and gives it to a museum that loses it.", nudge: { "PUBLIC FREEDOM": 2, "CHRONOS INFLUENCE": 1 } },
  walk: { record: "Mr. Elias Crane is seen on the roof of the Golden Hour every night that winter, in every kind of weather, looking at the sky.", nudge: { "POLITICAL STABILITY": 1 } }
};
// (1.13) The end of THE SEVENTH RIPPLE: what happened at midnight in the cellar.
const CRANE_END: Record<string, Entry> = {
  cut: { record: "On New Year's Eve 1925 the lights of one New York block dip for a second at midnight. The Golden Hour's cellar is bricked up in the spring. Mr. Elias Crane dies in 1951, aged ninety, and leaves his greenhouse to a pigeon fancier.", nudge: { "CHRONOS INFLUENCE": 2, "TECHNOLOGY": -2, "POLITICAL STABILITY": 1 } },
  open: { record: "Mr. Elias Crane is reported missing in New York on the first of January 1926. A man of the same name, aged seventy-one, is listed in the guest book at Chronos, 2048, room four.", nudge: { "TECHNOLOGY": 4, "CHRONOS INFLUENCE": -3, "GLOBAL CONFLICT": 1 } },
  hale: { record: "A Miss R. Hale opens a small bookshop in Boston in 1926. Its back room is never open to the public. A pocket watch with a crystal for a face is kept in the Chronos archive, under seal.", nudge: { "PUBLIC FREEDOM": 3, "CHRONOS INFLUENCE": 1, "TECHNOLOGY": -1 } }
};
// (1.16) The end of THE CRYSTAL: who kept crystal fourteen until Chronos bought it in 2031.
const CRYSTAL_END: Record<string, Entry> = {
  anni: { record: "Mrs. Anna Zurbriggen-Imboden, mountain guide, dies at Alpweg in 1981, aged ninety-three. Among her things: a cheese box, and in it a crystal that glows in the dark. Her grandchildren sell it in 2031, to a firm in London.", nudge: { "CHRONOS INFLUENCE": 2, "PUBLIC FREEDOM": 1 } },
  brandt: { record: "Dr. Ilse Brandt, of the Sonnhorn Observatory, publishes nothing after August 1905. She dies in 1958. Her family sells a single crystal in 2031, with a note addressed to a professor who was not yet born when she wrote it.", nudge: { "CHRONOS INFLUENCE": 2, "TECHNOLOGY": 1 } },
  sell: { record: "In 2031 Chronos buys the heart of its ring through a Zürich lawyer. The seller, in the small print: the Gesellschaft des Erbes, Berlin, founded 1889.", nudge: { "CHRONOS INFLUENCE": -3, "TECHNOLOGY": 2, "GLOBAL CONFLICT": 2 } }
};
// (1.18) The end of THE IDES: what became of Dr. Wolff's stone.
const IDES_END: Record<string, Entry> = {
  persuade: { record: "Dr. Hedda Wolff, historian, resigns from the Gesellschaft des Erbes in February 1933 and leaves Berlin for Zurich. Her book on Roman coins is never reprinted. A cave in the Valais is never dug.", nudge: { "CHRONOS INFLUENCE": 2, "PUBLIC FREEDOM": 2, "GLOBAL CONFLICT": -1 } },
  take: { record: "In the spring of 1933 a party of Berlin \"geologists\" spends six weeks in a valley in the Valais, and leaves with forty crates. The Chronos archive holds a brass cage, Roman, with a stone in it.", nudge: { "TECHNOLOGY": 3, "GLOBAL CONFLICT": 2, "CHRONOS INFLUENCE": 1 } },
  read: { record: "Chronos files an address in Berlin, a date, 30 January 1933, and a name: H. Wolff. A Roman stone that glows is listed among the effects of the Gesellschaft des Erbes, and never found.", nudge: { "CHRONOS INFLUENCE": 3, "POLITICAL STABILITY": -1 } }
};
// (1.20) The end of THE LEGACY: Professor Lenz's ring.
const LENZ: Record<string, Entry> = {
  break: { record: "The Gesellschaft des Erbes is dissolved in March 1933. Professor Matthias Lenz dies in 1934. In his cellar, the police find an iron ring and a little heap of glittering dust, and list them as scrap.", nudge: { "GLOBAL CONFLICT": -2, "TECHNOLOGY": -2, "CHRONOS INFLUENCE": 1 } },
  keep: { record: "The Chronos archive holds a second great ring, riveted from a dozen pieces, one stamped HERITAGE CLUB · N.Y. The Board keeps it under three seals, and argues about it every year.", nudge: { "CHRONOS INFLUENCE": 6, "TECHNOLOGY": 3, "PUBLIC FREEDOM": -2 } },
  show: { record: "Professor Matthias Lenz closes the Gesellschaft des Erbes in February 1933 and gives its library to a university in Switzerland. His last letter, to nobody, says only: \"I looked.\"", nudge: { "GLOBAL CONFLICT": -3, "PUBLIC FREEDOM": 3, "POLITICAL STABILITY": 1 } }
};
// (1.10) The fourth mission, UPSTAIRS: what became of Ms. Vale's small ring.
const SMALL_RING: Record<string, Entry> = {
  furnace: { record: "A glassworks on the Isola dei Vetri records a furnace fire in February 1912 \"that burned blue for an hour\". Ms. Vale resigns from the Board of Chronos, for reasons of health.", nudge: { "TECHNOLOGY": -3, "CHRONOS INFLUENCE": -4 } },
  shaw: { record: "Chronos holds a second ring, the size of a dinner plate, under Dr. Shaw's seal. The Board meets without Ms. Vale for the first time in eleven years.", nudge: { "CHRONOS INFLUENCE": 3, "POLITICAL STABILITY": 2, "TECHNOLOGY": 2 } },
  kade: { record: "Dr. Kade publishes, internally, a paper on \"unlogged ripples\". It has seven footnotes and no author. Ms. Vale still signs every jump.", nudge: { "TECHNOLOGY": 5, "CHRONOS INFLUENCE": 4, "PUBLIC FREEDOM": -3 } }
};

export function timelineOf(s: StoryView): Timeline {
  const finished = s.has("book-fate");
  const paris = s.has("heart-fate");
  const entries = [
    ...(finished ? [PIKE[s.choice("clerk") ?? ""], ADA[s.choice("ada") ?? ""], SEEN[s.choice("seen") ?? ""], BOOK[s.choice("book-fate") ?? ""], REPORT[s.choice("debrief") ?? ""]] : []),
    ...(paris ? [GASTON[s.choice("guard") ?? ""], CELESTE[s.choice("celeste") ?? ""], HEART[s.choice("heart-fate") ?? ""], PARIS_REPORT[s.choice("paris-debrief") ?? ""]] : []),
    ...(s.has("belem-choice") ? [CLARA[s.choice("wynn-choice") ?? ""], BELEM[s.choice("belem-choice") ?? ""]] : []), // (1.11)
    ...(s.has("ring-fate") ? [SMALL_RING[s.choice("ring-fate") ?? ""]] : []), // (1.10)
    ...(s.has("crane-fate") ? [CRANE[s.choice("crane-fate") ?? ""]] : []), // (1.12)
    ...(s.has("cellar-fate") ? [CRANE_END[s.choice("cellar-fate") ?? ""]] : []), // (1.13)
    ...(s.has("crystal-hayes-end") ? [CRYSTAL_END[s.choice("brandt-fate") === "sell" ? "sell" : s.choice("brandt-dawn") ?? ""]] : []), // (1.16)
    ...(s.has("rome-hayes-end") ? [IDES_END[s.choice("hedda") ?? ""]] : []), // (1.18)
    ...(s.has("finale-hayes") ? [LENZ[s.choice("lenz") ?? ""]] : []) // (1.20)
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
