// (1.14) Cameos: real people from history, glimpsed in passing, one in each of the old missions. Each asks you one
// small question with two answers, and the answer leaves a small detail somewhere later in the game (at Chronos, or in
// another place and time), for the player to notice and smile at. None of it changes what really happened to them.
//   London 1888:   Dr. Arthur Conan Doyle  → what's on Professor Hayes's globe at Chronos
//   Paris 1889:    Gustave Eiffel          → the little souvenir tower on the bar of the Golden Hour, New York 1925
//   Lisbon 1908:   Fernando Pessoa         → the book on Hayes's reading table at Chronos
//   Venice 1912:   Mariano Fortuny         → the silk lamp on the board table, upstairs at Chronos
//   New York 1925: Harry Houdini           → a playing card tucked into Dr. Brandt's blackboard, the Alps 1905
//   The Alps 1905: Albert Einstein (1.15)  → the poster of him on the wall at Chronos, by the ring
//   Rome 44 BC:    Marcus Tullius Cicero (1.17) → the Latin motto under the Chronos mark, over the staff door
//   Berlin 1933:   Lise Meitner (1.19)     → a framed sketch on a concert ticket at Chronos, by the Einstein poster
import { Scene, Color3, Vector3, Mesh, MeshBuilder, StandardMaterial, TransformNode, DynamicTexture } from "@babylonjs/core";
import { createPerson, type Person } from "./people";
import type { Area } from "./areas";
import type { Interactable, StoryView } from "./interactions";
import { alpsNight } from "./alps-story";

export type CameoSpots = {
  doyle: { x: number; z: number; area: Area };
  eiffel: { x: number; z: number; area: Area };
  pessoa: { x: number; z: number; area: Area };
  fortuny: { x: number; z: number; area: Area };
  houdini: { x: number; z: number; area: Area };
  einstein: { x: number; z: number; area: Area }; // (1.15) only there on the night of the shooting stars
  poster: Vector3;                       // on the south wall at Chronos, by the ring (the poster faces north)
  cicero: { x: number; z: number; area: Area }; // (1.17)
  motto: Vector3;                        // under the Chronos mark on the east wall, over the staff door (faces west)
  meitner: { x: number; z: number; area: Area }; // (1.19)
  sketch: Vector3;                       // on the south wall at Chronos, beside the Einstein poster (faces north)
  globe: Vector3; hq: Area;              // the top of Hayes's globe
  readingTable: Vector3;                 // a spot on Hayes's reading table (east end)
  bar: Vector3; club: Area;              // a spot on the bar top of the Golden Hour
  boardTable: Vector3; upstairs: Area;   // the west end of the board table, upstairs
  blackboard: Vector3; observatory: Area;// the lower corner of Dr. Brandt's blackboard
};

const SKIN = new Color3(0.85, 0.66, 0.55);

export function createCameos(scene: Scene, spots: CameoSpots) {
  const mat = (name: string, colour: Color3, glow?: Color3) => {
    const m = new StandardMaterial(name, scene);
    m.diffuseColor = colour; m.specularColor = new Color3(0.08, 0.08, 0.08);
    if (glow) m.emissiveColor = glow;
    return m;
  };
  const piece = (name: string, mesh: Mesh, m: StandardMaterial, parent: TransformNode, x = 0, y = 0, z = 0) => {
    mesh.name = name; mesh.material = m; mesh.parent = parent; mesh.position.set(x, y, z); mesh.isPickable = false;
    return mesh;
  };
  const group = (name: string, at: Vector3) => { const g = new TransformNode(name, scene); g.position.copyFrom(at); g.setEnabled(false); return g; };

  // ---- The people ----
  const person = (s: { x: number; z: number; area: Area }, look: Parameters<typeof createPerson>[1], facing: number) => {
    const p = createPerson(scene, look, s.x, s.z, facing);
    p.root.position.y = s.area.floorHeight(s.x, s.z);
    s.area.nodes.push(p.root);
    s.area.obstacles.push({ x: s.x, z: s.z, r: 0.4 });
    return p;
  };
  const doyle = person(spots.doyle, { name: "conan doyle", coat: new Color3(0.2, 0.17, 0.14), coatLength: "long", trousers: new Color3(0.24, 0.22, 0.2), hat: "bowler", hatColour: new Color3(0.12, 0.1, 0.08), moustache: true, hair: new Color3(0.32, 0.2, 0.12), skin: SKIN, size: 1.08, build: 1.15 }, -Math.PI / 2 - 0.3);
  const eiffel = person(spots.eiffel, { name: "eiffel", coat: new Color3(0.1, 0.1, 0.12), coatLength: "long", trousers: new Color3(0.16, 0.16, 0.18), hat: "top", moustache: true, beard: true, hair: new Color3(0.72, 0.7, 0.66), old: true, skin: SKIN, size: 0.97 }, Math.PI - 0.4);
  const pessoa = person(spots.pessoa, { name: "pessoa", coat: new Color3(0.14, 0.14, 0.16), coatLength: "short", trousers: new Color3(0.14, 0.14, 0.16), hat: "fedora", hatColour: new Color3(0.12, 0.12, 0.13), moustache: true, hair: new Color3(0.08, 0.07, 0.06), skin: SKIN, size: 1.0, build: 0.85 }, Math.PI / 2);
  const fortuny = person(spots.fortuny, { name: "fortuny", coat: new Color3(0.1, 0.1, 0.1), coatLength: "long", trousers: new Color3(0.1, 0.1, 0.1), scarf: new Color3(0.55, 0.1, 0.12), hat: "bowler", hatColour: new Color3(0.08, 0.08, 0.08), moustache: true, beard: true, hair: new Color3(0.12, 0.09, 0.07), skin: new Color3(0.78, 0.6, 0.47), size: 1.02 }, 2.4);
  // (1.15) Einstein: not in the place's list, because he's only there at night (see refresh).
  const einstein = createPerson(scene, { name: "einstein", coat: new Color3(0.3, 0.26, 0.22), coatLength: "short", trousers: new Color3(0.26, 0.24, 0.22), moustache: true, hairStyle: "short", hair: new Color3(0.14, 0.1, 0.08), eyes: new Color3(0.3, 0.22, 0.14), skin: SKIN, size: 0.98 }, spots.einstein.x, spots.einstein.z, 0.6);
  einstein.root.setEnabled(false);
  const einsteinObstacle = { x: spots.einstein.x, z: spots.einstein.z, r: 0.4 };
  const cicero = person(spots.cicero, { name: "cicero", coat: new Color3(0.93, 0.91, 0.85), coatLength: "dress", shirt: new Color3(0.93, 0.91, 0.85), shawl: new Color3(0.93, 0.91, 0.85), hairStyle: "short", hair: new Color3(0.66, 0.64, 0.6), old: true, skin: new Color3(0.8, 0.62, 0.5), size: 0.98 }, 0.4);
  const meitner = person(spots.meitner, { name: "meitner", coat: new Color3(0.2, 0.2, 0.24), coatLength: "dress", woman: true, shawl: new Color3(0.36, 0.3, 0.3), hairStyle: "bun", hair: new Color3(0.3, 0.24, 0.2), skin: SKIN, size: 0.9 }, -Math.PI / 2 - 0.4);
  const houdini = person(spots.houdini, { name: "houdini", coat: new Color3(0.12, 0.12, 0.14), coatLength: "short", trousers: new Color3(0.12, 0.12, 0.14), hairStyle: "short", hair: new Color3(0.2, 0.18, 0.16), eyes: new Color3(0.3, 0.32, 0.4), skin: SKIN, size: 0.93, build: 1.1 }, Math.PI / 2 + 0.4);

  // ---- The details they leave behind ----
  // On Hayes's globe: a deerstalker, or a top hat.
  const deerstalker = group("deerstalker", spots.globe);
  {
    const tweed = mat("deerstalker tweed", new Color3(0.5, 0.4, 0.27));
    const crown = MeshBuilder.CreateSphere("crown", { diameter: 0.3, slice: 0.5, segments: 10 }, scene);
    piece("crown", crown, tweed, deerstalker, 0, 0, 0).scaling.y = 0.9;
    for (const s of [-1, 1]) piece("peak", MeshBuilder.CreateBox("peak", { width: 0.16, height: 0.015, depth: 0.12 }, scene), tweed, deerstalker, 0, 0.01, s * 0.18).rotation.x = s * 0.25;
    piece("button", MeshBuilder.CreateSphere("button", { diameter: 0.03 }, scene), tweed, deerstalker, 0, 0.14, 0);
    deerstalker.rotation.z = 0.25;
  }
  const topHat = group("top hat", spots.globe);
  {
    const black = mat("top hat silk", new Color3(0.06, 0.06, 0.07));
    piece("brim", MeshBuilder.CreateCylinder("brim", { diameter: 0.36, height: 0.015, tessellation: 20 }, scene), black, topHat, 0, 0.01, 0);
    piece("crown", MeshBuilder.CreateCylinder("crown", { diameterTop: 0.24, diameterBottom: 0.22, height: 0.24, tessellation: 20 }, scene), black, topHat, 0, 0.13, 0);
    piece("band", MeshBuilder.CreateCylinder("band", { diameter: 0.225, height: 0.03, tessellation: 20 }, scene), mat("hat band", new Color3(0.4, 0.08, 0.08)), topHat, 0, 0.04, 0);
    topHat.rotation.z = -0.2;
  }
  // On the bar of the Golden Hour: a little tin Eiffel Tower, red or gold.
  const tinTower = (name: string, colour: Color3) => {
    const g = group(name, spots.bar);
    const m = mat(name, colour, colour.scale(0.15));
    piece("legs", MeshBuilder.CreateCylinder("legs", { diameterTop: 0.05, diameterBottom: 0.13, height: 0.12, tessellation: 4 }, scene), m, g, 0, 0.06, 0);
    piece("middle", MeshBuilder.CreateCylinder("middle", { diameterTop: 0.025, diameterBottom: 0.05, height: 0.13, tessellation: 4 }, scene), m, g, 0, 0.185, 0);
    piece("spire", MeshBuilder.CreateCylinder("spire", { diameterTop: 0, diameterBottom: 0.025, height: 0.1, tessellation: 4 }, scene), m, g, 0, 0.3, 0);
    piece("deck", MeshBuilder.CreateBox("deck", { width: 0.075, height: 0.01, depth: 0.075 }, scene), m, g, 0, 0.12, 0);
    g.rotation.y = Math.PI / 4;
    return g;
  };
  const redTower = tinTower("souvenir tower red", new Color3(0.55, 0.16, 0.1));
  const goldTower = tinTower("souvenir tower gold", new Color3(0.78, 0.6, 0.24));
  // On Hayes's reading table: one slim book, or four of them, stacked.
  const book = (g: TransformNode, colour: Color3, y: number, turn: number) => {
    const b = piece("book", MeshBuilder.CreateBox("book", { width: 0.2, height: 0.035, depth: 0.28 }, scene), mat("poems", colour), g, 0, y, 0);
    b.rotation.y = turn;
  };
  const oneBook = group("mensagem", spots.readingTable);
  book(oneBook, new Color3(0.16, 0.3, 0.2), 0.02, 0.2);
  const fourBooks = group("four poets", spots.readingTable);
  [new Color3(0.16, 0.3, 0.2), new Color3(0.5, 0.14, 0.12), new Color3(0.18, 0.22, 0.42), new Color3(0.7, 0.62, 0.4)].forEach((c, i) => book(fourBooks, c, 0.02 + i * 0.037, 0.2 + (i % 2 ? -0.12 : 0.1)));
  // At the end of the board table: a tall pleated silk lamp, ruby red or sea green.
  const silkLamp = (name: string, colour: Color3) => {
    const g = group(name, spots.boardTable);
    const brass = mat("lamp brass", new Color3(0.7, 0.52, 0.22));
    piece("foot", MeshBuilder.CreateCylinder("foot", { diameter: 0.18, height: 0.03, tessellation: 16 }, scene), brass, g, 0, 0.015, 0);
    piece("stem", MeshBuilder.CreateCylinder("stem", { diameter: 0.025, height: 0.42, tessellation: 8 }, scene), brass, g, 0, 0.22, 0);
    const silk = mat(name, colour, colour.scale(0.85));
    piece("shade", MeshBuilder.CreateCylinder("shade", { diameterTop: 0.2, diameterBottom: 0.34, height: 0.3, tessellation: 18 }, scene), silk, g, 0, 0.5, 0);
    return g;
  };
  const rubyLamp = silkLamp("fortuny lamp ruby", new Color3(0.75, 0.12, 0.16));
  const greenLamp = silkLamp("fortuny lamp green", new Color3(0.12, 0.6, 0.5));
  // In the corner of Dr. Brandt's blackboard: a playing card.
  const card = (name: string, pip: Color3) => {
    const g = group(name, spots.blackboard);
    piece("card", MeshBuilder.CreateBox("card", { width: 0.09, height: 0.13, depth: 0.004 }, scene), mat("card", new Color3(0.95, 0.94, 0.9), new Color3(0.25, 0.25, 0.24)), g);
    piece("pip", MeshBuilder.CreateBox("pip", { width: 0.035, height: 0.035, depth: 0.006 }, scene), mat("pip", pip, pip.scale(0.3)), g).rotation.z = Math.PI / 4;
    g.rotation.z = 0.3;
    return g;
  };
  const aceOfHearts = card("ace of hearts", new Color3(0.75, 0.08, 0.1));
  const queenOfSpades = card("queen of spades", new Color3(0.05, 0.05, 0.06));

  // (1.15) On the wall at Chronos: a poster of Einstein, his hair wild, or neatly combed.
  const poster = (name: string, wild: boolean) => {
    const g = group(name, spots.poster);
    const tex = new DynamicTexture(name, { width: 256, height: 384 }, scene, true);
    const c = tex.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#1d2a3a"; c.fillRect(0, 0, 256, 384);
    c.fillStyle = "#e9e3d2"; c.beginPath(); c.ellipse(128, 170, 62, 78, 0, 0, Math.PI * 2); c.fill(); // the face
    c.strokeStyle = "#f4f2ee"; c.fillStyle = "#f4f2ee"; c.lineWidth = 5;
    if (wild) for (let i = 0; i < 46; i++) { // hair like a dandelion clock
      const a = Math.PI * (1.05 + i / 45 * 0.9) + Math.sin(i * 7) * 0.08, r0 = 60, r1 = 100 + (i * 37 % 40);
      c.beginPath(); c.moveTo(128 + Math.cos(a) * r0, 150 + Math.sin(a) * r0 * 1.1); c.lineTo(128 + Math.cos(a) * r1, 150 + Math.sin(a) * r1 * 1.05); c.stroke();
    } else { c.fillStyle = "#3a3028"; c.beginPath(); c.ellipse(128, 118, 64, 34, 0, Math.PI, 0); c.fill(); c.fillRect(64, 112, 128, 12); } // neatly combed
    c.fillStyle = "#2a2a2a"; for (const x of [104, 152]) { c.beginPath(); c.arc(x, 162, 6, 0, Math.PI * 2); c.fill(); }   // eyes
    c.fillStyle = wild ? "#f4f2ee" : "#3a3028"; c.fillRect(100, 200, 56, 12);                                           // moustache
    c.fillStyle = "#e9e3d2"; c.textAlign = "center"; c.font = "bold 34px Georgia, serif"; c.fillText("EINSTEIN", 128, 300);
    c.font = "20px Georgia, serif"; c.fillText("1879 – 1955", 128, 334);
    tex.update();
    const m = mat(name, new Color3(1, 1, 1), new Color3(0.35, 0.35, 0.35)); m.diffuseTexture = tex;
    const plane = MeshBuilder.CreatePlane(name, { width: 0.8, height: 1.2 }, scene);
    piece(name, plane, m, g).rotation.y = Math.PI; // facing into the room
    return g;
  };
  // (1.17) Under the Chronos mark: the motto Cicero chose, cut into a steel plate.
  const motto = (name: string, words: string) => {
    const g = group(name, spots.motto);
    const tex = new DynamicTexture(name, { width: 1024, height: 128 }, scene, true);
    const c = tex.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#30343a"; c.fillRect(0, 0, 1024, 128);
    c.fillStyle = "#bfe4ff"; c.textAlign = "center"; c.font = "bold 64px Georgia, serif"; c.fillText(words, 512, 86);
    tex.update();
    const m = mat(name, new Color3(1, 1, 1), new Color3(0.5, 0.5, 0.5)); m.diffuseTexture = tex;
    piece(name, MeshBuilder.CreatePlane(name, { width: 1.9, height: 0.24 }, scene), m, g).rotation.y = Math.PI / 2; // facing into the room
    return g;
  };
  const mottoTeacher = motto("motto magistra", "HISTORIA MAGISTRA VITAE");
  const mottoWitness = motto("motto testis", "HISTORIA TESTIS TEMPORUM");
  // (1.19) Lise Meitner's sketch on the back of a concert ticket, framed: a little solar system, or a drop splitting.
  const sketch = (name: string, drop: boolean) => {
    const g = group(name, spots.sketch);
    const tex = new DynamicTexture(name, { width: 256, height: 192 }, scene, true);
    const c = tex.getContext() as unknown as CanvasRenderingContext2D;
    c.fillStyle = "#efe6cf"; c.fillRect(0, 0, 256, 192);
    c.strokeStyle = "#2a3550"; c.fillStyle = "#2a3550"; c.lineWidth = 3;
    if (drop) {
      c.beginPath(); c.ellipse(84, 90, 50, 38, 0, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.ellipse(172, 90, 50, 38, 0, 0, Math.PI * 2); c.stroke();
    } else {
      c.beginPath(); c.arc(128, 90, 12, 0, Math.PI * 2); c.fill();
      for (const [rx, ry, a] of [[80, 28, 0.3], [80, 28, -0.6], [60, 22, 1.3]]) { c.beginPath(); c.ellipse(128, 90, rx, ry, a, 0, Math.PI * 2); c.stroke(); }
    }
    c.font = "italic 18px Georgia, serif"; c.fillText("L.M. 1933", 160, 180);
    tex.update();
    piece(name + " frame", MeshBuilder.CreateBox(name + " frame", { width: 0.56, height: 0.44, depth: 0.03 }, scene), mat(name + " frame", new Color3(0.12, 0.1, 0.08)), g);
    const m = mat(name, new Color3(1, 1, 1), new Color3(0.45, 0.45, 0.45)); m.diffuseTexture = tex;
    piece(name, MeshBuilder.CreatePlane(name, { width: 0.48, height: 0.36 }, scene), m, g, 0, 0, 0.02).rotation.y = Math.PI; // facing into the room
    return g;
  };
  const solarSketch = sketch("meitner sketch solar", false);
  const dropSketch = sketch("meitner sketch drop", true);
  const wildPoster = poster("einstein poster wild", true);
  const neatPoster = poster("einstein poster neat", false);

  const details: { node: TransformNode; area: Area; shown: (s: StoryView) => boolean }[] = [
    { node: deerstalker, area: spots.hq, shown: s => s.choice("doyle") === "deerstalker" },
    { node: topHat, area: spots.hq, shown: s => s.choice("doyle") === "tophat" },
    { node: redTower, area: spots.club, shown: s => s.choice("eiffel") === "red" },
    { node: goldTower, area: spots.club, shown: s => s.choice("eiffel") === "gold" },
    { node: oneBook, area: spots.hq, shown: s => s.choice("pessoa") === "own" },
    { node: fourBooks, area: spots.hq, shown: s => s.choice("pessoa") === "others" },
    { node: rubyLamp, area: spots.upstairs, shown: s => s.choice("fortuny") === "ruby" },
    { node: greenLamp, area: spots.upstairs, shown: s => s.choice("fortuny") === "green" },
    { node: aceOfHearts, area: spots.observatory, shown: s => s.choice("houdini") === "hearts" },
    { node: queenOfSpades, area: spots.observatory, shown: s => s.choice("houdini") === "spades" },
    { node: wildPoster, area: spots.hq, shown: s => s.choice("einstein") === "wild" },
    { node: neatPoster, area: spots.hq, shown: s => s.choice("einstein") === "cut" },
    { node: mottoTeacher, area: spots.hq, shown: s => s.choice("cicero") === "teacher" },
    { node: mottoWitness, area: spots.hq, shown: s => s.choice("cicero") === "witness" },
    { node: solarSketch, area: spots.hq, shown: s => s.choice("meitner") === "solar" },
    { node: dropSketch, area: spots.hq, shown: s => s.choice("meitner") === "drop" }
  ];
  // Show the details that the story has earned, in the place you're in.
  function refresh(s: StoryView, current: Area) {
    for (const d of details) d.node.setEnabled(d.area === current && d.shown(s));
    // Einstein is in the meadow only on the night of the shooting stars.
    const night = alpsNight(s), list = spots.einstein.area.obstacles, i = list.indexOf(einsteinObstacle);
    einstein.root.setEnabled(night && current === spots.einstein.area);
    if (night && i < 0) list.push(einsteinObstacle);
    if (!night && i >= 0) list.splice(i, 1);
  }

  const flat = (v: Vector3, dx = 0, dz = 0) => new Vector3(v.x + dx, 0, v.z + dz);
  const interactables: Interactable[] = [
    // ---- The people ----
    {
      id: "doyle",
      speaker: "WHITECHAPEL · A YOUNG DOCTOR FROM SOUTHSEA",
      prompt: "TALK TO THE DOCTOR",
      position: doyle.root.position, range: 2.2, markerHeight: 2.6, turnToFace: doyle.root,
      pages: [
        "A big, cheerful man with a moustache like a yard brush, holding a parcel of books. \"Doyle. Arthur Conan Doyle. Doctor, in Southsea, for my sins.\" He lifts the parcel. \"And, God help me, an author. A detective story. They're bringing it out as a proper book this summer, and my father's doing the pictures.\"",
        {
          question: "\"Here's my trouble. My father wants to know what to draw on the fellow's head. What would a man like that wear?\"",
          options: [
            { label: "\"A deerstalker. With flaps.\"", id: "deerstalker", replies: ["\"A country cap? In London?\" He roars with laughter, and writes it on the parcel paper anyway. \"Absurd. Nobody would ever forget him.\""], decision: "You told Dr. Conan Doyle his detective should wear a deerstalker." },
            { label: "\"A top hat, like every gentleman.\"", id: "tophat", replies: ["\"Very proper.\" He nods, and writes it on the parcel paper. \"A man in a top hat in London is invisible. Perfect for a detective.\""], decision: "You told Dr. Conan Doyle his detective should wear a top hat." }
          ]
        }
      ],
      repeatPages: (s) => [s.choice("doyle") === "deerstalker" ? "\"The deerstalker!\" says Dr. Doyle, and laughs again. \"I still can't believe I wrote it down.\"" : "\"A top hat,\" says Dr. Doyle. \"Sensible. Very sensible.\""],
      done: false
    },
    {
      id: "eiffel",
      speaker: "THE CHAMP DE MARS · A GENTLEMAN WITH A WHITE BEARD",
      prompt: "TALK TO THE GENTLEMAN",
      position: eiffel.root.position, range: 2.2, markerHeight: 2.5, turnToFace: eiffel.root,
      pages: [
        "A small, neat man with a white beard is looking up at the tower the way a father looks at a tall son. \"Eiffel,\" he says, when he sees you looking too. \"Gustave. Yes, that one. They said it would fall down. They said it was ugly. Three hundred artists signed a letter.\" He smiles. \"Every one of them comes to look.\"",
        {
          question: "\"In a few years we must paint her again: she needs a new coat every seven. Tell me, as a visitor. Keep her red? Or something new?\"",
          options: [
            { label: "\"Keep her red, like a ship.\"", id: "red", replies: ["\"Venetian red,\" he agrees, pleased. \"She's an iron ship standing on end, after all.\""], decision: "You told Gustave Eiffel to keep his tower red." },
            { label: "\"A golden yellow, like honey.\"", id: "gold", replies: ["He squints up at her, and you can see him painting her in his head. \"Gold. In the evening sun.\" He takes out a little notebook. \"Yes. Yes, I think so.\""], decision: "You told Gustave Eiffel to paint his tower golden yellow." }
          ]
        }
      ],
      repeatPages: (s) => [s.choice("eiffel") === "gold" ? "\"Gold,\" says Monsieur Eiffel, still looking up. \"I can see it already.\"" : "\"Red,\" says Monsieur Eiffel, still looking up. \"Like a ship.\""],
      done: false
    },
    {
      id: "pessoa",
      speaker: "RUA DO MIRANTE · A THIN YOUNG MAN WITH A NOTEBOOK",
      prompt: "TALK TO THE YOUNG MAN",
      position: pessoa.root.position, range: 2.0, markerHeight: 2.5, turnToFace: pessoa.root,
      pages: [
        "A thin young man in a dark suit and round glasses, with a notebook on his knee and a coffee going cold. He speaks English with a careful, faraway accent. \"Forgive me. I grew up in Durban, in South Africa. I think in English, and I dream in Portuguese.\" He holds out his hand. \"Pessoa. Fernando. I write letters for an office, by day. And poems that nobody reads, by night.\"",
        {
          question: "\"I'm going to write one tonight. A good one, I think. But I can't decide how to sign it. With my own name? Or should I invent a poet, a whole other man, to sign it for me?\"",
          options: [
            { label: "\"Your own name. Be yourself.\"", id: "own", replies: ["\"Fernando Pessoa.\" He tries it out loud, as if it belongs to someone else. \"Do you know what pessoa means? 'Person.' Anybody at all.\" He smiles, very slightly. \"Very well. Anybody it is.\""], decision: "You told Fernando Pessoa to sign his poems with his own name." },
            { label: "\"Invent someone. Why only one?\"", id: "others", replies: ["Something lights up behind the round glasses. \"Another man. With his own life, his own handwriting, his own opinions of me.\" He's already writing. \"Why only one,\" he murmurs. \"Why indeed.\""], decision: "You told Fernando Pessoa to invent other poets to sign his poems." }
          ]
        }
      ],
      repeatPages: (s) => [s.choice("pessoa") === "others" ? "The young man is writing in three different hands at once. He doesn't look up." : "The young man is writing. He signs something at the bottom with a little flourish."],
      done: false
    },
    {
      id: "fortuny",
      speaker: "VENICE · A BEARDED MAN IN A BLACK CLOAK",
      prompt: "TALK TO THE MAN IN THE CLOAK",
      position: fortuny.root.position, range: 2.2, markerHeight: 2.6, turnToFace: fortuny.root,
      pages: [
        "A dark-bearded man in a black cloak, holding a length of silk up to the lamplight, pleated so finely it ripples like water. \"Fortuny,\" he says, with a little Spanish bow. \"Mariano. I make dresses that pour like honey, and lamps, and theatres out of light.\" He lets the silk fall. \"The carnival is the only time all Venice is in costume, so it is the only time I am not looking at what everyone wears.\"",
        {
          question: "\"I'm making a lamp. Silk, pleated, on a tall brass stem. But the colour… You have a face that knows. Ruby red, or sea green?\"",
          options: [
            { label: "\"Ruby red.\"", id: "ruby", replies: ["\"Like the inside of a theatre, before the curtain.\" He folds the thought away, satisfied. \"Ruby.\""], decision: "You told Mariano Fortuny to make his lamp ruby red." },
            { label: "\"Sea green.\"", id: "green", replies: ["He holds the silk up against the lagoon, and nods slowly. \"The colour of the water at the Lido, at six in the morning. Green.\""], decision: "You told Mariano Fortuny to make his lamp sea green." }
          ]
        }
      ],
      repeatPages: (s) => [s.choice("fortuny") === "ruby" ? "\"Ruby,\" says Signor Fortuny, and touches his hat." : "\"Sea green,\" says Signor Fortuny, and touches his hat."],
      done: false
    },
    {
      id: "houdini",
      speaker: "NEW YORK · A SHORT MAN SHUFFLING CARDS",
      prompt: "TALK TO THE MAN WITH THE CARDS",
      position: houdini.root.position, range: 2.2, markerHeight: 2.4, turnToFace: houdini.root,
      pages: [
        "A short, broad man with bright grey eyes and wild curly hair, shuffling a deck of cards one-handed in the snow without looking at it. \"Houdini,\" he says, as if you'd asked. \"Harry. These days I go round the séance parlours showing the mediums up for frauds. Everything's a trick, friend. Everything.\" He looks at you a little too long. \"Mostly.\"",
        {
          question: "He fans the deck in front of you, faces down, and then turns over just two. \"Pick a card. Any card. Well. One of these.\"",
          options: [
            { label: "The ace of hearts.", id: "hearts", replies: ["He shows it to you, folds his hand, and it's gone. Not up his sleeve: gone. \"Keep an eye out for it,\" he says. \"It'll turn up somewhere you'd never expect. They always do.\""], decision: "You picked the ace of hearts from Harry Houdini's deck." },
            { label: "The queen of spades.", id: "spades", replies: ["He shows it to you, folds his hand, and it's gone. Not up his sleeve: gone. \"Keep an eye out for her,\" he says. \"She'll turn up somewhere you'd never expect. They always do.\""], decision: "You picked the queen of spades from Harry Houdini's deck." }
          ]
        }
      ],
      repeatPages: () => ["\"Seen your card yet?\" says Mr. Houdini, without looking up from his shuffling. \"You will.\""],
      done: false
    },
    {
      id: "einstein",
      speaker: "ALPWEG · A YOUNG MAN WATCHING THE STARS",
      prompt: "TALK TO THE YOUNG MAN",
      position: einstein.root.position, range: 2.2, markerHeight: 2.5, turnToFace: einstein.root,
      available: alpsNight,
      pages: [
        "A young man in a rumpled jacket is standing in the grass with his head tipped back, watching the shooting stars, a heel of bread in one hand and a notebook in the other. His hair is going in several directions at once. \"Einstein,\" he says. \"Albert. I check patents, in Bern. Third class.\"",
        "\"This summer I've written four papers. Light, and atoms, and time.\" He points at a falling star. \"That light left its star before there were people. Time is much stranger than anyone thinks.\" He grins. \"My wife says I think too much and get my hair cut too little.\"",
        {
          question: "He tugs at his hair. \"She's right, I suppose. I'm going home on Monday. Should I get it cut first?\"",
          options: [
            { label: "\"Leave it wild. It suits you.\"", id: "wild", replies: ["\"Wild!\" He laughs out loud, and a cow somewhere in the dark rings its bell in alarm. \"I'll tell her a stranger on a mountain said so. She'll never believe me.\""], decision: "You told Albert Einstein not to get his hair cut." },
            { label: "\"Get it cut. Neat and tidy.\"", id: "cut", replies: ["\"Neat and tidy.\" He sighs, and smooths it down, and it springs straight back up. \"Very well. For the patent office.\" He tips his head back to the stars again. \"But only a little.\""], decision: "You told Albert Einstein to get his hair cut." }
          ]
        }
      ],
      repeatPages: () => ["\"Forty-seven,\" says Herr Einstein, counting stars. \"No, forty-eight. Time is very strange.\""],
      done: false
    },
    {
      id: "cicero",
      speaker: "ROME · A SENATOR WITH A SCROLL",
      prompt: "TALK TO THE SENATOR",
      position: cicero.root.position, range: 2.2, markerHeight: 2.5, turnToFace: cicero.root,
      pages: [
        "An elderly man in a white toga with a purple stripe is reading a scroll at arm's length on the temple steps, moving his lips. A young secretary with a wax tablet hovers at his elbow. \"Cicero,\" says the old man, without looking up, as if you'd asked. \"Marcus Tullius. Yes, that one.\"",
        "\"I'm having my book on the orator copied out again, and I've been looking at a passage about history for ten years. The secretary says it's perfect. The secretary is paid to say so.\" He turns the scroll to you. \"History, it says, is the witness of the ages, the light of truth, the life of memory, the teacher of life. Too many. A man should remember one.\"",
        {
          question: "\"So: you're a stranger, with no reason to flatter me. If people were to remember only one of those, carved over a door somewhere, which should it be?\"",
          options: [
            { label: "\"History, the teacher of life.\"", id: "teacher", replies: ["\"Historia magistra vitae.\" He tries it out loud, the way an actor tries a line, and nods slowly. \"Yes. Short enough for a door. Tiro, underline it.\" The secretary underlines it."], decision: "You told Cicero to be remembered for \"history, the teacher of life\"." },
            { label: "\"History, the witness of the ages.\"", id: "witness", replies: ["\"Historia testis temporum.\" He likes the sound of it; you can tell, because he says it twice. \"A witness. Yes. History sees everything and forgets nothing. Tiro, underline it.\" The secretary underlines it."], decision: "You told Cicero to be remembered for \"history, the witness of the ages\"." }
          ]
        }
      ],
      repeatPages: () => ["\"Tomorrow the Senate meets,\" says Cicero, rolling up his scroll. \"Dull business. I may not even go.\""],
      done: false
    },
    {
      id: "meitner",
      speaker: "BERLIN · A WOMAN WITH A CONCERT TICKET",
      prompt: "TALK TO THE WOMAN",
      position: meitner.root.position, range: 2.2, markerHeight: 2.3, turnToFace: meitner.root,
      pages: [
        "A small woman in a dark coat is standing by the advertising column, reading the concert posters, with a pencil in one gloved hand and a ticket in the other. She's drawing on the back of the ticket. \"Meitner,\" she says, when she sees you looking. \"Lise. Physics, at the Kaiser Wilhelm Institute. Brahms tonight, if the trams are running. Which I doubt.\"",
        "\"Forgive me, I draw when I'm worried, and today everybody is worried.\" She turns the ticket to you: a tiny circle in the middle, and nothing round it yet. \"The heart of an atom. Nobody knows what it's like. My colleagues draw it as a little sun with planets. I'm not sure. Something tells me it's softer than that.\"",
        {
          question: "\"Here: you have an honest face, and no degree in physics, I hope. What does it look like to you?\"",
          options: [
            { label: "\"A little solar system.\"", id: "solar", replies: ["\"A little solar system.\" She draws three neat orbits round the circle, and looks at them, and doesn't look convinced. \"Tidy. Everyone likes tidy.\" She puts the ticket in your hand. \"Keep it. If I'm wrong, you can laugh at me in fifty years.\""], decision: "You told Lise Meitner an atom's heart looks like a little solar system." },
            { label: "\"A drop of water, wobbling.\"", id: "drop", replies: ["\"A drop.\" She stops, and looks at you properly for the first time. \"A drop that wobbles, and stretches, and if you push it hard enough...\" She draws it quickly: one drop, pinched in the middle, becoming two. Then she laughs. \"Nonsense, of course. Keep it.\" She presses the ticket into your hand, and hurries off towards the tram stop, still looking at nothing."], decision: "You told Lise Meitner an atom's heart looks like a drop of water." }
          ]
        }
      ],
      repeatPages: () => ["\"Brahms,\" says Lise Meitner, \"if the trams are running.\""],
      done: false
    },
    // ---- The details (a look, once they're there) ----
    {
      id: "look-globe",
      speaker: "CHRONOS · PROFESSOR HAYES'S GLOBE",
      prompt: "LOOK AT THE GLOBE",
      position: flat(spots.globe, 0, 0.6), range: 1.3, markerHeight: 1.6,
      available: (s) => !!s.choice("doyle"),
      pages: (s) => [s.choice("doyle") === "deerstalker"
        ? "Someone has put a deerstalker on Hayes's globe, at a jaunty angle, flaps and all. \"Sherlock Holmes's,\" says Hayes, without looking up from his book. \"Or so the dealer swore. The illustrator's father insisted on it, apparently. Nobody ever knew where he got the idea.\""
        : "A battered black top hat sits on Hayes's globe. \"Sherlock Holmes's,\" says Hayes, without looking up from his book. \"Or so the dealer swore. In every picture he wears a top hat, very proper. The only detective in fiction you'd never notice in a crowd.\""],
      repeatPages: () => ["The hat on the globe. You decide not to tell Hayes."],
      done: false
    },
    {
      id: "look-tin-tower",
      speaker: "THE GOLDEN HOUR · ON THE BAR",
      prompt: "LOOK AT THE LITTLE TOWER",
      position: flat(spots.bar, 0.75, 0), range: 0.9, markerHeight: 1.6,
      available: (s) => !!s.choice("eiffel"),
      pages: (s) => [`A little tin Eiffel Tower on the bar, painted ${s.choice("eiffel") === "gold" ? "golden yellow" : "red"}. Frankie sees you looking. "A Frenchman left that, years back, instead of a tip. Said the real one's ${s.choice("eiffel") === "gold" ? "gold" : "red"} just the same, and it was his grandfather's idea." He shrugs. "I never been."`],
      repeatPages: () => ["The little tin tower on the bar."],
      done: false
    },
    {
      id: "look-poems",
      speaker: "CHRONOS · ON PROFESSOR HAYES'S TABLE",
      prompt: "LOOK AT THE BOOK",
      position: flat(spots.readingTable, 0.85, 0), range: 0.9, markerHeight: 1.6,
      available: (s) => !!s.choice("pessoa"),
      pages: (s) => [s.choice("pessoa") === "others"
        ? "Four slim books of poems, stacked: Alberto Caeiro, Ricardo Reis, Álvaro de Campos, and Fernando Pessoa. \"Four poets,\" says Hayes. \"All the same man. A clerk in Lisbon who invented the others to sign for him. Nobody's quite sure how many people he really was.\""
        : "A slim green book of poems: Mensagem, by Fernando Pessoa. \"The greatest Portuguese poet of the century,\" says Hayes. \"A clerk in Lisbon who signed everything with his own name. His name means 'person'. Anybody at all. He liked that.\""],
      repeatPages: () => ["Pessoa's poems, on Hayes's table."],
      done: false
    },
    {
      id: "look-silk-lamp",
      speaker: "CHRONOS · THE BOARD TABLE",
      prompt: "LOOK AT THE LAMP",
      position: flat(spots.boardTable, 0, 1.45), range: 1.3, markerHeight: 1.7,
      available: (s) => !!s.choice("fortuny"),
      pages: (s) => [`A tall lamp of pleated silk at the end of the board table, glowing ${s.choice("fortuny") === "ruby" ? "ruby red" : "sea green"}. A little brass label on the stem: FORTUNY · VENEZIA. It's the only old thing up here. Nobody on the Board has ever dared to move it.`],
      repeatPages: () => ["Signor Fortuny's lamp, still glowing."],
      done: false
    },
    {
      id: "look-card",
      speaker: "THE SONNHORN OBSERVATORY · THE BLACKBOARD",
      prompt: "LOOK AT THE CARD",
      position: flat(spots.blackboard, 0, -1.0), range: 1.3, markerHeight: 1.7,
      available: (s) => !!s.choice("houdini"),
      pages: (s) => [`Tucked into the corner of the blackboard's frame: a playing card. The ${s.choice("houdini") === "spades" ? "queen of spades" : "ace of hearts"}. On the back, in pencil: H.H., New York, 1925. Twenty years from now. Dr. Brandt says it was there when she came in this morning, and she has no idea how.`],
      repeatPages: () => ["Houdini's card. He did say it would turn up."],
      done: false
    },
    {
      id: "look-poster",
      speaker: "CHRONOS · A POSTER BY THE RING",
      prompt: "LOOK AT THE POSTER",
      position: flat(spots.poster, 0, 1.0), range: 1.2, markerHeight: 1.8,
      available: (s) => !!s.choice("einstein"),
      pages: (s) => [s.choice("einstein") === "wild"
        ? "An old poster from a science museum, by the ring: a man with a moustache and hair like a dandelion clock. EINSTEIN, 1879–1955. The technician says every physics lab in the world has one. \"It's the law,\" he says. \"The hair, especially.\""
        : "An old poster from a science museum, by the ring: a man with a moustache and very neatly combed hair. EINSTEIN, 1879–1955. It looks completely wrong, and you can't say why. The technician says it's the most famous haircut in science. \"Very tidy man,\" he says. \"Very sensible.\""],
      repeatPages: () => ["The poster of Einstein, by the ring."],
      done: false
    },
    {
      id: "look-motto",
      speaker: "CHRONOS · OVER THE STAFF DOOR",
      prompt: "LOOK AT THE MOTTO",
      position: flat(spots.motto, -1.0, 1.0), range: 1.1, markerHeight: 2.0,
      available: (s) => !!s.choice("cicero"),
      pages: (s) => [s.choice("cicero") === "teacher"
        ? "Under the Chronos mark, over the staff door, cut into a steel plate: HISTORIA MAGISTRA VITAE. History, the teacher of life. Cicero. Every new recruit at Chronos has to learn it on their first day, and every one of them gets the Latin wrong."
        : "Under the Chronos mark, over the staff door, cut into a steel plate: HISTORIA TESTIS TEMPORUM. History, the witness of the ages. Cicero. The technician says that on the first day every recruit asks who's watching, and nobody ever tells them."],
      repeatPages: () => ["Cicero's words, over the staff door."],
      done: false
    },
    {
      id: "look-sketch",
      speaker: "CHRONOS · BY THE RING",
      prompt: "LOOK AT THE SKETCH",
      position: flat(spots.sketch, 0, 1.0), range: 1.1, markerHeight: 1.9,
      available: (s) => !!s.choice("meitner"),
      pages: (s) => [s.choice("meitner") === "drop"
        ? "In a black frame beside the Einstein poster: a concert ticket for Brahms, Berlin, 1933, and on the back, in pencil, a drop of water pinching into two. L.M. Dr. Kade says it's the first drawing ever made of an atom splitting, five years before anybody knew they could, and that nobody is ever to take it down."
        : "In a black frame beside the Einstein poster: a concert ticket for Brahms, Berlin, 1933, and on the back, in pencil, a little atom like a solar system. L.M. Dr. Kade says it's completely wrong, and quite beautiful, and she says good morning to it every day."],
      repeatPages: () => ["Lise Meitner's ticket, by the ring."],
      done: false
    }
  ];

  return { people: [doyle, eiffel, pessoa, fortuny, houdini, einstein, cicero, meitner] as Person[], interactables, refresh };
}
