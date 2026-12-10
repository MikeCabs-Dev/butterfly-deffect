# Builds a single local test page from the project files, without Node.js.
# Babylon.js and the TypeScript compiler are loaded from their official CDNs in the browser.
# Every src/*.ts file is compiled in the page and loaded as an ES module (blob URLs),
# with "@babylonjs/core" pointed at the global BABYLON object.
# This is for testing only. It is never part of the game or the published build.
param(
  [string]$Root = (Split-Path $PSScriptRoot -Parent),                       # the project folder
  [string]$Out = (Join-Path ([IO.Path]::GetTempPath()) "butterfly-test.html") # outside the project
)
$utf8 = [Text.Encoding]::UTF8
$files = @{}
Get-ChildItem "$Root\src" -Filter *.ts | ForEach-Object { $files[$_.Name] = [IO.File]::ReadAllText($_.FullName, $utf8) }
# Test-only hook: lets test scripts reach the game objects (e.g. move the player straight to a spot).
# It is added to this test page only, never to the real game.
$files['main.ts'] += "`nimport { buildRoom as __buildRoom } from `"./rooms`";`n(window as any).__game = { player, office, street, travel, interactions, journal, clerk, camera, enterGazette, scene, materials, buildRoom: __buildRoom, lodging, landlady, hale, enterLodging, goUpstairs, interactables, redLion, barman, docker, gossip, enterRedLion, costermonger, sailor, nell, constable, wharf, lantern, goDownToRiver, enterLantern, refreshStoryWorld, paris, celesteRoom, towerDeck, enterLodgings, climbTower, enterPavilion, jumpToParis, towerTop, climbToTop, jumpHome, hq, showTimeline, lisbon, jumpToLisbon, pensao, enterHall, enterByYard, belem, goToBelem, upstairs, venice, goUpstairsToBoard, jumpToVenice, backRoom, enterBackRoom, island, crossToIsland, newYork, club, jumpToNewYork, enterClub, rooftop, cellar, enterCellar, alps, observatory, jumpToAlps, hut, voss, checkChapterEnd, rome, jumpToRome, romeRoom, berlin, jumpToBerlin, house };`n"
$css  = [IO.File]::ReadAllText("$Root\src\style.css", $utf8)
$html = [IO.File]::ReadAllText("$Root\index.html", $utf8)
$body = [regex]::Match($html, '(?s)<body>(.*?)<script').Groups[1].Value
$filesJson = ConvertTo-Json $files -Compress
$page = @"
<!doctype html>
<html lang="en"><head><meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>LOCAL TEST - Butterfly (D)Effect</title>
<style>$css</style>
<script src="https://cdn.babylonjs.com/babylon.js"></script>
<script src="https://unpkg.com/typescript@5.7.2/lib/typescript.js"></script>
</head><body>$body
<script>
window.__testErrors = [];
window.addEventListener("error", (e) => window.__testErrors.push(String(e.message)));
window.addEventListener("unhandledrejection", (e) => window.__testErrors.push(String(e.reason)));
const files = $filesJson;
// Babylon shim: re-export every name the game imports from "@babylonjs/core".
const names = new Set();
for (const src of Object.values(files)) {
  for (const m of src.matchAll(/import\s*\{([\s\S]*?)\}\s*from\s*"@babylonjs\/core"/g)) {
    m[1].split(",").map(s => s.trim()).filter(Boolean).forEach(n => names.add(n));
  }
}
const shim = [...names].map(n => "export const " + n + " = BABYLON." + n + ";").join("\n");
const blob = (code) => URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
const shimUrl = blob(shim);
const urls = {};
function load(name) {
  if (urls[name]) return urls[name];
  if (!(name in files)) throw new Error("missing module " + name);
  let src = files[name].replace(/^import\s+"[^"]+\.css";\s*$/gm, "");
  let js = ts.transpileModule(src, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext } }).outputText;
  js = js.replace(/(from\s*|import\s*)"([^"]+)"/g, (all, pre, spec) => {
    if (spec === "@babylonjs/core") return pre + JSON.stringify(shimUrl);
    if (spec.startsWith("./")) return pre + JSON.stringify(load(spec.slice(2) + ".ts"));
    throw new Error("unknown import " + spec + " in " + name);
  });
  return urls[name] = blob(js);
}
try { import(load("main.ts")).catch(e => { window.__testErrors.push(String(e)); console.error(e); }); }
catch (e) { window.__testErrors.push(String(e)); console.error(e); }
</script></body></html>
"@
[IO.File]::WriteAllText($Out, $page, $utf8)
"written $Out ($($page.Length) chars)"
