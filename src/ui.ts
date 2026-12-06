// The on-screen panels (HTML on top of the 3D view): hint, dialogue box, journal note, loading screen.

const el = (id: string) => document.getElementById(id)!;
const hint = el("hint");
const dialogue = el("dialogue");
const dialogueSpeaker = el("dialogue-speaker");
const dialogueText = el("dialogue-text");
const dialogueButton = el("close-dialogue");
const journalToast = el("journal-toast");
const journalKicker = el("journal-kicker");
const journalText = el("journal-text");
const interactButton = el("interact-button");
const loading = el("loading");

// Shows the hint near the bottom of the screen, or hides it when text is null.
export function showHint(text: string | null) {
  if (text) { hint.textContent = text; hint.classList.remove("hidden"); }
  else hint.classList.add("hidden");
}

// Makes the phone INTERACT button glow when there's something to interact with.
export function setInteractAvailable(available: boolean) {
  interactButton.classList.toggle("available", available);
}

export function showDialogue(speaker: string, text: string, isLastPage: boolean) {
  dialogueSpeaker.textContent = speaker;
  dialogueText.textContent = text;
  dialogueButton.textContent = isLastPage ? "CLOSE" : "CONTINUE";
  dialogue.classList.remove("hidden");
}
export function hideDialogue() { dialogue.classList.add("hidden"); }
export function onDialogueButton(callback: () => void) { dialogueButton.addEventListener("click", callback); }

// A short note at the top of the screen when a clue is added to the journal (hides after 5 seconds).
let journalTimer = 0;
export function showJournalNote(clueNumber: number, text: string) {
  journalKicker.textContent = `JOURNAL UPDATED · CLUE ${clueNumber}`;
  journalText.textContent = text;
  journalToast.classList.remove("hidden");
  window.clearTimeout(journalTimer);
  journalTimer = window.setTimeout(() => journalToast.classList.add("hidden"), 5000);
}

export function hideLoading() { loading.classList.add("hidden"); }

// The objective panel (top left). Tapping or clicking it opens the journal.
const objective = el("objective");
const objectiveMission = el("objective-mission");
const objectiveText = el("objective-text");
export function showObjective(mission: string, text: string, changed: boolean) {
  objectiveMission.textContent = `${mission} · OBJECTIVE`;
  objectiveText.textContent = text;
  if (changed) {
    objective.classList.remove("updated");
    void objective.offsetWidth; // restart the flash animation
    objective.classList.add("updated");
  }
}
export function onObjectiveClick(callback: () => void) { objective.addEventListener("click", callback); }

// The journal screen.
const journalPanel = el("journal-panel");
const journalMission = el("journal-mission");
const journalObjective = el("journal-objective");
const journalClues = el("journal-clues");
const journalEmpty = el("journal-empty");
export function showJournalPanel(mission: string, objectiveNow: string, clues: string[]) {
  journalMission.textContent = mission;
  journalObjective.textContent = objectiveNow;
  journalClues.replaceChildren(...clues.map(text => {
    const li = document.createElement("li");
    li.textContent = text;
    return li;
  }));
  journalEmpty.classList.toggle("hidden", clues.length > 0);
  journalPanel.classList.remove("hidden");
  document.body.classList.add("journal-open"); // hides the hint and phone buttons behind it (see style.css)
}
export function hideJournalPanel() {
  journalPanel.classList.add("hidden");
  document.body.classList.remove("journal-open");
}
export function onJournalClose(callback: () => void) { el("close-journal").addEventListener("click", callback); }

// The performance counter (see stats.ts). null hides it.
const stats = el("stats");
export function showStats(text: string | null) {
  if (text) { stats.textContent = text; stats.classList.remove("hidden"); }
  else stats.classList.add("hidden");
}
