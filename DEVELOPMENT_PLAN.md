# THE BUTTERFLY (D)EFFECT — Living Development Document

_Last updated: 2026-12-06_

This is the project's living technical document. Every milestone updates it.

---

## 1. Current status

| Item | Status |
|---|---|
| Version | **Prototype 0.3-dev (local).** 0.2 was evaluated GO with conditions (section 5). The 0.3 plan is approved (section 6) and task 1 (mobile basics) is done locally. The play link still runs 0.2 |
| **Play link** | **https://mikecabs-dev.github.io/butterfly-deffect/** (rebuilt automatically by GitHub on every save to `main`) |
| Node.js on dev PC | **Not installed** (needed to run the game locally) |
| Git on dev PC | **Not installed** (GitHub is used through the website for now) |
| GitHub repository | https://github.com/MikeCabs-Dev/butterfly-deffect (public). Prototype 0.2 uploaded |
| Project brief | `docs/MASTER_PROMPT.md` |
| Runs in browser | **Yes.** It loads with no console errors (checked in Claude's built-in browser, 2026-12-06) |
| Production build (`npm run build`) | **Passes** on GitHub Actions (B1 fixed) |
| Tested on phone | Accepted as passed by the project owner (2026-12-06). No results recorded yet (FPS, heat, controls) |

---

## 2. Assessment of Prototype 0.1 (code review)

Done by reading the code, not by playing it. Each item says where it is in `src/main.ts`.

### Critical bugs (must be fixed before anything else)

**B1. ✅ FIXED (2026-12-06). The game can't be packaged for the web.** `main.ts:135` uses `await import(...)` at the top level of the file. That works on the developer's machine, but `npm run build` (which makes the version you put on a website) fails with Vite's default settings. That means no shareable link. *Fix: import `FreeCamera` normally, like everything else (one line).*

**B2. ✅ FIXED locally (2026-12-06). The camera and controls work against each other.** _Confirmed in the live build: at the start the camera looks at the empty end of the street, and pressing W walks the character toward the camera._
- Pressing **W** moves the character away from the camera's starting position, but the code also rotates the character to face the **opposite** direction (`main.ts:257`: `atan2(x, y)` should be `atan2(x, -y)`). The camera always sits "behind" the facing direction, so with W/S **the character walks toward the camera** and the camera backs away in front of them.
- Movement is fixed to the map (W = always "north"), but the camera turns with the character. After you press A or D the view turns 90°, and W no longer means "forward on screen".
- Result: controls that will feel confusing and make people dizzy. This is the most important thing to fix for "comfortable third-person movement".

**B3. ✅ FIXED locally (2026-12-06). The buildings face the wrong way and you can walk into them.**
- Doors, windows and signs are on the face that points **down the street** (`frontZ`, `main.ts:57`), not the face toward the road. From the street you see blank walls.
- The left buildings span x = −10.4 to −4.3 and the right ones x = 4.0 to 10.4. Pavements and curbs (x ≈ ±7.6 to ±10.8) are **inside** the buildings.
- The player is only kept inside x = ±6.8 (`main.ts:218`), so they can walk about 2.5 m into any building. Nothing has collision (NPC, lamps, walls).

**B4. ✅ FIXED locally (the plaque is now beside the newspaper office's front door). The clue plaque is basically invisible.** The brass plaque (`main.ts:128`) sits on the **back** wall of the newspaper office and sticks out only 1 cm, so the "examine" spot is a blank wall.

### Important shortcomings

- **S1. ✅ FIXED locally. You can't control the camera.** There's no mouse or touch camera rotation, so you can't look around corners or at buildings.
- **S2. ✅ FIXED locally (brass scarf and nose on the front). You can't tell which way the character faces.** The body is a plain capsule with nothing marking the front.
- **S3. ✅ FIXED (push the joystick to its edge to run). The RUN button was removed after the owner tested it and found the joystick enough. Running on mobile needs both thumbs.** You hold RUN with your right thumb while steering with your left, so you can't press INTERACT. Common fix: push the joystick to its edge to run.
- **S4. ✅ FIXED locally. Keys can get stuck.** If the window loses focus (Alt+Tab) while a key is held, the character keeps walking (`keys` is never cleared).
- **S5. ✅ FIXED locally (0.3, task 1; checked in phone emulation, not yet on a real phone). Mobile basics are missing:** no "rotate your phone" message in portrait, no fullscreen button, and the iPhone address bar can cut off the bottom controls (`100%` height instead of `100dvh`, and no safe-area padding for notches).
- **S6. ✅ FIXED locally (phone reading still to do). Performance on weak phones isn't measured.** There are about 340 separate objects (196 of them are cobblestones). Each one is a separate draw call. A desktop won't notice, but a mid-range phone might. There's no FPS counter to check this.
- **S7. ✅ FIXED locally. The dialogue box always says "LOCAL RESIDENT"**, even when you're examining the plaque. The NPC doesn't turn to face you, and you can walk straight through them.
- **S8. ✅ FIXED locally. Everything is in one 266-line file.** It's fine today, but AI-assisted changes get riskier as one file grows. Splitting it into a few clearly named files will help.
- **S9. ✅ FIXED locally. Unneeded extras.** `@babylonjs/core/Debug/debugLayer` (inspector loader) and `@types/node` aren't needed.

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

**Result (2026-12-06):** the project owner accepted 0.2 as passed. PC items were checked by Claude (built-in browser plus scripted key presses) and by the owner playing on PC. Phone items were accepted without recorded results. They're carried into 0.3, task 1.

**PC (Chrome or Edge, keyboard and mouse)**
- [x] Loads in under 10 s, no error messages.
- [x] WASD/arrows move relative to the camera, Shift runs, the camera rotates with the mouse.
- [x] You can't walk through buildings, the NPC or lamps.
- [x] E talks to the resident and examines the plaque. Dialogue closes properly.
- [x] Alt+Tab while walking doesn't leave the character walking. (Code checked; not tested by hand.)
- [x] FPS: 60, the screen limit, with 20 draw calls (turn on the counter with F, or add `?fps` to the address).

**Phone (landscape, Chrome on Android or Safari on iPhone)**: accepted by the owner, no figures recorded
- [~] Opens from the GitHub Pages link.
- [ ] Portrait shows the "rotate" message. Fullscreen works. *(Not built yet: task 5 was skipped and moved to 0.3.)*
- [~] Joystick is comfortable, edge-push runs, camera drag works at the same time.
- [~] INTERACT works. Dialogue is readable.
- [ ] After 10 minutes: FPS ____, phone temperature OK? battery drop ____ %

**Feel (1–5)**: movement ___, camera ___, sense of place ___, interaction clarity ___ *(not scored)*

---

## 5. Go / No-Go evaluation: Prototype 0.2 (2026-12-06)

**Decision: GO, with conditions.** Keep the current technology (Babylon.js + TypeScript + Vite) and the current design (third-person, browser, PC + phone). Move to a small Prototype 0.3 that tests the next riskiest things before we build a bigger Whitechapel.

**How solid this is:** the PC results were tested. The phone results were accepted by the owner without figures, and phone performance is the main risk the brief names. So the first condition below is a real phone check with numbers.

### 1. What works
- The game loads quickly from a free public link (GitHub Pages) with no errors.
- **Movement and camera:** the orbit camera follows the player, movement is relative to the camera, and walking and running feel controllable. The camera never goes into walls; it slides in and fades the character instead.
- **Street:** a closed Victorian street with six buildings facing the road, pavements, lamps and fog. Collisions with walls, lamps and the resident.
- **Interactions:** talking to the resident and examining the plaque, with markers, paged dialogue, the speaker's name and journal clues. The core loop of the mission concept (talk, examine, find a reference) works in miniature.
- **Performance on PC:** 60 FPS with 20 draw calls.
- **Code:** split into 13 small, clearly named files. The story text is separate from the logic. Every upload is built and type-checked automatically.

### 2. What doesn't work, or isn't built
- Mobile basics are missing (S5): no rotate-to-landscape message, no fullscreen button, and no protection against the iPhone address bar or notch cutting off controls.
- There's no pinch-to-zoom on touch screens.
- The character slides around with no walking animation.
- The clues are saved but can't be read again (there's no journal screen), and there's no objective telling you what to do.

### 3. What needs improvement
- The sense of place: the street is still grey boxes. That's fine for now, but some texture, light and sound would add a lot of atmosphere for little effort later.
- The interaction range and marker readability need checking on a small phone screen.

### 4. Technical limitations found
- Tools: no Node.js or Git on the dev PC. Testing uses a custom local page and uploads go through the GitHub website. This works, but it depends on Claude's browser tricks. Installing Node.js and Git (task 0, still open) would make this more robust.
- Collisions are hand-written shapes (rectangle limits plus circles). That's fine for one street, but interiors and irregular streets will need box colliders (a small, known step).
- Phone performance and heat haven't been measured.

### 5. Is the current technology appropriate?
**Yes.** Babylon.js handled everything needed with simple code. Merging meshes shows it can stay light enough for phones. There's no reason to change engine, camera style or language.

### 6. Is the current scope achievable?
**Yes, if we keep growing in small steps.** One street with two interactions took one session to make solid. The vertical slice in the brief (Stage C: a neighbourhood, several interiors, 10–15 NPCs) is realistic for one person with AI help, as long as each new piece reuses the same simple systems: one list for interactions, story text kept in `story.ts`, and merged static geometry.

### 7. Recommended changes to the strategy
1. **Phone check first (condition):** finish the mobile basics and record one real phone reading (FPS, heat after 10 minutes, controls) before the world grows.
2. **Keep content separate from code:** dialogue, clues and objectives live in `story.ts` (later maybe a simple data file), so writing story never risks breaking the game.
3. **Test the next risks with small pieces:** one interior, one choice and saving progress, rather than more streets.
4. **Keep uploads per session**, as now. Install Node.js and Git when convenient. It isn't urgent.

---

## 6. Prototype 0.3 plan: "The Missing Witness, first beat" (approved 2026-12-06)

**Goal:** turn the street into a tiny playable mission. Arrive, follow an objective, talk, examine, enter one building, find the reference to the mysterious organisation, make one small choice, and have progress saved. This covers the riskiest parts of Stage A/B from the brief (interiors, journal, objectives, choices, saving) while keeping everything small.

| # | Task | What changes | How we test it |
|---|---|---|---|
| 1 | **Mobile basics (from 0.2, task 5)** | Rotate-to-landscape message, fullscreen button, `100dvh` and safe-area padding, pinch-to-zoom, limited resolution on very sharp screens. | A real phone in landscape: nothing cut off. Record FPS with `?fps` and heat after 10 minutes. |
| 2 | **Objective and journal screen** | A short objective line at the top ("Find out who has been asking questions"). A JOURNAL button or J key opens a page listing the clues found. The objective updates as you progress. | The objective changes after each clue. The journal opens and closes on PC and phone. |
| 3 | **Simple character life** | A walking bob and a small lean when running. The resident breathes and looks around. Made in code, not with skeletal animation. | Walking no longer looks like sliding. No FPS drop. |
| 4 | **One interior: the newspaper office** | The door becomes an interaction that fades to a small room (desk, shelves, a lamp) and back out. Inside, an editor's note to examine that mentions the organisation. Box colliders for the room. | Enter and leave reliably, with no getting stuck. The camera works in a small room. |
| 5 | **A second person and one choice** | A clerk or editor inside, with a dialogue that offers 2 answers (for example, be honest or lie about why you're asking). The answer changes one line later and is written in the journal. | Both answers work, and the journal shows which you chose. |
| 6 | **Save progress** | Clues, choices and the objective are saved in the browser (free, no server). Reloading continues where you were, and there's a "New game" option. | Reload mid-mission: progress is kept. New game clears it. |
| 7 | **0.3 test pass** | PC and phone checklist with real numbers, and feel scores. | Short evaluation before Stage C (a bigger Whitechapel). |

**Not included in 0.3 (on purpose):** more streets, more than 2 NPCs, skeletal animations, sound and music, React, time travel or Chronos HQ. Sound could be a cheap extra later if you want atmosphere.

---

## 7. Change log

- **2026-12-06:** Reviewed Prototype 0.1 by reading the code. Found 4 critical bugs (B1–B4), 9 shortcomings and 2 setup risks. Wrote the Prototype 0.2 plan. Nothing in the game code has changed yet.
- **2026-12-06:** Created the public GitHub repository `MikeCabs-Dev/butterfly-deffect`. Uploaded the unchanged Prototype 0.1 files, this plan, and the original brief (`docs/MASTER_PROMPT.md`).
- **2026-12-06:** Fixed B1 (`FreeCamera` is now imported normally). Added `vite.config.ts` (`base: "./"`) and `.github/workflows/deploy.yml`, so GitHub builds the game and publishes it to Pages. The first build passed and the game is live at the play link. A quick check confirmed B2. This replaces the "run it locally" part of task 0 for now: no Node.js is needed on the PC to test.
- **2026-12-06 (task 2, local only):** New third-person camera in `src/main.ts`:
  - The camera orbits the player. Drag the mouse (PC) or any free finger (phone) to turn it, and use the mouse wheel to zoom.
  - Movement is relative to the camera, and the character turns smoothly toward where they walk.
  - The game starts looking down the street.
  - Pushing the joystick to its edge runs, and a small push walks slowly.
  - Held keys are cleared when the window loses focus.
  - The character has a front marker.
  - `index.html` now shows "PROTOTYPE 0.2 · DEV" and the camera hint.

  Tested on PC through a local test page (W walks away from the camera, dragging turns the view, W then follows the new view). The joystick hasn't been tested on a real phone. **Not uploaded to GitHub yet.** By the user's choice, uploads happen only when the user asks, at the end of a session.
- **2026-12-06 (user feedback):** Run speed raised from 5.2 to 6.5 m/s. The camera now starts 8 m behind instead of 6.5 m, and the zoom limit went up from 10 to 12 m.
- **2026-12-06 (task 3, local only):** Rebuilt the street and added collisions.
  - **Layout:** a 10 m road with 2.5 m pavements and curbs. A continuous terrace of six buildings faces the road: on the left the Red Lion, the Lodging house and a Chandler's shop; on the right Tailor and Draper, a Pawnbroker and the Newspaper office. Lamps stand on the pavements, and road-works barricades close both ends of the street at z = ±19.5. Light fog hides the far ends.
  - **Collisions:** the building fronts and barricades keep the player inside the street. Lamp posts and the resident are round obstacles you slide around, and the character steps up onto the pavement.
  - **Camera:** it never goes behind a building front or past a barricade. With a wall behind the player, it slides in over the shoulder (to at least 1.2 m) and the character fades out so you can still see the street.
  - **Other:** the player now starts at z = 11, looking down the street.
  - **Tested on PC with the local test page:** you can't walk into the buildings, the camera stays out of walls, you slide around the resident, and the talk and E interaction still work.
  - **Not yet checked:** the TypeScript type check (it runs automatically on GitHub when we upload).
- **2026-12-06 (task 4, local only):** Interaction polish.
  - **One list:** every interactable thing (the resident and the plaque) is a single entry in one list in `src/main.ts`, with its speaker name, prompt, dialogue pages and optional journal clue. Adding a new clue means adding one entry.
  - **Markers:** a small glowing gold gem floats over each interactable thing. It grows when you're close and dims once you've read it.
  - **Dialogue:** it shows the speaker's name, and longer conversations have pages (CONTINUE, then CLOSE). The player can't walk while a dialogue is open.
  - **Resident:** turns to face you when you come close (S7 fixed).
  - **Journal:** finishing a conversation that has a clue shows a "JOURNAL UPDATED · CLUE n" note at the top for 5 seconds. The clues are kept in a list, ready for a journal screen later.
  - **Tested on PC with the local test page:** both interactions work with E, both dialogues page through, both clues appear, and there were no errors. The INTERACT tap button hasn't been tested on a real phone.
- **2026-12-06 (task 1 remainder, local only):** Split the code into files and removed extras (S8, S9). The game behaves exactly as before; only the code's organisation changed.
  - `src/main.ts` is now short. It builds the scene, connects the parts and runs the game loop, and lists where everything lives.
  - New files:
    - `config.ts`: all the numbers to tweak (street size, speeds, camera).
    - `scene.ts`: engine, materials, lights and fog.
    - `world.ts`: the street.
    - `player.ts`: the character, movement and collisions.
    - `people.ts`: NPCs.
    - `camera.ts`: the third-person camera.
    - `controls.ts`: keyboard, joystick and phone buttons.
    - `interactions.ts`: markers, dialogue and journal logic.
    - `story.ts`: what people say and the clues, kept apart from the logic so writing content doesn't touch code.
    - `ui.ts`: the on-screen panels.
    - `utils.ts`: small maths helpers.
  - Removed the inspector loader import (`debugLayer`) and the unused `@types/node` from `package.json`.
  - **Tested on PC with the local test page**, which now loads the separate files:
    - Same start view, no errors.
    - Walking, the walls (stop at x = ±7.1) and the pavement step all work.
    - The player can't walk during dialogue.
    - The resident turns to face you, and both dialogues and clues work.
    - Camera drag works, and W follows the camera after it turns.
  - **Not yet checked:** the TypeScript type check, which runs on GitHub when we upload.
- **2026-12-06 (task 6, local only):** Performance counter and faster street (S6).
  - **FPS counter:** press F (or open the game with `?fps` at the end of the address, handy on a phone). A small green line under the title shows FPS, draw calls and the number of objects. The code is in `src/stats.ts`, and the help bar now mentions "F · FPS".
  - **Merged street:** everything in the street that never moves (buildings, windows, cobbles, pavements, barricades, lamps, the plaque) is joined into one mesh per material when the game starts. It looks exactly the same.
  - **Measured on PC (local test page, start view):**

    | | Before | After |
    |---|---|---|
    | Draw calls | 181 | 20 |
    | Objects | 304 | 22 |
    | FPS | 60 | 60 |

    60 FPS is this PC's screen limit, so the benefit will show on phones.
  - **Tested:** the start view looks identical, the plaque interaction still works, F turns the counter off and on, and there were no errors.
  - **Still to do:** an FPS reading on a real phone (phone session). Publishing to GitHub Pages, the other part of this task, was already set up earlier.
- **To do later (phone session):** add pinch-to-zoom on touch screens. Test the joystick, edge-run, camera drag and the INTERACT button on a real phone. Record FPS with `?fps`.
- **2026-12-06 (upload):** All the work above is uploaded to GitHub in two commits. The automatic build and TypeScript check passed (run #4), and the play link now runs this version.
- **2026-12-06 (0.2 evaluation):** The owner accepted 0.2 as passed, including the phone items without recorded figures. Mobile polish (task 5) was skipped and moved to 0.3, task 1. The written Go / No-Go evaluation is in section 5 (decision: GO with conditions), and the Prototype 0.3 plan is in section 6 (waiting for approval). Also fixed the browser tab title, which said "Prototype 0.1".
- **2026-12-06 (0.3 task 1, local only):** Mobile basics.
  - **Rotate message:** on a touch phone held upright, a full-screen "ROTATE YOUR PHONE" message with an animated phone icon. It disappears in landscape. CSS only.
  - **FULL SCREEN button:** top right. It hides the browser bars, and on Android it also locks landscape. It only appears where the browser supports it, so it stays hidden on iPhone Safari, which doesn't. The code is in `src/fullscreen.ts`.
  - **Screen fit:** the game uses `100dvh`, so the iPhone address bar no longer cuts off the controls. The controls and top bar keep clear of notches and rounded corners (safe-area padding). Page bounce, text selection and tap flashes are turned off.
  - **Pinch-to-zoom:** two fingers on the screen zoom the camera (apart = closer). One finger still turns it, and after a pinch the remaining finger carries on turning without jumping. The joystick and buttons don't count as camera fingers. The code is in `src/camera.ts`.
  - **Resolution limit:** `MAX_PIXEL_RATIO` in `config.ts` (now 1) draws at normal resolution even on very sharp phone screens, to keep phones fast and cool. Raise it to 1.5 if phone FPS is high and the image looks soft.
  - **Robustness:** the camera and joystick no longer fail if the browser refuses to "capture" a finger.
  - **Tested in phone emulation (built-in browser, no errors):**
    - Portrait shows the rotate message.
    - Landscape at 740×360: all controls fit, FULL SCREEN shows, and the canvas is limited to 740×360 on a 2× screen.
    - Simulated pinch: spreading took the camera from 8 m to 4 m. Pinching back out stopped at the barricade limit.
    - The camera didn't turn during the pinch, and one-finger drag afterwards worked.
    - Joystick pushed to the edge ran at 6.5 m/s.
    - The PC layout and mouse drag are unchanged.
  - **Not yet tested:**
    - Pressing FULL SCREEN, on any device.
    - Everything on a real phone, including the FPS and heat reading (owner's phone session).
- **2026-12-06 (0.3 task 2, local only):** Objective and journal screen.
  - **Mission and objectives:** live in `story.ts` as plain sentences, each with a rule for when it's complete. The game always shows the first unfinished one:
    1. "Ask the locals what has been happening on this street."
    2. "Look around the newspaper office."
    3. "Find out what the symbol on the plaque means." This one continues in task 4.
  - **Objective panel** (top left): shows "THE MISSING WITNESS · OBJECTIVE" and the current objective. It flashes gold when the objective changes.
  - **Journal screen:** open it with J, or by clicking or tapping the objective panel. Close it with J, Escape or CLOSE. It shows the current objective and all clues, numbered, or a "No clues yet" line. You can't walk while it's open or open it during a conversation. It hides the hint and phone buttons behind it.
  - **Code:** the journal moved out of `interactions.ts` into its own `src/journal.ts`. Each interactable now has an `id` (needed by objectives now and by saving in task 6). The keyboard handling takes named actions (interact, journal, back).
  - **Layout:** the "JOURNAL UPDATED" note moved lower on PC so it doesn't cover the objective, and to the right on phones. The FPS counter moved to the top right, under FULL SCREEN.
  - **Tested (PC and 740×360 phone emulation, no errors):**
    - The objective goes through all 3 steps, with the flash and the clue notes.
    - The journal shows 0, 1, then 2 clues, and opens and closes with J, Escape, CLOSE and a tap on the objective.
    - The player doesn't move while the journal is open, and it can't open mid-conversation.
    - The phone INTERACT button works, and nothing overlaps at phone size.
- **2026-12-06 (owner feedback, local only):** Removed the phone RUN button. After testing, the owner found the joystick enough to vary speed: a small push walks slowly, and pushing to the edge runs. Shift still runs on PC. The "INTERACT" hint now sits lower on phones, between the joystick and the INTERACT button.
- **2026-12-06 (0.3 task 3, local only):** Simple character life, made in code with no skeletal animation.
  - **Player:** the visible body sits inside a "visual" holder, so position and collisions are unaffected. Each step adds a small bob up and down and a side-to-side rock, with the step rhythm following the actual speed. The character leans forward when going fast (9° at full run) and breathes slowly when standing. All of it eases in and out, and stops when you walk into a wall. The code is `createPlayerAnimator` in `player.ts`.
  - **Resident:** breathes, and glances slowly up and down the street when you're not close. When you come within 3 m, the head turns straight to you, as the body already did. The head, hat and nose now turn together. The code is `animateIdlePerson` in `people.ts`, reusable for future people.
  - **Tested (PC and phone emulation, no errors):**
    - Standing: no bob, gentle breathing.
    - Walking: bob up to 4 cm, sway 2.6°, small lean.
    - Running: bob up to 9 cm, lean 9°.
    - After stopping, everything settles back to 0.
    - The resident's head moves between −0.2 and +0.5 rad while you're far, and goes to 0 when you're near.
    - Still 60 FPS and 20 draw calls.
    - The phone layout without RUN looks clean.
- **Files changed since the last upload:** `DEVELOPMENT_PLAN.md`, `index.html`, `src/style.css`, `src/camera.ts`, `src/controls.ts`, `src/config.ts`, `src/scene.ts`, `src/main.ts`, `src/story.ts`, `src/interactions.ts`, `src/ui.ts`, `src/player.ts`, `src/people.ts`, and new `src/fullscreen.ts`, `src/journal.ts`.
