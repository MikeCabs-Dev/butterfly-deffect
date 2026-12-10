// How people look and move: a stylised human figure built from many small shapes, with a simple skeleton.
//
// Look: shoes, legs in two parts, a smooth torso, arms in two parts with hands, a coat or dress, collar, lapels,
// buttons; a sculpted head (one smooth surface with brow, eye sockets, cheekbones, nose, lips and chin), real eyes
// set in the sockets with blinking lids, painted skin (rosy cheeks, lips, nostrils, soft shadows), ears, hair and a hat.
//
// Movement: every shape is fastened to a "bone" (hips, spine, head, upper arms, forearms, thighs, shins).
// Turning a bone turns everything fastened to it, so legs stride, knees bend, arms swing and the head turns.
// The whole person is still ONE mesh with one shared material: one draw call per person, and the graphics card
// does the bending (cheap, also on phones).
import { Scene, Mesh, MeshBuilder, Vector3, Color3, Quaternion, StandardMaterial, VertexBuffer, VertexData, Skeleton, Bone, Matrix, DynamicTexture, Ray } from "@babylonjs/core";

export type HatKind = "top" | "bowler" | "cap" | "helmet" | "boater" | "kepi" | "fedora" | false;
export type FigureLook = {
  name: string;
  coat: Color3;                 // coat, jacket, waistcoat or bodice
  sleeves?: Color3;             // default: same as the coat
  coatLength?: "long" | "short" | "dress"; // long = to the knee, short = to the hips, dress = to the ground
  trousers?: Color3;
  shirt?: Color3;               // collar and shirt front (default: off-white)
  skin?: Color3;
  hair?: Color3;
  hairStyle?: "short" | "bun" | "bald";
  eyes?: Color3;                // iris colour (default: brown)
  hat?: HatKind;
  hatColour?: Color3;
  moustache?: boolean;
  beard?: boolean;
  woman?: boolean;              // softer face, no lapels
  shawl?: Color3;
  apron?: Color3;
  bustle?: boolean;             // a dress gathered up behind the hips (Paris, 1889)
  scarf?: Color3;
  buttons?: Color3;
  tray?: Color3;                // carries a tray in front (matches for sale)
  old?: boolean;                // age lines on the face
  mask?: Color3;                // (1.8) a carnival half-mask over the eyes (Venice, 1912)
  maskFull?: boolean;           // ...or a full white face mask (the bauta), in that colour
  toga?: boolean;               // (1.0) Rome: a toga in the coat colour, to the ankles, draped over the left shoulder
  togaStripe?: Color3;          // ...with the drape roll in this colour (a senator's purple; the player's red)
};

// A pose for one moment. walk = where the legs are in their stride (an angle that keeps growing as you walk);
// walkAmount: 0 = standing, 1 = full stride. bob = hips up/down (m). sway = lean side to side.
// lean = forward lean. breathe = time, for breathing. headYaw = head turned left/right. armsBack: 0..1 for running.
// eyeYaw / eyePitch: where the eyes point, relative to the head (radians; + yaw = to their left, + pitch = down).
// talk: how open the mouth is, 0 (shut) to 1 (wide, for a strong syllable).
export type Pose = { walk: number; walkAmount: number; bob: number; sway: number; lean: number; breathe: number; headYaw: number; blink?: number; eyeYaw?: number; eyePitch?: number; talk?: number };
export type Rig = { pose(p: Pose): void };

const OFF_WHITE = new Color3(0.82, 0.8, 0.74);
const SHOE = new Color3(0.07, 0.06, 0.06);
const DEFAULT_TROUSERS = new Color3(0.14, 0.13, 0.13);
const DEFAULT_HAIR = new Color3(0.16, 0.11, 0.08);
const DEFAULT_SKIN = new Color3(0.78, 0.58, 0.46);
const DEFAULT_EYES = new Color3(0.3, 0.2, 0.12);
const EYE_WHITE = new Color3(0.8, 0.76, 0.7);
const PUPIL = new Color3(0.03, 0.03, 0.03);

// Bones: their pivot points when standing (in metres, the person standing at the origin, facing +z).
const H = 1.7; // head centre height
const EYE_X = 0.04, EYE_Y = H + 0.016, EYE_Z = 0.098;
const B = { hips: 0, spine: 1, head: 2, armL: 3, foreL: 4, armR: 5, foreR: 6, legL: 7, shinL: 8, legR: 9, shinR: 10, lidL: 11, lidR: 12, eyeL: 13, eyeR: 14, jaw: 15, mouth: 16 } as const;
const MOUTH_TOP = H - 0.0692; // the top edge of the mouth opening (just under the upper lip)
const PIVOT: Record<keyof typeof B, Vector3> = {
  hips: new Vector3(0, 0.92, 0), spine: new Vector3(0, 1.02, 0), head: new Vector3(0, 1.55, 0),
  armL: new Vector3(-0.215, 1.39, 0), foreL: new Vector3(-0.25, 1.11, -0.01),
  armR: new Vector3(0.215, 1.39, 0), foreR: new Vector3(0.25, 1.11, -0.01),
  legL: new Vector3(-0.1, 0.9, 0), shinL: new Vector3(-0.1, 0.49, 0),
  legR: new Vector3(0.1, 0.9, 0), shinR: new Vector3(0.1, 0.49, 0),
  lidL: new Vector3(-EYE_X, EYE_Y, EYE_Z), lidR: new Vector3(EYE_X, EYE_Y, EYE_Z), // eyelids pivot on the eye's centre
  eyeL: new Vector3(-EYE_X, EYE_Y, EYE_Z), eyeR: new Vector3(EYE_X, EYE_Y, EYE_Z), // and so do the eyeballs
  jaw: new Vector3(0, H - 0.035, -0.005),  // the jaw hinges in front of the ears
  mouth: new Vector3(0, MOUTH_TOP, 0.09)   // the dark of the open mouth grows downwards from here
};
const PARENT: Record<keyof typeof B, keyof typeof B | null> = {
  hips: null, spine: "hips", head: "spine", armL: "spine", foreL: "armL", armR: "spine", foreR: "armR",
  legL: "hips", shinL: "legL", legR: "hips", shinR: "legR", lidL: "head", lidR: "head", eyeL: "head", eyeR: "head",
  jaw: "head", mouth: "head"
};

// Where someone's eyes go, every frame. Eyes don't glide: they jump in quick little moves (saccades), then rest.
// look = a point to look at (their yaw/pitch relative to the head), or null to glance about; glance = which way the
// head is about to turn, so the eyes lead it. Returns the eyes' yaw and pitch for the pose.
export function createGaze(seed = 0) {
  let yaw = 0, pitch = 0, goalYaw = 0, goalPitch = 0, next = 0, t = seed * 0.37;
  return function update(dt: number, look: { yaw: number; pitch: number } | null, glance = 0) {
    t += dt;
    if (t >= next) {
      if (look) { // small moves around the other person's eyes
        goalYaw = look.yaw + (Math.random() - 0.5) * 0.06; goalPitch = look.pitch + (Math.random() - 0.5) * 0.04;
        next = t + 0.5 + Math.random() * 1.3;
      } else {    // looking about
        goalYaw = glance + (Math.random() - 0.5) * 0.5; goalPitch = -0.02 + Math.random() * 0.14;
        next = t + 0.7 + Math.random() * 2.2;
      }
    }
    if (look) { // keep up with someone walking past
      goalYaw += (look.yaw - goalYaw) * Math.min(1, dt * 4); goalPitch += (look.pitch - goalPitch) * Math.min(1, dt * 4);
    }
    const k = Math.min(1, dt * 22);
    yaw += (Math.max(-0.5, Math.min(0.5, goalYaw)) - yaw) * k;
    pitch += (Math.max(-0.3, Math.min(0.3, goalPitch)) - pitch) * k;
    return { yaw, pitch };
  };
}
export const EYE_HEIGHT = EYE_Y; // eye level of a standard-size person, for working out where to look

// How open the mouth is while talking, s seconds into a line that lasts `length` seconds: syllables of uneven
// strength (about five a second), a short pause now and then between words, closing as the line ends.
export function talkAt(s: number, length: number) {
  if (s < 0 || s > length) return 0;
  const syllable = Math.max(0, Math.sin(s * 30 + 2.2 * Math.sin(s * 3.7)));                // open, close, open...
  const strength = 0.45 + 0.35 * Math.sin(s * 5.3 + 1) + 0.2 * Math.sin(s * 11.9);        // some syllables are bigger
  const words = Math.sin(s * 2.3 + 0.6 * Math.sin(s * 0.9)) > -0.82 ? 1 : 0;               // a breath between words
  const ends = Math.min(1, s / 0.08, (length - s) / 0.25);                                 // starts and stops gently
  return syllable * Math.max(0.15, strength) * words * ends;
}

// A blink now and then: returns 0 (open) to 1 (shut). seed gives each person their own rhythm.
export function blinkAt(time: number, seed: number) {
  const period = 3.1 + (Math.abs(seed) % 3) * 0.8;
  const phase = (time + seed * 1.37) % period;
  return phase < 0.15 ? Math.sin((phase / 0.15) * Math.PI) : 0;
}

// A soft dark patch on the ground under a person, so they stand on the floor instead of floating above it.
let shadowMaterial: StandardMaterial | null = null;
export function makeContactShadow(scene: Scene, size = 0.95) {
  if (!shadowMaterial || shadowMaterial.getScene() !== scene) {
    const texture = new DynamicTexture("contact shadow", 64, scene, false);
    const ctx = texture.getContext() as unknown as CanvasRenderingContext2D;
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(0,0,0,0.55)"); g.addColorStop(0.6, "rgba(0,0,0,0.25)"); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
    texture.update(); texture.hasAlpha = true;
    shadowMaterial = new StandardMaterial("contact shadow", scene);
    shadowMaterial.diffuseColor = new Color3(0, 0, 0);
    shadowMaterial.specularColor = new Color3(0, 0, 0);
    shadowMaterial.opacityTexture = texture;
    shadowMaterial.disableLighting = true;
    shadowMaterial.disableDepthWrite = true;
  }
  const plane = MeshBuilder.CreateGround("contact shadow", { width: size, height: size * 0.8 }, scene);
  plane.position.y = 0.012;
  plane.material = shadowMaterial;
  plane.isPickable = false;
  return plane;
}

// ---- The sculpted head ----
const smooth = (e0: number, e1: number, x: number) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
const bump = (dx: number, dy: number, sx: number, sy: number) => Math.exp(-((dx / sx) ** 2) - ((dy / sy) ** 2));

// Takes a direction (u, v, w) from the head's centre and returns the point on the skin in that direction.
// u = across (eyes at about ±0.41), v = up (eyes 0.12, nose tip -0.3, mouth -0.55, chin -0.86), w = forward.
// The face is pushed and pulled from an egg shape: sockets, brow, cheekbones, nose, lips and chin.
function headPoint(u: number, v: number, w: number, woman: boolean) {
  // A squarer outline below the eyes (jaw and cheeks stay full instead of tapering to a point).
  const hr = Math.hypot(u, w) || 1e-6, n = v < 0 ? (woman ? 2.5 : 2.7) : 2.1;
  const r = Math.pow(Math.max(0, 1 - Math.abs(v) ** n), 1 / n);
  u = (u / hr) * r; w = (w / hr) * r;
  let x = u * 0.098, y = v * 0.128, z = w * 0.112;
  const low = smooth(0, -1, v);
  x *= 1 - (woman ? 0.2 : 0.17) * low;    // the jaw narrows a little towards the chin
  z *= 1 - (w < 0 ? 0.35 : 0.08) * low;   // the back of the head curves in to the neck
  const facing = w / (Math.hypot(u, w) || 1e-6);
  const front = smooth(0.5, 0.92, facing) * (1 - smooth(0.88, 0.99, Math.abs(v)));
  let dz = 0;
  for (const s of [-1, 1]) {
    dz -= 0.013 * bump(u - s * 0.41, v - 0.12, 0.17, 0.12);    // eye socket
    dz += 0.006 * bump(u - s * 0.37, v - 0.3, 0.22, 0.07);     // brow ridge
    dz += 0.004 * bump(u - s * 0.45, v + 0.3, 0.18, 0.16);     // fullness of the cheek
    dz += 0.009 * bump(u - s * 0.17, v + 0.33, 0.07, 0.055);   // nostril wing
    dz += 0.003 * bump(u - s * 0.28, v + 0.55, 0.08, 0.08);    // corner of the mouth
  }
  dz += 0.006 * bump(u, v - 0.24, 0.15, 0.1);                  // between the brows
  const ridge = smooth(0.2, 0.0, v) * smooth(-0.4, -0.28, v);
  dz += (0.006 + 0.016 * smooth(0.1, -0.28, v)) * ridge * Math.exp(-((u / 0.085) ** 2)); // nose ridge
  dz += 0.012 * bump(u, v + 0.3, 0.1, 0.075);                  // nose tip
  dz += 0.009 * bump(u, v + 0.53, 0.33, 0.22);                 // mouth area
  dz += (woman ? 0.0055 : 0.0045) * bump(u, v + 0.5, 0.21, 0.045);   // upper lip
  dz += (woman ? 0.0065 : 0.0055) * bump(u, v + 0.615, 0.19, 0.05);  // lower lip
  dz -= 0.0035 * bump(u, v + 0.555, 0.24, 0.02);               // where the lips meet
  dz -= 0.003 * bump(u, v + 0.7, 0.2, 0.05);                   // dip under the lower lip
  dz += (woman ? 0.009 : 0.012) * bump(u, v + 0.86, woman ? 0.26 : 0.34, 0.12); // chin
  z += dz * front;
  y -= 0.01 * bump(u, v + 0.88, 0.3, 0.2) * front;             // the chin reaches down
  for (const s of [-1, 1]) {
    const cheekbone = 0.006 * bump(u - s * 0.62, v + 0.06, 0.2, 0.14) * smooth(0.2, 0.7, facing);
    x += s * cheekbone * 0.6; z += cheekbone * 0.8;
    x -= s * 0.004 * bump(u - s * 0.92, v - 0.35, 0.12, 0.2);  // temples
  }
  return new Vector3(x, y, z);
}

// A sphere reshaped into the head. Its points are packed closer together around the face (more detail there).
function sculptHead(scene: Scene, woman: boolean) {
  const m = MeshBuilder.CreateSphere("head", { diameter: 2, segments: 48 }, scene);
  const pos = m.getVerticesData(VertexBuffer.PositionKind)!;
  const faceLat = -0.25;
  for (let i = 0; i < pos.length; i += 3) {
    const d = new Vector3(pos[i], pos[i + 1], pos[i + 2]).normalize();
    let lon = Math.atan2(d.x, d.z), lat = Math.asin(Math.max(-1, Math.min(1, d.y)));
    lon = Math.sign(lon) * Math.PI * (Math.abs(lon) / Math.PI) ** 1.5;
    const range = lat > faceLat ? Math.PI / 2 - faceLat : Math.PI / 2 + faceLat;
    const t = (lat - faceLat) / range;
    lat = faceLat + range * Math.sign(t) * Math.abs(t) ** 1.4;
    const p = headPoint(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon), woman);
    pos[i] = p.x; pos[i + 1] = p.y + H; pos[i + 2] = p.z;
  }
  const indices = m.getIndices()!;
  const normals = new Float32Array(pos.length);
  VertexData.ComputeNormals(pos, indices, normals);
  // Points on the sphere's seam are doubled: share their normals so no crease shows.
  const groups = new Map<string, number[]>();
  for (let i = 0; i < pos.length; i += 3) {
    const key = `${pos[i].toFixed(4)},${pos[i + 1].toFixed(4)},${pos[i + 2].toFixed(4)}`;
    (groups.get(key) ?? groups.set(key, []).get(key)!).push(i);
  }
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const n = new Vector3();
    for (const i of list) n.addInPlaceFromFloats(normals[i], normals[i + 1], normals[i + 2]);
    n.normalize();
    for (const i of list) { normals[i] = n.x; normals[i + 1] = n.y; normals[i + 2] = n.z; }
  }
  m.setVerticesData(VertexBuffer.PositionKind, pos);
  m.setVerticesData(VertexBuffer.NormalKind, normals);
  return m;
}

// Where the hair stops, going round the head: [angle from the front (0) to the back (pi), height v of the hairline].
// Men: a hairline a little higher at the temples, sideburns in front of the ears, short at the nape.
// Women: a rounded hairline, hair brought down over the tops of the ears.
const HAIRLINE_MAN: [number, number][] = [[0, 0.5], [0.4, 0.53], [0.8, 0.4], [1.1, 0.22], [1.22, -0.14], [1.4, -0.14], [1.48, 0.22], [1.9, 0.22], [2.2, -0.42], [Math.PI, -0.55]];
const HAIRLINE_WOMAN: [number, number][] = [[0, 0.5], [0.45, 0.46], [0.85, 0.32], [1.15, 0.12], [1.4, -0.05], [1.9, -0.12], [2.3, -0.48], [Math.PI, -0.6]];
function hairlineAt(lon: number, woman: boolean) {
  const table = woman ? HAIRLINE_WOMAN : HAIRLINE_MAN, a = Math.abs(lon);
  for (let i = 1; i < table.length; i++) {
    if (a <= table[i][0]) {
      const [a0, v0] = table[i - 1], [a1, v1] = table[i];
      const t = smooth(0, 1, (a - a0) / (a1 - a0));
      return v0 + (v1 - v0) * t;
    }
  }
  return table[table.length - 1][1];
}

// The hair: the head's own surface lifted a little where there's hair, and sunk under the skin where there isn't,
// so the edge of the hair follows the hairline exactly.
function sculptHair(scene: Scene, woman: boolean) {
  const m = MeshBuilder.CreateSphere("hair", { diameter: 2, segments: 44 }, scene);
  const pos = m.getVerticesData(VertexBuffer.PositionKind)!;
  for (let i = 0; i < pos.length; i += 3) {
    const d = new Vector3(pos[i], pos[i + 1], pos[i + 2]).normalize();
    const lon = Math.atan2(d.x, d.z);
    const inside = smooth(-0.07, 0.06, d.y - hairlineAt(lon, woman)); // a tapered edge, thin at the hairline
    const top = smooth(0.3, 0.9, d.y);
    const sides = woman ? 0.005 * bump(Math.abs(lon) - 1.55, d.y - 0.15, 0.6, 0.35) : 0; // fuller over the ears
    const thick = (woman ? 0.008 : 0.005) + (woman ? 0.006 : 0.005) * top + sides;
    const offset = -0.006 + (thick + 0.006) * inside;
    const p = headPoint(d.x, d.y, d.z, woman);
    const out = p.clone().normalize();
    pos[i] = p.x + out.x * offset; pos[i + 1] = p.y + out.y * offset + H; pos[i + 2] = p.z + out.z * offset;
  }
  const normals = new Float32Array(pos.length);
  VertexData.ComputeNormals(pos, m.getIndices()!, normals);
  m.setVerticesData(VertexBuffer.PositionKind, pos);
  m.setVerticesData(VertexBuffer.NormalKind, normals);
  return m;
}

// A shoe, shaped from a sphere: a flat sole, a rounded toe, low at the toe and rising to the ankle, widest at the
// ball of the foot. Origin on the floor under the ankle; the toe points forward (+z).
function sculptShoe(scene: Scene) {
  const m = MeshBuilder.CreateSphere("shoe", { diameter: 2, segments: 20 }, scene);
  const pos = m.getVerticesData(VertexBuffer.PositionKind)!;
  for (let i = 0; i < pos.length; i += 3) {
    const dx = pos[i], dy = pos[i + 1], dz = pos[i + 2];
    const t = (dz + 1) / 2;                                              // 0 = heel, 1 = toe
    const width = 0.05 * (0.82 + 0.22 * Math.sin(Math.PI * Math.min(1, t * 1.1)));
    const top = 0.028 + 0.062 * smooth(0.72, 0.25, t);                   // low toe, high instep
    pos[i] = dx * width / Math.max(0.35, Math.sqrt(1 - dz * dz)) * Math.sqrt(1 - dz * dz) ** 0.6;
    pos[i + 1] = 0.012 + (dy > 0 ? dy * top : dy * 0.012);
    pos[i + 2] = -0.075 + t * 0.255;
  }
  const normals = new Float32Array(pos.length);
  VertexData.ComputeNormals(pos, m.getIndices()!, normals);
  m.setVerticesData(VertexBuffer.PositionKind, pos);
  m.setVerticesData(VertexBuffer.NormalKind, normals);
  return m;
}

// One shared material for every person: plain white, so the painted colours show as they are.
const materialCache = new Map<number, StandardMaterial>();
function peopleMaterial(scene: Scene) {
  let m = materialCache.get(scene.uid as unknown as number);
  if (!m) {
    m = new StandardMaterial("people", scene);
    m.diffuseColor = new Color3(1, 1, 1);
    m.specularColor = new Color3(0.07, 0.07, 0.07);
    m.specularPower = 24;
    m.maxSimultaneousLights = 6;
    materialCache.set(scene.uid as unknown as number, m);
  }
  return m;
}

export function buildFigure(scene: Scene, look: FigureLook) {
  const parts: Mesh[] = [];
  const skin = look.skin ?? DEFAULT_SKIN;
  const hair = look.hair ?? DEFAULT_HAIR;
  const sleeves = look.sleeves ?? look.coat;
  const shirt = look.shirt ?? OFF_WHITE;
  const darker = (c: Color3, f = 0.75) => c.scale(f);
  type BoneName = keyof typeof B;

  // ---- Shape helpers. Every shape gets a colour (or a colour per point) and the bone it's fastened to. ----
  // blend (optional) = for each point, a second bone and how much of the point follows it (0..1), for skin or
  // cloth that stretches between two bones.
  const finish = (mesh: Mesh, colour: Color3 | ((p: Vector3) => Color3), bone: BoneName, blend?: (p: Vector3) => [BoneName, number]) => {
    mesh.computeWorldMatrix(true);
    const n = mesh.getTotalVertices();
    const colours = new Float32Array(n * 4), idx = new Float32Array(n * 4), w = new Float32Array(n * 4);
    const pos = mesh.getVerticesData(VertexBuffer.PositionKind)!;
    const world = mesh.getWorldMatrix();
    for (let i = 0; i < n; i++) {
      const p = Vector3.TransformCoordinates(new Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]), world);
      const c = typeof colour === "function" ? colour(p) : colour;
      // Soft shade towards the ground (less light reaches the lower legs and feet), which also grounds the figure.
      const ao = 0.68 + 0.32 * Math.min(1, Math.max(0, p.y / 1.15));
      colours[i * 4] = c.r * ao; colours[i * 4 + 1] = c.g * ao; colours[i * 4 + 2] = c.b * ao; colours[i * 4 + 3] = 1;
      const [other, share] = blend ? blend(p) : [bone, 0];
      const k = Math.max(0, Math.min(1, share));
      idx[i * 4] = B[bone]; w[i * 4] = 1 - k;
      idx[i * 4 + 1] = B[other]; w[i * 4 + 1] = k;
    }
    mesh.setVerticesData(VertexBuffer.ColorKind, colours);
    mesh.setVerticesData(VertexBuffer.MatricesIndicesKind, idx);
    mesh.setVerticesData(VertexBuffer.MatricesWeightsKind, w);
    parts.push(mesh);
    return mesh;
  };
  const ball = (bone: BoneName, colour: Color3 | ((p: Vector3) => Color3), x: number, y: number, z: number, d: number, sx = 1, sy = 1, sz = 1, seg = 10, rx = 0) => {
    const m = MeshBuilder.CreateSphere("part", { diameter: d, segments: seg }, scene);
    m.position.set(x, y, z); m.scaling.set(sx, sy, sz); m.rotation.x = rx;
    return finish(m, colour, bone);
  };
  const cap = (bone: BoneName, colour: Color3 | ((p: Vector3) => Color3), x: number, y: number, z: number, d: number, slice: number, sx = 1, sy = 1, sz = 1, rx = 0, seg = 12) => {
    const m = MeshBuilder.CreateSphere("part", { diameter: d, segments: seg, slice, sideOrientation: Mesh.DOUBLESIDE }, scene);
    m.position.set(x, y, z); m.scaling.set(sx, sy, sz); m.rotation.x = rx;
    return finish(m, colour, bone);
  };
  const block = (bone: BoneName, colour: Color3, x: number, y: number, z: number, w: number, h: number, d: number, rx = 0, ry = 0, rz = 0) => {
    const m = MeshBuilder.CreateBox("part", { width: w, height: h, depth: d }, scene);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
    return finish(m, colour, bone);
  };
  const disc = (bone: BoneName, colour: Color3, x: number, y: number, z: number, d: number, h: number, dTop = d, seg = 16) => {
    const m = MeshBuilder.CreateCylinder("part", { diameterTop: dTop, diameterBottom: d, height: h, tessellation: seg }, scene);
    m.position.set(x, y, z);
    return finish(m, colour, bone);
  };
  const limb = (bone: BoneName, colour: Color3, a: Vector3, b: Vector3, dA: number, dB: number) => {
    const dir = b.subtract(a);
    const m = MeshBuilder.CreateCylinder("part", { height: dir.length(), diameterTop: dB, diameterBottom: dA, tessellation: 12 }, scene);
    m.position = a.add(b).scale(0.5);
    m.rotationQuaternion = new Quaternion();
    Quaternion.FromUnitVectorsToRef(Vector3.Up(), dir.normalize(), m.rotationQuaternion);
    return finish(m, colour, bone);
  };
  const turned = (bone: BoneName, colour: Color3, outline: [number, number][], depth = 1, seg = 20, blend?: (p: Vector3) => [BoneName, number]) => {
    const m = MeshBuilder.CreateLathe("part", {
      shape: outline.map(([r, y]) => new Vector3(r, y, 0)), tessellation: seg, sideOrientation: Mesh.DOUBLESIDE
    }, scene);
    m.scaling.z = depth;
    return finish(m, colour, bone, blend);
  };
  // Cloth hanging from the hips that swings with the legs: each side follows its own leg, more towards the hem,
  // not at all down the middle (where the cloth folds between the legs). top/bottom = heights where it starts and
  // where it follows most; most = how much the hem follows the leg (less than fully, so the cloth trails a little).
  const swingWithLegs = (top: number, bottom: number, most: number) => (p: Vector3): [BoneName, number] => {
    const share = most * smooth(top, bottom, p.y) * smooth(0.01, 0.12, Math.abs(p.x));
    return [p.x < 0 ? "legL" : "legR", share];
  };

  // A hand hanging relaxed at the side: a palm facing the body, four fingers gently curled towards it (the little
  // finger most), and a thumb resting forward. s = which side (-1 left, +1 right). All of it moves with the forearm.
  const hand = (bone: BoneName, s: number, wrist: Vector3) => {
    const k = look.woman ? 0.9 : 1; // women's hands a little smaller
    const palmY = wrist.y - 0.048 * k;
    // Darker in the creases at the joints and between the fingers, so the fingers read from a distance.
    const knuckleY = palmY - 0.034 * k;
    // Palm: a squarish, flat pad (a sphere pushed out towards a rounded box), thinner towards the knuckles.
    {
      const m = MeshBuilder.CreateSphere("part", { diameter: 2, segments: 10 }, scene);
      const pos = m.getVerticesData(VertexBuffer.PositionKind)!;
      const sq = (v: number) => Math.sign(v) * Math.abs(v) ** 0.55;
      for (let i = 0; i < pos.length; i += 3) {
        const x = pos[i], y = pos[i + 1], z = pos[i + 2];
        const taper = 1 - 0.25 * smooth(0, -1, y);
        pos[i] = wrist.x - s * 0.002 + x * 0.016 * k * taper;
        pos[i + 1] = palmY + sq(y) * 0.04 * k;
        pos[i + 2] = wrist.z + 0.004 + sq(z) * 0.037 * k;
      }
      const nrm = new Float32Array(pos.length);
      VertexData.ComputeNormals(pos, m.getIndices()!, nrm);
      m.setVerticesData(VertexBuffer.PositionKind, pos);
      m.setVerticesData(VertexBuffer.NormalKind, nrm);
      finish(m, skin, bone);
    }
    const inward = (a: number) => new Vector3(-s * Math.sin(a), -Math.cos(a), 0); // a = how far curled (0 = straight down)
    const finger = (z: number, lengthScale: number, raise: number, curl: number, r: number) => {
      const lengths = [0.036, 0.022, 0.018].map(l => l * lengthScale * k);
      const bends = [0.35, 0.7, 0.5].map(b => b * curl);
      const path: Vector3[] = [];
      let p = new Vector3(wrist.x - s * 0.003, knuckleY + raise * k, wrist.z + 0.004 + z * k), a = 0;
      path.push(p.clone());
      lengths.forEach((l, j) => {
        a += bends[j];
        for (let q = 1; q <= 2; q++) path.push(p.add(inward(a).scale((l * q) / 2)));
        p = path[path.length - 1].clone();
      });
      const n = path.length - 1;
      const tube = MeshBuilder.CreateTube("part", {
        path, tessellation: 7, cap: Mesh.CAP_ALL, radiusFunction: (i: number) => r * k * (1 - 0.22 * (i / n)) * (i === n ? 0.75 : 1)
      }, scene);
      const ends = path.slice(1, -1).filter((_, j) => j % 2 === 1); // the joints
      finish(tube, (v: Vector3) => {
        let d = 0;
        for (const e of ends) d += 0.12 * Math.exp(-Vector3.DistanceSquared(v, e) / 0.00002);
        return skin.scale(0.97 - d);
      }, bone);
    };
    finger(0.026, 0.92, 0.002, 1, 0.0088);    // index
    finger(0.008, 1, -0.002, 1.1, 0.009);     // middle
    finger(-0.01, 0.95, 0, 1.2, 0.0086);      // ring
    finger(-0.026, 0.76, 0.007, 1.4, 0.0076); // little
    // Thumb: from the base of the palm, forward and down, tip curling in a little.
    const t0 = new Vector3(wrist.x - s * 0.006, palmY + 0.004 * k, wrist.z + 0.026 * k);
    const t1 = t0.add(new Vector3(-s * 0.01, -0.024, 0.01).scale(k));
    const t2 = t1.add(new Vector3(-s * 0.008, -0.018, 0.003).scale(k));
    const t3 = t2.add(new Vector3(-s * 0.006, -0.012, -0.003).scale(k));
    finish(MeshBuilder.CreateTube("part", {
      path: [t0, t1, t2, t3], tessellation: 7, cap: Mesh.CAP_ALL, radiusFunction: (i: number) => [0.011, 0.0095, 0.0085, 0.0065][i] * k
    }, scene), skin.scale(0.97), bone);
  };

  const toga = !!look.toga;
  const dress = look.coatLength === "dress" || toga; // a toga falls to the ankles, like a dress
  const long = look.coatLength === "long";
  const trousers = look.trousers ?? DEFAULT_TROUSERS;

  // ---- Legs: thigh and shin, a knee, and a shoe with a heel ----
  for (const s of [-1, 1]) {
    const leg = s < 0 ? "legL" : "legR", shin = s < 0 ? "shinL" : "shinR";
    const cx = s * 0.1;
    if (!dress) {
      // Cloth: a pressed crease down the front, softer shade at the sides, and folds where the trousers break over the shoe.
      const cloth = (p: Vector3) => {
        const dx = p.x - cx;
        const crease = 0.1 * bump(dx, 0, 0.006, 1) * smooth(0.0, 0.03, p.z);
        const side = 0.12 * smooth(0.02, 0.06, Math.abs(dx));
        const folds = 0.07 * Math.sin(p.y * 140 + dx * 60) * smooth(0.24, 0.12, p.y);
        return trousers.scale(1 + crease - side + folds);
      };
      // Thigh: full at the top, narrowing to the knee, leaning slightly forward.
      const thigh = [0.92, 0.84, 0.74, 0.64, 0.55, 0.49].map((y, i) => new Vector3(cx, y, 0.004 * Math.sin(i * 0.6)));
      finish(MeshBuilder.CreateTube("part", { path: thigh, tessellation: 18, cap: Mesh.CAP_ALL,
        radiusFunction: (i: number) => [0.086, 0.08, 0.072, 0.066, 0.061, 0.058][i] }, scene), cloth, leg);
      ball(leg, cloth, cx, 0.49, 0.004, 0.116, 1, 1, 1, 14);                                  // knee
      // Shin: the calf filling the back of the leg, then falling straight to a hem that sits over the shoe.
      const shinPath = [0.49, 0.42, 0.34, 0.26, 0.18, 0.12, 0.085].map((y, i) => new Vector3(cx, y, -0.004 - 0.003 * Math.sin(i * 0.7)));
      finish(MeshBuilder.CreateTube("part", { path: shinPath, tessellation: 18, cap: Mesh.CAP_ALL,
        radiusFunction: (i: number) => [0.057, 0.06, 0.059, 0.055, 0.053, 0.055, 0.058][i] }, scene), cloth, shin);
    }
    // Shoe: a sculpted leather shoe with a flat sole, a heel and a polished toe cap.
    const leather = (p: Vector3) => {
      const shine = 0.35 * bump(p.x - cx, p.z - 0.13, 0.025, 0.035) * smooth(0.02, 0.05, p.y);
      const sole = smooth(0.016, 0.01, p.y);
      return Color3.Lerp(Color3.Lerp(SHOE, new Color3(0.32, 0.29, 0.27), shine), darker(SHOE, 0.55), sole);
    };
    const shoe = sculptShoe(scene);
    shoe.position.x = cx;
    finish(shoe, leather, shin);
    block(shin, darker(SHOE, 0.55), cx, 0.014, -0.045, 0.072, 0.028, 0.06); // heel
  }
  // Hips and seat, so the legs join the body smoothly.
  if (!dress) turned("hips", trousers, [[0, 1.0], [0.16, 0.99], [0.18, 0.92], [0.165, 0.84], [0.1, 0.78], [0, 0.77]], 0.8);

  // ---- Torso: sloping shoulders, chest, a fitted waist and hips in one smooth shape ----
  turned("spine", look.coat, [
    [0, 0.88], [0.17, 0.89], [0.18, 0.97], [0.16, 1.08], [0.175, 1.2], [0.197, 1.32], [0.205, 1.39], [0.17, 1.465], [0.09, 1.52], [0, 1.53]
  ], 0.72);
  // Coat tails, a jacket hem, or a dress, hanging from the hips and swinging with the legs when walking.
  if (dress) turned("hips", look.coat, [[0.16, 1.04], [0.2, 0.86], [0.27, 0.35], [0.31, 0.04], [0, 0.04]], 0.85, 28, swingWithLegs(0.9, 0.1, 0.5));
  else if (long) turned("hips", look.coat, [[0.175, 1.0], [0.205, 0.84], [0.25, 0.48], [0.23, 0.48]], 0.88, 28, swingWithLegs(0.92, 0.5, 0.6));
  else turned("hips", look.coat, [[0.165, 1.0], [0.19, 0.88], [0.198, 0.8], [0.185, 0.8]], 0.82, 20, swingWithLegs(0.95, 0.8, 0.3)); // jacket below the waist
  if (dress && look.bustle) { // Paris, 1889: the dress gathered up behind the hips, and a fold falling from it
    ball("hips", darker(look.coat, 0.92), 0, 0.9, -0.19, 0.36, 1.05, 0.8, 1.0, 12);
    ball("hips", darker(look.coat, 0.85), 0, 0.68, -0.23, 0.3, 1.0, 1.1, 0.7, 10);
  }
  // Pocket flaps
  if (!dress) for (const s of [-1, 1]) block("hips", darker(look.coat, 0.82), s * 0.1, 0.9, 0.152, 0.1, 0.035, 0.012, 0, s * 0.35);
  if (!dress && !look.woman) block("spine", darker(look.coat, 0.82), -0.1, 1.3, 0.125, 0.07, 0.02, 0.012, 0, -0.45); // breast pocket
  if (toga) {
    // (1.0) The toga's drape: a thick roll of cloth from the left shoulder, across the chest to the right hip and round
    // the back (a tilted loop round the body), a little shaded so it stands out from the cloth under it...
    const drape = darker(look.coat, 0.9);
    const loop: Vector3[] = [];
    for (let i = 0; i <= 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      // a = 0 on the left shoulder, a = pi at the right hip; the front of the chest in between, the back on the way round.
      const k = Math.cos(a), f = Math.sin(a);
      loop.push(new Vector3(0.02 - 0.19 * k, 1.235 + 0.265 * k, 0.165 * f * (f > 0 ? 1 : 0.95)));
    }
    // The roll carries the colour: a senator's purple, the player's red; plain togas keep it in the toga's own colour.
    finish(MeshBuilder.CreateTube("part", { path: loop, tessellation: 10, radius: 0.042 }, scene), look.togaStripe ?? drape, "spine");
  }

  // ---- Arms: shoulder, upper arm, forearm with cuff, and a hand with a thumb ----
  for (const s of [-1, 1]) {
    const arm = s < 0 ? "armL" : "armR", fore = s < 0 ? "foreL" : "foreR";
    const shoulder = PIVOT[arm], elbow = PIVOT[fore], wrist = new Vector3(s * 0.245, 0.87, 0.0);
    ball(arm, sleeves, s * 0.195, 1.39, 0, 0.13, 1.1, 0.9, 0.95);
    limb(arm, sleeves, shoulder, elbow, 0.12, 0.1);
    ball(fore, sleeves, elbow.x, elbow.y, elbow.z, 0.1, 1, 1, 1, 8);
    limb(fore, sleeves, elbow, wrist, 0.1, 0.085);
    disc(fore, darker(sleeves), wrist.x, wrist.y + 0.02, wrist.z, 0.09, 0.03);
    hand(fore, s, wrist);
  }

  // ---- Neck, collar, and the front of the coat ----
  disc("head", skin, 0, 1.575, 0.0, 0.098, 0.08, 0.09);
  disc("spine", toga ? look.coat : shirt, 0, 1.54, 0.005, 0.125, 0.06, 0.1);
  if (toga) {
    // no lapels, tie, bodice or buttons under a toga
  } else if (look.woman) {
    block("spine", darker(look.coat, 0.85), 0, 1.3, 0.143, 0.16, 0.24, 0.012);
  } else {
    block("spine", shirt, 0, 1.38, 0.142, 0.08, 0.16, 0.01);
    disc("spine", darker(look.coat, 0.5), 0, 1.47, 0.148, 0.03, 0.02); // tie knot
    for (const s of [-1, 1]) block("spine", darker(look.coat), s * 0.06, 1.35, 0.147, 0.045, 0.24, 0.012, 0, 0, -s * 0.3);
  }
  if (!toga) for (let i = 0; i < 3; i++) ball("spine", look.buttons ?? darker(look.coat, 0.4), 0, 1.22 - i * 0.09, 0.128 + i * 0.002, 0.022, 1, 1, 0.6, 6);
  if (look.scarf) {
    disc("spine", look.scarf, 0, 1.5, 0.005, 0.17, 0.07, 0.15);
    block("spine", look.scarf, 0.04, 1.38, 0.15, 0.07, 0.2, 0.02, 0.1, 0, -0.08);
  }
  if (look.shawl) turned("spine", look.shawl, [[0.08, 1.53], [0.2, 1.46], [0.25, 1.36], [0.24, 1.18]], 0.8);
  if (look.apron) block("hips", look.apron, 0, 0.72, 0.17, 0.34, 0.62, 0.012);
  if (look.tray) {
    block("spine", look.tray, 0, 0.88, 0.26, 0.44, 0.04, 0.24);
    for (let i = 0; i < 6; i++) block("spine", OFF_WHITE, -0.15 + i * 0.06, 0.915, 0.26, 0.04, 0.03, 0.14);
  }

  // ---- Head: one smooth sculpted surface (see sculptHead), painted, with real eyes set into the sockets ----
  const woman = !!look.woman;
  const lipColour = woman ? new Color3(0.66, 0.33, 0.31) : skin.multiply(new Color3(0.86, 0.66, 0.62));
  const stubble = !woman && !look.beard ? 0.1 : 0; // a shaved man's jaw is a touch darker
  const paint = (p: Vector3) => {
    const x = p.x, y = p.y - H, z = p.z;
    const front = smooth(0.02, 0.07, z);
    let c = skin.clone();
    // Rosy cheeks, a warmer nose tip and ears.
    const rosy = (woman ? 0.55 : 0.4) * (bump(Math.abs(x) - 0.055, y + 0.028, 0.026, 0.024) + 0.6 * bump(x, y + 0.035, 0.012, 0.012)) * front;
    c = new Color3(c.r * (1 + 0.05 * rosy), c.g * (1 - 0.13 * rosy), c.b * (1 - 0.11 * rosy));
    // Lips: a soft-edged shape (upper lip thinner than the lower one), and the dark line where they meet.
    const lipY = y + 0.071;
    const lipShape = Math.exp(-(((x / (woman ? 0.022 : 0.024)) ** 2 + (lipY / (lipY > 0 ? 0.0075 : 0.0105)) ** 2) ** 2.2)) * front;
    c = Color3.Lerp(c, lipColour, 0.85 * lipShape);
    c = c.scale(1 - 0.45 * bump(x, lipY + 0.0005, 0.02, 0.0018) * front);
    // Shadows: eye sockets and the lid crease, nostrils, under the nose, beside the nose, under the lower lip and jaw.
    let dark = 0;
    dark += 0.12 * bump(Math.abs(x) - EYE_X, y - 0.02, 0.022, 0.016) * front;
    dark += 0.5 * bump(Math.abs(x) - 0.011, y + 0.043, 0.005, 0.0035) * front;
    dark += 0.12 * bump(x, y + 0.05, 0.012, 0.005) * front;
    dark += 0.1 * bump(Math.abs(x) - 0.024, y + 0.052, 0.006, 0.016) * front;
    dark += 0.12 * bump(x, y + 0.087, 0.018, 0.006) * front;
    dark += 0.28 * smooth(-0.095, -0.13, y) * smooth(0.06, -0.02, z + 0.02);
    // Stubble shadow on the jaw, upper lip and chin.
    const beardZone = smooth(-0.04, -0.07, y) * smooth(0.0, 0.04, z) * (1 - lipShape);
    c = Color3.Lerp(c, new Color3(0.32, 0.3, 0.32), stubble * beardZone);
    // Age lines for older people: forehead creases, folds from the nose to the mouth, crow's feet, bags under the eyes.
    if (look.old) {
      const ax = Math.abs(x);
      for (const ly of [0.066, 0.084]) dark += 0.17 * bump(0, y - ly - 0.004 * Math.cos(x * 30), 1, 0.0045) * smooth(0.05, 0.025, ax) * front;
      const foldX = 0.021 + 0.011 * smooth(-0.04, -0.075, y); // the fold runs down and out from the nose
      dark += 0.24 * bump(ax - foldX, 0, 0.0045, 1) * smooth(-0.033, -0.045, y) * smooth(-0.088, -0.076, y) * front;
      dark += 0.08 * bump(ax - 0.066, y - 0.014, 0.006, 0.01) * front;  // crow's feet
      dark += 0.12 * bump(ax - EYE_X, y + 0.004, 0.016, 0.006) * front; // bags under the eyes
    }
    return c.scale(1 - dark);
  };
  // The chin and the skin below the mouth go with the jaw, fading out up to the lips and towards the back,
  // so the skin stretches when the mouth opens.
  const jawShare = (p: Vector3) => smooth(-0.066, -0.08, p.y - H) * smooth(-0.01, 0.045, p.z);
  const head = finish(sculptHead(scene, woman), paint, "head", p => ["jaw", jawShare(p)]);
  // Where the skin is, seen from the front at (x, y): used to set the eyes, brows and moustache onto the face.
  head.refreshBoundingInfo();
  const skinZ = (x: number, y: number) => {
    const hit = new Ray(new Vector3(x, y, 0.5), new Vector3(0, 0, -1), 1).intersectsMesh(head, false);
    return hit.hit && hit.pickedPoint ? hit.pickedPoint.z : 0.1;
  };
  const eyeCentres: Vector3[] = [];
  for (const s of [-1, 1]) {
    ball("head", darker(skin, 0.9), s * 0.097, H - 0.004, -0.008, 0.06, 0.38, 1, 0.68, 10); // ears
    ball("head", darker(skin, 0.8), s * 0.1, H - 0.006, -0.002, 0.026, 0.3, 1, 0.5, 6);     // inside of the ear
    // Eye: a round eyeball sunk in its socket (the skin around it shapes the opening), iris, pupil, a glint,
    // an upper lid that blinks, and a thin lower lid.
    const ex = s * EYE_X, ey = EYE_Y, ez = skinZ(ex, ey) - 0.0095;
    eyeCentres.push(new Vector3(ex, ey, ez));
    // The eyeball is painted: the iris and pupil curve with the eye (no flat sticker). The iris has a darker
    // rim and fine rays, the white is soft and warm, greyer and a little pink towards the corners.
    const irisColour = look.eyes ?? DEFAULT_EYES;
    const eyeball = (p: Vector3) => {
      const d = p.subtract(new Vector3(ex, ey - 0.0008, ez)).normalize();
      const a = Math.acos(Math.max(-1, Math.min(1, d.z))); // angle from straight ahead
      const white = Color3.Lerp(new Color3(0.6, 0.48, 0.45), EYE_WHITE, smooth(1.5, 0.6, a));
      const rays = 0.85 + 0.15 * Math.sin(Math.atan2(d.y, d.x) * 14);
      let iris = irisColour.scale(rays * (1.15 - 0.55 * smooth(0.48, 0.66, a))); // lighter inside, dark rim
      iris = Color3.Lerp(PUPIL, iris, smooth(0.2, 0.27, a));                    // the pupil
      return Color3.Lerp(iris, white, smooth(0.66, 0.73, a));
    };
    ball(s < 0 ? "eyeL" : "eyeR", eyeball, ex, ey, ez, 0.03, 1, 1, 1, 24); // turns on its own bone
    ball("head", new Color3(0.95, 0.95, 0.92), ex + 0.0028, ey + 0.0028, ez + 0.0146, 0.0022, 1, 1, 0.4, 4); // glint
    // Lids, with a dark lash line along the edge of the upper lid (and a softer one below).
    const lid = (rx: number, lash: number) => (p: Vector3) => {
      const along = (p.y - ey) * Math.cos(rx) + (p.z - ez) * Math.sin(rx); // distance from the lid's edge
      return Color3.Lerp(new Color3(0.09, 0.07, 0.06), darker(skin, 0.93), 1 - lash * (1 - smooth(0.0006, 0.0035, Math.abs(along))));
    };
    cap(s < 0 ? "lidL" : "lidR", lid(-0.3, 0.92), ex, ey, ez, 0.0335, 0.5, 1, 1, 1, -0.3, 16); // upper lid
    cap("head", lid(Math.PI + 0.62, 0.45), ex, ey, ez, 0.0325, 0.5, 1, 1, 1, Math.PI + 0.62, 14); // lower lid
    // Brow: one tapered stroke lying on the brow ridge, arched, thinning towards the outer end.
    const thick = woman ? 0.0022 : 0.0034;
    const path: Vector3[] = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8, bx = 0.017 + 0.044 * t, by = 0.032 + 0.007 * Math.sin(Math.PI * t * 0.85) - 0.004 * t;
      path.push(new Vector3(s * bx, H + by, skinZ(s * bx, H + by) - 0.0012));
    }
    const brow = MeshBuilder.CreateTube("part", {
      path, tessellation: 6, cap: Mesh.CAP_ALL, radiusFunction: (i: number) => thick * (1.1 - 0.6 * (i / 8)) * (i === 0 ? 0.7 : 1)
    }, scene);
    finish(brow, hair, "head");
  }
  // Lips: two soft rolls lying on the mouth, fuller in the middle and thin at the corners.
  // The inside of the mouth: a thin dark shape just behind the lips (hidden when the mouth is shut), with a hint of
  // teeth along the top. It follows the curve of the face and stretches downwards as the jaw opens.
  {
    const m = MeshBuilder.CreateSphere("part", { diameter: 1, segments: 12 }, scene);
    const pos = m.getVerticesData(VertexBuffer.PositionKind)!;
    const cy = MOUTH_TOP - 0.002, front = skinZ(0, cy);
    for (let i = 0; i < pos.length; i += 3) {
      const x = pos[i] * 0.036;
      pos[i] = x; pos[i + 1] = cy + pos[i + 1] * 0.004;
      pos[i + 2] = Math.min(front, skinZ(x, cy)) - 0.0008 + pos[i + 2] * 0.0035;
    }
    const nrm = new Float32Array(pos.length);
    VertexData.ComputeNormals(pos, m.getIndices()!, nrm);
    m.setVerticesData(VertexBuffer.PositionKind, pos);
    m.setVerticesData(VertexBuffer.NormalKind, nrm);
    finish(m, (p: Vector3) => p.y > MOUTH_TOP - 0.0006 ? new Color3(0.6, 0.55, 0.48) : new Color3(0.13, 0.05, 0.05), "mouth");
  }
  const lip = (y: number, half: number, r: number, colour: Color3, bone: BoneName = "head") => {
    const path: Vector3[] = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10 * 2 - 1, x = t * half, yy = H + y + (y > -0.071 ? 0.0012 : -0.0008) * (1 - t * t) - 0.0015 * t * t;
      path.push(new Vector3(x, yy, skinZ(x, yy) - r * 0.55));
    }
    finish(MeshBuilder.CreateTube("part", {
      path, tessellation: 8, cap: Mesh.CAP_ALL, radiusFunction: (i: number) => r * (0.35 + 0.65 * Math.sin((i / 10) * Math.PI))
    }, scene), colour, bone);
  };
  lip(-0.0675, woman ? 0.021 : 0.022, woman ? 0.0034 : 0.0028, lipColour);
  lip(-0.0752, woman ? 0.019 : 0.02, woman ? 0.0042 : 0.0036, lipColour.scale(1.06), "jaw"); // the lower lip goes with the jaw
  // Moustache: two tapered sweeps from under the nose, thick in the middle, turning down at the ends.
  if (look.moustache) for (const s of [-1, 1]) {
    const path: Vector3[] = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8, x = s * (0.002 + 0.027 * t), y = H - 0.056 - 0.002 * t - 0.009 * t * t * t;
      path.push(new Vector3(x, y, skinZ(x, y) - 0.0015));
    }
    finish(MeshBuilder.CreateTube("part", {
      path, tessellation: 8, cap: Mesh.CAP_ALL, radiusFunction: (i: number) => 0.0012 + 0.0042 * Math.sin(Math.PI * (0.25 + 0.75 * (1 - i / 8)) * 0.85)
    }, scene), (p: Vector3) => hair.scale(0.85 + 0.15 * Math.sin(p.x * 900)), "head");
  }
  if (look.beard) ball("jaw", hair, 0, H - 0.088, skinZ(0, H - 0.088) - 0.05, 0.16, 0.85, 0.7, 0.75, 14);

  // Hair: a layer lying over the skull with a real hairline (sideburns for men, swept over the ears for women),
  // combed back in fine streaks; women have a middle parting.
  if (look.hairStyle !== "bald") {
    const hairPaint = (p: Vector3) => {
      const x = p.x, y = p.y - H, z = p.z;
      const lon = Math.atan2(x, z);
      const streak = 0.86 + 0.14 * Math.sin(lon * 52 + Math.sin(y * 60) * 1.5) * Math.sin(lon * 17 + 1);
      const parting = woman ? 1 - 0.5 * bump(x, 0, 0.0035, 1) * smooth(0.06, 0.09, y) * smooth(-0.02, 0.02, z) : 1;
      const shine = 1 + 0.15 * bump(y - 0.1, z - 0.02, 0.03, 0.05); // a soft sheen on top
      // Thin hair at the hairline lets the skin show through, so the edge is soft.
      const d = new Vector3(x / 0.098, y / 0.128, z / 0.112).normalize();
      const edge = smooth(-0.03, 0.09, d.y - hairlineAt(Math.atan2(d.x, d.z), woman));
      return Color3.Lerp(skin.scale(0.85), hair.scale(streak * parting * shine), 0.3 + 0.7 * edge);
    };
    finish(sculptHair(scene, woman), hairPaint, "head");
    if (look.hairStyle === "bun") {
      ball("head", hair, 0, H + 0.05, -0.115, 0.085, 1, 0.9, 0.85, 12);
      ball("head", hair.scale(0.8), 0, H + 0.05, -0.098, 0.07, 1.25, 0.25, 0.6, 8); // where the bun is pinned
    }
  }
  // ---- Hat: turned profiles that fit the head (oval, a little longer front to back), with brims that roll up
  // at the sides, a band, and the right finish (silk sheen, felt, tweed, helmet). Heights are above the head centre.
  const hc = look.hatColour ?? new Color3(0.1, 0.1, 0.11);
  const FIT = 1.14; // the hat is this much longer front to back than across
  const hatShape = (colour: Color3 | ((p: Vector3) => Color3), outline: [number, number][], curl = 0, droop = 0, from = 0.1) => {
    const m = MeshBuilder.CreateLathe("part", { shape: outline.map(([r, y]) => new Vector3(r, H + y, 0)), tessellation: 36, sideOrientation: Mesh.DOUBLESIDE }, scene);
    if (curl || droop) {
      const pos = m.getVerticesData(VertexBuffer.PositionKind)!;
      for (let i = 0; i < pos.length; i += 3) {
        const x = pos[i], z = pos[i + 2], r = Math.hypot(x, z);
        if (r <= from) continue;
        const t = Math.min(1, (r - from) / 0.05);
        pos[i + 1] += curl * t * t * (x / r) ** 2 - droop * t * (z / r) ** 2; // sides roll up, front and back dip
      }
      const nrm = new Float32Array(pos.length);
      VertexData.ComputeNormals(pos, m.getIndices()!, nrm);
      m.setVerticesData(VertexBuffer.PositionKind, pos);
      m.setVerticesData(VertexBuffer.NormalKind, nrm);
    }
    m.scaling.z = FIT;
    return finish(m, colour, "head");
  };
  const angle = (p: Vector3) => Math.atan2(p.x, p.z / FIT);
  if (look.hat === "top") {
    // Silk top hat: a slightly waisted crown that flares at the top, with two soft vertical sheens.
    const silk = (p: Vector3) => {
      const a = angle(p), sheen = Math.exp(-((Math.abs(a) - 0.95) ** 2) / 0.04) * smooth(H + 0.09, H + 0.12, p.y);
      return Color3.Lerp(hc, new Color3(0.42, 0.42, 0.46), 0.3 * sheen);
    };
    hatShape(silk, [[0.094, 0.07], [0.148, 0.071], [0.16, 0.076], [0.157, 0.082], [0.146, 0.083], [0.1, 0.08],
      [0.096, 0.083], [0.093, 0.12], [0.092, 0.17], [0.095, 0.222], [0.1, 0.252], [0.099, 0.26], [0.085, 0.263], [0, 0.264]], 0.02);
    hatShape(darker(hc, 0.55), [[0.0968, 0.083], [0.0955, 0.117], [0.094, 0.118]]); // band
    ball("head", darker(hc, 0.55), -0.096, H + 0.098, 0.0, 0.03, 0.35, 0.9, 1, 8);     // band bow
  } else if (look.hat === "bowler") {
    // Felt bowler: a round dome, a narrow rolled brim, a band, and a soft sheen on the crown.
    const felt = (p: Vector3) => Color3.Lerp(hc, new Color3(0.4, 0.38, 0.36), 0.18 * bump(p.y - (H + 0.2), angle(p) + 0.5, 0.04, 0.9));
    hatShape(felt, [[0.094, 0.068], [0.13, 0.069], [0.142, 0.074], [0.14, 0.08], [0.128, 0.081], [0.1, 0.078],
      [0.098, 0.082], [0.1, 0.11], [0.098, 0.145], [0.089, 0.175], [0.071, 0.197], [0.04, 0.21], [0, 0.213]], 0.024);
    hatShape(darker(hc, 0.6), [[0.1015, 0.081], [0.1015, 0.098], [0.1, 0.099]]); // band
  } else if (look.hat === "cap") {
    // Flat cloth cap in tweed: a soft crown pulled forward over a short stiff peak, with a button on top.
    const tweed = (p: Vector3) => hc.scale(0.86 + 0.07 * Math.sin(p.x * 520 + p.z * 90) + 0.07 * Math.sin(p.z * 470 - p.y * 300));
    hatShape(tweed, [[0.095, 0.066], [0.098, 0.084], [0.097, 0.09]]);                       // headband
    ball("head", tweed, 0, H + 0.098, 0.018, 0.25, 0.83, 0.34, 0.98, 18, 0.13);             // crown
    ball("head", darker(hc, 0.85), 0, H + 0.067, 0.09, 0.19, 1, 0.07, 0.55, 14, 0.2);      // peak
    ball("head", darker(hc, 0.8), 0, H + 0.142, 0.01, 0.018, 1, 0.5, 1, 6);                 // button
  } else if (look.hat === "helmet") {
    // Constable's helmet: a tall dome with a small rim (dipping at front and back), a top knob and the star badge.
    hatShape(hc, [[0.096, 0.07], [0.128, 0.064], [0.134, 0.069], [0.102, 0.077],
      [0.1, 0.085], [0.104, 0.14], [0.1, 0.2], [0.087, 0.25], [0.062, 0.29], [0.036, 0.31], [0.02, 0.316], [0, 0.318]], 0, 0.014, 0.098);
    hatShape(darker(hc, 0.7), [[0.1045, 0.12], [0.1045, 0.14], [0.103, 0.141]]); // band
    const metal = new Color3(0.72, 0.72, 0.76);
    disc("head", hc, 0, H + 0.322, 0, 0.034, 0.012, 0.03);
    ball("head", metal, 0, H + 0.333, 0, 0.022, 1, 0.8, 1, 8);                       // top knob
    // Star badge: eight points made of four crossed bars, a small boss in the middle, and a crown above.
    const bz = 0.103 * FIT - 0.001;
    for (let k = 0; k < 4; k++) block("head", metal, 0, H + 0.185, bz, 0.007, 0.042, 0.004, 0, 0, (k * Math.PI) / 4);
    ball("head", darker(metal, 0.8), 0, H + 0.185, bz + 0.002, 0.016, 1, 1, 0.3, 8);
    ball("head", metal, 0, H + 0.214, bz - 0.003, 0.016, 1, 0.6, 0.35, 6);
  } else if (look.hat === "boater") {
    // Straw boater (Paris, 1889): a flat crown and a wide flat brim, with a dark ribbon band. The straw has a fine weave.
    const straw = (p: Vector3) => hc.scale(0.9 + 0.08 * Math.sin(angle(p) * 90) + 0.05 * Math.sin(p.y * 900));
    hatShape(straw, [[0.094, 0.072], [0.165, 0.073], [0.167, 0.079], [0.102, 0.08], [0.101, 0.145], [0.097, 0.152], [0, 0.153]]);
    hatShape(new Color3(0.08, 0.08, 0.12), [[0.1035, 0.082], [0.1035, 0.112], [0.102, 0.113]]); // ribbon
  } else if (look.hat === "fedora") {
    // (1.11) A fedora (New York, 1925): a soft brim turned up a little at the sides, a pinched crown, a dark band.
    hatShape(hc, [[0.094, 0.07], [0.168, 0.071], [0.17, 0.078], [0.104, 0.08], [0.104, 0.135], [0.09, 0.155], [0.045, 0.146], [0, 0.15]], 0.014);
    hatShape(darker(hc, 0.45), [[0.1055, 0.082], [0.1055, 0.104], [0.104, 0.105]]); // band
  } else if (look.hat === "kepi") {
    // A French guard's kepi: a stiff round cap, a little narrower at the top, a flat top, a band and a black peak.
    hatShape(hc, [[0.096, 0.068], [0.1, 0.07], [0.098, 0.12], [0.091, 0.185], [0.087, 0.19], [0, 0.191]]);
    hatShape(darker(hc, 0.5), [[0.1005, 0.07], [0.1, 0.098], [0.0985, 0.099]]); // band
    ball("head", new Color3(0.05, 0.05, 0.05), 0, H + 0.068, 0.092, 0.17, 1, 0.07, 0.5, 14, 0.25); // peak
    ball("head", new Color3(0.7, 0.55, 0.25), 0, H + 0.115, 0.1 * FIT, 0.022, 1, 1, 0.3, 8); // badge
  }
  // (1.8) Carnival masks: a half-mask across the eyes, with dark eye holes and a thin gold edge; or a full face mask
  // (the bauta: white, with a jutting chin), which hides the face completely.
  if (look.mask) {
    if (look.maskFull) {
      ball("head", look.mask, 0, H - 0.005, 0.045, 0.21, 0.92, 1.12, 0.72, 14);
      ball("head", look.mask, 0, H - 0.075, 0.1, 0.07, 1.3, 0.7, 0.9, 10); // the chin, jutting out
    } else {
      ball("head", look.mask, 0, EYE_Y + 0.004, 0.058, 0.205, 1.06, 0.36, 0.56, 14);
      ball("head", new Color3(0.78, 0.6, 0.24), 0, EYE_Y + 0.036, 0.064, 0.2, 1.04, 0.05, 0.54, 12); // gold edge
    }
    for (const sx of [-1, 1]) ball("head", new Color3(0.02, 0.02, 0.02), sx * EYE_X, EYE_Y, 0.112, 0.034, 1.3, 0.75, 0.3, 8);
  }

  // ---- Join everything into one mesh, and build the skeleton ----
  const mesh = Mesh.MergeMeshes(parts, true, true)!;
  mesh.name = `${look.name}`;
  mesh.material = peopleMaterial(scene);
  const skeleton = new Skeleton(`${look.name} skeleton`, `${look.name} skeleton`, scene);
  const bones = {} as Record<BoneName, Bone>;
  // The lids and eyeballs turn on this face's own eye centres.
  const pivot = { ...PIVOT, lidL: eyeCentres[0], lidR: eyeCentres[1], eyeL: eyeCentres[0], eyeR: eyeCentres[1] };
  for (const name of Object.keys(B) as BoneName[]) { // in order: parents come before their children
    const parent = PARENT[name];
    const local = pivot[name].subtract(parent ? pivot[parent] : Vector3.Zero());
    bones[name] = new Bone(name, skeleton, parent ? bones[parent] : null, Matrix.Translation(local.x, local.y, local.z));
  }
  mesh.skeleton = skeleton;
  mesh.numBoneInfluencers = 2; // the skin round the mouth is shared between the head and the jaw

  const rot = (bone: BoneName, x: number, y = 0, z = 0) => bones[bone].setRotation(new Vector3(x, y, z));
  const rig: Rig = {
    pose(p) {
      const s = Math.sin(p.walk), c = Math.cos(p.walk), a = p.walkAmount;
      const stride = 0.42 * a;
      // Legs swing opposite each other; each knee bends while that leg swings forward.
      rot("legL", -s * stride); rot("shinL", (0.05 + 0.75 * Math.max(0, c)) * a);
      rot("legR", s * stride);  rot("shinR", (0.05 + 0.75 * Math.max(0, -c)) * a);
      // Arms swing against the legs, elbows a little bent (more when walking).
      rot("armL", s * 0.32 * a, 0, -0.04); rot("foreL", -(0.12 + 0.25 * a));
      rot("armR", -s * 0.32 * a, 0, 0.04); rot("foreR", -(0.12 + 0.25 * a));
      // Hips: up and down with each step, a small twist, and the side-to-side sway.
      bones.hips.setPosition(new Vector3(PIVOT.hips.x, PIVOT.hips.y + p.bob, PIVOT.hips.z));
      rot("hips", 0, s * 0.07 * a, p.sway);
      // Spine: forward lean, and breathing.
      rot("spine", p.lean + Math.sin(p.breathe * 1.9) * 0.012 * Math.max(0, 1 - a), -s * 0.05 * a, -p.sway * 0.6);
      rot("head", -p.lean * 0.6, p.headYaw, 0);
      // Eyelids: 0 = open, 1 = shut.
      const b = (p.blink ?? 0) * 2.4;
      rot("lidL", b); rot("lidR", b);
      const ey = p.eyeYaw ?? 0, ep = p.eyePitch ?? 0;
      rot("eyeL", ep, ey); rot("eyeR", ep, ey);
      // Mouth: the jaw drops (just over a centimetre at the lips when wide) and the dark inside stretches to match.
      const jaw = Math.max(0, Math.min(1, p.talk ?? 0)) * 0.11;
      rot("jaw", jaw);
      bones.mouth.setScale(new Vector3(1, 1 + 26 * jaw, 1));
    }
  };
  rig.pose({ walk: 0, walkAmount: 0, bob: 0, sway: 0, lean: 0, breathe: 0, headYaw: 0 });
  return { mesh, rig };
}
