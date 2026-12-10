// Optional performance counter (FPS and draw calls), for testing on PC and phone.
// Turn it on with the F key, or open the game with "?fps" at the end of the address (useful on a phone).
import { Engine, Scene, SceneInstrumentation } from "@babylonjs/core";
import { showStats } from "./ui";

export function createStatsDisplay(engine: Engine, scene: Scene) {
  let enabled = new URLSearchParams(window.location.search).has("fps");
  const instrumentation = new SceneInstrumentation(scene);
  let timer = 0;
  let frames = 0; // (1.0) count the frames actually drawn: with the 30 FPS cap the engine's own count would still say 60

  window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() !== "f" || e.repeat) return;
    enabled = !enabled;
    if (!enabled) showStats(null);
  });

  // Called every frame; refreshes the text twice a second so it's readable.
  function update(dt: number) {
    if (!enabled) return;
    timer += dt;
    frames++;
    if (timer < 0.5) return;
    const fps = (frames / timer).toFixed(0);
    timer = 0;
    frames = 0;
    const drawCalls = instrumentation.drawCallsCounter.current;
    showStats(`FPS ${fps} · DRAW CALLS ${drawCalls} · OBJECTS ${scene.meshes.length}`);
  }

  return { update };
}
