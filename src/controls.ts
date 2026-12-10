// Player input: keyboard on PC, joystick and buttons on a phone.

// What the player wants to do this frame. x = left/right, y = forward/back (each about -1..1).
export type MoveInput = { x: number; y: number; run: boolean };

// What the game does when a button is pressed.
export type ControlActions = {
  interact: () => void;  // E or the INTERACT button
  journal: () => void;   // J (on a phone: tap the objective panel)
  back: () => void;      // Escape
  choose: (number: number) => void; // keys 1, 2, 3… pick an answer in a conversation (0 = first)
};

export function createControls(actions: ControlActions) {
  let moveX = 0, moveY = 0;
  const keys = new Set<string>();

  window.addEventListener("keydown", (e) => {
    keys.add(e.key.toLowerCase());
    if (!e.repeat) {
      const key = e.key.toLowerCase();
      if (key === "e") actions.interact();
      if (key === "j") actions.journal();
      if (key === "escape") actions.back();
      if (key >= "1" && key <= "9" && key.length === 1) actions.choose(Number(key) - 1);
    }
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));

  // Phone INTERACT button. (There's no RUN button: holding the joystick at its edge for a second runs.)
  const interactButton = document.getElementById("interact-button")!;
  interactButton.addEventListener("pointerdown", (e) => { e.preventDefault(); actions.interact(); });

  // Touch joystick.
  const joystick = document.getElementById("joystick")!;
  const stick = document.getElementById("stick")!;
  let joystickPointer: number | null = null;
  // (1.0) When the stick reached the edge (performance.now()), or null when it isn't there. Running starts only after
  // it has stayed at the edge for RUN_HOLD_MS, so a quick push to the edge still walks.
  const RUN_HOLD_MS = 1000;
  let edgeSince: number | null = null;
  function updateStick(e: PointerEvent) {
    const rect = joystick.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    const max = rect.width * 0.32;
    if (!(max > 0)) return; // joystick not laid out (hidden): don't divide by zero
    const length = Math.min(max, Math.hypot(dx, dy));
    const angle = Math.atan2(dy, dx);
    const sx = Math.cos(angle) * length, sy = Math.sin(angle) * length;
    stick.style.transform = `translate(${sx}px, ${sy}px)`;
    moveX = sx / max;
    moveY = -sy / max;
    if (length / max > 0.92) edgeSince ??= performance.now(); else edgeSince = null;
  }
  function resetStick() {
    joystickPointer = null; moveX = 0; moveY = 0; edgeSince = null; stick.style.transform = "translate(0,0)";
  }
  joystick.addEventListener("pointerdown", (e) => {
    joystickPointer = e.pointerId;
    try { joystick.setPointerCapture(e.pointerId); } catch { /* not every pointer can be captured */ }
    updateStick(e);
  });
  joystick.addEventListener("pointermove", (e) => { if (e.pointerId === joystickPointer) updateStick(e); });
  joystick.addEventListener("pointerup", resetStick);
  joystick.addEventListener("pointercancel", resetStick);

  // If the window loses focus (e.g. Alt+Tab) forget held keys, so the character doesn't keep walking.
  window.addEventListener("blur", () => { keys.clear(); resetStick(); });

  function read(): MoveInput {
    let x = moveX, y = moveY;
    if (keys.has("a") || keys.has("arrowleft")) x -= 1;
    if (keys.has("d") || keys.has("arrowright")) x += 1;
    if (keys.has("w") || keys.has("arrowup")) y += 1;
    if (keys.has("s") || keys.has("arrowdown")) y -= 1;
    // Holding the joystick at its edge for a second runs; the knob lights up while running.
    const joystickRun = edgeSince !== null && performance.now() - edgeSince >= RUN_HOLD_MS;
    stick.classList.toggle("running", joystickRun);
    return { x, y, run: keys.has("shift") || joystickRun };
  }

  return { read };
}
