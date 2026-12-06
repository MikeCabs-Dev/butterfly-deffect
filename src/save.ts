// Saving progress in the browser (localStorage: free, no server, stays on this device and browser).
// If the browser blocks storage (e.g. some private modes), the game still runs, it just doesn't save.

const KEY = "butterfly-deffect-save";
const VERSION = 1; // bump this if the saved shape changes, so old saves are ignored instead of breaking

export type SaveData = {
  version: number;
  finished: string[];           // ids read to the end
  choices: [string, string][];  // who → which answer
  clues: string[];
  decisions: string[];
  area: string;                 // Area.name, e.g. "street" or "gazette office"
  x: number; z: number;         // player position
  facing: number;               // player rotation
};

export function loadSave(): SaveData | null {
  try {
    const text = localStorage.getItem(KEY);
    if (!text) return null;
    const data = JSON.parse(text) as SaveData;
    // Only trust a save that has the shape we expect.
    if (data.version !== VERSION || !Array.isArray(data.finished) || !Array.isArray(data.choices)
      || !Array.isArray(data.clues) || !Array.isArray(data.decisions) || typeof data.area !== "string"
      || ![data.x, data.z, data.facing].every(Number.isFinite)) return null;
    return data;
  } catch {
    return null;
  }
}

export function writeSave(data: Omit<SaveData, "version">) {
  try { localStorage.setItem(KEY, JSON.stringify({ version: VERSION, ...data })); }
  catch { /* storage blocked or full: carry on without saving */ }
}

export function clearSave() {
  try { localStorage.removeItem(KEY); } catch { /* nothing to clear */ }
}
