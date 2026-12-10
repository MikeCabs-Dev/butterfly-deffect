// FULL SCREEN button. Hides the browser's address bar and tabs so the game uses the whole screen.
// Only shown where the browser allows it (Android Chrome and PC browsers do; iPhone Safari doesn't).

// (1.0) Full screen from the main menu: browsers only allow it from a tap or click, so the menu's buttons call this.
// NEW GAME reloads the page, which leaves full screen; a flag brings it back with the first tap or key after the reload.
const AGAIN_KEY = "butterfly-deffect-fullscreen-again";
export function goFullscreen() {
  if (!document.fullscreenEnabled || document.fullscreenElement) return;
  document.documentElement.requestFullscreen({ navigationUI: "hide" }).then(() => {
    const orientation = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
    return orientation.lock?.("landscape");
  }).catch(() => { /* the browser refused; the FULL SCREEN button is still there */ });
}
export function fullscreenAgainAfterReload() {
  try { if (document.fullscreenElement) sessionStorage.setItem(AGAIN_KEY, "1"); } catch { /* private mode */ }
}

export function setupFullscreenButton() {
  const button = document.getElementById("fullscreen-button")!;
  if (!document.fullscreenEnabled) return; // stays hidden
  try {
    if (sessionStorage.getItem(AGAIN_KEY) === "1") {
      sessionStorage.removeItem(AGAIN_KEY);
      const again = () => { goFullscreen(); window.removeEventListener("pointerdown", again, true); window.removeEventListener("keydown", again, true); };
      window.addEventListener("pointerdown", again, true);
      window.addEventListener("keydown", again, true);
    }
  } catch { /* private mode */ }

  const refresh = () => { button.textContent = document.fullscreenElement ? "EXIT FULL SCREEN" : "FULL SCREEN"; };
  button.classList.remove("hidden");
  refresh();

  button.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen({ navigationUI: "hide" });
        // On Android, also keep the screen in landscape while in full screen (ignored where not supported).
        const orientation = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
        await orientation.lock?.("landscape").catch(() => {});
      }
    } catch {
      // The browser refused; nothing else to do.
    }
  });
  document.addEventListener("fullscreenchange", refresh);
}
