// FULL SCREEN button. Hides the browser's address bar and tabs so the game uses the whole screen.
// Only shown where the browser allows it (Android Chrome and PC browsers do; iPhone Safari doesn't).

export function setupFullscreenButton() {
  const button = document.getElementById("fullscreen-button")!;
  if (!document.fullscreenEnabled) return; // stays hidden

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
