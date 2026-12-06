// Player input: keyboard on PC, joystick and buttons on a phone.

// What the player wants to do this frame. x = left/right, y = forward/back (each about -1..1).
export type MoveInput = { x: number; y: number; run: boolean };

export function createControls(onInteract: () => void) {
  let moveX = 0, moveY = 0, running = false;
  const keys = new Set<string>();

  window.addEventListener("keydown", (e) => {
    keys.add(e.key.toLowerCase());
    if (e.key.toLowerCase() === "e" && !e.repeat) onInteract();
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));

  // Phone buttons.
  const interactButton = document.getElementById("interact-button")!;
  const runButton = document.getElementById("run-button")!;
  interactButton.addEventListener("pointerdown", (e) => { e.preventDefault(); onInteract(); });
  runButton.addEventListener("pointerdown", () => running = true);
  ["pointerup", "pointerleave", "pointercancel"].forEach(ev => runButton.addEventListener(ev, () => running = false));

  // Touch joystick.
  const joystick = document.getElementById("joystick")!;
  const stick = document.getElementById("stick")!;
  let joystickPointer: number | null = null;
  function updateStick(e: PointerEvent) {
    const rect = joystick.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx, dy = e.clientY - cy;
    const max = rect.width * 0.32;
    const length = Math.min(max, Math.hypot(dx, dy));
    const angle = Math.atan2(dy, dx);
    const sx = Math.cos(angle) * length, sy = Math.sin(angle) * length;
    stick.style.transform = `translate(${sx}px, ${sy}px)`;
    moveX = sx / max;
    moveY = -sy / max;
  }
  function resetStick() {
    joystickPointer = null; moveX = 0; moveY = 0; stick.style.transform = "translate(0,0)";
  }
  joystick.addEventListener("pointerdown", (e) => {
    joystickPointer = e.pointerId; joystick.setPointerCapture(e.pointerId); updateStick(e);
  });
  joystick.addEventListener("pointermove", (e) => { if (e.pointerId === joystickPointer) updateStick(e); });
  joystick.addEventListener("pointerup", resetStick);
  joystick.addEventListener("pointercancel", resetStick);

  // If the window loses focus (e.g. Alt+Tab) forget held keys, so the character doesn't keep walking.
  window.addEventListener("blur", () => { keys.clear(); running = false; resetStick(); });

  function read(): MoveInput {
    let x = moveX, y = moveY;
    if (keys.has("a") || keys.has("arrowleft")) x -= 1;
    if (keys.has("d") || keys.has("arrowright")) x += 1;
    if (keys.has("w") || keys.has("arrowup")) y += 1;
    if (keys.has("s") || keys.has("arrowdown")) y -= 1;
    // Pushing the joystick to its edge runs.
    const joystickPush = Math.hypot(moveX, moveY);
    return { x, y, run: running || keys.has("shift") || joystickPush > 0.92 };
  }

  return { read };
}
