// Simple surface patterns (brick, cobbles, flagstones, slate, wood, plaster, wallpaper), drawn in code once
// when the game starts. Nothing to download or license.
// Each pattern is drawn in light greys and multiplied by the material's own colour, so a "warm brick" and a
// "muted brick" wall share one picture but keep their colours.
// The patterns are laid out by real size in metres (see worldUVs), so a brick is the same size on every wall.
import { Scene, DynamicTexture, Texture, Mesh, VertexBuffer, StandardMaterial } from "@babylonjs/core";

type Ctx = CanvasRenderingContext2D;

// Repeatable "random" numbers, so the patterns look the same every time the game loads.
function seeded(seed: number) {
  return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
}
const grey = (v: number) => { const c = Math.round(Math.max(0, Math.min(1, v)) * 255); return `rgb(${c},${c},${c})`; };

// Fine speckle over everything, so flat areas don't look plastic.
function speckle(ctx: Ctx, size: number, rnd: () => number, amount: number, count = size * 6) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = `rgba(0,0,0,${rnd() * amount})`;
    ctx.fillRect(rnd() * size, rnd() * size, 1 + rnd() * 2, 1 + rnd() * 2);
  }
}

// Rows of blocks with gaps between them: bricks, slates, cobbles, flagstones and floorboards are all this,
// with different sizes. Every other row is shifted by half a block (like real bricks).
function blocks(ctx: Ctx, size: number, rnd: () => number, o: {
  rows: number; perRow: number; gap: number; gapShade: number; shade: [number, number]; offset?: number; round?: number;
}) {
  ctx.fillStyle = grey(o.gapShade); ctx.fillRect(0, 0, size, size);
  const h = size / o.rows, w = size / o.perRow;
  for (let r = 0; r < o.rows; r++) {
    const shift = (r % 2) * (o.offset ?? 0.5) * w;
    for (let c = -1; c < o.perRow + 1; c++) {
      ctx.fillStyle = grey(o.shade[0] + rnd() * (o.shade[1] - o.shade[0]));
      const x = c * w + shift + o.gap / 2, y = r * h + o.gap / 2, bw = w - o.gap, bh = h - o.gap;
      if (o.round && ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, bw, bh, o.round); ctx.fill(); } // older phones: square corners
      else ctx.fillRect(x, y, bw, bh);
    }
  }
}

function makeTexture(scene: Scene, name: string, size: number, draw: (ctx: Ctx, size: number, rnd: () => number) => void) {
  const texture = new DynamicTexture(name, size, scene, true);
  const ctx = texture.getContext() as unknown as Ctx;
  draw(ctx, size, seeded(name.length * 7919 + size));
  texture.update();
  texture.wrapU = Texture.WRAP_ADDRESSMODE;
  texture.wrapV = Texture.WRAP_ADDRESSMODE;
  texture.anisotropicFilteringLevel = 4; // keeps the road sharp when seen at a low angle
  return texture;
}

// Puts a pattern on a material. tile = how many metres one copy of the picture covers.
function use(material: StandardMaterial, texture: Texture, tile: number) {
  material.diffuseTexture = texture;
  material.metadata = { ...(material.metadata ?? {}), tile };
}

// The materials that get a pattern (the rest stay plain colour).
type Textured = Record<"road" | "pavement" | "brick" | "brick2" | "plaster" | "dark" | "door" | "roof" | "floorboards" |
  "wallpaper" | "rosePaper" | "ceiling" | "wood" | "pubWalls", StandardMaterial>;

export function applyTextures(scene: Scene, m: Textured) {
  // Brick: 4 bricks across and 12 courses per metre, with light mortar.
  const brick = makeTexture(scene, "brick", 512, (ctx, s, rnd) => {
    blocks(ctx, s, rnd, { rows: 12, perRow: 4, gap: 5, gapShade: 0.95, shade: [0.66, 0.86] });
    speckle(ctx, s, rnd, 0.18);
  });
  // Cobbles (setts): small rounded stones with dark gaps.
  const cobbles = makeTexture(scene, "cobbles", 512, (ctx, s, rnd) => {
    blocks(ctx, s, rnd, { rows: 8, perRow: 5, gap: 8, gapShade: 0.42, shade: [0.78, 1], round: 10 });
    speckle(ctx, s, rnd, 0.2);
  });
  // Flagstones on the pavement: big slabs with thin joints.
  const flags = makeTexture(scene, "flagstones", 256, (ctx, s, rnd) => {
    blocks(ctx, s, rnd, { rows: 2, perRow: 2, gap: 3, gapShade: 0.55, shade: [0.84, 1], offset: 0.3 });
    speckle(ctx, s, rnd, 0.22);
  });
  // Slate roof: overlapping rows.
  const slate = makeTexture(scene, "slate", 256, (ctx, s, rnd) => {
    blocks(ctx, s, rnd, { rows: 5, perRow: 4, gap: 3, gapShade: 0.55, shade: [0.8, 1] });
    speckle(ctx, s, rnd, 0.15);
  });
  // Plaster: a soft blotchy wash with damp stains.
  const plaster = makeTexture(scene, "plaster", 256, (ctx, s, rnd) => {
    ctx.fillStyle = grey(0.95); ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 40; i++) {
      const x = rnd() * s, y = rnd() * s, r = 10 + rnd() * 40;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(60,50,40,${0.04 + rnd() * 0.08})`); g.addColorStop(1, "rgba(60,50,40,0)");
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    speckle(ctx, s, rnd, 0.1);
  });
  // Floorboards: long boards with grain and staggered ends.
  const boards = makeTexture(scene, "floorboards", 512, (ctx, s, rnd) => {
    blocks(ctx, s, rnd, { rows: 6, perRow: 1, gap: 4, gapShade: 0.35, shade: [0.72, 0.95], offset: 0.37 });
    grain(ctx, s, rnd, 0.1);
  });
  // Wood grain for furniture, doors, timber and the pub's panelling.
  const wood = makeTexture(scene, "wood", 256, (ctx, s, rnd) => {
    ctx.fillStyle = grey(0.92); ctx.fillRect(0, 0, s, s);
    grain(ctx, s, rnd, 0.14);
  });
  // Pub panelling: vertical boards.
  const panelling = makeTexture(scene, "panelling", 256, (ctx, s, rnd) => {
    ctx.save(); ctx.translate(s, 0); ctx.rotate(Math.PI / 2);
    blocks(ctx, s, rnd, { rows: 4, perRow: 1, gap: 4, gapShade: 0.5, shade: [0.8, 0.95] });
    grain(ctx, s, rnd, 0.12);
    ctx.restore();
  });
  // Wallpaper: faint stripes with a small repeating motif.
  const paper = makeTexture(scene, "wallpaper", 256, (ctx, s, rnd) => {
    ctx.fillStyle = grey(0.92); ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += s / 4) { ctx.fillStyle = grey(0.82); ctx.fillRect(x, 0, s / 32, s); }
    ctx.fillStyle = grey(0.78);
    for (let x = s / 8; x < s; x += s / 4) for (let y = s / 8; y < s; y += s / 4) {
      ctx.beginPath(); ctx.ellipse(x, y, 6, 10, 0, 0, Math.PI * 2); ctx.fill();
    }
    speckle(ctx, s, rnd, 0.08);
  });

  use(m.brick, brick, 1); use(m.brick2, brick, 1);
  use(m.road, cobbles, 1.2);
  use(m.pavement, flags, 1.8);
  use(m.roof, slate, 1.2);
  use(m.plaster, plaster, 2); use(m.ceiling, plaster, 2);
  use(m.floorboards, boards, 1.2);
  use(m.wood, wood, 0.8); use(m.dark, wood, 0.8);
  use(m.door, panelling, 0.9); // vertical boards
  use(m.pubWalls, panelling, 1);
  use(m.wallpaper, paper, 0.6); use(m.rosePaper, paper, 0.6);
}

// Thin wavy lines along the wood.
function grain(ctx: Ctx, size: number, rnd: () => number, amount: number) {
  for (let i = 0; i < size / 3; i++) {
    const y = rnd() * size, wave = rnd() * 3;
    ctx.strokeStyle = `rgba(40,25,10,${rnd() * amount})`;
    ctx.lineWidth = 0.6 + rnd() * 1.2;
    ctx.beginPath(); ctx.moveTo(0, y);
    for (let x = 0; x <= size; x += size / 8) ctx.lineTo(x, y + Math.sin(x / size * Math.PI * 2 + i) * wave);
    ctx.stroke();
  }
}

// Lays a pattern out by real size. Each face uses the two directions it runs along:
// floors and tops use x and z, walls facing along x use z and height, walls facing along z use x and height.
// Only for meshes that never move (the merged street and rooms), whose points are already in world positions.
export function worldUVs(mesh: Mesh, tile: number) {
  const p = mesh.getVerticesData(VertexBuffer.PositionKind);
  const n = mesh.getVerticesData(VertexBuffer.NormalKind);
  if (!p || !n) return;
  const uvs = new Float32Array((p.length / 3) * 2);
  for (let i = 0, j = 0; i < p.length; i += 3, j += 2) {
    const ax = Math.abs(n[i]), ay = Math.abs(n[i + 1]), az = Math.abs(n[i + 2]);
    if (ay >= ax && ay >= az) { uvs[j] = p[i] / tile; uvs[j + 1] = p[i + 2] / tile; }
    else if (ax >= az) { uvs[j] = p[i + 2] / tile; uvs[j + 1] = p[i + 1] / tile; }
    else { uvs[j] = p[i] / tile; uvs[j + 1] = p[i + 1] / tile; }
  }
  mesh.setVerticesData(VertexBuffer.UVKind, uvs);
}
