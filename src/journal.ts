// The investigation journal: the clues you've found, the current objective, and the journal screen.
import type { Objective } from "./story";
import * as ui from "./ui";

export function createJournal(missionTitle: string, objectives: Objective[]) {
  const clues: string[] = [];
  const finished = new Set<string>(); // ids of everything read to the end
  let open = false;

  const currentObjective = () => (objectives.find(o => !o.isComplete(finished)) ?? objectives[objectives.length - 1]).text;
  let shownObjective = currentObjective();
  ui.showObjective(missionTitle, shownObjective, false);

  // Called when you finish a conversation or examination for the first time.
  function recordFinished(id: string, clue?: string) {
    finished.add(id);
    if (clue) {
      clues.push(clue);
      ui.showJournalNote(clues.length, clue);
    }
    const next = currentObjective();
    if (next !== shownObjective) {
      shownObjective = next;
      ui.showObjective(missionTitle, next, true); // flashes to show it changed
    }
  }

  function openJournal() {
    open = true;
    ui.showJournalPanel(missionTitle, shownObjective, clues);
  }
  function closeJournal() {
    open = false;
    ui.hideJournalPanel();
  }
  ui.onJournalClose(closeJournal);

  return {
    recordFinished,
    open: openJournal,
    close: closeJournal,
    toggle: () => (open ? closeJournal() : openJournal()),
    isOpen: () => open
  };
}
