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

// The performance counter (see stats.ts). null hides it.
const stats = el("stats");
export function showStats(text: string | null) {
  if (text) { stats.textContent = text; stats.classList.remove("hidden"); }
  else stats.classList.add("hidden");
}
