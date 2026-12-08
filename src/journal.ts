// The investigation journal: the clues you've found, the decisions you've made, the current objective,
// and the journal screen.
import type { Objective, Progress } from "./story";
import * as ui from "./ui";

// What the journal keeps (and what gets saved).
export type JournalState = { finished: string[]; choices: [string, string][]; clues: string[]; decisions: string[] };

// saved = progress from an earlier visit (see save.ts). onChange = something new was recorded.
export function createJournal(missionTitle: string, objectives: Objective[], saved: JournalState | null, onChange: () => void) {
  const clues: string[] = [...(saved?.clues ?? [])];
  const decisions: string[] = [...(saved?.decisions ?? [])];
  const progress: Progress = {
    finished: new Set<string>(saved?.finished ?? []),       // ids of everything read to the end
    choices: new Map<string, string>(saved?.choices ?? [])  // who you answered → which answer (e.g. "clerk" → "honest")
  };
  let open = false;

  // The objective shown, and the mission it belongs to (from 1.2 there are two missions, one after the other).
  function currentObjective() {
    const objective = objectives.find(o => !o.isComplete(progress)) ?? objectives[objectives.length - 1];
    return {
      text: typeof objective.text === "function" ? objective.text(progress) : objective.text,
      mission: objective.mission ?? missionTitle
    };
  }
  let { text: shownObjective, mission: shownMission } = currentObjective();
  ui.showObjective(shownMission, shownObjective, false);

  function refreshObjective() {
    const next = currentObjective();
    if (next.text !== shownObjective || next.mission !== shownMission) {
      shownObjective = next.text;
      shownMission = next.mission;
      ui.showObjective(shownMission, shownObjective, true); // flashes to show it changed
    }
  }

  // Called when you finish a conversation or examination for the first time (with the clues found, if any).
  function recordFinished(id: string, newClues: string[] = []) {
    progress.finished.add(id);
    if (newClues.length > 0) {
      clues.push(...newClues);
      const first = clues.length - newClues.length + 1;
      ui.showNotice(newClues.length === 1 ? `JOURNAL UPDATED · CLUE ${first}` : `JOURNAL UPDATED · CLUES ${first}–${clues.length}`,
        newClues.join("\n"));
    }
    refreshObjective();
    onChange();
  }

  // Called when you pick an answer in a conversation.
  function recordChoice(id: string, choice: string, decision: string) {
    progress.choices.set(id, choice);
    if (decision) decisions.push(decision); // (1.3) a puzzle answer has no decision to write down
    refreshObjective(); // (some objectives' text depends on your choices)
    onChange();
  }

  function openJournal() {
    open = true;
    ui.showJournalPanel(shownMission, shownObjective, clues, decisions);
  }
  function closeJournal() {
    open = false;
    ui.hideJournalPanel();
  }
  ui.onJournalClose(closeJournal);

  const state = (): JournalState => ({
    finished: [...progress.finished],
    choices: [...progress.choices],
    clues: [...clues],
    decisions: [...decisions]
  });

  return {
    recordFinished,
    recordChoice,
    choiceOf: (id: string) => progress.choices.get(id),
    hasFinished: (id: string) => progress.finished.has(id),
    refreshObjective,
    state,
    open: openJournal,
    close: closeJournal,
    toggle: () => (open ? closeJournal() : openJournal()),
    isOpen: () => open
  };
}
