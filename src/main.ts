import "./style.css";
import {
  Engine, Scene, Vector3, Color3, HemisphericLight, DirectionalLight,
  MeshBuilder, StandardMaterial, Mesh, TransformNode, Color4
} from "@babylonjs/core";
import "@babylonjs/core/Debug/debugLayer";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const engine = new Engine(canvas, true, { preserveDrawingBuffer: false, stencil: true, antialias: true });
const scene = new Scene(engine);
scene.clearColor = new Color4(0.055, 0.075, 0.105, 1);
scene.collisionsEnabled = false;

const mat = (name: string, color: Color3, roughness = 1) => {
  const m = new StandardMaterial(name, scene);
  m.diffuseColor = color;
  m.specularColor = new Color3(0.08, 0.08, 0.08);
  m.roughness = roughness;
  return m;
};
const materials = {
  road: mat("wet cobblestone", new Color3(0.22, 0.25, 0.29)),
  pavement: mat("pavement", new Color3(0.38, 0.37, 0.34)),
  brick: mat("warm brick", new Color3(0.43, 0.24, 0.19)),
  brick2: mat("muted brick", new Color3(0.34, 0.25, 0.23)),
  plaster: mat("aged plaster", new Color3(0.63, 0.55, 0.43)),
  dark: mat("dark timber", new Color3(0.16, 0.13, 0.12)),
  roof: mat("slate roof", new Color3(0.19, 0.23, 0.27)),
  window: mat("window glass", new Color3(0.12, 0.19, 0.22)),
  gold: mat("brass", new Color3(0.62, 0.43, 0.18), 0.65),
  coat: mat("traveller coat", new Color3(0.16, 0.22, 0.28)),
  skin: mat("skin", new Color3(0.72, 0.51, 0.39)),
  hat: mat("dark hat", new Color3(0.11, 0.12, 0.14)),
  npc: mat("resident coat", new Color3(0.35, 0.19, 0.17)),
  lamp: mat("lamp glass", new Color3(0.95, 0.68, 0.31))
};

new HemisphericLight("ambient", new Vector3(0, 1, 0), scene).intensity = 0.78;
const sun = new DirectionalLight("late afternoon", new Vector3(-0.4, -1, 0.5), scene);
sun.position = new Vector3(8, 15, -10);
sun.intensity = 0.65;

const ground = MeshBuilder.CreateGround("street", { width: 22, height: 70 }, scene);
ground.position.z = 0;
ground.material = materials.road;

function box(name: string, x: number, y: number, z: number, w: number, h: number, d: number, material: StandardMaterial) {
  const mesh = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
  mesh.position.set(x, y, z);
  mesh.material = material;
  return mesh;
}
function makeBuilding(x: number, z: number, width: number, depth: number, height: number, material: StandardMaterial, label: string) {
  // Main facade and side walls are represented as a simple solid building.
  box(label, x, height / 2, z, width, height, depth, material);
  box(`${label} roof`, x, height + 0.18, z, width + 0.35, 0.35, depth + 0.35, materials.roof);
  const frontZ = z + depth / 2 + 0.035;
  const floors = Math.max(2, Math.floor(height / 2.15));
  for (let floor = 0; floor < floors; floor++) {
    for (let col = 0; col < 2; col++) {
      const wx = x + (col === 0 ? -width * 0.25 : width * 0.25);
      const wy = 1.15 + floor * 2.05;
      if (wy < height - 0.35) {
        box(`${label} window`, wx, wy, frontZ, 0.72, 0.95, 0.09, materials.dark);
        box(`${label} glass`, wx, wy, frontZ + 0.055, 0.52, 0.68, 0.035, materials.window);
        box(`${label} sill`, wx, wy - 0.52, frontZ + 0.11, 0.9, 0.12, 0.2, materials.plaster);
      }
    }
  }
  box(`${label} door frame`, x, 1.05, frontZ + 0.09, 1.15, 2.1, 0.12, materials.dark);
  box(`${label} door`, x, 1.05, frontZ + 0.17, 0.88, 1.85, 0.08, materials.brick2);
  box(`${label} sign`, x, 2.55, frontZ + 0.18, Math.min(width * 0.72, 2.7), 0.42, 0.12, materials.dark);
}
makeBuilding(-7.3, -5, 6.1, 8, 9.5, materials.brick, "The Red Lion public house");
makeBuilding(7.2, -8, 6.4, 8, 11, materials.plaster, "Tailor and Draper");
makeBuilding(-7.4, 10, 6.2, 8, 8.5, materials.brick2, "Lodging house");
makeBuilding(7.2, 13, 6.3, 8, 10, materials.brick, "Newspaper office");

// Pavements and curb edges.
box("left pavement", -9.2, 0.12, 0, 3.2, 0.24, 70, materials.pavement);
box("right pavement", 9.2, 0.12, 0, 3.2, 0.24, 70, materials.pavement);
box("left curb", -7.65, 0.2, 0, 0.18, 0.32, 70, materials.plaster);
box("right curb", 7.65, 0.2, 0, 0.18, 0.32, 70, materials.plaster);

// Cobblestone accents.
for (let z = -32; z < 34; z += 2.4) {
  for (const x of [-5.8, -3.8, -1.8, 0.2, 2.2, 4.2, 6.2]) {
    const stone = box("cobble", x, 0.025, z, 0.72, 0.035, 0.16, materials.pavement);
    stone.rotation.y = Math.random() * 0.08;
  }
}

// Street lamps.
function makeLamp(x: number, z: number) {
  const pole = MeshBuilder.CreateCylinder("lamp post", { height: 3.6, diameter: 0.12 }, scene);
  pole.position.set(x, 1.8, z); pole.material = materials.dark;
  const arm = box("lamp arm", x + (x < 0 ? 0.3 : -0.3), 3.45, z, 0.7, 0.09, 0.09, materials.dark);
  const lantern = MeshBuilder.CreateBox("lantern", { width: 0.42, height: 0.58, depth: 0.42 }, scene);
  lantern.position.set(x + (x < 0 ? 0.55 : -0.55), 3.08, z); lantern.material = materials.lamp;
  const cap = MeshBuilder.CreateCylinder("lantern cap", { height: 0.12, diameter: 0.5 }, scene);
  cap.position.set(lantern.position.x, 3.42, z); cap.material = materials.dark;
}
makeLamp(-6.5, -17); makeLamp(6.5, 1); makeLamp(-6.5, 22);

// Player character: stylized capsule body with separate head and hat.
const player = new TransformNode("player", scene);
const body = MeshBuilder.CreateCapsule("traveller body", { height: 1.55, radius: 0.38 }, scene);
body.parent = player; body.position.y = 0.92; body.material = materials.coat;
const head = MeshBuilder.CreateSphere("traveller head", { diameter: 0.52, segments: 12 }, scene);
head.parent = player; head.position.y = 1.83; head.material = materials.skin;
const hat = MeshBuilder.CreateCylinder("traveller hat", { height: 0.2, diameter: 0.68, tessellation: 12 }, scene);
hat.parent = player; hat.position.y = 2.12; hat.material = materials.hat;
const brim = MeshBuilder.CreateCylinder("hat brim", { height: 0.07, diameter: 0.88, tessellation: 12 }, scene);
brim.parent = player; brim.position.y = 2.02; brim.material = materials.hat;
player.position.set(0, 0, 25);

// A resident NPC.
const npc = new TransformNode("resident", scene);
const npcBody = MeshBuilder.CreateCapsule("resident body", { height: 1.5, radius: 0.37 }, scene);
npcBody.parent = npc; npcBody.position.y = 0.9; npcBody.material = materials.npc;
const npcHead = MeshBuilder.CreateSphere("resident head", { diameter: 0.5, segments: 12 }, scene);
npcHead.parent = npc; npcHead.position.y = 1.8; npcHead.material = materials.skin;
const npcHat = MeshBuilder.CreateCylinder("resident hat", { height: 0.18, diameter: 0.65, tessellation: 12 }, scene);
npcHat.parent = npc; npcHat.position.y = 2.08; npcHat.material = materials.dark;
npc.position.set(-3.2, 0, 5);

// Interactable doorway marker (visible brass plaque).
const plaque = box("door plaque", 7.2, 1.25, 9.05, 0.7, 0.45, 0.12, materials.gold);
const plaqueLabel = MeshBuilder.CreateBox("plaque detail", { width: 0.45, height: 0.06, depth: 0.03 }, scene);
plaqueLabel.position.set(7.2, 1.25, 9.13); plaqueLabel.material = materials.dark;

// Camera.
const cameraPosition = new Vector3(0, 4.5, 32);
const cameraTarget = new Vector3(0, 1.1, 25);
const camera = new (await import("@babylonjs/core")).FreeCamera("third person camera", cameraPosition, scene);
camera.fov = 0.82;
camera.minZ = 0.1;
camera.maxZ = 150;
camera.setTarget(cameraTarget);
scene.activeCamera = camera;

// UI.
const hint = document.getElementById("hint")!;
const dialogue = document.getElementById("dialogue")!;
const dialogueText = document.getElementById("dialogue-text")!;
const loading = document.getElementById("loading")!;
const help = document.getElementById("help")!;
const closeDialogue = document.getElementById("close-dialogue")!;
const interactButton = document.getElementById("interact-button")!;
const runButton = document.getElementById("run-button")!;

let dialogueOpen = false;
let nearby: "npc" | "door" | null = null;
let moveX = 0, moveY = 0, running = false;
const keys = new Set<string>();
let npcTalked = false;
let doorInspected = false;

function showDialogue(text: string) {
  dialogueText.textContent = text;
  dialogue.classList.remove("hidden");
  dialogueOpen = true;
}
function hideDialogue() {
  dialogue.classList.add("hidden");
  dialogueOpen = false;
}
closeDialogue.addEventListener("click", hideDialogue);

function interact() {
  if (dialogueOpen) { hideDialogue(); return; }
  if (nearby === "npc") {
    npcTalked = true;
    showDialogue("You look lost, stranger. Keep your eyes open around here. A man has been asking questions about people who disappeared. I saw him near the newspaper office.");
  } else if (nearby === "door") {
    doorInspected = true;
    showDialogue("THE EAST LONDON GAZETTE. The office is closed for the evening. A brass plaque bears a curious symbol: a circle crossed by a small line. You make a note of it in your journal.");
  }
}
interactButton.addEventListener("pointerdown", (e) => { e.preventDefault(); interact(); });

window.addEventListener("keydown", (e) => {
  keys.add(e.key.toLowerCase());
  if (e.key.toLowerCase() === "e" && !e.repeat) interact();
  if (["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)) e.preventDefault();
});
window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
runButton.addEventListener("pointerdown", () => running = true);
["pointerup","pointerleave","pointercancel"].forEach(ev => runButton.addEventListener(ev, () => running = false));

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
joystick.addEventListener("pointerdown", (e) => {
  joystickPointer = e.pointerId; joystick.setPointerCapture(e.pointerId); updateStick(e);
});
joystick.addEventListener("pointermove", (e) => { if (e.pointerId === joystickPointer) updateStick(e); });
function resetStick() {
  joystickPointer = null; moveX = 0; moveY = 0; stick.style.transform = "translate(0,0)";
}
joystick.addEventListener("pointerup", resetStick);
joystick.addEventListener("pointercancel", resetStick);

function clampStreet() {
  player.position.x = Math.max(-6.8, Math.min(6.8, player.position.x));
  player.position.z = Math.max(-29, Math.min(29, player.position.z));
}
function updateCamera(dt: number) {
  const forward = new Vector3(Math.sin(player.rotation.y), 0, Math.cos(player.rotation.y));
  const desired = player.position.subtract(forward.scale(6.5)).add(new Vector3(0, 3.3, 0));
  const target = player.position.add(new Vector3(0, 1.25, 0)).add(forward.scale(1.3));
  camera.position = Vector3.Lerp(camera.position, desired, Math.min(1, dt * 5));
  camera.setTarget(Vector3.Lerp(camera.getTarget(), target, Math.min(1, dt * 6)));
}
function updateProximity() {
  const npcDistance = Vector3.Distance(player.position, npc.position);
  const doorDistance = Vector3.Distance(player.position, new Vector3(7.2, 0, 9.05));
  nearby = npcDistance < 2.5 ? "npc" : doorDistance < 3.2 ? "door" : null;
  if (nearby) {
    hint.textContent = nearby === "npc" ? "TALK TO RESIDENT · E / INTERACT" : "EXAMINE NEWSPAPER OFFICE · E / INTERACT";
    hint.classList.remove("hidden");
  } else hint.classList.add("hidden");
  interactButton.classList.toggle("available", !!nearby);
}

let last = performance.now();
engine.runRenderLoop(() => {
  const now = performance.now();
  const dt = Math.min(0.04, (now - last) / 1000);
  last = now;
  if (!dialogueOpen) {
    let x = moveX, y = moveY;
    if (keys.has("a") || keys.has("arrowleft")) x -= 1;
    if (keys.has("d") || keys.has("arrowright")) x += 1;
    if (keys.has("w") || keys.has("arrowup")) y += 1;
    if (keys.has("s") || keys.has("arrowdown")) y -= 1;
    const magnitude = Math.hypot(x, y);
    if (magnitude > 0.08) {
      x /= Math.max(1, magnitude); y /= Math.max(1, magnitude);
      const speed = (running || keys.has("shift") ? 5.2 : 3.1) * dt;
      // Movement is aligned with the street; horizontal input moves across it.
      player.position.x += x * speed;
      player.position.z -= y * speed;
      player.rotation.y = Math.atan2(x, y);
      clampStreet();
    }
  }
  updateCamera(dt);
  updateProximity();
  scene.render();
});
window.addEventListener("resize", () => engine.resize());
loading.classList.add("hidden");
