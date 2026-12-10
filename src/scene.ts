// The 3D engine, the scene, its materials (colours), lights and fog.
import { Engine, Scene, Vector3, Color3, Color4, HemisphericLight, DirectionalLight, StandardMaterial } from "@babylonjs/core";
import { MAX_PIXEL_RATIO } from "./config";
import { applyTextures } from "./textures";

function createMaterials(scene: Scene) {
  const mat = (name: string, color: Color3, roughness = 1) => {
    const m = new StandardMaterial(name, scene);
    m.diffuseColor = color;
    m.specularColor = new Color3(0.08, 0.08, 0.08);
    m.roughness = roughness;
    m.maxSimultaneousLights = 6; // sky + daylight + the street's 3 gas lamps
    return m;
  };
  const materials = createPlainMaterials(mat);
  applyTextures(scene, materials); // brick, cobbles, wood… (textures.ts)
  return materials;
}

function createPlainMaterials(mat: (name: string, color: Color3, roughness?: number) => StandardMaterial) {
  const lamp = mat("lamp glass", new Color3(0.95, 0.68, 0.31));
  lamp.emissiveColor = new Color3(0.95, 0.66, 0.3); // gas lamps and candles glow by themselves
  // Chronos HQ, 2048: cold light panels and screens that glow by themselves too.
  const glow = mat("chronos glow", new Color3(0.55, 0.8, 1));
  glow.emissiveColor = new Color3(0.5, 0.78, 1);
  const nightGlass = mat("night glass", new Color3(0.03, 0.05, 0.09));
  nightGlass.emissiveColor = new Color3(0.03, 0.06, 0.12); // the night sky over 2048 London, through the window
  const screen = mat("screen", new Color3(0.04, 0.06, 0.08));
  screen.emissiveColor = new Color3(0.03, 0.07, 0.1);
  const hqFloor = mat("chronos floor", new Color3(0.15, 0.17, 0.2), 0.5);
  hqFloor.specularColor = new Color3(0.25, 0.27, 0.3); // polished: catches the light panels
  return {
    road: mat("wet cobblestone", new Color3(0.22, 0.25, 0.29)),
    pavement: mat("pavement", new Color3(0.38, 0.37, 0.34)),
    brick: mat("warm brick", new Color3(0.43, 0.24, 0.19)),
    brick2: mat("muted brick", new Color3(0.34, 0.25, 0.23)),
    plaster: mat("aged plaster", new Color3(0.63, 0.55, 0.43)),
    dark: mat("dark timber", new Color3(0.16, 0.13, 0.12)),
    door: mat("painted door", new Color3(0.2, 0.26, 0.2)), // dark green paint over wood grain
    roof: mat("slate roof", new Color3(0.19, 0.23, 0.27)),
    window: mat("window glass", new Color3(0.12, 0.19, 0.22)),
    gold: mat("brass", new Color3(0.62, 0.43, 0.18), 0.65),
    coat: mat("traveller coat", new Color3(0.16, 0.22, 0.28)),
    skin: mat("skin", new Color3(0.72, 0.51, 0.39)),
    hat: mat("dark hat", new Color3(0.11, 0.12, 0.14)),
    npc: mat("resident coat", new Color3(0.35, 0.19, 0.17)),
    waistcoat: mat("clerk waistcoat", new Color3(0.36, 0.33, 0.24)),
    shirt: mat("white shirt", new Color3(0.8, 0.78, 0.72)),
    dress: mat("landlady dress", new Color3(0.3, 0.2, 0.28)),
    overcoat: mat("worn overcoat", new Color3(0.24, 0.23, 0.17)),
    lamp,
    // Interiors
    floorboards: mat("floorboards", new Color3(0.33, 0.22, 0.14)),
    wallpaper: mat("green wallpaper", new Color3(0.27, 0.32, 0.27)),
    ceiling: mat("smoky ceiling", new Color3(0.42, 0.39, 0.33)),
    wood: mat("polished wood", new Color3(0.4, 0.25, 0.14), 0.7),
    paper: mat("paper", new Color3(0.86, 0.82, 0.7)),
    rosePaper: mat("faded rose wallpaper", new Color3(0.42, 0.3, 0.29)),
    quilt: mat("patchwork quilt", new Color3(0.38, 0.27, 0.2)),
    soot: mat("sooty hearth", new Color3(0.08, 0.07, 0.07)),
    // The Red Lion
    pubWalls: mat("oxblood panelling", new Color3(0.32, 0.14, 0.12)),
    bottle: mat("bottle glass", new Color3(0.16, 0.3, 0.2), 0.4),
    apron: mat("barman apron", new Color3(0.72, 0.68, 0.58)),
    jacket: mat("docker jacket", new Color3(0.3, 0.27, 0.22)),
    shawl: mat("green shawl", new Color3(0.2, 0.28, 0.24)),
    // Street people
    costerJacket: mat("mustard jacket", new Color3(0.5, 0.4, 0.17)),
    uniform: mat("constable blue", new Color3(0.09, 0.11, 0.19)),
    brownShawl: mat("brown shawl", new Color3(0.36, 0.27, 0.2)),
    peaCoat: mat("navy pea coat", new Color3(0.13, 0.16, 0.24)),
    greyHair: mat("grey hair", new Color3(0.62, 0.6, 0.56)),
    apple: mat("apples", new Color3(0.55, 0.12, 0.08)),
    // Chronos HQ, 2048
    hqPanel: mat("chronos panel", new Color3(0.72, 0.75, 0.79)),
    hqCeiling: mat("chronos ceiling", new Color3(0.5, 0.53, 0.57)),
    steel: mat("brushed steel", new Color3(0.4, 0.43, 0.48), 0.5),
    hqFloor, glow, nightGlass, screen
  };
}
export type Materials = ReturnType<typeof createMaterials>;

export function createScene(canvas: HTMLCanvasElement) {
  const engine = new Engine(canvas, true, { preserveDrawingBuffer: false, stencil: true, antialias: true });
  // Resolution limit for sharp phone screens (see MAX_PIXEL_RATIO in config.ts).
  engine.setHardwareScalingLevel(1 / Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO));
  const scene = new Scene(engine);
  scene.collisionsEnabled = false;

  // Sky light: comes from above, with a darker "ground" colour so corners and the undersides of things fall into shade.
  const ambient = new HemisphericLight("ambient", new Vector3(0, 1, 0), scene);
  // Daylight: a weak, cold dusk light through the clouds (there's no sharp sun in a London fog).
  const sun = new DirectionalLight("dusk light", new Vector3(-0.4, -1, 0.5), scene);
  sun.position = new Vector3(8, 15, -10);
  sun.intensity = 0.32;
  sun.diffuse = new Color3(0.72, 0.76, 0.86);
  sun.specular = new Color3(0.1, 0.1, 0.12);
  scene.fogMode = Scene.FOGMODE_EXP2;

  // Outdoors: an overcast dusk with a grey-brown fog that swallows the far end of the street,
  // and the sky the same colour as the fog so the two blend.
  // Indoors: no fog, and a warm light from above with dark floors and corners (cold = a cool, clean white, for 2048).
  // warm = Paris, a spring evening in 1889: a low pink-gold sun, a light haze instead of London's fog.
  // night = Paris after dark (1.3): moonlight instead of the sun, a thin blue haze. fog = that place's own haze
  // density (the tower's first floor has less, so the lights of Paris show far below).
  function setAtmosphere(outdoors: boolean, cold = false, warm = false, night = false, fog?: number, clear = false) {
    sun.intensity = night ? 0.22 : clear ? 0.9 : warm ? 0.62 : 0.32;
    sun.diffuse = night ? new Color3(0.62, 0.7, 0.95) : clear ? new Color3(1, 0.96, 0.88) : warm ? new Color3(1, 0.8, 0.62) : new Color3(0.72, 0.76, 0.86);
    sun.direction = night ? new Vector3(-0.3, -0.8, 0.5) : clear ? new Vector3(0.4, -0.8, 0.45) : warm ? new Vector3(0.35, -0.55, -0.75) : new Vector3(-0.4, -1, 0.5);
    if (outdoors && night) {
      ambient.diffuse = new Color3(0.55, 0.6, 0.85);
      ambient.groundColor = new Color3(0.12, 0.1, 0.12);
      scene.fogDensity = fog ?? 0.009;
      scene.fogColor = new Color3(0.07, 0.08, 0.15);
    } else if (outdoors && clear) { // (1.14) a clear summer day high in the mountains
      ambient.diffuse = new Color3(0.8, 0.86, 0.95);
      ambient.groundColor = new Color3(0.28, 0.32, 0.22);
      scene.fogDensity = fog ?? 0.004;
      scene.fogColor = new Color3(0.7, 0.8, 0.92);
    } else if (outdoors && warm) {
      ambient.diffuse = new Color3(0.95, 0.8, 0.74);
      ambient.groundColor = new Color3(0.3, 0.24, 0.22);
      scene.fogDensity = fog ?? 0.011; // (1.4) the top of the tower at dawn has a thinner haze
      scene.fogColor = new Color3(0.78, 0.6, 0.55);
    } else if (outdoors) {
      ambient.diffuse = new Color3(0.6, 0.63, 0.7);
      ambient.groundColor = new Color3(0.2, 0.18, 0.17);
      scene.fogDensity = 0.048;
      scene.fogColor = new Color3(0.2, 0.2, 0.21);
    } else if (cold) {
      ambient.diffuse = new Color3(0.78, 0.86, 0.95);
      ambient.groundColor = new Color3(0.1, 0.12, 0.15);
      scene.fogDensity = 0;
    } else {
      ambient.diffuse = new Color3(0.9, 0.76, 0.6);
      ambient.groundColor = new Color3(0.12, 0.1, 0.09);
      scene.fogDensity = 0;
    }
    scene.clearColor = new Color4(scene.fogColor.r, scene.fogColor.g, scene.fogColor.b, 1);
  }
  scene.fogColor = new Color3(0.2, 0.2, 0.21);
  setAtmosphere(true);

  return { engine, scene, materials: createMaterials(scene), lights: { ambient, sun }, setAtmosphere };
}
