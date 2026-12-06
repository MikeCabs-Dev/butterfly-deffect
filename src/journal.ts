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

  function currentObjective() {
    const objective = objectives.find(o => !o.isComplete(progress)) ?? objectives[objectives.length - 1];
    return typeof objective.text === "function" ? objective.text(progress) : objective.text;
  }
  let shownObjective = currentObjective();
  ui.showObjective(missionTitle, shownObjective, false);

  function refreshObjective() {
    const next = currentObjective();
    if (next !== shownObjective) {
      shownObjective = next;
      ui.showObjective(missionTitle, next, true); // flashes to show it changed
    }
  }

  // Called when you finish a conversation or examination for the first time.
  function recordFinished(id: string, clue?: string) {
    progress.finished.add(id);
    if (clue) {
      clues.push(clue);
      ui.showJournalNote(clues.length, clue);
    }
    refreshObjective();
    onChange();
  }

  // Called when you pick an answer in a conversation.
  function recordChoice(id: string, choice: string, decision: string) {
    progress.choices.set(id, choice);
    decisions.push(decision);
    onChange();
  }

  function openJournal() {
    open = true;
    ui.showJournalPanel(missionTitle, shownObjective, clues, decisions);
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
    state,
    open: openJournal,
    close: closeJournal,
    toggle: () => (open ? closeJournal() : openJournal()),
    isOpen: () => open
  };
}
