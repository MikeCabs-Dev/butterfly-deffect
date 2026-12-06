# THE BUTTERFLY (D)EFFECT — Living Development Document

_Last updated: 2026-12-06_

This is the project's living technical document. Every milestone updates it.

---

## 1. Current status

| Item | Status |
|---|---|
| Version | Prototype 0.1 + fix B1 |
| **Play link** | **https://mikecabs-dev.github.io/butterfly-deffect/** (rebuilt automatically by GitHub on every save to `main`) |
| Node.js on dev PC | **Not installed** (needed to run the game locally) |
| Git on dev PC | **Not installed** (GitHub is used through the website for now) |
| GitHub repository | https://github.com/MikeCabs-Dev/butterfly-deffect (public) — Prototype 0.1 baseline uploaded |
| Project brief | `docs/MASTER_PROMPT.md` |
| Runs in browser | **Yes.** It loads with no console errors (checked in Claude's built-in browser, 2026-12-06) |
| Production build (`npm run build`) | **Passes** on GitHub Actions (B1 fixed) |
| Tested on phone | Not yet |

---

## 2. Assessment of Prototype 0.1 (code review)

Done by reading the code, not by playing it. Each item says where it is in `src/main.ts`.

### Critical bugs (must be fixed before anything else)

**B1. ✅ FIXED (2026-12-06). The game can't be packaged for the web.** `main.ts:135` uses `await import(...)` at the top level of the file. That works on the developer's machine, but `npm run build` (which makes the version you put on a website) fails with Vite's default settings. That means no shareable link. *Fix: import `FreeCamera` normally, like everything else (one line).*

**B2. The camera and controls work against each other.** _Confirmed in the live build: at the start the camera looks at the empty end of the street, and pressing W walks the character toward the camera._
- Pressing **W** moves the character away from the camera's starting position, but the code also rotates the character to face the **opposite** direction (`main.ts:257`: `atan2(x, y)` should be `atan2(x, -y)`). The camera always sits "behind" the facing direction, so with W/S **the character walks toward the camera** and the camera backs away in front of them.
- Movement is fixed to the map (W = always "north"), but the camera turns with the character. After you press A or D the view turns 90°, and W no longer means "forward on screen".
- Result: controls that will feel confusing and make people dizzy. This is the most important thing to fix for "comfortable third-person movement".

**B3. The buildings face the wrong way and you can walk into them.**
- Doors, windows and signs are on the face that points **down the street** (`frontZ`, `main.ts:57`), not the face toward the road. From the street you see blank walls.
- The left buildings span x = −10.4 to −4.3 and the right ones x = 4.0 to 10.4. Pavements and curbs (x ≈ ±7.6 to ±10.8) are **inside** the buildings.
- The player is only kept inside x = ±6.8 (`main.ts:218`), so they can walk about 2.5 m into any building. Nothing has collision (NPC, lamps, walls).

**B4. The clue plaque is basically invisible.** The brass plaque (`main.ts:128`) sits on the **back** wall of the newspaper office and sticks out only 1 cm, so the "examine" spot is a blank wall.

### Important shortcomings

- **S1. You can't control the camera.** There's no mouse or touch camera rotation, so you can't look around corners or at buildings.
- **S2. You can't tell which way the character faces.** The body is a plain capsule with nothing marking the front.
- **S3. Running on mobile needs both thumbs.** You hold RUN with your right thumb while steering with your left, so you can't press INTERACT. Common fix: push the joystick to its edge to run.
- **S4. Keys can get stuck.** If the window loses focus (Alt+Tab) while a key is held, the character keeps walking (`keys` is never cleared).
- **S5. Mobile basics are missing:** no "rotate your phone" message in portrait, no fullscreen button, and the iPhone address bar can cut off the bottom controls (`100%` height instead of `100dvh`, and no safe-area padding for notches).
- **S6. Performance on weak phones isn't measured.** There are about 340 separate objects (196 of them are cobblestones). Each one is a separate draw call. A desktop won't notice, but a mid-range phone might. There's no FPS counter to check this.
- **S7. The dialogue box always says "LOCAL RESIDENT"**, even when you're examining the plaque. The NPC doesn't turn to face you, and you can walk straight through them.
- **S8. Everything is in one 266-line file.** It's fine today, but AI-assisted changes get riskier as one file grows. Splitting it into a few clearly named files will help.
- **S9. Unneeded extras.** `@babylonjs/core/Debug/debugLayer` (inspector loader) and `@types/node` aren't needed.

### Project setup risks

- **P1. The project is inside a OneDrive-synced folder.** `npm install` creates tens of thousands of small files (`node_modules`), and OneDrive will try to sync all of them. That's slow and can corrupt the install. *Recommendation: keep the project in a plain local folder (e.g. `C:\Dev\butterfly-deffect`) and use GitHub as the backup instead of OneDrive.*
- **P2. There's no version control yet.** If a change breaks the game, there's no easy way back to the last working version.

### What is good and should be kept

- The technology choice (Babylon.js + TypeScript + Vite) is sound for a browser 3D game on desktop and mobile.
- Procedural placeholder geometry is the right call at this stage.
- The HTML/CSS layer on top of the game (top bar, hint, dialogue, mobile buttons) is simple and works well for a solo developer.
- The joystick code is a reasonable starting point.
- The scope is small and focused.

### Technology review

| Tool | Verdict |
|---|---|
| Babylon.js | **Keep.** Mature, free, good mobile support, built-in cameras and collisions. |
| TypeScript | **Keep.** Catches mistakes before the game runs, which helps AI-written code. |
| Vite | **Keep.** Simple, fast, and builds a static website you can host for free. |
| React | **Postpone.** Plain HTML/CSS overlays are enough for the prototype. Bring React in only if menus, the journal or inventory get complex (Stage B). |
| Blender | Optional, later (Stage A or after). |
| GitHub | **Adopt now.** Free backups, plus free hosting (GitHub Pages) for phone testing by link. |

---

## 3. Prototype 0.2 plan

**Goal:** a stable, comfortable third-person walk around a small Whitechapel street that works on PC and phone, with the existing NPC chat and clue working properly. **No new big systems.**

Each task is done one at a time, tested, and then saved (git commit) before the next one starts.

| # | Task | What changes | How we test it |
|---|---|---|---|
| 0 | **Set up the workspace** | Install Node.js LTS and Git. Move the project to a local folder outside OneDrive. Create a git repo and commit 0.1 as the baseline. Run it once and record what actually happens. | Game opens at `localhost:5173`. Notes on how 0.1 really behaves. |
| 1 | **Fix the build and clean up** | Fix B1, S4 and S9. Split `main.ts` into a few files (`world`, `player`, `camera`, `controls`, `interactions`, `ui`) without changing behaviour. | `npm run build` succeeds. The game behaves exactly as before. |
| 2 | **Camera and movement (core task)** | Orbit camera that follows the player. Mouse drag (PC) or dragging on the right half of the screen (phone) rotates it. Movement is relative to the camera. The character turns smoothly toward where they walk and has a visible front (S2). Joystick edge = run (S3). | Walking is comfortable and never disorienting on PC and phone. |
| 3 | **Fix the street layout and collisions** | Rebuild the street so facades, doors and pavements face the road (B3). Add invisible collision boxes for buildings, the NPC and lamps. Pull the camera in when a wall is in the way. | You can't walk through anything. The camera never ends up inside a wall. |
| 4 | **Interaction polish** | Interactable things are listed in one small table. Move the plaque to the newspaper office front (B4). The dialogue shows the speaker's name, and the NPC turns to face you (S7). Add a small floating marker over things you can interact with. | Both interactions are easy to find and trigger with E and with tap. |
| 5 | **Mobile polish** | Rotate-to-landscape message, fullscreen button, `100dvh` and safe-area padding (S5). Limit render resolution on high-density screens. | Works on a real phone in landscape, with no cut-off controls. |
| 6 | **Performance and test build** | Merge static objects (cobbles, windows) into a few meshes (S6). Add an optional FPS counter. Publish to GitHub Pages (free) so a phone can open a link. | FPS readings on PC and phone are recorded in this document. |
| 7 | **0.2 test pass** | Run the testing checklist below on PC and phone and write down the results. | Feeds the Go / No-Go evaluation. |

**Not included in 0.2 (on purpose):** building interiors, journal or inventory, save system, skeletal character animations, extra NPCs, React, sound. These belong to Stage A/B and only happen after evaluation.

---

## 4. Testing checklist (used in task 7)

**PC (Chrome or Edge, keyboard and mouse)**
- [ ] Loads in under 10 s, no error messages.
- [ ] WASD/arrows move relative to the camera, Shift runs, the camera rotates with the mouse.
- [ ] You can't walk through buildings, the NPC or lamps.
- [ ] E talks to the resident and examines the plaque. Dialogue closes properly.
- [ ] Alt+Tab while walking doesn't leave the character walking.
- [ ] FPS: ____

**Phone (landscape, Chrome on Android or Safari on iPhone)**
- [ ] Opens from the GitHub Pages link.
- [ ] Portrait shows the "rotate" message. Fullscreen works.
- [ ] Joystick is comfortable, edge-push runs, camera drag works at the same time.
- [ ] INTERACT works. Dialogue is readable.
- [ ] After 10 minutes: FPS ____, phone temperature OK? battery drop ____ %

**Feel (1–5)**: movement ___, camera ___, sense of place ___, interaction clarity ___

---

## 5. Change log

- **2026-12-06:** Reviewed Prototype 0.1 by reading the code. Found 4 critical bugs (B1–B4), 9 shortcomings and 2 setup risks. Wrote the Prototype 0.2 plan. Nothing in the game code has changed yet.
- **2026-12-06:** Created the public GitHub repository `MikeCabs-Dev/butterfly-deffect`. Uploaded the unchanged Prototype 0.1 files, this plan, and the original brief (`docs/MASTER_PROMPT.md`).
- **2026-12-06:** Fixed B1 (`FreeCamera` is now imported normally). Added `vite.config.ts` (`base: "./"`) and `.github/workflows/deploy.yml`, so GitHub builds the game and publishes it to Pages. The first build passed and the game is live at the play link. A quick check confirmed B2. This replaces the "run it locally" part of task 0 for now: no Node.js is needed on the PC to test.
