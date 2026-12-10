// The main menu, shown every time the game is launched (version 1.0), over the 3D world, which loads behind it.
//   NEW GAME  - start again. If there's a saved game, it asks first, because it erases it.
//   CONTINUE  - carry on from the saved game (greyed out when there isn't one).
//   QUIT      - asks first; then a "thank you for playing" screen. (A web page can't close its own window,
//               so that screen stays up, with a way back to the menu.)
// (1.0) The MAIN MENU button (top right, by SOUND) opens the same menu during play, asking first whether to save.
// (1.0) Tapping any of its buttons also puts the game in full screen (where the browser allows it: not iPhone Safari,
// where the home-screen app is full screen anyway).
// After NEW GAME the page reloads to start clean; a flag in sessionStorage skips the menu that one time.

import { goFullscreen, fullscreenAgainAfterReload } from "./fullscreen";

const SKIP_KEY = "butterfly-deffect-skip-menu";

export type MenuActions = {
  hasSave: boolean;
  newGame: () => void;   // erases the save and reloads
  quit: () => void;      // saves (called before the thank-you screen)
  closed: () => void;    // the menu has gone and play starts
  askSave?: () => void;  // (opened during play) ask "save first?"; this saves
};

// True (once) right after NEW GAME reloaded the page: go straight into the game.
export function skipMenuThisTime(): boolean {
  try {
    if (sessionStorage.getItem(SKIP_KEY) !== "1") return false;
    sessionStorage.removeItem(SKIP_KEY);
    return true;
  } catch { return false; }
}
export function markSkipMenu() {
  try { sessionStorage.setItem(SKIP_KEY, "1"); } catch { /* private mode: the menu just shows again */ }
}

export function showMainMenu(root: HTMLElement, actions: MenuActions) {
  const menu = document.createElement("div");
  menu.id = "main-menu";
  root.appendChild(menu);

  const button = (label: string, onClick: () => void, extra = "") => {
    const b = document.createElement("button");
    b.className = "menu-button " + extra;
    b.textContent = label;
    b.addEventListener("click", (e) => { e.stopPropagation(); goFullscreen(); onClick(); }); // (1.0) any menu button: full screen
    return b;
  };
  const card = (...children: (HTMLElement | string)[]) => {
    menu.replaceChildren();
    const c = document.createElement("div");
    c.className = "menu-card";
    for (const child of children) {
      if (typeof child === "string") { const p = document.createElement("div"); p.className = "menu-text"; p.textContent = child; c.appendChild(p); }
      else c.appendChild(child);
    }
    menu.appendChild(c);
  };
  const title = (text: string, sub?: string) => {
    const t = document.createElement("div");
    t.className = "menu-title";
    t.textContent = text;
    if (sub) { const s = document.createElement("span"); s.textContent = sub; t.appendChild(s); }
    return t;
  };
  const row = (...buttons: HTMLElement[]) => { const r = document.createElement("div"); r.className = "menu-row"; r.append(...buttons); return r; };

  let declinedSave = false; // NO to "save first?": then QUIT doesn't save either
  const close = () => { menu.remove(); actions.closed(); };
  const startNew = () => { markSkipMenu(); fullscreenAgainAfterReload(); actions.newGame(); };

  function main() {
    const cont = button("CONTINUE", close, "primary");
    if (!actions.hasSave) { cont.disabled = true; cont.title = "No saved game yet"; }
    card(
      title("THE BUTTERFLY (D)EFFECT", "VERSION 1.0"),
      button("NEW GAME", () => actions.hasSave ? confirmNew() : startNew(), actions.hasSave ? "" : "primary"),
      cont,
      button("QUIT", confirmQuit)
    );
    if (!actions.hasSave) cont.classList.remove("primary");
  }
  function confirmNew() {
    card(
      title("NEW GAME"),
      "Starting a new game will erase your saved game, with all your progress and decisions. This can't be undone.",
      "Start a new game?",
      row(button("YES, ERASE AND START", startNew, "danger"), button("NO", main))
    );
  }
  function confirmQuit() {
    card(
      title("QUIT"),
      "Are you sure you want to quit? Your progress is saved.",
      row(button("YES, QUIT", thankYou, "danger"), button("NO", main))
    );
  }
  function thankYou() {
    if (!declinedSave) actions.quit();
    card(
      title("THANK YOU FOR PLAYING MY GAME"),
      declinedSave ? "Your game is as you last saved it. You can close this window now." : "Your progress is saved. You can close this window now.",
      button("BACK TO THE MENU", main)
    );
  }
  // (Opened during play.) Save first? YES saves and opens the menu; NO opens it without saving now; CANCEL goes back.
  function askSave(save: () => void) {
    card(
      title("MAIN MENU"),
      "Do you want to save your game before going to the main menu?",
      row(button("YES, SAVE", () => { save(); main(); }, "primary"), button("NO", () => { declinedSave = true; main(); })),
      button("CANCEL", close)
    );
  }
  if (actions.askSave) askSave(actions.askSave); else main();
}
