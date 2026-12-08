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

const dialogueChoices = el("dialogue-choices");
export function showDialogue(speaker: string, text: string, isLastPage: boolean) {
  dialogueSpeaker.textContent = speaker;
  dialogueText.textContent = text;
  dialogueButton.textContent = isLastPage ? "CLOSE" : "CONTINUE";
  dialogueButton.classList.remove("hidden");
  dialogueChoices.classList.add("hidden");
  setChoosing(false);
  dialogue.classList.remove("hidden");
}
// While a question is open the box is taller and sits lower on small phones, and the joystick and
// INTERACT button are hidden (they do nothing then). See style.css.
const setChoosing = (on: boolean) => {
  dialogue.classList.toggle("has-choices", on);
  document.body.classList.toggle("choosing", on);
};
// A question with answer buttons instead of CONTINUE. Keys 1, 2… pick them on PC.
let choiceCallback: (number: number) => void = () => {};
export function showChoices(speaker: string, question: string, labels: string[]) {
  dialogueSpeaker.textContent = speaker;
  dialogueText.textContent = question;
  dialogueButton.classList.add("hidden");
  dialogueChoices.replaceChildren(...labels.map((label, i) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.textContent = `${i + 1} · ${label}`;
    button.addEventListener("click", () => choiceCallback(i));
    return button;
  }));
  dialogueChoices.classList.remove("hidden");
  setChoosing(true);
  dialogue.classList.remove("hidden");
}
export function hideDialogue() { dialogue.classList.add("hidden"); setChoosing(false); }
export function onDialogueButton(callback: () => void) { dialogueButton.addEventListener("click", callback); }
export function onChoice(callback: (number: number) => void) { choiceCallback = callback; }

// A short note at the top of the screen when a clue is added to the journal (hides after 5 seconds).
let journalTimer = 0;
// Also used for other short messages (e.g. "welcome back"). Line breaks in text are kept.
export function showNotice(kicker: string, text: string) {
  journalKicker.textContent = kicker;
  journalText.textContent = text;
  journalToast.classList.remove("hidden");
  window.clearTimeout(journalTimer);
  journalTimer = window.setTimeout(() => journalToast.classList.add("hidden"), text.includes("\n") ? 8000 : 5000);
}

export function hideLoading() { loading.classList.add("hidden"); }

// Fade the screen to black (true) or back (false). Resolves when the fade has finished.
const fade = el("fade");
export function fadeScreen(toBlack: boolean) {
  fade.classList.toggle("on", toBlack);
  return new Promise<void>(resolve => window.setTimeout(resolve, 400));
}

// The jump through the ring: the screen slowly fills with cold white light (true), then clears (false).
const flash = el("jump-flash");
export function flashScreen(on: boolean) {
  flash.classList.toggle("on", on);
  return new Promise<void>(resolve => window.setTimeout(resolve, on ? 1500 : 1300));
}

// The place name at the top right.
export function setLocation(text: string) { document.querySelector(".location")!.textContent = text; }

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
const journalDecisionsBlock = el("journal-decisions-block");
const journalDecisions = el("journal-decisions");
const listItems = (texts: string[]) => texts.map(text => {
  const li = document.createElement("li");
  li.textContent = text;
  return li;
});
export function showJournalPanel(mission: string, objectiveNow: string, clues: string[], decisions: string[]) {
  journalMission.textContent = mission;
  journalObjective.textContent = objectiveNow;
  journalClues.replaceChildren(...listItems(clues));
  journalEmpty.classList.toggle("hidden", clues.length > 0);
  journalDecisions.replaceChildren(...listItems(decisions));
  journalDecisionsBlock.classList.toggle("hidden", decisions.length === 0);
  journalPanel.classList.remove("hidden");
  document.body.classList.add("journal-open"); // hides the hint and phone buttons behind it (see style.css)
}
export function hideJournalPanel() {
  journalPanel.classList.add("hidden");
  document.body.classList.remove("journal-open");
  resetNewGameButton();
}

// NEW GAME in the journal. It needs two presses, so it can't be hit by accident.
const newGameButton = el("new-game");
let newGameArmed = false;
let newGameTimer = 0;
function resetNewGameButton() {
  newGameArmed = false;
  window.clearTimeout(newGameTimer);
  newGameButton.textContent = "NEW GAME";
  newGameButton.classList.remove("armed");
}
export function onNewGame(callback: () => void) {
  newGameButton.addEventListener("click", () => {
    if (newGameArmed) { callback(); return; }
    newGameArmed = true;
    newGameButton.textContent = "ERASE PROGRESS? PRESS AGAIN";
    newGameButton.classList.add("armed");
    newGameTimer = window.setTimeout(resetNewGameButton, 4000); // changes back if you don't confirm
  });
}
export function onJournalClose(callback: () => void) { el("close-journal").addEventListener("click", callback); }

// The card shown at the end of a chapter.
const chapterCard = el("chapter-card");
const chapterKicker = chapterCard.querySelector(".dialogue-kicker")!; // the small line above the title
const missionKicker = chapterKicker.textContent ?? "";
// list = optional short lines shown under the text (the mission's decisions).
// Also used for the timeline wall at Chronos HQ: then it has the cold Chronos look, the five measures as bars
// (value 0–100, 50 = where history stood; change = how far your decisions moved it) and a CLOSE button.
export type CardBar = { name: string; value: number; change: number };
// kicker = the mission's name above the title (default: the first mission's, from index.html).
export function showChapterCard(title: string, text: string, list: string[] = [], timeline?: { bars: CardBar[] }, kicker?: string) {
  el("chapter-title").textContent = title;
  el("chapter-text").textContent = text;
  const listBox = el("chapter-list");
  listBox.replaceChildren(...list.map(line => { const li = document.createElement("li"); li.textContent = line; return li; }));
  listBox.classList.toggle("hidden", list.length === 0);
  const bars = timeline?.bars ?? [];
  el("chapter-bars").replaceChildren(...bars.map(bar => {
    const row = document.createElement("div");
    row.className = "bar-row";
    const name = document.createElement("span"); name.className = "bar-name"; name.textContent = bar.name;
    const track = document.createElement("span"); track.className = "bar-track";
    // (1.1) The bar grows from the middle (where history stood): right and blue for up, left and amber for down.
    // Drawn larger than the number (6% of the track per point) so small changes are easy to see.
    const fill = document.createElement("span");
    const width = Math.min(48, Math.abs(bar.change) * 6);
    fill.className = `bar-fill ${bar.change < 0 ? "down" : "up"}`;
    fill.style.width = `${bar.change === 0 ? 0 : width}%`;
    fill.style.left = `${bar.change < 0 ? 50 - width : 50}%`;
    track.append(fill);
    const change = document.createElement("span"); change.className = "bar-change";
    change.textContent = bar.change === 0 ? "·" : bar.change > 0 ? `+${bar.change}` : `${bar.change}`;
    row.append(name, track, change);
    return row;
  }));
  el("chapter-bars").classList.toggle("hidden", bars.length === 0);
  chapterCard.classList.toggle("chronos", timeline !== undefined);
  chapterKicker.textContent = timeline ? "CHRONOS · LONDON · 2048" : kicker ?? missionKicker;
  el("chapter-continue").textContent = timeline ? "CLOSE" : "CONTINUE EXPLORING";
  chapterCard.classList.remove("hidden");
  document.body.classList.add("card-open"); // hides the hint and phone buttons behind it (see style.css)
}
export function hideChapterCard() {
  chapterCard.classList.add("hidden");
  document.body.classList.remove("card-open");
}
export function onChapterCardClose(callback: () => void) { el("chapter-continue").addEventListener("click", callback); }

// The performance counter (see stats.ts). null hides it.
const stats = el("stats");
export function showStats(text: string | null) {
  if (text) { stats.textContent = text; stats.classList.remove("hidden"); }
  else stats.classList.add("hidden");
}
